import Link from "next/link";
import { ReceiptText, Store, ShieldCheck, WalletCards } from "lucide-react";
import { AuddMark } from "@/components/audd-mark";
import { RetroLinkButton } from "@/components/retro";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen pb-12">
      <header className="site-header border-b border-[var(--ink)] bg-[var(--paper-soft)]">
        <div className="container site-header-inner flex flex-wrap items-center justify-between gap-4 py-3">
          <Link href="/" className="focusable site-brand flex min-h-10 items-center gap-3">
            <span className="grid size-9 place-items-center border border-[var(--ink)] bg-[var(--gum)] font-pixel text-sm font-black text-[var(--ink)]">
              NS
            </span>
            <span>
              <span className="block text-xl font-black tracking-tight">NomadStore</span>
              <span className="mt-1 flex items-center gap-2 text-xs text-[var(--muted)]">
                <AuddMark size="xs" />
                <span>creator commerce</span>
              </span>
            </span>
          </Link>

          <nav className="site-nav flex flex-wrap items-center gap-1 text-sm" aria-label="Main navigation">
            <Link className="focusable site-nav-link flex min-h-10 items-center gap-2 px-3 hover:bg-[var(--paper)]" href="/dashboard">
              <Store size={16} aria-hidden />
              Dashboard
            </Link>
            <Link className="focusable site-nav-link flex min-h-10 items-center gap-2 px-3 hover:bg-[var(--paper)]" href="/admin">
              <ShieldCheck size={16} aria-hidden />
              Admin
            </Link>
            <Link className="focusable site-nav-link flex min-h-10 items-center gap-2 px-3 hover:bg-[var(--paper)]" href="/store">
              <ReceiptText size={16} aria-hidden />
              Demo store
            </Link>
            <RetroLinkButton href="/dashboard/products/new" variant="primary" className="site-nav-primary">
              <WalletCards size={16} aria-hidden />
              <span className="ml-2">Sell with AUDD</span>
            </RetroLinkButton>
          </nav>
        </div>
      </header>
      <main>{children}</main>
    </div>
  );
}
