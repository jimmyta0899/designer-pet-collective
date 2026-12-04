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
 * "What's in the set" module for the magnetic combo set.
 *
 * The set is one base + one bowl. The four landforms are a choice, not a
 * four-bowl contents list — the other three are sold as their own bowls.
 * The chosen landform rides on the cart line as `variant`, so the bag can
 * show which one was picked. The price stays `product.price` either way.
 */
export default function MagneticBuilder({
  product,
  landform,
  onLandform,
}: {
  product: Product;
  landform: string;
  onLandform: (name: string) => void;
}) {
  const { add } = useCart();

  return (
    <div className="mt-10 p-6 md:p-8" style={{ background: "var(--sand)" }}>
      <div className="micro-label mb-2">The set</div>
      <h3 className="display text-3xl mb-2">One base. One landform.</h3>
      <p className="text-sm mb-6" style={{ color: "var(--stone)" }}>
        The set includes one magnetic base and one bowl — choose the landform. The other three
        are sold as their own bowls, not extra pieces in this box.
      </p>
      <div className="flex flex-wrap gap-3 mb-6" role="group" aria-label="Choose a landform">
        {LANDFORMS.map((l) => {
          const selected = landform === l.name;
          return (
            <button
              key={l.name}
              type="button"
              onClick={() => onLandform(l.name)}
              aria-pressed={selected}
              className="flex items-center gap-2 px-4 py-2.5 border text-sm"
              style={{
                borderColor: selected ? "var(--ink)" : "var(--line)",
                background: selected ? "var(--ink)" : "var(--paper)",
                color: selected ? "var(--bone)" : "var(--ink)",
              }}>
              <span className="w-3 h-3 rounded-full" style={{ background: l.color }} aria-hidden="true" />
              {l.name}
            </button>
          );
        })}
      </div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-5 border-t hairline">
        <div>
          <div className="micro-label mb-1">The set · 1 base + 1 bowl · {landform}</div>
          <div className="display text-3xl">${product.price.toFixed(2)}</div>
        </div>
        <button className="btn-ink" onClick={() => add(product.slug, 1, undefined, landform)}>
          Add the set to bag
        </button>
      </div>
    </div>
  );
}
