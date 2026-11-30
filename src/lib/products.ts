export type Product = {
  slug: string;
  name: string;
  brand: "RowRowland" | "MMCHOKK";
  series: string;
  price: number;
  taobaoPrice: string;
  role: string;
  /** One memorable line — first line under the H1, never rewritten or diluted (UI guide §12 Allbirds) */
  tagline: string;
  /** 3 selling bullets, each with a long-tail keyword naturally placed */
  bullets: string[];
  colorName: string;
  colorHex: string;
  collections: string[];
  /** RowRowland magnetic builder / MMCHOKK size guide pre-add */
  builder?: boolean;
  sizeGuide?: boolean;
  crystal?: boolean;
  /** SEO: primary long-tail keyword for this page */
  keyword: string;
  question: string;
  specs: { label: string; value: string }[];
  faq: { q: string; a: string }[];
  images: { src: string; alt: string }[];
};

// Image provenance: placeholders carry NO photographer credit. Per the red-line
// build guide §11.1 — never invent a source. Replace with brand-authorised
// originals and log each in IMAGE-PROVENANCE.csv before claiming rights.
import { asset } from "./assets";

/** A real photograph from the brand's own store library (colour as shot). */
const photo = (file: string, alt: string) => ({ src: asset(`/products/${file}.webp`), alt });
/** Neutral SVG placeholder — only where no verified photograph exists yet. */
const img = (slug: string, alt: string) => ({ src: asset(`/products/${slug}.svg`), alt });

