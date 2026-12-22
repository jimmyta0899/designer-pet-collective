import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import CollectionBrowser from "@/components/CollectionBrowser";
import { COLLECTIONS } from "@/lib/site";
import { anyByCollection, collectionHasProducts, getAnyProduct } from "@/lib/products";
import { imgDims } from "@/lib/image-dims";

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

const COLLECTION_HERO: Record<string, { h1: string; first: string }> = {
  "designer-dog-bowls": {
    h1: "Dog Bowls That Stay Put \u2014 For Dogs That Push, Slide, or Tip Their Bowl",
    first: "If your dog pushes the bowl across the floor, first check what is moving: the bowl on a slick floor, the whole mat, or the dog\u2019s eating posture. Magnetic locking fixes the first on compatible floors. A heavier base or shallow slow-feeder structure may fix the second.",
  },
  "slow-feeder-bowls": {
    h1: "Slow Feeders for Fast Eaters & Flat-Faced Dogs \u2014 What Actually Slows Eating",
    first: "Deep mazes strand food for Pugs, French Bulldogs, and Boston Terriers. Shallow wide channels with rounded ridges slow eating without blocking reach. If your dog gives up halfway through a meal, the bowl is too hard.",
  },
  "designer-dog-collars": {
    h1: "Vegan Leather Dog Collars \u2014 What \u201cVegan Leather\u201d Means for Daily Wear",
    first: "PU + pineapple fiber, inset hardware instead of glue, and a plain-language breakdown of where vegan leather holds up and where it fails. Not for dogs that chew collars.",
  },
  "designer-cat-bowls": {
    h1: "Whisker-Friendly & Flat-Faced Cat Bowls \u2014 What Bowl Shape Changes",
    first: "Wide, shallow bowls reduce rim-to-whisker contact and make food easier to reach for flat-faced cats. Whether \u201cwhisker fatigue\u201d is a distinct condition is still debated; the ergonomic case for bowl shape does not depend on that debate.",
  },
};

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
  // FAQPage structured data — reuses the visible aboutH/aboutP Q&A block
  // already rendered on this page (~lines 91-92). No copy is added or changed.
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [{
      "@type": "Question",
      name: c.aboutH,
      acceptedAnswer: { "@type": "Answer", text: c.aboutP },
    }],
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
        <h1 className="display text-6xl mb-5">{COLLECTION_HERO[slug]?.h1 ?? c.title}</h1>
        <p className="max-w-2xl mx-auto" style={{ color: "var(--stone)" }}>{COLLECTION_HERO[slug]?.first ?? c.intro}</p>
        {slug === "designer-dog-bowls" && (
          <div className="max-w-4xl mx-auto mt-10 text-left">
            <h2 className="display text-3xl mb-5">Four bowls, four eating problems.</h2>
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b hairline text-left">
                  <th className="py-3">Bowl</th><th>For</th><th>Capacity</th><th>Dimensions</th><th>Shape</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { slug: "wind-erosion-slow-feeder-dog-bowl", label: "Wind Erosion" },
                  { slug: "volcano-dog-bowl", label: "Volcano" },
                  { slug: "giant-rock-cat-bowl", label: "Giant Rock" },
                  { slug: "lake-slow-feeder-cat-bowl", label: "Lake" },
                ].map((b) => {
                  const p = getAnyProduct(b.slug);
                  const spec = (label: string) => p?.specs?.find((x: any) => x.label === label)?.value ?? "—";
                  return (
                    <tr key={b.slug} className="border-b hairline">
                      <td className="py-3"><Link href={`/products/${b.slug}/`} className="underline underline-offset-4">{b.label}</Link></td>
                      <td className="py-3">{spec("For")}</td>
                      <td className="py-3">{p?.capacity ?? spec("Capacity")}</td>
                      <td className="py-3">{p?.dimensions ?? spec("Dimensions")}</td>
                      <td className="py-3">{spec("Shape")}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <p className="text-xs mt-3" style={{ color: "var(--stone)" }}>
              Values are the published spec sheet for each bowl. Where a spec is not published, the cell shows a dash rather than an estimate.
            </p>
          </div>
        )}
      </section>

      {/* Filters + product grid (Brand / Price / Sort all functional) */}
      <CollectionBrowser products={products} />

      {slug === "slow-feeder-bowls" && products.length > 0 && (
        <div className="content-wrap pb-4">
          <div className="p-10 grid md:grid-cols-2 gap-8 items-center" style={{ background: "var(--sand)" }}>
            <div>
              <div className="micro-label mb-3">Editor&apos;s note</div>
              <h2 className="display text-3xl mb-4">Why Does Shape Beat Gadgets in a Slow Feeder Bowl?</h2>
              <p className="text-sm mb-5" style={{ color: "var(--stone)" }}>Because the slowing comes from geometry, and geometry has no parts to lose, jam or chew. A slow feeder works because its shape makes a dog work for each bite: cone ridges, ripple surfaces, and a base that stays put. There is no insert to remove, no timer, no moving mechanism that a determined dog can defeat on the second meal.
Look at what the shape is doing. Cone ridges divide the basin into channels, so food sits in narrow runs between raised points and the dog has to trace each run with its tongue instead of sweeping a mouthful forward. A ripple surface does the opposite in the same spirit: it spreads the food thin across shallow waves, so a single pass yields very little. Both are the same idea at different scales, and both keep working after a hundred washes because the structure is the bowl.
Gadgets fail for a duller reason. Anything that sits loose inside a bowl can be lifted out, pushed aside or chewed, and anything with a joint collects food in the joint. A dog that has learned to flip an insert has effectively been given a flat bowl again. A moulded interior cannot be flipped.
The base belongs to the same argument. A bowl that moves while the dog works cancels the ridges, because the dog spends the meal repositioning rather than eating. Seating the bowl on a magnetic base keeps the pattern where it was designed to be, which is the quiet half of the engineering.
This is also why the shape has to suit the dog. A deep cone in front of a flat-faced dog is a gadget in the bad sense: it looks like a solution and functions as an obstacle. The whisker-friendly opening exists so the animal can actually reach the channels it is being asked to work.
If you want to understand what to look for and why, the guide covers the shapes in more detail. Start with the interior, then the base, then the colour.</p>
              <Link href="/blogs/guides/slow-feeder-bowl-for-fast-eating-dogs" className="text-sm underline underline-offset-4">Read the guide →</Link>
            </div>
            <div className="aspect-[16/10] overflow-hidden">
              <img {...imgDims(products[0].images[0].src)} src={products[0].images[0].src} alt={`${products[0].name} detail`} loading="lazy" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      )}

      <section className="content-wrap pb-12 md:pb-16">

        {/* Collection description — under 200 words, keyword planted */}
        <Reveal>
          <div className="max-w-2xl mx-auto mt-20 text-center">
            <h2 className="display text-3xl mb-5">{c.aboutH}</h2>
            <p style={{ color: "var(--stone)" }}>{c.aboutP}</p>
          </div>
        </Reveal>

        {/* Related collections — only ones that actually have pieces */}
        <div className="mt-16 pt-10 border-t hairline">
          <div className="micro-label mb-5">Keep looking</div>
          <div className="flex flex-wrap gap-x-8 gap-y-3">
            {COLLECTIONS.filter((x) => x.slug !== slug && collectionHasProducts(x.slug)).map((x) => (
              <Link key={x.slug} href={`/collections/${x.slug}`} className="display text-2xl hover:underline">{x.title}</Link>
            ))}
          </div>
        </div>
      </section>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemList) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </>
  );
}
