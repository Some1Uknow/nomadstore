# NomadStore MVP Roadmap

Project thesis: Gumroad for AUDD. A creator storefront for Australian digital products where buyers pay in AUDD on Solana and creators receive direct wallet settlement.

Date: 2026-04-21
Status: Greenfield roadmap

## 1. Verdict

Feasibility: High for an MVP, medium for a serious business.

The build is technically straightforward if the first version stays focused: hosted storefronts, product pages, AUDD checkout, server-side payment verification, and gated digital delivery. The hard parts are not Solana engineering. The hard parts are creator acquisition, tax/compliance positioning, buyer wallet friction, and building enough trust that creators move real revenue.

The strongest wedge is not "crypto store" broadly. It is:

> Australian creators can price in AUD, receive AUDD instantly, and avoid platform payout delays.

This is a clean AUDD grant narrative because AUDD is the native unit of account, not a bolt-on token. AUDD's official site states that it is an Australian dollar stablecoin issued by AUDC under an AFSL, backed 1:1 by AUD/cash equivalents, and available on Solana.

## 2. Claim Check

The user's market intuition is mostly right, with a few important adjustments.

| Claim | Status | Notes |
|---|---:|---|
| Gumroad is expensive | True | Gumroad's own pricing page lists `10% + $0.50` per direct/profile sale and `30%` for Discover sales. Payment processing, currency conversion, affiliate cuts, or payout costs can push effective take-rate higher. |
| Gumroad is disliked | Directionally true | Trustpilot shows Gumroad at `1.3/5` from 384 reviews, with 83% one-star at time of check. The review summary repeatedly references payout, withheld funds, account access, and customer support issues. |
| Gumroad has payout delay risk | True | Gumroad's own help content describes payout periods and account reviews; creator reviews also report payout pauses and fund holds. |
| AUDD is viable for this angle | True | AUDD is official, regulated in Australia, 1:1 AUD-backed, and available on Solana. |
| "0.1% Solana fees" | Reframe | Solana base fees are far below 0.1% for normal payments. The actual network fee is per signature plus optional priority fee, not a percentage. Platform fee can be 0.5% to 1.0% while network cost remains tiny. |
| "First AUD-native on-chain creator store" | Plausible but verify before grant submission | I found crypto commerce and creator-payment tools, but not an obvious AUDD-first Gumroad-style creator platform. Do not claim "first" publicly without a final competitor search. |

Primary sources:

- Gumroad pricing: https://gumroad.com/pricing
- Gumroad Trustpilot: https://www.trustpilot.com/review/gumroad.com
- Gumroad payouts dashboard: https://gumroad.com/help/article/269-balance-page.html
- Gumroad suspension FAQ: https://gumroad.com/help/article/160-suspension.html
- AUDD official site: https://www.audd.digital/
- Solana fee structure: https://solana.com/docs/core/fees/fee-structure
- Solana Pay overview: https://launch.solana.com/docs/solana-pay/overview
- TechCabal stablecoin freelancer gap: https://techcabal.com/2025/11/25/minipay-ruul-stablecoin-payments/
- MoonPay Commerce / Helio: https://www.moonpay.com/tr/newsroom/moonpay-commerce

## 3. Product Positioning

NomadStore is a low-fee, instant-settlement digital storefront for Australian creators.

One-liner:

> Sell digital products in AUD. Get paid instantly in AUDD.

For creators:

- Upload a file, set an AUD price, publish a clean store link.
- Buyer pays in AUDD on Solana.
- Creator receives AUDD directly to their wallet after confirmation.
- The platform gates file delivery and provides order receipts.

For buyers:

- Discover or open a product link.
- See price in AUD, pay with AUDD.
- Receive the file immediately after payment confirms.

For AUDD grant:

- Drives consumer and creator AUDD usage.
- Makes AUDD the checkout and settlement unit.
- Gives a concrete creator-economy use case, not generic payment rails.