export const PRODUCTS: Product[] = [
  // ── RowRowland · Landform Series ────────────────────────────────────────
  {
    slug: "wind-erosion-slow-feeder-dog-bowl",
    name: "Wind Erosion Cat Bowl",
    brand: "RowRowland",
    series: "Landform Series",
    price: 44.99,
    taobaoPrice: "¥48",
    role: "Hero · magnetic modular cat bowl",
    tagline: "A wide, shallow magnetic bowl that keeps whiskers clear.",
    bullets: [
      "Wide, shallow food-grade PP bowl that keeps a cat's whiskers from pressing the sides",
      "Magnetic base snaps onto any Landform base — one base, multiple replaceable bowls",
      "Food-grade PP, tested by CTT (MA / CNAS); buyers note a water bowl is included",
    ],
    colorName: "Black / Yellow",
    colorHex: "#262626",
    collections: ["designer-cat-bowls", "magnetic-modular-bowls"],
    builder: true,
    keyword: "magnetic modular cat bowl",
    question: "cat whisker fatigue",
    specs: [
      { label: "Material", value: "Food-grade PP bowl, ABS base" },
      { label: "Shape", value: "Wide, shallow, whisker-friendly" },
      { label: "Base", value: "Magnetic — fits all Landform bases" },
      { label: "Colour", value: "Black, Yellow" },
      { label: "Capacity", value: "≥ 12 fl oz (350 ml)" },
      { label: "Dimensions", value: "To be confirmed" },
      { label: "Care", value: "ABS base up to 158 °F · PP bowl: short microwave bursts, up to 212 °F · dishwasher-safe, top rack" },
      { label: "Replacement bowl", value: "Stainless-steel bowl available (matrix) · what ships in the box to be confirmed" },
      { label: "For", value: "Cats under 7kg" },
    ],
    faq: [
      { q: "How does this bowl help with whisker fatigue?", a: "It is wide and shallow, so a cat's whiskers do not press against the sides while eating — unlike a deep, narrow bowl." },
      { q: "Does it fit the other Landform bowls?", a: "Yes. Every Landform bowl shares one magnetic base. Swap Wind Erosion for Giant Rock, Volcano or Lake without buying a new base." },
      { q: "Is the bowl replaceable?", a: "Yes. One magnetic base takes multiple bowls — snap on the food bowl, or swap in a water bowl. Buyers note a water bowl is included." },
    ],
    images: [
      photo("wind-erosion-1", "Wind Erosion cat bowl in yellow, wide shallow bowl on its square magnetic base"),
      photo("wind-erosion-4", "Wind Erosion yellow bowl on its base beside a black bowl"),
      photo("wind-erosion-2", "Wind Erosion cone bowl on its base, three-quarter view"),
      photo("wind-erosion-5", "Wind Erosion in black, whole piece on its square base"),
      photo("wind-erosion-3", "Wind Erosion base from above, marked ABS"),
    ],
  },
  {
    slug: "giant-rock-cat-bowl",
    name: "Giant Rock Bowl",
    brand: "RowRowland",
    series: "Landform Series",
    price: 44.99,
    taobaoPrice: "¥48",
    role: "Landform Series · magnetic modular feeding piece",
    tagline: "A magnetic modular feeding piece from the Landform Series.",
    bullets: [
      "Giant Rock — one piece of the RowRowland Landform Series",
      "Part of the magnetic, modular feeding system; base compatibility to be confirmed",
      "Designed by Wang Yuan; the Landform Series was shown at Pentawards",
    ],
    colorName: "Grey, Black",
    colorHex: "To be confirmed",
    collections: [],
    builder: true,
    keyword: "magnetic modular designer pet bowl",
    question: "designer pet bowl",
    specs: [
      { label: "Type", value: "Magnetic modular feeding piece" },
      { label: "Material", value: "PP bowl, ABS base" },
      { label: "Colour", value: "Grey, Black" },
      { label: "Capacity", value: "≥ 10 fl oz (300 ml)" },
      { label: "Dimensions", value: "To be confirmed" },
      { label: "Care", value: "ABS base up to 158 °F · PP bowl: short microwave bursts, up to 212 °F · dishwasher-safe, top rack" },
      { label: "Slow feeder?", value: "To be confirmed" },
      { label: "For", value: "Cats under 6kg" },
    ],
    faq: [
      { q: "What is Giant Rock?", a: "A piece of the RowRowland Landform Series — a magnetic, modular feeding system by designer Wang Yuan." },
      { q: "Is it a slow feeder / for cats or dogs?", a: "To be confirmed from the verified source. We won't state a compatibility or function we can't verify." },
    ],
    images: [
      photo("giant-rock-1", "Giant Rock grey bowl, front view on its base"),
      photo("giant-rock-2", "Giant Rock bowls in grey and black, side by side"),
      photo("giant-rock-3", "Giant Rock bowl in grey, oval bowl on its rectangular magnetic base"),
      photo("giant-rock-5", "Giant Rock in black, whole piece on its rectangular base"),
      photo("giant-rock-4", "Giant Rock base from above, marked ABS"),
    ],
  },
  {
    slug: "volcano-dog-bowl",
    name: "Volcano Bowl",
    brand: "RowRowland",
    series: "Landform Series",
    price: 44.99,
    taobaoPrice: "¥48",
    role: "Landform Series · magnetic modular feeding piece",
    tagline: "A magnetic modular feeding piece from the Landform Series.",
    bullets: [
      "Volcano — one piece of the RowRowland Landform Series",
      "Part of the magnetic, modular feeding system; base compatibility to be confirmed",
      "Designed by Wang Yuan; the Landform Series was shown at Pentawards",
    ],
    colorName: "Green, Black",
    colorHex: "To be confirmed",
    collections: [],
    builder: true,
    keyword: "magnetic modular designer pet bowl",
    question: "designer pet bowl",
    specs: [
      { label: "Type", value: "Magnetic modular feeding piece" },
      { label: "Material", value: "PP bowl, ABS base" },
      { label: "Colour", value: "Green, Black" },
      { label: "Capacity", value: "≥ 20 fl oz (600 ml)" },
      { label: "Dimensions", value: "To be confirmed" },
      { label: "Care", value: "ABS base up to 158 °F · PP bowl: short microwave bursts, up to 212 °F · dishwasher-safe, top rack" },
      { label: "Replacement bowl", value: "Stainless-steel bowl available (matrix) · what ships in the box to be confirmed" },
      { label: "Slow feeder?", value: "To be confirmed" },
      { label: "For", value: "Dogs up to 10kg" },
    ],
    faq: [
      { q: "What is Volcano?", a: "A piece of the RowRowland Landform Series — a magnetic, modular feeding system by designer Wang Yuan." },
      { q: "Is it a slow feeder / for cats or dogs?", a: "To be confirmed from the verified source. We won't state a compatibility or function we can't verify." },
    ],
    images: [
      photo("volcano-1", "Volcano bowl in green, round bowl on its square magnetic base"),
      photo("volcano-2", "Volcano green bowl, front view"),
      photo("volcano-3", "Volcano bowls in green and black, side by side"),
      photo("volcano-5", "Volcano in black, whole piece on its square base"),
      photo("volcano-4", "Volcano green bowl with the RowRowland Landform banner"),
    ],
  },
  {
    slug: "lake-slow-feeder-cat-bowl",
    name: "Lake Slow-Feeder Plate",
    brand: "RowRowland",
    series: "Landform Series",
    price: 49.99,
    taobaoPrice: "¥68",
    role: "Premium",
    tagline: "A magnetic modular slow-feeder plate for cats and dogs.",
    bullets: [
      "Magnetic modular slow-feeder plate from the Landform Series — made for pets that eat too fast",
      "For cats and dogs, per the RowRowland store listing",
      "One magnetic base fits the Landform plates; swap pieces without buying a new base",
    ],
    colorName: "Purple, Black",
    colorHex: "To be confirmed",
    collections: ["slow-feeder-bowls"],
    builder: true,
    keyword: "magnetic modular slow feeder plate",
    question: "cat eats too fast",
    specs: [
      { label: "Type", value: "Magnetic modular slow-feeder plate" },
      { label: "Material", value: "Silicone bowl, ABS base" },
      { label: "Base", value: "Magnetic — Landform Series" },
      { label: "Colour", value: "Purple, Black" },
      { label: "Dimensions", value: "To be confirmed" },
      { label: "Care", value: "ABS base up to 158 °F · silicone plate microwave-safe up to 356 °F · dishwasher-safe, top rack" },
      { label: "Replacement plate", value: "Silicone replacement plate (matrix)" },
      { label: "For", value: "Cats and dogs" },
    ],
    faq: [
      { q: "What is Lake?", a: "A magnetic modular slow-feeder plate in the RowRowland Landform Series, made for cats and dogs." },
      { q: "Does it work for dogs too?", a: "Yes — the store listing describes it as a cat-and-dog magnetic modular slow-feeder plate." },
    ],
    images: [
      photo("lake-1", "Lake slow-feeder plate in purple, ridged surface on its base"),
      photo("lake-2", "Lake purple slow-feeder plate holding food"),
      photo("lake-3", "Lake plates in black and purple, side by side"),
      photo("lake-5", "Lake slow-feeder plate in black from above"),
      photo("lake-4", "Lake base in purple from above, marked ABS"),
    ],
  },
  {
    slug: "landform-magnetic-bowl-set",
    name: "Magnetic Combo Set",
    brand: "RowRowland",
    series: "Landform Series",
    price: 44.99,
    taobaoPrice: "¥48",
    role: "Set",
    tagline: "A magnetic modular combo set from the Landform Series.",
    bullets: [
      "Landform Series design — a landscape-inspired magnetic modular feeding system by RowRowland",
      "Magnetic and modular — part of the shared magnetic system; exact set contents to be confirmed",
      "Designer object from the Landform Series by Wang Yuan, shown at Pentawards",
    ],
    colorName: "To be confirmed",
    colorHex: "To be confirmed",
    collections: [],
    builder: true,
    keyword: "magnetic modular combo set",
    question: "magnetic modular feeding set",
    specs: [
      { label: "Set contents", value: "To be confirmed" },
      { label: "Material", value: "To be confirmed" },
      { label: "Colour", value: "To be confirmed" },
      { label: "Dimensions", value: "To be confirmed" },
    ],
    faq: [
      { q: "What's included in the set?", a: "To be confirmed from the Taobao title and detail page. We won't claim a base or a bowl count we can't verify." },
      { q: "Is a magnetic base included?", a: "To be confirmed. The verified source does not state the set contents." },
    ],
    // No verified set photo exists in this batch — gift-box stacks only. Placeholder stays.
    images: [img("magnetic-set", "Magnetic modular combo set, placeholder — contents to be confirmed")],
  },
  {
    slug: "rrl-wool-felt-sponge",
    name: "RRL Sponge",
    brand: "RowRowland",
    series: "Care",
    price: 14.99,
    taobaoPrice: "¥23.4",
    role: "Add-on · not advertised solo",
    tagline: "The bowl's little companion.",
    bullets: [
      "The bowl's little companion — a cleaning sponge in the RRL letter form",
      "Soft enough for everyday bowl and counter cleaning",
      "A small piece of the brand for your counter",
    ],
    colorName: "Blue, Yellow, Brown",
    colorHex: "To be confirmed",
    collections: ["designer-dog-bowls"],
    keyword: "pet bowl cleaning sponge",
    question: "how to clean a ceramic dog bowl",
    specs: [
      { label: "Material", value: "Wood-pulp fibre" },
      { label: "Standard", value: "Q/3209 23YKS002-2023 (hang tag)" },
      { label: "Dimensions", value: "3.3 × 2.8 × 1.2 inch (single sponge)" },
      { label: "Barcode", value: "6824010188019" },
      { label: "Use", value: "Bowl and counter cleaning" },
    ],
    faq: [
      { q: "Is it safe on the bowl?", a: "Yes — the wood-pulp fibre is soft enough for everyday cleaning of the bowl and counter." },
    ],
    images: [
      photo("felt-sponge-4", "RRL wood-pulp sponge in purple, letter form, studio shot"),
      photo("felt-sponge-5", "RRL wood-pulp sponge in yellow, letter form, studio shot"),
      photo("felt-sponge-6", "RRL wood-pulp sponge in blue, letter form, studio shot"),
      photo("felt-sponge-1", "RRL letter-shaped wood-pulp sponges in blue, yellow and brown"),
      photo("felt-sponge-2", "RRL sponges stacked, showing the letter forms and colours"),
    ],
  },

  // ── MMCHOKK · Pet Fashion ────────────────────────────────────────────────
  {
    slug: "european-crystal-dog-collar",
    name: "European Crystal Collar",
    brand: "MMCHOKK",
    series: "Crystal Collection",
    price: 79.99,
    taobaoPrice: "¥288",
    role: "Profit · collar #1",
    tagline: "Crystal-set collar, shot for the SS26 lookbook.",
    bullets: [
      "Crystal-set collar from MMCHOKK's Spring Summer 2026 lookbook — six colourways, one frame",
      "Shot on a dachshund and an Abyssinian — real pets, not a render",
      "25 sold at ¥288 on the MMCHOKK Taobao store; listed here at $79.99",
    ],
    colorName: "Six colourways",
    colorHex: "To be confirmed",
    collections: ["crystal-dog-collars"],
    crystal: true,
    keyword: "crystal dog collar",
    question: "rhinestone dog collar",
    specs: [
      { label: "Collection", value: "MMCHOKK · Crystal Collection · SS26" },
      { label: "Material", value: "To be confirmed" },
      { label: "Stones", value: "To be confirmed" },
      { label: "Sizes", value: "To be confirmed" },
      { label: "Colours", value: "Six shown: pink, lilac, blue, yellow, teal, white (names to be confirmed)" },
      { label: "For", value: "Shown on a dachshund and an Abyssinian cat" },
    ],
    faq: [
      { q: "What are the stones?", a: "To be confirmed. The brand's source copy does not state stone type or setting, so we don't claim a hand-set or a crystal grade." },
      { q: "Is it for dogs or cats?", a: "It is photographed on both a dachshund and an Abyssinian cat. Whether every size fits cats is to be confirmed." },
    ],
    images: [
      photo("795360795627", "Dachshund wearing the MMCHOKK crystal collar in pink, on a magenta backdrop"),
      photo("1010032161097", "Crystal collar in pink on an Abyssinian cat"),
      photo("1076046091723", "Crystal collar in blue on an Abyssinian cat, at home"),
      photo("1076034111055", "Six crystal collars stacked: pink, lilac, blue, yellow, teal and white"),
    ],
  },
  {
    slug: "european-crystal-dog-harness",
    name: "European Crystal Harness",
    brand: "MMCHOKK",
    series: "Crystal Collection",
    price: 89.99,
    taobaoPrice: "¥360",
    role: "Profit",
    tagline: "Crystal, to match the collar.",
    bullets: [
      "Crystal-set harness, made to match the European Crystal Collar",
      "Crystal-set harness — stone type and setting to be confirmed",
      "Made as a set with the European Crystal Collar",
    ],
    colorName: "Crystal",
    colorHex: "#B9975B",
    collections: ["crystal-dog-collars"],
    crystal: true,
    keyword: "luxury dog harness",
    question: "crystal pet harness",
    specs: [
      { label: "Detail", value: "European crystal (setting to be confirmed)" },
      { label: "Build", value: "To be confirmed" },
      { label: "Pairs with", value: "European Crystal Collar" },
    ],
    faq: [
      { q: "Is it comfortable for daily walks?", a: "The harness is cut with the crystal work kept away from high-rub points. Strap adjustment range is to be confirmed." },
      { q: "How do I choose the size?", a: "Use the Measure Guide before ordering. Between sizes, size up." },
    ],
    images: [img("crystal-harness", "Crystal-embellished designer dog harness")],
  },
  {
    slug: "striped-dog-sweater",
    name: "Striped Sweater",
    brand: "MMCHOKK",
    series: "Knitwear",
    price: 59.99,
    taobaoPrice: "¥168",
    role: "Hero",
    tagline: "Striped knit the dog actually wears — shown on a schnauzer.",
    bullets: [
      "Dog sweater in horizontal stripes, photographed on a schnauzer in two colourways",
      "5 sold at ¥168 on the MMCHOKK Taobao store; listed here at $59.99",
      "This is the dog style — the sleeveless cat vest is a separate piece, not listed here",
    ],
    colorName: "Blue/white stripes, Green/yellow stripes",
    colorHex: "To be confirmed",
    collections: ["designer-dog-clothes"],
    sizeGuide: true,
    keyword: "designer dog sweater",
    question: "how to pick the right size",
    specs: [
      { label: "Fabric", value: "To be confirmed" },
      { label: "Sizes", value: "To be confirmed" },
      { label: "Colours", value: "Two shown: blue/white, green/yellow (official names to be confirmed)" },
      { label: "Care", value: "To be confirmed" },
      { label: "For", value: "Dogs — exact breeds and size range to be confirmed" },
    ],
    faq: [
      { q: "How do I measure my dog for a sweater?", a: "Measure chest girth, neck girth and back length. Sizes are to be confirmed — a size chart will be published before launch. Between sizes, size up." },
      { q: "Is it for dogs or cats?", a: "This listing is the dog style — the photos show a schnauzer. The sleeveless cat vest is a separate piece and is not listed here." },
    ],
    images: [
      photo("1053272719003", "Schnauzer wearing the blue-and-white striped MMCHOKK dog sweater on yellow steps"),
      photo("1083782938538", "Schnauzer wearing the green-and-yellow striped MMCHOKK dog sweater on a sofa"),
    ],
  },
  {
    slug: "dog-hoodie",
    name: "Dog Hoodie",
    brand: "MMCHOKK",
    series: "Knitwear",
    price: 59.99,
    taobaoPrice: "¥168",
    role: "Hero",
    tagline: "A hoodie, made for four legs.",
    bullets: [
      "Hooded dog sweatshirt from MMCHOKK, photographed at home on a poodle",
      "Butter-yellow body, teal ribbed hem and cuffs, printed back panel",
      "Listed at ¥168 on the MMCHOKK Taobao store; $59.99 here",
    ],
    colorName: "To be confirmed",
    colorHex: "To be confirmed",
    collections: ["designer-dog-clothes"],
    sizeGuide: false,
    keyword: "dog hoodie",
    question: "dog clothes for cold weather",
    specs: [
      { label: "Fabric", value: "To be confirmed" },
      { label: "Sizes", value: "To be confirmed" },
      { label: "Colours", value: "Shown in butter yellow with teal trim (name to be confirmed)" },
      { label: "Care", value: "To be confirmed" },
    ],
    faq: [
      { q: "Is this for dogs or cats?", a: "Dogs — it is photographed on a poodle. Whether a cat size exists is to be confirmed." },
      { q: "What is it made of?", a: "To be confirmed. The brand's source copy does not state the fibre, so we don't call it cotton, fleece or terry." },
    ],
    images: [photo("1083781222289", "Poodle wearing the MMCHOKK butter-yellow dog hoodie with teal trim, sitting on a stool at home")],
  },
  {
    slug: "cinque-terre-dog-harness",
    name: "Cinque Terre Harness",
    brand: "MMCHOKK",
    series: "Cinque Terre",
    price: 64.99,
    taobaoPrice: "¥190",
    role: "Hero · contrast set",
    tagline: "Cinque Terre colors: sea blue, mint green, lemon yellow.",
    bullets: [
      "Harness for dogs, with metal D-ring and high-density neoprene neck guard — leash to be confirmed",
      "A crystal charm is included with the harness",
      "Three coastal colors: sea blue, mint green, lemon yellow",
    ],
    colorName: "Sea Blue",
    colorHex: "#2E6BE6",
    collections: ["designer-dog-clothes", "crystal-dog-collars"],
    sizeGuide: true,
    keyword: "designer dog harness",
    question: "designer dog harness",
    specs: [
      { label: "Colors", value: "Sea blue / Mint / Lemon" },
      { label: "Hardware", value: "Metal D-ring" },
      { label: "Comfort", value: "High-density neoprene neck guard" },
      { label: "Includes", value: "Crystal charm" },
    ],
    faq: [
      { q: "Does the leash come with it?", a: "A leash exists in the same colourway but is not in this listing yet — leash price and whether it ships together are to be confirmed. $64.99 is the harness on its own." },
      { q: "How do I stop a harness from chafing?", a: "Measure chest and neck and follow the size guide. A harness that's too tight is the usual cause of rubbing." },
    ],
    images: [img("cinque-terre", "Cinque Terre colorful dog harness with metal D-ring")],
  },
  {
    slug: "cat-vest",
    name: "Cat Vest",
    brand: "MMCHOKK",
    series: "Knitwear",
    price: 59.99,
    taobaoPrice: "¥169",
    role: "Hero · cat wear #1",
    tagline: "Knitwear, cut for cats.",
    bullets: [
      "Designer cat clothes — knitwear cut for cats",
      "Sleeveless cut for easy on-off — no struggling",
      "For cats who feel the cold",
    ],
    colorName: "Cream",
    colorHex: "#F3EEE6",
    collections: ["designer-dog-clothes"],
    sizeGuide: true,
    keyword: "designer cat clothes",
    question: "cat sweater sizing",
    specs: [
      { label: "Fabric", value: "Soft knit" },
      { label: "Cut", value: "Sleeveless, easy on" },
      { label: "For", value: "Cats" },
    ],
    faq: [
      { q: "Will my cat tolerate it?", a: "The sleeveless cut slips on quickly. Introduce it slowly and reward your cat — most settle in within a few minutes." },
      { q: "How do I measure?", a: "Chest and back length matter most. See the Measure Guide; between sizes, size up." },
    ],
    images: [img("cat-vest", "Cat wearing a soft knit sleeveless vest")],
  },
  {
    slug: "matching-dog-and-owner-tee",
    name: "Matching Dog Tee",
    brand: "MMCHOKK",
    series: "Matching Set",
    price: 49.99,
    taobaoPrice: "¥138",
    role: "Social · matching set",
    tagline: "A printed tee for the dog — the human version is to be confirmed.",
    bullets: [
      "Dog tee in off-white with blue trim and a blue Ciao Ciao Ciao print — from the verified photo",
      "This is the dog version only. Human tee, matching cut and sizes are to be confirmed",
      "Listed at ¥138 on the MMCHOKK Taobao store; $49.99 here",
    ],
    colorName: "To be confirmed",
    colorHex: "To be confirmed",
    collections: ["matching-dog-and-owner-outfits", "designer-dog-clothes"],
    sizeGuide: false,
    keyword: "matching dog and owner outfits",
    question: "dog and owner matching shirts",
    specs: [
      { label: "For", value: "Dogs — the human version is to be confirmed" },
      { label: "Fabric", value: "To be confirmed" },
      { label: "Sizes", value: "To be confirmed" },
      { label: "Care", value: "To be confirmed" },
    ],
    faq: [
      { q: "Does this include a shirt for me?", a: "To be confirmed. Only the dog tee is shown on the verified source; no human version, cut or size chart is published there." },
      { q: "What is it made of?", a: "To be confirmed. The brand's source does not state the fibre." },
    ],
    images: [photo("1084794173424", "Grey-and-white dog in an off-white tee with blue trim and a blue Ciao Ciao Ciao print, white background, MMCHOKK watermark")],
  },
];

