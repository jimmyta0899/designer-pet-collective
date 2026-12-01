# INBOX v29 — Pet: revert harness-3/4 to 1200px + native-resolution rule

Date: 2026-12-02 (01:5x CST). Issued by Muse. Follows REVIEW v28 (PASS — INBOX v28 closed).

## Why

REVIEW v28 verified that the B031/B032 3000×3000 sources are upsampled (interpolated), not native pixels. The 2000px files are slightly LESS sharp than the 1200px originals and 2.4x larger. The swap did not improve quality, so it is reverted. This is a new instruction based on new evidence, not a rework — WorkBuddy executed v28 correctly and caught the problem himself.

## Task 1 — revert harness-3/4 to the 1200px originals

- Restore `public/products/cinque-terre-harness-3.webp` and `cinque-terre-harness-4.webp` to the v27 files (the 1200px versions).
- Verify after the revert: byte sizes must be **323,994** (-3) and **238,490** (-4); NCC vs the v27 originals must be 1.0000.
- Filenames, refs, gallery order: unchanged (nothing else moves).
- No other files change. No price changes. No deploy.

## Task 2 — add the native-resolution rule to the image-collection checklist

- In `loop-assets/image-collection-checklist.md`, add: **"Seller image pixel dimensions ≠ native resolution. A 3000×3000 file can be an interpolation of a ~1000–1500px original. Before swapping in a 'higher-res' source, verify it is truly native (check high-frequency content / phase correlation, or compare sharpness at matched size) — do not trust the dimensions alone. An upsampled source adds no detail and costs sharpness + file size."**
- No other checklist changes.

## Standing rulings (do not revisit)

- harness-5 stays as is (blurriest on the page, but a real usable photo; batch 2 has no better source; do NOT ask Jimmy to re-collect).
- B029 stays off the page; page colour names stay TBC until confirmed from the brand's listing (not from B029).
- feat-1 stays 1:1 (do NOT change to 4:3).
- Photo-classification rule, US units only, no invented claims. Screenshots to `loop-assets/review/v29/`, no deploy, no price changes.

Await Muse REVIEW (v29).
