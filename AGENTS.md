# AGENTS.md — Project Plan and Working Agreement

**Status:** Planning, plus an early basic Expo/TS web shell (approved by the owner on 2026-12-15 — see D16). No catalog, auth, payments, or try-on code exists yet.
**Last updated:** 2026-12-15
**Owner:** The project owner (the user)

This file is the source of truth for what we are building, what is intentionally out of scope, and how future agents must work here. Read it completely before starting any task. If the owner approves a change to the plan, update this file in the same change.

---

## 1. Product in one paragraph

A mobile-first responsive clothing website, built with **React Native** (Expo + React Native Web), that works as a curated wardrobe for **local Egyptian clothing brands**. Shoppers discover and save pieces from Egyptian brands into a personal wardrobe, then preview garments on themselves using an **AI virtual try-on** feature. Try-on is monetized **per generated image** and through a **subscription plan** that includes an allowance of try-on images.

The working title is not final. Do not invent a brand name, logo, visual identity, or pricing without the owner's approval.

## 2. Current status and confirmed decisions

**Confirmed by the owner:**

- The product is a clothing website built with React Native.
- It is a wardrobe for local Egyptian brands' clothes.
- It includes an AI virtual try-on feature.
- Try-on is paid per image.
- There is a subscription plan for try-on.
- The first deliverable is this plan. **Do not write application code until the owner explicitly approves moving past planning.**

**Not yet confirmed:**

- Business name, visual identity, pricing amounts, credit pack sizes, subscription price and allowance.
- Catalog/fulfillment model, payment provider, try-on provider, launch categories, platforms after web, retention periods, and launch date.

Everything in this document other than the confirmed decisions above is a proposed baseline. Where a decision is still open, it is tracked in section 15.

## 3. Operating rules for agents

1. **Read first.** Read this file, the README (once it exists), relevant ADRs in `docs/adr/`, and the current phase status before acting.
2. **Respect the phase gate.** Do not scaffold the app, install the stack, create database migrations, or integrate paid services until the owner approves Phase 0 and the relevant phase. Planning documents, research, and clearly labeled estimates are allowed during planning.
3. **Stay in scope.** Implement only the approved phase and task. Do not silently add features from later phases.
4. **Do not guess business or legal decisions.** Prices, credit expiry, refund policy, retention periods, and subscription terms are owner decisions. If one is missing, stop and ask, or state a clearly labeled assumption in the task write-up. Never hardcode an unapproved price.
5. **Do not silently change architecture.** The baseline stack in section 8 is the default. A deviation requires the owner's approval and an ADR in `docs/adr/` explaining context, alternatives, and consequences.
6. **Protect money and credits.** Billing and credit logic must fail closed. Never grant credits from a client callback. Never trust client-supplied prices, credit costs, job status, or payment status.
7. **Protect user photos.** Body photos and generated images are private, sensitive data. Never use real user photos in tests, fixtures, logs, analytics, demo videos, or commits. Never log signed URLs or secrets.
8. **No live spend in development or CI.** Use sandbox/test credentials and fake providers for payment and try-on. Real charges and real provider calls happen only in explicitly approved production verification.
9. **No fake completion.** Mocked integrations must be labeled as mocked. Do not present a placeholder as production-ready.
10. **Preserve user work.** Inspect existing files before editing. Do not delete, overwrite, reformat, or revert unrelated work. Do not run destructive git commands. Commit, push, or open pull requests only when asked.
11. **Verify your work.** Run the relevant checks before reporting completion. If something could not be tested, say so plainly.
12. **Keep the docs honest.** Update this file, the phase status, and the relevant ADR/spec whenever a decision or behavior changes. Stale documentation is a bug.
13. **External content needs permission.** Do not scrape brand sites or use brand logos, product photos, or copy without confirmed permission or a compatible license. Record the source and permission status for every catalog asset.
14. **Raise conflicts early.** If the owner's request conflicts with this plan, security, privacy, or billing correctness, explain the conflict before implementing.
15. **Precedence.** Latest explicit owner instruction > this file > other project docs > comments or conventions in code. If an owner decision changes the plan, update this file so later agents follow the new version.

## 4. Scope

### 4.1 MVP goals

- Help shoppers in Egypt discover local brands and garments in one place, with prices in EGP.
- Let users save garments to a personal wardrobe that syncs across devices.
- Let users generate a realistic virtual try-on of themselves wearing a selected garment.
- Charge transparently: one credit per successfully delivered try-on image, sold individually and through a subscription that includes credits.
- Earn trust through reliable billing, clear credit history, and careful handling of body photos.
- Launch a focused, polished product for a small curated catalog, then expand.

### 4.2 MVP scope by area

| Area | In the MVP | Not in the MVP |
|---|---|---|
| Discovery | Home with curated edits, brand pages, garment pages, search, and filters such as category, brand, size, color, and price | Personalized feed, AI stylist chat, social feed |
| Catalog | Admin-managed catalog of partner/local Egyptian brands with verified garment data, images, price snapshot, last-checked date, and a link to the brand's official product page | Live inventory sync, self-service brand portal |
| Wardrobe | Saved garments and saved try-on looks ("My Looks"), synced to the signed-in account | Outfit planner, calendar, public wardrobe |
| Try-on | One full-body user photo plus one selected garment per generated image; photo guidance and quality checks; asynchronous generation; private results | Multi-garment try-on, video try-on, body measurements, fit guarantees |
| Payments | Pay-per-image credit purchase, optional credit packs, subscription purchase, renewal, cancellation, and receipts | Storing card data, cash-on-delivery, clothing order payments |
| Accounts | Browsing without an account; sign-in required to save a wardrobe, buy credits, or use try-on | Phone OTP at launch unless approved later |
| Admin | Catalog and media management, pricing/plan management, user credit adjustments with reason, payment/subscription overview, job monitoring, moderation queue, feature/kill switches | Separate admin product, granular multi-team roles |
| Notifications | Transactional email for receipts, payment issues, subscription changes, and try-on completion; in-app status | WhatsApp/SMS/push at launch |
| Orders | Outbound "View at brand" link with click attribution | In-app cart, checkout, shipping, returns, or COD |

### 4.3 Wardrobe terminology