## 4. Crypto Necessity Test

Question: What gets worse if blockchain is removed?

Answer:

- Settlement becomes custodial, delayed, and dependent on payment processors.
- The strongest creator pain point disappears into the same payout model as Gumroad.
- AUD-native stablecoin settlement becomes impossible.
- Buyers and creators lose direct verifiability of payment.
- The product becomes a normal Stripe marketplace with a thinner moat.

This passes the crypto necessity test because the core promise is direct stablecoin settlement, not a decorative web3 layer.

## 5. Competitive Landscape

### Direct non-crypto substitutes

| Product | Strength | Weakness NomadStore can exploit |
|---|---|---|
| Gumroad | Fast setup, hosted checkout, digital delivery, tax handling | High direct-sale fee, payout delays, account risk, limited trust among unhappy creators |
| Payhip | Lower fees, creator-friendly, digital delivery | Still traditional payout rails, not AUDD-native |
| Ko-fi | Good creator brand, donations, small digital sales | Not designed around instant stablecoin settlement |
| Podia | Courses and memberships | Heavier product, subscription pricing, not payment-native |
| Shopify + digital delivery app | Powerful and customizable | Too much setup for small creators, monthly costs, not AUDD-first |
| Lemon Squeezy / Paddle | Merchant of record, tax handling | Better for software/SaaS than creator files, still custodial payout rails |

### Crypto commerce competitors

| Product | Strength | Weakness NomadStore can exploit |
|---|---|---|
| MoonPay Commerce / Helio | Mature crypto checkout, Shopify, pay links, subscriptions, no-chargeback pitch | Horizontal processor, not a Gumroad-style AUDD creator storefront |
| Solana Pay | Open payments protocol, cheap, direct settlement | Protocol, not a hosted creator commerce app |
| Coinbase Commerce | Familiar crypto checkout | Not Solana/AUDD-native and not creator storefront-first |
| Request Network / Ruul-like invoicing | Freelancer/invoice workflow | Invoicing, not instant digital product storefront |
| TipLink-style payment links | Simple transfers and links | Payment primitive, not product catalog, file delivery, creator dashboard |

Crowdedness: Moderate overall in creator commerce, sparse in AUDD-native creator commerce.

The real competitive gap is vertical packaging:

> Solana Pay plus AUDD plus digital delivery plus creator storefront plus Australian positioning.

## 6. MVP Scope

The MVP should be a direct-sales product, not a marketplace.

### MVP must include

- Creator auth
- Creator wallet setup or wallet connection
- Product creation: title, slug, price in AUD, description, file upload, cover image
- Public product page
- Public creator storefront page
- AUDD checkout using Solana Pay transfer request or direct wallet transaction
- Server-side payment verification by reference key
- Order record and receipt page
- Gated file download after confirmed payment
- Creator sales dashboard
- Admin moderation dashboard
- Basic refunds/manual support workflow
- Terms, prohibited content, privacy policy, and compliance disclaimer pages

### MVP should not include

- Full marketplace discovery
- Merchant of record tax handling
- Fiat card checkout
- Subscriptions
- Affiliates
- Coupons
- Multi-file course player
- Creator analytics suite
- Token rewards
- Reviews
- Native mobile app
- Complex on-chain program

The fastest path is to build a Gumroad-like "bring your own audience" flow. Marketplace discovery only matters after there is enough supply and demand to rank.

## 7. MVP User Stories

Creator:

- As a creator, I can sign up with email or wallet.
- As a creator, I can connect or create a Solana wallet.
- As a creator, I can create a product priced in AUD.
- As a creator, I can upload a digital file and cover image.
- As a creator, I can publish a shareable product link.
- As a creator, I can see sales, buyers, tx signatures, and net AUDD received.
- As a creator, I can pause or unpublish a product.

Buyer:

