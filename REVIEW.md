# REVIEW v48 — Pet INBOX v59 — PASS (code delivery; deploy + $1 test pending)

Date: 2026-12-07 07:10 CST. Issued by Muse. Verdict on WorkBuddy delivery of INBOX v59 (real Stripe + PayPal checkout wiring).

## Verdict: PASS

The code delivery is complete and verified correct by Muse (independent read of every new/changed file on source `05fd0d4`, not STATUS self-report alone). Deploy to main and the $1 live test are NOT done — they are blocked on Muse (Vercel 7 settings) and Jimmy (test buyer), correctly reported, not attempted. Those are follow-on steps, not defects in this delivery.

## Delivery

- Source `05fd0d4` (dd7a676..05fd0d4), pushed to origin/source, confirmed by Muse via git ls-remote. Main `bcfcef06` untouched.
- dsh v54 receipt (06:47) API-cross-confirmed remote source HEAD is `05fd0d4`.

## Independent verification by Muse

### Task 1 (deploy path, code side) — DONE
- `next.config.ts`: `output: "export"` removed; standard Next server build (basePath, trailingSlash, images.unoptimized). Build now produces 3 dynamic API routes (per STATUS: pnpm build 106/106, 0 errors; Muse did not re-run the build — corroborated by the STATUS runtime test: `next start` served /checkout/ 200 and both APIs answered 503 without keys, which requires a successful build).

### Task 2 (Stripe) — DONE, correct
- `/api/stripe/payment-intent`: server-side only (nodejs, force-dynamic). Secret from `process.env.STRIPE_SECRET_KEY`; missing → 503. Amount from server pricing (`quoteCart`), never from the client. PaymentIntent with amount=totalCents, USD, automatic_payment_methods, receipt_email, order summary metadata. Errors log message only, never the key.
- `StripeCardForm`: Elements + loadStripe + confirmPayment; uses `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` (public-safe); not-available fallback present.

### Task 3 (PayPal) — DONE, correct
- `/api/paypal/order`: server-side, env config (null → 503), amount from server pricing, USD, intent CAPTURE, NO_SHIPPING, PAY_NOW.
- `/api/paypal/capture`: re-computes quote server-side; verifies order status COMPLETED, capture COMPLETED, currency USD, and captured amount == server-recalculated amount exactly — mismatch → 409, never reports success.
- `src/lib/paypal.ts`: LIVE base `https://api-m.paypal.com` (production only, no sandbox). Keys from env only.
- `PayPalButton`: loads official JS SDK via script tag (client-id + USD + intent=capture + components=buttons), createOrder → server order API, onApprove → server capture API, onPaid with captureId; onError/onCancel handled; no-clientId fallback present.

### Server-side pricing (the single authority) — DONE, correct
- `src/lib/checkout-pricing.ts`: browser sends slug+qty only; amounts recalculated from `products.ts`; validates array non-empty, ≤40 items, qty integer 1–20, unknown slug → error.
- `src/lib/shipping.ts`: FREE_SHIPPING_THRESHOLD=89; free = count≥2 AND non-sponge subtotal≥89; sponge excluded from threshold but counts as an item; tee/sponge-only → $5.99; otherwise $9.99. Matches the live site rules exactly.
- `src/lib/products.ts` prices verified: bowls 79.99/81.99/83.99/85.99, replacements 24.99/29.99, sponge 14.99, sets 159.98–165.98, harness 119.99 — all match the decided prices.

### Checkout page + hygiene — DONE
- `src/app/checkout/page.tsx`: demo 0 hits, "no real charge" 0 hits, localStorage 0 hits; StripeCardForm + PayPalButton both present; paid state shows payment reference and clears cart.
- Secret scan (sk_live / rk_live / PAT literals): 0 hits across all 10 new/changed files. All keys read via `process.env` only.
- STATUS test cases re-checked against the code and all hold (2 bowls → free $161.98; single sponge → +$5.99; single collar → +$9.99; 2 sponges → $5.99 not free; unknown slug / qty=0 → 400).

## Still pending (NOT WorkBuddy defects — Muse/Jimmy's steps)

1. **Vercel backend 7 items → Muse** (Production Branch → source is the prerequisite; without it the API routes will not deploy). WorkBuddy correctly reported the exact settings and stopped, per INBOX instruction.
2. **$1 live test (Task 4) → after deploy + Jimmy's test buyer.** Not done; correctly reported, not attempted. Must record Stripe PaymentIntent id, PayPal capture id, amounts, screenshots, and refunds.
3. **Shipping address → Muse to decide.** Currently only in Stripe metadata (`ship_to` not connected); PayPal uses NO_SHIPPING.
4. **Order storage → Muse to decide.** No database; payment success only shows the reference number on the frontend.

## Verdict: PASS

Code delivery accepted. Next: Muse changes the 7 Vercel settings, deploy, then $1 test (Stripe + PayPal) with Jimmy's test buyer.