- **Catalog:** the curated collection of brands and garments on the platform.
- **Wardrobe:** a user's saved catalog garments.
- **Look:** a saved try-on result generated by a user.
- **Try-on job:** one request to generate one image.
- **Credit:** the unit consumed by one successfully delivered try-on image.

## 5. Core user flows

### 5.1 Discover and save

1. A visitor browses the public catalog, brand pages, and garment pages without signing in.
2. Filters and search narrow the catalog. Empty, loading, and error states are designed, not afterthoughts.
3. Saving a garment to the wardrobe prompts sign-in if needed, then syncs the item to the user's account.
4. The garment page shows the displayed price, when it was last checked, and a link to the brand's official product page. The platform does not promise that the brand's price or stock is current; make that clear.

### 5.2 Try-on (the paid flow)

1. The user selects a garment from the catalog or wardrobe and chooses "Try on."
2. The user uploads or selects a full-body photo, or reuses a saved body photo if that option is approved.
3. Before anything is charged, the user sees a clear consent notice and the exact credit cost (one credit per image unless the owner sets a different rule).
4. The system validates the photo and checks that the user has enough available credits. If not, it guides the user to buy credits or subscribe.
5. If the photo is unsuitable, tell the user what to fix and let them replace it before spending a credit.
6. On confirmation, the server creates the job, reserves one credit, and sends the job to the try-on provider.
7. The user sees a processing state and can leave the page; the job continues in the background.
8. On success, the result becomes visible and downloadable from the user's private looks, and the reserved credit is captured.
9. On failure, rejection, or timeout, no image was delivered, so the reserved credit is released. A bounded retry for a system failure does not cost another credit.
10. Generating another image, including regenerating after a successful result, is a new job that costs one credit and requires confirmation.

### 5.3 Buy credits or subscribe

1. The user opens "Credits & Plans" and sees the credit balance, ledger history, available offers, and subscription status.
2. Per-image purchase means buying one credit. Credit packs and subscription plans may also be offered once the owner approves their pricing.
3. Checkout uses the payment provider's hosted or hosted-fields flow. The platform never receives or stores raw card details.
4. Credits and subscription entitlements are granted only after a verified server-side webhook or server-side payment verification confirms the payment.
5. Checkout is idempotent: refreshing, double-clicking, or replaying a webhook never grants credits twice.
6. The user receives a receipt or email confirmation and can see the resulting ledger entry.

### 5.4 Manage account and subscription

- The user can view credit balance and history, subscription status, next renewal or end date, and included credits.
- Cancellation takes effect at the end of the paid period unless the owner and payment provider support a different policy. The UI must state exactly what happens to access and unused credits.
- Auto-renewal appears only when the payment method and provider genuinely support it, with explicit consent and a clear renewal price and date. Never describe a manually renewed plan as auto-renewing.
- The user can delete saved photos, individual looks, the reusable body photo, and the account. Deletion must actually delete or irreversibly detach the underlying stored files, not only hide a database row.

## 6. Billing and credit invariants

These rules are non-negotiable unless the owner changes them explicitly in writing and this file is updated:

1. **One delivered image costs one credit.** The cost is always shown and confirmed before a paid job starts. Changing the cost is a server-side product/config change, never a client value.
2. **No delivery, no charge.** Failed, rejected, canceled, or timed-out jobs release the reserved credit. If a provider charges us for a failed job, that is our cost, not the user's credit.
3. **Money is in EGP minor units.** Store and calculate prices in piastres as integers on the server. Format for display only; the currency is EGP.
4. **Credits are integers.** Never use floating-point balances. A balance is derived from the append-only ledger. A cached balance, if added, must be rebuildable from the ledger.
5. **The ledger is append-only.** Every credit movement references its cause: a payment, subscription grant, try-on reservation/capture/release, refund, or admin adjustment with a reason and actor. Corrections are new compensating entries, never edits to history.
6. **Reserve, then capture or release.** A job reserves one credit before it starts. Successful delivery captures it. Terminal failure releases it. A user cannot spend the same reserved credit on another job.
7. **Payments are confirmed server-side.** Redirects and client callbacks are untrusted hints. Only a verified webhook or verified server-side lookup changes payment or entitlement state.
8. **Idempotency everywhere.** Payments, webhooks, subscription renewals, credit grants, job creation, and job completion handlers must tolerate duplicate events safely.
9. **Every paid action is traceable.** A credit entry can be traced to a payment/order and, for try-on, to a job and the user who owns it.
10. **Refunds follow the terms.** A failed try-on releases a credit automatically. Cash refunds, unused-credit refunds, and subscription refunds follow the approved policy and legal review; they are not improvised by agents in code.
11. **Subscriptions are explicit.** Price, billing period, included credits, renewal behavior, cancellation effect, and credit expiry are shown before purchase and stored with the subscription/product version at the time of purchase.
12. **Abuse is handled separately from billing.** Moderation or abuse blocks prevent further jobs; they do not silently invent charges.

### 6.1 Proposed credit and subscription defaults (pending owner approval)

- Pay-per-image: buy **one credit**. Credit packs may be added later as a convenience, but the single-image option must remain.
- Subscription: billed monthly, includes a fixed number of credits per billing period.
- Paid credit-pack credits do not expire. Subscription credits expire at the end of the billing period and do not roll over, unless the owner approves rollover.
- A subscription payment failure starts a grace/dunning flow defined by the owner and provider; it never grants credits before payment is confirmed.
- No free trial or free try-on credit until unit economics and abuse controls are validated and the owner approves it.

## 7. Try-on service plan

### 7.1 Approach

- Try-on is an asynchronous backend pipeline, not a direct call from the browser to an AI vendor. The client submits a job; the backend validates, reserves a credit, calls the provider through an adapter, records costs, and publishes the result privately.
- No provider is selected yet. Evaluate providers in Phase 0 against the criteria below, then document the chosen adapter contract and fallback behavior in an ADR.
- One job = one body photo + one garment + metadata (category, pose guidance, masking hints if available). Multi-garment try-on is post-MVP.
- Jobs move through a clear lifecycle: created/awaiting confirmation → queued → processing → succeeded, failed, rejected, or canceled. Reservation and capture/release are tracked separately from the job state.
- Job status reaches the client through realtime updates or short polling with backoff. Losing the browser tab must not cancel a job.

### 7.2 Provider benchmark (Phase 0)

