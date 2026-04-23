import { NextRequest } from "next/server";
import { nanoid } from "nanoid";
import { z } from "zod";
import { appConfig } from "@/lib/config";
import { handleApiError, jsonError, jsonOk } from "@/lib/api";
import { centsToAuddBaseUnits } from "@/lib/money";
import { buildQrDataUrl, buildSolanaPayUrl, createReferenceKey } from "@/lib/solana-pay";
import { mutateStore } from "@/lib/store";

const createOrderSchema = z.object({
  productId: z.string().min(3),
  buyerEmail: z.string().email(),
  buyerWallet: z.string().max(64).optional()
});

export async function POST(request: NextRequest) {
  try {
    const body = createOrderSchema.parse(await request.json());
    const order = await mutateStore(async (data) => {
      const product = data.products.find(
        (item) => item.id === body.productId && item.status === "live"
      );

      if (!product) {
        throw new Error("Product is not available for checkout.");
      }

      const creator = data.creators.find(
        (item) => item.id === product.creatorId && item.status === "active"
      );

      if (!creator) {
        throw new Error("Creator store is not accepting payments.");
      }

      const createdAt = new Date();
      const id = nanoid(12);
      const referencePubkey = createReferenceKey();
      const checkoutUrl = buildSolanaPayUrl({
        recipientWallet: creator.walletAddress,
        amountAudCents: product.priceAudCents,
        referencePubkey,
        productTitle: product.title,
        orderId: id
      });
      const qrDataUrl = await buildQrDataUrl(checkoutUrl);

      const order = {
        id,
        productId: product.id,
        creatorId: creator.id,
        buyerEmail: body.buyerEmail,
        buyerWallet: body.buyerWallet,
        amountAudCents: product.priceAudCents,
        amountAuddBaseUnits: centsToAuddBaseUnits(product.priceAudCents, appConfig.auddDecimals),
        referencePubkey,
        recipientWallet: creator.walletAddress,
        checkoutUrl,
        qrDataUrl,
        status: "pending",
        expiresAt: new Date(createdAt.getTime() + 30 * 60 * 1000).toISOString(),
        createdAt: createdAt.toISOString()
      } as const;

      data.orders.push(order);
      return order;
    });

    return jsonOk({ order }, { status: 201 });
  } catch (error) {
    return error instanceof Error ? jsonError(error.message, 422) : handleApiError(error);
  }
}
