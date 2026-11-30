"use client";

import { useState } from "react";
import { useCart } from "./CartProvider";
import type { Product } from "@/lib/products";

const LANDform = [
  { name: "Wind Erosion", slug: "wind-erosion-slow-feeder-dog-bowl", price: 44.99, color: "#E4C93C" },
  { name: "Giant Rock", slug: "giant-rock-cat-bowl", price: 44.99, color: "#8FA3B8" },
  { name: "Volcano", slug: "volcano-dog-bowl", price: 44.99, color: "#7C9A3F" },
  { name: "Lake", slug: "lake-slow-feeder-cat-bowl", price: 49.99, color: "#9B8EC4" },
];

/** Static-degraded version of the magnetic builder: pick a bowl, see the
 * combination and running total, add the whole set. Ships on day one; the
 * snap-animation interactive version is phase two (UI guide §8). */
export default function MagneticBuilder({ product }: { product: Product }) {
  const { add } = useCart();
  const [picked, setPicked] = useState<string[]>([product.slug]);
  const basePrice = 0; // base included in set pricing
  const total = picked.reduce((s, slug) => {
    const x = LANDform.find((l) => l.slug === slug);
    return s + (x ? x.price : 0);
  }, basePrice);

  const toggle = (slug: string) =>
    setPicked((prev) => prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]);

  return (
    <div className="mt-10 p-6 md:p-8" style={{ background: "var(--sand)" }}>
      <div className="micro-label mb-2">The magnetic builder</div>
      <h3 className="display text-3xl mb-2">One base. Your landforms.</h3>
      <p className="text-sm mb-6" style={{ color: "var(--stone)" }}>
        Choose the bowls you want on a single magnetic base. The set grows with you.
      </p>
      <div className="flex flex-wrap gap-3 mb-6">
        {LANDform.map((l) => (
          <button key={l.slug} onClick={() => toggle(l.slug)}
            className="flex items-center gap-2 px-4 py-2.5 border text-sm transition-all"
            style={{
              borderColor: picked.includes(l.slug) ? "var(--ink)" : "var(--line)",
              background: picked.includes(l.slug) ? "var(--ink)" : "var(--paper)",
              color: picked.includes(l.slug) ? "var(--bone)" : "var(--ink)",
            }}>
            <span className="w-3 h-3 rounded-full" style={{ background: l.color }} />
            {l.name} ${l.price}
          </button>
        ))}
      </div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-5 border-t hairline">
        <div>
          <div className="micro-label mb-1">Your combination · {picked.length} bowl{picked.length !== 1 ? "s" : ""} + base</div>
          <div className="display text-3xl">${total.toFixed(2)}</div>
        </div>
        <button className="btn-ink" disabled={picked.length === 0}
          onClick={() => picked.forEach((slug) => add(slug, 1))}>
          Add the set to bag
        </button>
      </div>
    </div>
  );
}