Choose the provider using evidence, not marketing claims. Test with a benchmark set that includes Egyptian/modest clothing and realistic variety in skin tones, body sizes, and photography conditions.

Evaluate:

- Garment fidelity, pattern and color accuracy, logo/text preservation, and realism.
- Performance on launch garment categories, including full-body and modest garments common among Egyptian brands.
- Latency, failure rate, and maximum image resolution.
- Cost per successful image and per failed attempt, in EGP.
- Data-retention and training terms. User photos must not be used to train provider models. If that cannot be guaranteed contractually, do not use that provider for user photos.
- Safety controls: nudity/sexual content, minors, multiple people, public figures, and non-consensual imagery.
- API reliability, webhook/polling support, rate limits, and local payment/billing practicality for the owner.

### 7.3 Input and output handling

- Accept common image formats up to an approved size limit. Reject oversized, corrupted, animated, or unsupported files with clear messages.
- Strip EXIF and GPS metadata during processing. Do not keep original filenames that may contain personal information.
- Guide users toward a well-lit, full-body, single-person photo with the garment area unobstructed. Keep guidance short and visual.
- Before spending a credit, apply basic suitability checks (single person, adequate resolution, body visible). Do not promise exact size or fit.
- Store source photos and results in private storage. Access only through short-lived signed URLs tied to the owning user or an authorized admin.
- Never allow public or guessable links to photos or results by default. Sharing, if added later, requires explicit per-image consent and revocation.
- Send only what the provider needs. Do not pass user identity, email, or phone to the try-on provider.

### 7.4 Cost, abuse, and operational controls

- Track provider cost, latency, model/version, attempt count, and outcome per job. No photo content in analytics or logs.
- Enforce per-user rate limits and concurrency limits. Stop duplicate submissions for the same photo/garment while a job is active.
- Validate limits: maximum uploads per day, maximum job duration, bounded automatic retries for transient failures only, and no automatic paid regeneration after success.
- Provide an admin kill switch that pauses new try-on jobs without breaking billing or existing results.
- Provide a provider adapter so a fallback provider can be added without changing user-facing flows. Record which provider produced each result.
- Keep output resolution appropriate for web and mobile; do not multiply storage and provider costs without an approved reason.

### 7.5 Content and safety policy

- Try-on is restricted to adults (18+) unless legal review approves otherwise. Users must confirm they are 18+ and consent to processing before upload.
- Prohibit nudity, sexual content, minors, non-consensual depictions, public figures, and illegal or hateful content. Enforce with provider safeguards, input/output checks, and user reporting.
- Use a moderation queue for flagged jobs. Access to flagged images is limited to authorized reviewers and logged.
- Repeated abuse can lead to account suspension. The moderation path must not secretly change anyone's credit balance without a logged, reasoned adjustment.
- Make clear in the UI that try-on images are AI-generated visualizations, not guarantees of fit, size, fabric, or appearance.

## 8. Technical baseline

This baseline is proposed for approval in Phase 0. Once approved, it is binding unless changed by an ADR. The repository currently contains no application code, so the layout and tooling below are targets, not descriptions of what exists.

| Layer | Baseline | Notes |
|---|---|---|
| Client | Expo (current stable at kickoff, pinned) with React Native, React Native Web, and Expo Router | One universal codebase. Responsive web is the first shipping target; native iOS/Android remains possible later without a rewrite. |
| Language | TypeScript in strict mode end to end | Shared schemas and domain logic. Avoid `any` unless justified in review. |
| Styling and UI | React Native primitives and StyleSheet with shared design tokens | Build a small shared component library. Do not add a heavy UI kit or a web-only styling system without an ADR. |
| Public web and SEO | Expo Router static rendering/prerendering for public brand and garment pages | Personal areas are client-rendered. Admin pages are `noindex`. If SEO requirements outgrow this, raise an ADR rather than forking the app. |
| Data fetching and forms | TanStack Query for server state; React Hook Form with shared Zod schemas for forms | Keep domain validation in `packages/core`; reuse it on the server. |
| Backend | Supabase: Postgres, Auth, Storage, Edge Functions, Realtime | Confirm deployment region closest to Egypt. Edge Functions own privileged operations: checkout sessions, webhooks, try-on jobs, credit changes, admin adjustments, and account deletion. |
| Data access | Row Level Security enabled on all user data tables, default deny; private storage buckets; signed URLs | Service-role keys exist only in server environments. Direct client CRUD is allowed only where RLS fully enforces ownership and rules. |
| Payments | Provider-agnostic adapter; Paymob is the first candidate | Validate merchant account, supported methods, webhook behavior, and recurring card-token support before committing. Hosted checkout only; never store card data. |
| Try-on | Provider-agnostic adapter; vendor selected by Phase 0 benchmark | All provider calls go through the backend. No vendor lock-in in UI or domain code. |
| Email | Transactional email provider selected in Phase 0 | Receipts, payment failures, subscription changes, try-on completion. No marketing email at launch without consent. |
| Analytics | Privacy-respecting product analytics, provider TBD | Event data only: no photos, signed URLs, email content, or secrets. |
| Auth | Supabase Auth; email OTP/magic link plus Google as the proposed starting set | Phone OTP later if SMS cost and deliverability are acceptable. Apple sign-in is required if native iOS ships with other social logins. |
| Package management | pnpm workspaces | Shared packages are internal workspace packages. No Turborepo/Nx unless the repo demonstrably needs it. |
| Linting and formatting | ESLint (Expo config) and Prettier, or the ecosystem-standard equivalent approved at kickoff | One configuration for the workspace. CI fails on lint or type errors. |
| Testing | Vitest for domain logic; local Supabase for database/RLS/function tests; Playwright for web end-to-end tests | Mock payment and try-on providers in tests. Add Maestro or equivalent for native only when native ships. |
| CI | Lint, typecheck, unit tests, database/RLS tests, Playwright smoke tests, and a production build | Preview deployments use sandbox keys only. |
| Hosting | Web hosting, domain, email, and production deployment target decided in Phase 0 | Backend on Supabase. Do not buy infrastructure or domains without the owner. |

### 8.1 Target repository layout (once implementation is approved)

