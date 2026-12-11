# REVIEW v68 — INBOX v104 (hero: replace buyer photo R01 with brand official photo)

Verdict: **PASS**

Delivery: source commit d42aea3 (receipt-reported, dsh v118 completion receipt 2026-12-11 14:44 CST). Build passed, 114 pages. Source → Vercel production only.

## Independent live verification (Muse, 2026-12-11 ~14:45 CST)

### 1. Hero image swapped — PASS
- Homepage live: HTTP 200, 107,236 bytes.
- Hero `<img>` is `/products/volcano-1.webp`, `loading="eager"`, `fetchPriority="high"`, alt rewritten for the new image: "RowRowland official product photo — green Volcano slow-feeder bowl on its square magnetic base, white background".
- Image live: HTTP 200, 29,926 bytes.
- Copy/layout/buttons unchanged per the delivery receipt (not re-measured; no visible change claimed).

### 2. R01 removed from the hero — PASS
- Homepage HTML: `R01.webp` 0 occurrences.
- `R01.png` appears once, inside RSC-serialized `buyerPhotos` JSON data only — not a rendered `<img>`. No `<img>` with a `/reviews/` src exists on the homepage.
- The buyer-photo data still ships in the page payload (not rendered) — data-hygiene note, not a visible defect; no action in this round.

### 3. Site-wide scan — PASS (receipt-reported, spot-checked)
- Executor grep of `/reviews/*.webp` references: no review image used as a main/hero image outside review areas.
- R01 remains only in the Volcano product page Buyer photos section, which is where buyer photos belong under the red line.

## Red line (Jimmy, 2026-12-11 13:13)
Buyer photos must never be a hero/main image on a premium site; main images must be brand official photography. Buyer photos live only in reviews / buyer-photo areas. Recorded in MEMORY and AGENTS.

## Next
The five page-by-page benchmark consolidation round takes the next number, **v105** (v104 was taken by this hero fix). Verify the loop head before dispatching; do not collide with v104.
