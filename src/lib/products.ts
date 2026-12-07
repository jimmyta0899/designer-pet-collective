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
    name: "Magnetic Wind Erosion Bowl",
    metaTitle: "Magnetic Wind Erosion Bowl — Slow Feeder | RowRowland",
    metaDescription: "Magnetic Wind Erosion Bowl, $79.99. Eroded ridges slow fast eaters; wide and shallow, whisker-friendly. One Magnet Square base, swap the bowl.",
    brand: "RowRowland",
    series: "Landform Series",
    price: 79.99,
    h1: "Magnetic Slow-Feeder Dog Bowl — Wind Erosion",
    material: "PP bowl, ABS base with magnets",
    capacity: "350 ml",
    dimensions: "14 × 14 × 12.3 cm",
    facts: ["$79.99 · PP bowl, ABS base with magnets · 350 ml · 14 × 14 × 12.3 cm · magnetic modular base"],
    taobaoPrice: "¥48",
    role: "Hero · magnetic modular cat bowl",
    tagline: "A wide, shallow magnetic bowl that keeps whiskers clear.",
    bullets: [
      "Wide, shallow food-grade PP bowl that keeps a cat's whiskers from pressing the sides",
      "Comes with its Magnet Square base — every Landform bowl shares the same fit",
      "Food-grade PP, tested by CTT (MA / CNAS); buyers note a water bowl is included",
    ],
    colorName: "Black / Yellow",
    colorHex: "#262626",
    colorOptions: [
      { name: "Black", hex: "#262626" },
      { name: "Yellow", hex: "#E4C93C" },
    ],
    collections: ["designer-cat-bowls", "magnetic-modular-bowls"],
    keyword: "magnetic dog bowl",
    question: "cat whisker fatigue",
    specs: [
      { label: "Material", value: "Food-grade PP bowl, ABS base" },
      { label: "Shape", value: "Wide, shallow, whisker-friendly" },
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

    copy: "A magnetic dog bowl that borrows its shape from eroded rock: the ridged surface is a slow feeder in the literal sense — food has to be worked out of the grooves, so a fast eater slows down without a puzzle gimmick. The bowl sits on the Magnet Square base — the square magnetic base every Landform bowl shares.",
    faq: [
      { q: "How does this bowl help with whisker fatigue?", a: "It is wide and shallow, so a cat's whiskers do not press against the sides while eating — unlike a deep, narrow bowl." },
      { q: "Does it fit the other Landform bowls?", a: "Yes. Every Landform bowl shares one Magnet Square base. Swap Wind Erosion for Boulder, Volcano or Lake without buying a new base." },
      { q: "Is the bowl replaceable?", a: "Yes. One Magnet Square base takes multiple bowls — snap on the food bowl, or swap in a water bowl. Buyers note a water bowl is included." },
      { q: "How does the Magnet Square base work?", a: "Every Landform bowl snaps onto one Magnet Square base. Swap the bowl for another landform and keep the same base; the magnet holds it in place while your pet eats." },
      { q: "Will the bowl tip or slide while my pet eats?", a: "The magnet holds the bowl on the square ABS base, which keeps it steady during normal eating. It is not a lock — a determined pet can still lift the bowl off." },
      { q: "Can I join more than one base?", a: "Yes. The square bases are designed to sit next to each other and join as needed, so you can extend the feeding area." },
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
      art("N009-landscape.png", "Eroded rock and water — the landscape that gives Wind Erosion its shape"),
      art("N094-panel.png", "Wind Erosion base close-up in yellow, marked ABS"),
      art("N024-combo-set.png", "Landform refill matrix — each landform with its PP, silicone or stainless-steel refill"),
      art("N013-info.png", "Row Row Land care and precautions card, covering base, PP, silicone and stainless steel"),
      art("N097-info.png", "The four Landform bowls shown side by side, low to tall"),
      art("N025-package.png", "Wind Erosion module box, packaging detail"),
      art("N007-info.png", "REDUCE / RECYCLE card — recycled and recyclable materials"),
    ],
  },
  {
    slug: "giant-rock-cat-bowl",
    name: "Magnetic Boulder Bowl",
    metaTitle: "Magnetic Boulder Bowl — Low, Wide | RowRowland",
    metaDescription: "Magnetic Boulder Bowl, $81.99. Low and wide, whisker-friendly, on the Magnet Square magnetic base. Swap the bowl, keep the base.",
    brand: "RowRowland",
    series: "Landform Series",
    price: 81.99,
    h1: "Magnetic Low, Wide Bowl — Giant Rock",
    material: "PP bowl, ABS base with magnets",
    capacity: "300 ml",
    dimensions: "22 × 14 × 9.5 cm",
    facts: ["$81.99 · PP bowl, ABS base with magnets · 300 ml · 22 × 14 × 9.5 cm · magnetic modular base"],
    taobaoPrice: "¥48",
    role: "Landform Series · magnetic modular feeding piece",
    tagline: "A low, wide magnetic bowl shaped like weathered stone.",
    bullets: [
      "Boulder — the low, wide piece of the RowRowland Landform Series",
      "Comes with its Magnet Square base — every Landform bowl shares the same fit",
      "Designed by Wang Yuan; the Landform Series was shown at Pentawards",
    ],
    colorName: "Grey / Black",
    colorHex: "#6E6E6E",
    colorOptions: [
      { name: "Grey", hex: "#6E6E6E" },
      { name: "Black", hex: "#262626" },
    ],
    collections: [],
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

    copy: "Boulder is the low, wide one — a bowl shaped like weathered stone, shallow enough for a cat to eat without pressing its whiskers against the sides. It rides on the Magnet Square base, the same base as the rest of the series, so you can swap bowls without moving it.",
    faq: [
      { q: "What is Boulder?", a: "A piece of the RowRowland Landform Series — a magnetic, modular feeding system by designer Wang Yuan." },
      { q: "Is it a slow feeder?", a: "No. The Landform bowls are wide and shallow by design, not a slow feeder." },
      { q: "How does the Magnet Square base work?", a: "Every Landform bowl snaps onto one Magnet Square base. Swap the bowl for another landform and keep the same base; the magnet holds it in place while your pet eats." },
      { q: "Will the bowl tip or slide while my pet eats?", a: "The magnet holds the bowl on the square ABS base, which keeps it steady during normal eating. It is not a lock — a determined pet can still lift the bowl off." },
      { q: "Can I join more than one base?", a: "Yes. The square bases are designed to sit next to each other and join as needed, so you can extend the feeding area." },
      { q: "How long does shipping take?", a: "Delivery typically takes 2–4 weeks. Tracking provided once shipped." }
    ],
    images: [
      photo("giant-rock-1", "Magnetic Boulder Bowl in grey, front view on its Magnet Square base"),
      photo("giant-rock-2", "Magnetic Boulder Bowl in grey and black, side by side"),
      photo("giant-rock-3", "Magnetic Boulder Bowl in grey, oval bowl on its rectangular Magnet Square base"),
      photo("giant-rock-5", "Magnetic Boulder Bowl in black, whole piece on its rectangular base"),
      photo("giant-rock-4", "Magnet Square base from above, marked ABS"),
      art("N031-landscape.png", "A weathered rock butte — the landform behind Magnetic Boulder Bowl"),
      art("N039-panel.png", "Magnet Square base close-up in grey, marked ABS"),
      art("N092-giant-rock.jpg", "Magnetic Boulder Bowl in grey with the brand's note on its height and depth for cats"),
      art("N111-giant-rock.png", "Magnetic Boulder Bowl in grey and black, side by side on their Magnet Square bases"),
      art("N024-combo-set.png", "Landform refill matrix — each landform with its PP, silicone or stainless-steel refill"),
      art("N013-info.png", "Row Row Land care and precautions card, covering base, PP, silicone and stainless steel"),
      art("N057-package.png", "Magnetic Boulder Bowl module box, packaging detail"),
    ],
  },
  {
    slug: "volcano-dog-bowl",
    name: "Magnetic Volcano Bowl",
    metaTitle: "Tip-Proof Dog Bowl — Magnetic Volcano | RowRowland",
    metaDescription: "Tip-proof dog bowl, $83.99 — the deep Volcano bowl for enthusiastic eaters, on the Magnet Square magnetic base. Swap the bowl, keep the base.",
    brand: "RowRowland",
    series: "Landform Series",
    price: 83.99,
    h1: "Tip-Proof Deep Bowl — Volcano",
    material: "PP bowl, ABS base with magnets",
    capacity: "600 ml",
    dimensions: "22 × 22 × 6 cm",
    facts: ["$83.99 · PP bowl, ABS base with magnets · 600 ml · 22 × 22 × 6 cm · magnetic modular base"],
    taobaoPrice: "¥48",
    role: "Landform Series · magnetic modular feeding piece",
    tagline: "A deep, tip-proof magnetic bowl for enthusiastic eaters.",
    bullets: [
      "Volcano — the deep piece of the RowRowland Landform Series",
      "Comes with its Magnet Square base — every Landform bowl shares the same fit",
      "Designed by Wang Yuan; the Landform Series was shown at Pentawards",
    ],
    colorName: "Green / Black",
    colorHex: "#2B2B2B",
    colorOptions: [
      { name: "Green", hex: "#7C9A3F" },
      { name: "Black", hex: "#262626" },
    ],
    collections: [],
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

    copy: "Volcano is the deep one — a tall, tip-proof bowl for a dog that eats with enthusiasm. The weight sits low and the Magnet Square base keeps it from sliding, so dinner stays where you put it.",
    faq: [
      { q: "What is Volcano?", a: "A piece of the RowRowland Landform Series — a magnetic, modular feeding system by designer Wang Yuan." },
      { q: "Is it a slow feeder?", a: "No. The Landform bowls are wide and shallow by design, not a slow feeder." },
      { q: "How does the Magnet Square base work?", a: "Every Landform bowl snaps onto one Magnet Square base. Swap the bowl for another landform and keep the same base; the magnet holds it in place while your pet eats." },
      { q: "Will the bowl tip or slide while my pet eats?", a: "The magnet holds the bowl on the square ABS base, which keeps it steady during normal eating. It is not a lock — a determined pet can still lift the bowl off." },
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
      art("N076-landscape.png", "A volcanic crater — the landform behind Magnetic Volcano Bowl"),
      art("N004-panel.png", "Magnet Square base close-up in green, marked ABS"),
      art("N081-wind-erosion.jpg", "A stainless-steel refill seated in a Landform base — refill sold separately"),
      art("N107-life.png", "A cat eating from a Volcano bowl at home"),
      art("N024-combo-set.png", "Landform refill matrix — each landform with its PP, silicone or stainless-steel refill"),
      art("N013-info.png", "Row Row Land care and precautions card, covering base, PP, silicone and stainless steel"),
      art("N067-package.png", "Volcano module box, packaging detail"),
    ],
  },
  {
    slug: "lake-slow-feeder-cat-bowl",
    name: "Magnetic Lake Bowl",
    metaTitle: "Slow Feeder Cat Bowl — Whisker-Friendly | RowRowland",
    metaDescription: "Slow feeder cat bowl, $85.99: a whisker-friendly bowl with a wide ripple plate, on the Magnet Square magnetic base. Swap the bowl, keep the base.",
    brand: "RowRowland",
    series: "Landform Series",
    price: 85.99,
    h1: "Ripple Slow-Feeder Bowl — Lake",
    material: "PP bowl, ABS base with magnets",
    dimensions: "22 × 22 × 3.5 cm",
    facts: ["$85.99 · PP bowl, ABS base with magnets · 22 × 22 × 3.5 cm · magnetic modular base"],
    taobaoPrice: "¥68",
    role: "Premium",
    tagline: "A magnetic slow-feeder plate for cats and dogs.",
    bullets: [
      "Magnetic Lake Bowl — a slow-feeder plate for pets that eat too fast",
      "For cats and dogs, per the RowRowland store listing",
      "Comes with its Magnet Square base — swap plates without buying a new base",
    ],
    colorName: "Purple / Black",
    colorHex: "#9B8EC4",
    colorOptions: [
      { name: "Purple", hex: "#9B8EC4" },
      { name: "Black", hex: "#262626" },
    ],
    collections: ["slow-feeder-bowls"],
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

    copy: "Lake is a whisker-friendly cat bowl and slow-feeder plate: a wide, ripple surface that spreads food into shallow pools and makes a fast cat work for each bite. The gentle ridges are whisker-friendly — no narrow tunnel, no pressed whiskers. It sits on the same Magnet Square base as every Landform bowl.",
    faq: [
      { q: "What is Lake?", a: "The Magnetic Lake Bowl — a magnetic modular slow-feeder plate in the RowRowland Landform Series, made for cats and dogs." },
      { q: "Does it work for dogs too?", a: "Yes — the store listing describes it as a cat-and-dog magnetic modular slow-feeder plate." },
      { q: "How does the Magnet Square base work?", a: "Every Landform bowl snaps onto one Magnet Square base. Swap the bowl for another landform and keep the same base; the magnet holds it in place while your pet eats." },
      { q: "Will the plate tip or slide while my pet eats?", a: "The magnet holds the plate on the square ABS base, which keeps it steady during normal eating. It is not a lock — a determined pet can still lift the plate off." },
      { q: "Can I join more than one base?", a: "Yes. The square bases are designed to sit next to each other and join as needed, so you can extend the feeding area." },
      { q: "How long does shipping take?", a: "Delivery typically takes 2–4 weeks. Tracking provided once shipped." }
    ],
    images: [
      photo("lake-1", "Magnetic Lake Bowl in purple, ridged slow-feeder surface on its Magnet Square base"),
      photo("lake-2", "Magnetic Lake Bowl in purple holding food"),
      photo("lake-3", "Magnetic Lake Bowl in black and purple, side by side"),
      photo("lake-5", "Magnetic Lake Bowl in black from above"),
      photo("lake-4", "Magnet Square base in purple from above, marked ABS"),
      art("N060-landscape.png", "Rippled water — the landform behind Magnetic Lake Bowl"),
      art("N086-panel.png", "Magnet Square base close-up in purple, marked ABS"),
      art("N005-lake.png", "The Lake plate being rinsed under a tap"),
      art("N070-lake.png", "A cat eating from a Lake slow-feeder plate on the floor"),
      art("N090-lake.png", "Lake plates in black and purple, side by side"),
      art("N024-combo-set.png", "Landform refill matrix — each landform with its PP, silicone or stainless-steel refill"),
      art("N013-info.png", "Row Row Land care and precautions card, covering base, PP, silicone and stainless steel"),
      art("N054-package.png", "Lake module box, packaging detail"),
    ],
  },
  {
    slug: "landform-magnetic-bowl-set",
    name: "Magnetic Combo Set",
    metaTitle: "Magnetic Modular Dog Bowl Set | RowRowland",
    metaDescription: "Magnetic modular dog bowl set: one Magnet Square base and one Landform bowl of your choice, $44.99. Swap the bowl, keep the base. Wang Yuan design.",
    h1: "Magnetic Modular Dog Bowl Set",
    brand: "RowRowland",
    series: "Landform Series",
    price: 44.99,
    taobaoPrice: "¥48",
    role: "Set",
    tagline: "A magnetic modular combo set from the Landform Series.",
    bullets: [
      "One Magnet Square base and one Landform bowl — choose Wind Erosion, Boulder, Volcano or Lake",
      "The other three landforms are separate bowls, not extra pieces in this box",
      "Designed by Wang Yuan for RowRowland, shown at Pentawards",
    ],
    colorName: "Natural",
    colorHex: "#B0AAA0",
    collections: [],
    builder: true,
    keyword: "magnetic dog bowl set",
    question: "magnetic modular feeding set",
    specs: [
      { label: "Set includes", value: "1 × Magnet Square magnetic base, 1 × Landform bowl" },
      { label: "Landform", value: "Choose one: Wind Erosion, Boulder, Volcano or Lake" },
      { label: "Base", value: "Magnet Square — every Landform bowl shares the same fit" },
    ],

    copy: "This magnetic dog bowl set pairs a Magnet Square base with the Landform bowl you choose — Wind Erosion, Boulder, Volcano or Lake. The other three landforms are sold as their own bowls; they are not extra pieces in this box. Swap the bowl later and keep the same base.",
    faq: [
      { q: "What exactly is in the box?", a: "One Magnet Square magnetic base and one Landform bowl, in the landform you choose. It is not a four-bowl set — the other three landforms are sold separately." },
      { q: "Can I change the landform?", a: "Yes — pick the landform on this page before adding the set to your bag. Every Landform bowl shares the same base, so a replacement bowl can be swapped in later." },
      { q: "How does the magnetic base work?", a: "Every Landform bowl snaps onto one Magnet Square base. Swap the bowl for another landform and keep the same base; the magnet holds it in place while your pet eats." },
      { q: "Will the bowl tip or slide while my pet eats?", a: "The magnet holds the bowl on the square ABS base, which keeps it steady during normal eating. It is not a lock — a determined pet can still lift the bowl off." },
      { q: "Can I join more than one base?", a: "Yes. The square bases are designed to sit next to each other and join as needed, so you can extend the feeding area." },
      { q: "How long does shipping take?", a: "Delivery typically takes 2–4 weeks. Tracking provided once shipped." }
    ],
    buyerPhotos: [
      buyer("R09", "A buyer's white dog eating from a green bowl", "A buyer's dog eating from a green Landform bowl."),
      buyer("R03", "A buyer's unboxing photo of the RowRowland packaging", "A buyer's unboxing photo of the RowRowland packaging."),
      buyer("R08", "A buyer's own feeding corner, with bowls and a water dispenser", "A buyer's own feeding corner, with bowls and a water dispenser."),
    ],
    // No verified set photo exists in this batch — gift-box stacks only. Placeholder stays.
    images: [
      photo("landform-range-1", "The RowRowland Landform range — Magnetic Wind Erosion, Boulder, Volcano and Lake bowls on their Magnet Square bases"),
      photo("wind-erosion-1", "Magnetic Wind Erosion Bowl on its Magnet Square base"),
      photo("lake-1", "Magnetic Lake Bowl on its Magnet Square base"),
      photo("volcano-1", "Magnetic Volcano Bowl on its Magnet Square base"),
      photo("giant-rock-1", "Magnetic Boulder Bowl on its Magnet Square base"),
      art("N024-combo-set.png", "Landform refill matrix — each landform with its PP, silicone or stainless-steel refill"),
      art("N059-combo-set.png", "The four Landform bowls with their refills, shown as a matrix"),
      art("N013-info.png", "Row Row Land care and precautions card, covering base, PP, silicone and stainless steel"),
      art("N105-package.png", "The Landform module boxes stacked, packaging detail"),
      art("N002-life.png", "Row Row Land Season 01 poster — a cat beside the Landform Dining Series wordmark"),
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
    tagline: "The bowl and the collar, at their own prices.",
    bullets: [
      "Magnetic Wind Erosion Bowl ($79.99) and European Crystal Collar ($79.99)",
      "Set price $159.98 — the components added together, no discount",
      "Adding the set puts both pieces in the bag as separate lines",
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
    tagline: "The low bowl and the collar, at their own prices.",
    bullets: [
      "Magnetic Boulder Bowl ($81.99) and European Crystal Collar ($79.99)",
      "Set price $161.98 — the components added together, no discount",
      "Adding the set puts both pieces in the bag as separate lines",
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
    tagline: "The deep bowl and the collar, at their own prices.",
    bullets: [
      "Magnetic Volcano Bowl ($83.99) and European Crystal Collar ($79.99)",
      "Set price $163.98 — the components added together, no discount",
      "Adding the set puts both pieces in the bag as separate lines",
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
    copy: "The deep, tip-proof Volcano bowl and the European Crystal Collar, paired. The set is the two pieces at their own prices — $83.99 and $79.99 — with nothing added on top.",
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
    tagline: "The ripple bowl and the collar, at their own prices.",
    bullets: [
      "Magnetic Lake Bowl ($85.99) and European Crystal Collar ($79.99)",
      "Set price $165.98 — the components added together, no discount",
      "Adding the set puts both pieces in the bag as separate lines",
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
    metaTitle: "RRL Wool-Felt Sponge — Standalone | RowRowland",
    metaDescription: "RRL wool-felt sponge, $14.99. A standalone cleaning piece. Orders of tees and sponges only ship for $5.99; free shipping starts at $89 with 2+ items.",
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

    copy: "The RRL wool-felt sponge is a standalone accessory, sold on its own. It is a small, letter-form piece from RowRowland's studio line — not part of the bowl set.",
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
      art("N001-sponge.png", "The RRL letter-form sponges in blue, yellow and purple, with their module box"),
      art("N109-sponge-hero.png", "A purple RRL letter-form sponge, studio shot"),
    ],
  },

  // ── MMCHOKK · Pet Fashion ────────────────────────────────────────────────
  {
    slug: "european-crystal-dog-collar",
    name: "European Crystal Collar",
    metaTitle: "Crystal Dog Collar — PETA-Certified | MMCHOKK",
    metaDescription: "Crystal dog collar — a PETA-certified dog collar in hand-set European crystal, vegan, no animal materials. Triple-electroplated hardware.",
    h1: "Crystal Dog Collar",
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
    faq: [
      { q: "What is the European Crystal Collar?", a: "A crystal-set collar from MMCHOKK's Crystal Collection, shown in the brand's Spring Summer 2026 lookbook." },
      { q: "Is it for dogs or cats?", a: "It is photographed on both a dachshund and an Abyssinian cat." },
      { q: "What are the stones?", a: "The brand's source copy does not state stone type or setting, so we don't claim \"hand-set\" or a crystal grade." },
      { q: "Is it the same material as the harness?", a: "The two pieces sit in the same European Crystal series. The brand's harness imagery states Czech crystal, an animal-free synthetic leather strap and triple-electroplated hardware; the collar listing itself does not state any of that, so this page doesn't borrow the harness wording." },
      { q: "How do I choose a size?", a: "Measure the neck where the collar sits and compare with the brand's own collar listing for that size." },
      { q: "What colours are available?", a: "Six colourways appear in the lookbook: pink, lilac, blue, yellow, teal and white." },
      { q: "Will the stones fall out?", a: "We can't promise a setting we haven't inspected. Treat it like any embellished piece: check the stones regularly and keep it away from rough play." },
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
    metaDescription: "Crystal dog harness to match the collar — hand-set European crystal, PETA-certified, vegan. Designed by Patrick Kong. For cats and small–medium dogs.",
    h1: "Crystal Dog Harness",
    brand: "MMCHOKK",
    series: "Crystal Collection",
    price: 119.99,
    taobaoPrice: "¥360",
    role: "Profit",
    tagline: "Crystal, to match the collar.",
    bullets: [
      "Crystal-set harness, made to match the European Crystal Collar",
      "European crystal set into the straps; designed for cats and small-to-medium dogs",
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
      { q: "What is it made of?", a: "The brand says Czech crystal on the trim, an animal-free eco-friendly synthetic leather strap, and triple-electroplated metal fittings it describes as oxidation-resistant, slow to rust and durable. We repeat that as the brand’s claim, not as our own test result." },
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
    taobaoPrice: "¥168",
    role: "Hero",
    tagline: "Striped knit the dog actually wears — shown on a schnauzer.",
    bullets: [
      "Dog sweater in horizontal stripes, photographed on a schnauzer in two colourways",
      "5 sold at ¥168 on the MMCHOKK Taobao store; listed here at $59.99",
      "This is the dog style — the sleeveless cat vest is a separate piece, not listed here",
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
    taobaoPrice: "¥168",
    role: "Hero",
    tagline: "A hoodie, made for four legs.",
    bullets: [
      "Hooded dog sweatshirt from MMCHOKK, photographed at home on a poodle",
      "Butter-yellow body, teal ribbed hem and cuffs, printed back panel",
      "Listed at ¥168 on the MMCHOKK Taobao store; $59.99 here",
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
    metaDescription: "Striped no-pull dog harness in Cinque Terre colours. 47.2″ leash sold separately. Designed by MMCHOKK, PETA-certified.",
    brand: "MMCHOKK",
    series: "Cinque Terre",
    price: 64.99,
    taobaoPrice: "¥190",
    role: "Hero · contrast set",
    tagline: "Cinque Terre colors: sea blue, mint green, lemon yellow.",
    bullets: [
      "Harness for dogs, with metal D-ring and high-density neoprene neck guard",
      "A crystal charm is included with the harness",
      "Three coastal colors: sea blue, mint green, lemon yellow",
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
    tagline: "Knitwear, cut for cats.",
    bullets: [
      "Designer cat clothes — knitwear cut for cats",
      "Sleeveless cut for easy on-off — no struggling",
      "For cats who feel the cold",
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
    taobaoPrice: "¥138",
    role: "Social · matching set",
    tagline: "A printed tee for the dog.",
    bullets: [
      "Dog tee in off-white with blue trim and a blue Ciao Ciao Ciao print — from the verified photo",
      "Listed at ¥138 on the MMCHOKK Taobao store; $49.99 here",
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
    tagline: "Dress in style, together as one.",
    bullets: [
      "A human tee and a dog tee in the same print — one set",
      "Adding the set puts both pieces in your bag, $49.99 each",
      "Designed by Patrick Kong for MMCHOKK",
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

export const anyByCollection = (slug: string) =>
  LISTED_PRODUCTS.filter((p) => p.collections.includes(slug));

export const anyByBrand = (brand: string) => LISTED_PRODUCTS.filter((p) => p.brand === brand);