- `apps/app/` — the Expo universal app: customer routes and role-gated admin routes (web-focused).
- `packages/core/` — pure domain logic: money, credits, pricing, entitlement rules, shared Zod schemas, state machines. No UI or vendor SDK imports.
- `packages/ui/` — shared React Native components, design tokens, layout primitives.
- `packages/i18n/` — Arabic and English message catalogs, formatting helpers.
- `supabase/` — migrations, Edge Functions, seed data, RLS tests, local configuration.
- `docs/` — ADRs, product specs, pricing and policy documents, operational runbooks.
- `e2e/` — Playwright tests against the web app and local/sandbox backend.

Rules for the codebase once it exists:

- Keep business rules in `packages/core` and enforce them again on the server. Client-side checks are for UX only.
- Do not couple components, database rows, or API payloads directly to a payment or try-on vendor's shape; map through adapters.
- Do not import server secrets or service-role clients into anything shipped to the browser.
- Only variables prefixed with the client-public prefix may hold non-secret configuration. Everything else stays server-side.
- Admin routes in the app are convenience for the MVP. Authorization is enforced in the backend/RLS, not by hiding navigation links. Split admin into its own app only when scale or workflow complexity justifies it.
- Every new dependency needs a clear purpose. Prefer maintained packages and avoid overlapping tools.

## 9. Conceptual data model

Names are illustrative; exact schema is designed in Phase 1 with migrations and RLS policies.

| Domain | Core records | Notes |
|---|---|---|
| Identity | Profile, consent record | Profile links to auth user. Consent records capture version, timestamp, and scope (try-on processing, terms, marketing separately). |
| Catalog | Brand, category, garment, garment image, garment variant | Garment belongs to a brand. Price snapshot and last-checked time are displayed; the brand's site is the source of truth for purchase. Track image rights/source per asset. |
| Wardrobe | Wardrobe item, look | Both belong to one user. A look references its try-on job and result image. |
| Try-on | Body photo, try-on job, job event | Body photos and results are private files. Jobs store status, selected garment, timestamps, provider/model, cost, and failure code, never raw image bytes in the database. |
| Billing | Product, price/plan version, payment/order, subscription, credit ledger, webhook event, refund/adjustment | Provider event IDs are stored for idempotency. Subscription stores the purchased plan version and period dates. |
| Operations | Admin role, audit log, moderation flag, feature flag | Every admin credit adjustment and access to flagged media writes an audit entry. |

Modeling rules:

- User-owned records carry `user_id` and are protected by RLS. A user can never read or mutate another user's wardrobe, photos, looks, jobs, payments, or ledger.
- Catalog data is publicly readable only when published. Draft/unpublished records are admin-only.
- A webhook event is persisted once per provider event ID and processed idempotently. Processing state is auditable.
- Credit balance is computed from ledger entries; reservations are visible so available credit = confirmed balance minus active reservations.
- Billing records keep the price/plan snapshot used at purchase, so later price changes do not rewrite history.
- Soft deletes are not a substitute for deleting sensitive image files. User deletion must remove or irreversibly anonymize personal data according to the approved retention policy.

## 10. Security, privacy, and legal requirements