- As a buyer, I can view a product without logging in.
- As a buyer, I can pay the exact AUDD amount.
- As a buyer, I can see a live payment status.
- As a buyer, I can download the file after confirmation.
- As a buyer, I can reopen my receipt link to redownload within policy limits.

Admin:

- As an admin, I can see creators, products, orders, and suspicious activity.
- As an admin, I can disable a product or store.
- As an admin, I can manually mark support outcomes.
- As an admin, I can export payment/order data.

## 8. Technical Stack

### Recommended Solana stack

Use Solana Pay and SPL token transfers for MVP. Avoid writing a custom Solana program in v1.

| Layer | Recommendation | Reason |
|---|---|---|
| Network | Solana devnet, then mainnet-beta | Fast, cheap AUDD settlement |
| Payment protocol | `@solana/pay` | Standard payment URLs, reference keys, QR/deep links |
| Token | AUDD SPL token | Native product thesis |
| Wallet connection | Wallet Standard via Solana wallet adapter | Works with Phantom, Solflare, Backpack |
| Embedded wallets | Privy | Low-friction onboarding for non-crypto buyers/creators |
| RPC | Helius | Reliable RPC, webhooks, parsed transactions |
| Token helpers | `@solana/kit`, `@solana-program/token`, `@solana/spl-token` as needed | Current Solana SDK direction plus SPL support |
| On-chain program | None for MVP | SPL transfer plus reference verification is enough |
| Multisig treasury | Squads for platform wallet | Operational safety if platform fees are introduced |

### Recommended app stack

| Layer | Recommendation | Reason |
|---|---|---|
| Web app | Next.js 15 App Router + TypeScript | Fast MVP, API routes, server actions |
| Styling | Tailwind CSS + shadcn/ui primitives | Fast, accessible component base |
| Auth | Privy for email/social/wallet auth | Bridges web2 creators and crypto wallets |
| Database | Postgres via Supabase or Neon | Relational orders, products, creators |
| ORM | Drizzle | Type-safe schema, simple migrations |
| File storage | Cloudflare R2 or Supabase Storage | Cheap object storage with signed URLs |
| Image processing | UploadThing or direct R2 signed uploads | MVP-friendly upload path |
| Job queue | Inngest or Trigger.dev | Payment polling retries, emails, cleanup |
| Email | Resend | Receipts, creator alerts, support |
| Analytics | PostHog | Funnel and product analytics |
| Error monitoring | Sentry | Production reliability |
| Deployment | Vercel app + managed Postgres + R2 | Fastest managed path |

### Why no custom program first

An on-chain program would add audit burden without improving the core MVP. Direct token transfer with:

- unique reference pubkey per order
- exact recipient validation
- exact amount validation
- exact mint validation
- confirmed/finalized status checks

is enough for a payment-gated digital delivery product.

Add a program later only if you need:

- escrow
- split payments
- protocol-level platform fee enforcement
- creator royalty routing
- recurring payments
- dispute-reserved funds

## 9. Payment Architecture

### Basic flow

1. Buyer opens checkout.
2. Server creates `orders` row with `pending` status.
3. Server generates a unique Solana reference public key.
4. Server returns a Solana Pay URL:
   - recipient: creator wallet or platform fee router
   - amount: product price in AUDD
   - spl-token: official AUDD Solana mint
   - reference: order reference key
   - label: NomadStore
   - message: product/order description
5. Buyer signs payment in wallet.
6. Backend monitors the reference via Helius/RPC.
7. Backend validates:
   - tx success
   - AUDD mint
   - transfer amount
   - recipient wallet
   - reference key
   - no duplicate order capture
8. Order becomes `paid`.
9. Download token is issued.
10. Buyer sees receipt and signed download URL.

### Platform fee options

Option A: No platform fee for grant MVP.

- Best for adoption.
- Creator receives full AUDD amount.
- Platform monetization deferred.

Option B: 0.5% to 1.0% platform fee via two-output transaction request.

