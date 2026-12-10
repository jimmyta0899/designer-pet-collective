import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import BrandFilm from "@/components/BrandFilm";
import Reveal from "@/components/Reveal";
import ManifestoCarousel from "@/components/ManifestoCarousel";
import UseSteps from "@/components/UseSteps";
import UsageFilm from "@/components/UsageFilm";
import MagneticSquares from "@/components/MagneticSquares";
import EventRail from "@/components/EventRail";
import { asset } from "@/lib/assets";
import { GALLERY } from "@/lib/gallery";

const BRANDS = {
  rowrowland: {
    name: "RowRowland",
    label: "Eat · Landform Series",
    line: "Sculptural feeding bowls, designed like landscape.",
    story: [
      "Designer Wang Yuan looked at the land — lakes, volcanoes, giant rock, wind erosion — and asked what a dog bowl could look like if it belonged in a home, not under a counter.",
      "The result is the Landform Series: food-grade ceramic pieces shaped like terrain, all snapping onto one magnetic base. One bowl or four. A slow feeder or a wide, whisker-safe plate. Reconfigure it whenever you like.",
      "The brand has been recognised by Pentawards, and its landform bowls are the bestsellers in its own right. This is their first collection in the US.",
    ],
    series: "Landform Series",
    metaTitle: "RowRowland — Magnetic Landform Pet Bowls | THE COMPLEXION",
    metaDescription: "RowRowland designs magnetic landform pet bowls — Lake, Volcano, Boulder, Wind Erosion — by Wang Yuan. One base, swap the bowl.",
  },
  mmchokk: {
    name: "MMCHOKK",
    label: "Wear · Pet Fashion",
    line: "Pet fashion, designed to be noticed.",
    story: [
      "MMCHOKK treats pets the way a fashion house treats a muse. Knitwear, outerwear, European crystal and the three coastal colours of Cinque Terre — each piece built to be seen and photographed.",
      "The through-line is the human-pet connection: matching tees, matching collars and charms, the couple's-shirt logic applied to the person and their dog.",
      "A new brand with a clear point of view. Now in the US for the first time.",
      "The European Crystal Collar is a PETA-certified dog collar: vegan, with no animal materials, and the crystal is set by hand.",
    ],
    series: "Pet Fashion",
    metaTitle: "MMCHOKK — PETA-Certified Pet Fashion | THE COMPLEXION",
    metaDescription: "MMCHOKK is a PETA-certified designer pet-fashion brand by Patrick Kong. Crystal collars, matching human-pet outfits, biodegradable PU.",
  },
} as const;

export function generateStaticParams() {
  return Object.keys(BRANDS).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const b = BRANDS[slug as keyof typeof BRANDS];
  if (!b) return {};
  const meta = b as { metaTitle?: string; metaDescription?: string };
  return {
    title: { absolute: meta.metaTitle ?? `${b.name} | THE COMPLEXION` },
    description: meta.metaDescription ?? b.line,
    alternates: { canonical: `/brands/${slug}/` },
  };
}

