export const SITE = {
  name: "THE COMPLEXION",
  tagline: "Two designer brands, now in the US.",
  description:
    "A curated store for RowRowland landform feeding bowls and MMCHOKK designer pet fashion. Feed + fashion, one store. Design first.",
  url: "https://thecomplexion.com",
  currency: "USD",
  freeShippingThreshold: 89,
  shipsFrom: "Delivery typically takes 2–4 weeks. Tracking provided once shipped.",
} as const;

/** The nine primary keywords, one assigned to each money page.
 *  They appear in that page's title, meta and body once or twice — never stuffed. */
export const KEYWORDS = {
  home: "designer pet goods",
  dogBowls: "designer dog bowls",
  slowFeeder: "slow feeder dog bowl",
  crystalCollar: "crystal dog collar",
  dogClothes: "designer dog clothes",
  matchingOutfits: "matching dog and owner outfits",
  magneticBowl: "magnetic dog bowl",
  whiskerBowl: "whisker-friendly cat bowl",
  bowlSet: "magnetic dog bowl set",
} as const;

export const NAV = [
  { label: "RowRowland", href: "/brands/rowrowland" },
  { label: "MMCHOKK", href: "/brands/mmchokk" },
  { label: "Shop by Pet", href: "/collections/designer-dog-bowls" },
  { label: "Journal", href: "/blogs/guides" },
] as const;

export const COLLECTIONS = [
  { slug: "designer-dog-bowls", title: "Designer Dog Bowls", intro: "Sculptural designer dog bowls shaped like landscape. Magnetic, slow-feeder and whisker-friendly. Bowls from $79.99.", metaTitle: "Designer Dog Bowls — Magnetic, Sculptural | THE COMPLEXION", metaDescription: "Designer dog bowls in sculptural landform shapes. Magnetic bases, slow-feeder ridges, whisker-friendly. Bowls from $79.99." },
  { slug: "slow-feeder-bowls", title: "Slow Feeder Bowls", intro: "Slow feeder dog bowls that slow fast eaters with structure, not gimmicks. Cone-shaped and ripple surfaces that make every bite last.", metaTitle: "Slow Feeder Dog Bowls — Magnetic | THE COMPLEXION", metaDescription: "Slow feeder dog bowls that slow fast eaters with structure, not gimmicks. Magnetic, whisker-friendly, from $79.99. RowRowland." },
  { slug: "crystal-dog-collars", title: "Crystal Dog Collars", intro: "Crystal dog collars with hand-set European crystal. The one people ask about at the dog park. Sparkle that actually holds.", metaTitle: "Crystal Dog Collars — Hand-Set, Luxury | THE COMPLEXION", metaDescription: "Crystal dog collars with hand-set European crystal. PETA-certified, designer-made, from $79.99. MMCHOKK, now in the US." },
  { slug: "designer-dog-clothes", title: "Designer Dog Clothes", intro: "Designer dog clothes, designed to be noticed. Knitwear, outerwear and cold-weather pieces with a designer's eye.", metaTitle: "Designer Dog Clothes — Knitwear | THE COMPLEXION", metaDescription: "Designer dog clothes from MMCHOKK: knitwear, hoodies, sweaters and outerwear. PETA-certified, made to be noticed." },
  { slug: "matching-sets", title: "Matching Sets", intro: "Perfectly paired — one print, two sizes, worn together. Matching dog and owner outfits, bought as a set.", metaTitle: "Matching Dog and Owner Outfits — Sets | THE COMPLEXION", metaDescription: "Matching dog and owner outfits: one print, two sizes. A human tee and a dog tee in one set, $99.98. Designed by MMCHOKK." },
  { slug: "matching-dog-and-owner-outfits", title: "Matching Dog & Owner", intro: "Match your best friend. One for you, one for them, same design — made for the camera.", metaTitle: "Matching Dog & Owner Outfits | THE COMPLEXION", metaDescription: "Matching dog and owner outfits. One design, two sizes — made for the camera." },
  { slug: "designer-dog-collars", title: "Designer Dog Collars & Leashes", intro: "Jacquard webbing, crystal, no-pull harnesses. Walk wear that looks like it was designed — because it was." },
  { slug: "designer-dog-leashes", title: "Designer Leashes", intro: "The other half of the set. Jacquard, striped, anti-pull webbing with hardware that holds." },
  { slug: "designer-bags", title: "Designer Bags", intro: "Banana, Piano, Studded. MMCHOKK's bag line, made for people who carry their pet's aesthetic with them." },
  { slug: "pet-jewelry", title: "Pet Jewelry", intro: "Crystal charms, pendants and earrings. Detachable pieces that work on a collar or on you." },
] as const;

export type CollectionSlug = (typeof COLLECTIONS)[number]["slug"];
