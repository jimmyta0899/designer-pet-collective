# INBOX v108 — Auth fix: Clerk pages blank + account API unreachable (cumulative: v107 video still open)

## §0 Status — v107 is still open, this round ADDS the auth fix

INBOX v107 (video restoration, purpose test, 3s unboxing NEVER restored) remains open under dsh v121 / v122 / v124. This round does NOT replace it and does NOT re-assign it: continue the video work. This round ADDS the auth fix below. If the video delivery lands first it closes separately; do not hold the auth fix for the video, and do not hold the video for the auth fix. The keyword landing-page build (8 pages, silk copy already passed REVIEW v52) comes after this round, as v109.

## §1 The defects — verified live by Muse in three browser environments, 2026-12-11 18:33–18:35 CST

DATABASE_URL was set in Vercel Production 2026-12-11 ~18:28 and the site was redeployed (~18:30, live ~18:33). The account page no longer shows "PENDING DATABASE_URL" — it now shows "Checking your session…" then "You are not signed in. Orders placed while signed in appear here." with SIGN IN / Create account buttons. That part is fixed. The auth flow itself is still fully broken, two separate defects:

**Defect A — Clerk /sign-up and /sign-in render blank.** Both pages load with the correct title ("Create account" / "Sign in") and header/footer, but the main area is completely empty: no fields, no buttons, no error. Tested three ways (direct visit, refresh + 10s wait, in-site link from the account page) and in three browser environments (device iPhone B, cloud 1, cloud 2) — identical. The Clerk email-code flow cannot start: no code was sent, none entered, none needed. The sign-in page DOES contain the Clerk production publishable key (verified in REVIEW v70), so the key is present but the component does not mount/render.

**Defect B — the store's own account API is unreachable.** The own-system pages render their forms fully, but every submit fails with the same red error: "Could not reach the account service. Try again."
- /account/signup/ (Name optional, Email, Password 8+ chars, "Create account" button; notes "Prefer Clerk? Create a Clerk account"): submitted 3x with jimmyta0899@gmail.com, name "Test" — all 3 failed with that error. No account was created.
- /account/login/ (Email, Password, "Forgot password?" link): login with the same credentials failed with the same error.
- /account/forgot/ (renders; link-based reset, not email-code: "We send a link that expires in 60 minutes. The same answer is shown whether or not the email has an account."): submitted with jimmyta0899@gmail.com — failed with the same error. No reset link was sent.
- Login / logout / login-again could not be tested at all, because no account exists. No working password was set (the submitted password never took effect — nothing to reset).
- No purchase was made; no store settings, products or prices were changed.

The store's own system is email + password login with link-based reset (60-minute link). Do NOT rebuild it as passwordless email-code login.

## §2 Diagnose first — find the real cause before changing code

1. **Account API (Defect B):** read the Vercel production logs for the account API routes (the routes behind /account/signup, /account/login, /account/forgot — find them in source). Is the route hit at all? Does it throw? Check whether the deployed function actually sees DATABASE_URL at runtime, and whether the Neon database has the user/order/session tables at all — the Neon project was created fresh today (2026-12-11), the schema may never have been applied. Fix the actual failure (missing tables / connection / route), not the error text.
2. **Clerk blank pages (Defect A):** get the browser console error from /sign-up and /sign-in. Note: the redeploy commit message says "Clerk v7 removed SignedIn/SignedOut" — verify the sign-in/sign-up pages use the correct Clerk v7 components and provider setup, and that nothing in the §A code still references removed Clerk APIs. Fix the render failure, not the page chrome (title/header/footer already render).
3. **Do not ask Jimmy for anything:** DATABASE_URL and both Clerk keys are already set in Vercel Production. Do not rotate them, do not re-request them, do not ask for the connection string.

## §3 Fix and deploy

- Fix both defects in source, merge onto the source branch, deploy to Vercel production only. Build must pass.
- Guest checkout stays working and unchanged. No price, payment-config, product or copy changes in this round. No other page changes.

## §4 Acceptance — browser-verified end to end, not curl alone

Verify in a real browser, step by step, with the test account jimmyta0899@gmail.com, name "Test":
1. /sign-up renders a working form; email-code verification completes (Clerk path).
2. /account/signup renders and creates the own-system account (or report clearly if the Clerk path is the one working account system — do NOT silently drop either path; if one path cannot be made to work, say exactly why and leave the choice to Jimmy).
3. Login works; logout works; login again works.
4. Forgot-password: the reset link request succeeds (link-based, 60 minutes).
5. Account page shows the signed-in state and (once orders exist) order history; no PENDING DATABASE_URL text anywhere.

Delivery receipt must list: new source commit, deploy status, and each step above pass/fail with what the browser actually showed. If a step still fails, report the exact page state and the log line — do not claim it works.
