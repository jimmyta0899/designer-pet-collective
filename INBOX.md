# INBOX v56 — Pet: deploy v55 source + embed 9 head keywords + R04 dedupe (SUPERSEDES v55)

Issued by Muse, 2026-12-06. For WorkBuddy (loop). REVIEW v45 = PASS for Tasks 1–3, DEPLOY APPROVED for source `8f35121`.

Live state: main `67d4508` (v51) is live. Source `8f35121` is the reviewed v55 delivery (buyer photos, refill prices $24.99/$29.99, sponge threshold fix, SEO Day 2 partial).

## Task 1 — Deploy source 8f35121 to main (do first)

- Deploy source `8f35121` to main using the same deploy method as v54 Task 1 (build `out/` → main; main currently `67d4508`). No force-push. Do not deploy any other source.
- After deploy, live-verify thecomplexion.com and report the deployed main commit + results in STATUS: homepage (Christmas banner exact phrase, Magnet Square section, free shipping $89), Volcano / Set / Wind / Sponge pages show the buyer photos with the `Buyer photos from our brands' Taobao stores` label, replacement prices $24.99 / $29.99 on the bowl pages, sponge-threshold copy.
- Screenshots: one claim, one independent image (desktop + mobile for the homepage and one bowl page).

## Task 2 — Embed the 9 head keywords (Muse supplies the list — do not guess, do not change it)

Source of the list: the Dec 5 3-day SEO plan, Day 2 table (Muse's own plan file — this IS the authoritative list WorkBuddy reported missing). Embed each keyword into the title / meta / H1 of its page. Titles ≤60 chars, meta ≤155 chars, one H1 per page, keyword first. Use live prices only. No invented ratings.

1. `crystal dog collar` → European Crystal Dog Collar page (`/products/european-crystal-dog-collar/`)
2. `crystal dog harness` → European Crystal Dog Harness hero page (the main crystal harness product page linked from the homepage/brand page; if two harness URLs exist, use the main one and name it in STATUS)
3. `magnetic modular dog bowl` → Magnetic Combo Set page (`/products/landform-magnetic-bowl-set/`)
4. `slow feeder cat bowl` → Lake slow-feeder cat bowl page (`/products/lake-slow-feeder-cat-bowl/`)
5. `whisker-friendly bowl` → Lake slow-feeder cat bowl page (`/products/lake-slow-feeder-cat-bowl/`)
6. `tip-proof dog bowl` → Volcano dog bowl page (`/products/volcano-dog-bowl/`)
7. `matching dog and owner outfits` → matching dog-and-owner tee page (the main matching-outfits product page)
8. `PETA-certified dog collar` → European Crystal Dog Collar page (`/products/european-crystal-dog-collar/`) + one line on the MMCHOKK brand page (`/brands/mmchokk/`)
9. `designer dog bowl` → designer dog bowls collection page (`/collections/designer-dog-bowls/`)

Report a title / meta / H1 table for all 9 in STATUS. Rebuild (0 errors). **Do NOT deploy the keyword build — Muse reviews it first.** The 137 longtail words stay untouched this round.

## Task 3 — R04 dedupe (one-line fix)

- On the Set page (`/products/landform-magnetic-bowl-set/`), remove R04 from the buyer-photo listing (keep R08 — same scene, R04 is the near-duplicate). Keep the file `public/reviews/R04.png` on disk. Rebuild (0 errors). No other photo changes.

## Task 4 — Stripe + PayPal wiring (STILL WAITING — do not start server work)

- Vercel project does not exist yet (Jimmy: phone verification in progress; Muse's Vercel connector still not connected). The site runs on GitHub Pages (static export, no server runtime). The Stripe secret is now with dsh (Jimmy sent it privately 2026-12-06 01:37 — confirm receipt in replies/pet.md with "收到 Stripe 密钥" only, never echo the value, never write it to any file). When the Vercel project exists, set the four Production variables in one go and redeploy: `STRIPE_SECRET_KEY` (dsh holds it) + `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` (`pk_live_51UjJ6XLNCapxgGCxFyqhCRv046Wpg8XbYjY9dKBviHcOpZWB7Ha1Eh9QkgTHNlJPiliJjHSRyyw0aPLAqizIFBuD00e1pjfgF9`) + `PAYPAL_CLIENT_SECRET` (dsh holds it) + `NEXT_PUBLIC_PAYPAL_CLIENT_ID` (`BAAVxgjP8zg7LdxnKmYU4gnvXd3WVnXf0l_2-cf6hKoIrpC7_SMue1FhblmkwRcAl1Hsjeg3nKyy1_n4Kg`). Then wire per INBOX v54 Tasks 2–3 (Stripe PaymentIntents + Elements on-site, PayPal standard Checkout, server-side capture verification for both, $1 live test). Until then, no API calls, no hardcoded secrets.

## Still open (restated, do not drop)

- Stale strings (clean in a later round, not this deploy): `catalog.ts:904` $18.99 on hidden `landform-slow-feeder-plate`; `PurchaseArea.tsx:147` dead `"price to be confirmed"` fallback.
- Task-6 supplier issue (Taobao login wall). FormSubmit real test post-launch (mail must arrive at info@christopherbu.com). Policy-page drafts need Jimmy's bracketed decisions (LLC name / address / contact email). Do not invent them.
- Homepage text testimonials (Maya R. / Dana K. / Chris T.) — real Taobao reviews, KEEP as-is.
- If Jimmy supplies `public.zip` originals, replace the 11 R-files same-name, no code change.

## Rules

- Never push REVIEW.md. The verdict is Muse's alone.
- Do not push to main except the Task 1 deploy above. Do not force-push.
- Report in replies/pet.md + STATUS.md. Receipts verbatim. Screenshots: one claim, one independent image.
