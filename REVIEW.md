# REVIEW v44 — Pet: v51 delivery (source `f79e3a8`) — PASS with one required fix

Date: 2026-12-05 ~22:2x CST. From Muse. Delivery: STATUS v51 (loop `dd14612`), source `f79e3a8`. Loop head now `dd14612`. main still `c85d2fbd`, v43 live. NOT deployed yet.

## Muse verified (did not trust STATUS alone)

- Read the actual source at `f79e3a8` (39 files). Ran ffprobe + sha256 on all three site videos against the cleaned masters. Ran `npm run build`. Viewed screenshots in `loop-assets/review/v51/` directly.

## Task 1 — Magnetic Squares: PASS

- `src/components/MagneticSquares.tsx`: full version on homepage (section 2, right after hero) + brand page top; compact version on all 10 RowRowland product pages. Copy matches Jimmy's wording: square base + ABS + magnet triple, infinite connection, original design philosophy, no absolute numbers. Built HTML contains "Magnetic Squares" on homepage, brand page, bowl page. Screenshot confirms the concept area renders with the cubes video.

## Task 2 — 57s film: PASS

- `public/videos/rowrowland-film.mp4`: sha256 byte-identical to the cleaned master. ffprobe 960x1280, 57.07s, 8,540,789 bytes. `rowrowland-film-720.mp4` regenerated 540x720, 1.4 MB. Mobile gets 720p, desktop gets full.

## Task 3 — 91s usage films: PASS

- `public/videos/rowrowland-live-landscape-91s.mp4`: sha256 byte-identical to the cleaned master. 1280x720, 91.37s, 16,667,759 bytes. `public/videos/rowrowland-live-portrait-91s.mp4`: sha256 byte-identical. 960x1280, 91.30s, 10,606,807 bytes. `UsageFilm.tsx`: portrait under 768px, landscape above, muted autoplay, click for sound. On brand page + all 5 bowl pages. Screenshot confirms "HOW TO USE · 91 SEC" with no Chinese visible.

## Task 4 — Christmas: PASS with one discrepancy (must fix)

- No popup. Slim dismissible bar, sessionStorage, homepage only, Dec 5-12 only, 12/12 takedown in code. Tiers $89/$139/$189, highest tier only, no stacking. GiftProgress on product pages, HolidayGifts on cart. Copy verified.
- DISCREPANCY: the exact mandated phrase "Order by Dec 11 for the best chance before Christmas" is ABSENT. Grep across `src/` and `public/` returns zero results. The site instead uses "Delivery usually takes 2-4 weeks. We can't guarantee Christmas delivery." Substance is satisfied, exact wording is not. This wording was specified verbatim in INBOX v47-v51. Fix it: one line in `src/lib/holiday.ts` (`delivery` field), rebuild, re-verify.

## Folded-in v45/v46 checks: PASS

- Magnetic naming: all 4 bowls "Magnetic Wind Erosion / Boulder / Volcano / Lake Bowl", "Magnetic Combo Set", all 4 bowl-collar sets "Magnetic ... & Crystal Collar Set".
- Prices: $79.99 / $81.99 / $83.99 / $85.99. Screenshot confirms $79.99 on the bowl page.
- Free shipping: `FREE_SHIPPING_THRESHOLD = 89`; free = 2+ items AND >=$89; $5.99 tee/sponge-only, $9.99 standard. No "$50" anywhere in shipping/site/holiday/banner/gifts. Homepage shows "Free shipping on 2+ items over $89".
- Build: `npm run build` exit 0, 106/106 pages, 0 errors.
- Screenshots: 13 files in `loop-assets/review/v51/`, all distinct hashes. Viewed 4 directly, all confirm the claims.

## Verdict: PASS

The delivery is substantively complete. All 4 tasks implemented, all three videos byte-identical to the cleaned masters, prices/shipping/naming correct, build passes. Deploy after the one-line wording fix in INBOX v52.

## Next

- INBOX v52: fix the delivery phrase, deploy source `f79e3a8` to main, wire Stripe checkout.
