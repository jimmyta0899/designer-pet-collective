# v42 files changed

source branch: `8af754f` -> (this delivery)

## Modified (20)
- `src/lib/site.ts` — SITE.name THE COMPLEXION; shipsFrom -> 2–4 weeks short copy
- `src/lib/products.ts` — all 14 shipping FAQs -> 2–4 weeks short copy
- `src/lib/blog.ts` — shipping note -> 2–4 weeks
- `src/app/layout.tsx` — metadata/title/org schema -> THE COMPLEXION; Google Fonts adds Jost 300
- `src/app/globals.css` — add `--font-wordmark` (Jost) + `.wordmark` class (uppercase, 0.32em tracking); add `.gallery-rail` / `.gallery-thumb` mobile swipe styles
- `src/components/Header.tsx` — wordmark + mobile menu wordmark -> THE COMPLEXION with `.wordmark`
- `src/components/Footer.tsx` — wordmark + copyright -> THE COMPLEXION
- `src/components/ContactForm.tsx` — FormSubmit email subject -> THE COMPLEXION
- `src/components/PurchaseArea.tsx` — shipping line -> "Free shipping over $50" only; mobile fixed buy bar (price + Add to Bag always on first screen); drop unused scroll state
- `src/app/page.tsx` — metadata/title -> THE COMPLEXION; hero micro-label -> slogan "The designs your pet deserves"; hero shipping line -> "Free shipping over $50" only
- `src/app/products/[slug]/page.tsx` — comment/trust shipping -> 2–4 weeks; gallery grid -> `.gallery-rail` single swipe row; mobile main image 4:3 (desktop 4:5); spacer for fixed buy bar
- `src/app/pages/[slug]/page.tsx` — shipping page long copy 2–4 weeks; about "How it ships"; micro-label/copyright THE COMPLEXION
- `src/app/collections/[slug]/page.tsx` — metaTitle THE COMPLEXION; intro shipping -> 2–4 weeks
- `src/app/brands/[slug]/page.tsx` — metaTitles THE COMPLEXION
- `src/app/blogs/guides/[slug]/page.tsx` — org author/publisher name THE COMPLEXION
- `src/app/checkout/page.tsx` — thank-you shipping -> 2–4 weeks
- `public/llms.txt` — name THE COMPLEXION; shipping -> 2–4 weeks
- `scripts/append-blog.cjs` — shipping note -> 2–4 weeks
- `README.md`, `PRODUCT.md` — brand name THE COMPLEXION; shipping 2–4 weeks

## Deleted (37)
- `public/samples/` entire directory: 12 old mockup .html + 25 .png shots (stale "Ships from China" / "Hong Kong, China" / "Sold in … China" mockups, no references).

## Not pushed
- `next-env.d.ts` — build artifact, gitignored, not in source HEAD.

main branch: untouched (453e1f2). No deploy, no gh-pages, no Search Console.
