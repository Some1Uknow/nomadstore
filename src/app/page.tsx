import { AppShell } from "@/components/app-shell";
import { ProductCover } from "@/components/product-cover";
import { RetroLinkButton } from "@/components/retro";
import { formatAud } from "@/lib/money";
import { readStore } from "@/lib/store";
import { ArrowUpRight, Search, WalletCards } from "lucide-react";

export default async function HomePage() {
  const data = await readStore();
  const liveProducts = data.products.filter((product) => product.status === "live");
  const products = liveProducts
    .filter((product) => product.status === "live")
    .map((product) => ({
      ...product,
      creator: data.creators.find((creator) => creator.id === product.creatorId)
    }))
    .filter((product) => product.creator)
    .slice(0, 6);
  const liveCreators = data.creators.filter((creator) => creator.status === "active").length;

  return (
    <AppShell>
      <section className="home-hero">
        <div className="container hero-wrap">
          <div>
            <span className="retro-stamp text-[var(--audd)]">AUDD creator commerce</span>
            <h1 className="hero-title mt-6">
              Sell digital goods in AUD. Get paid on-chain.
            </h1>
          </div>

          <p className="hero-lead">
            A Gumroad-style storefront for Australian creators, with AUDD checkout,
            instant wallet settlement, receipts, and gated file delivery.
          </p>

          <div className="hero-action-row">
            <div className="hero-search" aria-label="Marketplace search preview">
              <Search size={22} aria-hidden />
              <span>Search templates, courses, presets, playbooks...</span>
            </div>
            <RetroLinkButton href="/dashboard/products/new" variant="secondary" className="text-base">
              <WalletCards size={18} aria-hidden />
              <span className="ml-2">Start selling</span>
            </RetroLinkButton>
            <RetroLinkButton href="/aussie-template-club" variant="plain" className="text-base">
              Browse demo store
              <ArrowUpRight size={18} aria-hidden className="ml-2" />
            </RetroLinkButton>
          </div>

          <div className="hero-proof" aria-label="NomadStore MVP capabilities">
            {[
              ["Storefronts", `${liveCreators} active`],
              ["Products", `${liveProducts.length} live`],
              ["Settlement", "Direct AUDD"],
              ["Delivery", "Paid files"]
            ].map(([label, value]) => (
              <div key={label}>
                <p className="hero-proof-label">{label}</p>
                <p className="hero-proof-value">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="market-band">
        <div className="container market-tabs" aria-label="Marketplace categories">
          {["All", "Templates", "Courses", "Ebooks", "Music", "Presets", "Playbooks", "Kits"].map((item) => (
            <a key={item} href="#discover" className="focusable market-tab">
              {item}
            </a>
          ))}
        </div>
      </section>

      <section id="discover" className="container py-12 md:py-24">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
          <div>
            <span className="retro-stamp text-[var(--gum)]">Discover</span>
            <h2 className="section-heading mt-4">Digital goods ready for AUDD checkout.</h2>
          </div>
          <RetroLinkButton href="/dashboard" variant="plain">
            Creator dashboard
          </RetroLinkButton>
        </div>

        <div className="product-grid">
            {products.map((product) => (
              <a
                key={product.id}
                href={`/${product.creator!.slug}/${product.slug}`}
                className="focusable commerce-card"
              >
                <ProductCover
                  title={product.title}
                  coverImageKey={product.coverImageKey}
                  className="border-0 border-b border-[var(--ink)]"
                />
                <div className="p-5">
                  <div>
                    <h3 className="commerce-card-title">{product.title}</h3>
                    <p className="mt-2 line-clamp-2 text-sm text-[var(--muted)]">{product.description}</p>
                  </div>
                  <div className="mt-5 flex items-center justify-between gap-4 border-t border-[var(--ink)] pt-4">
                    <p className="text-sm text-[var(--muted)]">{product.creator!.displayName}</p>
                    <p className="font-black">{formatAud(product.priceAudCents)}</p>
                  </div>
                </div>
              </a>
            ))}
        </div>
      </section>

      <section className="border-y border-[var(--ink)] bg-[var(--paper-soft)]">
        <div className="container grid gap-0 md:grid-cols-3">
          {[
            ["1", "Upload product", "Add a file, AUD price, cover stamp, and product URL."],
            ["2", "Collect AUDD", "Buyers pay through browser wallet, Solana Pay link, QR, or manual signature."],
            ["3", "Deliver instantly", "After confirmation, NomadStore issues a receipt and gated download link."]
          ].map(([step, title, body]) => (
            <div key={step} className="border-b border-[var(--ink)] p-6 md:border-b-0 md:border-r last:md:border-r-0">
              <p className="font-pixel text-xs uppercase text-[var(--gum)]">Step {step}</p>
              <h3 className="mt-3 text-2xl font-black tracking-[-0.03em]">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{body}</p>
            </div>
          ))}
        </div>
      </section>
    </AppShell>
  );
}
