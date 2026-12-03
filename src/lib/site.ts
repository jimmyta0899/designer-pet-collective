export const SITE = {
  name: "THE COMPLEXION",
  tagline: "Two designer brands, now in the US.",
  description:
    "A curated store for RowRowland landform feeding bowls and MMCHOKK designer pet fashion. Feed + fashion, one store. Design first.",
  url: "https://thecomplexion.com",
  currency: "USD",
  freeShippingThreshold: 50,
  shipsFrom: "Delivery typically takes 2–4 weeks. Tracking provided once shipped.",
} as const;

export const NAV = [
  { label: "RowRowland", href: "/brands/rowrowland" },
  { label: "MMCHOKK", href: "/brands/mmchokk" },
  { label: "Shop by Pet", href: "/collections/designer-dog-bowls" },
  { label: "Journal", href: "/blogs/guides" },
] as const;

export const COLLECTIONS = [
  { slug: "designer-dog-bowls", title: "Designer Dog Bowls", intro: "Sculptural feeding bowls designed like landscape. Ceramic, magnetic, made to sit in your home — not under the counter.", metaTitle: "Designer Dog Bowls — Sculptural | THE COMPLEXION", metaDescription: "Sculptural feeding bowls designed like landscape. Ceramic, magnetic, made to sit in your home." },
  { slug: "slow-feeder-bowls", title: "Slow Feeder Bowls", intro: "Slow down fast eaters with structure, not gimmicks. Cone-shaped and ripple surfaces that make every bite last.", metaTitle: "Slow Feeder Bowls — Ceramic | THE COMPLEXION", metaDescription: "Slow-feeder bowls that slow fast eaters with structure, not gimmicks. Ceramic, whisker-friendly, magnetic." },
  { slug: "crystal-dog-collars", title: "Crystal Dog Collars", intro: "Hand-set European crystal. The one people ask about at the dog park. Sparkle that actually holds.", metaTitle: "Crystal Dog Collars — Luxury, Hand-Set | THE COMPLEXION", metaDescription: "Hand-set European crystal dog collars. PETA-certified, designer-made, reachable prices." },
  { slug: "designer-dog-clothes", title: "Designer Dog Clothes", intro: "Pet fashion, designed to be noticed. Knitwear, outerwear and cold-weather pieces with a designer's eye." },
  { slug: "matching-sets", title: "Matching Sets", intro: "Perfectly paired — one print, two sizes, worn together. Matching outfits for you and your dog, bought as a set.", metaTitle: "Matching Sets — Perfectly Paired | THE COMPLEXION", metaDescription: "Perfectly paired matching outfits for you and your dog. One print, two sizes, one click — a human tee and a dog tee in a single set." },
  { slug: "matching-dog-and-owner-outfits", title: "Matching Dog & Owner", intro: "Match your best friend. One for you, one for them, same design — made for the camera.", metaTitle: "Matching Dog & Owner Outfits | THE COMPLEXION", metaDescription: "Matching outfits for you and your dog. One design, two sizes — made for the camera." },
  { slug: "designer-dog-collars", title: "Designer Dog Collars & Leashes", intro: "Jacquard webbing, crystal, no-pull harnesses. Walk wear that looks like it was designed — because it was." },
  { slug: "designer-dog-leashes", title: "Designer Leashes", intro: "The other half of the set. Jacquard, striped, anti-pull webbing with hardware that holds." },
  { slug: "designer-bags", title: "Designer Bags", intro: "Banana, Piano, Studded. MMCHOKK's bag line, made for people who carry their pet's aesthetic with them." },
  { slug: "pet-jewelry", title: "Pet Jewelry", intro: "Crystal charms, pendants and earrings. Detachable pieces that work on a collar or on you." },
] as const;

export type CollectionSlug = (typeof COLLECTIONS)[number]["slug"];