- Better business model.
- Requires interactive Solana Pay transaction request or custom transaction composition.
- More implementation complexity.

Recommendation: Launch grant MVP with no platform fee or a visible 0.5% beta fee. Do not lead with monetization before creator trust is earned.

### Official AUDD mint

Do not hardcode a mint from a random explorer or search result. During implementation:

- Pull the Solana contract address from AUDD's official FAQ link.
- Store it in env/config.
- Add a startup assertion that the mint account exists and decimals match expected values.
- Display "AUDD on Solana" with an explorer link in checkout.

## 10. Data Model

Core tables:

```text
users
- id
- privy_user_id
- email
- created_at

creators
- id
- user_id
- display_name
- slug
- bio
- wallet_address
- verification_status
- status
- created_at

products
- id
- creator_id
- title
- slug
- description
- price_aud_cents
- cover_image_key
- file_key
- file_name
- file_size
- file_sha256
- status
- created_at
- updated_at

orders
- id
- product_id
- creator_id
- buyer_email
- buyer_wallet
- amount_audd_base_units
- reference_pubkey
- recipient_wallet
- tx_signature
- status
- paid_at
- expires_at
- created_at

downloads
- id
- order_id
- token_hash
- download_count
- max_downloads
- expires_at
- created_at

admin_events
- id
- actor_user_id
- entity_type
- entity_id
- action
- metadata_json
- created_at
```

Indexes:

- `creators.slug` unique
- `products.creator_id, products.slug` unique
- `orders.reference_pubkey` unique
- `orders.tx_signature` unique when non-null
- `downloads.token_hash` unique

## 11. API Surface

Public:

- `GET /[creatorSlug]`
- `GET /[creatorSlug]/[productSlug]`
- `POST /api/checkout/orders`
- `GET /api/checkout/orders/:id/status`
- `GET /api/download/:token`

Creator:

- `GET /dashboard`
- `POST /api/products`
- `PATCH /api/products/:id`
- `POST /api/products/:id/publish`
- `POST /api/products/:id/upload-url`
- `GET /api/creator/orders`

Admin:

- `GET /admin`
- `PATCH /api/admin/products/:id/status`
- `PATCH /api/admin/creators/:id/status`
- `GET /api/admin/orders`

Workers:

- `poll-payment-reference`
- `expire-pending-orders`
- `send-receipt`
- `virus-scan-upload`

## 12. Security Model

High-priority controls:

- Validate every payment server-side. Never trust client-submitted tx signatures alone.
- Generate one unique reference key per order.
- Enforce one paid order per tx signature.
- Verify mint, amount, recipient, and status.
- Use signed download URLs with short TTL.
- Store file hashes.
- Scan uploaded files before making products public.
- Rate limit checkout creation and download attempts.
- Keep private storage buckets private.
- Do not store wallet private keys unless using a managed provider with clear custody settings.
- Put admin actions behind MFA.
- Log all moderation and payout-impacting actions.

Fraud and abuse controls:

- Require creator email verification before publishing.
- Require wallet ownership proof for creator wallet address changes.
- Hold publishing for suspicious file types.
- Manual moderation for first product from each creator.
- Prohibited content policy from day one.

## 13. Compliance and Trust

This product should avoid becoming a regulated payment intermediary in MVP.

Recommended stance:

- Non-custodial direct payments from buyer wallet to creator wallet.
- NomadStore provides software, product hosting, and payment verification.
- NomadStore does not custody creator balances.
- No fiat conversion inside MVP.
- No guarantee of tax remittance.
- Creator is responsible for tax reporting unless/until a Merchant of Record partner is integrated.

Needed before public launch:

- Terms of service
- Privacy policy
- Prohibited content policy
- Refund policy
- Creator tax disclaimer
- AUDD risk/stablecoin disclosure
- Support escalation path