export const getProduct = (slug: string) => PRODUCTS.find((p) => p.slug === slug);

export const byCollection = (slug: string) =>
  PRODUCTS.filter((p) => p.collections.includes(slug));

export const byBrand = (brand: string) => PRODUCTS.filter((p) => p.brand === brand);

// ─────────────────────────────────────────────────────────────────────────
// Scraped catalog layer (2026-11-24)
// 45 non-food SKUs come from catalog.ts; this converts them into the site's
// Product shape and merges them with the 13 hand-written pieces.
// ─────────────────────────────────────────────────────────────────────────
import { CATALOG } from "./catalog";

const CATEGORY_SPECS: Record<string, { label: string; value: string }[]> = {
  "Collars & Leashes": [
    { label: "Material", value: "To be confirmed" },
    { label: "Hardware", value: "To be confirmed" },
    { label: "For", value: "To be confirmed" },
    { label: "Care", value: "To be confirmed" },
  ],
  Clothing: [
    { label: "Fit", value: "To be confirmed" },
    { label: "For", value: "To be confirmed" },
    { label: "Care", value: "To be confirmed" },
  ],
  Jewelry: [
    { label: "Material", value: "To be confirmed" },
    { label: "Attachment", value: "To be confirmed" },
    { label: "Care", value: "To be confirmed" },
  ],
  Bags: [
    { label: "Material", value: "To be confirmed" },
    { label: "Carry", value: "To be confirmed" },
    { label: "Closure", value: "To be confirmed" },
  ],
  Bowls: [
    // Materials differ by piece (PP / silicone) — never state one for the whole range.
    { label: "Material", value: "Per piece — see the product page (PP or silicone bowl, ABS base)" },
    { label: "Base", value: "To be confirmed" },
    { label: "Care", value: "Dishwasher-safe, top rack · see the product page for temperature limits" },
  ],
  Sets: [
    { label: "Contents", value: "To be confirmed" },
    { label: "For", value: "To be confirmed" },
  ],
};

