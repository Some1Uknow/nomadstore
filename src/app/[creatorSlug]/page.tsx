import Link from "next/link";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { AuddMark } from "@/components/audd-mark";
import { ProductCover } from "@/components/product-cover";
import { RetroLinkButton } from "@/components/retro";
import { formatAud } from "@/lib/money";
import { readStore } from "@/lib/store";

export default async function CreatorStorePage({
  params
}: {
  params: Promise<{ creatorSlug: string }>;
}) {
  const { creatorSlug } = await params;
  const data = await readStore();
  const creator = data.creators.find((item) => item.slug === creatorSlug && item.status === "active");

  if (!creator) {
    notFound();
  }

  const products = data.products.filter(
    (product) => product.creatorId === creator.id && product.status === "live"
  );

  return (
    <AppShell>
      <section className="border-b border-[var(--ink)] bg-[var(--paper-soft)]">
        <div className="container py-12 md:py-24">
          <div className="grid gap-8 md:grid-cols-[1fr_320px] md:items-end">
            <div>
              <span className="retro-stamp text-[var(--audd)]">AUDD storefront</span>
              <h1 className="store-title mt-5">{creator.displayName}</h1>
              <p className="mt-5 max-w-2xl text-xl leading-8 text-[var(--muted)]">{creator.bio}</p>
            </div>
            <div className="border border-[var(--ink)] bg-[var(--paper)] p-4 text-sm">
              <p className="font-pixel text-xs uppercase text-[var(--muted)]">Settlement wallet</p>
              <p className="mt-3 max-w-[280px] break-all font-mono text-xs text-[var(--ink)]">
                {creator.walletAddress}
              </p>
              <p className="mt-4 border-t border-[var(--ink)] pt-3 text-xs text-[var(--muted)]">
                Buyers pay AUDD directly to this wallet after confirmation.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-10">
        <div className="mb-5 flex items-end justify-between gap-3">
          <h2 className="section-heading">Products</h2>
          <p className="text-sm text-[var(--muted)]">{products.length} live</p>
        </div>

        <div className="product-grid">
          {products.map((product) => (
            <Link
              href={`/${creator.slug}/${product.slug}`}
              key={product.id}
              className="focusable commerce-card"
            >
              <ProductCover title={product.title} coverImageKey={product.coverImageKey} className="border-0 border-b border-[var(--ink)]" />
              <div className="p-4">
                <div className="commerce-card-kicker">
                  <span>Digital download</span>
                  <AuddMark size="xs" />
                </div>
                <h2 className="commerce-card-title">{product.title}</h2>
                <p className="mt-2 line-clamp-3 text-sm leading-6 text-[var(--muted)]">{product.description}</p>
                <div className="mt-5 flex items-center justify-between gap-3 border-t border-[var(--ink)] pt-4">
                  <span className="flex items-center gap-2 font-black">
                    <AuddMark size="xs" />
                    <span>{formatAud(product.priceAudCents)}</span>
                  </span>
                  <span className="text-sm font-black">View</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {products.length === 0 ? (
          <div className="mt-8 border border-[var(--ink)] bg-[var(--paper-soft)] p-6">
            <p className="font-black">No live products yet.</p>
            <p className="mt-2 text-sm text-[var(--muted)]">This creator is still preparing their store.</p>
          </div>
        ) : null}

        <div className="mt-8">
          <RetroLinkButton href="/" variant="plain">
            Back to market
          </RetroLinkButton>
        </div>
      </section>
    </AppShell>
  );
}
