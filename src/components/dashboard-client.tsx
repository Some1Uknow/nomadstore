"use client";

import { useEffect, useMemo, useState } from "react";
import { Copy, ExternalLink, Pause, Play, RefreshCcw, Store, Wallet } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { RetroButton, RetroInput, RetroLinkButton, RetroTextArea } from "@/components/retro";
import { useLocalIdentity } from "@/components/auth/local-identity";
import { apiJson } from "@/lib/client-api";
import { formatAud } from "@/lib/money";
import type { Creator, Product } from "@/lib/types";

type MePayload = {
  creator: Creator | null;
};

type ProductPayload = {
  products: Product[];
  creator: Creator | null;
};

export function DashboardClient() {
  const { apiHeaders } = useLocalIdentity();
  const [creator, setCreator] = useState<Creator | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [profile, setProfile] = useState({
    displayName: "",
    slug: "",
    bio: "",
    walletAddress: ""
  });

  async function loadDashboard() {
    setLoading(true);
    setError(null);

    try {
      const [me, productPayload] = await Promise.all([
        apiJson<MePayload>("/api/me", { headers: apiHeaders }),
        apiJson<ProductPayload>("/api/products", { headers: apiHeaders })
      ]);
      const currentCreator = productPayload.creator ?? me.creator;
      setCreator(currentCreator);
      setProducts(productPayload.products);

      if (currentCreator) {
        setProfile({
          displayName: currentCreator.displayName,
          slug: currentCreator.slug,
          bio: currentCreator.bio,
          walletAddress: currentCreator.walletAddress
        });
      }
    } catch (nextError) {
      setError(nextError instanceof Error ? nextError.message : "Failed to load dashboard.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadDashboard();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const stats = useMemo(() => {
    const live = products.filter((product) => product.status === "live").length;
    const gross = products.reduce((sum, product) => sum + product.priceAudCents, 0);
    return { live, gross };
  }, [products]);

  async function saveProfile(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    try {
      const payload = await apiJson<{ creator: Creator }>("/api/creator-profile", {
        method: "PUT",
        headers: apiHeaders,
        body: JSON.stringify(profile)
      });
      setCreator(payload.creator);
    } catch (nextError) {
      setError(nextError instanceof Error ? nextError.message : "Failed to save profile.");
    }
  }

  async function setStatus(product: Product, status: Product["status"]) {
    setError(null);

    try {
      const payload = await apiJson<{ product: Product }>(`/api/products/${product.id}`, {
        method: "PATCH",
        headers: apiHeaders,
        body: JSON.stringify({ status })
      });
      setProducts((current) =>
        current.map((item) => (item.id === payload.product.id ? payload.product : item))
      );
    } catch (nextError) {
      setError(nextError instanceof Error ? nextError.message : "Failed to update product.");
    }
  }

  return (
    <AppShell>
      <section className="container py-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="retro-stamp text-[var(--audd)]">Creator HQ</span>
            <h1 className="mt-3 text-5xl font-black tracking-[-0.04em] md:text-7xl">Dashboard</h1>
          </div>
          <div className="flex flex-wrap gap-2">
            {creator ? (
              <RetroLinkButton href={`/${creator.slug}`} variant="plain">
                <ExternalLink className="mr-2" size={16} aria-hidden />
                View store
              </RetroLinkButton>
            ) : null}
            <RetroLinkButton href="/dashboard/products/new" variant="secondary">
              New product
            </RetroLinkButton>
          </div>
        </div>

        {error ? (
          <div className="mb-5 border border-[var(--danger)] bg-[var(--paper-soft)] p-3 text-[var(--danger)]">
            {error}
          </div>
        ) : null}

        {loading ? (
          <div className="border border-[var(--ink)] bg-[var(--paper-soft)] p-6">Loading creator workspace...</div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-[340px_1fr]">
            <aside className="grid gap-5">
              <form onSubmit={saveProfile} className="border border-[var(--ink)] bg-[var(--paper-soft)] p-5">
                <h2 className="mb-4 flex items-center gap-2 text-xl font-black">
                  <Store size={20} aria-hidden />
                  Store profile
                </h2>
                <div className="grid gap-4">
                  <label className="grid gap-2 text-sm">
                    <span className="font-black uppercase">Display name</span>
                    <RetroInput
                      value={profile.displayName}
                      onChange={(event) =>
                        setProfile((current) => ({ ...current, displayName: event.target.value }))
                      }
                      autoComplete="organization"
                    />
                  </label>
                  <label className="grid gap-2 text-sm">
                    <span className="font-black uppercase">Store URL</span>
                    <RetroInput
                      value={profile.slug}
                      onChange={(event) =>
                        setProfile((current) => ({ ...current, slug: event.target.value }))
                      }
                      autoComplete="off"
                    />
                  </label>
                  <label className="grid gap-2 text-sm">
                    <span className="font-black uppercase">Bio</span>
                    <RetroTextArea
                      value={profile.bio}
                      onChange={(event) =>
                        setProfile((current) => ({ ...current, bio: event.target.value }))
                      }
                    />
                  </label>
                  <label className="grid gap-2 text-sm">
                    <span className="font-black uppercase">AUDD wallet</span>
                    <RetroInput
                      value={profile.walletAddress}
                      onChange={(event) =>
                        setProfile((current) => ({ ...current, walletAddress: event.target.value }))
                      }
                      autoComplete="off"
                    />
                  </label>
                  <RetroButton type="submit">Save profile</RetroButton>
                </div>
              </form>

              <div className="border border-[var(--ink)] bg-[var(--paper-soft)] p-4">
                <h2 className="mb-3 flex items-center gap-2 font-black uppercase">
                  <Wallet size={18} aria-hidden />
                  Beta stats
                </h2>
                <dl className="grid gap-3 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt>Live products</dt>
                    <dd className="font-black">{stats.live}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt>Catalog value</dt>
                    <dd className="font-black">{formatAud(stats.gross)}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt>Settlement</dt>
                    <dd className="font-black">Direct AUDD</dd>
                  </div>
                </dl>
              </div>
            </aside>

            <section className="border border-[var(--ink)] bg-[var(--paper-soft)]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--ink)] p-5">
                <div>
                  <h2 className="text-3xl font-black tracking-[-0.03em]">Products</h2>
                  <p className="mt-1 text-sm text-[var(--muted)]">Manage direct-sale AUDD downloads.</p>
                </div>
                <button
                  type="button"
                  onClick={loadDashboard}
                  className="focusable inline-flex min-h-10 items-center border border-[var(--ink)] bg-[var(--paper)] px-3"
                >
                  <RefreshCcw className="mr-2" size={16} aria-hidden />
                  Refresh
                </button>
              </div>

              {products.length === 0 ? (
                <div className="m-5 border border-[var(--ink)] bg-[var(--paper)] p-5">
                  <p className="font-black">No products yet.</p>
                  <p className="mt-2 text-sm text-[var(--muted)]">
                    Publish your first AUDD-gated download to create a storefront.
                  </p>
                  <div className="mt-4">
                    <RetroLinkButton href="/dashboard/products/new" variant="secondary">
                      Create product
                    </RetroLinkButton>
                  </div>
                </div>
              ) : (
                <div className="divide-y divide-[var(--ink)]">
                  {products.map((product) => (
                    <article key={product.id} className="p-5">
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <h3 className="text-2xl font-black tracking-[-0.03em]">{product.title}</h3>
                          <p className="mt-1 text-sm text-[var(--muted)]">
                            /{creator?.slug}/{product.slug}
                          </p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <span className="border border-[var(--ink)] bg-[var(--amber)] px-2 py-1 text-xs font-black uppercase">
                            {product.status}
                          </span>
                          <span className="border border-[var(--ink)] bg-[var(--audd)] px-2 py-1 text-xs font-black text-[var(--paper-soft)]">
                            {formatAud(product.priceAudCents)}
                          </span>
                        </div>
                      </div>
                      <p className="mt-3 line-clamp-2 text-sm">{product.description}</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {creator ? (
                          <a
                            href={`/${creator.slug}/${product.slug}`}
                            className="focusable inline-flex min-h-10 items-center border border-[var(--ink)] bg-[var(--paper)] px-3 text-sm"
                          >
                            <ExternalLink className="mr-2" size={16} aria-hidden />
                            Open
                          </a>
                        ) : null}
                        <button
                          type="button"
                          onClick={() =>
                            navigator.clipboard.writeText(
                              `${window.location.origin}/${creator?.slug}/${product.slug}`
                            )
                          }
                          className="focusable inline-flex min-h-10 items-center border border-[var(--ink)] bg-[var(--paper)] px-3 text-sm"
                        >
                          <Copy className="mr-2" size={16} aria-hidden />
                          Copy link
                        </button>
                        {product.status === "live" ? (
                          <button
                            type="button"
                            onClick={() => setStatus(product, "paused")}
                            className="focusable inline-flex min-h-10 items-center border border-[var(--ink)] bg-[var(--paper)] px-3 text-sm"
                          >
                            <Pause className="mr-2" size={16} aria-hidden />
                            Pause
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setStatus(product, "live")}
                            className="focusable inline-flex min-h-10 items-center border border-[var(--ink)] bg-[var(--audd)] px-3 text-sm text-[var(--paper-soft)]"
                          >
                            <Play className="mr-2" size={16} aria-hidden />
                            Publish
                          </button>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
      </section>
    </AppShell>
  );
}
