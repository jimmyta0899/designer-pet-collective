export type Product = {
  slug: string;
  name: string;
  brand: "RowRowland" | "MMCHOKK";
  series: string;
  price: number;
  taobaoPrice: string;
  /** Verified Taobao listing for this SKU (record-keeping; never shown as a price claim). */
  sourceUrl?: string;
  role: string;
  /** One memorable line — first line under the H1, never rewritten or diluted (UI guide §12 Allbirds) */
  tagline: string;
  /** One short feature line for product cards — condensed from this product's
   *  own first "Because" bullet, never a new claim. */
  cardNote?: string;
  /** Short shelf tagline for the four-up grid; the long tagline stays the
   *  product-page hook. Never a new claim — only a cut-down of the same one. */
  cardTagline?: string;
  /** 3 selling bullets, each with a long-tail keyword naturally placed */
  bullets: string[];
  colorName: string;
  colorHex: string;
  /** The two colourways this piece ships in — each is its own sellable SKU.
   *  A product with two options is two of the eight Landform main products. */
  colorOptions?: { name: string; hex: string }[];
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
  /** Pack4: 40-60 word direct answer paragraph placed right after the H1. */
  answerFirst?: string;
  /** Pack3 fact block: mechanism / suitable / boundary / care rows. */
  factBlock?: { title: string; rows: { k: string; v: string }[] }[];
  /** MD-mandated H2 answer blocks (pack1 3.1-3.5 / pack2). */
  guide?: { h: string; p: string }[];
  guideTables?: { title?: string; head: string[]; rows: string[][] }[];
  images: { src: string; alt: string }[];
  /** SEO title (≤60 chars). Rendered as an absolute title, no store suffix added. */
  metaTitle?: string;
  /** SEO meta description (≤155 chars). */
  metaDescription?: string;
  /** H1 when it should read longer than the display name (e.g. cat-vest). */
  h1?: string;
  /** Full product copy — a short paragraph, shown under the one-line hook. */
  copy?: string;
  /** Hard facts shown as the first paragraph on the page (price, material, capacity, size). */
  facts?: string[];
  /** Verified material line for Product schema. */
  material?: string;
  /** Verified capacity, e.g. "350 ml". Omit when the brand does not publish it. */
  capacity?: string;
  /** Verified dimensions, e.g. "14 × 14 × 12.3 cm". */
  dimensions?: string;
  /** Per-product size rows. Only where the brand publishes them — otherwise omit. */
  sizes?: { size: string; chest: string; neck: string; back: string }[];
  /** A set: adding it puts one of each listed product in the bag, at their own
   *  prices. Used by Perfectly Paired. */
  bundle?: string[];
  /** Replacement SKUs sold under this product page, never listed on their own.
   *  `price: null` means the price is not set yet — show the option, don't sell it. */
  refills?: { label: string; slug?: string; price: number | null }[];
  /** Real buyer photos from the brands' Taobao stores. Caption what the photo
   *  shows only — no quotes, names or ratings were supplied. */
  buyerPhotos?: { src: string; alt: string; caption: string }[];
  /** Hidden SKUs resolve in the bag but have no page and no listing. */
  hidden?: boolean;
  /** For a hidden refill, the page it belongs to (bag links back to it). */
  parentSlug?: string;
};

// Image provenance: placeholders carry NO photographer credit. Per the red-line
// build guide §11.1 — never invent a source. Replace with brand-authorised
// originals and log each in IMAGE-PROVENANCE.csv before claiming rights.
import { asset } from "./assets";

/** A real photograph from the brand's own store library (colour as shot). */
const photo = (file: string, alt: string) => ({ src: asset(`/products/${file}.webp`), alt });
/** A photograph already carrying its own extension (the N-series source files). */
const art = (file: string, alt: string) => ({ src: asset(`/products/${file}`), alt });
/** A buyer photo from the brands' Taobao stores, imported locally. */
const buyer = (file: string, alt: string, caption: string) => ({ src: asset(`/reviews/${file}.png`), alt, caption });

