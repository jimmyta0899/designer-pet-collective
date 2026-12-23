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

export function generateStaticParams() {
  return LISTED_PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getAnyProduct(slug);
  if (!p) return {};
  return {
    // Absolute: the draft titles already carry the brand suffix, so the
    // layout's "%s | THE COMPLEXION" template must not add a second one.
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
    offers: { "@type": "Offer", price: product.price, priceCurrency: "USD", availability: "https://schema.org/InStock" },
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
      { "@type": "ListItem", position: 1, name: "Home", item: "https://thecomplexion.com/" },
      { "@type": "ListItem", position: 2, name: product.brand, item: `https://thecomplexion.com/brands/${product.brand === "MMCHOKK" ? "mmchokk" : "rowrowland"}/` },
      { "@type": "ListItem", position: 3, name: product.name, item: `https://thecomplexion.com/products/${product.slug}/` },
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

          {/* 6 · trust — shipping written in the open */}
          <Reveal><section className="section-sm" style={{ background: "var(--sand)", maxWidth: "none", marginInline: "calc(50% - 50vw)", paddingInline: "max(24px, calc((100vw - 1280px)/2))" }}>
            <div className="micro-label mb-4">Good to know</div>
            <div className="grid md:grid-cols-3 gap-8">
              <div><h4 className="display text-2xl mb-2">Ships from our brands</h4><p className="text-sm" style={{ color: "var(--stone)" }}>Delivery typically takes 2–4 weeks. Tracking provided once shipped.</p></div>
              <div><h4 className="display text-2xl mb-2">Free over $89 on 2+ items</h4><p className="text-sm" style={{ color: "var(--stone)" }}>Tees and sponges only ship for $5.99; other orders below the threshold ship for $9.99. Shown in the bag and at checkout.</p></div>
              <div><h4 className="display text-2xl mb-2">30-day returns</h4><p className="text-sm" style={{ color: "var(--stone)" }}>See our returns policy for cross-border details.</p></div>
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
