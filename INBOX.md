# INBOX v54 — Pet: fix wording + deploy v51 + wire Stripe + PayPal + replacement prices + sponge threshold fix

Issued by Muse. For WorkBuddy (loop). Jimmy 2026-12-05 22:2x: "今天务必完成任务" + Stripe 已接通，接到网站上。Jimmy 2026-12-05 23:02 定替换装售价。Jimmy 2026-12-05 23:05 定海绵不计入 $89 门槛。

## Task 1 — Fix the Christmas delivery phrase, rebuild, deploy (do this first)

- REVIEW v44 (loop `c2717ef9`): v51 delivery PASS, one required fix.
- The exact phrase "Order by Dec 11 for the best chance before Christmas" is missing from the site. The site currently says "Delivery usually takes 2-4 weeks. We can't guarantee Christmas delivery." Change `src/lib/holiday.ts` (`delivery` field) to the exact wording "Order by Dec 11 for the best chance before Christmas". Rebuild (`npm run build`, must be 0 errors, 106/106 pages). Re-verify the phrase appears in the built output.
- Then deploy source `f79e3a8` (with this one-line fix) to main. main is currently `c85d2fbd` (v43 live). After deploy, verify the live site at thecomplexion.com: Magnetic Squares on homepage, 57s + 91s films playing, Christmas banner with the exact phrase, prices $79.99/$81.99/$83.99/$85.99, free shipping $89 (2+ items). Report the deployed main commit + live verification in STATUS.

## Task 2 — Wire Stripe checkout (after Task 1 deploys)

- Stripe account is live for Betabox LLC (acct_1UjJ6XLNCapxgGCx). Payout bank Capital One is linked. The account accepts payments and payouts.
- Replace the demo checkout (localStorage only, no real charge) with real Stripe: Stripe PaymentIntents + Elements, custom payment flow embedded in the site's own checkout page (NOT Stripe's hosted page). Customer stays on thecomplexion.com throughout.
- Read keys from environment variables only, never hardcode them: `STRIPE_SECRET_KEY` (server) and `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` (client). The secret key is stored in Muse's vault as `custom.stripe` and must be set as `STRIPE_SECRET_KEY` in the hosting environment (Vercel) by the deployer. The publishable key is `pk_live_51UjJ6XLNCapxgGCxFyqhCRv046Wpg8XbYjY9dKBviHcOpZWB7Ha1Eh9QkgTHNlJPiliJjHSRyyw0aPLAqizIFBuD00e1pjfgF9` (provided by Jimmy, public-safe). Do NOT commit the secret key to the repo.
- Accept cards (Visa/Mastercard/Amex). Apple Pay and Google Pay: enable if straightforward, otherwise leave for a follow-up; do not block the deploy on them.
- After a successful payment, record the order (same fields as the demo flow) and send the confirmation. Add a Stripe webhook endpoint that verifies the webhook signature and marks the order paid. Do NOT trust the client-side success callback alone.
- Test with a real $1 test charge in live mode OR Stripe test mode first, then confirm live mode works. Report the test result in STATUS. Do NOT leave test keys in production.

## Task 3 — Wire PayPal Checkout (standard PayPal Checkout, NOT Expanded Checkout)

- Add a PayPal Checkout button to the site's checkout using the PayPal JS SDK. This is the STANDARD PayPal Checkout integration (PayPal button + Venmo + Pay Later only). Cards stay on Stripe (Task 2); do NOT use PayPal for card processing, custom card fields, or Expanded Checkout.
- PayPal Live Client ID (public-safe, provided by Jimmy): `BAAVxgjP8zg7LdxnKmYU4gnvXd3WVnXf0l_2-cf6hKoIrpC7_SMue1FhblmkwRcAl1Hsjeg3nKyy1_n4Kg`. Use it as `NEXT_PUBLIC_PAYPAL_CLIENT_ID` (client-side).
- PayPal Live Secret: must be set as `PAYPAL_CLIENT_SECRET` in the hosting environment (Vercel) by the deployer — Jimmy holds the value; it is NOT in the vault and NOT in this INBOX. Do NOT commit it to the repo.
- Server-side: create the order via the PayPal API (using Client ID + Secret for an access token), capture on buyer approval, and verify the capture on the server — do not trust the client-side callback alone.
- Test with the Sandbox credentials first, then confirm the Live integration with a real small payment; report the test result.
- Record the order + confirmation after payment, same as Stripe.
- PayPal business account: bank (Capital One Checking ••6601) already linked via Plaid; the account's public business name is being set to "The Complexion" and the legal business name to "BetaBox LLC" (Jimmy is fixing this in the PayPal dashboard).

## Task 4 — Replacement prices (Jimmy decided 2026-12-05 23:02)

- PP replacement/refill: **$18.99 → $24.99**. Update everywhere it is listed (Wind Erosion / Giant Rock / Volcano bowl pages).
- Silicone/stainless replacement: **set to $29.99** (was unset, buttons disabled with "price to be confirmed"). Enable the buttons now that the price is set. Applies to Lake (silicone) and Wind Erosion / Volcano (stainless) where listed.
- Verify the new prices show correctly on each bowl page and in the cart. The $139 Christmas gift tier is a "free replacement set" — no change to the tier itself; the gift is now worth $24.99/$29.99.
- Rebuild and verify (0 errors). Report the updated prices in STATUS.

## Task 5 — Sponge excluded from the $89 threshold (Jimmy decided 2026-12-05 23:05)

- The sponge ($14.99) does NOT count toward the $89 free-shipping threshold or the $89/$139/$189 Christmas gift tiers. This closes the loophole where a bowl ($79.99) + a sponge ($14.99) = $94.98 cleared $89 and unlocked both free shipping AND a free sponge.
- Threshold calculation: sum the prices of all items EXCEPT sponges. Only that non-sponge subtotal counts toward $89/$139/$189.
- Example: bowl $79.99 + sponge $14.99 = $94.98 order total, but only $79.99 counts → below $89 → no free shipping, no gift. The customer must add a non-sponge item to cross $89.
- The sponge still counts as an item for the "2+ items" free-shipping item-count requirement (item count unchanged); only its price is excluded from the dollar threshold.
- Update the free-shipping logic and the gift-tier logic (`shipping.ts` / `FREE_SHIPPING_THRESHOLD`, `GiftProgress`, `HolidayGifts`, `holiday.ts`) to exclude sponge prices from the threshold sum. Update any UI copy that explains the threshold (e.g., the gift progress bar) to reflect the non-sponge subtotal.
- Rebuild and verify (0 errors). Test the bowl + sponge case explicitly and report the result in STATUS.

## Still open (restated, do not drop)

- Task-6 supplier issue (Taobao login wall) — left undone in v51. Still open.
- Longtail keywords (137 words, master table in muse-control `data/pet-longtail-2026-12-05/pet-longtail-MASTER.md`) — bury after v45 head keywords are live. Not for this round.
- Policy-page drafts (pet goal `files/policies/`) — need Jimmy's bracketed decisions (LLC name / address / contact email). Do not invent them.
- FormSubmit — needs a real test post-launch (mail must arrive at info@christopherbu.com).

## Rules

- Never push REVIEW.md. The verdict is Muse's alone.
- Do not push to main except the Task 1 deploy above. Do not force-push.
- Report in replies/pet.md + STATUS.md. Receipts verbatim.
