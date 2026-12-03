"use client";

import { useCart } from "./CartProvider";
import type { Product } from "@/lib/products";

const LANDFORMS = [
  { name: "Wind Erosion", color: "#E4C93C" },
  { name: "Giant Rock", color: "#8FA3B8" },
  { name: "Volcano", color: "#7C9A3F" },
  { name: "Lake", color: "#9B8EC4" },
];

/**
 * Static "what's in the set" module for the magnetic combo set.
 *
 * It does NOT recompute a price from per-bowl figures: the set is sold as one
 * priced item (see `product.price` above), and the individual bowls are not
 * offered here as separately-priced add-ons. Adding to bag adds the set itself,
 * once — so the bag line and the shown price always agree.
 */
export default function MagneticBuilder({ product }: { product: Product }) {
  const { add } = useCart();

  return (
    <div className="mt-10 p-6 md:p-8" style={{ background: "var(--sand)" }}>
      <div className="micro-label mb-2">The set</div>
      <h3 className="display text-3xl mb-2">One base. Four landforms.</h3>
      <p className="text-sm mb-6" style={{ color: "var(--stone)" }}>
        The Landform Series on one shared magnetic base — swap the bowl, keep the base.
      </p>
      <ul className="flex flex-wrap gap-3 mb-6">
        {LANDFORMS.map((l) => (
          <li key={l.name} className="flex items-center gap-2 px-4 py-2.5 border text-sm"
            style={{ borderColor: "var(--line)", background: "var(--paper)" }}>
            <span className="w-3 h-3 rounded-full" style={{ background: l.color }} aria-hidden="true" />
            {l.name}
          </li>
        ))}
      </ul>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-5 border-t hairline">
        <div>
          <div className="micro-label mb-1">The set · {LANDFORMS.length} landforms + base</div>
          <div className="display text-3xl">${product.price.toFixed(2)}</div>
        </div>
        <button className="btn-ink" onClick={() => add(product.slug, 1)}>
          Add the set to bag
        </button>
      </div>
    </div>
  );
}
