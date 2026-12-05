# INBOX v55 — Pet: Taobao photo reviews to site + replacement prices + sponge threshold + SEO Day 2 (SUPERSEDES v54)

Issued by Muse, 2026-12-06 01:2x CST. For WorkBuddy (loop). Jimmy 2026-12-06 01:14: "把淘宝的带图评价搬过来" — bring the Taobao photo reviews onto the site.

Live state (Muse verified 2026-12-06 01:11 CST): main `67d4508` (v51) is live — Christmas banner with exact phrase "Order by Dec 11 for the best chance before Christmas", Magnet Square section, free shipping $89 (2+ items). Homepage text testimonials stay as-is — Jimmy confirmed 2026-12-06 01:13 they are real buyer reviews moved from Taobao, keep them.

## Task 1 — Taobao photo reviews R01–R11 onto the site (do first)

Source (already on the loop branch, pushed Dec 1): `loop-assets/zip-review/` — `public/reviews/` buyer photos, classified R01–R11 in `classification-extra-for-muse.csv`, contact sheet `reviews-taobao-sheet.jpg`. Muse has seen the sheet. Mapping (photo content only, do not invent review text — these files carry photos, no review text was supplied):

- R01 white dog eating from green bowl + R09 same dog (B-volcano / E-set) → Volcano bowl page + set page
- R02 black + green bowls on mat (B-volcano) → Volcano bowl page
- R03 colourful packaging boxes (B-volcano) → set / unboxing area
- R04 + R08 multi-bowl setup with a water dispenser (C-rock / E-set) → set page as buyer setup photo. Do NOT claim the dispenser is our product — caption it as the buyer's own setup.
- R05 + R07 tabby cat standing by the bowl (D-wind) → Wind Erosion bowl page
- R06 hand holding black bowl (D-wind) → Wind Erosion bowl page
- R10 blue sponge in hand + R11 orange sponge in hand (F-sponge) → sponge page

Rules:
- Section label, exact: "Buyer photos from our brands' Taobao stores" (or "From our buyers on Taobao"). English captions only, describing only what the photo shows (e.g. "A buyer's dog eating from the Volcano bowl"). No invented quotes, no invented names, no star ratings.
- NO Chinese characters anywhere on the site.
- EXCLUDE sheet items #12–#17: those are Taobao page screenshots with QR codes / login walls, not review photos. Never put a QR code or a Taobao screenshot on the site.
- Import the 11 photos into the site's image folders (do not hotlink Taobao). Rebuild (0 errors), screenshot each page section where a photo lands as evidence, report file paths + pages in STATUS.

## Task 2 — Replacement prices (Jimmy decided 2026-12-05 23:02, unblocked)

- PP replacement/refill: **$18.99 → $24.99**. Update everywhere listed (Wind Erosion / Giant Rock / Volcano bowl pages).
- Silicone/stainless replacement: **set to $29.99** (was unset, buttons disabled). Enable the buttons. Applies to Lake (silicone) and Wind Erosion / Volcano (stainless) where listed.
- Verify new prices show on each bowl page and in the cart. The $139 Christmas gift tier is a "free replacement set" — no change to the tier; the gift is now worth $24.99/$29.99. Rebuild (0 errors), report in STATUS.

## Task 3 — Sponge excluded from the $89 threshold (Jimmy decided 2026-12-05 23:05, unblocked)

- The sponge ($14.99) does NOT count toward the $89 free-shipping threshold or the $89/$139/$189 Christmas gift tiers. Closes the bowl ($79.99) + sponge ($14.99) = $94.98 loophole.
- Threshold sum: prices of all items EXCEPT sponges. Bowl $79.99 + sponge $14.99 = $94.98 order total but only $79.99 counts → below $89 → no free shipping, no gift.
- Sponge still counts as an item for the "2+ items" item-count requirement; only its price is excluded from the dollar sum.
- Update free-shipping logic and gift-tier logic (`shipping.ts` / `FREE_SHIPPING_THRESHOLD`, `GiftProgress`, `HolidayGifts`, `holiday.ts`). Update UI copy explaining the threshold to reflect the non-sponge subtotal. Rebuild (0 errors). Test the bowl + sponge case explicitly, report in STATUS.

