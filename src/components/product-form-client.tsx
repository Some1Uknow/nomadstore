"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { UploadCloud } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { RetroButton, RetroInput, RetroTextArea } from "@/components/retro";
import { useLocalIdentity } from "@/components/auth/local-identity";
import { apiJson } from "@/lib/client-api";
import type { Creator, Product } from "@/lib/types";

type MePayload = {
  creator: Creator | null;
};

export function ProductFormClient() {
  const router = useRouter();
  const { apiHeaders } = useLocalIdentity();
  const [title, setTitle] = useState("Brisbane Launch Checklist");
  const [slug, setSlug] = useState("brisbane-launch-checklist");
  const [description, setDescription] = useState(
    "A practical launch checklist for creators selling digital goods with AUDD payments, pre-sale copy, and receipt templates."
  );
  const [price, setPrice] = useState("12");
  const [file, setFile] = useState<File | null>(null);
  const [coverImageKey, setCoverImageKey] = useState("seed-cover-cyan");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const me = await apiJson<MePayload>("/api/me", { headers: apiHeaders });
      if (!me.creator) {
        throw new Error("Save your creator profile before publishing.");
      }

      if (!file) {
        throw new Error("Upload a digital file before publishing.");
      }

      const formData = new FormData();
      formData.append("file", file);

      const uploadResponse = await fetch("/api/uploads", {
        method: "POST",
        headers: apiHeaders,
        body: formData
      });
      const upload = await uploadResponse.json();

      if (!uploadResponse.ok) {
        throw new Error(upload.error ?? "Upload failed.");
      }

      const payload = await apiJson<{ product: Product }>("/api/products", {
        method: "POST",
        headers: apiHeaders,
        body: JSON.stringify({
          title,
          slug,
          description,
          priceAudCents: Math.round(Number(price) * 100),
          coverImageKey,
          fileKey: upload.key,
          fileName: upload.fileName,
          fileSize: upload.fileSize,
          fileSha256: upload.fileSha256,
          publish: true
        })
      });

      router.push(`/${me.creator.slug}/${payload.product.slug}`);
    } catch (nextError) {
      setError(nextError instanceof Error ? nextError.message : "Product creation failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AppShell>
      <section className="container py-8">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div className="border border-[var(--ink)] bg-[var(--paper-soft)] p-6 md:p-8">
            <span className="retro-stamp text-[var(--gum)]">Creator upload</span>
            <h1 className="mt-4 text-5xl font-black leading-[0.95] tracking-[-0.04em] md:text-7xl">Publish a product</h1>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-[var(--muted)]">
              Create a live digital download with an AUD price and a Solana Pay checkout.
            </p>

            {error ? (
              <div className="mt-5 border border-[var(--danger)] bg-[var(--paper-soft)] p-3 text-[var(--danger)]">
                {error}
              </div>
            ) : null}

            <form onSubmit={submit} className="mt-8 grid gap-5">
            <label className="grid gap-2 text-sm">
              <span className="font-black uppercase">Title</span>
              <RetroInput value={title} onChange={(event) => setTitle(event.target.value)} />
            </label>
            <label className="grid gap-2 text-sm">
              <span className="font-black uppercase">URL slug</span>
              <RetroInput value={slug} onChange={(event) => setSlug(event.target.value)} />
            </label>
            <label className="grid gap-2 text-sm">
              <span className="font-black uppercase">Description</span>
              <RetroTextArea
                value={description}
                onChange={(event) => setDescription(event.target.value)}
              />
            </label>
            <div className="grid gap-4 md:grid-cols-2">
              <label className="grid gap-2 text-sm">
                <span className="font-black uppercase">Price AUD</span>
                <RetroInput
                  type="number"
                  inputMode="decimal"
                  min="1"
                  step="0.01"
                  value={price}
                  onChange={(event) => setPrice(event.target.value)}
                />
              </label>
              <label className="grid gap-2 text-sm">
                <span className="font-black uppercase">Cover stamp</span>
                <select
                  value={coverImageKey}
                  onChange={(event) => setCoverImageKey(event.target.value)}
                  className="focusable min-h-11 border border-[var(--ink)] bg-[var(--paper-soft)] px-3"
                >
                  <option value="seed-cover-cyan">Cyan</option>
                  <option value="seed-cover-red">Gum red</option>
                  <option value="seed-cover-green">AUDD green</option>
                </select>
              </label>
            </div>
            <label className="grid gap-2 text-sm">
              <span className="font-black uppercase">Digital file</span>
              <span className="flex min-h-28 cursor-pointer items-center justify-center border border-dashed border-[var(--ink)] bg-[var(--paper)] p-4 text-center">
                <input
                  type="file"
                  className="sr-only"
                  onChange={(event) => setFile(event.target.files?.[0] ?? null)}
                />
                <span>
                  <UploadCloud className="mx-auto mb-2" size={24} aria-hidden />
                  {file ? file.name : "Choose a file"}
                </span>
              </span>
            </label>
            <RetroButton type="submit" disabled={loading}>
              {loading ? "Publishing..." : "Publish product"}
            </RetroButton>
            </form>
          </div>

          <aside className="border border-[var(--ink)] bg-[var(--paper-soft)] p-5 lg:sticky lg:top-6 lg:self-start">
            <p className="font-pixel text-xs uppercase text-[var(--muted)]">Live preview</p>
            <div className="mt-4 aspect-[4/3] border border-[var(--ink)] bg-[var(--paper)] p-5">
              <div className="grid h-full place-items-center bg-[var(--gum)]/70 text-center">
                <span className="grid size-20 place-items-center border border-[var(--ink)] bg-[var(--paper-soft)] text-3xl font-black">
                  {title
                    .split(/\s+/)
                    .slice(0, 2)
                    .map((word) => word[0])
                    .join("")
                    .toUpperCase() || "NS"}
                </span>
              </div>
            </div>
            <h2 className="mt-5 text-2xl font-black tracking-[-0.03em]">{title}</h2>
            <p className="mt-2 line-clamp-4 text-sm leading-6 text-[var(--muted)]">{description}</p>
            <div className="mt-5 flex items-center justify-between border-t border-[var(--ink)] pt-4">
              <span className="text-sm text-[var(--muted)]">AUDD checkout</span>
              <span className="font-black">A${Number(price || 0).toFixed(2)}</span>
            </div>
          </aside>
        </div>
      </section>
    </AppShell>
  );
}
