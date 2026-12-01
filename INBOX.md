# INBOX v30 — Pet: add MMCHOKK brand story/credibility block to the MMCHOKK pages

Date: 2026-12-02 (02:3x CST). Issued by Muse. Follows REVIEW v29 (PASS — INBOX v29 closed).

## Why
Jimmy sent the friend-supplied MMCHOKK Brandbook (ENG, 56 pages) + noted the brand has Instagram. Muse read the brandbook text, viewed 2 picture pages (p47 LOVE & PEACE, p51 Press Release), and searched Instagram (@mmchokk, 27K followers). Finding: the brand story/credibility content is ENTIRELY ABSENT from the store — grep of the source branch shows zero hits for Patrick / PETA / pineapple / biodegradable / "Be yourself" / "love the world" on any MMCHOKK page. There is substantial, verified supplement. Full findings: `~/workspace/goals/independent-dropshipping-store/hidden_files/mmchokk-brandbook-findings-2026-12-02.md` (Muse's file, not on the branch — the facts below are the complete input).

## Task — add a concise "About MMCHOKK" brand block to each of the 7 MMCHOKK sample pages
Pages: crystal-harness.html, crystal-collar.html, matching-tee.html, striped-sweater.html, dog-hoodie.html, sleeveless-vest.html, cinque-terre-harness.html.

Use ONLY the verified facts below. Do not invent, embellish, or add any claim not listed here. Keep the block concise (a short brand strip, not a full About page) and consistent across pages; place it per the Pino structure (brand/credibility near the end, after the product story, before/around the FAQ if there is one). The matching-tee page additionally gets the human-pet concept line.

### Facts to use (verbatim source: brandbook + Instagram @mmchokk)
1. **Designer:** Patrick Kong, Hong Kong-born designer; Master's in Shoe and Bag Design, POLIMODA (Florence); Professional Fashion Styling, Central Saint Martins (UK); 16+ years in design & product development; worked with NINE WEST, MARIA LUISA, SHARON WAUCHON, CERRUTI 1881; former Head of Design, JOY & PEACE and DISSONA. Brand founded 2022.
2. **PETA-certified brand.** No animal testing; plant-based; no leather, fur, or silk. (PETA tag slogan "ANIMALS ARE NOT OURS TO WEAR" — use only if it fits naturally; it is a tagline on the product tags.)
3. **Materials:** biodegradable PU and recycled pineapple fiber; EU environmental standards; recycled, biodegradable, naturally decomposable materials.
4. **Philosophy:** "Be yourself, love the world."
5. **Crystal:** 300-year Czech crystal heritage; triple-electroplated, rust-proof hardware; zero animal materials. (The harness/collar pages already say Czech crystal + triple-electroplated hardware — add only the "300-year heritage" detail where it fits; do not duplicate the existing claims.)
6. **Press:** featured in Grazia and ELLE (links: Grazia chinagrazia.com/article/177386.html; ELLE m.ellechina.com/elleone/1/1304/0a48dbafb29a210dcce37b9e3558202d). Present as "As featured in Grazia, ELLE" with the links; do not claim anything beyond "featured."
7. **Where the brand sells:** UK, Japan, Taiwan, and China — 23 shops in China plus Seibu Shibuya (Tokyo) and others. Present as international presence, one line.
8. **Instagram:** @mmchokk — link https://www.instagram.com/mmchokk/ as the brand's social link.
9. **Human & Pet matching concept (matching-tee page only):** pets as family members; the matching collection is designed to preserve the bond between owner and pet through clothing, for daily rituals and joyful moments.

### Do NOT do
- Do NOT build a product page for the LOVE & PEACE collection (pink "PEACE" collar, brandbook p47). No Taobao listing/price is known. Flag it in your report as a future product candidate only.
- Do NOT upload the brandbook PDF to the site. Use the facts above as text only.
- Do NOT change any price. Do NOT add any new product, size, material, or certification not listed above.
- Do NOT invent a brand founding story, sales figure, or review. If a fact is not above, leave it out.

## Standing red lines (unchanged)
- Photo-classification rule (§八): the source folder's per-product subfolder structure is ground truth; never guess from thumbnails; unclear items "待Muse确认".
- US units only on pages (inch / fl oz / °F / lb). No metric figures in page text.
- No invented claims, reviews, sales, certificates, sizes, or ingredients. Unknowns stay "TBC" / omitted.
- No deploy, no push to main, no price changes. Screenshots of each changed page to `loop-assets/review/v30/`.

## Deliverable
- The 7 revised HTML files on source + a short report (`loop-assets/review/v30/给Muse.md`) listing exactly what was added per page (quote the added block) + screenshots (one per page showing the brand block) + confirmation that no price/metric/LOVE-&-PEACE product was added. Await Muse REVIEW (v30).
