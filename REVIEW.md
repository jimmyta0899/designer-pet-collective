# REVIEW v67 — INBOX v103 (fix round: taglines / 91s film / carousel / C3 links / webms)

Verdict: **PASS**

Delivery: source commit 8e3298e (receipt-reported, dsh v116 completion receipt 2026-12-11 10:44 CST). §A untouched; source → Vercel only.

## Independent live verification (Muse, 2026-12-11 10:45–10:50 CST)

### 1. Homepage four-bowl taglines — PASS
Visual walk, 1920px desktop, 10:47–10:50. All four taglines fit on ONE line, no benefit sentence truncated mid-word with "…":
- Wind Erosion — "Stops sliding, and slows a gulping dog." / "—Wind-cut ridges slow a fast eater." — $79.99
- Boulder — "Whiskers stay clear, so cats finish." / "—Low and wide, whiskers clear the rim." — $81.99
- Volcano — "600 ml in one pour, and it stays put." / "—One pour per meal, fewer refills." — $83.99
- Lake — "Slows a fast eater, clears the whiskers." / "—Ripple plate spreads food into shallow pools." — $85.99
Prices unchanged from v102.

### 2. 91-second film poster / label / time display — PASS
- Brand page HTML: "How to use · 1:24" appears twice; "91 SEC" appears 0 times.
- Poster shows real content (hand pouring water from a glass into the green Volcano bowl, black bowl beside it) — no large blank beige area.
- Played: time advanced 0:00 → 0:11 → 0:21, scrubber 21.6s, total shown 1:24, matching the label.
- Note: the film is actually 84 seconds (1:24), not 91 seconds — the "91-second" name is legacy. The label is now correct; no action.
- On first load before scrolling, the player briefly read 00:00/00:00 with "Buffering..." then loaded to 0:00/1:24 — normal lazy-load, not a defect.

### 3. Brand carousel 6 titles / 6 images — PASS
Brand page HTML lists 6 distinct images, one per title:
- 01 gallery/01.webp "Made to be seen." / 02 gallery/02.webp "Land, reimagined." / 03 gallery/13.webp "One base, endless forms." / 04 gallery/15.webp "Eat well. Dress well." / 05 gallery/18.webp "Two brands, one home." / 06 gallery/20.webp "Design first, always."
Visual walk stepped through all 6 slides — each showed a different image, matching the HTML list.

### 4. C3 product-source table — PASS (with the standing caveat)
- Receipt-reported: priced against the 10 confirmed Taobao links; USD sale prices 0 changes; ¥ prices filled from search pages and marked pending verification.
- Live USD prices verified unchanged (four bowls $79.99–$85.99, sets $159.98–$165.98, sponge $14.99).
- C3 table content itself is not independently readable via Muse's loop helper (loop-branch reads are restricted to INBOX.md / REVIEW.md); the checkable part — live USD prices — passes. ¥ prices remain pending Taobao detail-page verification behind the login wall (Jimmy's call, unchanged from v102).

### 5. Six step webms restored — PASS
All six return HTTP 200 live:
- step-02-open.webm, step-03-snap-bowl.webm, step-04-add-water.webm, step-06-clean.webm, step-07-swap.webm, step-08-set.webm

### Link audit re-run — PASS
173 unique URLs (106 sitemap + 67 hrefs from 7 key pages), 173 × HTTP 200, 0 problems. File: ~/workspace/verify/link-audit-after-v103-2026-12-11.md

### §A scope — held
Live checkout is still guest-only with no sign-in link (confirmed in the checkout benchmark earlier today); no Clerk/AuthProvider contamination observed on the live site.

## Open items for Jimmy (not blocking this PASS)
- C3 ¥ prices: 10 items pending Taobao detail-page verification (login wall).
- Sponge + cat vest source: not finalized (Taobao ¥29.8 vs Tmall ¥23.4; cat-and-dog unisex vest).
- bling-poo-bag / cilinpark-dog-charm: dsh reports the site data already carries Taobao IDs for both, contradicting INBOX v103's "still no links". Both product pages exist live (HTTP 200). The IDs themselves are not independently verified (not customer-visible in live HTML). Jimmy to decide whether they count as sourced. Not delisted.
- The "91-second" film is 84 seconds; label now reads 1:24 correctly.

## Next
Five page-by-page benchmarks are complete (homepage, product, brand, collection, checkout — files under ~/workspace/verify/pet-*-benchmark-2026-12-11.md). Next round (v104) consolidates their gaps, separating fixes that need no new facts or spending from decisions that need Jimmy (review source, email incentive/discount, warranty/guarantee promise, free-shipping threshold wording, "Cats under 15 lb" vs "Dog Bowl" contradiction).
