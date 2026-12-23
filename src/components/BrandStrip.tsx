import Link from "next/link";

/**
 * Concise brand credibility strip for product pages.
 * Facts mirror the public sample pages (v30 brand block) — no claims beyond
 * what the brand states. RowRowland gets the equivalent: designer, landform
 * series, magnetic modular system, Pentawards-featured.
 */
export default function BrandStrip({ brand }: { brand: "RowRowland" | "MMCHOKK" }) {
  if (brand === "MMCHOKK") {
    return (
      <section className="section-sm border-t hairline">
        <div className="micro-label mb-4">About MMCHOKK</div>
        <h2 className="display text-4xl mb-5">Be yourself, love the world.</h2>
        <p className="max-w-2xl mb-8" style={{ color: "var(--stone)" }}>
          MMCHOKK is a design-led brand founded in <b>2022</b> by <b>Patrick Kong</b>, a designer born in
          Hong Kong. The brand describes itself as <b>PETA-certified</b>: no animal testing, plant-based, and no
          leather, fur or silk.
        </p>
        <dl className="grid sm:grid-cols-2 gap-x-10 gap-y-6 max-w-3xl text-sm">
          <div>
            <dt className="micro-label mb-2">Designer</dt>
            <dd style={{ color: "var(--stone)" }}>
              The brand describes Patrick Kong as trained in shoe and bag design at POLIMODA (Florence)
              and in fashion styling at Central Saint Martins (UK), with design and product development
              experience including roles cited at NINE WEST and CERRUTI 1881, and former Head of Design
              at JOY &amp; PEACE and DISSONA.
            </dd>
          </div>
          <div>
            <dt className="micro-label mb-2">Materials &amp; standards</dt>
            <dd style={{ color: "var(--stone)" }}>
              The brand describes its materials as biodegradable PU and recycled pineapple fiber, made to EU environmental standards —
              recycled, biodegradable, naturally decomposable materials.
            </dd>
          </div>
          <div>
            <dt className="micro-label mb-2">As featured in</dt>
            <dd style={{ color: "var(--stone)" }}>
              <a className="underline" href="https://chinagrazia.com/article/177386.html" rel="noopener">Grazia</a> and{" "}
              <a className="underline" href="https://m.ellechina.com/elleone/1/1304/0a48dbafb29a210dcce37b9e3558202d" rel="noopener">ELLE</a>.
            </dd>
          </div>
          <div>
            <dt className="micro-label mb-2">Where you&rsquo;ll find us</dt>
            <dd style={{ color: "var(--stone)" }}>
              The brand says it is stocked in the UK and Japan, including Seibu Shibuya in Tokyo, and in its home market. Follow{" "}
              <a className="underline" href="https://www.instagram.com/mmchokk/" rel="noopener">@mmchokk</a> on Instagram.
            </dd>
          </div>
        </dl>
      </section>
    );
  }

  return (
    <section className="section-sm border-t hairline">
      <div className="micro-label mb-4">About RowRowland</div>
      <h2 className="display text-4xl mb-5">Bowls shaped like land.</h2>
      <p className="max-w-2xl mb-8" style={{ color: "var(--stone)" }}>
        RowRowland designs magnetic landform pet bowls, led by designer <b>Wang Yuan</b>. The Landform
        Series — <b>Lake</b>, <b>Volcano</b>, <b>Boulder</b> and <b>Wind Erosion</b> — is shaped like
        terrain and built around one magnetic base: swap the bowl, keep the base.
      </p>
      <dl className="grid sm:grid-cols-2 gap-x-10 gap-y-6 max-w-3xl text-sm">
        <div>
          <dt className="micro-label mb-2">Designer</dt>
          <dd style={{ color: "var(--stone)" }}>Wang Yuan — the Landform Series is the brand&rsquo;s signature line.</dd>
        </div>
        <div>
          <dt className="micro-label mb-2">Recognition</dt>
          <dd style={{ color: "var(--stone)" }}>The brand says the Landform Series is <b>Pentawards-featured</b> — a design showcase, not a product certification.</dd>
        </div>
        <div>
          <dt className="micro-label mb-2">The system</dt>
          <dd style={{ color: "var(--stone)" }}>One magnetic base, four landforms. Buy a single bowl or the set; every piece snaps onto the same base.</dd>
        </div>
        <div>
          <dt className="micro-label mb-2">Brand</dt>
          <dd style={{ color: "var(--stone)" }}>
            <Link className="underline" href="/brands/rowrowland">See the full RowRowland series</Link>.
          </dd>
        </div>
      </dl>
    </section>
  );
}