- **Sensitive imagery:** body photos, generated looks, and saved body profiles are sensitive personal data. Collect only what is needed, explain why in plain Arabic and English, and obtain explicit consent before upload.
- **No training on user photos:** the platform and its try-on provider must not use user photos to train models. Confirm this in the provider's contract/settings and record the evidence.
- **Proposed retention defaults (pending owner and legal approval):** delete source photos within 24 hours after the job reaches a terminal state unless the user explicitly saves a reusable body photo; delete unsaved generated looks after 30 days; keep saved body photos and saved looks until the user deletes them or the account is deleted. Provider-side retention must be no longer than our policy allows.
- **Deletion and access:** provide self-service deletion for photos, looks, body profiles, and the account. Account deletion disables sign-in, deletes private image files, and removes or anonymizes personal records, while retaining only billing/tax records the law requires. Have a documented process for data access/correction requests.
- **Provider due diligence:** review the payment and try-on providers' security, subprocessors, data location, retention, and breach terms. Sign data-processing agreements where required.
- **Payment security:** hosted checkout or hosted fields only. Never log or store card numbers, CVVs, or full provider payloads containing sensitive data. Verify webhook signatures, enforce replay protection, and use provider test environments.
- **Secrets:** no keys in source control, client bundles, logs, screenshots, or chat. Use environment configuration and a secret manager for production. Rotate any exposed key immediately.
- **Admin access:** least privilege, strong authentication for admins, and audit logs for catalog changes, pricing changes, credit adjustments, refunds, and access to flagged or sensitive media. Admins do not browse user photos as a routine activity.
- **Brand and image rights:** use brand names, logos, and product images only with permission or an appropriate license. Maintain a takedown path for rights holders and a record of where each asset came from.
- **Legal review before launch:** have Egyptian counsel review the privacy policy, terms of use, acceptable-use policy, refund/cancellation terms, subscription disclosures, tax/VAT and invoicing, e-commerce/consumer-protection obligations, and personal-data obligations (including Egypt's Personal Data Protection Law). This document is a product plan, not legal advice.
- **Consumer clarity:** show total price, currency, billing frequency, renewal terms, cancellation steps, and what a credit buys before purchase. Do not use dark patterns or pre-checked consent.

## 11. Localization, accessibility, and UX quality

- **Languages:** Arabic (Egyptian tone) and English are required from the first UI. Arabic is the proposed default language for Egypt; confirm in Phase 0. Every user-facing string, email, error, and notification must exist in both languages. No hardcoded copy. Do not translate Egyptian brand names.
- **RTL:** the entire layout, navigation, icons with direction, forms, and email templates must work right-to-left. Use logical left/right properties rather than hardcoded sides. Test both directions on every screen.
- **Numbers and formats:** format prices as EGP for the active locale; use locale-aware dates and times with Africa/Cairo as the business timezone. Egyptian phone validation if phone numbers are collected.
- **Fit for the market:** design for mid-range Android phones, slower mobile networks, and data-conscious users. Optimize images, use responsive sizes, and avoid heavy animation. Include modest clothing and full-body garments in design and testing.
- **Accessibility:** target WCAG 2.2 AA on the web. Keyboard-operable controls, visible focus, sufficient contrast, proper labels, semantic headings where the platform allows, meaningful alt text, captions/transcripts for media if added, and accessible error announcements. Minimum touch target of 44×44 points.
- **Core states:** every data screen needs loading, empty, error, offline/timeout, and success states. Payment and try-on failures must say what happened, whether a credit was returned, and what to do next.
- **Trust:** before charging, show the cost in credits and the equivalent EGP value when known. After charging, show the ledger entry. Make cancellation and photo deletion easy to find.

## 12. Delivery plan and phase gates

"Not started" is the status for every phase. Do not skip gates. Deliverables and exit criteria may be refined with the owner, but scope cannot silently expand.

| Phase | Goal | Key deliverables | Exit criteria |
|---|---|---|---|
| 0. Planning and decisions | Lock the business and technical choices before building | Owner answers in section 15; brand/catalog sourcing plan; pricing model; payment provider validation; try-on provider benchmark and selection; privacy/retention proposal; ADRs for stack and providers; this file updated | Owner explicitly approves Phase 0 decisions and authorizes Phase 1 |
| 1. Foundation | A solid universal app and backend skeleton | Monorepo and tooling; Expo web shell; design tokens; Arabic/English with RTL; Supabase local setup; auth; baseline RLS; CI; environment/secret conventions; error and loading patterns | App builds and loads on web; signed-in session works; `ar` RTL and `en` LTR shell verified; lint/typecheck/tests/CI green; no secrets in client |
| 2. Catalog and wardrobe | Browsing, saving, and admin catalog | Brands, garments, categories, images, search/filter, brand and garment pages with SEO metadata; wardrobe; admin catalog CRUD and publish controls; catalog source/permission records | Seeded catalog browsable in both languages; signed-in user can save/remove wardrobe items; RLS tests prove isolation; admin publishing restricted; outbound links tracked |
| 3. Payments, credits, subscriptions | Correct money before adding generation cost | Credit ledger; products/plans/prices; hosted checkout; webhook verification and idempotency; per-image purchase, packs if approved; subscription purchase/renewal/cancel; receipts; balance/history UI; admin adjustments with audit; refund/dispute procedures | Domain and integration tests cover duplicate webhooks, failed payments, renewals, cancellation, reservations, and ledger rebuild; sandbox purchase grants credits once; no client callback can grant credits; owner signs off on terms/prices |
| 4. Try-on | Ship the paid feature end to end | Consent and age confirmation; upload and quality checks; private storage with signed URLs; job queue and provider adapter; credit reserve/capture/release; status updates; results and My Looks; moderation and kill switch; cost/latency tracking; retention and deletion jobs | One garment + one photo produces a private result in sandbox; failed jobs release credits; duplicates and retries are safe; cross-user access tests fail closed; deletion removes files; kill switch works; benchmarked quality is acceptable on launch categories |
| 5. Hardening and beta | Launch safely | Playwright end-to-end journeys; accessibility and cross-browser checks; performance and image optimization; analytics and cost dashboards; error monitoring; runbooks for payment incidents, provider outage, and takedown; legal pages live; closed beta with test-mode billing unless owner approves live pilot | No open critical/high security issues; all core flows pass in both languages and directions; support/refund/incident runbooks exercised; owner approves production launch |
| 6. Post-MVP | Expand only after evidence | Self-service brand portal; in-app garment checkout/orders/returns; native iOS/Android builds; affiliate program; multi-garment try-on; saved body profiles if not already approved; recommendations/social features | Each item is separately specified, prioritized, and approved |

Phase 0 may include a small throwaway provider benchmark using owned/licensed images and synthetic or consented test photos. That work must not become production code or use real user data.

**Status note (2026-12-15):** The owner approved a deviation: the basic Expo + TypeScript + Expo Router web shell was scaffolded early (before full Phase 0 sign-off) at the owner's explicit request. This is the foundation for Phase 1 work ("basic web shell only" scope: no Supabase, no auth, no i18n yet). See section 15, D16.

**Status note (2026-12-15, landing screen):** The landing/home screen was built from the owner-supplied "Dolap" design mock (React Native Web + Expo Router, static output). It is a single landing page: sticky site header, hero with a try-on showcase, a "why it feels easier" features section, a local-brands strip, and a footer. Design tokens were ported to `src/constants/dolap-tokens.ts`; all copy/mock imagery/prices live in `src/constants/home-data.ts`. `explore.tsx` and `virtual-try-on.tsx` are placeholder screens the landing CTAs link to. No real catalog, auth, payments, or try-on logic exists yet.

**Status note (2026-12-16, (tabs) route group):** At the owner's request, the landing was split out of `src/app/index.tsx` into a `(tabs)` route group so `/` is a free route. Structure: `src/app/(tabs)/_layout.tsx` (JavaScript `Tabs` navigator from expo-router, SDK 58+) defined a bottom tab bar; the bar was removed at the owner's request the same day, so `src/app/(tabs)/_layout.tsx` is now a plain `Slot` (route group only, no footer tab bar). New `src/app/index.tsx` at `/` is a minimal placeholder linking to `/home`, owned by the owner to repurpose. Brand profile "Back" and the header nav/CTA hrefs now target `/home` and `/explore`; the header's brand name is a link to `/home` (owner request, 2026-12-16). The template's leftover `src/components/app-tabs*.tsx` (referencing `@/constants/theme`) is unused and may be removed. No doc/ADR impact on billing or scope; purely routing.

**Status note (2026-12-16, home categories section):** At the owner's request, a "Shop by Category" section was added to the home screen (`/home`): `src/components/home/categories-section.tsx` + a `categories` block in `home-data.ts`. Four image-tile cards — **Tops, Bottoms, Knitwear, Shoes** — each with a label chip over the photo (4-up desktop / 2-up mobile), placed between the features section and the local-brands strip on `(tabs)/home.tsx`. All cards link to the `/explore` placeholder (no category filter routes exist yet, Phase 2). **Images are the mock's unlicensed placeholder photos reused from `brand-data.ts`; the Shoes tile is a stand-in photo (no shoe image exists in the mock set)** — all must be replaced with licensed imagery (rule 13, D3). Also this day: the bottom tab bar was removed (owner request; `(tabs)/_layout.tsx` is a plain `Slot`), and the header's "Browse Catalog" CTA is currently commented out in `site-header.tsx` (owner edit) — navigation to `/explore` remains via the hero CTA and "View all pieces" links. The hero's side-card `price` field is commented out in `home-data.ts` (owner edit) and not rendered.

**Status note (2026-12-15, brand profile screen):** The **brand profile** screen was built from the owner-supplied "Dolap — Website Brand Profile" design mock at route `/brands/[slug]` (static output). Only the mock's brand, **Khatt Studio** (`/brands/khatt-studio`), is pre-rendered via `generateStaticParams`; any other slug shows an honest "brand not found" state. It has the sticky `SiteHeader`, a banner image, a brand identity row (monogram, name + Arabic mark, `verified` icon, description, a 3-up stats strip, and a "Follow" toggle), a row of working category filter chips with a live piece count, a responsive 4/3/2-up garment grid, and the standard `SiteFooter`. Garment cards have a "Try-On" badge (→ `/virtual-try-on`) and a save-heart toggle. **All brand content is mock placeholder data** in `src/constants/brand-data.ts` (unlicensed images, invented stats, owner-unapproved prices). "Follow" and "Save" are local, per-visit visual state only — nothing is persisted (no auth/wardrobe yet, Phase 1/2). The landing's Khatt Studio brand card links to this page; other mock brands stay pointed at the `/explore` placeholder.
⚠️ **Icons:** `DIcon` (`src/components/home/icon.tsx`) renders via `expo-symbols`. The mocks use a Material "filled" glyph variant (the FILL variation axis) for the active save state, but expo-symbols' bundled static Material fonts don't expose that axis cross-platform, so the active/saved state is conveyed by **tint color** (primary terracotta vs. muted) instead. If a true filled glyph is required later, it belongs to the real design-system phase, not this mock.
**Status note (2026-12-15, item detail screen):** The **item detail** screen was built from the owner-supplied "Dolap — Website Item Detail" design mock at route `/items/[itemId]` (static output). Items are resolved by globally-unique slug (one brand in the mock); `generateStaticParams` pre-renders every mock item with detail content (four Khatt Studio pieces). Unknown ids render an honest "item not found" state. The page has the sticky `SiteHeader`, the mock breadcrumb (Explore / Brand / Item — the brand part links to the brand profile), a 4:5 hero photo with a material badge, a brand row with `verified` icon and a static share control, title + price, description, a working **size selector** (local state only — no order system), the **Virtual Try-On callout card** (its "1st Try Free"/"15 EGP per hit" wording is flagged mock copy from the design file — D4 open, never wired to billing), and the **Save to Closet / Try On** action row (save is per-visit visual state only; Try On links to the `/virtual-try-on` status placeholder). Brand cards on the brand profile now deep-link to their item page. All content is mock placeholder data in `brand-data.ts` (`detail` field per item).

⚠️ **Owner decision needed (D2):** the mock uses the working name **"Dolap"**, but the app is still named `kkiswa` in `package.json`/`app.json`. Reconcile before launch. All landing content is mock placeholder data, not licensed/real catalog.

**Status note (2026-12-16, explore screen):** At the owner's request, the **Explore/catalog screen** (`(tabs)/explore.tsx`) was built out of its "coming soon" placeholder: a **"Shop by brand" switcher** (`src/components/explore/explore-brand-switcher.tsx`) of brand-logo chips (monogram circle on brand accent, `brand-logo.tsx`) that swaps which brand's pieces the sections show, plus a **"View all"** chip that navigates to the new `/brands` listing (`src/app/brands/index.tsx`). Under the switcher, the screen is divided into **four sections — Tops, Bottoms, Knitwear, Shoes** (`exploreSections` in `brand-data.ts`, matching the home "Shop by Category" tiles; `explore-category-section.tsx` renders each section's grid via the shared `BrandItemCard`, with per-brand piece counts and an honest empty state per category). To make switching meaningful, **three new mock brands** (Nile Loom, Qamar Wear, Bazar & Co — names already in the landing mock) were added to `brand-data.ts`, each with `monogram`/`accent` logo fields and tops/bottoms/knitwear/shoes items (Khatt Studio gained knitwear + shoes items). All content remains mock placeholder data: **invented stats and owner-unapproved prices, reused unlicensed mock photos, and the shoe items are stand-in photos** (no licensed shoe imagery exists yet; rule 13, D3). Brand selection is per-visit client state (Phase 2 will move it to the URL); save toggles are local visual state only.
⚠️ **Same-day follow-up (same owner request, day continued):** the **brand profile page** (`/brands/[slug]`) was also re-divided into the **same four sections** (Tops / Bottoms / Knitwear / Shoes) via the shared `ExploreCategorySection` (which gained a `showBrandName` flag — off on the brand page, since the name is obvious there; its section header shows the per-category piece count without the "· Brand" suffix). The old mock's category filter chips (All / Shirts & Polos / Trousers) and the single "Collection" grid (`collection-section.tsx`) were **removed** with the page change; each brand's items are now grouped by the four shared categories. **Same follow-up (owner request):** the brand profile's **Follow button** and **Rating** stat were removed from `BrandOverviewSection` (stats strip now shows only Pieces + Try-On counts; dead `followBtn` styles and `useState`/`Pressable` imports cleaned up). The `stats.rating` field remains in the `Brand` mock data but is simply not rendered.
**Status note (2026-12-16, try-on provider + screen):** At the owner's request, a **provider-agnostic try-on service** was built so the future vendor can be swapped without touching any UI (AGENTS.md §7: no vendor lock-in in UI or domain code). Structure — `src/services/try-on/`: `types.ts` (the `TryOnProvider` contract: `name`, `validate`, `createJob`, `getStatus` + job lifecycle types; nothing above it may import a vendor SDK, ever), `mock-provider.ts` (**clearly mocked** per rule 9 — no AI, no network calls, no billing; a job ticks for a few seconds and "completes" by returning the *garment* photo as the result; in-memory only, capped at 5 jobs, input photos never persisted; a deterministic `"fail"` hook in garment/photo labels fails a job for testing error states), and `index.ts` — the **single swap point** (`tryOnService` singleton, currently `new MockProvider()`) plus the `useTryOnJob` hook (validate → create → poll → terminal state; regenerating is a new job per §5.2; **no billing/credits in this hook — D4 open**). The `/virtual-try-on` screen was re-built from its "coming soon" placeholder: `PhotoPicker` (`src/components/try-on/photo-picker.tsx`, via `expo-image-picker` `launchImageLibraryAsync` — file picker on web, gallery on native) + `GarmentPicker` (`src/components/try-on/garment-picker.tsx`, horizontal chip list of all `tryOnAvailable` items across the mock catalog) + cost notice ("1 credit per image when live; failed jobs never cost" — EGP value is D4-open, **never wired to billing**) + progress bar, mock-result state labeled as such, and a failed state with retry/start-over. `expo-image-picker` was added to `app.json` plugins. **The picked photo lives in memory for the single mock job only — never uploaded, persisted, or logged (rules 7/8/10).** The mock provider makes no network calls, so no live spend is possible in dev (rule 8). **Still open for Phase 4:** consent/age gate (D11), real provider selection via the §7.2 benchmark (D6), server-side jobs/credits (D4), and the real pipeline's private signed-URL storage (D10).
⚠️ **Same-day follow-up (owner request):** every **Try On** button/badge that appears on a specific item (the "Try-On" badge on `BrandItemCard` in the explore grid and the "Try On — Free" button on the item detail panel) now deep-links to `/virtual-try-on?garment=<item name>` (helper `tryOnHref` + resolver `findItemByName` in `brand-data.ts`; names are unique in the mock catalog). The try-on screen reads the query param and **pre-selects that garment** (via `useLocalSearchParams` + `useMemo`, initial state only — the user can still change it in the garment picker). A bare `/virtual-try-on` visit still picks the user's own garment. Nothing persists across visits.
**Status note (2026-12-17, saved/favorite items cache):** At the owner's request, the save-heart toggles on garment cards and item pages — previously per-visit visual state only — now persist to the browser's `localStorage` via a shared hook, `src/hooks/use-saved-items.ts` (key `kkiswa.saved-items.v1`, keyed by globally-unique item `name`). Favorites now survive reloads/new visits and stay **consistent across the explore screen, brand profiles, and item detail pages** (the three screens that use heart toggles all go through the hook; design-mock `initiallySaved` presets remain only as fallback for items the user has never toggled). Cross-tab sync via the `storage` event. Honest scope: **device-local cache only** — no account/wardrobe backend yet (Phase 2), so no cross-device sync; on platforms without `localStorage` (native today) it degrades to in-memory state, the previous behavior. Also this day: the try-on screen's uploaded photo preview is now full card width (3:4, max 480px) above the buttons, and the mock result image is full-width (max 560px) with a **Download image** action (web: blob save as `mock-try-on-<garment-slug>.<ext>`, CORS-fail fallback opens the image; native-ready: OS share sheet).
**Status note (2026-12-17, SN2 Studios brand page):** At the owner's request, a **real-brand profile page was added for [SN2 Studios](https://sn2studios.co/)** at `/brands/sn2-studios` — **with a recorded rule 13 EXCEPTION**: the owner provided the brand's website and explicitly approved using its real name, product names, descriptions, list prices, and product photos **while permission is still pending**. The owner confirmed: **the website will not launch until SN2 Studios permission is confirmed** — this is a hard launch blocker. To comply with "some not all" (subset), only **5 of the brand's ~62 products** are in the catalog (reversible fur jacket, black knitted crewneck, grey crewneck, washed striped LS tee, light grey sweatpants), 5 of which also have full item-detail pages (`detail` slugs in `brand-data.ts`) and all 5 are `tryOnAvailable`, so the full browse → item → Try On flow can be exercised on this brand. All SN2 data was captured from the brand's public Shopify product JSON on 2026-12-17 (prices are real list prices at capture time, now a static snapshot); every image's `imageAlt` records its source and the pending-permission status. **Image caching (2026-12-17, owner request):** because the mock-design placeholder images on `lh3.googleusercontent.com` send `Cache-Control: private` (not browser-cacheable), all SN2 item photos + the banner (6 files) were **downloaded from the brand CDN into the repo at `public/images/sn2/`** (Expo static files — served locally in dev and copied into every production export, so they load offline and are never re-fetched). `brand-data.ts` references them by app-relative path (`/images/sn2/…`), not CDN URLs. The mock brands' `lh3.googleusercontent.com` placeholder photos are still remote (uncacheable) — they must be replaced with licensed imagery before launch anyway (rule 13, D3), at which point they should also be self-hosted under `public/`. Supporting data-model changes: `Brand.nameAr` and `Brand.stats.rating` are now optional (SN2 has no Arabic mark — overview monogram falls back to the name's first letter; no rating invented — the `/brands` listing hides the rating in that case), and a new optional `Brand.permissionNote` renders an "error container" notice under the brand description on the profile page and a "permission pending" suffix on the `/brands` listing card. SN2 is `verified: false` (we must not claim a partnership that doesn't exist). **Action item before launch:** obtain SN2 Studios permission for the name, imagery, and data used (or remove the brand), re-check prices, and re-confirm the launch blocker. `generateStaticParams` pre-renders the new pages automatically (data-driven from `brands`). Verified: tsc, lint, and a static export including `brands/sn2-studios.html` + all 5 SN2 item pages with correct Try On deep links.

## 13. Definition of Done

A task is done only when all applicable items are true:

- Acceptance criteria in the task or spec are met, and nothing outside the approved scope was added.
- Behavior works in Arabic (RTL) and English (LTR), with no hardcoded strings.
- Loading, empty, error, offline, and retry states are handled for affected screens.
- Billing or try-on changes include tests for failure paths: duplicate events, timeout, retry, insufficient credits, provider error, cancellation, and unauthorized access.
- RLS/authorization tests prove one user cannot read or change another user's data by changing IDs or URLs.
- No secrets, tokens, personal data, or images appear in logs, analytics, fixtures, or commits.
- Typecheck, lint, unit tests, relevant integration/RLS tests, and end-to-end tests pass, or the report explains exactly what was not run.
- UI changes were checked on a narrow mobile viewport and a desktop viewport, with keyboard and basic accessibility checks.
- Documentation, ADRs, environment examples, and runbooks are updated when behavior or setup changes.
- The completion report is concise and lists what changed, how it was verified, and remaining risks or owner decisions.

## 14. Glossary

- **Body photo:** a photo supplied by a user for try-on. Sensitive and private.
- **Capture:** converting a reserved credit into a spent credit after a result is delivered.
- **Credit:** one unit that pays for one successfully delivered try-on image.
- **Ledger:** the append-only record of every credit movement.
- **Look:** a saved try-on result owned by a user.
- **Release:** returning a reserved credit to the user's available balance when a job does not deliver an image.
- **Reserve:** temporarily holding one credit while a job is running so it cannot be spent twice.
- **Try-on job:** a single request to generate one try-on image.

## 15. Open decisions

Defaults are proposals, not approvals. The owner must confirm or change each before the relevant phase is marked done. Record final answers, decision dates, and links to ADRs when resolved.

| # | Decision | Proposed default | Needed by |
|---|---|---|---|
| D1 | Business model: curated catalog with outbound purchase links, or in-app clothing checkout? | Curated catalog and wardrobe with outbound links to each brand's official product page. In-app checkout is post-MVP. | Phase 0 |
| D2 | Product/brand name, domain, logo, tone, and visual direction | None. Owner supplies. Do not invent. | Phase 0 |
| D3 | Launch brands, catalog size, garment categories, and image/content permissions | Small curated set of partner brands; launch only try-on categories that pass the benchmark. Written permission per brand/asset. | Phase 0 |
| D4 | Pricing: price per image, credit pack sizes, subscription price, included credits, rollover, expiry, free trial | One credit per image; single-credit purchase; monthly subscription with included credits; no rollover; paid credits do not expire; subscription credits expire at period end; no free trial. Exact amounts TBD. | Before Phase 3 |
| D5 | Payment provider and recurring billing method | Paymob adapter first, subject to account approval and confirmed support for recurring card tokenization. If auto-renewal is not viable, sell non-renewing periods or choose another provider; never fake renewal. | Phase 0 |
| D6 | Try-on provider, model, quality bar, latency budget, and per-image cost ceiling | Benchmark in Phase 0. Start with one garment + one full-body photo. No vendor selected. | Phase 0 |
| D7 | Platforms after responsive web | Web first, architecture native-ready. Native builds only after product-market validation. | Phase 0 |
| D8 | Default language and tone | Arabic (Egyptian friendly tone) default, English secondary. Owner confirms. | Phase 1 |
| D9 | Sign-in methods and guest behavior | Browsing is public; sign-in required for wardrobe, try-on, and purchases. Email OTP plus Google at launch; phone OTP later. Guest-local wardrobe only if conversion data justifies it. | Phase 1 |
| D10 | Photo retention and reusable body profile | Sources auto-delete within 24 hours after terminal job unless saved as a reusable body profile; unsaved looks expire after 30 days; saved items remain until the user deletes them. Legal review required. | Before Phase 4 |
| D11 | Age limit and consent wording | 18+ for try-on; explicit, versioned consent in Arabic and English. Legal review required. | Before Phase 4 |
| D12 | Refund, cancellation, and failed-payment policy in customer terms | Failed try-on always returns the credit. Cash refund and subscription policies follow the approved terms and legal review. | Before Phase 3 launch |
| D13 | Transactional email, hosting, domain, and production deployment target | None selected. Owner approves accounts and costs. | Phase 0/1 |
| D14 | Admin product shape | Role-gated web routes inside the universal app for the MVP; split into a separate admin app if workflows demand it. | Phase 1 |
| D15 | Launch timeline, budget, and who owns brand partnerships and catalog data | None. Owner supplies. | Phase 0 |
| D16 | Early scaffold decision | Owner approved scaffolding the basic Expo/TS web shell on 2026-12-15 without full Phase 0 sign-off (basic shell only, no Supabase/auth). Remaining Phase 0 items still open. | Decided 2026-12-15 |
| D17 | Brand name: mock uses **"Dolap"**, app is named `kkiswa` | The landing design mock is branded "Dolap"/"دولاب"; `package.json` and `app.json` still use `kkiswa`. Owner must confirm the final product/brand name and whether the mock's name is authoritative. Until confirmed, both names are placeholders. | Open — confirm before launch (relates to D2) |

---

## 16. Expo development rules (added 2026-12-15, from the default Expo template)

This is an Expo/React Native mobile application. Prioritize mobile-first patterns, performance, and cross-platform compatibility.

### Expo has changed — do not trust your training data

Expo ships breaking changes every SDK release. APIs you remember are likely renamed, moved, or removed. Before writing any code that touches an Expo, EAS, or React Native API:

1. Read the major version of the `expo` package in `package.json`.
2. Fetch the matching versioned docs: `https://docs.expo.dev/versions/v<major>.0.0/`
3. For anything else, fetch https://docs.expo.dev/llms.txt — an index of all Expo docs with corrections to common LLM misconceptions. Follow its links to the specific page you need; never answer from memory.

### Commands

Use `bunx` instead of `npx` if the project uses bun (`bun.lock` present).

```bash
npx expo install <package>  # ALWAYS use instead of npm/yarn/pnpm/bun add — resolves SDK-compatible versions
npx expo start              # start the dev server
npx expo lint               # lint
npx tsc --noEmit            # typecheck
npx expo-doctor             # diagnose dependency and config issues
npx expo install --fix      # fix incompatible package versions
```

Run lint and typecheck before declaring any task done.

### Navigation & Routing

- Use **Expo Router** for all navigation. Routes live in `src/app/` — every file there is a screen, `_layout.tsx` files define navigators. Keep non-route code (components, hooks, utils) outside `src/app/`.
- Import `Link`, `router`, and `useLocalSearchParams` from `expo-router`.
- Docs: https://docs.expo.dev/router/introduction.md

### Building with EAS

Use EAS to build, sign, and submit the app in the cloud (`eas build`, `eas submit`) and to ship over-the-air updates (`eas update`) — no local Xcode or Android Studio required. Run EAS CLI as `bunx eas-cli <command>` in Bun projects, or `npx eas-cli@latest <command>` otherwise; substitute that for bare `eas` in docs examples.
Docs: https://docs.expo.dev/eas/index.md

### Rules

- If `ios/` and `android/` directories do not exist, they are generated (Continuous Native Generation). Never create or edit them by hand — configure native behavior in `app.json` and config plugins.
- Expo Go only includes its bundled native modules. After adding a library with native code, the app needs a development build: `npx expo run:ios|android` locally, or `eas build --profile development`.
- Prefer recommended Expo modules over third-party libraries, and check your available skills before adding dependencies. Docs: https://docs.expo.dev/versions/latest/index.md
