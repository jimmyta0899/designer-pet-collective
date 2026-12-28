import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { POSTS, POST_TABLES, POST_FAQS } from "@/lib/blog";
import { JOURNAL_POST } from "@/lib/brand-content";
import { ALL_PRODUCTS } from "@/lib/products";
import { asset } from "@/lib/assets";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import { imgDims } from "@/lib/image-dims";

const FIELD_NOTE_SLUG = "energy-island-with-lululemon";
const IMAGE_ALT = "Field note photograph from the collaboration";

function imageOf(item: unknown): { src: string; alt: string } {
  if (typeof item === "string") return { src: item, alt: IMAGE_ALT };
  if (item && typeof item === "object") {
    const o = item as { src?: unknown; alt?: unknown };
    if (typeof o.src === "string") {
      return { src: o.src, alt: typeof o.alt === "string" ? o.alt : IMAGE_ALT };
    }
  }
  return { src: "", alt: "" };
}

function textOf(item: unknown): string {
  if (typeof item === "string") return item;
  if (item && typeof item === "object") {
    const o = item as { p?: unknown; text?: unknown; body?: unknown };
    for (const v of [o.p, o.text, o.body]) if (typeof v === "string") return v;
  }
  return "";
}

/** Render the small markdown subset used in polished posts: **bold** and [label](/internal-path). */
function renderInline(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;
  let last = 0, k = 0, m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const tok = m[0];
    if (tok.startsWith("**")) {
      out.push(<strong key={k++}>{tok.slice(2, -2)}</strong>);
    } else {
      const mm = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(tok);
      if (mm) out.push(<Link key={k++} href={mm[2]} className="underline underline-offset-4 hover:opacity-70">{mm[1]}</Link>);
      else out.push(tok);
    }
    last = m.index + tok.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function generateStaticParams() {
  return Array.from(new Set([...POSTS.map((p) => p.slug), FIELD_NOTE_SLUG])).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  if (slug === FIELD_NOTE_SLUG) {
    return { title: JOURNAL_POST.title, description: JOURNAL_POST.excerpt, alternates: { canonical: `/blogs/guides/${FIELD_NOTE_SLUG}/` } };
  }
  const p = POSTS.find((x) => x.slug === slug);
  return p ? { title: p.metaTitle ?? p.title, description: p.metaDescription ?? p.intro, alternates: { canonical: p.canonical ?? `/blogs/guides/${p.slug}/` } } : {};
}

function FieldNote() {
  const images = (JOURNAL_POST.images as unknown[]).map(imageOf).filter((x) => x.src);
  const paragraphs = (JOURNAL_POST.paragraphs as unknown[]).map(textOf).filter(Boolean);
  const quote = textOf(JOURNAL_POST.pullQuote);
  const more = POSTS.filter((p) => p.slug !== FIELD_NOTE_SLUG).slice(0, 3);
  const featured = ALL_PRODUCTS.find((p) => p.slug === "wind-erosion-slow-feeder-dog-bowl");

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: JOURNAL_POST.title,
    description: JOURNAL_POST.excerpt,
    datePublished: JOURNAL_POST.date,
    mainEntityOfPage: `https://guapopet.com/blogs/guides/${FIELD_NOTE_SLUG}/`,
    author: { "@type": "Organization", name: "GuapoPet" },
    publisher: { "@type": "Organization", name: "GuapoPet", url: "https://guapopet.com" },
  };

  return (
    <>
      <article className="content-wrap py-16 min-h-[70vh]">
        <div className="max-w-3xl mx-auto">
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span className="micro-label" style={{ color: "var(--brass)" }}>{JOURNAL_POST.category}</span>
            <span className="text-xs" style={{ color: "var(--stone)" }}>{JOURNAL_POST.date} · Field note</span>
          </div>
          <h1 className="display text-5xl sm:text-6xl leading-tight mb-8">{JOURNAL_POST.title}</h1>

          <Reveal>
            <p className="fn-lead display text-2xl sm:text-3xl mb-12">{JOURNAL_POST.lead}</p>
          </Reveal>

          {images[0] && (
            <Reveal>
              <figure className="fn-figure mb-12">
                <img {...imgDims(images[0].src)} src={asset(images[0].src)} alt={images[0].alt} className="fn-image" />
                <figcaption className="micro-label mt-3">Energy Island, 2026</figcaption>
              </figure>
            </Reveal>
          )}

          <div className="fn-body">
            {paragraphs.map((p, i) => (
              <Reveal key={i}>
                <p className={`fn-paragraph ${i === 0 ? "fn-paragraph-lead" : ""}`}>{p}</p>
                {i === 1 && quote && (
                  <blockquote className="fn-quote">
                    <span className="display text-3xl sm:text-4xl leading-tight">{quote}</span>
                    <span className="micro-label mt-5 block">RowRowland × lululemon</span>
                  </blockquote>
                )}
              </Reveal>
            ))}
          </div>

          {images.slice(1).map((im, i) => (
            <Reveal key={i}>
              <figure className="fn-figure mt-12">
                <img {...imgDims(im.src)} src={asset(im.src)} alt={im.alt} className="fn-image" />
              </figure>
            </Reveal>
          ))}

          <div className="mt-16 pt-10 border-t hairline flex flex-wrap items-end justify-between gap-8">
            <div>
              <div className="micro-label mb-3">The collection</div>
              <p className="display text-3xl">Landform Series</p>
            </div>
            <Link href="/brands/rowrowland/" className="btn-ink">Back to RowRowland</Link>
          </div>
        </div>
      </article>

      {featured && (
        <section className="content-wrap section-sm border-t hairline">
          <div className="micro-label mb-6">Mentioned in this field note</div>
          <div className="max-w-xs">
            <ProductCard product={featured} index={0} />
          </div>
        </section>
      )}

      <section className="content-wrap section-sm border-t hairline">
        <div className="micro-label mb-6">Keep reading</div>
        <div className="grid md:grid-cols-3 gap-8">
          {more.map((p) => (
            <Link key={p.slug} href={`/blogs/guides/${p.slug}`} className="group">
              <h2 className="display text-2xl mb-2 group-hover:underline">{p.title}</h2>
              <p className="text-sm" style={{ color: "var(--stone)" }}>{p.intro}</p>
            </Link>
          ))}
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
    </>
  );
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = POSTS.find((x) => x.slug === slug);
  if (!post) notFound();
  if (slug === FIELD_NOTE_SLUG) return <FieldNote />;

  const related = post.products.map((s) => ALL_PRODUCTS.find((p) => p.slug === s)).filter(Boolean) as typeof ALL_PRODUCTS;
  const more = POSTS.filter((p) => p.slug !== slug).slice(0, 3);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.intro,
    datePublished: post.date,
    mainEntityOfPage: `https://guapopet.com/blogs/guides/${post.slug}/`,
    author: post.byline ? { "@type": "Person", name: post.byline } : { "@type": "Organization", name: "GuapoPet" },
    publisher: { "@type": "Organization", name: "GuapoPet", url: "https://guapopet.com" },
  };

  const faqs = POST_FAQS[post.slug] ?? [];
  const faqSchema = faqs.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  } : null;
  const steps = post.steps ?? [];
  const howToSchema = steps.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: post.title,
    description: post.intro,
    step: steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.name, text: s.text })),
  } : null;

  return (
    <>
      <article className="content-wrap py-16 min-h-[70vh]">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-3 mb-5">
            <span className="micro-label" style={{ color: "var(--brass)" }}>{post.category}</span>
            <span className="text-xs" style={{ color: "var(--stone)" }}>{post.readMin} min read · {post.date}</span>
          </div>
          <h1 className="display text-6xl leading-tight mb-7">{post.title}</h1>
          <p className="text-xl leading-relaxed mb-12" style={{ color: "var(--stone)" }}>{post.intro}</p>
          {post.byline && <p className="text-xs mb-10" style={{ color: "var(--stone)" }}>{post.byline}</p>}

          {post.hero && (
            <figure className="mb-12">
              <img {...imgDims(post.hero.src)} src={asset(post.hero.src)} alt={post.hero.alt} className="w-full h-auto" loading="eager" />
            </figure>
          )}

          <div className="space-y-10">
            {post.sections.map((s, i) => (
              <section key={i}>
                {s.h && <h2 className="display text-3xl mb-4">{s.h}</h2>}
                <p className="leading-[1.8]" style={{ color: "var(--stone)" }}>{renderInline(s.p)}</p>
              </section>
            ))}
          </div>

          {(POST_TABLES[post.slug] || []).map((tb, ti) => (
            <section key={ti} className="mt-12">
              {tb.title && <h2 className="display text-3xl mb-4">{tb.title}</h2>}
              <div className="overflow-x-auto">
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
            </section>
          ))}

          {steps.length > 0 && (
            <section className="mt-14 pt-10 border-t hairline">
              <h2 className="display text-3xl mb-6">Steps</h2>
              <ol className="space-y-6 list-decimal pl-6">
                {steps.map((s, i) => (
                  <li key={i} className="pl-1">
                    <h3 className="text-lg font-medium mb-2">{s.name}</h3>
                    <p className="leading-[1.8]" style={{ color: "var(--stone)" }}>{s.text}</p>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {related.length > 0 && (
            <section className="mt-16 pt-10 border-t hairline">
              <div className="micro-label mb-6">Mentioned in this guide</div>
              <div className="grid grid-cols-2 gap-5">
                {related.map((p, i) => <ProductCard key={p.slug} product={p} index={i} />)}
              </div>
            </section>
          )}

          {post.readNext && post.readNext.length > 0 && (
            <section className="mt-14 pt-10 border-t hairline">
              <div className="micro-label mb-6">Read next</div>
              <ul className="space-y-3">
                {post.readNext.map((r, i) => (
                  <li key={i}><Link href={r.href} className="display text-xl hover:underline">{r.label}</Link></li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </article>

      <section className="content-wrap section-sm border-t hairline">
        <div className="micro-label mb-6">Keep reading</div>
        <div className="grid md:grid-cols-3 gap-8">
          {more.map((p) => (
            <Link key={p.slug} href={`/blogs/guides/${p.slug}`} className="group">
              <h2 className="display text-2xl mb-2 group-hover:underline">{p.title}</h2>
              <p className="text-sm" style={{ color: "var(--stone)" }}>{p.intro}</p>
            </Link>
          ))}
        </div>
      </section>
      {faqs.length > 0 && (
        <section className="mt-14 pt-10 border-t hairline">
          <h2 className="display text-3xl mb-6">FAQ</h2>
          <div className="space-y-6">
            {faqs.map((f, i) => (
              <div key={i}>
                <h3 className="display text-xl mb-2">{f.q}</h3>
                <p style={{ color: "var(--stone)" }}>{f.a}</p>
              </div>
            ))}
          </div>
        </section>
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      {faqSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      )}
      {howToSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      )}
    </>
  );
}