Merchant of Record is strategically valuable, but not MVP. Gumroad's MoR status is a real advantage. The MVP counter-positioning should be "instant settlement and lower fees", not "we handle all taxes."

## 14. Retro UI Design Direction

The product should feel like a retro Australian zine shop crossed with a serious payment tool.

Direction:

- Retro utility storefront, not vaporwave.
- Bright but disciplined color: off-white paper, black ink, muted gum red, AUDD green, washed cyan.
- Pixel/receipt accents for checkout and order status.
- Product pages should feel like indie creator flyers.
- Dashboard should be calm, dense, and legible.

Design brief:

```text
Direction: retro creator commerce with payment-grade trust
Density: comfortable storefront, compact dashboard
Surface: flat paper sections, thin borders, receipt panels
Type mood: editorial, numeric, utilitarian
Motion: crisp and mechanical
Do: use receipts, product covers, creator avatars, clear AUD pricing, tx status
Don't: use generic purple crypto gradients, glassmorphism, fake 3D coins, heavy dark mode, decorative wallet jargon
```

Key screens:

- Creator storefront: header, avatar, short bio, grid/list of products.
- Product page: cover image, title, price in AUDD/AUD, product description, creator trust signals, buy button.
- Checkout modal/page: AUDD amount, wallet options, QR, live status, tx reference.
- Receipt page: paid stamp, tx signature, download button, support link.
- Creator dashboard: revenue, products, orders, publish status, wallet.
- Admin dashboard: products under review, flagged creators, orders, audit log.

Retro details that are useful, not decorative:

- Receipt-like checkout summary.
- Dot-matrix divider lines.
- Product status stamps: `Draft`, `Live`, `Paid`, `Confirmed`.
- Mono font for tx signatures and amounts.
- Cover image-first product grid.
- "Pay AUDD" as the primary button, with wallet icon.

Accessibility:

- Do not rely only on red/green for status.
- Keep all buttons at least 44px high on mobile.
- Always show exact AUDD amount and wallet address preview.
- Show short and full tx signatures.

## 15. Build Milestones

### Milestone 0: Project setup, 0.5 day

Outcome: deployable skeleton.

Tasks:

- Create Next.js app.
- Add TypeScript, Tailwind, shadcn/ui, linting.
- Add Drizzle and Postgres.
- Add environment config validation.
- Set up Vercel preview deployment.
- Add Sentry and PostHog stubs.

Acceptance:

- App deploys.
- Database migration runs.
- Healthcheck route returns OK.

### Milestone 1: Creator auth and profile, 1 day

Outcome: creator can sign in and claim a store slug.

Tasks:

- Add Privy auth.
- Enable email login and external Solana wallet connect.
- Create user and creator records on onboarding.
- Build creator profile settings.
- Add wallet ownership proof for connected wallets.

Acceptance:

- Creator can log in.
- Creator can set display name, slug, and wallet.
- Slugs are unique.

### Milestone 2: Product creation and file upload, 1.5 days

Outcome: creator can create a digital product.

Tasks:

- Product form: title, slug, price, description.
- Cover image upload.
- Digital file upload to private storage.
- Draft/live status.
- File hash calculation.
- First-product moderation gate.

Acceptance:

- Product can be created in draft.
- Product can be published after required fields.
- Public product page loads for live products.
- Private file is not publicly accessible.

### Milestone 3: AUDD checkout, 2 days

Outcome: buyer can pay with AUDD and order becomes paid.

Tasks:

- Confirm official AUDD Solana mint.
- Create pending order endpoint.
- Generate Solana Pay transfer request.
- Add QR and wallet deep-link checkout UI.
- Poll order status.
- Implement server-side payment verification.
- Store tx signature and paid timestamp.

Acceptance:

- Devnet/test-mint checkout works end-to-end.
- Mainnet config is isolated behind env variables.
- Payment is rejected if amount, mint, recipient, or status is wrong.