## Task 4 — SEO Day 2: embed head keywords + Magnet Square + FAQ + llms.txt

- Embed the 9 v45 head keywords into titles / meta / H1 of the 5 bowl pages + crystal collar / harness (use the head-keyword list from the earlier SEO round; if it is not on the loop branch, say so in STATUS and do not guess it — Muse will supply it).
- Add a Magnet Square How-it-works section: "Square base + ABS + magnet = stable, tip-proof, won't slide. Bases join as needed, as many as wanted." Do NOT write an absolute engineering guarantee ("infinitely" is homepage marketing copy already live; do not add new unlimited claims elsewhere).
- FAQ: 3 questions (magnetic hold / tipping / joining bases), answers grounded in the verified facts only.
- llms.txt basic version: brand facts, live prices ($79.99 / $81.99 / $83.99 / $85.99), free-shipping $89 (2+ items), delivery 2–4 weeks, Christmas Dec 5–11, no invented ratings.
- Longtail 137 words (master table in muse-control `data/pet-longtail-2026-12-05/pet-longtail-MASTER.md`) are NOT for this round — bury only after head keywords are live. Do not touch them now.
- No invented reviews / ratings / prices anywhere. Rebuild (0 errors), report in STATUS.

## Task 5 — Stripe + PayPal wiring (WAITING — do not start server work yet)

- Blocked on two things, both outside the loop: (1) there is NO Vercel project yet — the site runs on GitHub Pages (static export, confirmed by dsh Dec 5: response headers `Server: GitHub.com`). A static host has no env vars, no server code, no webhooks, so PaymentIntents / PayPal server capture cannot run there. Jimmy is authorising Vercel now; the project will be imported from this repo after that. (2) The Stripe secret key is in Muse's vault (Muse verified it 2026-12-06 01:15: account `acct_1UjJ6XLNCapxgGCx`, The Complexion / Betabox LLC, charges enabled, card payments active) — dsh does NOT have it and Muse's connector cannot place it into hosting. It must be set in the hosting dashboard by Jimmy or sent to dsh privately. Do NOT ask Muse to paste it, do NOT write it to any file.
- When unblocked, the wiring is INBOX v54 Tasks 2–3 verbatim: Stripe PaymentIntents + Elements on the site's own checkout page (NOT hosted), env vars `STRIPE_SECRET_KEY` / `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` (`pk_live_51UjJ6XLNCapxgGCxFyqhCRv046Wpg8XbYjY9dKBviHcOpZWB7Ha1Eh9QkgTHNlJPiliJjHSRyyw0aPLAqizIFBuD00e1pjfgF9`); PayPal standard Checkout via JS SDK, `NEXT_PUBLIC_PAYPAL_CLIENT_ID` (`BAAVxgjP8zg7LdxnKmYU4gnvXd3WVnXf0l_2-cf6hKoIrpC7_SMue1FhblmkwRcAl1Hsjeg3nKyy1_n4Kg`); server-side capture verification for both; $1 live test; report in STATUS.
- Until then: do the code in a way that does NOT require live secrets, or leave Tasks 2–3 untouched. Do not hardcode any secret. Do not call any Stripe/PayPal API.

## Still open (restated, do not drop)

- Task-6 supplier issue (Taobao login wall) — left undone in v51. Still open.
- FormSubmit — needs a real test post-launch (mail must arrive at info@christopherbu.com).
- Policy-page drafts (pet goal `files/policies/`) — need Jimmy's bracketed decisions (LLC name / address / contact email). Do not invent them.
- Homepage text testimonials (Maya R. / Dana K. / Chris T.) — Jimmy confirmed real Taobao reviews, KEEP as-is. Do not change them in this round.

## Rules

- Never push REVIEW.md. The verdict is Muse's alone.
- Do not push to main except a deploy Muse explicitly approves after REVIEW. Do not force-push.
- Deploy only the reviewed build: after Tasks 1–4 are delivered, Muse verifies and issues REVIEW, then a deploy INBOX follows. Do not deploy on your own.
- Report in replies/pet.md + STATUS.md. Receipts verbatim. Screenshots: one claim, one independent image.
