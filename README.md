# NomadStore

Gumroad for AUDD: an AUD-native creator storefront where creators can upload digital products, price in AUD, accept AUDD on Solana, and deliver paid files after on-chain payment confirmation.

## What Works Now

- Public marketplace home
- Public creator storefronts
- Public product pages
- Creator dashboard
- Product upload and publishing
- Solana Pay checkout URL and QR generation
- Browser-wallet AUDD transfer flow for Phantom/Solflare-style wallets
- Server-side Solana Pay transaction validation
- Receipt page after payment
- Gated file download with hashed token, expiry, and download limits
- Admin moderation dashboard
- Privy wrapper support when `NEXT_PUBLIC_PRIVY_APP_ID` is configured
- Local demo identity fallback when Privy is not configured
- Mock payment path for demos/tests

## Privy Status

Privy is installed and wired through `src/components/auth/app-providers.tsx`.

By default, the app uses local demo identity so the MVP works without a Privy dashboard. Add `NEXT_PUBLIC_PRIVY_APP_ID` to `.env.local` to enable the Privy login modal. The current MVP still uses browser Solana wallets for the real token transfer path; the Privy integration is ready for auth/onboarding, and embedded Solana wallet transaction signing can be added once the Privy app is configured for Solana wallets.

## Run Locally

```bash
pnpm install
cp .env.example .env.local
pnpm build
pnpm start
```

Open http://localhost:3000.

## End-to-End Demo Flow

Creator:

1. Go to `/dashboard`.
2. Confirm the demo creator profile and settlement wallet.
3. Go to `/dashboard/products/new`.
4. Upload a file, set an AUD price, and publish.
5. Open the product URL.

Buyer:

1. Open a product page.
2. Enter a receipt email.
3. Click `Create checkout`.
4. For real payment, click `Pay in browser` with a Solana wallet that holds AUDD and enough SOL for fees.
5. For local testing, click `Simulate paid order`.
6. Open the receipt and download the file.

Admin:

1. Go to `/admin`.
2. Approve/disable creators and products.
3. Inspect orders and transaction signatures.

## Important Production Settings

- Use the official AUDD mint:
  `AUDDttiEpCydTm7joUMbYddm72jAWXZnCpPZtDoxqBSw`
- Set `SOLANA_RPC_URL` to a reliable mainnet RPC, preferably Helius or another production provider.
- Set `ALLOW_MOCK_PAYMENTS=false`.
- Set `ALLOW_DEV_AUTH=false`.
- Configure `NEXT_PUBLIC_PRIVY_APP_ID`.
- Replace the local JSON/file store with Postgres and object storage before public beta.

## Verification

```bash
pnpm exec tsc --noEmit
pnpm exec eslint .
pnpm exec tsx --test src/**/*.test.ts
pnpm build
pnpm exec playwright test
```
