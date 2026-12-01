# INBOX v31 — Pet: pre-launch build (domain + prices + port sample content + SEO/GEO)

Date: 2026-12-02 (04:4x CST). Issued by Muse. Follows REVIEW v30 (PASS — INBOX v30 closed).

## Why
Jimmy decided the launch domain: **thecomplexion.com** ("就用 thecomplexion 上线", 2026-12-02). Muse wrote a full SEO + GEO launch plan (kept in Muse's files; the specs you need are inlined below). The Next.js launch pages are currently thin (short taglines, SVG placeholder images, "to be confirmed" bullets) while the rich content (full copy, 7 FAQs, real .webp photos, brand block) lives only in the static sample HTML under public/samples/. The crystal harness price is $89.99 in three places but the working price is $119.99. This INBOX makes the Next.js site launch-ready. **No deploy in this task** — deploy needs a separate nod.

## Task 1 — Set the launch domain
Update to **thecomplexion.com** (TLD assumed .com; if the actual domain differs, use the correct one and say so in STATUS):
- src/lib/site.ts — SITE.url
- src/app/sitemap.ts — base URL
- src/app/robots.txt (or robots.ts) — Sitemap line
- Organization JSON-LD url in layout.tsx
Do NOT change any other URL. Do NOT deploy.

## Task 2 — Reconcile prices (all 13 catalog products)
The crystal harness is $89.99 in THREE places but the working price is **$119.99**. Fix all three:
- src/lib/products.ts:327 — price: 89.99 → 119.99
- src/app/page.tsx:151 — "$89.99" → "$119.99"
- src/lib/blog.ts:220 — "an reachable $89.99" → "a reachable $119.99" (fix the grammar too: "an reachable" is wrong, it is "a reachable")
Then confirm ALL 13 catalog prices against the working prices (harness $119.99, collar $79.99, Cinque Terre harness $64.99 alone; bowls $44.99–$49.99; sponge $14.99; others per products.ts). Schema price must equal page price. If any other price is wrong, fix it and list it in STATUS. Do NOT invent new prices; if a price is unknown, mark it "待确认" and say so.

## Task 3 — Port sample content into the Next.js product pages (the big task)
For each of the 13 product pages (/products/[slug]/), port from the matching public/samples/ page:
- Full product copy (not the short tagline)
- All FAQs (up to 7 per page) — and make sure every FAQ on the page is in the FAQPage schema and vice versa
- Real .webp images (replace the SVG placeholder images)
- Brand block (MMCHOKK pages already have it in the samples; RowRowland pages get the equivalent: designer Wang Yuan, Pentawards-featured, landform story, magnetic modular)
- Size tables (apparel pages)
- US units only (inch / fl oz / °F / lb). Never publish metric (ml/cm) as-is.
Do NOT change the product URLs/slugs. Do NOT change prices in this task (that is Task 2). Do NOT add reviews/ratings (none exist — never invent them).

## Task 4 — Apply title/meta/H1 drafts
Apply the per-page title + meta description + H1 below to the product/collection/brand pages (via generateMetadata / static metadata). Rule: title ≤ 60 chars, meta ≤ 155 chars, one H1 per page, keyword near the front, brand at the end. "The Collected" is the store name; keep it as the suffix, not the lead.

| Page | Title | Meta description | H1 |
|---|---|---|---|
| Homepage `/` | Designer Pet Goods — RowRowland & MMCHOKK \| The Collected | Two Chinese designer brands, now in the US. RowRowland landform feeding bowls and MMCHOKK designer pet fashion — PETA-certified, crystal, matching outfits. Feed + fashion, one store. | Feed well. Dress well. Look like you. (keep the brand H1; add a keyword-rich subhead) |
| Crystal collar | Crystal Dog Collar — European Crystal, PETA-Certified \| MMCHOKK | Hand-set European crystal collar with triple-electroplated hardware. PETA-certified, vegan, zero animal materials. Designed by Patrick Kong. For cats and small–medium dogs. | European Crystal Collar |
| Crystal harness | Crystal Dog Harness — European Crystal, PETA-Certified \| MMCHOKK | The crystal harness to match the collar. Hand-set European crystal, PETA-certified, vegan. Designed by Patrick Kong. For cats and small–medium dogs. | European Crystal Harness |
| Cinque Terre harness | Cinque Terre Dog Harness — Striped, No-Pull \| MMCHOKK | Striped no-pull dog harness in Cinque Terre colours. 47.2″ leash sold separately. Designed by MMCHOKK, PETA-certified. | Cinque Terre Harness |
| Matching tee | Matching Dog and Owner Outfits — Human-Pet Tee \| MMCHOKK | Matching tees for you and your dog. One design, two sizes — made for the camera. Designed by MMCHOKK. | Matching Dog Tee |
| Striped sweater | Designer Dog Sweater — Striped Knit \| MMCHOKK | Striped designer dog sweater in a designer's knit. Warm, soft, made to be noticed. Designed by MMCHOKK. | Striped Sweater |
| Dog hoodie | Designer Dog Hoodie \| MMCHOKK | A designer dog hoodie with a designer's eye. Warm without the bulk. Designed by MMCHOKK. | Dog Hoodie |
| Cat vest (sleeveless) | Sleeveless Cat Vest \| MMCHOKK | A sleeveless vest for cats, designed by MMCHOKK. Light, easy to wear, made for cats and small dogs. | Sleeveless Cat Vest |
| Wind Erosion bowl | Wind Erosion Cat Bowl — Slow Feeder, Whisker-Friendly \| RowRowland | Landform slow-feeder cat bowl. Wind-eroded ridges slow fast eaters; wide and shallow, whisker-friendly. Magnetic base, swap the bowl. Designed by Wang Yuan. | Wind Erosion Cat Bowl |
| Lake plate | Lake Slow-Feeder Plate — Whisker-Friendly Cat Bowl \| RowRowland | Ripple slow-feeder plate for cats. Wide, shallow, whisker-friendly. Magnetic base, swap the bowl. Designed by Wang Yuan. | Lake Slow-Feeder Plate |
| Volcano bowl | Volcano Dog Bowl — Deep, Tip-Proof \| RowRowland | Deep, tip-proof dog bowl in a volcano landform. Magnetic base, swap the bowl. Designed by Wang Yuan. | Volcano Bowl |
| Giant Rock bowl | Giant Rock Cat Bowl — Low, Wide \| RowRowland | Low, wide cat bowl in a giant-rock landform. Magnetic base, swap the bowl. Designed by Wang Yuan. | Giant Rock Bowl |
| Magnetic combo set | Magnetic Bowl Set — One Base, Four Landforms \| RowRowland | One magnetic base, four landform bowls. Swap the bowl, keep the base. Designed by Wang Yuan. | Magnetic Combo Set |
| Brand: MMCHOKK | MMCHOKK — PETA-Certified Designer Pet Fashion \| The Collected | MMCHOKK is a PETA-certified designer pet-fashion brand by Patrick Kong. Crystal collars, matching human-pet outfits, biodegradable PU and recycled pineapple fibre. | MMCHOKK |
| Brand: RowRowland | RowRowland — Magnetic Landform Pet Bowls \| The Collected | RowRowland designs magnetic landform pet bowls — Lake, Volcano, Giant Rock, Wind Erosion — by Wang Yuan. One base, swap the bowl. | RowRowland |
| Collection: crystal collars | Crystal Dog Collars — Luxury, Hand-Set \| The Collected | Hand-set European crystal dog collars. PETA-certified, designer-made, reachable prices. | Crystal Dog Collars |
| Collection: slow feeders | Slow Feeder Bowls — Ceramic, Whisker-Friendly \| The Collected | Slow-feeder bowls that slow fast eaters with structure, not gimmicks. Ceramic, whisker-friendly, magnetic. | Slow Feeder Bowls |
| Collection: matching | Matching Dog & Owner Outfits \| The Collected | Matching outfits for you and your dog. One design, two sizes — made for the camera. | Matching Dog & Owner |
| Collection: designer bowls | Designer Dog Bowls — Sculptural Feeding Bowls \| The Collected | Sculptural feeding bowls designed like landscape. Ceramic, magnetic, made to sit in your home. | Designer Dog Bowls |

## Task 5 — llms.txt + schema + technical fixes
- Add /llms.txt at the site root with this exact content (use the RECONCILED prices — harness $119.99, not $89.99):
```
# The Collected — Designer Pet Goods

> The Collected is a US store for two Chinese designer pet brands: RowRowland (magnetic landform feeding bowls) and MMCHOKK (designer pet fashion). Feed + fashion, one store. Design first.

## Brands
- [RowRowland](https://thecomplexion.com/brands/rowrowland/): Magnetic landform pet bowls by designer Wang Yuan. Landforms: Lake, Volcano, Giant Rock, Wind Erosion. One magnetic base, swap the bowl. Pentawards-featured.
- [MMCHOKK](https://thecomplexion.com/brands/mmchokk/): PETA-certified designer pet fashion by Patrick Kong (POLIMODA, Central Saint Martins). Crystal collars and harnesses, matching human-pet outfits. Materials: biodegradable PU and recycled pineapple fibre. Featured in Grazia and ELLE. Instagram @mmchokk.

## Products
- [European Crystal Collar](https://thecomplexion.com/products/european-crystal-dog-collar/): $79.99. Hand-set European crystal, triple-electroplated hardware, PETA-certified. For cats and small-medium dogs.
- [European Crystal Harness](https://thecomplexion.com/products/european-crystal-dog-harness/): $119.99. Hand-set European crystal, to match the collar. PETA-certified.
- [Cinque Terre Harness](https://thecomplexion.com/products/cinque-terre-dog-harness/): $64.99 (harness alone). Striped no-pull harness.
- [Wind Erosion Cat Bowl](https://thecomplexion.com/products/wind-erosion-slow-feeder-dog-bowl/): $44.99. Slow-feeder cat bowl, whisker-friendly.
- [Lake Slow-Feeder Plate](https://thecomplexion.com/products/lake-slow-feeder-cat-bowl/): $49.99. Ripple slow-feeder, whisker-friendly.
- [Volcano Bowl](https://thecomplexion.com/products/volcano-dog-bowl/): $44.99. Deep, tip-proof dog bowl.
- [Giant Rock Bowl](https://thecomplexion.com/products/giant-rock-cat-bowl/): $44.99. Low, wide cat bowl.
- [Magnetic Combo Set](https://thecomplexion.com/products/landform-magnetic-bowl-set/): $44.99. One magnetic base, four landform bowls.
- [Matching Dog Tee](https://thecomplexion.com/products/matching-dog-and-owner-tee/): $49.99. Matching human-pet tee.
- [Striped Sweater](https://thecomplexion.com/products/striped-dog-sweater/): $59.99. Designer dog sweater.
- [Dog Hoodie](https://thecomplexion.com/products/dog-hoodie/): $59.99. Designer dog hoodie.
- [Cat Vest](https://thecomplexion.com/products/cat-vest/): $59.99. Sleeveless cat vest.

## Shipping
- Ships from China, 5-11 days. Free shipping on orders over $50. Prices in USD.
```
- Add BreadcrumbList schema to product + collection + brand pages; ItemList to collection pages; BlogPosting to the 9 guides (datePublished = real publish date, not a fake one).
- Fix the two-H1 issue on brand pages if both H1s render (brands/[slug]/page.tsx lines 63 + 96).
- Noindex /cart/, /checkout/, /account/; Disallow /samples/ in robots.txt (samples are design reference, not launch content). 301 any /samples/ URL that was ever shared to the matching /products/ URL (if none was shared, note that).
- Organization JSON-LD: add sameAs for Instagram https://www.instagram.com/mmchokk/ (only real links — do not add socials that do not exist).

## Task 6 — About page + shipping/returns
- Write a real "About The Collected" page (who we are, the two brands, why we import them, shipping from China 5–11 days, contact). Use the positioning: tagline "Two Chinese designer brands, now in the US" + subhead "Designer pet goods, reachable prices". This is also a GEO asset — write it in plain, quotable sentences.
- Confirm the shipping/returns pages state the REAL policies (not placeholder promises). If a policy is unknown, mark it "待确认" — do not write a placeholder promise.

## Red lines (do not break these)
- **No deploy.** Do not push to main, do not deploy to any domain, do not submit URLs to Search Console. This is a build task only.
- **No invented reviews, ratings, sales, certificates, sizes, or ingredients.** No aggregateRating / review in schema until real reviews exist. Mark unknowns "待确认".
- **Human matching-tee working price: $49.99** (same as the dog tee; matching set $99.98). This is a WORKING price set by Muse (Jimmy: "你自己先定啊 之后一起核算再改") — all prices will be recalculated with Jimmy later. Publish $49.99 for the human tee. Do not invent any other price.
- **Sponge: sell STANDALONE (Jimmy decided 2026-12-02).** The RRL sponge ($14.99) is a standalone product. Reason: free shipping over $50 — below the threshold, shipping is charged, so a standalone sponge order is not a loss. Keep it in the sitemap/collections as a standalone product.
- **US units only** on all published pages. No "cm", no bare "ml".
- **No LOVE & PEACE product page.** That collection has no Taobao listing/price — future candidate only.
- **No fake claims.** Do not overstate Pentawards (verify the exact wording — "Pentawards-featured" — before writing it as a sentence; do not claim a win if it was a feature/shortlist). Do not claim crystal is Swarovski (it is Czech crystal, not Swarovski).

## Evidence required
- List of files changed (exact paths).
- Before/after for the 3 price fixes (harness $89.99 → $119.99) + the full 13-price reconciliation table.
- 4+ mobile screenshots: homepage, one MMCHOKK product page (crystal harness), one RowRowland product page (Wind Erosion or Lake), and the About page — showing real .webp images (not SVG placeholders), the ported copy/FAQ, and the brand block.
- Confirm: sitemap.xml + robots.txt + llms.txt render correctly in the local build (do NOT deploy to verify — local build check only).
- STATUS.md v31 with the above + anything marked "待确认".

## Open items for Jimmy (do NOT decide these yourself)
- Full domain TLD (assumed .com — correct if different).