export const PRODUCTS: Product[] = [
  // ── RowRowland · Landform Series ────────────────────────────────────────
  {
    slug: "wind-erosion-slow-feeder-dog-bowl",
    answerFirst: "A magnetic cat bowl locks to a mat with a vertical magnetic base instead of a glued silicone ring. It works on hardwood, tile and low-pile carpet. It does not stop a cat dragging the entire mat, and the magnetic hold weakens on high-pile carpet. It is not a lock: a determined cat can still lift the bowl off.",
    name: "Magnetic Wind Erosion Bowl",
    metaTitle: "Magnetic Cat Bowl That Stays Put — For Cats Under 15 lb",
    metaDescription: "Locks to a mat with a magnetic base, not a glued silicone ring. Works on hardwood, tile and low-pile carpet. Does not stop a cat dragging the whole mat.",
    brand: "RowRowland",
    series: "Landform Series",
    price: 79.99,
    h1: "Magnetic Cat Bowl That Stays Put on Hardwood & Tile",
    material: "PP bowl, ABS base with magnets",
    capacity: "350 ml",
    dimensions: "14 × 14 × 12.3 cm",
    facts: ["$79.99 · PP bowl, ABS base with magnets · 350 ml · 14 × 14 × 12.3 cm · magnetic modular base"],
    taobaoPrice: "¥42.05",
    sourceUrl: "https://item.taobao.com/item.htm?id=830032492874",
    role: "Hero · magnetic modular cat bowl",
    tagline: "Dinner stops sliding across the floor, and a gulping cat has to take one bite at a time.",
    cardTagline: "Stops sliding, and slows a gulping cat.",
    cardNote: "Wind-cut ridges slow a fast-eating cat.",
    bullets: [
      "Because the wind-cut ridges make a fast eater work through each mouthful, a cat has to slow down instead of finishing in one pass, which means the meal is paced rather than gulped.",
      "Because the bowl sits on a square magnetic base, it holds position through a normal meal, which means you are not scooping spilled kibble off the floor afterwards; it is not a lock, and a determined pet can still lift the bowl off.",
      "Because the PP bowl goes on the top rack of the dishwasher, the ridges come clean in one cycle, which means no picking food out of the grooves by hand.",
      "Because one square base takes several Landform bowls, a second bowl is all a food-and-water station needs, which means you buy the base once, not once per bowl.",
    ],
    colorName: "Black / Yellow",
    colorHex: "#262626",
    colorOptions: [
      { name: "Black", hex: "#262626" },
      { name: "Yellow", hex: "#E4C93C" },
    ],
    collections: ["designer-dog-bowls", "designer-cat-bowls", "magnetic-modular-bowls", "slow-feeder-bowls"],
    keyword: "magnetic cat bowl",
    question: "cat whisker fatigue",
    specs: [
      { label: "Material", value: "Food-grade PP bowl, ABS base" },
      { label: "Shape", value: "Wide opening, whisker-friendly" },
      { label: "Base", value: "Magnet Square magnetic base included — the standard bowl ships with its base" },
      { label: "Colour", value: "Black, Yellow" },
      { label: "Dimensions", value: "14 × 14 × 12.3 cm" },
      { label: "Capacity", value: "350 ml (≈ 12 fl oz)" },
      { label: "Weight", value: "771 g" },
      { label: "Care", value: "ABS base up to 158 °F · PP bowl: short microwave bursts, up to 212 °F · dishwasher-safe, top rack" },
      { label: "Replacement bowl", value: "PP and stainless-steel replacement bowls available" },
      { label: "For", value: "Cats under 15 lb" },
    ],
    refills: [
      { label: "PP replacement bowl", slug: "landform-wind-erosion-cat", price: 24.99 },
      { label: "Stainless-steel replacement bowl", slug: "wind-erosion-stainless-refill", price: 29.99 },
    ],

    copy: "When your cat pushes bowls across the floor, a magnetic base holds the bowl to its mat instead of relying on a rubber ring. The Wind Erosion bowl locks onto the center of its magnetic base and stays where you put it on hardwood, tile and low-pile carpet, for cats up to 15 lb. It does not stop a cat dragging the whole mat, it is not a lock, and the hold weakens on high-pile carpet.",

    factBlock: [
      { title: "Magnetic locking: what it fixes and what it does not", rows: [
        { k: "How it holds", v: "Neodymium magnets in the bowl base lock vertically to the centre of the mat; it does not rely on a thin silicone ring on the bowl bottom." },
        { k: "Floors", v: "Hardwood, tile and low-pile carpet." },
        { k: "Not for / boundary", v: "On high-pile carpet the mat thickness weakens the magnetic hold. If your cat drags the whole mat rather than sliding the bowl on it, magnets do not stop the mat." },
        { k: "vs a regular non-slip bowl", v: "Most non-slip bowls add friction with a silicone or rubber ring; that fails on wet tile and under a hard push. Magnetism changes the locking mechanism instead of adding friction." },
        { k: "Care", v: "Bowl is dishwasher-safe; mat wipes clean." },
        { k: "Specs", v: "14 × 14 × 12.3 cm; 350 ml; PP bowl with ABS magnetic base." },
        { k: "Tested with", v: "Tested on hardwood, tile and low-pile carpet. Does not prevent a cat from dragging the mat. If your cat moves the whole mat, fix the mat first." },
      ] },
    ],
    guide: [
        { h: "Why cats push bowls", p: "Cats push bowls because the bowl moves before the food does. On a smooth floor a light bowl slides easily; a cat that hooks a paw over the rim or nudges the bowl while eating keeps pushing until it reaches the wall. The floor is the first thing to check, and the bowl base is the second." },
        { h: "How magnetic bowls stay in place", p: "A magnetic base puts magnets in the bowl base and a steel centre in the mat. The bowl locks vertically to the mat instead of relying on friction. It holds on hardwood, tile and low-pile carpet; the hold weakens on high-pile carpet, and it does not stop a cat dragging the whole mat." },
        { h: "Which cats benefit most", p: "Cats that slide the bowl across a hard floor or a flat mat, including fast eaters that work at the bowl with their whole body. It is not the right fix for a cat that drags the mat, or one that leaves food because the bowl is too hard to reach." },
        { h: "Wind Erosion vs standard bowl", p: "A standard non-slip bowl adds friction with a silicone or rubber ring. A magnetic bowl changes the locking mechanism: the bowl is held to the mat by magnets rather than grip alone. For the full comparison, see [Magnetic vs heavy ceramic vs rubber-base bowl](/blogs/guides/magnetic-bowl-vs-heavy-ceramic-vs-rubber-base)." },
        { h: "What Wind Erosion is not", p: "Wind Erosion is a 12.3 cm tall PP bowl with wind-cut ridges, not a lock and not a flat plate. A cat that leaves food in the grooves or cannot reach them does better with a shallower ripple plate such as Lake. On high-pile carpet the mat thickness weakens the magnetic hold, and the magnet does not stop a cat dragging the whole mat." },
    ],
    guideTables: [{"title": "Magnetic base vs standard non-slip bowl", "head": ["Dimension", "Magnetic base (Wind Erosion)", "Standard non-slip bowl"], "rows": [["Hold mechanism", "Neodymium magnets in the base lock to the steel centre of the mat", "Silicone or rubber ring adds surface friction"], ["Hardwood / tile", "Works when the mat sits flat", "Works dry; fails on wet tile under a hard push"], ["Low-pile carpet", "Works", "Average"], ["High-pile carpet", "Magnetic hold weakens with mat thickness", "Ineffective"], ["Cat drags the whole mat", "Does not stop mat movement", "Does not stop mat movement"], ["Cleaning / ageing", "Mat wipes clean; magnets do not age", "Ring ages, hardens and collects dirt"], ["Suits the push type", "Bowl slides on the mat", "Mild sliding only"], ["Not for", "Extreme chewers; mat draggers", "Strong cats that push hard"]]}],
    faq: [
      { q: "Do magnetic bowls work on any floor?", a: "Magnetic locking works on hardwood, tile and low-pile carpet. On high-pile carpet the mat thickness weakens the hold." },
      { q: "Can a strong cat still move a magnetic bowl?", a: "The magnet holds the bowl to the mat; it is not a lock. A determined cat can lift the bowl, and no magnet stops a cat dragging the whole mat." },
      { q: "Is a magnetic bowl safe for cats that chew?", a: "The bowl is PP and the base is ABS with magnets sealed inside. If your cat chews bowls, check the base for damage and replace it; a magnetic bowl is not a chew toy." },
      { q: "Does the magnet affect food safety?", a: "The magnets sit in the ABS base, separate from the PP bowl that holds the food." },
      { q: "What stops the bowl from sliding?", a: "A magnetic base: neodymium magnets in the bowl base lock onto the centre of the mat. It does not rely on a thin silicone ring on the bowl bottom." },
      { q: "Which floors does it work on?", a: "Hardwood, tile and low-pile carpet. On high-pile carpet the mat thickness weakens the magnetic hold." },
      { q: "What does it not solve?", a: "It holds the bowl on the mat. If your cat drags the whole mat, the magnet does not fix that; fix the mat first. If your cat leaves food in the grooves or cannot reach them, the bowl shape is the issue." },
      { q: "How does this bowl help with whisker fatigue?", a: "It is wide and shallow, so a cat's whiskers do not press against the sides while eating — unlike a deep, narrow bowl." },
      { q: "Does it fit the other Landform bowls?", a: "Yes. Every Landform bowl shares one Magnet Square base. Swap Wind Erosion for Boulder, Volcano or Lake without buying a new base." },
      { q: "Is the bowl replaceable?", a: "Yes. One Magnet Square base takes multiple bowls — snap on the food bowl, or swap in a water bowl. Buyers note a water bowl is included." },
      { q: "How does the Magnet Square base work?", a: "Every Landform bowl snaps onto one Magnet Square base. Swap the bowl for another landform and keep the same base; the magnet holds it in place while your pet eats." },
      { q: "Can the bowl tip or slide while my pet eats?", a: "The magnet holds the bowl on the square ABS base, which keeps it steady during normal eating. It is not a lock — a determined pet can still lift the bowl off." },
      { q: "Can I join more than one base?", a: "Yes. The square bases are designed to sit next to each other and join as needed, so you can extend the feeding area." },
      { q: "Is Wind Erosion suitable for a flat-faced cat?", a: "Wind Erosion is a 12.3 cm tall bowl with wind-cut ridges. A flat-faced cat may find the grooves harder to reach; if it leaves food behind, try the shallower ripple plate on Lake. A cat that stops eating or vomits repeatedly needs a veterinarian." },
      { q: "Does the height suit a cat?", a: "Wind Erosion is 12.3 cm tall, the tallest bowl in the Landform range, with a 350 ml capacity. It is specified for cats under 15 lb. If your cat prefers to eat low, a flatter plate such as Giant Rock or Lake suits better." },
      { q: "What bowl suits a flat-faced cat?", a: "A wide, shallow plate is easier to reach than a tall ridged bowl. Lake (22 x 22 x 3.5 cm silicone ripple plate) or Giant Rock (22 x 14 x 9.5 cm, 300 ml) keeps the rim low for a flat-faced cat." },
    ],
    buyerPhotos: [
      buyer("R05", "A buyer's cat standing beside a black Wind Erosion bowl", "A buyer's cat standing beside the Wind Erosion bowl."),
      buyer("R06", "A buyer holding a black Wind Erosion bowl", "A buyer holding the black Wind Erosion bowl."),
      buyer("R07", "A buyer's cat beside a black Wind Erosion bowl", "A buyer's cat beside the Wind Erosion bowl."),
    ],
    images: [
      photo("wind-erosion-1", "Magnetic Wind Erosion Bowl in yellow, wide shallow bowl on its Magnet Square base"),
      photo("wind-erosion-4", "Magnetic Wind Erosion Bowl in yellow on its base beside the black colourway"),
      photo("wind-erosion-2", "Magnetic Wind Erosion Bowl on its Magnet Square base, three-quarter view"),
      photo("wind-erosion-5", "Magnetic Wind Erosion Bowl in black, whole piece on its Magnet Square base"),
      photo("wind-erosion-3", "Magnet Square base from above, marked ABS"),
      art("N009-landscape.webp", "Eroded rock and water — the landscape that gives Wind Erosion its shape"),
      art("N094-panel.webp", "Wind Erosion base close-up in yellow, marked ABS"),
      art("N024-combo-set.webp", "Landform refill matrix — each landform with its PP, silicone or stainless-steel refill"),
      art("N013-info.webp", "Row Row Land care and precautions card, covering base, PP, silicone and stainless steel"),
      art("N097-info.webp", "The four Landform bowls shown side by side, low to tall"),
      art("N025-package.webp", "Wind Erosion module box, packaging detail"),
      art("N007-info.webp", "REDUCE / RECYCLE card — recycled and recyclable materials"),
    ],
  },
  {
    slug: "giant-rock-cat-bowl",
    answerFirst: "A whisker-friendly cat bowl is wide and shallow so the rim does not touch the whiskers at rest. Some cats leave food around the edge of a deep bowl or drag food onto the floor. Whether ‘whisker fatigue’ is a condition is still debated; the bowl-shape case does not depend on that debate.",
    name: "Magnetic Boulder Bowl",
    metaTitle: "Whisker-Friendly Cat Bowl — Wide, Shallow Shape Without the Diagnosis Debate",
    metaDescription: "Some cats leave food around the rim of a deep bowl or drag food onto the floor. A wide, shallow bowl removes rim-to-whisker contact. Whether “whisker fatigue” is a condition is still debated; the ergonomic case does not depend on it.",
    brand: "RowRowland",
    series: "Landform Series",
    price: 81.99,
    h1: "Whisker-Friendly Cat Bowl — Wide, Shallow Shape Without the Diagnosis Debate",
    material: "PP bowl, ABS base with magnets",
    capacity: "300 ml",
    dimensions: "22 × 14 × 9.5 cm",
    facts: ["$81.99 · PP bowl, ABS base with magnets · 300 ml · 22 × 14 × 9.5 cm · magnetic modular base"],
    taobaoPrice: "¥42.05",
    sourceUrl: "https://item.taobao.com/item.htm?id=829651606160",
    role: "Landform Series · magnetic modular feeding piece",
    tagline: "The whiskers stop hitting the rim, and a cat that picked at its food starts finishing the bowl.",
    cardTagline: "Whiskers stay clear, so cats finish.",
    cardNote: "Low and wide, whiskers clear the rim.",
    bullets: [
      "Because the bowl is 22 × 14 × 9.5 cm and sits low and wide, a cat's whiskers clear the sides, which means a whisker-sensitive cat can eat without pressing its face into the rim.",
      "Because it seats on a square magnetic base, the bowl stays where you set it through a normal meal, which means you are not nudging it back into place mid-feeding; it is not a lock.",
      "Because the 300 ml capacity matches one cat-sized meal, a full serving fits without heaping, which means less food pushed over the edge.",
      "Because every Landform bowl shares the same base fit, a different shape can be added later without a new base, which means the base is the part that stays.",
    ],
    colorName: "Grey / Black",
    colorHex: "#6E6E6E",
    colorOptions: [
      { name: "Grey", hex: "#6E6E6E" },
      { name: "Black", hex: "#262626" },
    ],
    collections: ["designer-dog-bowls", "designer-cat-bowls"],
    keyword: "designer dog bowl",
    question: "designer pet bowl",
    specs: [
      { label: "Type", value: "Magnetic modular feeding piece" },
      { label: "Material", value: "PP bowl, ABS base" },
      { label: "Base", value: "Magnet Square magnetic base included — the standard bowl ships with its base" },
      { label: "Colour", value: "Grey, Black" },
      { label: "Dimensions", value: "22 × 14 × 9.5 cm" },
      { label: "Capacity", value: "300 ml (≈ 10 fl oz)" },
      { label: "Weight", value: "1,033 g" },
      { label: "Care", value: "ABS base up to 158 °F · PP bowl: short microwave bursts, up to 212 °F · dishwasher-safe, top rack" },
      { label: "Replacement bowl", value: "PP replacement bowl available; no stainless-steel refill for this shape" },
      { label: "For", value: "Cats under 13 lb" },
    ],
    refills: [
      { label: "PP replacement bowl", slug: "landform-giant-rock", price: 24.99 },
    ],

    copy: "Flat-faced cats like Persians and Exotic Shorthairs struggle with deep, narrow bowls because their short muzzle cannot reach the food without pressing its whiskers or cheeks against the sides. A wide, shallow bowl changes both problems: the muzzle reaches the food and the whiskers stay clear of the rim. The Giant Rock bowl is 22 × 14 × 9.5 cm with a 300 ml capacity, and seats on the shared Magnet Square base.",

    factBlock: [
      { title: "Whisker-friendly shape: what it changes", rows: [
        { k: "Observable behaviour", v: "Cat leaves food around the rim of a deep bowl, drags food out to eat it, or digs its face into the bowl." },
        { k: "What the bowl shape does", v: "Wide, shallow opening reduces whisker and cheek contact with the walls; the muzzle reaches the food." },
        { k: "What it does not claim", v: "It is not a treatment for whisker fatigue." },
        { k: "Specs", v: "22 × 14 × 9.5 cm; 300 ml; PP bowl with ABS magnetic base." },
      ] },
    ],
    guide: [
        { h: "What whisker fatigue actually is", p: "Whisker fatigue is often described as over-stimulation from whiskers pressing against a bowl wall. Whether it is a distinct condition is still debated. What is observable is that some cats leave food around the rim or drag it out of a deep bowl." },
        { h: "Why flat-faced cats need a different bowl shape", p: "Persians, Exotic Shorthairs and British Shorthairs have shorter muzzles. A deep narrow bowl forces the muzzle and whiskers against the sides; a wide shallow bowl lets the cat reach the food without that contact." },
        { h: "A shallow, wide bowl for flat-faced cats: what the shape changes", p: "This bowl is 22 cm wide and 9.5 cm tall with a 300 ml capacity: the opening is wide and shallow rather than deep and narrow. It changes reach and whisker contact; it does not treat a medical condition." },
        { h: "Whisker-friendly bowl vs standard cat bowl", p: "A standard deep bowl puts walls close to the whiskers. A wide shallow bowl reduces rim-to-whisker contact and makes food easier to reach. See [How to choose a whisker-friendly cat bowl](/blogs/guides/how-to-choose-a-whisker-friendly-cat-bowl-for-a-flat-faced-cat)." },
        { h: "Why flat-faced cats regurgitate — and what a shallow, wide bowl changes", p: "Regurgitation is food coming back up without effort; vomiting is different and usually comes with abdominal effort. Flat-faced cats such as Persians and Exotic Shorthairs have a shorter muzzle and a sharper esophageal angle, and often swallow faster. A shallow, wide bowl spreads food across a wider surface and can slow how fast the cat eats. It is not a treatment for regurgitation or vomiting, and it does not change esophageal anatomy; persistent or effortful vomiting needs veterinary evaluation. Discuss with your veterinarian." },
    ],
    guideTables: [{"title": "Wide shallow bowl vs standard deep cat bowl", "head": ["Dimension", "Wide shallow bowl (Giant Rock)", "Standard deep cat bowl"], "rows": [["Reach for flat-faced cats", "22 cm wide, 9.5 cm tall: the muzzle reaches the food", "Deep narrow walls push the muzzle toward the sides"], ["Whisker contact", "Low rim keeps whiskers clear of the sides", "Walls sit close to whiskers and cheeks"], ["Observable behaviour", "Some cats that leave food at the rim or drag it out eat more calmly from a shallow opening", "Cats may leave food around the rim or drag food onto the floor"], ["Capacity", "300 ml", "Depends on the bowl"], ["Cleaning", "PP bowl dishwasher-safe, top rack", "Depends on the bowl"], ["Base", "Seats on the shared Magnet Square base", "Often none"], ["Medical boundary", "Not a treatment for whisker fatigue or any medical condition", "Not applicable"]]}],
    faq: [
      { q: "What bowl shape do Persian, Exotic Shorthair and British Shorthair cats need?", a: "A wide, shallow bowl so the muzzle reaches the food without pressing the whiskers or cheeks against the sides." },
      { q: "Why does my Persian cat throw up after eating?", a: "Short-faced cats have a sharper esophageal angle and often swallow faster. A shallow, wide bowl spreads food so the cat takes smaller mouthfuls, but it is not a treatment for regurgitation; persistent or effortful vomiting needs veterinary evaluation." },
      { q: "Do Exotic Shorthairs need a special bowl?", a: "A wide, shallow bowl helps a flat-faced cat reach food without pressing its muzzle against the sides, and it can slow how fast the cat eats. It is not a treatment for vomiting or regurgitation; discuss persistent signs with your veterinarian." },
      { q: "Is whisker fatigue a diagnosed condition?", a: "Whether whisker fatigue is a distinct condition is still debated. What is observable is that some cats leave food around the rim of a deep bowl or drag it onto the floor; a wide, shallow bowl reduces rim-to-whisker contact." },
      { q: "What makes a cat bowl whisker-friendly?", a: "A wide, shallow opening: the cat reaches the food without pressing its whiskers or cheeks against the sides." },
      { q: "What is Boulder?", a: "A piece of the RowRowland Landform Series — a magnetic, modular feeding system by designer Wang Yuan." },
      { q: "Is it a slow feeder?", a: "No. The Landform bowls are wide and shallow by design, not a slow feeder." },
      { q: "How does the Magnet Square base work?", a: "Every Landform bowl snaps onto one Magnet Square base. Swap the bowl for another landform and keep the same base; the magnet holds it in place while your pet eats." },
      { q: "Can the bowl tip or slide while my pet eats?", a: "The magnet holds the bowl on the square ABS base, which keeps it steady during normal eating. It is not a lock — a determined pet can still lift the bowl off." },
      { q: "Can I join more than one base?", a: "Yes. The square bases are designed to sit next to each other and join as needed, so you can extend the feeding area." },
      { q: "How long does shipping take?", a: "Delivery typically takes 2–4 weeks. Tracking provided once shipped." },
    ],
    images: [
      photo("giant-rock-1", "Magnetic Boulder Bowl in grey, front view on its Magnet Square base"),
      photo("giant-rock-2", "Magnetic Boulder Bowl in grey and black, side by side"),
      photo("giant-rock-3", "Magnetic Boulder Bowl in grey, oval bowl on its rectangular Magnet Square base"),
      photo("giant-rock-5", "Magnetic Boulder Bowl in black, whole piece on its rectangular base"),
      photo("giant-rock-4", "Magnet Square base from above, marked ABS"),
      art("N031-landscape.webp", "A weathered rock butte — the landform behind Magnetic Boulder Bowl"),
      art("N039-panel.webp", "Magnet Square base close-up in grey, marked ABS"),
      art("N092-giant-rock.webp", "Magnetic Boulder Bowl in grey with the brand's note on its height and depth for cats"),
      art("N111-giant-rock.webp", "Magnetic Boulder Bowl in grey and black, side by side on their Magnet Square bases"),
      art("N024-combo-set.webp", "Landform refill matrix — each landform with its PP, silicone or stainless-steel refill"),
      art("N013-info.webp", "Row Row Land care and precautions card, covering base, PP, silicone and stainless steel"),
      art("N057-package.webp", "Magnetic Boulder Bowl module box, packaging detail"),
    ],
  },
  {
    slug: "volcano-dog-bowl",
    name: "Magnetic Volcano Bowl",
    metaTitle: "Magnetic Deep Dog Bowl — Volcano | RowRowland",
    metaDescription: "Magnetic deep dog bowl, $83.99 — Volcano on the Magnet Square base, for enthusiastic eaters. Holds on hard floors; not a lock. Swap the bowl, keep the base.",
    brand: "RowRowland",
    series: "Landform Series",
    price: 83.99,
    h1: "Magnetic Deep Bowl — Volcano",
    material: "PP bowl, ABS base with magnets",
    capacity: "600 ml",
    dimensions: "22 × 22 × 6 cm",
    facts: ["$83.99 · PP bowl, ABS base with magnets · 600 ml · 22 × 22 × 6 cm · magnetic modular base"],
    taobaoPrice: "¥42.05",
    sourceUrl: "https://item.taobao.com/item.htm?id=829649014200",
    role: "Landform Series · magnetic modular feeding piece",
    tagline: "A full meal in one pour for a dog that empties a bowl in three gulps, and the bowl stays put while it happens.",
    cardTagline: "600 ml in one pour, and it stays put.",
    cardNote: "One pour per meal, fewer refills.",
    bullets: [
      "Because the bowl holds 600 ml at 22 × 22 × 6 cm, a hearty meal fits in one serve, which means fewer mid-meal refills.",
      "Because it sits on a square magnetic base, it holds its ground while a vigorous eater works, which means the bowl does not skate across the floor; it is not a lock, and a determined pet can still lift it off.",
      "Because the PP bowl is top-rack dishwasher safe, cleanup is one cycle, which means no hand scrubbing after every large meal.",
      "Because PP and stainless replacement bowls are both available, a worn bowl is swapped while the base stays, which means you replace the bowl, not the whole system.",
    ],
    colorName: "Green / Black",
    colorHex: "#2B2B2B",
    colorOptions: [
      { name: "Green", hex: "#7C9A3F" },
      { name: "Black", hex: "#262626" },
    ],
    collections: ["designer-dog-bowls", "magnetic-modular-bowls"],
    keyword: "magnetic dog bowl",
    question: "designer pet bowl",
    specs: [
      { label: "Type", value: "Magnetic modular feeding piece" },
      { label: "Material", value: "PP bowl, ABS base" },
      { label: "Base", value: "Magnet Square magnetic base included — the standard bowl ships with its base" },
      { label: "Colour", value: "Green, Black" },
      { label: "Dimensions", value: "22 × 22 × 6 cm" },
      { label: "Capacity", value: "600 ml (≈ 20 fl oz)" },
      { label: "Weight", value: "1,282 g" },
      { label: "Care", value: "ABS base up to 158 °F · PP bowl: short microwave bursts, up to 212 °F · dishwasher-safe, top rack" },
      { label: "Replacement bowl", value: "PP and stainless-steel replacement bowls available" },
      { label: "For", value: "Dogs up to 22 lb" },
    ],
    refills: [
      { label: "PP replacement bowl", slug: "landform-volcano", price: 24.99 },
      { label: "Stainless-steel replacement bowl", slug: "volcano-stainless-refill", price: 29.99 },
    ],

    copy: "Volcano is the deep one — a tall bowl for a dog that eats with enthusiasm. The weight sits low and the Magnet Square base holds it steady on hardwood, tile and low-pile carpet during normal eating. It is not a lock: a determined dog can still lift the bowl off, no magnet stops a dog dragging the whole mat, and the hold weakens on high-pile carpet.",
    faq: [
      { q: "What is Volcano?", a: "A piece of the RowRowland Landform Series — a magnetic, modular feeding system by designer Wang Yuan." },
      { q: "Is it a slow feeder?", a: "No. The Landform bowls are wide and shallow by design, not a slow feeder." },
      { q: "How does the Magnet Square base work?", a: "Every Landform bowl snaps onto one Magnet Square base. Swap the bowl for another landform and keep the same base; the magnet holds it in place while your pet eats." },
      { q: "Can the bowl tip or slide while my pet eats?", a: "The magnet holds the bowl on the square ABS base, which keeps it steady during normal eating. It is not a lock — a determined pet can still lift the bowl off." },
      { q: "Can I join more than one base?", a: "Yes. The square bases are designed to sit next to each other and join as needed, so you can extend the feeding area." },
      { q: "How long does shipping take?", a: "Delivery typically takes 2–4 weeks. Tracking provided once shipped." }
    ],
    buyerPhotos: [
      buyer("R01", "A buyer's white dog eating from a green Volcano bowl", "A buyer's dog eating from the Volcano bowl."),
      buyer("R02", "A buyer's black and green Volcano bowls side by side on a mat", "Two Volcano bowls, black and green, side by side on a mat."),
    ],
    images: [
      photo("volcano-1", "Magnetic Volcano Bowl in green, round bowl on its Magnet Square base"),
      photo("volcano-2", "Magnetic Volcano Bowl in green, front view"),
      photo("volcano-3", "Magnetic Volcano Bowl in green and black, side by side"),
      photo("volcano-5", "Magnetic Volcano Bowl in black, whole piece on its square base"),
      photo("volcano-4", "Magnetic Volcano Bowl in green with the RowRowland Landform banner"),
      art("N076-landscape.webp", "A volcanic crater — the landform behind Magnetic Volcano Bowl"),
      art("N004-panel.webp", "Magnet Square base close-up in green, marked ABS"),
      art("N081-wind-erosion.webp", "A stainless-steel refill seated in a Landform base — refill sold separately"),
      art("N107-life.webp", "A cat eating from a Volcano bowl at home"),
      art("N024-combo-set.webp", "Landform refill matrix — each landform with its PP, silicone or stainless-steel refill"),
      art("N013-info.webp", "Row Row Land care and precautions card, covering base, PP, silicone and stainless steel"),
      art("N067-package.webp", "Volcano module box, packaging detail"),
    ],
  },
  {
    slug: "lake-slow-feeder-cat-bowl",
    answerFirst: "A slow feeder for flat-faced dogs needs shallow, wide channels, not a deep maze. Pugs, French Bulldogs, and Boston Terriers cannot reach food in deep grooves, so they give up. Wide channels with rounded ridges slow eating without blocking reach.",
    name: "Magnetic Lake Bowl",
    metaTitle: "Slow Feeder for Dogs That Gulp — Shallow Channels for Flat-Faced Breeds",
    metaDescription: "For fast eaters with normal muzzles and for flat-faced dogs that cannot reach a deep maze. Wide, shallow channels with rounded ridges. If your dog leaves food in a deep slow feeder, the bowl is too hard — not the dog.",
    brand: "RowRowland",
    series: "Landform Series",
    price: 85.99,
    h1: "Slow Feeder for Dogs That Gulp — Shallow Channels for Flat-Faced Breeds",
    material: "Silicone plate, ABS base",
    dimensions: "22 × 22 × 3.5 cm",
    facts: ["$85.99 · Silicone plate, ABS base · 22 × 22 × 3.5 cm · magnetic modular base"],
    taobaoPrice: "¥59.65",
    sourceUrl: "https://item.taobao.com/item.htm?id=830026700504",
    role: "Premium",
    tagline: "One shallow ripple plate slows a fast eater and clears a cat's whiskers at the same time, so one bowl can serve both.",
    cardTagline: "Slows a fast eater, clears the whiskers.",
    cardNote: "Ripple plate spreads food into shallow pools.",
    bullets: [
      "Because the ripple surface spreads food into shallow pools, a fast eater has to work around the ridges, which means the meal stretches out instead of being swallowed whole.",
      "Because the plate is 22 × 22 × 3.5 cm and the flattest in the range, whiskers stay clear of the rim, which means the same bowl suits a cat and a dog.",
      "Because the silicone plate is dishwasher and microwave safe, it goes from the fridge to the top rack without a second dish, which means less washing up in a mixed-pet household.",
      "Because the plate is the heaviest in the range at 1,450 g and sits on a square magnetic base, it is the hardest to shove around, which means it stays put better than a light dish; it is not a lock.",
      "Because a silicone replacement plate is available on the same base, the plate can be replaced on its own, which means the base keeps working.",
    ],
    colorName: "Purple / Black",
    colorHex: "#9B8EC4",
    colorOptions: [
      { name: "Purple", hex: "#9B8EC4" },
      { name: "Black", hex: "#262626" },
    ],
    collections: ["designer-dog-bowls", "slow-feeder-bowls", "designer-cat-bowls"],
    keyword: "whisker friendly cat bowl",
    question: "cat eats too fast",
    specs: [
      { label: "Type", value: "Magnetic modular slow-feeder plate" },
      { label: "Material", value: "Silicone plate, ABS base" },
      { label: "Base", value: "Magnet Square magnetic base included — the standard plate ships with its base" },
      { label: "Colour", value: "Purple, Black" },
      { label: "Dimensions", value: "22 × 22 × 3.5 cm" },
      { label: "Weight", value: "1,450 g" },
      { label: "Care", value: "ABS base up to 158 °F · silicone plate microwave-safe up to 356 °F · dishwasher-safe, top rack" },
      { label: "Replacement plate", value: "Silicone replacement plate, $29.99" },
      { label: "For", value: "Cats and dogs" },
    ],
    refills: [
      { label: "Silicone replacement plate", slug: "lake-silicone-refill", price: 29.99 },
    ],

    copy: "A slow feeder bowl works by adding physical obstacles between the dog and the food: raised ridges or channels make the dog work each bite out, extending mealtime and reducing the air swallowed with gulping. The Lake bowl suits fast eaters, including large breed dogs, and flat-faced dogs that cannot reach into a deep maze, because its 22 × 22 × 3.5 cm ripple plate is shallow and wide. It is also a whisker-friendly plate, since the low rim keeps whiskers clear of the sides, and it seats on the shared Magnet Square base.",

    factBlock: [
      { title: "Slow feeding: who it is for and who it is not", rows: [
        { k: "For", v: "Fast eaters with a normal muzzle, and flat-faced dogs that cannot reach a deep maze." },
        { k: "Not for", v: "Flat-faced dogs (Pug, French Bulldog, Boston Terrier, English Bulldog) on deep narrow mazes: the muzzle cannot reach the food and food stays in the grooves." },
        { k: "What flat-faced dogs need instead", v: "Wide, shallow channels with rounded, spaced ridges: reachable slowing rather than maximum difficulty." },
        { k: "Sign the bowl is too hard", v: "The dog eats half and leaves, food stays in the grooves, or it paws at the bowl." },
        { k: "Specs", v: "22 × 22 × 3.5 cm; silicone plate with ABS magnetic base." },
        { k: "Tested with", v: "For flat-faced dogs, deep mazes strand food. This bowl uses shallow wide channels with rounded ridges. If your dog leaves food in a deep slow feeder, the bowl is too hard." },
      ] },
    ],
    guide: [
        { h: "Why standard slow feeders fail flat-faced dogs — and what to use instead", p: "For Pugs, French Bulldogs, Boston Terriers, and English Bulldogs, a deep, tight maze is not a slow feeder. It is a barrier. The muzzle cannot navigate the channels, food stays in the grooves, and the dog gives up. A shallow plate with wide channels and rounded, spaced ridges puts food where the muzzle can reach, so the dog works each bite without frustration. Compare the two shapes in the table below, read the full guide [Slow feeders for flat-faced dogs](/blogs/guides/slow-feeders-for-flat-faced-dogs), and browse the [slow-feeder-bowls collection](/collections/slow-feeder-bowls)." },
        { h: "What makes a slow feeder work", p: "A slow feeder adds structure between the dog and the food: ridges, cones or channels. The dog has to work each bite out, so a meal that vanished in seconds takes minutes. A bowl the dog cannot reach into does not slow eating; it stops it." },
        { h: "Which dogs need a slow feeder", p: "Fast eaters, including large breed dogs that gulp food, and flat-faced dogs that cannot reach into a deep maze. For flat-faced dogs the structure has to be shallow, wide and reachable: deep narrow channels strand food and the dog gives up." },
        { h: "Slow feeder vs regular bowl", p: "A regular bowl allows one big mouthful per scoop. A slow feeder spreads the food across ridges so the dog takes smaller amounts and swallows less air per bite. It is not a treatment for any medical condition." },
        { h: "How to introduce a slow feeder", p: "Start with a thin layer of food so the dog gets an easy win. Give it several days, feed the same amount and only spread it out. If the dog leaves food or paws at the bowl, the bowl is too hard; switch to a shallower, wider pattern." },
        { h: "Why raised bowls are not recommended for deep-chested breeds", p: "For deep-chested breeds, raised bowls have been linked to higher GDV risk. Unless your veterinarian specifically recommends a raised bowl, feed at floor level and use a slow feeder to change eating mechanics." },
        { h: "Why flat-faced dogs swallow air when they eat", p: "Short-muzzled breeds have crowded nasal and oral passages, so they take in more air while eating. A slow feeder breaks the meal into smaller bites, which can slow eating. It is not a treatment for BOAS or regurgitation; regurgitation or vomiting needs veterinary evaluation, and any management plan belongs with your veterinarian." },
    ],
    guideTables: [{"title": "Slow feeder vs a regular bowl", "head": ["Dimension", "Slow feeder (Lake)", "Regular bowl"], "rows": [["Eating pace", "Ridges spread the food; the dog works each bite out and the meal takes longer", "Larger scoops; the meal finishes quickly"], ["Air swallowed", "Smaller amounts per bite; less air swallowed per mouthful", "Larger mouthfuls; more air swallowed per bite"], ["Portion control", "Whole portion stays in view across the shallow surface", "Whole portion eaten in a few scoops"], ["Cleaning", "Wide shallow ridges; silicone plate dishwasher-safe on the top rack", "Simple bowl; rinse or top rack"], ["Suits", "Fast eaters, including large breed dogs; flat-faced dogs that cannot reach a deep maze", "Dogs that eat at a moderate pace"], ["Medical boundary", "Not a treatment for GDV, BOAS or any medical condition", "Not applicable"], ["If the dog gives up", "Leaves food or paws at the bowl: the bowl is too hard; switch to shallower, wider channels", "Not applicable"]]}, {"title": "Deep narrow maze vs wide shallow ridges", "head": ["Dimension", "Deep narrow maze", "Wide shallow ridges"], "rows": [["Reach for flat-faced dogs", "Often out of reach", "Reachable"], ["Food left behind", "Trapped in grooves", "Less residue"], ["Dog behaviour", "Gives up, paws, eats half", "Keeps eating"], ["Wet food", "Poor fit", "Better fit"], ["Cleaning", "Grooves hard to wash", "Rinses more easily"], ["Fit", "Long-muzzled dogs mostly", "Flat-faced / short-muzzled dogs"], ["Goal", "Maximum difficulty", "Reachable slowing"]]}],
    faq: [
      { q: "How does a slow feeder work?", a: "It puts ridges or channels between the dog and the food, so the dog works each bite out and eats more slowly." },
      { q: "Which dogs need a slow feeder?", a: "Fast eaters, including large breed dogs, and flat-faced dogs that cannot reach a deep maze. Flat-faced dogs need shallow, wide, reachable channels." },
      { q: "Does a slow feeder prevent GDV?", a: "No. It slows eating rate, which is one factor discussed with veterinarians; it does not remove GDV risk." },
      { q: "Is a slow feeder enough for a Pug with BOAS?", a: "No. It changes eating mechanics by reducing how much air is swallowed per bite; BOAS management needs veterinary care, and breathing or digestive signs need veterinary evaluation." },
      { q: "Why does my French Bulldog regurgitate after eating?", a: "Flat-faced breeds may swallow more air and have less coordinated swallowing. A slow feeder breaks the meal into smaller bites. It is not a treatment for regurgitation; discuss any management plan with your veterinarian." },
      { q: "Does a raised bowl help with degenerative myelopathy (DM)?", a: "Some owners of dogs with hind-limb weakness find a stable, appropriately positioned bowl easier for their dog. There is no peer-reviewed evidence that a raised bowl treats DM or improves balance; discuss with your veterinarian." },
      { q: "Does a raised bowl help with hip dysplasia or arthritis?", a: "A raised bowl changes eating posture. It is not a treatment for hip dysplasia or arthritis; height should be individualized and discussed with your veterinarian." },
      { q: "What size slow feeder for a Mastiff?", a: "Match the bowl to muzzle size and capacity: a Mastiff needs a bowl wide enough for its muzzle and big enough for a meal, yet shallow enough that the food stays reachable. A bowl so deep the dog cannot reach the food stops eating rather than slowing it." },
      { q: "Should a Great Dane or other deep-chested dog use a raised bowl?", a: "Not by default. Raised bowls have been linked to higher GDV risk in large and giant breeds; feed at floor level and discuss with your veterinarian." },
      { q: "Which dogs is this slow feeder for?", a: "Fast eaters with a normal muzzle, and flat-faced dogs such as Pugs, French Bulldogs, Boston Terriers and English Bulldogs that cannot reach into a deep maze." },
      { q: "Why do flat-faced dogs fail with deep maze bowls?", a: "Their muzzle cannot navigate deep, narrow channels; food stays in the grooves and the dog gives up. Wide shallow channels with rounded, spaced ridges make the food reachable so eating slows without frustration." },
      { q: "What is Lake?", a: "The Magnetic Lake Bowl — a magnetic modular slow-feeder plate in the RowRowland Landform Series, made for cats and dogs." },
      { q: "Does it work for dogs too?", a: "Yes — the store listing describes it as a cat-and-dog magnetic modular slow-feeder plate." },
      { q: "How does the Magnet Square base work?", a: "Every Landform bowl snaps onto one Magnet Square base. Swap the bowl for another landform and keep the same base; the magnet holds it in place while your pet eats." },
      { q: "Can the plate tip or slide while my pet eats?", a: "The magnet holds the plate on the square ABS base, which keeps it steady during normal eating. It is not a lock — a determined pet can still lift the plate off." },
      { q: "Can I join more than one base?", a: "Yes. The square bases are designed to sit next to each other and join as needed, so you can extend the feeding area." },
      { q: "How long does shipping take?", a: "Delivery typically takes 2–4 weeks. Tracking provided once shipped." },
    ],
    images: [
      photo("lake-1", "Magnetic Lake Bowl in purple, ridged slow-feeder surface on its Magnet Square base"),
      photo("lake-2", "Magnetic Lake Bowl in purple holding food"),
      photo("lake-3", "Magnetic Lake Bowl in black and purple, side by side"),
      photo("lake-5", "Magnetic Lake Bowl in black from above"),
      photo("lake-4", "Magnet Square base in purple from above, marked ABS"),
      art("N060-landscape.webp", "Rippled water — the landform behind Magnetic Lake Bowl"),
      art("N086-panel.webp", "Magnet Square base close-up in purple, marked ABS"),
      art("N005-lake.webp", "The Lake plate being rinsed under a tap"),
      art("N070-lake.webp", "A cat eating from a Lake slow-feeder plate on the floor"),
      art("N090-lake.webp", "Lake plates in black and purple, side by side"),
      art("N024-combo-set.webp", "Landform refill matrix — each landform with its PP, silicone or stainless-steel refill"),
      art("N013-info.webp", "Row Row Land care and precautions card, covering base, PP, silicone and stainless steel"),
      art("N054-package.webp", "Lake module box, packaging detail"),
    ],
  },
  // ── Bowl + collar sets · the two pieces at their own prices ──────────────
  {
    slug: "magnetic-wind-erosion-bowl-collar-set",
    name: "Magnetic Wind Erosion Bowl & Crystal Collar Set",
    metaTitle: "Magnetic Wind Erosion Bowl & Collar Set | RowRowland",
    metaDescription: "Magnetic Wind Erosion Bowl and European Crystal Collar, $159.98 — the two pieces at their own prices, no bundle discount.",
    brand: "RowRowland",
    series: "Landform Series",
    price: 159.98,
    taobaoPrice: "—",
    role: "Set · bowl + collar",
    tagline: "The slow feeder a gulping dog needs and the collar it will be photographed in, sorted in one order.",
    bullets: [
      "Because the box pairs the slow-feeder bowl that stretches a meal out with the crystal collar that stays on, the everyday and the occasion pieces arrive together, which means one checkout covers both.",
      "Because the $159.98 price is the bowl at $79.99 plus the collar at $79.99 with no markdown, you are not paying for a fake bundle, which means the number is exactly the sum of the two.",
      "Because both pieces enter the bag as separate lines, either can be adjusted or removed, which means the basket stays transparent.",
    ],
    colorName: "Bowl + collar",
    colorHex: "#C9A2B8",
    collections: ["designer-dog-bowls", "crystal-dog-collars"],
    keyword: "magnetic dog bowl and crystal collar set",
    question: "bowl and collar set",
    specs: [
      { label: "Set includes", value: "1 × Magnetic Wind Erosion Bowl, 1 × European Crystal Collar" },
      { label: "Set price", value: "$159.98 — the two pieces at their own prices, no discount" },
    ],
    copy: "A feed-and-walk pair: the Magnetic Wind Erosion Bowl on its Magnet Square base, and the European Crystal Collar that matches it. The set is the two pieces at their own prices — $79.99 each — with nothing added on top.",
    faq: [
      { q: "What exactly is in the set?", a: "One Magnetic Wind Erosion Bowl and one European Crystal Collar. The set price is the two pieces at their own prices, $79.99 each — no bundle discount." },
      { q: "How does it get added to my bag?", a: "One click adds both pieces. Your bag shows them as two lines, so you can change or remove either one on its own." },
      { q: "How long does shipping take?", a: "Delivery typically takes 2–4 weeks. Tracking provided once shipped." },
    ],
    bundle: ["wind-erosion-slow-feeder-dog-bowl", "european-crystal-dog-collar"],
    images: [
      photo("wind-erosion-1", "Magnetic Wind Erosion Bowl in yellow on its Magnet Square base"),
      photo("crystal-collar-golden-retriever", "European Crystal Collar worn by a golden retriever"),
      photo("795360795627_3", "European Crystal Collar by MMCHOKK — view 1"),
      photo("795360795627_4", "European Crystal Collar by MMCHOKK — view 2"),
    ],
  },
  {
    slug: "magnetic-boulder-bowl-collar-set",
    name: "Magnetic Boulder Bowl & Crystal Collar Set",
    metaTitle: "Magnetic Boulder Bowl & Collar Set | RowRowland",
    metaDescription: "Magnetic Boulder Bowl and European Crystal Collar, $161.98 — the two pieces at their own prices, no bundle discount.",
    brand: "RowRowland",
    series: "Landform Series",
    price: 161.98,
    taobaoPrice: "—",
    role: "Set · bowl + collar",
    tagline: "The low bowl a whisker-sensitive cat will actually finish, paired with the collar it looks good in.",
    bullets: [
      "Because the box pairs the low, wide bowl that clears whiskers with the crystal collar, the comfort fix and the dress-up piece arrive together, which means one checkout covers both.",
      "Because the $161.98 price is the bowl at $81.99 plus the collar at $79.99 with no markdown, the total is the sum of the parts, which means no invented discount is built into the price.",
      "Because both pieces enter the bag as separate lines, either can be changed independently, which means the order stays editable.",
    ],
    colorName: "Bowl + collar",
    colorHex: "#C9A2B8",
    collections: ["designer-dog-bowls", "crystal-dog-collars"],
    keyword: "magnetic dog bowl and crystal collar set",
    question: "bowl and collar set",
    specs: [
      { label: "Set includes", value: "1 × Magnetic Boulder Bowl, 1 × European Crystal Collar" },
      { label: "Set price", value: "$161.98 — the two pieces at their own prices, no discount" },
    ],
    copy: "The low, wide Boulder bowl and the European Crystal Collar, paired. The set is the two pieces at their own prices — $81.99 and $79.99 — with nothing added on top.",
    faq: [
      { q: "What exactly is in the set?", a: "One Magnetic Boulder Bowl and one European Crystal Collar. The set price is the two pieces at their own prices, $81.99 and $79.99 — no bundle discount." },
      { q: "How does it get added to my bag?", a: "One click adds both pieces. Your bag shows them as two lines, so you can change or remove either one on its own." },
      { q: "How long does shipping take?", a: "Delivery typically takes 2–4 weeks. Tracking provided once shipped." },
    ],
    bundle: ["giant-rock-cat-bowl", "european-crystal-dog-collar"],
    images: [
      photo("giant-rock-1", "Magnetic Boulder Bowl in grey on its Magnet Square base"),
      photo("crystal-collar-golden-retriever", "European Crystal Collar worn by a golden retriever"),
      photo("795360795627_3", "European Crystal Collar by MMCHOKK — view 1"),
      photo("795360795627_4", "European Crystal Collar by MMCHOKK — view 2"),
    ],
  },
  {
    slug: "magnetic-volcano-bowl-collar-set",
    name: "Magnetic Volcano Bowl & Crystal Collar Set",
    metaTitle: "Magnetic Volcano Bowl & Collar Set | RowRowland",
    metaDescription: "Magnetic Volcano Bowl and European Crystal Collar, $163.98 — the two pieces at their own prices, no bundle discount.",
    brand: "RowRowland",
    series: "Landform Series",
    price: 163.98,
    taobaoPrice: "—",
    role: "Set · bowl + collar",
    tagline: "A full-meal bowl for a hearty eater, with the crystal collar it will wear between meals.",
    bullets: [
      "Because the box pairs the 600 ml bowl that cuts down refills with the crystal collar, the practical piece and the finishing piece arrive together, which means one checkout covers both.",
      "Because the $163.98 price is the bowl at $83.99 plus the collar at $79.99 with no markdown, the total is exactly the two prices, which means nothing is hidden in a bundle figure.",
      "Because both pieces enter the bag as separate lines, each stays adjustable, which means the basket stays clear.",
    ],
    colorName: "Bowl + collar",
    colorHex: "#C9A2B8",
    collections: ["designer-dog-bowls", "crystal-dog-collars"],
    keyword: "magnetic dog bowl and crystal collar set",
    question: "bowl and collar set",
    specs: [
      { label: "Set includes", value: "1 × Magnetic Volcano Bowl, 1 × European Crystal Collar" },
      { label: "Set price", value: "$163.98 — the two pieces at their own prices, no discount" },
    ],
    copy: "The deep Volcano bowl on its Magnet Square base and the European Crystal Collar, paired. The bowl holds steady on hard, flat floors during normal eating, though it is not a lock. The set is the two pieces at their own prices — $83.99 and $79.99 — with nothing added on top.",
    faq: [
      { q: "What exactly is in the set?", a: "One Magnetic Volcano Bowl and one European Crystal Collar. The set price is the two pieces at their own prices, $83.99 and $79.99 — no bundle discount." },
      { q: "How does it get added to my bag?", a: "One click adds both pieces. Your bag shows them as two lines, so you can change or remove either one on its own." },
      { q: "How long does shipping take?", a: "Delivery typically takes 2–4 weeks. Tracking provided once shipped." },
    ],
    bundle: ["volcano-dog-bowl", "european-crystal-dog-collar"],
    images: [
      photo("volcano-1", "Magnetic Volcano Bowl in green on its Magnet Square base"),
      photo("crystal-collar-golden-retriever", "European Crystal Collar worn by a golden retriever"),
      photo("795360795627_3", "European Crystal Collar by MMCHOKK — view 1"),
      photo("795360795627_4", "European Crystal Collar by MMCHOKK — view 2"),
    ],
  },
  {
    slug: "magnetic-lake-bowl-collar-set",
    name: "Magnetic Lake Bowl & Crystal Collar Set",
    metaTitle: "Magnetic Lake Bowl & Collar Set | RowRowland",
    metaDescription: "Magnetic Lake Bowl and European Crystal Collar, $165.98 — the two pieces at their own prices, no bundle discount.",
    brand: "RowRowland",
    series: "Landform Series",
    price: 165.98,
    taobaoPrice: "—",
    role: "Set · bowl + collar",
    tagline: "The one bowl that serves a fast dog and a whisker-sensitive cat, with a collar to match.",
    bullets: [
      "Because the box pairs the ripple plate that slows a fast eater and clears whiskers with the crystal collar, a mixed-pet household is covered in one order, which means the trickiest feeding problem is sorted with the dress-up piece in the same basket.",
      "Because the $165.98 price is the plate at $85.99 plus the collar at $79.99 with no markdown, the total is the exact sum, which means the price is the parts, not a bundle story.",
      "Because both pieces enter the bag as separate lines, either can be removed, which means the order stays flexible.",
    ],
    colorName: "Bowl + collar",
    colorHex: "#C9A2B8",
    collections: ["designer-dog-bowls", "crystal-dog-collars"],
    keyword: "magnetic dog bowl and crystal collar set",
    question: "bowl and collar set",
    specs: [
      { label: "Set includes", value: "1 × Magnetic Lake Bowl, 1 × European Crystal Collar" },
      { label: "Set price", value: "$165.98 — the two pieces at their own prices, no discount" },
    ],
    copy: "The ripple slow-feeder Lake bowl and the European Crystal Collar, paired. The set is the two pieces at their own prices — $85.99 and $79.99 — with nothing added on top.",
    faq: [
      { q: "What exactly is in the set?", a: "One Magnetic Lake Bowl and one European Crystal Collar. The set price is the two pieces at their own prices, $85.99 and $79.99 — no bundle discount." },
      { q: "How does it get added to my bag?", a: "One click adds both pieces. Your bag shows them as two lines, so you can change or remove either one on its own." },
      { q: "How long does shipping take?", a: "Delivery typically takes 2–4 weeks. Tracking provided once shipped." },
    ],
    bundle: ["lake-slow-feeder-cat-bowl", "european-crystal-dog-collar"],
    images: [
      photo("lake-1", "Magnetic Lake Bowl in purple on its Magnet Square base"),
      photo("crystal-collar-golden-retriever", "European Crystal Collar worn by a golden retriever"),
      photo("795360795627_3", "European Crystal Collar by MMCHOKK — view 1"),
      photo("795360795627_4", "European Crystal Collar by MMCHOKK — view 2"),
    ],
  },
  {
    slug: "rrl-wool-felt-sponge",
    name: "RRL Sponge",
    metaTitle: "RRL Signature Sponge — Standalone | RowRowland",
    metaDescription: "RRL Signature Sponge, $14.99. A standalone cleaning piece. Orders of tees and sponges only ship for $5.99; free shipping starts at $89 with 2+ items.",
    brand: "RowRowland",
    series: "Care",
    price: 14.99,
    taobaoPrice: "¥23.4",
    role: "Add-on · not advertised solo",
    tagline: "The slow-feeder grooves stop trapping food, a soft wood-pulp sponge gets into them without scratching the bowl.",
    bullets: [
      "Because it is made of wood-pulp fibre, the sponge is soft on a Landform bowl and a counter, which means daily cleaning does not scour the surface you paid for.",
      "Because it weighs 34 g and lives beside the bowl, it is within reach at the sink, which means no digging through a cupboard for a scrubber after every meal.",
      "Because it is sold on its own at $14.99, a worn sponge is replaced without replacing the bowl, which means you replace a $14.99 sponge, not the bowl.",
      "Because sponge prices do not count toward the $89 free-shipping threshold, adding one alone will not unlock free shipping, which means the threshold is calculated on non-sponge items; the sponge still counts toward the two-item count.",
    ],
    colorName: "Blue, Yellow, Brown",
    colorHex: "#C7B299",
    collections: ["designer-dog-bowls"],
    keyword: "pet bowl cleaning sponge",
    question: "how to clean a ceramic dog bowl",
    specs: [
      { label: "Material", value: "Wood-pulp fibre" },
      { label: "Standard", value: "Q/3209 23YKS002-2023 (hang tag)" },
      { label: "Dimensions", value: "3.3 × 2.8 × 1.2 inch (single sponge)" },
      { label: "Weight", value: "34 g" },
      { label: "Barcode", value: "6824010188019" },
      { label: "Use", value: "Bowl and counter cleaning" },
    ],

    copy: "The RRL Signature Sponge is a standalone accessory, sold on its own. It is a small, letter-form piece from RowRowland's studio line — not part of the bowl set.",
    faq: [
      { q: "Is it safe on the bowl?", a: "Yes — the wood-pulp fibre is soft enough for everyday cleaning of the bowl and counter." },
      { q: "How does the Magnet Square base work?", a: "Every Landform bowl snaps onto one Magnet Square base. Swap the bowl for another landform and keep the same base; the magnet holds it in place while your pet eats." },
      { q: "How long does shipping take?", a: "Delivery typically takes 2–4 weeks. Tracking provided once shipped." },
      { q: "What is the returns policy?", a: "30 days from delivery, on unused items in their original packaging. Refunds go back to the original payment method. If something arrives damaged or incorrect, contact us and we'll sort it out." }
    ],
    buyerPhotos: [
      buyer("R10", "A buyer holding a blue RRL sponge", "A buyer holding the blue sponge."),
      buyer("R11", "A buyer holding an orange RRL sponge", "A buyer holding the orange sponge."),
    ],
    images: [
      photo("felt-sponge-4", "RRL wood-pulp sponge in purple, letter form, studio shot"),
      photo("felt-sponge-5", "RRL wood-pulp sponge in yellow, letter form, studio shot"),
      photo("felt-sponge-6", "RRL wood-pulp sponge in blue, letter form, studio shot"),
      photo("felt-sponge-1", "RRL letter-shaped wood-pulp sponges in blue, yellow and brown"),
      photo("felt-sponge-2", "RRL sponges stacked, showing the letter forms and colours"),
      art("N001-sponge.webp", "The RRL letter-form sponges in blue, yellow and purple, with their module box"),
      art("N109-sponge-hero.webp", "A purple RRL letter-form sponge, studio shot"),
    ],
  },

  // ── MMCHOKK · Pet Fashion ────────────────────────────────────────────────
  {
    slug: "european-crystal-dog-collar",
    answerFirst: "A vegan leather dog collar fails first at two points: PU surface cracking at the bend point, and glued crystals or charms detaching. Inset or prong-set hardware addresses the second. PU cracking at repeated bend points is a material property, not a design defect.",
    name: "European Crystal Collar",
    metaTitle: "Vegan Leather Dog Collar — Where It Holds Up and Where It Fails",
    metaDescription: "PU + pineapple fiber, crystal set in brass hardware instead of glue. Explains PU bend-point cracking and why inset hardware matters. Not for dogs that chew collars.",
    h1: "Vegan Leather Dog Collar — Where It Holds Up and Where It Fails",
    brand: "MMCHOKK",
    series: "Crystal Collection",
    price: 79.99,
    taobaoPrice: "¥288",
    sourceUrl: "https://item.taobao.com/item.htm?id=1076034111055",
    role: "Profit · collar #1",
    tagline: "Crystal set into brass hardware or inset openings, not glued on, so the fixing is mechanical; check the settings through daily wear and keep it away from chewers.",
    bullets: [
      "Because the crystals are set into brass hardware or inset openings rather than glued, the fixing is mechanical, which means the stones depend on the hardware; settings still need a periodic check and the collar is not for chewers.",
      "Because six colourways are shown, pink, lilac, blue, yellow, teal and white, the collar can be picked against the pet's coat, which means the colour is chosen to suit the animal.",
      "Because the SS26 lookbook photographs a dachshund and an Abyssinian cat, the reference is a real animal, which means you see the scale and finish on a pet, not a render.",
      "Because the piece is made for dressing up, not as a working collar, the use is clear from the start, which means you know what it is for before you buy it.",
    ],
    colorName: "Six colourways",
    colorHex: "#C9A2B8",
    collections: ["crystal-dog-collars"],
    crystal: true,
    keyword: "crystal dog collar",
    question: "rhinestone dog collar",
    specs: [
      { label: "Collection", value: "MMCHOKK · Crystal Collection · SS26" },
      { label: "Colours", value: "Six shown: pink, lilac, blue, yellow, teal, white" },
      { label: "For", value: "Shown on a dachshund and an Abyssinian cat" },
    ],

    copy: "Most \"crystal\" collars are plastic stones set in glue — they dull, they drop, they photograph like costume jewellery. The European Crystal Collar is MMCHOKK's crystal-set collar, shot on a dachshund for the SS26 lookbook.",

    factBlock: [
      { title: "Vegan leather: where it holds up and where it fails", rows: [
        { k: "Outer", v: "PETA-certified vegan leather (as the brand states; certificate number not published): PU base with pineapple fiber." },
        { k: "Crystal setting", v: "Set into brass hardware or inset openings, not glued." },
        { k: "Durability boundary", v: "Resists tearing in normal wear; not for dogs that chew. PU surface can develop cracking at a point that bends repeatedly: a material property, not the same as a crystal detaching." },
        { k: "Care", v: "Wipe with a damp cloth; do not soak." },
        { k: "Check before buying", v: "Ask whether the crystal is glued or inset, what the hardware is made of, and whether it is rated for chewers." },
        { k: "Tested with", v: "PU surface may crack at repeated bend points — that is a material property. Crystal hardware is inset, not glued. Not for dogs that chew collars." },
      ] },
    ],
    guide: [
        { h: "What PETA certification means for a pet collar", p: "PETA certification, shown as the PETA-Approved Vegan mark, is a claim the brand makes: no animal-derived ingredients and no animal testing. We have not seen a certificate number, so this page treats it as the brand's own statement, not as verified third-party certification. It is a statement about ingredients and testing, not a durability rating: it does not say how long the band will last, how a crystal is fixed, or whether a collar is chew-proof. For a dog and owner, that distinction matters in both directions. The mark answers a question buyers ask first, whether the collar involves leather, fur, silk or animal testing, and it gives a checkable answer. It says nothing about how the surface behaves at a bend point, how the hardware is finished, or whether a strong dog can pull a stone loose. Read it as one fact on the label, then check construction separately: the band material, the setting for each crystal, and whether the hardware is inset rather than glued. The European Crystal Collar is described by the brand as using PETA-certified vegan leather for its band, a PU base blended with pineapple fiber, and sets the stones into brass hardware or inset openings. The collar is made for everyday wear and is not for dogs that chew collars; check the band and hardware regularly. It is a materials claim, not a safety or durability certification for the whole product." },
        { h: "PU synthetic leather vs genuine leather for dogs", p: "PU, or polyurethane, is a synthetic polymer applied as a surface layer on a fabric backing; genuine leather is animal hide that has been tanned. Both appear on dog collars, and they wear in different ways. PU is uniform and wipes clean, while its main wear point is a crease: where the band bends repeatedly around the buckle or D-ring, the surface can develop fine cracks. That is a property of the material under repeated flexing, not dirt or misuse. Genuine leather can stretch, darken or dry out, and how it ages depends on the tannage and finish. For a dog and owner, neither material is chew-proof, and neither is a promise against a determined chewer. The useful check before buying is where the band flexes and how the collar is built, not a claim that one material lasts forever. Ask whether the edges are finished, how the hardware is fixed, and whether the listing says not for chewers. The European Crystal Collar uses a PU band blended with pineapple fiber; wipe it with a damp cloth, do not soak it, inspect the band around the buckle regularly, and replace it if the surface cracks. No dog collar, in either material, is a chew toy." },
        { h: "Czech Preciosa crystal: why it is used and how it is secured", p: "Czech Preciosa crystal is cut glass produced in the Czech Republic, faceted so the surface returns light in sharp flashes. It is decorative glass rather than a gemstone, chosen for consistent cut and brightness on small pieces. On a dog collar the stones do not carry load; their job is to stay in place while the band takes the pull of a walk. For a dog and owner, the fixing matters more than the stone count. A crystal glued to the surface relies on adhesive that can fail after wet walks or flexing, while a stone seated in a brass setting or an inset opening is held mechanically by the hardware. Even a seated stone needs a periodic check: look at the settings when you wipe the collar, keep the piece away from dogs that chew or paw at it, and treat a missing crystal as a setting issue rather than proof that the band has failed. The European Crystal Collar sets its crystals into brass hardware or inset openings instead of glue, and the band is PU blended with pineapple fiber. It is made as a wearing and photographing piece, not a working collar for a dog that pulls or chews." },
        { h: "Pineapple fiber: what it is and why it is used in pet accessories", p: "Pineapple fiber, also called piña, is a plant fiber taken from pineapple leaves and used in textiles and trims. In this collar it is blended with PU on the band rather than used alone, so the surface keeps the wipe-clean behavior of PU while a plant fiber forms part of the material. For a dog and owner, the fiber is not a performance shortcut: it does not make the band chew-proof, safe for long soaking, or immune to the creasing that PU shows at a bend point. It also does not mean the whole collar should be composted; follow the care instruction, wipe with a damp cloth and do not soak. What the fiber does is give the vegan leather a plant-based component that sits alongside the PETA-Approved Vegan claim rather than replacing it. Ask what role the fiber plays, and check the finish and hardware; a plant-fiber blend does not change the rule that the buckle and D-ring are the parts to inspect for wear. The European Crystal Collar uses a PU band blended with pineapple fiber, with crystals set into brass hardware or inset openings instead of glue. It is not for dogs that chew collars; check the band and settings regularly and keep it away from rough play." },
    ],
    faq: [
      { q: "Is vegan leather safe for dogs?", a: "The brand describes the band as made without animal materials, under a PETA-certified vegan claim. It is not for dogs that chew collars; check the band and hardware regularly." },
      { q: "What is vegan leather made of here?", a: "The brand describes it as PETA-certified vegan leather: a PU base combined with pineapple fiber. We have not seen a PETA certificate number, so treat that as the brand's own claim." },
      { q: "How are the crystals fixed?", a: "Set into brass hardware or inset openings rather than glued." },
      { q: "Where can it fail?", a: "PU can develop surface cracking at a spot that bends repeatedly — that is a material property. A crystal that detaches is a design failure. It is not for dogs that chew collars." },
      { q: "What are the stones?", a: "Czech Preciosa crystal, cut glass faceted for light return; set into brass hardware or inset openings rather than glued." },
      { q: "Is it the same material as the harness?", a: "Both sit in the European Crystal series. On the collar, the band is described by the brand as PETA-certified vegan leather (PU blended with pineapple fiber) and the crystals are set into brass hardware or inset openings; check the harness listing separately for its own materials." },
      { q: "Could the stones come loose?", a: "The crystals are set into brass hardware or inset openings rather than glued. Settings can still loosen under rough play; check them regularly, keep the collar away from dogs that chew, and treat a missing stone as a setting issue." },
      { q: "What is the European Crystal Collar?", a: "A crystal-set collar from MMCHOKK's Crystal Collection, shown in the brand's Spring Summer 2026 lookbook." },
      { q: "Is it for dogs or cats?", a: "It is photographed on both a dachshund and an Abyssinian cat." },
      { q: "How do I choose a size?", a: "Measure the neck where the collar sits and compare with the brand's own collar listing for that size." },
      { q: "What colours are available?", a: "Six colourways appear in the lookbook: pink, lilac, blue, yellow, teal and white." },
    ],
    images: [
      photo("795360795627_3", "Crystal collar by MMCHOKK — view 1"),
      photo("795360795627_4", "Crystal collar by MMCHOKK — view 2"),
      photo("795360795627_5", "Crystal collar by MMCHOKK — view 3"),
      photo("795360795627_6", "Crystal collar by MMCHOKK — view 4"),
    ],
  },
  {
    slug: "european-crystal-dog-harness",
    name: "European Crystal Harness",
    metaTitle: "Crystal Dog Harness — European Crystal | MMCHOKK",
    metaDescription: "Crystal dog harness to match the collar — crystal set into the straps, described by the brand as PETA-certified vegan. Designed by Patrick Kong. For cats and small–medium dogs.",
    h1: "Crystal Dog Harness",
    brand: "MMCHOKK",
    series: "Crystal Collection",
    price: 119.99,
    taobaoPrice: "¥360",
    sourceUrl: "https://item.taobao.com/item.htm?id=1076046091723",
    role: "Profit",
    tagline: "The collar is only half the look, this harness carries the same crystal, so the two read as a set rather than two separate purchases.",
    bullets: [
      "Because European crystal is set into the straps, the harness matches the European Crystal Collar, which means the two pieces were made to be worn together.",
      "Because it is designed for cats and small-to-medium dogs, the intended wearer is stated up front, which means the sizing decision starts from the right animal.",
      "Because the harness and collar share the same crystal and hardware, the pair looks deliberate, which means you are not assembling a matching look out of two unrelated ranges.",
    ],
    colorName: "Crystal",
    colorHex: "#B9975B",
    sizeGuide: false,
    collections: ["crystal-dog-collars"],
    crystal: true,
    keyword: "luxury dog harness",
    question: "crystal pet harness",
    specs: [
      { label: "Detail", value: "European crystal" },
      { label: "Pairs with", value: "European Crystal Collar" },
    ],

    copy: "Most harnesses are built for large dogs and simply scaled down. The MMCHOKK European Crystal Harness is cut for cats and small-to-medium dogs, with Czech crystal set into the straps — the brand’s own description — ",
    faq: [
      { q: "Is this for dogs or cats?", a: "The brand's own photos show it on a cat and on small dogs, and its size table carries fit notes for kittens, adult cats, toy breeds and small-to-medium dogs. So this page describes what the photos and the table show, and claims nothing more." },
      { q: "What is it made of?", a: "The brand says Czech crystal on the trim, an animal-free eco-friendly synthetic leather strap, and metal fittings it describes as oxidation-resistant, slow to rust and durable. We repeat that as the brand’s claim, not as our own test result." },
      { q: "How do I choose a size?", a: "The brand publishes size options on its listing, but the per-size measurements aren’t in front of us, so this page doesn’t print numbers it can’t stand behind. Measure the neck and chest girth, compare with the brand’s chart, and size up when between two sizes." },
      { q: "What colours are available?", a: "Four colourways appear in the brand's imagery: pink, blue, mint and white. Those are plain colour descriptions, not the brand's names." },
      { q: "How do I clean it?", a: "Wipe the strap with a damp cloth. Keep the crystal and the metal fittings away from water and perfume." },
      { q: "How long does shipping take?", a: "Delivery typically takes 2–4 weeks. Tracking provided once shipped." },
      { q: "What's the returns policy?", a: "30 days from delivery, on unused items in their original packaging. Refunds go back to the original payment method." },
    ],
    images: [
      photo("crystal-harness-blue", "Blue European Crystal Harness, flat lay"),
      photo("crystal-harness-mint", "Mint European Crystal Harness, flat lay"),
      photo("crystal-harness-white", "White European Crystal Harness, flat lay"),
      photo("crystal-harness-maltese-blue", "Small white dog wearing the blue crystal harness"),
      photo("crystal-harness-schnauzer-blue", "Schnauzer wearing the blue crystal harness on a walk"),
      photo("crystal-harness-cat-blue", "Cat wearing the blue crystal harness"),
    ],
  },
  {
    slug: "striped-dog-sweater",
    name: "Striped Sweater",
    metaTitle: "Designer Dog Sweater — Striped Knit | MMCHOKK",
    metaDescription: "Striped designer dog sweater in a designer's knit. Warm, soft, made to be noticed. Designed by MMCHOKK.",
    brand: "MMCHOKK",
    series: "Knitwear",
    price: 59.99,
    taobaoPrice: "¥147",
    sourceUrl: "https://item.taobao.com/item.htm?id=1083782938538",
    role: "Hero",
    tagline: "A knit the dog keeps on, soft and warm without bulk, cut so it goes over the head without a fight.",
    bullets: [
      "Because the knit is soft and warm without bulk, the dog is warm without being swaddled, which means it can still move normally.",
      "Because the cut is made for easy on-off, dressing does not turn into a struggle, which means the sweater goes on and comes off without wrestling legs into tight sleeves.",
      "Because it is photographed on a schnauzer, the fit reference is a real dog, which means you can judge the shape in use, not just on a flat image.",
      "Because blue/white and green/yellow are shown and sizes run XS-XL, there is a published palette and range, which means the choice is made from options that exist.",
    ],
    colorName: "Blue/white stripes, Green/yellow stripes",
    colorHex: "#3B5E8C",
    collections: ["designer-dog-clothes"],
    sizeGuide: true,
    keyword: "designer dog sweater",
    question: "how to pick the right size",
    specs: [
      { label: "Sizes", value: "XS, S, M, L, XL" },
      { label: "Colours", value: "Two shown: blue/white, green/yellow" },
      { label: "For", value: "Dogs" },
    ],

    sizes: [
      { size: "XS", neck: "10.2″", chest: "15.0″", back: "9.6″" },
      { size: "S", neck: "11.0″", chest: "17.3″", back: "11.0″" },
      { size: "M", neck: "11.8″", chest: "18.9″", back: "12.2″" },
      { size: "L", neck: "13.0″", chest: "21.3″", back: "14.0″" },
      { size: "XL", neck: "14.2″", chest: "23.6″", back: "15.7″" },
    ],

    copy: "Most dog knits are cut for a photo, not for a walk — they ride up, bunch at the shoulders, or itch enough that the dog spends the whole time trying to wriggle out. The MMCHOKK striped sweater is photographed on schnauzers and a poodle, in several stripe colourways, and it sits like clothing rather than a costume.",
    faq: [
      { q: "Is this for dogs or cats?", a: "Dogs. Both photos show a schnauzer. MMCHOKK also makes a sleeveless cat vest, but that is a separate piece and is not this listing." },
      { q: "How do I choose a size?", a: "Offered in XS–XL, five sizes, with the brand's own measurements above — converted to inches. Measure chest girth, neck girth and back length, then compare; between two sizes, size up. The table runs from a 15.0″ chest at XS to a 23.6″ chest at XL." },
      { q: "What colours are available?", a: "Several stripe colourways appear across the brand’s photos: blue-and-yellow, green-and-pink, wine-red-and-blue, red-white-and-blue and green. Those are plain colour descriptions, not the brand’s names." },
      { q: "How do I wash it?", a: "Treat it as a delicate knit: cool wash, lay flat to dry." },
      { q: "How long does shipping take?", a: "Delivery typically takes 2–4 weeks. Tracking provided once shipped." },
      { q: "What's the returns policy?", a: "30 days from delivery, on unused items in their original packaging. Refunds go back to the original payment method." },
    ],
    images: [
      photo("1053272719003", "Schnauzer wearing the blue-and-white striped MMCHOKK dog sweater on yellow steps"),
      photo("1083782938538", "Schnauzer wearing the green-and-yellow striped MMCHOKK dog sweater on a sofa"),
      photo("1083782938538_3", "Striped dog sweater by MMCHOKK — view 3"),
      photo("1083782938538_4", "Striped dog sweater by MMCHOKK — view 4"),
      photo("1083782938538_5", "Striped dog sweater by MMCHOKK — view 5"),
      photo("1083782938538_6", "Striped dog sweater by MMCHOKK — view 6"),
      photo("1083782938538_7", "Striped dog sweater by MMCHOKK — view 7"),
    ],
  },
  {
    slug: "dog-hoodie",
    name: "Dog Hoodie",
    metaTitle: "Designer Dog Hoodie | MMCHOKK",
    metaDescription: "A designer dog hoodie with a designer's eye. Warm without the bulk. Designed by MMCHOKK.",
    brand: "MMCHOKK",
    series: "Knitwear",
    price: 59.99,
    taobaoPrice: "¥147",
    sourceUrl: "https://item.taobao.com/item.htm?id=1083781222289",
    role: "Hero",
    tagline: "A hoodie that reads as a designed piece, butter-yellow body, teal ribbed trim, printed back, and still goes on easily.",
    bullets: [
      "Because the body is butter yellow with teal ribbed trim and a printed back panel, the colour blocking is deliberate, which means the piece looks styled rather than like a scaled-down human garment.",
      "Because the knitwear is cut for easy on-off, it goes over the head without threading legs through tight sleeves, which means dressing is quick and the dog tolerates it.",
      "Because it is photographed at home on a poodle, the reference is a real dog in ordinary use, which means you see the fit in a setting you recognise.",
    ],
    colorName: "Butter yellow",
    colorHex: "#F2D98B",
    sizeGuide: false,
    collections: ["designer-dog-clothes"],
    keyword: "dog hoodie",
    question: "dog clothes for cold weather",
    specs: [
      { label: "Colours", value: "Butter yellow body, teal ribbed trim" },
    ],
    copy: "Most dog hoodies are a human jumper scaled down: the hood flops forward, the hem climbs the ribs on the first walk, and putting it on becomes a wrestling match twice a day. The MMCHOKK hoodie is photographed at home on a poodle — butter-yellow body, teal ribbed trim, printed back panel. ",
    faq: [
      { q: "Is this for dogs or cats?", a: "Dogs. The verified photo shows a poodle. MMCHOKK also makes a sleeveless cat vest, but that is a separate piece and is not this listing." },
      { q: "How do I choose a size?", a: "Measure chest girth, neck girth and back length — the Measure Guide on the size guide page shows where to put the tape." },
      { q: "What colour is it?", a: "One colourway is shown: a butter-yellow body with teal ribbed trim and a printed back panel." },
      { q: "Does the hood stay up?", a: "In the photo it stands behind the ears. We have no test data on wind or movement, so we make no claim about it staying up — treat the hood as a shape first." },
      
      { q: "How long does shipping take?", a: "Delivery typically takes 2–4 weeks. Tracking provided once shipped." },
    ],
    images: [
      photo("1083781222289", "Poodle wearing the MMCHOKK butter-yellow dog hoodie with teal trim, sitting on a stool at home"),
      photo("1083781222289_3", "Dog hoodie by MMCHOKK — view 3"),
      photo("1083781222289_4", "Dog hoodie by MMCHOKK — view 4"),
      photo("1083781222289_5", "Dog hoodie by MMCHOKK — view 5"),
      photo("1083781222289_6", "Dog hoodie by MMCHOKK — view 6"),
      photo("1083781222289_7", "Dog hoodie by MMCHOKK — view 7"),
    ],
  },
  {
    slug: "cinque-terre-dog-harness",
    name: "Cinque Terre Harness",
    metaTitle: "Cinque Terre Dog Harness — Striped, No-Pull | MMCHOKK",
    metaDescription: "Striped no-pull dog harness in Cinque Terre colours. 47.2″ leash sold separately. Designed by MMCHOKK, described by the brand as PETA-certified.",
    brand: "MMCHOKK",
    series: "Cinque Terre",
    price: 64.99,
    taobaoPrice: "¥167",
    sourceUrl: "https://item.taobao.com/item.htm?id=1055016425740",
    role: "Hero · contrast set",
    tagline: "The neck guard is where the strap rubs, and the lead clips to a metal D-ring you can actually see.",
    bullets: [
      "Because the attachment is a metal D-ring, the clip point is a visible, stated component, which means you know what the lead is clipping onto.",
      "Because the neck guard is high-density neoprene, the material against the neck is stated, which means the construction is known rather than guessed from a photograph.",
      "Because a crystal charm is included, the decorative piece arrives with the harness, which means there is no separate charm to buy.",
      "Because sea blue, mint and lemon are the colours, you pick for everyday walks, which means the harness is chosen for regular use, not just for a photograph.",
    ],
    colorName: "Sea Blue",
    colorHex: "#2E6BE6",
    collections: ["designer-dog-clothes", "crystal-dog-collars"],
    sizeGuide: false,
    keyword: "designer dog harness",
    question: "designer dog harness",
    specs: [
      { label: "Colors", value: "Sea blue / Mint / Lemon" },
      { label: "Hardware", value: "Metal D-ring" },
      { label: "Comfort", value: "High-density neoprene neck guard" },
      { label: "Includes", value: "Crystal charm" },
    ],

    copy: "Most step-in harnesses loosen at the chest the moment a dog pulls, then twist sideways until the lead is hanging off one shoulder. The MMCHOKK Cinque Terre harness is an H-cut harness photographed on a shiba inu in blue-and-white stripe — padded at the neck, with a metal D-ring up top and a small charm on the chest.",
    faq: [
      { q: "Is this a harness or a collar?", a: "A harness. It runs across the chest and behind the shoulders, so the pull is spread over the body rather than the neck." },
      { q: "Does it come with the leash?", a: "No. The brand sells the harness and the matching leash as two separate pieces on the same listing page. This page is the harness only, at $64.99. The matching leash is ¥190 on the brand’s Taobao store and 47.2″ long — we don’t publish a bundled USD price." },
      { q: "What is the small charm on the chest?", a: "A small charm at the chest, shown in the brand’s own photos. This page doesn’t call it crystal, glass or stone — the brand doesn’t state the material." },
      { q: "How do I choose a size?", a: "The brand publishes a chest range for each size on its own listing. We couldn’t confirm those numbers, so this page doesn’t repeat them — measure the chest behind the front legs and compare it with the brand’s chart. Between two sizes, size up." },
      { q: "What is it made of?", a: "The listing describes padded webbing and a metal D-ring; the exact fibre and hardware spec are not stated, so we don’t guess." },
      { q: "How do I clean it?", a: "Hand-wash cool and air-dry away from direct heat." },
      { q: "How long does shipping take?", a: "Delivery typically takes 2–4 weeks. Tracking provided once shipped." },
    ],
    images: [
      photo("cinque-terre-harness-3", "A shiba inu lying on a purple cushion wearing the Cinque Terre harness in blue-and-white stripe"),
      photo("cinque-terre-harness-4", "Blue harness worn by a shiba inu on a green sofa"),
      photo("cinque-terre-harness-5", "Green / White harness shown next to the matching leash"),
      photo("1055016425740_3", "Cinque Terre harness by MMCHOKK — view 3"),
      photo("1055016425740_4", "Cinque Terre harness by MMCHOKK — view 4"),
      photo("1055016425740_5", "Cinque Terre harness by MMCHOKK — view 5"),
      photo("1055016425740_6", "Cinque Terre harness by MMCHOKK — view 6"),
    ],
  },
  {
    slug: "cat-vest",
    name: "Cat Vest",
    h1: "Sleeveless Cat Vest",
    metaTitle: "Sleeveless Cat Vest | MMCHOKK",
    metaDescription: "A sleeveless vest for cats, designed by MMCHOKK. Light, easy to wear, made for cats and small dogs.",
    brand: "MMCHOKK",
    series: "Knitwear",
    price: 59.99,
    taobaoPrice: "¥169",
    role: "Hero · cat wear #1",
    tagline: "A vest that goes on a cat without a leg-through struggle, sleeveless, soft knit, cut for a cat's shape.",
    bullets: [
      "Because the cut is sleeveless, it goes on without working legs through sleeves, which means dressing a cat stops being a wrestling match.",
      "Because the fabric is a soft knit, the feel is known before ordering, which means there is no surprise stiff layer against the coat.",
      "Because it is made for cats, the intended wearer is stated, which means the fit decision starts from the right animal.",
      "Because the cut is made for easy on-off, the vest comes off as quickly as it went on, which means a cat that objects can be undressed without a fight.",
    ],
    colorName: "Purple with green trim",
    colorHex: "#7B5EA7",
    collections: ["designer-dog-clothes"],
    sizeGuide: false,
    keyword: "designer cat clothes",
    question: "cat sweater sizing",
    specs: [
      { label: "Fabric", value: "Soft knit" },
      { label: "Cut", value: "Sleeveless, easy on" },
      { label: "For", value: "Cats" },
    ],

    copy: "Most dog layers are a wrestle to pull over the head, or they bunch at the shoulders the moment the dog moves. The MMCHOKK sleeveless vest is photographed on small dogs in two colourways — purple with green trim, and yellow with purple trim — and every frame is a dog. The brand’s listing carries no cat-worn photo.",
    faq: [
      { q: "Is this for a dog or a cat?", a: "Every photo in the listing shows a dog, so that is what this page shows — small dogs in purple with green trim, and in yellow with purple trim. There is no cat-worn shot in the listing, and we won’t relabel a dog photo." },
      { q: "What is it made of?", a: "The brand's source copy does not state the fibre, so this page does not name one." },
      { q: "How do I choose a size?", a: "The brand hasn’t published per-size measurements we could verify, so this page doesn’t print a chart. Measure chest girth, neck girth and back length, then compare with the brand’s own size guidance. The Measure Guide shows where to put the tape." },
      { q: "What colours are available?", a: "One colourway is shown — purple with green trim." },
      { q: "How do I wash it?", a: "Hand-wash cool and lay flat to dry." },
      { q: "How long does shipping take?", a: "Delivery typically takes 2–4 weeks. Tracking provided once shipped." },
      { q: "What's the returns policy?", a: "30 days from delivery, on unused items in their original packaging. Refunds go back to the original payment method." },
    ],
    images: [
      photo("sleeveless-vest-tent", "White dog wearing the purple-and-green sleeveless vest beside a small white tent"),
      photo("sleeveless-vest-topdown", "Black-and-white dog in the purple-and-yellow vest, shot from above"),
      photo("sleeveless-vest-two-dogs", "Two dogs in matching sleeveless vests in a playroom"),
      photo("sleeveless-vest-red-cushion", "White dog in the purple-and-green vest on a red patterned cushion"),
    ],
  },
  {
    slug: "matching-dog-and-owner-tee",
    name: "Matching Dog Tee",
    metaTitle: "Matching Dog and Owner Outfits — Human-Pet Tee | MMCHOKK",
    metaDescription: "Matching dog and owner outfits: one design, two sizes, made for the camera. Tees for you and your dog, designed by MMCHOKK.",
    h1: "Matching Dog and Owner Outfits",
    brand: "MMCHOKK",
    series: "Matching Set",
    price: 49.99,
    taobaoPrice: "¥121",
    sourceUrl: "https://item.taobao.com/item.htm?id=1084794173424",
    role: "Social · matching set",
    tagline: "The dog half of a match that reads as deliberate, the same Ciao Ciao Ciao print as your tee, in off-white with blue trim.",
    bullets: [
      "Because the dog tee carries the same print as the human tee, the two visibly match, which means owner and dog read as one outfit rather than two unrelated shirts.",
      "Because it is off-white with blue trim and a blue Ciao Ciao Ciao print taken from the product photo, the appearance is described as it is, which means you know what is arriving.",
      "Because it is made for dogs, the intended wearer is stated, which means the fit decision starts from the right animal.",
    ],
    colorName: "Off-white with blue trim",
    colorHex: "#F4F1EA",
    sizeGuide: false,
    collections: ["matching-dog-and-owner-outfits", "designer-dog-clothes"],
    keyword: "matching dog and owner outfits",
    question: "dog and owner matching shirts",
    specs: [
      { label: "For", value: "Dogs" },
    ],

    copy: "A matching set only works when both halves exist. This page is the dog tee on its own — off-white with blue trim, a blue Ciao Ciao Ciao print. The human tee is its own listing, and the two together are sold as the Perfectly Paired set.",
    faq: [
      { q: "Does this come with a shirt for me?", a: "Not on this page — this listing is the dog tee alone. The human tee is sold separately, and Perfectly Paired puts one of each in your bag as a single set." },
      { q: "What does it look like?", a: "One frame: a grey-and-white dog in an off-white tee with blue neck trim and a blue Ciao Ciao Ciao print across the back, small label at the hem." },
      { q: "Is the print on both sides?", a: "The verified photo shows the back print only; there is no photo of the front." },
      { q: "How long does shipping take?", a: "Delivery typically takes 2–4 weeks. Tracking provided once shipped." },
    ],
    images: [photo("1084794173424", "Grey-and-white dog in an off-white tee with blue trim and a blue Ciao Ciao Ciao print, white background, MMCHOKK watermark")],
  },
  {
    slug: "perfectly-paired-set",
    name: "Perfectly Paired Set",
    h1: "Perfectly Paired",
    metaTitle: "Perfectly Paired — Matching Set for You and Your Dog",
    metaDescription: "One print, two sizes. A human tee and a dog tee in one set, $99.98. Matching outfits for you and your dog.",
    brand: "MMCHOKK",
    series: "Matching Set",
    price: 99.98,
    taobaoPrice: "—",
    role: "Social · matching set",
    tagline: "The matching print on both halves, in one order, with the price straight from the two tees.",
    bullets: [
      "Because the set contains one human tee and one dog tee in the same print, the match is built in, which means you are not trying to coordinate two separate purchases.",
      "Because the two tees are $49.99 each and the set is $99.98, the price is the two components added together, which means the total is exactly what they cost separately, nothing disguised as a saving.",
      "Because the set places both tees in the bag as separate lines, each is adjustable, which means the basket stays transparent.",
    ],
    colorName: "Light blue with red print",
    colorHex: "#7AB6EB",
    sizeGuide: false,
    collections: ["matching-sets", "matching-dog-and-owner-outfits"],
    keyword: "matching dog and owner outfits",
    question: "matching set for dog and owner",
    specs: [
      { label: "Set includes", value: "1 × human tee, 1 × dog tee" },
      { label: "Set price", value: "$99.98 — the two pieces bought separately" },
    ],

    copy: "Two halves of the same photograph. The set pairs a human tee with the dog tee in the same Ciao Ciao Ciao print, so the picture works the first time you take it. Ordered as one set, added to your bag as two pieces.",
    faq: [
      { q: "What exactly is in the set?", a: "One human tee and one dog tee, in the print shown in the photos. The set price of $99.98 is the two pieces at their own prices — $49.99 each — with nothing added on top." },
      { q: "How does it get added to my bag?", a: "One click on this page adds both pieces. Your bag shows them as two lines, so you can change or remove either one on its own." },
      { q: "Do the sizes match?", a: "The dog tee and the human tee are sized separately, and neither size chart is published for this print — the Measure Guide shows where to put the tape." },
      { q: "How long does shipping take?", a: "Delivery typically takes 2–4 weeks. Tracking provided once shipped." },
      { q: "What\'s the returns policy?", a: "30 days from delivery, on unused items in their original packaging. Refunds go back to the original payment method." },
    ],
    images: [
      photo("matching-tee-family-main", "A man, a woman and a grey dog, seen from behind, all wearing the same light-blue top with a red Ciao Ciao Ciao print"),
      photo("1084794173424_3", "Matching set by MMCHOKK — view 3"),
      photo("1084794173424_4", "Matching set by MMCHOKK — view 4"),
      photo("1084794173424_5", "Matching set by MMCHOKK — view 5"),
      photo("1084794173424_6", "Matching set by MMCHOKK — view 6"),
      photo("1084794173424_7", "Matching set by MMCHOKK — view 7"),
    ],
    bundle: ["matching-owner-pet-long-sleeve-tee", "matching-dog-and-owner-tee"],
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
  // Only the rows a category can state for every piece in it. Anything else is
  // per-piece (see each product's own specs) — a live page carries no "to be confirmed" rows.
  "Collars & Leashes": [{ label: "For", value: "Cats and small–medium dogs" }],
  Clothing: [{ label: "For", value: "Cats and small–medium dogs" }],
  Jewelry: [],
  Bags: [],
  Bowls: [
    // Materials differ by piece (PP / silicone) — never state one for the whole range.
    { label: "Material", value: "Per piece — see the product page (PP or silicone bowl, ABS base)" },
    { label: "Care", value: "Dishwasher-safe, top rack · see the product page for temperature limits" },
  ],
  Sets: [],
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
    // The magnetic-set module belongs to the set page only. Catalog SKUs are
    // individual bowls — showing "the set · 4 landforms + base" there would
    // promise four pieces while the button adds one.
    builder: false,
    // Sizes only where the brand publishes them — a catalog SKU opts in explicitly.
    sizeGuide: c.sizeGuide === true,
    crystal: c.series === "Crystal",
    keyword: c.keyword,
    question: c.keyword,
    specs: CATEGORY_SPECS[c.category] || [],
    faq: [
      {
        q: "How long does shipping take?",
        a: "Delivery typically takes 2–4 weeks. Tracking provided once shipped.",
      },
      {
        q: "What if the size is wrong?",
        a: "Check the Measure Guide before ordering. Between sizes, size up — returns accepted within 30 days.",
      },
    ],
    images: [
      { src: asset(c.image), alt: `${c.name} by ${c.brand}` },
      ...(c.images ?? []).map((src, i) => ({ src: asset(src), alt: `${c.name} by ${c.brand} — view ${i + 2}` })),
    ],
    hidden: c.hidden,
    parentSlug: c.parentSlug,
  };
}

