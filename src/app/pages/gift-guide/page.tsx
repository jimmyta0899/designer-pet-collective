import type { Metadata } from "next";
import Link from "next/link";
import { HOLIDAY } from "@/lib/holiday";

export const metadata: Metadata = {
  title: "Christmas Gift Guide",
  description:
    "Five kinds of pet, five places to start. A short Christmas gift guide to RowRowland bowls and MMCHOKK pet fashion.",
  alternates: { canonical: "/pages/gift-guide/" },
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
  return (
    <div className="content-wrap py-16 min-h-[70vh]">
      <div className="max-w-3xl mx-auto">
        <div className="micro-label mb-4">{HOLIDAY.kicker} · {HOLIDAY.dates}</div>
        <h1 className="display text-6xl mb-6">The Christmas Gift Guide</h1>
        <p className="text-lg mb-12" style={{ color: "var(--stone)" }}>
          Five kinds of pet, five places to start. Pick the personality — then the piece.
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

        <section id="christmas-gifts" className="mb-12 scroll-mt-28" style={{ background: "var(--paper)", padding: "28px" }}>
          <h2 className="display text-3xl mb-4">Gifts with your order</h2>
          <p className="text-sm mb-3" style={{ color: "var(--stone)" }}>
            Spend $89, $139 or $189 during {HOLIDAY.dates} and we add a free gift: a free sponge over $89,
            a free replacement set over $139, or a free crystal collar over $189.
          </p>
          <p className="text-sm mb-3" style={{ color: "var(--stone)" }}>{HOLIDAY.rule}</p>
          <p className="text-sm mb-3" style={{ color: "var(--stone)" }}>{HOLIDAY.giftBox}</p>
          <p className="text-sm" style={{ color: "var(--stone)" }}>{HOLIDAY.delivery}</p>
        </section>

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