function catalogToProduct(c: (typeof CATALOG)[number]): Product {
  return {
    slug: c.slug,
    name: c.name,
    brand: c.brand,
    series: c.series,
    price: c.price,
    taobaoPrice: c.taobaoPrice,
    role: "",
    tagline: c.tagline,
    bullets: c.bullets,
    colorName: "",
    colorHex: "#B08D57",
    collections: c.collections,
    builder: c.category === "Bowls",
    // Derived default only — a catalog SKU can override it (see NewProduct.sizeGuide).
    sizeGuide:
      c.sizeGuide !== undefined
        ? c.sizeGuide
        : c.category === "Clothing" || c.category === "Collars & Leashes",
    crystal: c.series === "Crystal",
    keyword: c.keyword,
    question: c.keyword,
    specs: CATEGORY_SPECS[c.category] || [],
    faq: [
      {
        q: "How long does shipping take?",
        a: "Ships from China in 5–11 business days. Free over $50.",
      },
      {
        q: "What if the size is wrong?",
        a: "Check the Measure Guide before ordering. Between sizes, size up — returns accepted within 30 days.",
      },
    ],
    images: [{ src: asset(c.image), alt: `${c.name} by ${c.brand}` }],
  };
}

/** All products: the 13 hand-written pieces first, then the 45 scraped SKUs */
export const ALL_PRODUCTS: Product[] = [...PRODUCTS, ...CATALOG.map(catalogToProduct)];

export const getAnyProduct = (slug: string) => ALL_PRODUCTS.find((p) => p.slug === slug);

export const anyByCollection = (slug: string) =>
  ALL_PRODUCTS.filter((p) => p.collections.includes(slug));

export const anyByBrand = (brand: string) => ALL_PRODUCTS.filter((p) => p.brand === brand);