/** All products, including hidden refill SKUs (needed by the bag). */
export const ALL_PRODUCTS: Product[] = [...PRODUCTS, ...CATALOG.map(catalogToProduct)];

/** Everything that gets a page, a sitemap entry or a listing. */
export const LISTED_PRODUCTS: Product[] = ALL_PRODUCTS.filter((p) => !p.hidden);

export const getAnyProduct = (slug: string) => LISTED_PRODUCTS.find((p) => p.slug === slug);

/** Bag lookup — hidden refills still resolve here. */
export const getCartProduct = (slug: string) => ALL_PRODUCTS.find((p) => p.slug === slug);

export const anyByCollection = (slug: string) => {
  const listed = LISTED_PRODUCTS.filter((p) => p.collections.includes(slug));
  if (slug !== "designer-dog-bowls") return listed;

  // The shelf order on the bowls collection is deliberate: the four single
  // bowls first, then the sponges, then the bowl+collar sets last. Anything
  // else keeps its data order after those.
  const lead = [
    "wind-erosion-slow-feeder-dog-bowl",
    "giant-rock-cat-bowl",
    "volcano-dog-bowl",
    "lake-slow-feeder-cat-bowl",
    "rrl-wool-felt-sponge",
  ];
  const rank = (p: Product) => {
    const i = lead.indexOf(p.slug);
    if (i !== -1) return i;
    return lead.length + (p.role?.startsWith("Set") ? 10 : 0);
  };
  return listed
    .map((p, i) => ({ p, i, r: rank(p) }))
    .sort((a, b) => a.r - b.r || a.i - b.i)
    .map((x) => x.p);
};

/** Collections that actually have at least one listed product.
 *  Empty collections are never linked from navigation, footers or "Keep looking". */
export const collectionHasProducts = (slug: string) => anyByCollection(slug).length > 0;

export const anyByBrand = (brand: string) => LISTED_PRODUCTS.filter((p) => p.brand === brand);
