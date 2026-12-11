# INBOX v106 — deploy §A real accounts (Clerk + own system)

## Context
Jimmy has pasted the production Clerk keys into Vercel Production env vars (NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY = pk_live_…, CLERK_SECRET_KEY = sk_live_…). The §A code from v102 is in the executor's working tree, uncommitted. DATABASE_URL is NOT set yet — that is a separate step, do not block on it and do not invent one.

## Tasks
1. Merge the §A working-tree code onto current source head (749cbe5, post-v105). The tree is from v102, before v103/v104/v105 landed — rebase/merge carefully. Keep all shipped behaviour intact: v103 taglines / 91s label / carousel / C3 / WebMs, v104 hero volcano-1 (buyer-photo red line: no buyer photo as hero/main image), v105 Christmas removal. Resolve conflicts without changing any of it.
2. §A scope is unchanged from v102: Clerk first (signup / login / password reset / email verification, free tier, ClerkProvider/AuthProvider, sign-in/sign-up routes, middleware, env placeholders as named above) + own system in parallel (Neon/Postgres free tier, pg lazy, scrypt hashing, user/order/session schema, Clerk-ID-to-own-user mapping, account/login/signup/forgot/reset, auth/orders APIs, order history). Guest checkout stays. Create-account at checkout added. Stripe/PayPal both paths. No real charges.
3. Commit to source; Vercel production deploy; build must pass. Source → Vercel production only.
4. Live-verify Clerk on thecomplexion.com: sign-up a test account, email verification, login, logout, password reset, account page loads. Guest checkout still works end to end. Homepage / product / cart / checkout no regression.
5. Own system without DATABASE_URL must degrade gracefully (no crash, no fake data, no invented order history). Report own-system order history as PENDING DATABASE_URL.
6. Never register anything for Jimmy, never ask him for a password, never put any key in repo/chat/files.

## Do NOT change
No price changes, no payment-config changes, no shipping/returns changes, no §B/v103/v104/v105 behaviour changes, no new features beyond §A.

## Acceptance
Production deploy Ready; live signup → verification → login → logout works; delivery reports new source commit + deploy status + per-step live verification + what is still pending (DATABASE_URL).

## Note
The benchmark consolidation round moves to v107 (this deploy takes v106 because Jimmy's keys just unblocked it). Do not start benchmarks in this round.
