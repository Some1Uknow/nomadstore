import { NextRequest } from "next/server";
import { z } from "zod";
import { nanoid } from "nanoid";
import { handleApiError, jsonError, jsonOk } from "@/lib/api";
import { randomToken, sha256 } from "@/lib/hash";
import { validateSolanaPayment } from "@/lib/solana-pay";
import { mutateStore } from "@/lib/store";

const verifySchema = z.object({
  signature: z.string().min(24).max(128)
});

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = verifySchema.parse(await request.json());

    const existing = await mutateStore((data) => {
      const order = data.orders.find((item) => item.id === id);

      if (!order) throw new Error("Order not found.");
      return order;
    });

    await validateSolanaPayment({
      signature: body.signature,
      recipientWallet: existing.recipientWallet,
      amountAudCents: existing.amountAudCents,
      referencePubkey: existing.referencePubkey
    });

    const downloadToken = randomToken();
    const result = await mutateStore((data) => {
      if (data.orders.some((item) => item.txSignature === body.signature && item.id !== id)) {
        throw new Error("This transaction has already been used.");
      }

      const order = data.orders.find((item) => item.id === id);

      if (!order) throw new Error("Order not found.");
      if (order.status === "paid") return { order, downloadToken: null };

      order.status = "paid";
      order.txSignature = body.signature;
      order.paidAt = new Date().toISOString();

      data.downloads.push({
        id: nanoid(12),
        orderId: order.id,
        tokenHash: sha256(downloadToken),
        downloadCount: 0,
        maxDownloads: 5,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
        createdAt: new Date().toISOString()
      });

      return { order, downloadToken };
    });

    return jsonOk(result);
  } catch (error) {
    return error instanceof Error ? jsonError(error.message, 422) : handleApiError(error);
  }
}
