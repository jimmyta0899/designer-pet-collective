// Generates sitemap.xml + robots.txt into public/ from the site's routes.
// Base URL from SITE.url in lib/site.ts. Run after content changes.
const fs = require("fs");
const path = require("path");

const BASE = "https://jimmyta0899.github.io/designer-pet-collective";
const PRODUCTS = [
  "wind-erosion-slow-feeder-dog-bowl","giant-rock-cat-bowl","volcano-dog-bowl",
  "lake-slow-feeder-cat-bowl","landform-magnetic-bowl-set","rrl-wool-felt-sponge",
  "european-crystal-dog-collar","european-crystal-dog-harness","striped-dog-sweater",
  "dog-hoodie","cinque-terre-dog-harness","cat-vest","matching-dog-and-owner-tee",
];
const COLLECTIONS = ["designer-dog-bowls","slow-feeder-bowls","crystal-dog-collars","designer-dog-clothes","matching-dog-and-owner-outfits"];
const PAGES = ["shipping","returns","size-guide","about","contact","privacy","terms"];
const BLOGS = [
  "how-to-slow-down-a-dog-that-eats-too-fast","slow-feeder-bowl-for-fast-eating-dogs",
  "cat-eats-too-fast-ceramic-slow-feeder","dog-bowl-that-doesnt-tip-over","whisker-fatigue-in-cats",
  "matching-dog-and-owner-outfits","designer-dog-sweater-how-to-pick-the-right-size",
  "how-to-measure-your-dog-for-clothes","dog-puffer-jacket-for-small-dogs",
  "dog-clothes-for-cold-weather-small-dogs","crystal-dog-collar-how-to-style-and-clean",
  "matching-harness-and-leash-set","luxury-dog-harness-what-youre-paying-for",
  "how-to-measure-a-dog-harness","designer-pet-accessories-worth-the-money",
  "modern-pet-bowl-matches-your-home","aesthetic-pet-products-2026-gift-guide",
  "two-chinese-designer-pet-brands","best-gifts-new-dog-owners-design",
  "best-gifts-cat-owners-hate-ugly-pet-stuff","new-puppy-checklist-feeding-walking-dressing",
  "holiday-gift-guide-matching-outfits",
];
const urls = [
  "/", "/brands/rowrowland", "/brands/mmchokk", "/blogs/guides", "/cart", "/checkout", "/account",
  ...PRODUCTS.map((s) => `/products/${s}`),
  ...COLLECTIONS.map((s) => `/collections/${s}`),
  ...PAGES.map((s) => `/pages/${s}`),
  ...BLOGS.map((s) => `/blogs/guides/${s}`),
];
const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${BASE}${u}</loc><lastmod>${today}</lastmod></url>`).join("\n")}
</urlset>
`;
const robots = `User-agent: *
Allow: /

Sitemap: ${BASE}/sitemap.xml
`;
const pub = path.join(__dirname, "..", "public");
fs.writeFileSync(path.join(pub, "sitemap.xml"), sitemap);
fs.writeFileSync(path.join(pub, "robots.txt"), robots);
console.log(`Wrote sitemap (${urls.length} URLs) + robots.txt`);
