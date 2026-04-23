# Idea Context

phase: idea
completed_at: 2026-04-21T00:00:00+05:30

## Chosen Idea

slug: nomadstore-audd
name: NomadStore
one_liner: Gumroad for AUDD: an AUD-native creator storefront where Australian creators sell digital products and receive direct AUDD settlement on Solana.

## Why Crypto

Crypto is necessary because the core value proposition is direct, low-cost, verifiable stablecoin settlement without weekly platform payouts or custodial balance holds. Removing Solana/AUDD turns the product into a conventional Stripe marketplace and erases the main wedge.

## MVP Checklist

- Creator auth and profile
- Creator wallet connect or embedded wallet
- Product publishing with AUD price
- Private digital file upload
- Public creator storefront
- Public product page
- AUDD checkout on Solana
- Server-side payment verification
- Gated file delivery
- Receipt page
- Creator sales dashboard
- Admin moderation

## Recommended Stack

- Next.js 15 App Router
- TypeScript
- Tailwind CSS and shadcn/ui
- Privy for auth and embedded wallets
- Solana Pay with `@solana/pay`
- AUDD SPL token on Solana
- Helius RPC/webhooks
- Postgres with Drizzle
- Cloudflare R2 or Supabase Storage
- Resend for receipts
- PostHog and Sentry
- Vercel deployment

## Competitive Landscape

direct_competitors:

- Gumroad: strong setup and tax handling, weak fees/trust/payout experience.
- Payhip: lower-cost creator storefront, not AUDD-native.
- Ko-fi: creator-friendly small sales, not instant stablecoin settlement.
- Podia: course/membership depth, heavier than MVP.
- Shopify plus digital delivery: powerful but too much setup for small creators.

crypto_substitutes:

- MoonPay Commerce / Helio: strong crypto checkout infrastructure, not AUDD creator storefront.
- Solana Pay: strong protocol, not hosted creator commerce.
- Coinbase Commerce: crypto checkout, not Solana/AUDD creator-first.
- Request/Ruul-style tools: invoicing, not Gumroad-style digital delivery.

crowdedness: moderate in creator commerce, sparse in AUDD-native creator commerce
moat_type: vertical trust, distribution, and AUDD ecosystem positioning
differentiation: AUD-priced digital products with direct AUDD settlement for Australian creators.

## Build Boundaries

Do first:

- Direct product links
- Bring-your-own-audience creator sales
- Non-custodial payment verification
- Gated download delivery

Avoid in MVP:

- Marketplace discovery
- Merchant of record claims
- Fiat card checkout
- Custom Solana program
- Subscriptions
- Affiliates
- Token rewards

## Source Reports

- MVP_ROADMAP.md
