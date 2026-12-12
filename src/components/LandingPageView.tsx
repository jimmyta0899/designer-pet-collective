import Link from "next/link";
import { asset } from "@/lib/assets";
import type { LandingPage } from "@/lib/landing-pages";

/** Render the markdown subset the silk copy uses: **bold**, [label](/path), and numbered lists. */
function renderInline(text: string, keyBase: string): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  const re = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;
  let last = 0, k = 0, m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const tok = m[0];
    if (tok.startsWith("**")) {
      out.push(<strong key={`${keyBase}-b${k++}`}>{tok.slice(2, -2)}</strong>);
    } else {
      const mm = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(tok);
      if (mm) {
        out.push(<Link key={`${keyBase}-l${k++}`} href={mm[2]} className="underline underline-offset-4 hover:opacity-70">{mm[1]}</Link>);
      } else out.push(tok);
    }
    last = m.index + tok.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

function Block({ text, id }: { text: string; id: string }) {
  const lines = text.split("\n").filter((l) => l.trim() !== "");
  const numbered = lines.length > 0 && lines.every((l) => /^\d+\.\s/.test(l));
  if (numbered) {
    return (
      <ol className="lp-list">
        {lines.map((l, i) => (
          <li key={`${id}-li${i}`}>{renderInline(l.replace(/^\d+\.\s*/, ""), `${id}-li${i}`)}</li>
        ))}
      </ol>
    );
  }
  return (
    <>
      {lines.map((l, i) => (
        <p key={`${id}-p${i}`} className="lp-p">{renderInline(l, `${id}-p${i}`)}</p>
      ))}
    </>
  );
}

const LABELS: Record<string, string> = {
  "buy-slow-feeder-dog-bowl": "Where to Buy a Slow Feeder Dog Bowl",
  "buy-dog-bowl-online": "Buy Dog Bowl Online",
  "dog-bowl-price": "Dog Bowl Price",
  "buy-cat-bowl": "Cat Bowls for Sale",
  "cat-bowl-price": "Cat Bowl Price",
  "buy-ceramic-pet-bowl": "Buy Ceramic Pet Bowl",
  "buy-dog-collar-online": "Buy Dog Collar Online",
  "dog-collar-price": "Dog Collar Prices",
};

function linkLabel(path: string): string {
  if (LABELS[path.replace(/^\/|\/$/g, "")]) return LABELS[path.replace(/^\/|\/$/g, "")];
  const seg = path.split("/").filter(Boolean).pop() ?? path;
  return seg.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

export default function LandingPageView({ page }: { page: LandingPage }) {
  const schemas = page.jsonld;
  const hero = page.images.find((i) => i.slot.includes("首屏") || i.slot.toLowerCase().includes("hero")) ?? page.images[0];
  const otherImages = page.images.filter((i) => i !== hero);

  return (
    <>
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <article className="content-wrap lp-root">
        <header className="lp-hero">
          <div className="lp-hero-copy">
            <div className="micro-label" style={{ color: "var(--brass)" }}>THE COMPLEXION · SHOPPING GUIDE</div>
            <h1 className="display text-4xl sm:text-6xl leading-tight mt-4">{page.h1}</h1>
            {hero && (
              <p className="lp-intro">{renderInline(page.intro, "intro")}</p>
            )}
            <p className="lp-whatsapp">
              Questions before you order? WhatsApp us at{" "}
              <a href="https://wa.me/12025798256" className="underline underline-offset-4">+1 (202) 579-8256</a>.
            </p>
          </div>
          {hero && (
            <figure className="lp-hero-figure">
              {hero.path.endsWith(".png") ? (
                <picture>
                  <source srcSet={asset(hero.path.replace(/\.png$/, ".webp"))} type="image/webp" />
                  <img src={asset(hero.path)} alt={hero.alt} className="lp-hero-img" width={720} height={720} fetchPriority="high" />
                </picture>
              ) : (
                <img src={asset(hero.path)} alt={hero.alt} className="lp-hero-img" width={720} height={720} fetchPriority="high" />
              )}
            </figure>
          )}
        </header>

        <div className="lp-body">
          {page.body.map((sec, si) => (
            <section key={`sec${si}`} className="lp-section">
              <h2 className="display text-2xl sm:text-3xl mb-4">{sec.heading}</h2>
              {sec.blocks.map((b, bi) => (
                <Block key={`s${si}-b${bi}`} text={b} id={`s${si}-b${bi}`} />
              ))}
            </section>
          ))}
        </div>

        {page.products.length > 0 && (
          <section className="lp-section">
            <h2 className="display text-2xl sm:text-3xl mb-4">The pieces, at their real prices</h2>
            <div className="lp-table-wrap">
              <table className="lp-table">
                <thead><tr><th>Product</th><th>Price</th><th>Why it is here</th></tr></thead>
                <tbody>
                  {page.products.map((p, i) => (
                    <tr key={i}>
                      <td><Link href={p.link} className="underline underline-offset-4">{p.name}</Link></td>
                      <td>{p.price}</td>
                      <td>{p.pitch}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {otherImages.length > 0 && (
          <section className="lp-section">
            <h2 className="display text-2xl sm:text-3xl mb-4">The objects</h2>
            <div className="lp-gallery">
              {otherImages.map((im, i) => (
                <figure key={i} className="lp-figure">
                  <img src={asset(im.path)} alt={im.alt} className="lp-img" loading="lazy" width={560} height={560} />
                  <figcaption className="micro-label mt-2">{im.slot}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        <section className="lp-section">
          <h2 className="display text-2xl sm:text-3xl mb-5">Frequently asked questions</h2>
          <div className="lp-faq">
            {page.faqs.map((f, i) => (
              <div key={i} className="lp-faq-item">
                <h3 className="lp-faq-q">{f.q}</h3>
                <p className="lp-p">{renderInline(f.a, `faq${i}`)}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="lp-section lp-related">
          <h2 className="display text-2xl sm:text-3xl mb-4">Keep reading</h2>
          <ul className="lp-links">
            {page.links.map((href, i) => (
              <li key={i}><Link href={href} className="underline underline-offset-4">{linkLabel(href)}</Link></li>
            ))}
          </ul>
          <p className="lp-whatsapp mt-6">
            Still deciding? WhatsApp +1 (202) 579-8256 and tell us what you are feeding.
          </p>
        </section>
      </article>
    </>
  );
}
