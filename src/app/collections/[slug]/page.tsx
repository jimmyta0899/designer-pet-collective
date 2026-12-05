import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import { COLLECTIONS } from "@/lib/site";
import { anyByCollection } from "@/lib/products";

export function generateStaticParams() {
  return COLLECTIONS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = COLLECTIONS.find((x) => x.slug === slug);
  if (!c) return {};
  // metaTitle/metaDescription are optional (only the four SEO-targeted
  // collections carry them); fall back to the display title/intro.
  const meta = c as { metaTitle?: string; metaDescription?: string };
  return {
    title: { absolute: meta.metaTitle ?? `${c.title} | THE COMPLEXION` },
    description: meta.metaDescription ?? c.intro,
    alternates: { canonical: `/collections/${c.slug}/` },
  };
}

export default async function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = COLLECTIONS.find((x) => x.slug === slug);
  if (!c) notFound();
  const products = anyByCollection(slug);
  const base = "https://thecomplexion.com";
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${base}/` },
      { "@type": "ListItem", position: 2, name: c.title, item: `${base}/collections/${slug}/` },
    ],
  };
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: c.title,
    itemListElement: products.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${base}/products/${p.slug}/`,
      name: p.name,
    })),
  };

  return (
    <>
      {/* Collection header */}
      <section className="content-wrap pt-16 pb-10 text-center">
        <div className="micro-label mb-4">Collection · {products.length} pieces</div>
        <h1 className="display text-6xl mb-5">{c.title}</h1>
        <p className="max-w-2xl mx-auto" style={{ color: "var(--stone)" }}>{c.intro}</p>
      </section>

      {/* Sticky filter bar — collapsed to one line of text */}
      <div className="sticky top-16 z-30 border-y hairline" style={{ background: "var(--bone)" }}>
        <div className="content-wrap flex items-center justify-between py-3 text-[13px]">
          <div className="flex gap-6">
            <span className="cursor-pointer hover:opacity-60">Brand ▾</span>
            <span className="cursor-pointer hover:opacity-60">Dog / Cat ▾</span>
            <span className="cursor-pointer hover:opacity-60">Price ▾</span>
          </div>
          <span className="cursor-pointer hover:opacity-60">Sort: Featured ▾</span>
        </div>
      </div>

      {/* Product grid + editorial cell */}
      <section className="content-wrap py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-5 gap-y-10">
          {products.map((p, i) => (
            <div key={p.slug}>
              <ProductCard product={p} index={i} />
              {/* Editorial cell after the first product — only on the collection
                  whose guide it actually talks about, otherwise every collection
                  inherits a slow-feeder essay. */}
              {i === 0 && slug === "slow-feeder-bowls" && (
                <div className="col-span-1 md:col-span-3 my-4 p-10 grid md:grid-cols-2 gap-8 items-center"
                  style={{ background: "var(--sand)" }}>
                  <div>
                    <div className="micro-label mb-3">Editor's note</div>
                    <h2 className="display text-3xl mb-4">Structure, not gimmicks.</h2>
                    <p className="text-sm mb-5" style={{ color: "var(--stone)" }}>
                      A slow feeder works because its shape makes a dog work for each bite — cone ridges,
                      ripple surfaces, a base that stays put. We'll show you what to look for and why.
                    </p>
                    <Link href="/blogs/guides/slow-feeder-bowl-for-fast-eating-dogs" className="text-sm underline underline-offset-4">Read the guide →</Link>
                  </div>
                  <div className="aspect-[16/10] overflow-hidden">
                    <img src={p.images[0].src} alt={`${p.name} detail`} loading="lazy" className="w-full h-full object-cover" />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Collection description — under 200 words, keyword planted */}
        <Reveal>
          <div className="max-w-2xl mx-auto mt-20 text-center">
            <h2 className="display text-3xl mb-5">About {c.title}</h2>
            <p style={{ color: "var(--stone)" }}>{c.intro} Every piece here is chosen from two real designer
              brands — RowRowland and MMCHOKK — with official stores and a design point of view. Delivery typically takes 2–4 weeks. Tracking provided once shipped. Design first, always.</p>
          </div>
        </Reveal>

        {/* Related collections */}
        <div className="mt-16 pt-10 border-t hairline">
          <div className="micro-label mb-5">Keep looking</div>
          <div className="flex flex-wrap gap-x-8 gap-y-3">
            {COLLECTIONS.filter((x) => x.slug !== slug).map((x) => (
              <Link key={x.slug} href={`/collections/${x.slug}`} className="display text-2xl hover:underline">{x.title}</Link>
            ))}
          </div>
        </div>
      </section>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemList) }} />
    </>
  );
}
