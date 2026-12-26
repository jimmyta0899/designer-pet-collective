import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LISTED_PRODUCTS, getAnyProduct } from "@/lib/products";
import PurchaseArea from "@/components/PurchaseArea";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import BrandStrip from "@/components/BrandStrip";
import dynamic from "next/dynamic";
// Below-the-fold video UI: defer its client JS so first-screen hydration is
// lighter. Content and function are unchanged; it still renders on the page.
const UsageFilm = dynamic(() => import("@/components/UsageFilm"));
const UsageClips = dynamic(() => import("@/components/UsageClips"));
import MagneticSquares from "@/components/MagneticSquares";
import BuyerPhotos from "@/components/BuyerPhotos";
import { SizeGuideButton } from "@/components/SizeGuide";
import { imgDims } from "@/lib/image-dims";


// Buyer reviews collected from the brands' Taobao stores (2026-12-19 first batch + 2026-12-20 expansion, 15 text reviews; the 2 Lanro Christmas-tee reviews have no matching product page on this site yet and are not placed),
// translated faithfully; author names are the masked names as collected.
// Taobao does not show a star rating for individual reviews. Per Jimmy's
// ruling 2026-12-26, a product whose collected source page shows
// "100.0% positive ratings" (好评率100.0%, DOM original on file) counts as
// 5 stars; products without that source text get no rating — none invented.
const BUYER_REVIEWS: Record<string, { author: string; date: string; body: string; rating?: number }[]> = {
  "wind-erosion-slow-feeder-dog-bowl": [
    { author: "s**e", date: "2026-10-24", rating: 5, body: "At this price I would not buy a bowl for myself, but for my kid I would. The quality feels great and the packaging is great too. Only after it arrived did I realise it came with an extra bowl, which I use for water \u2014 it even saves on bottled water. My kid was curious today and drank quite a lot. The shop still has few followers; I saw the design thinking in the details and decided to try ordering one to see. I was not disappointed. Hope it keeps getting better!" },
  ],
  "matching-dog-and-owner-tee": [
    { author: "L**o", date: "2026-10-19", body: "The fabric is very comfortable and the colours are bright \u2014 every colour looks lovely." },
    { author: "\u897f**U", date: "2026-10-17", body: "Found a treasure of a matching set! Matching tops for owner and furry kid are so full of love. The heather-grey fabric feels soft and comfortable and does not feel stuffy; the blue contrast lettering is simple and refined, and the cut is easy to wear every day \u2014 it goes with trousers or a skirt. The dog top is cut to fit well; on a Schnauzer it does not pinch, and the fabric is breathable and does not trap the coat. Going out in the same colour set turns heads, and the matching look between person and dog is full of atmosphere. The fabric and workmanship are fine, with no loose threads, and the edging on the pet top is solid too. First choice for matching owner-and-pet outfits \u2014 if you like this simple Korean style, just go for it!" },
    { author: "e**n", date: "2026-10-22", body: "The quality is great and it looks really good on. The matching sporty style is full of energy \u2014 next time I will try another colour." },
    { author: "K***", date: "2026-10-22", body: "The design is great, it looks beautiful, and it is very comfortable \u2014 my cat and dog did not resist it at all. No colour difference, the fabric quality is quite good, the size fits well, and there is plenty of stretch. I will come back again; highly recommended." },
  ],
  "european-crystal-dog-collar": [
    { author: "\u4e2d\u56fd\u53cd\u6d3e\u53ef\u7231\u591a", date: "2026-10-03", body: "Determined to collect every colour!!! Hoping a white one comes out later \u2014 black and white together." },
    { author: "\u533f\u540d\u4e70\u5bb6", date: "2026-10-26", body: "Very cute, considering getting more colours. The collar is quite soft." },
  ],
  "european-crystal-collar-leash-set": [
    { author: "\u4e2d\u56fd\u53cd\u6d3e\u53ef\u7231\u591a", date: "2026-10-03", body: "Determined to collect every colour!!! Hoping a white one comes out later \u2014 black and white together." },
    { author: "\u533f\u540d\u4e70\u5bb6", date: "2026-10-26", body: "Very cute, considering getting more colours. The collar is quite soft." },
  ],
  "striped-dog-sweater": [
    { author: "PATKong", date: "2026-10-18", body: "Fabric feel: super soft and comfortable. Colour difference: none \u2014 the colour is exactly like the photos, very beautiful and stylish." },
    { author: "b**\u6b20", date: "2026-10-28", body: "The sweater quality is great, with a lovely fluffy feel. Just right for wearing at home in autumn and winter." },
  ],
  "striped-knit-sweater": [
    { author: "PATKong", date: "2026-10-18", body: "Fabric feel: super soft and comfortable. Colour difference: none \u2014 the colour is exactly like the photos, very beautiful and stylish." },
    { author: "b**\u6b20", date: "2026-10-28", body: "The sweater quality is great, with a lovely fluffy feel. Just right for wearing at home in autumn and winter." },
  ],
  "jacquard-collar-leash": [
    { author: "\u533f\u540d\u4e70\u5bb6", date: "2026-10-06", body: "Just received it. The real colour looks great and the fabric feels quite thick. Tried it on my cat first \u2014 the size is adjustable." },
    { author: "\u521d\u96ea\u5f85\u6c5f\u5357ovo", date: "2026-10-08", body: "This heart collar has soft, hard-wearing fabric. With the charm we bought offline before, my dog looks really lovely in it." },
  ],
  "polyester-harness-leash": [
    { author: "\u90b1\u6bd4\u7279\u5149", date: "2026-10-02", body: "The harness feels good in hand and the overall quality feels quite good. Putting it on is simple too. Great for walking the dog outside \u2014 it effectively stops the dog running off." },
    { author: "t**6", date: "2026-10-08", body: "Just opened the parcel \u2014 the real colour scheme looks even better than the pictures! The fabric is soft, we tried it on, the adjustment range is large, and my cat does not resist it." },
  ],
};

