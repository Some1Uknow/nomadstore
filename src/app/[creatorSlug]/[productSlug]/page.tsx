import { notFound } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { AuddMark } from "@/components/audd-mark";
import { CheckoutPanel } from "@/components/checkout-panel";
import { ProductCover } from "@/components/product-cover";
import { RetroLinkButton } from "@/components/retro";
import { formatAud } from "@/lib/money";
import { readStore } from "@/lib/store";

export default async function ProductPage({
  params
}: {
  params: Promise<{ creatorSlug: string; productSlug: string }>;
}) {
  const { creatorSlug, productSlug } = await params;
  const data = await readStore();
  const creator = data.creators.find((item) => item.slug === creatorSlug && item.status === "active");

  if (!creator) {
    notFound();
  }

  const product = data.products.find(
    (item) => item.creatorId === creator.id && item.slug === productSlug && item.status === "live"
  );

  if (!product) {
    notFound();
  }

  return (
    <AppShell>
      <section className="container py-8 md:py-12">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_400px] lg:items-start">
          <article className="overflow-hidden border border-[var(--ink)] bg-[var(--paper-soft)]">
            <ProductCover
              title={product.title}
              coverImageKey={product.coverImageKey}
              className="aspect-[16/8] border-0 border-b border-[var(--ink)]"
            />
            <div className="p-6 md:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="retro-stamp text-[var(--gum)]">Digital download</span>
                    <AuddMark size="sm" />
                  </div>
                  <h1 className="product-title mt-5">{product.title}</h1>
                  <p className="mt-5 text-xl text-[var(--muted)]">By {creator.displayName}</p>
                </div>
                <div className="price-pill">
                  <AuddMark size="xs" className="text-[var(--paper-soft)]" />
                  <span>{formatAud(product.priceAudCents)}</span>
                </div>
              </div>

              <div className="mt-8 border-t border-[var(--ink)] pt-7">
                <p className="max-w-3xl whitespace-pre-wrap text-xl leading-9">{product.description}</p>
              </div>

              <dl className="mt-10 grid gap-0 border border-[var(--ink)] text-sm md:grid-cols-3">
                <div className="border-b border-[var(--ink)] p-4 md:border-b-0 md:border-r">
                  <dt className="font-pixel text-xs uppercase text-[var(--muted)]">File</dt>
                  <dd className="mt-1 text-[var(--muted)]">{product.fileName ?? "Digital product"}</dd>
                </div>
                <div className="border-b border-[var(--ink)] p-4 md:border-b-0 md:border-r">
                  <dt className="font-pixel text-xs uppercase text-[var(--muted)]">Payment</dt>
                  <dd className="mt-1 text-[var(--muted)]">AUDD on Solana</dd>
                </div>
                <div className="p-4">
                  <dt className="font-pixel text-xs uppercase text-[var(--muted)]">Delivery</dt>
                  <dd className="mt-1 text-[var(--muted)]">After confirmation</dd>
                </div>
              </dl>

              <div className="mt-8">
                <RetroLinkButton href={`/${creator.slug}`} variant="plain">
                  Back to {creator.displayName}
                </RetroLinkButton>
              </div>
            </div>
         </article>

          <div className="lg:sticky lg:top-6">
            <CheckoutPanel product={product} creator={creator} />
          </div>
        </div>
      </section>
    </AppShell>
  );
}
