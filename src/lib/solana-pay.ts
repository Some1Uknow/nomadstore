import BigNumber from "bignumber.js";
import QRCode from "qrcode";
import { encodeURL, validateTransfer } from "@solana/pay";
import { Connection, Keypair, PublicKey } from "@solana/web3.js";
import { appConfig } from "@/lib/config";
import { centsToAuddAmount } from "@/lib/money";

export type PaymentRequestInput = {
  recipientWallet: string;
  amountAudCents: number;
  referencePubkey: string;
  productTitle: string;
  orderId: string;
};

export function buildSolanaPayUrl(input: PaymentRequestInput) {
  const url = encodeURL({
    recipient: new PublicKey(input.recipientWallet),
    amount: centsToAuddAmount(input.amountAudCents),
    splToken: new PublicKey(appConfig.auddMint),
    reference: new PublicKey(input.referencePubkey),
    label: "NomadStore",
    message: `${input.productTitle} (${input.orderId})`,
    memo: `nomadstore:${input.orderId}`
  });

  return url.toString();
}

export async function buildQrDataUrl(url: string) {
  return QRCode.toDataURL(url, {
    margin: 1,
    width: 384,
    color: {
      dark: "#14110f",
      light: "#fff9e8"
    }
  });
}

export async function validateSolanaPayment(input: {
  signature: string;
  recipientWallet: string;
  amountAudCents: number;
  referencePubkey: string;
}) {
  const connection = new Connection(appConfig.solanaRpcUrl, "confirmed");
  await validateTransfer(
    connection,
    input.signature,
    {
      recipient: new PublicKey(input.recipientWallet),
      amount: new BigNumber(input.amountAudCents).div(100),
      splToken: new PublicKey(appConfig.auddMint),
      reference: new PublicKey(input.referencePubkey)
    },
    { commitment: "confirmed" }
  );
}

export function createReferenceKey() {
  return Keypair.generate().publicKey.toBase58();
}
