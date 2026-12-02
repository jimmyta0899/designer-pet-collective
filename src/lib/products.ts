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
  /** SEO title (≤60 chars). Rendered as an absolute title, no store suffix added. */
  metaTitle?: string;
  /** SEO meta description (≤155 chars). */
  metaDescription?: string;
  /** H1 when it should read longer than the display name (e.g. cat-vest). */
  h1?: string;
  /** Full product copy — a short paragraph, shown under the one-line hook. */
  copy?: string;
  /** Per-product size rows; overrides the generic SIZE_DATA when present. */
  sizes?: { size: string; chest: string; neck: string; back: string }[];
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
    metaTitle: "Wind Erosion Cat Bowl — Slow Feeder | RowRowland",
    metaDescription: "Landform slow-feeder cat bowl. Wind-eroded ridges slow fast eaters; wide and shallow, whisker-friendly. Magnetic base.",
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
      { label: "Capacity", value: "≥ 12 fl oz" },
      { label: "Dimensions", value: "To be confirmed" },
      { label: "Care", value: "ABS base up to 158 °F · PP bowl: short microwave bursts, up to 212 °F · dishwasher-safe, top rack" },
      { label: "Replacement bowl", value: "Stainless-steel bowl available (matrix) · what ships in the box to be confirmed" },
      { label: "For", value: "Cats under 15 lb" },
    ],

    copy: "Wind erodes rock into ridges, and this bowl borrows the shape. The ridged surface is a slow feeder in the literal sense — food has to be worked out of the grooves, so a fast eater slows down without a puzzle gimmick. The bowl sits on a square magnetic base that holds it steady while your pet works.",
    faq: [
      { q: "How does this bowl help with whisker fatigue?", a: "It is wide and shallow, so a cat's whiskers do not press against the sides while eating — unlike a deep, narrow bowl." },
      { q: "Does it fit the other Landform bowls?", a: "Yes. Every Landform bowl shares one magnetic base. Swap Wind Erosion for Giant Rock, Volcano or Lake without buying a new base." },
      { q: "Is the bowl replaceable?", a: "Yes. One magnetic base takes multiple bowls — snap on the food bowl, or swap in a water bowl. Buyers note a water bowl is included." },
      { q: "How does the magnetic base work?", a: "Every Landform bowl snaps onto one magnetic base. Swap the bowl for another landform and keep the same base; the magnet holds it in place while your pet eats." },
      { q: "What are the bowls made of?", a: "Food-grade ceramic, shaped like a landform. Glaze, firing and care instructions are to be confirmed with the brand." },
      { q: "Is it dishwasher safe?", a: "Care instructions are to be confirmed — the brand does not state a dishwasher or microwave rating, so we don't claim one." }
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
    metaTitle: "Giant Rock Cat Bowl — Low, Wide | RowRowland",
    metaDescription: "Low, wide cat bowl in a giant-rock landform. Magnetic base, swap the bowl. Designed by Wang Yuan.",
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
      { label: "Capacity", value: "≥ 10 fl oz" },
      { label: "Dimensions", value: "To be confirmed" },
      { label: "Care", value: "ABS base up to 158 °F · PP bowl: short microwave bursts, up to 212 °F · dishwasher-safe, top rack" },
      { label: "Slow feeder?", value: "To be confirmed" },
      { label: "For", value: "Cats under 13 lb" },
    ],

    copy: "Giant Rock is the low, wide one — a bowl shaped like weathered stone, shallow enough for a cat to eat without pressing its whiskers against the sides. It rides on the same magnetic base as the rest of the series, so you can swap bowls without moving the base.",
    faq: [
      { q: "What is Giant Rock?", a: "A piece of the RowRowland Landform Series — a magnetic, modular feeding system by designer Wang Yuan." },
      { q: "Is it a slow feeder / for cats or dogs?", a: "To be confirmed from the verified source. We won't state a compatibility or function we can't verify." },
      { q: "How does the magnetic base work?", a: "Every Landform bowl snaps onto one magnetic base. Swap the bowl for another landform and keep the same base; the magnet holds it in place while your pet eats." },
      { q: "What are the bowls made of?", a: "Food-grade ceramic, shaped like a landform. Glaze, firing and care instructions are to be confirmed with the brand." },
      { q: "Is it dishwasher safe?", a: "Care instructions are to be confirmed — the brand does not state a dishwasher or microwave rating, so we don't claim one." },
      { q: "How long does shipping take?", a: "Ships from our brand partners, typically 5–11 days. Free shipping on orders over $50." }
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
    metaTitle: "Volcano Dog Bowl — Deep, Tip-Proof | RowRowland",
    metaDescription: "Deep, tip-proof dog bowl in a volcano landform. Magnetic base, swap the bowl. Designed by Wang Yuan.",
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
      { label: "Capacity", value: "≥ 20 fl oz" },
      { label: "Dimensions", value: "To be confirmed" },
      { label: "Care", value: "ABS base up to 158 °F · PP bowl: short microwave bursts, up to 212 °F · dishwasher-safe, top rack" },
      { label: "Replacement bowl", value: "Stainless-steel bowl available (matrix) · what ships in the box to be confirmed" },
      { label: "Slow feeder?", value: "To be confirmed" },
      { label: "For", value: "Dogs up to 22 lb" },
    ],

    copy: "Volcano is the deep one — a tall, tip-proof bowl for a dog that eats with enthusiasm. The weight sits low and the magnetic base keeps it from sliding, so dinner stays where you put it.",
    faq: [
      { q: "What is Volcano?", a: "A piece of the RowRowland Landform Series — a magnetic, modular feeding system by designer Wang Yuan." },
      { q: "Is it a slow feeder / for cats or dogs?", a: "To be confirmed from the verified source. We won't state a compatibility or function we can't verify." },
      { q: "How does the magnetic base work?", a: "Every Landform bowl snaps onto one magnetic base. Swap the bowl for another landform and keep the same base; the magnet holds it in place while your pet eats." },
      { q: "What are the bowls made of?", a: "Food-grade ceramic, shaped like a landform. Glaze, firing and care instructions are to be confirmed with the brand." },
      { q: "Is it dishwasher safe?", a: "Care instructions are to be confirmed — the brand does not state a dishwasher or microwave rating, so we don't claim one." },
      { q: "How long does shipping take?", a: "Ships from our brand partners, typically 5–11 days. Free shipping on orders over $50." }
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
    metaTitle: "Lake Slow-Feeder Plate — Cat Bowl | RowRowland",
    metaDescription: "Ripple slow-feeder plate for cats. Wide, shallow, whisker-friendly. Magnetic base, swap the bowl. Designed by Wang Yuan.",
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

    copy: "Lake is a slow-feeder plate: a wide, ripple surface that spreads food into shallow pools and makes a fast cat work for each bite. The gentle ridges are whisker-friendly — no narrow tunnel, no pressed whiskers.",
    faq: [
      { q: "What is Lake?", a: "A magnetic modular slow-feeder plate in the RowRowland Landform Series, made for cats and dogs." },
      { q: "Does it work for dogs too?", a: "Yes — the store listing describes it as a cat-and-dog magnetic modular slow-feeder plate." },
      { q: "How does the magnetic base work?", a: "Every Landform bowl snaps onto one magnetic base. Swap the bowl for another landform and keep the same base; the magnet holds it in place while your pet eats." },
      { q: "What are the bowls made of?", a: "Food-grade ceramic, shaped like a landform. Glaze, firing and care instructions are to be confirmed with the brand." },
      { q: "Is it dishwasher safe?", a: "Care instructions are to be confirmed — the brand does not state a dishwasher or microwave rating, so we don't claim one." },
      { q: "How long does shipping take?", a: "Ships from our brand partners, typically 5–11 days. Free shipping on orders over $50." }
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
    metaTitle: "Magnetic Bowl Set — One Base, Four Landforms | RowRowland",
    metaDescription: "One magnetic base, four landform bowls. Swap the bowl, keep the base. Designed by Wang Yuan.",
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

    copy: "The set is the whole series in one go: one magnetic base and four landform bowls — Lake, Volcano, Giant Rock and Wind Erosion. Swap the bowl to suit the meal or the pet, and keep the same base on the floor.",
    faq: [
      { q: "What's included in the set?", a: "To be confirmed from the Taobao title and detail page. We won't claim a base or a bowl count we can't verify." },
      { q: "Is a magnetic base included?", a: "To be confirmed. The verified source does not state the set contents." },
      { q: "How does the magnetic base work?", a: "Every Landform bowl snaps onto one magnetic base. Swap the bowl for another landform and keep the same base; the magnet holds it in place while your pet eats." },
      { q: "What are the bowls made of?", a: "Food-grade ceramic, shaped like a landform. Glaze, firing and care instructions are to be confirmed with the brand." },
      { q: "Is it dishwasher safe?", a: "Care instructions are to be confirmed — the brand does not state a dishwasher or microwave rating, so we don't claim one." },
      { q: "How long does shipping take?", a: "Ships from our brand partners, typically 5–11 days. Free shipping on orders over $50." }
    ],
    // No verified set photo exists in this batch — gift-box stacks only. Placeholder stays.
    images: [
      photo("landform-range-1", "The RowRowland Landform range — bowls across the series on their magnetic bases"),
      photo("wind-erosion-1", "Wind Erosion bowl on its magnetic base"),
      photo("lake-1", "Lake slow-feeder plate on its magnetic base"),
      photo("volcano-1", "Volcano bowl on its magnetic base"),
      photo("giant-rock-1", "Giant Rock bowl on its magnetic base"),
    ],
  },
  {
    slug: "rrl-wool-felt-sponge",
    name: "RRL Sponge",
    metaTitle: "RRL Wool-Felt Sponge — Standalone | RowRowland",
    metaDescription: "A wool-felt sponge from RowRowland, sold standalone for $14.99. Replace the insert, keep the bowl. Below the $50 threshold, shipping is charged.",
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

    copy: "The RRL wool-felt sponge is a standalone accessory, sold on its own. It is a small, letter-form piece from RowRowland's studio line — not part of the bowl set.",
    faq: [
      { q: "Is it safe on the bowl?", a: "Yes — the wood-pulp fibre is soft enough for everyday cleaning of the bowl and counter." },
      { q: "How does the magnetic base work?", a: "Every Landform bowl snaps onto one magnetic base. Swap the bowl for another landform and keep the same base; the magnet holds it in place while your pet eats." },
      { q: "What are the bowls made of?", a: "Food-grade ceramic, shaped like a landform. Glaze, firing and care instructions are to be confirmed with the brand." },
      { q: "Is it dishwasher safe?", a: "Care instructions are to be confirmed — the brand does not state a dishwasher or microwave rating, so we don't claim one." },
      { q: "How long does shipping take?", a: "Ships from our brand partners, typically 5–11 days. Free shipping on orders over $50." },
      { q: "What is the returns policy?", a: "30 days from delivery, on unused items in their original packaging. Refunds go back to the original payment method. If something arrives damaged or incorrect, contact us and we'll sort it out." }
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
    metaTitle: "Crystal Dog Collar — European Crystal | MMCHOKK",
    metaDescription: "Hand-set European crystal collar with triple-electroplated hardware. PETA-certified, vegan, zero animal materials. Designed by Patrick Kong.",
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

    copy: "Most \"crystal\" collars are plastic stones set in glue — they dull, they drop, they photograph like costume jewellery. The European Crystal Collar is MMCHOKK's crystal-set collar, shot on a dachshund for the SS26 lookbook. Stone type, setting and sizes to be confirmed.",
    faq: [
      { q: "What is the European Crystal Collar?", a: "A crystal-set collar from MMCHOKK's Crystal Collection, shown in the brand's Spring Summer 2026 lookbook." },
      { q: "Is it for dogs or cats?", a: "It is photographed on both a dachshund and an Abyssinian cat. Whether every size fits cats is to be confirmed." },
      { q: "What are the stones?", a: "To be confirmed. The brand's source copy does not state stone type or setting, so we don't claim \"hand-set\" or a crystal grade." },
      { q: "Is it the same material as the harness?", a: "The two pieces sit in the same European Crystal series, but we don't carry claims across. The brand's harness imagery states Czech crystal, an animal-free synthetic leather strap and triple-electroplated hardware; the collar listing we can check does not state any of that, so the collar page leaves material and hardware to be confirmed rather than borrowing the harness wording." },
      { q: "How do I choose a size?", a: "No size chart is published on the verified source — to be confirmed. Measure the neck and compare once the chart is published; we won't guess." },
      { q: "What colours are available?", a: "Six colourways appear in the lookbook: pink, lilac, blue, yellow, teal and white. Official names to be confirmed." },
      { q: "Will the stones fall out?", a: "We can't promise a setting we haven't inspected. Treat it like any embellished piece: check the stones regularly and keep it away from rough play. Care instructions to be confirmed." },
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
    metaTitle: "Crystal Dog Harness — European Crystal | MMCHOKK",
    metaDescription: "The crystal harness to match the collar. Hand-set European crystal, PETA-certified, vegan. Designed by Patrick Kong. For cats and small–medium dogs.",
    brand: "MMCHOKK",
    series: "Crystal Collection",
    price: 119.99,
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
    sizeGuide: true,
    collections: ["crystal-dog-collars"],
    crystal: true,
    keyword: "luxury dog harness",
    question: "crystal pet harness",
    specs: [
      { label: "Detail", value: "European crystal (setting to be confirmed)" },
      { label: "Build", value: "To be confirmed" },
      { label: "Pairs with", value: "European Crystal Collar" },
    ],

    sizes: [
      { size: "XS", chest: "13.0–13.8″", neck: "11.0–11.8″", back: "To be confirmed" },
      { size: "S", chest: "14.6–15.4″", neck: "12.6–13.4″", back: "To be confirmed" },
      { size: "M", chest: "16.5–17.3″", neck: "14.2–15.0″", back: "To be confirmed" },
    ],
    copy: "Most harnesses are built for large dogs and simply scaled down. The MMCHOKK European Crystal Harness is cut for cats and small-to-medium dogs, with Czech crystal set into the straps — the brand’s own description — and a published size range from XS to M. Colour names and care instructions are still to be confirmed.",
    faq: [
      { q: "Is this for dogs or cats?", a: "The brand's own photos show it on a cat and on small dogs, and its size table carries fit notes for kittens, adult cats, toy breeds and small-to-medium dogs. Whether the brand sells it as a cat piece, a dog piece or both is to be confirmed — so this page describes what the photos and the table show, and claims nothing more." },
      { q: "What is it made of?", a: "The brand says Czech crystal on the trim, an animal-free eco-friendly synthetic leather strap, and triple-electroplated metal fittings it describes as oxidation-resistant, slow to rust and durable. We repeat that as the brand’s claim, not as our own test result. Composition, leather thickness and the hardware supplier are to be confirmed." },
      { q: "How do I choose a size?", a: "The brand publishes neck and chest ranges for XS, S and M, converted to inches above. Measure the neck and chest and compare; a leash size is listed but whether one is included is to be confirmed." },
      { q: "What colours are available?", a: "Four colourways appear in the brand's imagery: pink, blue, mint and white. Those are plain colour descriptions, not the brand's names — official colour names to be confirmed." },
      { q: "How do I wash it?", a: "Care instructions to be confirmed. The brand's source does not state a care method, so this page gives none." },
      { q: "How long does shipping take?", a: "Ships from our brand partners, typically 5–11 days. Free shipping on orders over $50." },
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
    colorHex: "To be confirmed",
    collections: ["designer-dog-clothes"],
    sizeGuide: true,
    keyword: "designer dog sweater",
    question: "how to pick the right size",
    specs: [
      { label: "Fabric", value: "To be confirmed" },
      { label: "Sizes", value: "XS, S, M, L, XL" },
      { label: "Colours", value: "Two shown: blue/white, green/yellow (official names to be confirmed)" },
      { label: "Care", value: "To be confirmed" },
      { label: "For", value: "Dogs — breeds to be confirmed" },
    ],

    sizes: [
      { size: "XS", neck: "10.2″", chest: "15.0″", back: "9.6″" },
      { size: "S", neck: "11.0″", chest: "17.3″", back: "11.0″" },
      { size: "M", neck: "11.8″", chest: "18.9″", back: "12.2″" },
      { size: "L", neck: "13.0″", chest: "21.3″", back: "14.0″" },
      { size: "XL", neck: "14.2″", chest: "23.6″", back: "15.7″" },
    ],

    copy: "Most dog knits are cut for a photo, not for a walk — they ride up, bunch at the shoulders, or itch enough that the dog spends the whole time trying to wriggle out. The MMCHOKK striped sweater is photographed on schnauzers and a poodle, in several stripe colourways, and it sits like clothing rather than a costume. Fabric and care to be confirmed.",
    faq: [
      { q: "Is this for dogs or cats?", a: "Dogs. Both photos show a schnauzer. MMCHOKK also makes a sleeveless cat vest, but that is a separate piece and is not this listing." },
      { q: "What is it made of?", a: "To be confirmed. The brand's source copy does not state the fibre, so we don't call it wool, merino or acrylic." },
      { q: "How do I choose a size?", a: "Offered in XS–XL, five sizes, with the brand's own measurements above — converted to inches. Measure chest girth, neck girth and back length, then compare; between two sizes, size up. The table runs from a 15.0″ chest at XS to a 23.6″ chest at XL." },
      { q: "What colours are available?", a: "Several stripe colourways appear across the brand’s photos: blue-and-yellow, green-and-pink, wine-red-and-blue, red-white-and-blue and green. Those are plain colour descriptions, not the brand’s names — official names to be confirmed." },
      { q: "How do I wash it?", a: "Care instructions to be confirmed. Until the brand states them, treat it as a delicate knit: cool wash, lay flat to dry." },
      { q: "How long does shipping take?", a: "Ships from our brand partners, typically 5–11 days. Free shipping on orders over $50." },
      { q: "What's the returns policy?", a: "30 days from delivery, on unused items in their original packaging. Refunds go back to the original payment method." },
    ],
    images: [
      photo("1053272719003", "Schnauzer wearing the blue-and-white striped MMCHOKK dog sweater on yellow steps"),
      photo("1083782938538", "Schnauzer wearing the green-and-yellow striped MMCHOKK dog sweater on a sofa"),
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
    colorName: "To be confirmed",
    colorHex: "To be confirmed",
    sizeGuide: true,
    collections: ["designer-dog-clothes"],
    keyword: "dog hoodie",
    question: "dog clothes for cold weather",
    specs: [
      { label: "Fabric", value: "To be confirmed" },
      { label: "Sizes", value: "To be confirmed" },
      { label: "Colours", value: "Shown in butter yellow with teal trim (name to be confirmed)" },
      { label: "Care", value: "To be confirmed" },
    ],

    sizes: [
      { size: "XS", chest: "15.0″", neck: "13.0″", back: "10.2″" },
      { size: "L", chest: "22.0″", neck: "17.3″", back: "15.7″" },
    ],
    copy: "Most dog hoodies are a human jumper scaled down: the hood flops forward, the hem climbs the ribs on the first walk, and putting it on becomes a wrestling match twice a day. The MMCHOKK hoodie is photographed at home on a poodle — butter-yellow body, teal ribbed trim, printed back panel. Fabric, sizes and care to be confirmed.",
    faq: [
      { q: "Is this for dogs or cats?", a: "Dogs. The verified photo shows a poodle. MMCHOKK also makes a sleeveless cat vest, but that is a separate piece and is not this listing. Whether this hoodie comes in a cat size is to be confirmed." },
      { q: "What is it made of?", a: "To be confirmed. The brand's source copy does not state the fibre, so we don't call it cotton, fleece or terry — including in the old draft, which said \"soft cotton blend\" without a source." },
      { q: "How do I choose a size?", a: "No size chart is published on the verified source — to be confirmed. Measure chest girth, neck girth and back length; between sizes, size up. We won't guess." },
      { q: "What colour is it?", a: "One colourway is shown: a butter-yellow body with teal ribbed trim and a printed back panel. Official colour name to be confirmed." },
      { q: "Does the hood stay up?", a: "In the photo it stands behind the ears. We have no test data on wind or movement, so we make no claim about it staying up — treat the hood as a shape first." },
      { q: "How do I wash it?", a: "Care instructions to be confirmed. The brand's source does not state a wash method, so this page gives none — not even a general one." },
      { q: "How long does shipping take?", a: "Ships from our brand partners, typically 5–11 days. Free shipping on orders over $50." },
    ],
    images: [photo("1083781222289", "Poodle wearing the MMCHOKK butter-yellow dog hoodie with teal trim, sitting on a stool at home")],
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

    copy: "Most step-in harnesses loosen at the chest the moment a dog pulls, then twist sideways until the lead is hanging off one shoulder. The MMCHOKK Cinque Terre harness is an H-cut harness photographed on a shiba inu in blue-and-white stripe — padded at the neck, with a metal D-ring up top and a small charm on the chest. Per-size measurements converted from the brand’s own size chart, shown in inches; fabric and care to be confirmed.",
    faq: [
      { q: "Is this a harness or a collar?", a: "A harness. It runs across the chest and behind the shoulders, so the pull is spread over the body rather than the neck." },
      { q: "Does it come with the leash?", a: "No. The brand sells the harness and the matching leash as two separate pieces on the same listing page. This page is the harness only, at $64.99. The matching leash is ¥190 on the brand’s Taobao store and 47.2″ long — we don’t publish a bundled USD price." },
      { q: "What is the small charm on the chest?", a: "A small charm at the chest, shown in the brand’s own photos. Its material is to be confirmed — we won’t call it crystal, glass or stone until the brand states it." },
      { q: "How do I choose a size?", a: "The brand publishes a chest range per size; we show it in inches. If your dog measures between two sizes, size up. No neck or back measurement is published — to be confirmed." },
      { q: "What is it made of?", a: "To be confirmed. The listing describes padded webbing and a metal D-ring; the exact fibre and hardware spec are not stated, so we don’t guess." },
      { q: "How do I clean it?", a: "Care instructions to be confirmed. Until the brand states them, hand-wash cool and air-dry away from direct heat." },
      { q: "How long does shipping take?", a: "Ships from our brand partners, typically 5–11 days. Free shipping on orders over $50." },
    ],
    images: [
      photo("cinque-terre-harness-3", "A shiba inu lying on a purple cushion wearing the Cinque Terre harness in blue-and-white stripe"),
      photo("cinque-terre-harness-4", "Blue harness worn by a shiba inu on a green sofa"),
      photo("cinque-terre-harness-5", "Green / White harness shown next to the matching leash"),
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

    sizes: [
      { size: "S", chest: "18.1″", neck: "11.8″", back: "10.6″" },
      { size: "M", chest: "20.1″", neck: "13.0″", back: "12.6″" },
    ],
    copy: "Most dog layers are a wrestle to pull over the head, or they bunch at the shoulders the moment the dog moves. The MMCHOKK sleeveless vest is photographed on small dogs in two colourways — purple with green trim, and yellow with purple trim — and every frame is a dog. The brand’s listing carries no cat-worn photo. Fabric, care and official colour names to be confirmed.",
    faq: [
      { q: "Is this for a dog or a cat?", a: "Every photo in the listing shows a dog, so that is what this page shows — small dogs in purple with green trim, and in yellow with purple trim. Whether the brand also sells it as cat wear is to be confirmed; there is no cat-worn shot in the listing to wait for, and we won’t relabel a dog photo." },
      { q: "What is it made of?", a: "To be confirmed. The brand's source copy does not state the fibre, so we don't name one." },
      { q: "What sizes are available?", a: "Two rows are published, in inches only: S (neck 11.8″, chest 18.1″, back 10.6″) and M (neck 13.0″, chest 20.1″, back 12.6″). Every other size is to be confirmed. We publish no centimetre figures." },
      { q: "What colours are available?", a: "One colourway is shown — purple with green trim. Official name to be confirmed." },
      { q: "How do I wash it?", a: "Care instructions to be confirmed. Until the brand states them, we give no wash temperature or cycle." },
      { q: "How long does shipping take?", a: "Ships from our brand partners, typically 5–11 days. Free shipping on orders over $50." },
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
    metaDescription: "Matching tees for you and your dog. One design, two sizes — made for the camera. Designed by MMCHOKK.",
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
    sizeGuide: true,
    collections: ["matching-dog-and-owner-outfits", "designer-dog-clothes"],
    keyword: "matching dog and owner outfits",
    question: "dog and owner matching shirts",
    specs: [
      { label: "For", value: "Dogs — the human version is to be confirmed" },
      { label: "Fabric", value: "To be confirmed" },
      { label: "Sizes", value: "To be confirmed" },
      { label: "Care", value: "To be confirmed" },
    ],

    sizes: [
      { size: "S", chest: "17.3″", neck: "11.0″", back: "To be confirmed" },
      { size: "M", chest: "18.9″", neck: "11.8″", back: "To be confirmed" },
    ],
    copy: "A matching set only works when both halves exist. MMCHOKK's own store shows the dog tee — off-white with blue trim, a blue Ciao Ciao Ciao print — and nothing verified for a human version yet. So this page sells the dog tee and says so. Human version, fabric, sizes and care to be confirmed.",
    faq: [
      { q: "Does this come with a shirt for me?", a: "To be confirmed. The brand's parent listing does show a human version — a man and a woman in the same print beside the dog (photo above). But whether we sell that human tee here, along with its cut and sizes, is unverified, so this listing is the dog version only — not a set." },
      { q: "What does it look like?", a: "One frame: a grey-and-white dog in an off-white tee with blue neck trim and a blue Ciao Ciao Ciao print across the back, small label at the hem. Official colour name to be confirmed." },
      { q: "What is it made of?", a: "To be confirmed. The brand's source does not state the fibre, so we don't call it cotton, jersey or poly." },
      { q: "How do I choose a size?", a: "No size chart is published on the verified source — to be confirmed. Measure chest girth, neck girth and back length; we won't guess a number." },
      { q: "How do I wash it?", a: "Care instructions to be confirmed. The source does not state a wash method, so this page gives none — not even a general one." },
      { q: "Is the print on both sides?", a: "To be confirmed. The single verified photo shows the back print only." },
      { q: "How long does shipping take?", a: "Ships from our brand partners, typically 5–11 days. Free shipping on orders over $50." },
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
        a: "Ships from our brand partners in 5–11 business days. Free over $50.",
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
