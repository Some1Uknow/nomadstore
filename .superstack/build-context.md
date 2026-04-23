# Build Context

phase: build
completed_at: 2026-04-21T00:00:00+05:30

## Project

name: NomadStore
summary: AUDD-native creator commerce MVP on Solana, using a Retro UI storefront and Solana Pay checkout.

## Stack

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS v4
- pixel-retroui / Retro UI styling
- Privy provider integration with local dev auth fallback
- Solana Pay (`@solana/pay`)
- Solana Web3.js
- Local JSON store for MVP/dev persistence
- Local file uploads under `data/uploads`
- Playwright E2E tests

## Implemented MVP

- Public marketplace home
- Public creator storefront
- Public product pages
- Creator profile editor
- Product publishing flow with file upload
- Solana Pay checkout URL and QR generation
- Browser-wallet AUDD payment transaction builder
- Mock payment confirmation for E2E/dev
- Real transaction signature verification endpoint using Solana Pay validation
- Paid receipt page
- Gated download route with hashed token, expiry, and download limits
- Creator dashboard with product status controls
- Admin dashboard with creator/product moderation and order table
- Unit tests for money and slug behavior
- E2E tests for buyer purchase/download and creator publish flow on desktop/mobile

## Verification

- `pnpm exec tsc --noEmit`: passing
- `pnpm exec eslint .`: passing
- `pnpm exec tsx --test src/**/*.test.ts`: passing
- `pnpm build`: passing
- `pnpm exec playwright test`: passing, 4 tests

## Latest Payment Update

- Default AUDD mint is now `AUDDttiEpCydTm7joUMbYddm72jAWXZnCpPZtDoxqBSw`.
- Default RPC is mainnet beta.
- Checkout now supports:
  - browser-wallet transfer via `Pay in browser`
  - Solana Pay QR/deep link
  - mock payment for local demos/tests
- New endpoint: `POST /api/checkout/orders/:id/transaction`.

## Known Production Steps

- Replace `AUDD_SOLANA_MINT` placeholder with official AUDD Solana mint.
- Configure `NEXT_PUBLIC_PRIVY_APP_ID` in a real Privy app.
- Replace local JSON/file persistence with Postgres and R2/Supabase Storage.
- Disable `ALLOW_MOCK_PAYMENTS` in production.
- Add legal review before public launch.
