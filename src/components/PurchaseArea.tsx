"use client";

import { useState, useEffect } from "react";
import { useCart } from "@/components/CartProvider";
import { SizeGuideButton } from "@/components/SizeGuide";
import MagneticBuilder from "@/components/MagneticBuilder";
import type { Product } from "@/lib/products";

export default function PurchaseArea({ product }: { product: Product }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [color, setColor] = useState(product.colorName);
  const [size, setSize] = useState("");
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 520);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const needSize = product.sizeGuide && (product.sizes?.length ?? 0) > 0;
  const canAdd = !needSize || size !== "";
  // A launch page shows no "to be confirmed" placeholders.
  const bullets = product.bullets.filter((b) => !/to be confirmed/i.test(b));

  const addToBag = () => {
    if (!canAdd) return;
    // A set adds one of each piece; the bag shows them as separate lines so the
    // buyer can still change or drop either half.
    if (product.bundle?.length) {
      product.bundle.forEach((slug) => add(slug, 1));
      return;
    }
    add(product.slug, qty, size || undefined);
  };

  return (
    <>
      <div className="md:sticky md:top-28 self-start">
        <div className="micro-label mb-3">{product.brand} · {product.series}</div>
        <h1 className="display text-5xl mb-3 leading-tight">{product.h1 ?? product.name}</h1>
        <p className="display text-xl mb-4" style={{ color: "var(--stone)" }}>{product.tagline}</p>
        <p className="text-2xl mb-7">${product.price.toFixed(2)}</p>

        <ul className="space-y-3 mb-8">
          {bullets.map((b, i) => (
            <li key={i} className="flex gap-3 text-[14px] leading-relaxed">
              <span style={{ color: "var(--brass)" }}>—</span><span>{b}</span>
            </li>
          ))}
        </ul>

        {/* Colour selector — swatch squares for MMCHOKK, dots for RowRowland */}
        <div className="mb-6">
          <div className="micro-label mb-3">Colour · {color}</div>
          <div className="flex gap-2">
            {[product.colorName, "Bone", "Ink"].map((c, i) => {
              const hex = i === 0 ? product.colorHex : c === "Bone" ? "#F7F3EC" : "#1C1A17";
              return (
                <button key={c} onClick={() => setColor(c)} aria-label={c}
                  className={needSize ? "w-9 h-9 border-2" : "w-8 h-8 rounded-full border-2"}
                  style={{ background: hex, borderColor: color === c ? "var(--ink)" : "var(--line)" }} />
              );
            })}
          </div>
        </div>

        {/* Size selector + Measure Guide BEFORE the add button (UI guide §9) */}
        {needSize && (
          <div className="mb-5">
            <div className="flex items-center justify-between mb-3">
              <span className="micro-label">Size {size && `· ${size}`}</span>
              <SizeGuideButton />
            </div>
            <div className="flex gap-2">
              {(product.sizes ?? []).map((s) => s.size).map((s) => (
                <button key={s} onClick={() => setSize(s)}
                  className="w-12 h-11 border text-sm"
                  style={{ borderColor: size === s ? "var(--ink)" : "var(--line)", background: size === s ? "var(--ink)" : "transparent", color: size === s ? "var(--bone)" : "var(--ink)" }}>
                  {s}
                </button>
              ))}
            </div>
            <p className="text-[12px] mt-3" style={{ color: "var(--stone)" }}>Between sizes? Size up.</p>
          </div>
        )}

        {/* Qty + Add */}
        <div className="flex items-center gap-4 mb-4">
          <div className="flex items-center border hairline">
            <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-10 h-12" aria-label="Decrease">−</button>
            <span className="w-8 text-center text-sm">{qty}</span>
            <button onClick={() => setQty(qty + 1)} className="w-10 h-12" aria-label="Increase">+</button>
          </div>
          <button onClick={addToBag} className="btn-ink flex-1" disabled={!canAdd}>
            Add to Bag
          </button>
        </div>
        {!canAdd && <p className="text-[12px] mb-4" style={{ color: "var(--stone)" }}>Please select a size first.</p>}

        <p className="micro-label">Ships from our brand partners, 5–11 days · Free shipping over $50</p>

        {/* Magnetic builder — only RowRowland bowls */}
        {product.builder && <MagneticBuilder product={product} />}
      </div>

      {/* Sticky buy bar — appears after first screen */}
      {stuck && (
        <div className="fixed top-0 left-0 right-0 z-30 flex items-center justify-between px-5 py-3 border-b hairline shy-shadow md:hidden"
          style={{ background: "var(--bone)" }}>
          <div>
            <div className="text-sm">{product.name}</div>
            <div className="text-xs" style={{ color: "var(--stone)" }}>${product.price.toFixed(2)}</div>
          </div>
          <button onClick={addToBag} className="px-5 py-2 text-xs tracking-widest" style={{ background: "var(--ink)", color: "var(--bone)" }} disabled={!canAdd}>
            Add to Bag
          </button>
        </div>
      )}
    </>
  );
}