### Milestone 4: Gated delivery and receipts, 1 day

Outcome: successful buyer gets the file.

Tasks:

- Generate download token after paid order.
- Create signed storage URL endpoint.
- Add receipt page.
- Add buyer email receipt.
- Add download expiry and max downloads.

Acceptance:

- Unpaid buyer cannot download.
- Paid buyer can download.
- Expired links stop working.
- Receipt shows order, creator, amount, and tx signature.

### Milestone 5: Creator dashboard, 1 day

Outcome: creator can manage store and see sales.

Tasks:

- Product list and edit flow.
- Orders table.
- Revenue summary.
- Wallet status.
- Copyable public links.

Acceptance:

- Creator only sees own products/orders.
- Creator can pause product.
- Sales numbers reconcile to order table.

### Milestone 6: Admin and trust controls, 1 day

Outcome: public beta is operable.

Tasks:

- Admin login allowlist.
- Product moderation table.
- Creator status controls.
- Order lookup.
- Audit log.
- Basic support macros.

Acceptance:

- Admin can disable a product.
- Disabled product stops selling.
- Admin action is logged.

### Milestone 7: Polish, testing, and beta launch, 2 days

Outcome: controlled beta with 5 to 10 creators.

Tasks:

- Mobile responsive pass.
- Retro UI polish.
- Empty/loading/error states.
- Payment failure handling.
- Security review.
- End-to-end tests.
- Beta onboarding docs.

Acceptance:

- One full test creator can publish a product.
- One test buyer can pay and download.
- Failed/expired payments recover cleanly.
- Admin can moderate.

Total MVP estimate: 10 to 12 focused engineering days for a strong solo builder, assuming managed services and no custom program.

## 16. Testing Plan

Unit tests:

- Amount conversion to AUDD base units.
- Slug validation.
- Order state transitions.
- Download token hashing.
- Payment validation parser.

Integration tests:

- Product creation.
- Checkout order creation.
- Payment verification with mocked RPC.
- Download permission.
- Admin disable flow.

End-to-end tests:

- Creator signup to publish.
- Buyer checkout to receipt.
- Unpaid buyer blocked.
- Expired order flow.
- Mobile checkout layout.

Manual devnet checks:

- Pay exact amount.
- Pay wrong amount.
- Pay wrong recipient.
- Pay wrong mint.
- Reuse tx signature.
- Try download before confirmation.

## 17. Launch Plan

### Phase 1: Private alpha

Audience: 3 crypto-friendly Australian creators.

Goal:

- Prove checkout works.
- Prove creators understand AUDD settlement.
- Find friction in wallet and download flow.

Success criteria:

- 10 real purchases.
- 0 failed paid deliveries.
- 3 creators say they would use it again.

### Phase 2: Grant demo

Audience: AUDD grant reviewers and Solana ecosystem.

Goal:

- Show AUDD-native flow.
- Show tx signatures and instant settlement.
- Show creator dashboard.

Demo script:

1. Creator publishes "Melbourne Creator Kit" for A$9.
2. Buyer pays A$9 AUDD.
3. Creator wallet receives AUDD.
4. Buyer gets file.
5. Dashboard shows sale and tx.

### Phase 3: Public beta

Audience: Australian Notion template sellers, design preset creators, indie hackers, educators.

Goal:

- Seed 50 products.
- Drive 100 purchases.
- Learn whether buyer wallet friction kills conversion.

Acquisition channels:

- Australian creator Discords and X.
- Solana Australia / Superteam AU.
- AUDD ecosystem announcements.
- "Gumroad fee calculator" landing page.
- Direct outreach to creators already selling AUD-priced digital products.

## 18. Metrics

North-star metric:

- Paid AUDD order volume.

Activation:

- Creator signup to first product published.
- Product published to first sale.

Checkout:

- Product page to checkout start.
- Checkout start to payment confirmed.
- Payment confirmed to download complete.

