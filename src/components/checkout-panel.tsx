"use client";

import { useState } from "react";
import { Copy, ExternalLink, Loader2, QrCode, WalletCards } from "lucide-react";
import { Transaction } from "@solana/web3.js";
import bs58 from "bs58";
import { RetroButton, RetroInput } from "@/components/retro";
import { apiJson } from "@/lib/client-api";
import { formatAud } from "@/lib/money";
import type { Creator, Order, Product } from "@/lib/types";

type OrderPayload = {
  order: Order;
  product?: Product;
  creator?: Creator;
  downloadId?: string;
};

type SolanaProvider = {
  isPhantom?: boolean;
  connect: () => Promise<{ publicKey: { toBase58: () => string } }>;
  signAndSendTransaction: (
    transaction: Transaction
  ) => Promise<{ signature: string | Uint8Array }>;
};

declare global {
  interface Window {
    solana?: SolanaProvider;
  }
}

export function CheckoutPanel({
  product,
  creator
}: {
  product: Product;
  creator: Creator;
}) {
  const [buyerEmail, setBuyerEmail] = useState("buyer@example.com");
  const [buyerWallet, setBuyerWallet] = useState("");
  const [order, setOrder] = useState<Order | null>(null);
  const [downloadToken, setDownloadToken] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [signature, setSignature] = useState("");

  async function createOrder() {
    setLoading(true);
    setError(null);

    try {
      const payload = await apiJson<{ order: Order }>("/api/checkout/orders", {
        method: "POST",
        body: JSON.stringify({
          productId: product.id,
          buyerEmail,
          buyerWallet: buyerWallet || undefined
        })
      });
      setOrder(payload.order);
    } catch (nextError) {
      setError(nextError instanceof Error ? nextError.message : "Checkout failed.");
    } finally {
      setLoading(false);
    }
  }

  async function refreshOrder() {
    if (!order) return;
    const payload = await apiJson<OrderPayload>(`/api/checkout/orders/${order.id}`);
    setOrder(payload.order);
  }

  async function mockPay() {
    if (!order) return;
    setLoading(true);
    setError(null);

    try {
      const payload = await apiJson<{ order: Order; downloadToken: string }>(
        `/api/checkout/orders/${order.id}/mock-pay`,
        { method: "POST" }
      );
      setOrder(payload.order);
      setDownloadToken(payload.downloadToken);
    } catch (nextError) {
      setError(nextError instanceof Error ? nextError.message : "Payment confirmation failed.");
    } finally {
      setLoading(false);
    }
  }

  async function verifySignature() {
    if (!order) return;
    setLoading(true);
    setError(null);

    try {
      const payload = await apiJson<{ order: Order; downloadToken: string | null }>(
        `/api/checkout/orders/${order.id}/verify`,
        {
          method: "POST",
          body: JSON.stringify({ signature })
        }
      );
      setOrder(payload.order);
      setDownloadToken(payload.downloadToken);
    } catch (nextError) {
      setError(nextError instanceof Error ? nextError.message : "Transaction validation failed.");
    } finally {
      setLoading(false);
    }
  }

  async function payWithBrowserWallet() {
    if (!order) return;
    setLoading(true);
    setError(null);

    try {
      const provider = window.solana;

      if (!provider) {
        throw new Error("No Solana browser wallet found. Install Phantom, Solflare, or use the QR/deep link.");
      }

      const connection = await provider.connect();
      const payerWallet = connection.publicKey.toBase58();
      const txPayload = await apiJson<{ transaction: string }>(
        `/api/checkout/orders/${order.id}/transaction`,
        {
          method: "POST",
          body: JSON.stringify({ payerWallet })
        }
      );

      const raw = Uint8Array.from(atob(txPayload.transaction), (char) => char.charCodeAt(0));
      const transaction = Transaction.from(raw);
      const sent = await provider.signAndSendTransaction(transaction);
      const txSignature =
        typeof sent.signature === "string" ? sent.signature : bs58.encode(sent.signature);

      setSignature(txSignature);
      const payload = await apiJson<{ order: Order; downloadToken: string | null }>(
        `/api/checkout/orders/${order.id}/verify`,
        {
          method: "POST",
          body: JSON.stringify({ signature: txSignature })
        }
      );
      setOrder(payload.order);
      setDownloadToken(payload.downloadToken);
    } catch (nextError) {
      setError(nextError instanceof Error ? nextError.message : "Wallet payment failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="checkout-rail p-5" aria-label="AUDD checkout">
      <div className="flex items-start justify-between gap-4 border-b border-[var(--ink)] pb-4">
        <div>
          <span className="retro-stamp text-[var(--audd)]">Checkout</span>
          <h2 className="mt-3 text-4xl font-black tracking-[-0.04em]">Buy with AUDD</h2>
          <p className="mt-1 text-sm text-[var(--muted)]">Funds settle directly to {creator.displayName}.</p>
        </div>
        <div className="text-right">
          <p className="font-pixel text-xs uppercase text-[var(--muted)]">Total</p>
          <p className="text-2xl font-black tracking-[-0.03em]">{formatAud(product.priceAudCents)}</p>
        </div>
      </div>

      {!order ? (
        <div className="mt-5 grid gap-4">
          <label className="grid gap-2 text-sm">
            <span className="font-black uppercase">Receipt email</span>
            <RetroInput
              type="email"
              autoComplete="email"
              value={buyerEmail}
              onChange={(event) => setBuyerEmail(event.target.value)}
              aria-label="Receipt email"
            />
          </label>
          <label className="grid gap-2 text-sm">
            <span className="font-black uppercase">Buyer wallet optional</span>
            <RetroInput
              type="text"
              autoComplete="off"
              value={buyerWallet}
              onChange={(event) => setBuyerWallet(event.target.value)}
              aria-label="Buyer wallet"
            />
          </label>
          <RetroButton type="button" onClick={createOrder} disabled={loading}>
            {loading ? <Loader2 className="mr-2 inline animate-spin" size={16} aria-hidden /> : null}
            Create checkout
          </RetroButton>
        </div>
      ) : (
        <div className="mt-5 grid gap-5">
          <div className="grid gap-4 md:grid-cols-[180px_1fr]">
            <div className="grid place-items-center border border-[var(--ink)] bg-[var(--paper-soft)] p-3">
              {order.qrDataUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={order.qrDataUrl} alt="Solana Pay QR code" className="size-36" />
              ) : (
                <QrCode size={96} aria-hidden />
              )}
            </div>
            <div className="grid gap-3 text-sm">
              <p>
                Status:{" "}
                <span className="border border-[var(--ink)] bg-[var(--amber)] px-2 py-1 font-black">
                  {order.status.toUpperCase()}
                </span>
              </p>
              <div className="grid gap-1 border border-[var(--ink)] bg-[var(--paper)] p-3">
                <p className="font-pixel text-xs uppercase text-[var(--muted)]">Reference</p>
                <p className="break-all font-mono text-xs text-[var(--ink)]">{order.referencePubkey}</p>
              </div>
              <div className="grid gap-1 border border-[var(--ink)] bg-[var(--paper)] p-3">
                <p className="font-pixel text-xs uppercase text-[var(--muted)]">Recipient</p>
                <p className="break-all font-mono text-xs text-[var(--ink)]">{order.recipientWallet}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <RetroButton type="button" onClick={payWithBrowserWallet} disabled={loading}>
                  {loading ? <Loader2 className="mr-2 inline animate-spin" size={16} aria-hidden /> : null}
                  Pay in browser
                </RetroButton>
                <a
                  href={order.checkoutUrl}
                  className="focusable inline-flex min-h-10 items-center border border-[var(--ink)] bg-[var(--paper)] px-3"
                >
                  <WalletCards className="mr-2" size={16} aria-hidden />
                  Open deep link
                </a>
                <button
                  type="button"
                  onClick={() => navigator.clipboard.writeText(order.checkoutUrl)}
                  className="focusable inline-flex min-h-10 items-center border border-[var(--ink)] bg-[var(--paper)] px-3"
                >
                  <Copy className="mr-2" size={16} aria-hidden />
                  Copy URL
                </button>
                <button
                  type="button"
                  onClick={refreshOrder}
                  className="focusable min-h-10 border border-[var(--ink)] bg-[var(--paper)] px-3"
                >
                  Refresh
                </button>
              </div>
            </div>
          </div>

          {order.status !== "paid" ? (
            <div className="grid gap-3 border-t border-[var(--ink)] pt-4">
              <p className="text-xs text-[var(--muted)]">
                Browser payment builds an AUDD token transfer, adds the Solana Pay reference,
                asks your wallet to sign, then verifies the transaction before delivery.
              </p>
              <div className="flex flex-wrap gap-2">
                <RetroButton type="button" variant="secondary" onClick={mockPay} disabled={loading}>
                  Simulate paid order
                </RetroButton>
              </div>
              <p className="text-xs text-[var(--muted)]">
                Mock payment is for demos and automated tests. Set{" "}
                <code>ALLOW_MOCK_PAYMENTS=false</code> before production.
              </p>
              <label className="grid gap-2 text-sm">
                <span className="font-black uppercase">Real tx signature</span>
                <RetroInput
                  value={signature}
                  onChange={(event) => setSignature(event.target.value)}
                  autoComplete="off"
                  aria-label="Transaction signature"
                />
              </label>
              <RetroButton
                type="button"
                variant="plain"
                onClick={verifySignature}
                disabled={loading || !signature}
              >
                Verify signature
              </RetroButton>
            </div>
          ) : (
            <div className="border-t border-[var(--ink)] pt-4">
              <p className="font-black text-[var(--success)]">Payment confirmed.</p>
              <p className="mt-1 break-all text-xs text-[var(--muted)]">Tx: {order.txSignature}</p>
              {downloadToken ? (
                <a
                  href={`/receipt/${downloadToken}`}
                  className="focusable mt-4 inline-flex min-h-11 items-center border border-[var(--ink)] bg-[var(--audd)] px-4 text-[var(--paper-soft)]"
                >
                  <ExternalLink className="mr-2" size={16} aria-hidden />
                  Open receipt
                </a>
              ) : null}
            </div>
          )}
        </div>
      )}

      {error ? (
        <div className="mt-4 border border-[var(--danger)] bg-[var(--paper-soft)] p-3 text-sm text-[var(--danger)]">
          {error}
        </div>
      ) : null}
    </section>
  );
}
