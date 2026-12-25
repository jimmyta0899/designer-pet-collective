import type { MetadataRoute } from "next";
import { LISTED_PRODUCTS, collectionHasProducts } from "@/lib/products";
import { COLLECTIONS } from "@/lib/site";
import { POSTS } from "@/lib/blog";

export const dynamic = "force-static";

/** Must stay in sync with the static params in brands/[slug]/page.tsx and pages/[slug]/page.tsx */
const BRAND_SLUGS = ["rowrowland", "mmchokk"];
// gift-guide is an expired seasonal page: kept live but noindex and kept out of the sitemap.
const PAGE_SLUGS = ["shipping", "returns", "size-guide", "about", "contact", "privacy", "terms"];
const LANDING_SLUGS = [
  "buy-slow-feeder-dog-bowl", "buy-dog-bowl-online", "dog-bowl-price", "buy-cat-bowl",
  "cat-bowl-price", "buy-ceramic-pet-bowl", "buy-dog-collar-online", "dog-collar-price",
];

// 2026-12-24: sitewide GuapoPet rename + www.guapopet.com cutover touched every non-post page.
const SITE_UPDATED = "2026-12-24";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.guapopet.com";

  const entry = (path: string, priority: number, lastModified?: string) => ({
    url: `${base}${path}`,
    ...(lastModified ? { lastModified } : {}),
    priority,
  });

  return [
    entry("/", 1.0, SITE_UPDATED),
    // Transactional pages (/cart/, /checkout/, /account/) are noindex and stay out.
    entry("/blogs/guides/", 0.6, SITE_UPDATED),
    entry("/faq/", 0.5, SITE_UPDATED),
    ...LISTED_PRODUCTS.map((p) => entry(`/products/${p.slug}/`, 0.8, SITE_UPDATED)),
    ...COLLECTIONS.filter((c) => collectionHasProducts(c.slug)).map((c) => entry(`/collections/${c.slug}/`, 0.7, SITE_UPDATED)),
    ...BRAND_SLUGS.map((b) => entry(`/brands/${b}/`, 0.7, SITE_UPDATED)),
    ...POSTS.map((p) => entry(`/blogs/guides/${p.slug}/`, 0.5, p.date)),
    ...PAGE_SLUGS.map((p) => entry(`/pages/${p}/`, 0.4, SITE_UPDATED)),
    ...LANDING_SLUGS.map((p) => entry(`/${p}/`, 0.6, SITE_UPDATED)),
  ];
}