Creator economics:

- Gross AUDD volume.
- Creator net received.
- Effective platform fee.
- Average settlement time.

Reliability:

- Payment verification latency.
- Failed delivery rate.
- Support tickets per 100 orders.

Trust:

- Product moderation rejection rate.
- Refund/support request rate.
- Repeat creator usage.

## 19. Business Model

Best MVP pricing:

- 0% platform fee during alpha.
- Then 0.5% to 1.0% platform fee after beta.
- Optional paid creator plan later for advanced analytics, custom domain, bigger file storage, and email capture.

Why not 13% vs 1% as the only message:

- It is tempting but too narrow.
- Gumroad includes tax/MoR, hosted delivery, fraud/risk operations, and support.
- NomadStore must win on instant settlement, creator control, and AUD-native identity first.

## 20. Key Risks

| Risk | Severity | Mitigation |
|---|---:|---|
| Buyer does not hold AUDD | High | Start with crypto-native creators/buyers. Add onramp later via AUDD/MoonPay partner flow. |
| Creator tax concerns | High | Clear disclaimers, exportable sales CSV, later MoR partner. |
| Creator trust is low for new platform | High | Non-custodial settlement, transparent tx links, founder-led support, beta with known creators. |
| AUDD liquidity is thin on Solana | Medium | Verify current liquidity before launch; support "how to get AUDD" education; consider USDC fallback later but keep AUDD-first. |
| File piracy | Medium | Signed URLs, download limits, buyer watermarking later. Cannot fully prevent resale. |
| Abuse content | Medium | Manual first-product review, prohibited content, takedown process. |
| Payment confirmation edge cases | Medium | Server-side validation, idempotency, retry queue, unique references. |
| Gumroad/Payhip copy feature | Medium | Narrow AU/AUDD creator niche, community, grant ecosystem partnership. |
| Regulation changes | Medium | Stay non-custodial, avoid fiat conversion/custody, get legal review before scale. |

## 21. Grant Narrative

Grant title:

> NomadStore: AUDD-native creator commerce on Solana

Problem:

Australian creators selling digital products face high platform fees, payout delays, and account-risk opacity on legacy creator platforms.

Solution:

NomadStore lets creators publish a digital product storefront, price in AUD, accept AUDD on Solana, and receive direct wallet settlement immediately after payment confirmation.

Why AUDD:

- AUDD is the product's native settlement asset.
- Creators think in AUD, not USD.
- AUDD makes the purchase amount stable and local.
- AUDD on Solana enables low-cost, near-instant settlement.

Deliverables:

- Creator onboarding.
- Product publishing.
- AUDD checkout.
- Server-side on-chain payment verification.
- Gated file delivery.
- Creator sales dashboard.
- Public demo with real AUDD transaction.

Success metrics:

- 10 beta creators onboarded.
- 50 products listed.
- 100 AUDD purchases.
- Payment confirmation under 10 seconds median.
- 0 unpaid file deliveries.

## 22. Build Order

Recommended order:

1. Scaffold app and database.
2. Add auth and creator profiles.
3. Build product creation and public pages.
4. Build payment verification with a devnet test mint.
5. Swap config to official AUDD mint for mainnet tests.
6. Add delivery gating.
7. Add admin controls.
8. Polish retro UI.
9. Run beta with 3 creators.
10. Package grant demo.

## 23. Final Recommendation

Build it. Keep the MVP narrow.

The technical feasibility is high because the core is a web app plus Solana Pay plus SPL token verification. The market wedge is credible because Gumroad's pricing and trust complaints create an obvious "why now", and AUDD gives the product a local stablecoin identity that generic crypto checkout tools do not have.

The main discipline: do not build a marketplace too early, do not write a Solana program too early, and do not claim tax/compliance features you do not provide. Win first on direct sales, instant AUDD settlement, and a checkout experience creators can trust.
