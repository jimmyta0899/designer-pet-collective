import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: { absolute: "Christmas Gift Guide | THE COMPLEXION" },
  description: "A Christmas gift guide to RowRowland magnetic bowls and MMCHOKK pet fashion. Five kinds of pet, five places to start, from crystal collars to matching outfits.",
  alternates: { canonical: "/pages/gift-guide/" },
  robots: { index: false, follow: true },
};

const PEOPLE: {
  who: string;
  line: string;
  picks: { name: string; price: string; slug: string }[];
}[] = [
  {
    who: "The playful one",
    line: "Turns every walk into a game and every new outfit into a costume change.",
    picks: [{ name: "Perfectly Paired Set", price: "$99.98", slug: "perfectly-paired-set" }],
  },
  {
    who: "The pampered one",
    line: "Already has a bed in every room. Give the one thing they don't have.",
    picks: [{ name: "European Crystal Collar", price: "$79.99", slug: "european-crystal-dog-collar" }],
  },
  {
    who: "The comfort-seeker",
    line: "Happiest curled up somewhere warm, in no hurry to move.",
    picks: [
      { name: "Striped Sweater", price: "$59.99", slug: "striped-dog-sweater" },
      { name: "Dog Hoodie", price: "$59.99", slug: "dog-hoodie" },
    ],
  },
  {
    who: "The foodie",
    line: "Lives for the sound of the bowl. Dinner is the best part of the day.",
    picks: [
      { name: "Magnetic Wind Erosion Bowl", price: "$79.99", slug: "wind-erosion-slow-feeder-dog-bowl" },
      { name: "Magnetic Boulder Bowl", price: "$81.99", slug: "giant-rock-cat-bowl" },
      { name: "Magnetic Volcano Bowl", price: "$83.99", slug: "volcano-dog-bowl" },
      { name: "Magnetic Lake Bowl", price: "$85.99", slug: "lake-slow-feeder-cat-bowl" },
      { name: "Magnetic Wind Erosion Bowl", price: "$79.99", slug: "wind-erosion-slow-feeder-dog-bowl" },
    ],
  },
  {
    who: "The walk-lover",
    line: "Knows the route better than you do, and expects to be seen on it.",
    picks: [
      { name: "Cinque Terre Harness", price: "$64.99", slug: "cinque-terre-dog-harness" },
      { name: "European Crystal Collar", price: "$79.99", slug: "european-crystal-dog-collar" },
    ],
  },
];

export default function GiftGuidePage() {
  const postSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: "The Christmas Gift Guide",
    description: "A Christmas gift guide to RowRowland magnetic bowls and MMCHOKK pet fashion. Five kinds of pet, five places to start, from crystal collars to matching outfits.",
    author: { "@type": "Organization", name: "THE COMPLEXION", url: "https://thecomplexion.com" },
    publisher: { "@type": "Organization", name: "THE COMPLEXION" },
    mainEntityOfPage: { "@type": "WebPage", "@id": "https://thecomplexion.com/pages/gift-guide/" },
  };
  return (
    <div className="content-wrap py-16 min-h-[70vh]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(postSchema) }} />
      <div className="max-w-3xl mx-auto">
        <div className="micro-label mb-4">Pet Gift Guide · Archived holiday edition</div>
        <h1 className="display text-6xl mb-6">The Christmas Gift Guide</h1>
        <p className="text-lg mb-6" style={{ color: "var(--stone)" }}>
          Five kinds of pet, five places to start. Pick the personality — then the piece.
        </p>
        <p className="text-base mb-12" style={{ color: "var(--stone)" }}>
          Archived holiday guide. This page was written for the 2026 Christmas season. The Dec 5–11 gift-with-purchase promotion has ended and no seasonal offer applies; product links and listed prices are kept for reference.
        </p>

        {PEOPLE.map((p) => (
          <section key={p.who} className="mb-12 pb-10 border-b hairline">
            <h2 className="display text-3xl mb-3">{p.who}</h2>
            <p className="mb-5" style={{ color: "var(--stone)" }}>{p.line}</p>
            <ul className="space-y-3">
              {p.picks.map((pick) => (
                <li key={`${p.who}-${pick.slug}`}>
                  <Link href={`/products/${pick.slug}`} className="flex justify-between items-baseline gap-4 text-sm">
                    <span className="underline underline-offset-4">{pick.name}</span>
                    <span style={{ color: "var(--stone)" }}>{pick.price}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <div className="flex flex-wrap gap-4">
          <Link href="/collections/designer-dog-bowls" className="btn-ink">Shop the bowls</Link>
          <Link href="/collections/designer-dog-clothes" className="btn-ink">Shop the fashion</Link>
        </div>

        <div className="pt-10 mt-10 border-t hairline">
          <Link href="/" className="text-sm underline underline-offset-4">Back to the store →</Link>
        </div>
      </div>
    </div>
  );
}
