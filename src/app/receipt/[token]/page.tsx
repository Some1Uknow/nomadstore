import { notFound } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { RetroLinkButton } from "@/components/retro";
import { formatAud } from "@/lib/money";
import { sha256 } from "@/lib/hash";
import { readStore } from "@/lib/store";

export default async function ReceiptPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const data = await readStore();
  const download = data.downloads.find((item) => item.tokenHash === sha256(token));

  if (!download) {
    notFound();
  }

  const order = data.orders.find((item) => item.id === download.orderId);
  const product = order ? data.products.find((item) => item.id === order.productId) : null;
  const creator = order ? data.creators.find((item) => item.id === order.creatorId) : null;

  if (!order || !product || !creator) {
    notFound();
  }

  return (
    <AppShell>
      <section className="container py-10">
        <div className="retro-panel receipt-lines mx-auto max-w-3xl p-6 md:p-8">
          <span className="retro-stamp text-[var(--audd)]">Paid</span>
          <h1 className="mt-4 text-5xl font-black leading-none md:text-7xl">Receipt</h1>
          <p className="mt-3 text-[var(--muted)]">Your download is ready.</p>

          <dl className="mt-8 grid gap-4 border-y-2 border-dashed border-[var(--ink)] py-6 text-sm">
            <div className="flex justify-between gap-4">
              <dt>Product</dt>
              <dd className="text-right font-black">{product.title}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>Creator</dt>
              <dd className="text-right font-black">{creator.displayName}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>Total</dt>
              <dd className="text-right font-black">{formatAud(order.amountAudCents)} AUDD</dd>
            </div>
            <div className="grid gap-2">
              <dt>Transaction</dt>
              <dd className="break-all text-xs text-[var(--muted)]">{order.txSignature}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>Downloads used</dt>
              <dd className="text-right font-black">
                {download.downloadCount}/{download.maxDownloads}
              </dd>
            </div>
          </dl>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={`/api/download/${token}`}
              className="focusable inline-flex min-h-11 items-center justify-center border-2 border-[var(--ink)] bg-[var(--audd)] px-4 py-2 text-[var(--paper-soft)] shadow-[4px_4px_0_var(--ink)]"
            >
              Download file
            </a>
            <RetroLinkButton href={`/${creator.slug}/${product.slug}`} variant="plain">
              Back to product
            </RetroLinkButton>
          </div>
        </div>
      </section>
    </AppShell>
  );
}
