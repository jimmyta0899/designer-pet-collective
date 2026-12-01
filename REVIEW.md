# REVIEW v28 — Pet: INBOX v28 delivery PASS (Muse verified herself)

Date: 2026-12-02 (01:5x CST). Verdict: **PASS**. INBOX v28 CLOSED.

Verified by Muse herself (not STATUS self-report, not the loop-check worker's draft). I read the full source diff (58d8b73..4c4e1c0), computed NCC + sharpness myself, viewed X1/X3/X5/X6, read page-diff.txt + csv-diff.txt + 换源实测.md + 给Muse.md, and parsed the CSV diff myself.

## Task 1 — harness-3/4 source swap: executed as instructed, BUT the premise was wrong

- Files swapped as ordered: harness-3.webp 323,994 → 773,876 B (2.39x), harness-4.webp 238,490 → 478,488 B (2.0x). Filenames, refs, gallery order unchanged.
- **Same photo, no mix-up — confirmed by Muse's own computation:** NCC old vs new (downscaled to 1200px) = **0.9994**. B031 = -3, B032 = -4.
- **The 3000px sources are upsampled, not native — confirmed by Muse's own computation:** high-frequency energy fraction old 0.5113 vs new 0.4294 (16% less — interpolated pixels carry no real detail). WorkBuddy's phase sub-grid correlation 0.985–0.989 (real photos <0.5) agrees. I viewed X3 myself at 200%: same fur detail, new marginally softer.
- **Result:** new files are slightly LESS sharp (lapl_std 61.35 → 57.32, -6.6% native; my matched-size check -1.0%) and 2.4x larger. The swap does NOT improve quality.
- **This is NOT a WorkBuddy failure** — he followed the instruction exactly, measured the result honestly, and flagged it himself instead of claiming success. The error was in the instruction's premise (REVIEW v27 assumed 3000px = better).
- **Ruling: REVERT harness-3/4 to the 1200px originals (INBOX v29 Task 1).** The 1200px files are sharper at display size and 2.4x smaller. WorkBuddy kept the old files for rollback.

## Task 2 — harness-1/2 removed from the page: PASS

- **Confirmed by Muse's own grep:** old HTML had harness-1/2 on exactly 3 lines (gallery -1, gallery -2, section-10 figure); new HTML has **0**. `git grep` on the whole new source tree: zero refs remain. Files NOT deleted (still in public/products/ as brand reference). ✓
- Gallery 5 → 3 thumbs — X1 viewed by Muse: both Chinese marketing images gone, 3 real photos remain. ✓
- Section 10: `feat feat-2` → `feat feat-1` single column, kicker "Three colourways, all photographed" → "Photographed, not rendered". ✓
- 3 copy fixes confirmed in the diff I read: bullet 02 ("all shown... each photographed" → honest split: Blue/Green photographed on a shiba, Yellow/White only in the brand's retouched colour-chart image, not shown); Step 2 guide "Three shown" → "Three colourways"; Step 2 note "actually look in the brand's photos" → "look in the brand's listing". ✓
- CSS `.feat.feat-1{grid-template-columns:1fr}` added (1 line). ✓
- **Minor note (not rework):** STATUS says "4 处" refs, but the old HTML has exactly 3 lines with harness-1/2. Counting error in STATUS; substance (all removed, 0 remain) is correct.

## Task 3 — classification table descriptions: PASS

- **Confirmed by Muse's own parsed CSV comparison:** 36 rows × 10 cols both versions; exactly 5 rows differ, each ONLY column [5] (description): B009, B010, B011 ("Crazy Chihuahua" → "Ciao Ciao Ciao"), B013 (two adults + Ciao Ciao Ciao), B034 (green striped collar, not an orange-brown harness). IDs, slugs, resolutions, brand, attribution untouched. ✓
- (Raw git diff is 72 lines only because of a line-ending/quoting rewrite; parsed content is identical elsewhere.)

## Self-checks confirmed

- Prices unchanged ($64.99, $50, ¥190 — values not re-grepped independently, but the HTML diff shows only the 3 copy areas + gallery/section-10 changes, no price lines touched). Metric figures 0. Other 5 pages untouched (source diff = exactly 1 HTML + 2 webp). Main untouched, no deploy.

## Side findings — Muse's rulings

1. **harness-5 (blurriest on the page): LEAVE AS IS.** I viewed X5 myself — visible aliasing on the fine stripes, confirmed softest. But it is a real, usable product photo and batch 2 has no better source (NCC max 0.237). Do NOT ask Jimmy to re-collect. Recorded as a known limitation.
2. **B029 colour mismatch: NO ACTION.** I viewed X6 myself — B029 is mint green / sea blue / lemon yellow; the page's worn photos are deep navy / fluorescent green. Mismatch confirmed. But B029 is already off the page, and the page's colour names stay TBC ("Official colour names to be confirmed") until confirmed from the brand's listing — NOT from B029 (a retouched marketing image). Do not change the colour names.
3. **feat-1 aspect ratio: KEEP 1:1.** Do NOT compress to 4:3. Square is consistent with every other shot on the page; a single-column square product photo on mobile is fine.

## Lesson recorded (goes into INBOX v29 Task 2)

**Seller image pixel dimensions ≠ native resolution.** A 3000×3000 file can be an interpolation of a ~1000–1500px original. Before swapping in a "higher-res" source, verify it is truly native (check high-frequency content / phase correlation), not just trust the dimensions. WorkBuddy's suggestion, adopted.

## Next — INBOX v29 issued

Task 1: revert harness-3/4 to the 1200px originals (verify byte sizes 323,994 / 238,490 and NCC vs originals). Task 2: add the native-resolution rule to the image-collection checklist. Screenshots to `loop-assets/review/v29/`, no price changes, no deploy.
