"use client";

import { useEffect, useState } from "react";
import { RefreshCcw } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { RetroButton } from "@/components/retro";
import { useLocalIdentity } from "@/components/auth/local-identity";
import { apiJson } from "@/lib/client-api";
import { formatAud } from "@/lib/money";
import type { AdminEvent, Creator, Order, Product } from "@/lib/types";

type AdminSummary = {
  creators: Creator[];
  products: Product[];
  orders: Order[];
  adminEvents: AdminEvent[];
};

export function AdminClient() {
  const { apiHeaders } = useLocalIdentity();
  const [summary, setSummary] = useState<AdminSummary | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    setError(null);

    try {
      setSummary(await apiJson<AdminSummary>("/api/admin/summary", { headers: apiHeaders }));
    } catch (nextError) {
      setError(nextError instanceof Error ? nextError.message : "Admin summary failed.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function updateProduct(product: Product, status: Product["status"]) {
    await apiJson(`/api/admin/products/${product.id}/status`, {
      method: "PATCH",
      headers: apiHeaders,
      body: JSON.stringify({ status })
    });
    await load();
  }

  async function updateCreator(creator: Creator, status: Creator["status"]) {
    await apiJson(`/api/admin/creators/${creator.id}/status`, {
      method: "PATCH",
      headers: apiHeaders,
      body: JSON.stringify({ status })
    });
    await load();
  }

  return (
    <AppShell>
      <section className="container py-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="retro-stamp text-[var(--gum)]">Back office</span>
            <h1 className="mt-3 text-4xl font-black md:text-6xl">Admin</h1>
          </div>
          <RetroButton type="button" variant="plain" onClick={load}>
            <RefreshCcw className="mr-2 inline" size={16} aria-hidden />
            Refresh
          </RetroButton>
        </div>

        {error ? (
          <div className="mb-5 border border-[var(--danger)] bg-[var(--paper-soft)] p-4 text-[var(--danger)]">
            {error}
          </div>
        ) : null}

        {loading || !summary ? (
          <div className="border border-[var(--ink)] bg-[var(--paper-soft)] p-6">Loading moderation queue...</div>
        ) : (
          <div className="grid gap-6">
            <section className="border border-[var(--ink)] bg-[var(--paper-soft)] p-5">
              <h2 className="mb-4 text-2xl font-black">Creators</h2>
              <div className="grid gap-3">
                {summary.creators.map((creator) => (
                  <article key={creator.id} className="border border-[var(--ink)] bg-[var(--paper)] p-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h3 className="font-black">{creator.displayName}</h3>
                        <p className="text-xs text-[var(--muted)]">/{creator.slug}</p>
                      </div>
                      <span className="border border-[var(--ink)] bg-[var(--amber)] px-2 py-1 text-xs font-black uppercase">
                        {creator.status}
                      </span>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => updateCreator(creator, "active")}
                        className="focusable min-h-10 border border-[var(--ink)] bg-[var(--audd)] px-3 text-sm text-[var(--paper-soft)]"
                      >
                        Approve
                      </button>
                      <button
                        type="button"
                        onClick={() => updateCreator(creator, "disabled")}
                        className="focusable min-h-10 border border-[var(--ink)] bg-[var(--gum)] px-3 text-sm text-[var(--ink)]"
                      >
                        Disable
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="border border-[var(--ink)] bg-[var(--paper-soft)] p-5">
              <h2 className="mb-4 text-2xl font-black">Products</h2>
              <div className="grid gap-3">
                {summary.products.map((product) => (
                  <article key={product.id} className="border border-[var(--ink)] bg-[var(--paper)] p-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h3 className="font-black">{product.title}</h3>
                        <p className="text-xs text-[var(--muted)]">
                          {formatAud(product.priceAudCents)} · {product.fileName ?? "No file"}
                        </p>
                      </div>
                      <span className="border border-[var(--ink)] bg-[var(--amber)] px-2 py-1 text-xs font-black uppercase">
                        {product.status}
                      </span>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => updateProduct(product, "live")}
                        className="focusable min-h-10 border border-[var(--ink)] bg-[var(--audd)] px-3 text-sm text-[var(--paper-soft)]"
                      >
                        Set live
                      </button>
                      <button
                        type="button"
                        onClick={() => updateProduct(product, "disabled")}
                        className="focusable min-h-10 border border-[var(--ink)] bg-[var(--gum)] px-3 text-sm text-[var(--ink)]"
                      >
                        Disable
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="border border-[var(--ink)] bg-[var(--paper-soft)] p-5">
              <h2 className="mb-4 text-2xl font-black">Orders</h2>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[720px] border-collapse text-sm">
                  <thead>
                    <tr>
                      <th className="border border-[var(--ink)] p-2 text-left">Order</th>
                      <th className="border border-[var(--ink)] p-2 text-left">Buyer</th>
                      <th className="border border-[var(--ink)] p-2 text-left">Amount</th>
                      <th className="border border-[var(--ink)] p-2 text-left">Status</th>
                      <th className="border border-[var(--ink)] p-2 text-left">Tx</th>
                    </tr>
                  </thead>
                  <tbody>
                    {summary.orders.map((order) => (
                      <tr key={order.id}>
                        <td className="border border-[var(--ink)] p-2">{order.id}</td>
                        <td className="border border-[var(--ink)] p-2">{order.buyerEmail}</td>
                        <td className="border border-[var(--ink)] p-2">
                          {formatAud(order.amountAudCents)}
                        </td>
                        <td className="border border-[var(--ink)] p-2">{order.status}</td>
                        <td className="max-w-[260px] break-all border border-[var(--ink)] p-2 text-xs">
                          {order.txSignature ?? "pending"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        )}
      </section>
    </AppShell>
  );
}
