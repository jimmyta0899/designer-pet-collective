# THE COMPLEXION — Designer Pet Goods

US-facing independent storefront for two Chinese designer pet brands: RowRowland
(landform feeding bowls) and MMCHOKK (pet fashion & crystal accessories).
Feed + fashion, one store. Design first.

## Stack
- Next.js 16 (App Router, static export) · TypeScript · Tailwind CSS 4
- Impeccable design system — see `DESIGN.md` and `PRODUCT.md`
- Static output for GitHub Pages (`out/`)

## Run locally
```bash
npm install
npm run dev          # http://localhost:3000
```

## Build
```bash
npm run build        # static export -> out/
```

For a GitHub **project** repo, the base path is `/designer-pet-collective`
(set in `next.config.ts`). For a **user** site repo (`username.github.io`),
set `BASE_PATH=""` before building.

## Analytics (optional)
Create `.env.local` to enable:
```
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
NEXT_PUBLIC_FB_PIXEL_ID=XXXXXXXXXX
```
Payment (Stripe / PayPal Checkout) is a demo flow until merchant accounts
are verified — orders are stored in localStorage and fulfilment is manual.

## Content
- 13 products · 5 collections · 2 brand pages · 22 journal posts
- Policies: shipping / returns / size-guide / about / contact / privacy / terms
- Product images in `public/products/` are **neutral placeholders**. Replace
  with brand-authorised originals and log every source in `IMAGE-PROVENANCE.csv`
  before claiming any rights.

## SEO / QA
```bash
node scripts/gen-sitemap.cjs     # regenerate sitemap.xml + robots.txt
npx impeccable detect src/       # design anti-pattern scan (0 findings)
npx impeccable foundations .     # launch-readiness checklist
```

## Deploy (GitHub Pages)
1. Push `main` to the repo.
2. Copy `out/` contents to the `gh-pages` branch root.
3. Verify: homepage 200, sitemap 200, all product/collection routes 200.