export function generateStaticParams() {
  return LISTED_PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getAnyProduct(slug);
  if (!p) return {};
  return {
    // Absolute: the draft titles already carry the brand suffix, so the
    // layout's "%s | GuapoPet" template must not add a second one.
    title: { absolute: p.metaTitle ?? `${p.name} — ${p.brand}` },
    description: p.metaDescription ?? `${p.tagline} ${p.bullets[0]}`,
    alternates: { canonical: `/products/${p.slug}/` },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getAnyProduct(slug);
  if (!product) notFound();

  // A launch page carries no "to be confirmed" rows: a spec that isn't known is
  // left out rather than shown as a placeholder. Same for FAQ answers and bullets.
  const isTbc = (v: string) => /to be confirmed/i.test(v);
  const cleanSpecs = product.specs.filter((s) => !isTbc(s.value));
  const cleanFaq = product.faq.filter((f) => !isTbc(f.a));

  const related = LISTED_PRODUCTS.filter((p) => p.slug !== slug && (
    p.collections.some((c) => product.collections.includes(c))
  )).slice(0, 3);

  // Size & fit: bowls use their own published dimensions; wearables use the
  // site's Measure Guide plus any size chart the brand actually publishes.
  // Nothing is invented where the brand has no numbers.
  const isBowl = Boolean(product.capacity);
  const fitRows = isBowl
    ? cleanSpecs.filter((s) => ["Dimensions", "Capacity", "For"].includes(s.label))
    : [];
  const hasSizes = (product.sizes?.length ?? 0) > 0;
  const isWearable = product.collections.some((c) =>
    ["designer-dog-clothes", "crystal-dog-collars", "designer-dog-collars", "matching-dog-and-owner-outfits"].includes(c),
  );
  const showMeasure = isWearable;
  const showFit = fitRows.length > 0 || hasSizes || showMeasure;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: cleanFaq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.tagline,
    image: product.images[0].src,
    brand: { "@type": "Brand", name: product.brand },
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      // Tiered shipping as published on site: free on 2+ items totalling
      // $89+ (sponge excluded from that count); otherwise $5.99 for
      // tee/sponge-only orders and $9.99 for other orders. Delivery 2-4 weeks.
      shippingDetails: [
        {
          "@type": "OfferShippingDetails",
          shippingRate: { "@type": "MonetaryAmount", value: ["rrl-wool-felt-sponge", "matching-dog-and-owner-tee", "matching-owner-pet-long-sleeve-tee"].includes(product.slug) ? 5.99 : 9.99, currency: "USD" },
          shippingDestination: { "@type": "DefinedRegion", addressCountry: "US" },
          deliveryTime: { "@type": "ShippingDeliveryTime", transitTime: { "@type": "QuantitativeValue", minValue: 14, maxValue: 28, unitCode: "DAY" } },
        },
        ...(product.slug === "rrl-wool-felt-sponge" ? [] : [{
          "@type": "OfferShippingDetails",
          shippingRate: { "@type": "MonetaryAmount", value: 0, currency: "USD" },
          shippingDestination: { "@type": "DefinedRegion", addressCountry: "US" },
          deliveryTime: { "@type": "ShippingDeliveryTime", transitTime: { "@type": "QuantitativeValue", minValue: 14, maxValue: 28, unitCode: "DAY" } },
          eligibleQuantity: { "@type": "QuantitativeValue", minValue: 2 },
          eligibleTransactionVolume: { "@type": "PriceSpecification", minPrice: 89, priceCurrency: "USD" },
        }]),
      ],
      // 15+15 returns: request within 15 days of delivery, ship back within
      // 15 days of approval. merchantReturnDays carries the first 15 only;
      // the full 15+15 wording stays on the returns page. Never 30.
      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        applicableCountry: "US",
        returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
        merchantReturnDays: 15,
        returnMethod: "https://schema.org/ReturnByMail",
        merchantReturnLink: "https://www.guapopet.com/pages/returns/",
      },
    },
    ...((BUYER_REVIEWS[product.slug]?.length ?? 0) > 0
      ? { review: BUYER_REVIEWS[product.slug].map((r) => ({ "@type": "Review", author: { "@type": "Person", name: r.author }, datePublished: r.date, reviewBody: r.body, ...(r.rating ? { reviewRating: { "@type": "Rating", ratingValue: r.rating, bestRating: 5 } } : {}) })) }
      : {}),
    ...((BUYER_REVIEWS[product.slug]?.some((r) => r.rating) ?? false)
      ? { aggregateRating: { "@type": "AggregateRating", ratingValue: 5.0, bestRating: 5, reviewCount: BUYER_REVIEWS[product.slug].filter((r) => r.rating).length } }
      : {}),
    sku: product.slug,
    ...(product.material ? { material: product.material } : {}),
    ...(product.capacity || product.dimensions
      ? {
          additionalProperty: [
            ...(product.capacity ? [{ "@type": "PropertyValue", name: "Capacity", value: product.capacity }] : []),
            ...(product.dimensions ? [{ "@type": "PropertyValue", name: "Dimensions", value: product.dimensions }] : []),
            ...(product.slug === "wind-erosion-slow-feeder-dog-bowl"
              ? [
                  { "@type": "PropertyValue", name: "Base", value: "Magnetic base (ABS base with magnets)" },
                  { "@type": "PropertyValue", name: "Opening", value: "14 cm" },
                  { "@type": "PropertyValue", name: "Height", value: "12.3 cm" },
                ]
              : []),
            ...(product.slug === "lake-slow-feeder-cat-bowl"
              ? [
                  { "@type": "PropertyValue", name: "Function", value: "Slow feeder" },
                  { "@type": "PropertyValue", name: "Ridge design", value: "Shallow wide channels with rounded ridges" },
                ]
              : []),
          ],
        }
      : {}),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://guapopet.com/" },
      { "@type": "ListItem", position: 2, name: product.brand, item: `https://guapopet.com/brands/${product.brand === "MMCHOKK" ? "mmchokk" : "rowrowland"}/` },
      { "@type": "ListItem", position: 3, name: product.name, item: `https://guapopet.com/products/${product.slug}/` },
    ],
  };

  return (
    <>
      {/* Upper half — first screen sells */}
      <section className="content-wrap pt-10 md:pt-14">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16">
          <div>
            <div className="aspect-[4/5] overflow-hidden" style={{ background: "var(--sand)" }}>
              <img {...imgDims(product.images[0].src)} src={product.images[0].src} alt={product.images[0].alt} loading="eager" fetchPriority="high" className="w-full h-full object-cover" />
            </div>
            {product.images.length > 1 && (
              <div className="gallery-rail">
                {/* Every shot, not just the first three — a page with a 5-shot
                    library should show 5, not silently drop the tail. Mobile is a
                    single swipeable row so the price + Add to Bag stay on screen 1;
                    desktop keeps the 3-column grid. */}
                {product.images.slice(1).map((im, i) => (
                  <div key={i} className="gallery-thumb aspect-square overflow-hidden" style={{ background: "var(--sand)" }}>
                    <img {...imgDims(im.src)} src={im.src} alt={im.alt} loading="lazy" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            )}
          </div>
          <PurchaseArea product={product} />
        </div>
      </section>

      {/* Lower half — seven narrative sections */}
      <div className="mt-24">
        {/* Dark feature for crystal line only — second of only two dark blocks site-wide */}
        {product.crystal && (
          <section className="on-dark py-20" style={{ background: "var(--espresso)", color: "var(--cream)" }}>
            <div className="content-wrap grid md:grid-cols-2 items-center gap-12">
              <div>
                <div className="micro-label mb-4" style={{ color: "var(--brass)" }}>The crystal line</div>
                <h2 className="display text-5xl mb-5">Reachable luxury.</h2>
                <p className="opacity-75">European crystal set into brass hardware or inset openings, the atmosphere of a luxury house — at a price
                  you can actually reach. Sparkle that holds, made for real walks.</p>
              </div>
              <div className="aspect-[4/5] max-h-[480px]">
                <img {...imgDims(product.images[0].src)} src={product.images[0].src} alt={`${product.name} crystal detail`} className="w-full h-full object-cover" style={{ background: "#2A2621" }} />
              </div>
            </div>
          </section>
        )}

        {product.brand === "RowRowland" && (
          <div className="content-wrap">
            <MagneticSquares compact />
            {["wind-erosion-slow-feeder-dog-bowl", "giant-rock-cat-bowl", "volcano-dog-bowl", "lake-slow-feeder-cat-bowl"].includes(product.slug) && (
              <>
                <UsageFilm />
                <UsageClips />
              </>
            )}
          </div>
        )}

        {/* Narrative segments 1–7 */}
        <div className="content-wrap">
          {/* 1 · one-line hook + big image */}
          <Reveal><section className="section-sm text-center">
            <div className="micro-label mb-4">The idea</div>
            <h2 className="display text-5xl max-w-3xl mx-auto">{product.name}: {product.tagline}</h2>
            {product.facts && product.facts.length > 0 && (
              <p className="max-w-2xl mx-auto mt-6 text-sm" style={{ color: "var(--stone)" }}>
                {product.facts.join(" · ")}
              </p>
            )}
            {product.copy && (
              <p className="max-w-2xl mx-auto mt-8" style={{ color: "var(--stone)" }}>{product.copy}</p>
            )}
          </section></Reveal>

          {/* 2 · pain point */}
          <Reveal><section className="section-sm grid md:grid-cols-2 gap-12 items-center">
            <div className="aspect-[16/10] overflow-hidden order-2 md:order-1" style={{ background: "var(--sand)" }}>
              <img {...imgDims(product.images[0].src)} src={product.images[0].src} alt={`${product.name} in use`} loading="lazy" className="w-full h-full object-cover" />
            </div>
            <div className="order-1 md:order-2">
              <div className="micro-label mb-4">The problem</div>
              <h3 className="display text-4xl mb-4">Why {product.name} matters.</h3>
              <p style={{ color: "var(--stone)" }}>{product.question? `Ever dealt with ${product.question}? You're not alone — and the right design makes a real difference.` : "The right design makes a real difference."}</p>
            </div>
          </section></Reveal>

          {/* 3 · solution with 3 bullets */}
          <section className="section-sm" style={{ background: "var(--paper)", maxWidth: "none", marginInline: "calc(50% - 50vw)", paddingInline: "max(24px, calc((100vw - 1280px)/2))" }}>
            <Reveal>
              <div className="micro-label mb-4">The solution</div>
              <h3 className="display text-4xl mb-8">How {product.name} works.</h3>
              <div className="grid md:grid-cols-3 gap-8">
                {product.bullets.filter((b) => !isTbc(b)).map((b, i) => (
                  <div key={i}>
                    <div className="display text-3xl mb-3" style={{ color: "var(--brass)" }}>0{i + 1}</div>
                    <p style={{ color: "var(--stone)" }}>{b}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </section>

          {/* 4 · design & provenance — the designer-brand proof */}
          <Reveal><section className="section-sm grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="micro-label mb-4">The design</div>
              <h3 className="display text-4xl mb-4">The design behind {product.name}.</h3>
              <p style={{ color: "var(--stone)" }}>
                {product.brand === "RowRowland"
                  ? "Part of the Landform Series by designer Wang Yuan — four terrains, one magnetic system. The brand describes it as Pentawards-featured. This is a designed object for your home, not a pet product hiding in a corner."
                  : "MMCHOKK treats pets as a fashion muse. Each piece — the knitwear, the crystal, the Cinque Terre palette — is built to be seen and photographed, with the human-pet bond at its centre."}
              </p>
            </div>
            <div className="aspect-[16/10] overflow-hidden" style={{ background: "var(--sand)" }}>
              <img {...imgDims(product.images[0].src)} src={product.images[0].src} alt={`${product.name} design detail`} loading="lazy" className="w-full h-full object-cover" />
            </div>
          </section></Reveal>

          {/* 4b · size & fit — bowls by published dimensions, wearables by the
              site's Measure Guide. No numbers are invented where none exist. */}
          {showFit && (
          <Reveal><section className="section-sm" id="size-fit">
            <div className="micro-label mb-6">Size &amp; fit</div>
            <div className="max-w-3xl">
              {fitRows.length > 0 && (
                <table className="w-full text-sm border-collapse">
                  <tbody>
                    {fitRows.map((s) => (
                      <tr key={s.label} className="border-b hairline">
                        <td className="py-4 w-1/3" style={{ color: "var(--stone)" }}>{s.label}</td>
                        <td className="py-4">{s.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}

              {hasSizes && (
                <div className={fitRows.length > 0 ? "mt-8" : ""}>
                  <table className="w-full text-sm border-collapse">
                    <thead><tr className="border-b hairline text-left"><th className="py-2">Size</th><th>Chest</th><th>Neck</th><th>Back</th></tr></thead>
                    <tbody>
                      {(product.sizes ?? []).map((s) => (
                        <tr key={s.size} className="border-b hairline"><td className="py-3">{s.size}</td><td>{s.chest}</td><td>{s.neck}</td><td>{s.back}</td></tr>
                      ))}
                    </tbody>
                  </table>
                  <p className="text-xs mt-3" style={{ color: "var(--stone)" }}>Garment measurements, hand-taken — allow about 1/2″–3/4″ between pieces.</p>
                </div>
              )}

              {showMeasure && (
                <div className="mt-6 flex flex-col sm:flex-row sm:items-baseline gap-3">
                  <SizeGuideButton />
                  <p className="text-sm" style={{ color: "var(--stone)" }}>
                    Measure chest girth, neck girth and back length, then compare with the measurements above.
                    Between sizes? Size up.
                  </p>
                </div>
              )}

              {isBowl && (
                <p className="text-sm mt-5" style={{ color: "var(--stone)" }}>
                  Every Landform bowl shares one Magnet Square base — check the dimensions above before you add a second bowl.
                </p>
              )}
            </div>
          </section></Reveal>
          )}

          {/* 5 · specs table — omitted entirely when there is nothing verified to show */}
          {(cleanSpecs.length > 0) && (
          <Reveal><section className="section-sm">
            <div className="micro-label mb-6">Specifications</div>
            <div className="max-w-3xl">
              <table className="w-full text-sm border-collapse">
                <tbody>
                  {cleanSpecs.map((s) => (
                    <tr key={s.label} className="border-b hairline">
                      <td className="py-4 w-1/3" style={{ color: "var(--stone)" }}>{s.label}</td>
                      <td className="py-4">{s.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section></Reveal>
          )}

          {/* 5b · buyer photos from the brands' Taobao stores */}
          {product.buyerPhotos && product.buyerPhotos.length > 0 && (
            <Reveal><BuyerPhotos photos={product.buyerPhotos} /></Reveal>
          )}

          {(BUYER_REVIEWS[product.slug]?.length ?? 0) > 0 && (
            <Reveal><section className="section-sm border-t hairline">
              <div className="micro-label mb-3">Buyer reviews from our brands&apos; Taobao stores</div>
              <h2 className="display text-4xl mb-6">What buyers said.</h2>
              <div className="max-w-3xl">
                {BUYER_REVIEWS[product.slug].map((r, i) => (
                  <blockquote key={i} className="border-b hairline py-5">
                    <p style={{ color: "var(--stone)" }}>&ldquo;{r.body}&rdquo;</p>
                    <footer className="text-xs mt-3" style={{ color: "var(--stone)" }}>{r.rating ? <span aria-label={`Rated ${r.rating} out of 5 stars`}>{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)} </span> : null}{r.author} · {r.date}</footer>
                  </blockquote>
                ))}
                <p className="text-xs mt-4" style={{ color: "var(--stone)" }}>{BUYER_REVIEWS[product.slug].some((r) => r.rating) ? "Translated from the original buyer reviews. This product holds a 100% positive rating at the source store, shown as 5 stars." : "Translated from the original buyer reviews. Individual star ratings are not shown for these reviews at the source, so none are shown here."}</p>
              </div>
            </section></Reveal>
          )}

          {/* 6 · trust — shipping written in the open */}
          <Reveal><section className="section-sm" style={{ background: "var(--sand)", maxWidth: "none", marginInline: "calc(50% - 50vw)", paddingInline: "max(24px, calc((100vw - 1280px)/2))" }}>
            <div className="micro-label mb-4">Good to know</div>
            <div className="grid md:grid-cols-3 gap-8">
              <div><h4 className="display text-2xl mb-2">Ships from our brands</h4><p className="text-sm" style={{ color: "var(--stone)" }}>Delivery typically takes 2–4 weeks. Tracking provided once shipped.</p></div>
              <div><h4 className="display text-2xl mb-2">Free over $89 on 2+ items</h4><p className="text-sm" style={{ color: "var(--stone)" }}>Tees and sponges only ship for $5.99; other orders below the threshold ship for $9.99. Shown in the bag and at checkout.</p></div>
              <div><h4 className="display text-2xl mb-2">15+15 returns</h4><p className="text-sm" style={{ color: "var(--stone)" }}>See our returns policy for cross-border details.</p></div>
            </div>
          </section></Reveal>

          {/* 6b · brand credibility strip */}
          <Reveal><BrandStrip brand={product.brand} /></Reveal>

          {product.factBlock && product.factBlock.length > 0 && (
            <Reveal><section className="section">
              {product.factBlock.map((b) => (
                <div key={b.title} className="max-w-3xl mb-12">
                  <h2 className="display text-3xl mb-4">{b.title}</h2>
                  <table className="w-full text-left"><tbody>
                    {b.rows.map((r) => (
                      <tr key={r.k} className="border-b hairline align-top">
                        <th className="py-3 pr-6 font-medium w-56">{r.k}</th>
                        <td className="py-3" style={{ color: "var(--stone)" }}>{r.v}</td>
                      </tr>
                    ))}
                  </tbody></table>
                </div>
              ))}
            </section></Reveal>
          )}

          {product.guide && product.guide.length > 0 && (
            <Reveal><section className="section">
              {product.guide.map((g) => (
                <div key={g.h} className="max-w-3xl mb-10">
                  <h2 className="display text-3xl mb-3">{g.h}</h2>
                  <p className="leading-[1.8]" style={{ color: "var(--stone)" }}>{g.p}</p>
                </div>
              ))}
            </section></Reveal>
          )}

          {product.guideTables && product.guideTables.length > 0 && (
            <Reveal><section className="section">
              {product.guideTables.map((tb, ti) => (
                <div key={ti} className="max-w-4xl mb-10 overflow-x-auto">
                  {tb.title && <h2 className="display text-3xl mb-4">{tb.title}</h2>}
                  <table className="w-full text-left text-sm border-collapse">
                    <thead>
                      <tr>{tb.head.map((h, hi) => <th key={hi} className="py-3 pr-4 border-b hairline font-medium align-bottom">{h}</th>)}</tr>
                    </thead>
                    <tbody>
                      {tb.rows.map((r, ri) => (
                        <tr key={ri}>{r.map((c, ci) => <td key={ci} className="py-3 pr-4 border-b hairline align-top" style={{ color: "var(--stone)" }}>{c}</td>)}</tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ))}
            </section></Reveal>
          )}

          {/* 7 · FAQ + Complete the Look */}
          <Reveal><section className="section">
            <div className="micro-label mb-6">Questions</div>
            <div className="max-w-3xl mb-16">
              {cleanFaq.map((f) => (
                <details key={f.q} className="border-b hairline py-5 group">
                  <summary className="display text-xl cursor-pointer flex justify-between items-center">
                    {f.q}<span className="transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-4" style={{ color: "var(--stone)" }}>{f.a}</p>
                </details>
              ))}
            </div>

            <div className="micro-label mb-6">Complete the look</div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
              {related.map((p, i) => <ProductCard key={p.slug} product={p} index={i} />)}
            </div>
          </section></Reveal>
        </div>
      </div>

      {/* Spacer for the mobile fixed buy bar so it never covers the footer. */}
      <div className="h-16 md:hidden" aria-hidden="true" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
    </>
  );
}