export default async function BrandPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const b = BRANDS[slug as keyof typeof BRANDS];
  if (!b) notFound();
  const { anyByBrand } = await import("@/lib/products");
  // Show only SKUs with real photography; early illustrated placeholders stay off the brand page.
  const products = anyByBrand(b.name).filter((p) => /\.(webp|jpg|png)$/i.test(p.images[0]?.src ?? ""));

  const base = "https://thecomplexion.com";
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${base}/` },
      { "@type": "ListItem", position: 2, name: b.name, item: `${base}/brands/${slug}/` },
    ],
  };

  return (
    <>
      {slug === "rowrowland" ? (
        <>
        <section className="on-dark relative overflow-hidden" style={{ background: "var(--espresso)" }}>
          <div className="content-wrap grid lg:grid-cols-[1fr_0.84fr] items-center gap-10 lg:gap-14 py-10 lg:py-20">
            <div>
              <div className="micro-label mb-5" style={{ color: "var(--brass)" }}>{b.label}</div>
              <h1 className="display text-5xl sm:text-6xl lg:text-7xl mb-4 lg:mb-5" style={{ color: "var(--bone)" }}>{b.name}</h1>
              <p className="display text-xl lg:text-2xl mb-6 lg:mb-8" style={{ color: "rgba(247,243,236,0.7)" }}>{b.line}</p>
              <div className="flex flex-wrap items-center gap-4 lg:gap-6">
                <a href="#products" className="btn-ink">Shop the series</a>
                <a href="#film" className="text-[11px] tracking-[0.24em] uppercase pb-1"
                   style={{ color: "rgba(247,243,236,0.72)", borderBottom: "1px solid rgba(247,243,236,0.3)" }}>
                  Watch the film
                </a>
              </div>
              <dl className="mt-8 lg:mt-12 grid grid-cols-3 gap-4 lg:gap-6 max-w-md">
                {[["Origin", "Hangzhou, CN"], ["Award", "Pentawards"], ["Modules", "Magnetic, 1 base"]].map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-[9px] tracking-[0.22em] uppercase mb-2" style={{ color: "rgba(247,243,236,0.42)" }}>{k}</dt>
                    <dd className="text-xs" style={{ color: "rgba(247,243,236,0.82)" }}>{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div id="film" className="scroll-mt-28">
              <BrandFilm
                poster="/videos/rowrowland-film-poster.jpg"
                src="/videos/rowrowland-film.mp4"
                srcSmall="/videos/rowrowland-film-720.mp4"
                label="The film · 57 sec"
              />
            </div>
          </div>
        </section>
        <MagneticSquares />
        </>
      ) : (
      <section className="relative overflow-hidden" style={{ background: "var(--sand)" }}>
        <div className="content-wrap grid md:grid-cols-2 items-center gap-12 py-20">
          <div>
            <div className="micro-label mb-5">{b.label}</div>
            <h1 className="display text-7xl mb-5">{b.name}</h1>
            <p className="display text-2xl mb-8" style={{ color: "var(--stone)" }}>{b.line}</p>
            <a href="#products" className="btn-ink">Shop {b.name}</a>
          </div>
          <div className="aspect-[4/5] max-h-[560px]">
            <img src={slug === "rowrowland" ? asset("/products/lake-1.webp") : asset("/products/crystal-collar-golden-retriever.webp")}
              alt={`${b.name} signature piece`} className="w-full h-full object-cover" style={{ background: "var(--paper)" }} />
          </div>
        </div>
      </section>
      )}

      <section className="content-wrap section">
        <Reveal>
          <div className="max-w-2xl mx-auto">
            <div className="micro-label mb-5 text-center">The story</div>
            {b.story.map((p, i) => <p key={i} className={`text-lg mb-6 ${i === 0 ? "display text-2xl" : ""}`} style={{ color: i === 0 ? "var(--ink)" : "var(--stone)" }}>{p}</p>)}
          </div>
        </Reveal>
      </section>

      <section id="products" className="content-wrap pb-8">
        <div className="flex items-end justify-between mb-8">
          <h2 className="display text-4xl">The full line</h2>
          <span className="micro-label">{products.length} pieces</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-5 gap-y-10">
          {products.map((p, i) => <ProductCard key={p.slug} product={p} index={i} />)}
        </div>
      </section>

      {slug === "rowrowland" && (
        <>
          <Reveal>
            <section className="content-wrap section-sm">
              <ManifestoCarousel images={GALLERY.manifesto} />
            </section>
          </Reveal>

          <Reveal>
            <section className="content-wrap section-sm border-t hairline">
              <UseSteps />
            </section>
          </Reveal>

          {slug === "rowrowland" && (
            <Reveal>
              <section className="content-wrap section-sm border-t hairline" id="usage-film">
                <UsageFilm label="How to use · 91 sec" />
              </section>
            </Reveal>
          )}

          <Reveal>
            <section className="content-wrap section-sm">
              <EventRail
                images={GALLERY.packaging}
                eyebrow="Object study"
                title="Packaging & objects"
                captions={["The box, opened", "Objects at rest", "Form and finish", "A considered set"]}
              />
            </section>
          </Reveal>

          <Reveal>
            <section className="content-wrap section-sm border-t hairline">
              <EventRail
                images={GALLERY.events}
                eyebrow="In the field"
                title="Out in the world"
                captions={["Energy Island, 2026", "In good company", "On the road", "A shared table"]}
              />
            </section>
          </Reveal>

          <Reveal>
            <section className="content-wrap section-sm border-t hairline">
              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
                <div className="max-w-xl">
                  <div className="micro-label" style={{ color: "var(--brass)" }}>Field note · 01</div>
                  <h2 className="display text-4xl sm:text-5xl mt-4 mb-4">A day on Energy Island.</h2>
                  <p style={{ color: "var(--stone)" }}>
                    RowRowland meets lululemon on the water. The story behind the collaboration, the pieces and the people.
                  </p>
                </div>
                <Link href="/blogs/guides/energy-island-with-lululemon/" className="btn-ink shrink-0">
                  Read the field note →
                </Link>
              </div>
            </section>
          </Reveal>
        </>
      )}

      <section id="products" className="content-wrap pb-8">
        <div className="flex items-end justify-between mb-8">
          <h2 className="display text-4xl">The full line</h2>
          <span className="micro-label">{products.length} pieces</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-5 gap-y-10">
          {products.map((p, i) => <ProductCard key={p.slug} product={p} index={i} />)}
        </div>
      </section>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
    </>
  );
}
