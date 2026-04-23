import { NextRequest } from "next/server";
import { nanoid } from "nanoid";
import { appConfig } from "@/lib/config";
import { handleApiError, jsonError, jsonOk } from "@/lib/api";
import { randomToken, sha256 } from "@/lib/hash";
import { mutateStore } from "@/lib/store";

export async function POST(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    if (!appConfig.allowMockPayments) {
      return jsonError("Mock payments are disabled.", 403);
    }

    const { id } = await context.params;
    const downloadToken = randomToken();

    const result = await mutateStore((data) => {
      const order = data.orders.find((item) => item.id === id);

      if (!order) {
        throw new Error("Order not found.");
      }

      if (order.status === "paid") {
        const existing = data.downloads.find((item) => item.orderId === order.id);
        return { order, downloadToken: existing ? downloadToken : null };
      }

      order.status = "paid";
      order.txSignature = `mock-${nanoid(16)}`;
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
