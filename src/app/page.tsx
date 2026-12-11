import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import ProductCard from "@/components/ProductCard";
import HolidayGifts from "@/components/HolidayGifts";
import MagneticSquares from "@/components/MagneticSquares";
import { ALL_PRODUCTS } from "@/lib/products";
import { asset } from "@/lib/assets";

const bestsellers = [
  "wind-erosion-slow-feeder-dog-bowl",
  "european-crystal-dog-collar",
  "cinque-terre-dog-harness",
  "lake-slow-feeder-cat-bowl",
  "matching-dog-and-owner-tee",
].map((s) => ALL_PRODUCTS.find((p) => p.slug === s)!).filter(Boolean);

const journal = [
  { cat: "FEEDING", title: "How to Slow Down a Dog That Eats Too Fast", slug: "how-to-slow-down-a-dog-that-eats-too-fast" },
  { cat: "FIT", title: "How to Measure Your Dog for Clothes", slug: "how-to-measure-your-dog-for-clothes" },
  { cat: "STYLE", title: "Matching Dog and Owner Outfits, Without Looking Silly", slug: "matching-dog-and-owner-outfits" },
];

export const metadata: Metadata = {
  title: { absolute: "Designer Pet Goods — RowRowland & MMCHOKK | THE COMPLEXION" },
  description:
    "Designer pet goods from two brands, now in the US. RowRowland magnetic bowls and MMCHOKK pet fashion — crystal, matching outfits. Feed + fashion.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      {/* 1 · HERO — one button only, no brand ultimatum */}
      <section className="relative overflow-hidden" style={{ background: "var(--sand)" }}>
        <div className="content-wrap grid md:grid-cols-2 items-center gap-12 py-24 md:py-32">
          <div className="max-w-xl">
            <div className="micro-label mb-6">The designs your pet deserves</div>
            <h1 className="display text-6xl md:text-7xl leading-[1.02] mb-6">
              Feed well.<br />Dress well.<br /><em className="italic">Look like you.</em>
            </h1>
            <p className="text-base md:text-lg mb-9 max-w-md" style={{ color: "var(--stone)" }}>
              Designer pet goods — RowRowland landform feeding bowls and MMCHOKK crystal collars,
              harnesses and matching human-pet outfits. One store, now in the US.
            </p>
            <Link href="/collections/designer-dog-bowls" className="btn-ink">Shop the Collection</Link>
            <p className="micro-label mt-6">Free shipping on 2+ items over $89</p>
          </div>
          <div className="relative aspect-[4/5] max-h-[620px]">
            <img src={asset("/products/volcano-1.webp")} alt="RowRowland official product photo — green Volcano slow-feeder bowl on its square magnetic base, white background"
              loading="eager" fetchPriority="high" className="w-full h-full object-cover" style={{ background: "var(--paper)" }} />
          </div>
        </div>
      </section>

      {/* 2 · THE FOUR LANDFORMS — first product shelf on the page, in order */}
      <section className="content-wrap section-sm">
        <div className="flex items-end justify-between mb-8">
          <div>
            <div className="micro-label mb-2">RowRowland · Landform Series</div>
            <h2 className="display text-4xl">Four bowls. One base.</h2>
          </div>
          <Link href="/collections/designer-dog-bowls" className="text-sm underline underline-offset-4">Shop all bowls</Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {["wind-erosion-slow-feeder-dog-bowl", "giant-rock-cat-bowl", "volcano-dog-bowl", "lake-slow-feeder-cat-bowl"].map(
            (s, i) => {
              const p = ALL_PRODUCTS.find((x) => x.slug === s);
              return p ? <ProductCard key={s} product={p} index={i} /> : null;
            },
          )}
        </div>
      </section>

      {/* 2b · PRESS — only outlets we can link to. RowRowland's Pentawards
          feature has no verifiable URL yet, so it is left out rather than
          claimed without a source. */}
      <section className="content-wrap pb-10">
        <div className="flex flex-wrap items-baseline gap-x-8 gap-y-3 border-t hairline pt-6">
          <span className="micro-label">In the press</span>
          <p className="text-sm" style={{ color: "var(--stone)" }}>
            MMCHOKK — featured in{" "}
            <a className="underline underline-offset-4" href="https://chinagrazia.com/article/177386.html" rel="noopener noreferrer" target="_blank">Grazia</a>{" "}
            and{" "}
            <a className="underline underline-offset-4" href="https://m.ellechina.com/elleone/1/1304/0a48dbafb29a210dcce37b9e3558202d" rel="noopener noreferrer" target="_blank">ELLE</a>.
          </p>
        </div>
      </section>

      {/* 3 · Magnetic Squares — the design philosophy behind the whole line */}
      <MagneticSquares />

      {/* 3 · Bento brand entries + bestseller */}
      <section className="content-wrap py-16 md:py-24">
        <div className="grid md:grid-cols-4 gap-4">
          <Link href="/brands/rowrowland" className="group relative aspect-[4/3] md:aspect-[3/4] overflow-hidden md:col-span-1"
            style={{ background: "var(--sand)" }}>
            <img src={asset("/products/lake-1.webp")} alt="RowRowland landform bowls"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
            <div className="absolute inset-x-0 bottom-0 flex flex-col p-6" style={{ background: "rgba(28,26,23,.55)" }}>
              <div className="text-[11px] uppercase tracking-[0.16em] text-white/80">Eat · LANDFORM SERIES</div>
              <div className="display text-3xl text-white">RowRowland</div>
            </div>
          </Link>
          <Link href="/brands/mmchokk" className="group relative aspect-[4/3] md:aspect-[3/4] overflow-hidden md:col-span-1"
            style={{ background: "var(--sand)" }}>
            <img src={asset("/products/crystal-collar-golden-retriever.webp")} alt="MMCHOKK pet fashion"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
            <div className="absolute inset-x-0 bottom-0 flex flex-col p-6" style={{ background: "rgba(28,26,23,.55)" }}>
              <div className="text-[11px] uppercase tracking-[0.16em] text-white/80">Wear · PET FASHION</div>
              <div className="display text-3xl text-white">MMCHOKK</div>
            </div>
          </Link>
          <div className="md:col-span-2 grid grid-rows-2 gap-4">
            <Link href="/products/wind-erosion-slow-feeder-dog-bowl" className="group flex items-center gap-6 p-6 overflow-hidden"
              style={{ background: "var(--paper)" }}>
              <img src={asset("/products/wind-erosion-1.webp")} alt="Wind Erosion slow feeder bowl"
                className="h-full w-32 object-cover transition-transform duration-500 group-hover:scale-105" />
              <div>
                <div className="micro-label mb-1">Bestseller</div>
                <div className="display text-2xl">Magnetic Wind Erosion Bowl</div>
                <p className="text-sm mt-1" style={{ color: "var(--stone)" }}>The slow feeder that looks like art.</p>
                <p className="mt-2">$79.99</p>
              </div>
            </Link>
            <Link href="/brands/rowrowland" className="group flex items-center justify-between p-8"
              style={{ background: "var(--sand)" }}>
              <div>
                <div className="micro-label mb-1">The idea</div>
                <div className="display text-2xl">One base. Four landforms. Endless sets.</div>
              </div>
              <span className="display text-4xl transition-transform group-hover:translate-x-2">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 3 · BESTSELLERS */}
      <Reveal>
        <section className="content-wrap section-sm">
          <div className="flex items-end justify-between mb-8">
            <div>
              <div className="micro-label mb-2">Most loved</div>
              <h2 className="display text-4xl">Bestsellers</h2>
            </div>
            <Link href="/collections/designer-dog-bowls" className="text-sm underline underline-offset-4">View all</Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-5">
            {bestsellers.map((p, i) => <ProductCard key={p.slug} product={p} index={i} />)}
          </div>
        </section>
      </Reveal>

      {/* 3b · CHRISTMAS WEEK GIFTS — three tiers, one gift per order */}
      <HolidayGifts />

      {/* 4 · Brand story band — the store's reason for being */}
      <section className="content-wrap section" style={{ background: "var(--paper)", maxWidth: "none", paddingInline: "max(24px, calc((100vw - 1280px)/2))" }}>
        <Reveal>
          <div className="grid md:grid-cols-2 items-center gap-14">
            <div className="aspect-[4/3] overflow-hidden" style={{ background: "var(--sand)" }}>
              <img src={asset("/products/cinque-terre-harness-3.webp")} alt="Two designer brands, one home"
                className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="micro-label mb-5">Why two brands in one store</div>
              <h2 className="display text-4xl md:text-5xl mb-6 leading-tight">
                One pet. A whole lifestyle, finally in one place.
              </h2>
              <p className="mb-5" style={{ color: "var(--stone)" }}>
                RowRowland handles dinner — sculptural landform bowls designed by Wang Yuan,
                recognised by Pentawards. MMCHOKK handles the wardrobe — pet fashion and European crystal,
                built to be noticed and photographed.
              </p>
              <p className="mb-8" style={{ color: "var(--stone)" }}>
                Two real designer brands with official stores and a point of view. This is their first time
                together in the US. Not private label. Not cheap. Design first.
              </p>
              <Link href="/pages/about" className="btn-ink">Our Story</Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 5 · DARK LOOKBOOK — the only dark block on the homepage */}
      <Reveal>
        <section className="on-dark section" style={{ background: "var(--espresso)", color: "var(--cream)" }}>
          <div className="content-wrap">
            <div className="flex flex-col md:flex-row justify-between items-start mb-10">
              <div>
                <div className="micro-label mb-2" style={{ color: "var(--brass)" }}>Lookbook · No. 01</div>
                <h2 className="display text-5xl">Crystal &amp; Coast</h2>
              </div>
              <p className="max-w-sm mt-4 md:mt-0 text-sm opacity-70">
                Hand-set European crystal and the three colours of Cinque Terre. Sparkle that holds,
                at a price you can actually reach.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-5">
              {[
                { src: asset("/products/crystal-collar-golden-retriever.webp"), name: "European Crystal Collar", price: "$79.99", slug: "european-crystal-dog-collar" },
                { src: asset("/products/crystal-harness-blue.webp"), name: "European Crystal Harness", price: "$119.99", slug: "european-crystal-dog-harness" },
                { src: asset("/products/cinque-terre-harness-3.webp"), name: "Cinque Terre Harness", price: "$64.99", slug: "cinque-terre-dog-harness" },
              ].map((x) => (
                <Link key={x.slug} href={`/products/${x.slug}`} className="group">
                  <div className="aspect-[4/5] overflow-hidden" style={{ background: "#2A2621" }}>
                    <img src={x.src} alt={x.name} loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="flex justify-between items-baseline mt-4">
                    <span className="display text-xl">{x.name}</span>
                    <span className="text-sm" style={{ color: "var(--brass)" }}>{x.price}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* 5b · MATCHING SETS — the passive-acquisition hook */}
      <Reveal>
        <section className="content-wrap section-sm">
          <Link href="/collections/matching-sets" className="block group">
            <div className="grid md:grid-cols-2 items-center gap-10">
              <div className="aspect-[16/11] overflow-hidden" style={{ background: "var(--sand)" }}>
                <img src={asset("/products/matching-tee-family-main.webp")}
                  alt="A man, a woman and a dog in the same off-white tee with a blue print"
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div>
                <div className="micro-label mb-4">Matching Sets</div>
                <h2 className="display text-4xl md:text-5xl mb-5 leading-tight">Perfectly Paired</h2>
                <p className="mb-7 max-w-md" style={{ color: "var(--stone)" }}>
                  One print, two sizes. A tee for you and a tee for the dog — bought as one set,
                  $99.98 for the pair.
                </p>
                <span className="btn-ink inline-block">Shop Matching Sets</span>
              </div>
            </div>
          </Link>
        </section>
      </Reveal>

      {/* 6 · COMPLETE THE LOOK */}
      <Reveal>
        <section className="content-wrap section">
          <div className="micro-label mb-2">Complete the look</div>
          <h2 className="display text-4xl mb-3">Better together.</h2>
          <p className="mb-9 max-w-lg" style={{ color: "var(--stone)" }}>The sets we actually recommend — built to lift the card, not pad it.</p>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              { brand: "RowRowland", title: "Wind Erosion", text: "The slow feeder that looks like land.", src: asset("/products/wind-erosion-1.webp"), slug: "wind-erosion-slow-feeder-dog-bowl" },
              { brand: "MMCHOKK", title: "Crystal, Matched", text: "Collar and harness, one crystal language.", src: asset("/products/crystal-harness-blue.webp"), slug: "european-crystal-dog-harness" },
              { brand: "MMCHOKK", title: "You Two", text: "Matching tees for you and your best friend.", src: asset("/products/matching-tee-family.webp"), slug: "matching-dog-and-owner-tee" },
            ].map((x) => (
              <Link key={x.slug} href={`/products/${x.slug}`} className="block group" style={{ background: "var(--paper)" }}>
                <div className="aspect-[16/10] overflow-hidden">
                  <img src={x.src} alt={x.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="p-6">
                  <div className="micro-label mb-2">{x.brand}</div>
                  <div className="display text-2xl mb-2">{x.title}</div>
                  <p className="text-sm" style={{ color: "var(--stone)" }}>{x.text}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </Reveal>

      {/* 7 · JOURNAL */}
      <Reveal>
        <section className="content-wrap section-sm" style={{ background: "var(--sand)", maxWidth: "none", paddingInline: "max(24px, calc((100vw - 1280px)/2))" }}>
          <div className="flex items-end justify-between mb-8">
            <div>
              <div className="micro-label mb-2">Journal</div>
              <h2 className="display text-4xl">Notes from the editors</h2>
            </div>
            <Link href="/blogs/guides" className="text-sm underline underline-offset-4">All guides</Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {journal.map((a) => (
              <Link key={a.slug} href={`/blogs/guides/${a.slug}`} className="block group">
                <div className="micro-label mb-3" style={{ color: "var(--brass)" }}>{a.cat}</div>
                <h3 className="display text-2xl mb-3 group-hover:underline">{a.title}</h3>
                <span className="text-sm underline underline-offset-4">Read →</span>
              </Link>
            ))}
          </div>
        </section>
      </Reveal>

      {/* 8 · Reviews / buyer wall */}
      <Reveal>
        <section className="content-wrap section">
          <div className="micro-label mb-2">From the community</div>
          <h2 className="display text-4xl mb-9">Loved in real homes.</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { q: "It genuinely slows my lab down — and it looks like a sculpture on the floor.", n: "Maya R." },
              { q: "The crystal collar gets commented on every single walk. Quality is real.", n: "Dana K." },
              { q: "The matching tee is the best photo we've ever taken of our dog.", n: "Chris T." },
            ].map((r) => (
              <blockquote key={r.n} className="p-8" style={{ background: "var(--paper)" }}>
                <div className="display text-2xl mb-5">“{r.q}”</div>
                <div className="micro-label">— {r.n}, verified buyer</div>
              </blockquote>
            ))}
          </div>
        </section>
      </Reveal>

      {/* 9 · Newsletter signup + disclaimer */}
      <section className="content-wrap section-sm border-t hairline text-center">
        <div className="micro-label mb-3">Stay close</div>
        <h2 className="display text-4xl mb-6">First to know. Never loud.</h2>
        <form className="flex max-w-md mx-auto border-b" style={{ borderColor: "var(--ink)" }}>
          <input type="email" required placeholder="Your email" aria-label="Your email" className="flex-1 bg-transparent outline-none py-3 text-sm" />
          <button type="submit" className="text-xs tracking-widest px-4">JOIN</button>
        </form>
      </section>
    </>
  );
}
