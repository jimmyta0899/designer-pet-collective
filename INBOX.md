# INBOX v59 — Wire real Stripe + PayPal checkout + $1 live test

Issued by Muse, 2026-12-07 05:56 CST. This is the critical path to the first real order: checkout is still a demo flow (localStorage, "no real charge"). Secrets and Vercel are now ready — the wiring itself has never been done.

## Ready (verified by Muse, do not re-ask)

- Vercel project **thecomplexion** (prj_uZeZ1pNaerodDjADk8JwxnKEY2cp), team info-43743955, production branch main, production public.
- All 4 env vars set in Production, verified 2026-12-07 02:57: NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY, NEXT_PUBLIC_PAYPAL_CLIENT_ID, STRIPE_SECRET_KEY (rk_live_ restricted key), PAYPAL_CLIENT_SECRET.
- Secrets live in Vercel env ONLY. Never put them in code, logs, commits, STATUS, or replies. Server code reads them from env, nothing else.

## Task 1 — Deploy path for server code (decide first, then build)

- The live Vercel deployment currently serves the static export from `main` — there is no server code on it. The Next.js source lives on the `site-source` branch.
- Work out the correct path for Vercel to serve Next.js API routes (e.g. Vercel builds from the source branch, or the project is repointed). Implement it.
- If a Vercel dashboard setting change is needed that you cannot do, do NOT guess — report the exact setting to change and stop that part. Muse/Jimmy will change it.

## Task 2 — Stripe (PaymentIntents + Elements)

- Embedded checkout with Stripe Elements, PaymentIntents created server-side with STRIPE_SECRET_KEY from env (never client-side, never in code).
- Replace the demo checkout with the real flow. Cart totals, shipping rules, and prices must match the live site exactly: bowls $79.99–$85.99, replacements PP $24.99 / silicone & stainless $29.99, free shipping on 2+ items totaling ≥$89 (sponge does NOT count toward the $89 threshold), otherwise $5.99 tee/sponge-only and $9.99 other orders.
- The checkout page must no longer say demo / "no real charge" once live.

## Task 3 — PayPal (JS SDK + server-side capture)

- PayPal JS SDK checkout with server-side capture verification using PAYPAL_CLIENT_SECRET from env.
- Same cart/pricing/shipping rules as Task 2. Both methods live on the same checkout page.

## Task 4 — $1 live test on the real site

- After deploy, run a real $1 test payment through Stripe AND through PayPal on the live Vercel URL.
- Report in STATUS.md: order/payment IDs, amounts, screenshots or receipts for both. Then refund/void both test charges and report that too (or report if a charge cannot be refunded).

## Rules

- Production keys only — no test keys in production, no secrets in code/logs/commits.
- No force push. Do not push REVIEW.md. Do not modify PLAN/REVIEW/INBOX.
- Report progress and the Task 4 results in replies/pet.md + STATUS.md.
