import { NextRequest } from "next/server";
import {
  Connection,
  PublicKey,
  Transaction
} from "@solana/web3.js";
import {
  createAssociatedTokenAccountInstruction,
  createTransferCheckedInstruction,
  getAssociatedTokenAddressSync
} from "@solana/spl-token";
import { z } from "zod";
import { appConfig } from "@/lib/config";
import { handleApiError, jsonError, jsonOk } from "@/lib/api";
import { readStore } from "@/lib/store";

const schema = z.object({
  payerWallet: z.string().min(32).max(64)
});

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = schema.parse(await request.json());
    const data = await readStore();
    const order = data.orders.find((item) => item.id === id);
    const product = order ? data.products.find((item) => item.id === order.productId) : null;

    if (!order || !product) {
      return jsonError("Order not found.", 404);
    }

    if (order.status !== "pending") {
      return jsonError("Only pending orders can create payment transactions.", 422);
    }

    if (new Date(order.expiresAt).getTime() < Date.now()) {
      return jsonError("Order expired. Create a new checkout.", 410);
    }

    const connection = new Connection(appConfig.solanaRpcUrl, "confirmed");
    const payer = new PublicKey(body.payerWallet);
    const recipient = new PublicKey(order.recipientWallet);
    const mint = new PublicKey(appConfig.auddMint);
    const reference = new PublicKey(order.referencePubkey);

    const sourceAta = getAssociatedTokenAddressSync(mint, payer);
    const recipientAta = getAssociatedTokenAddressSync(mint, recipient);
    const transaction = new Transaction();

    const recipientAtaInfo = await connection.getAccountInfo(recipientAta, "confirmed");
    if (!recipientAtaInfo) {
      transaction.add(
        createAssociatedTokenAccountInstruction(payer, recipientAta, recipient, mint)
      );
    }

    const transferInstruction = createTransferCheckedInstruction(
      sourceAta,
      mint,
      recipientAta,
      payer,
      BigInt(order.amountAuddBaseUnits),
      appConfig.auddDecimals
    );

    // Solana Pay references are read-only extra accounts on the transfer instruction.
    transferInstruction.keys.push({
      pubkey: reference,
      isSigner: false,
      isWritable: false
    });

    transaction.add(transferInstruction);
    transaction.feePayer = payer;
    transaction.recentBlockhash = (await connection.getLatestBlockhash("confirmed")).blockhash;

    return jsonOk({
      transaction: transaction
        .serialize({ requireAllSignatures: false, verifySignatures: false })
        .toString("base64"),
      orderId: order.id,
      amountAuddBaseUnits: order.amountAuddBaseUnits,
      mint: appConfig.auddMint,
      recipientWallet: order.recipientWallet,
      productTitle: product.title
    });
  } catch (error) {
    return error instanceof Error ? jsonError(error.message, 422) : handleApiError(error);
  }
}
