"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/CartProvider";
import { SizeGuideButton } from "@/components/SizeGuide";
import MagneticBuilder from "@/components/MagneticBuilder";
import { getCartProduct, type Product } from "@/lib/products";
import { HOLIDAY, giftTierFor } from "@/lib/holiday";
import { thresholdSubtotalFor } from "@/lib/shipping";

export default function PurchaseArea({ product }: { product: Product }) {
  const { add, lines } = useCart();
  const thresholdSubtotal = thresholdSubtotalFor(lines);
  const [qty, setQty] = useState(1);
  const [size, setSize] = useState("");
  // "standard" = the bowl with its base; a refill slug = the replacement SKU.
  const [format, setFormat] = useState("standard");
  const chosen = format === "standard" ? product : getCartProduct(format);
  const chosenPrice = chosen?.price ?? product.price;
  const refills = product.refills ?? [];
  // The set's landform is chosen in the builder below; the main buy button uses
  // the same value so both add paths put the same thing in the bag.
  const [landform, setLandform] = useState("Wind Erosion");
  // Each colourway is its own SKU; the chosen one rides on the cart line.
  const [color, setColor] = useState(product.colorOptions?.[0]?.name ?? "");
  const gift = giftTierFor(thresholdSubtotal);
  const toFreeSponge = Math.max(0, HOLIDAY.tiers[0].threshold - thresholdSubtotal);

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
    if (product.builder) {
      add(product.slug, qty, undefined, landform);
      return;
    }
    if (format !== "standard" && chosen) {
      add(chosen.slug, qty);
      return;
    }
    add(product.slug, qty, size || undefined, undefined, color || undefined);
  };

  return (
    <>
      <div className="md:sticky md:top-28 self-start">
        <div className="micro-label mb-3">{product.brand} · {product.series}</div>
        <h1 className="display text-5xl mb-3 leading-tight">{product.h1 ?? product.name}</h1>
        <p className="display text-xl mb-4" style={{ color: "var(--stone)" }}>{product.tagline}</p>
        <p className="text-2xl mb-4">${chosenPrice.toFixed(2)}</p>

        {/* Trust bar — the three promises already stated on the site, directly
            under the price. Numbers are copied, not re-priced. */}
        <ul className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[11px] tracking-[0.02em] mb-7 pb-4 border-b hairline"
          style={{ color: "var(--stone)" }}>
          <li>Free shipping on 2+ items over $89</li>
          <li aria-hidden="true" style={{ color: "var(--line)" }}>·</li>
          <li>30-day returns</li>
          <li aria-hidden="true" style={{ color: "var(--line)" }}>·</li>
          <li>
            <a className="underline underline-offset-4" href="https://wa.me/12025798256" target="_blank" rel="noopener noreferrer">
              WhatsApp +1 (202) 579-8256
            </a>
          </li>
        </ul>

        <ul className="space-y-3 mb-8">
          {bullets.map((b, i) => (
            <li key={i} className="flex gap-3 text-[14px] leading-relaxed">
              <span style={{ color: "var(--brass)" }}>—</span><span>{b}</span>
            </li>
          ))}
        </ul>

        {/* Colour — each colourway is a separate SKU, chosen here and carried
            on the cart line. No invented swatches: only the brand's real two. */}
        {product.colorOptions && product.colorOptions.length > 0 ? (
          <div className="mb-6">
            <div className="micro-label mb-3">Colour · {color}</div>
            <div className="flex flex-wrap gap-2">
              {product.colorOptions.map((c) => {
                const selected = color === c.name;
                return (
                  <button key={c.name} type="button" onClick={() => setColor(c.name)} aria-pressed={selected}
                    className="flex items-center gap-2 px-3 py-2 border text-sm"
                    style={{
                      borderColor: selected ? "var(--ink)" : "var(--line)",
                      background: selected ? "var(--ink)" : "transparent",
                      color: selected ? "var(--bone)" : "var(--ink)",
                    }}>
                    <span className="w-4 h-4 rounded-full border" aria-hidden="true"
                      style={{ background: c.hex, borderColor: "var(--line)" }} />
                    {c.name}
                  </button>
                );
              })}
            </div>
            <p className="text-[12px] mt-2" style={{ color: "var(--stone)" }}>Each colourway is a separate piece.</p>
          </div>
        ) : product.colorName ? (
          <div className="mb-6">
            <div className="micro-label mb-3">Colour · {product.colorName}</div>
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-full border-2" aria-hidden="true"
                style={{ background: product.colorHex, borderColor: "var(--line)" }} />
            </div>
          </div>
        ) : null}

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

        {/* Format / refill SKU — a replacement is sold under the same page, never
            as a standalone listing. A null price is shown but cannot be bought. */}
        {refills.length > 0 && (
          <div className="mb-6">
            <div className="micro-label mb-3">Format</div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setFormat("standard")}
                className="px-4 py-2.5 border text-sm text-left"
                style={{ borderColor: format === "standard" ? "var(--ink)" : "var(--line)", background: format === "standard" ? "var(--ink)" : "transparent", color: format === "standard" ? "var(--bone)" : "var(--ink)" }}>
                Standard · with Magnet Square base — ${product.price.toFixed(2)}
              </button>
              {refills.map((r) => {
                const available = r.price !== null && r.slug;
                const selected = format === r.slug;
                return (
                  <button
                    key={r.label}
                    onClick={() => available && setFormat(r.slug!)}
                    disabled={!available}
                    className="px-4 py-2.5 border text-sm text-left disabled:opacity-45"
                    style={{ borderColor: selected ? "var(--ink)" : "var(--line)", background: selected ? "var(--ink)" : "transparent", color: selected ? "var(--bone)" : "var(--ink)" }}>
                    {r.label}{r.price != null ? ` — $${r.price.toFixed(2)}` : ""}
                  </button>
                );
              })}
            </div>
          </div>
        )}
        {product.builder && (
          <p className="text-[12px] mb-3" style={{ color: "var(--stone)" }}>
            Set includes 1 base + 1 bowl · Landform: <span style={{ color: "var(--ink)" }}>{landform}</span> (choose below)
          </p>
        )}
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

        <div id="christmas-gift-note" className="mt-4 space-y-2 text-[12px] leading-relaxed" style={{ color: "var(--stone)" }}>
          <p style={{ color: gift ? "var(--ink)" : "var(--brass)" }}>
            {gift
              ? `Your order includes a free ${gift.gift}.`
              : `You're $${toFreeSponge.toFixed(2)} away from a free sponge.`}
          </p>
          <p>
            {HOLIDAY.kicker} · {HOLIDAY.dates} · <Link href="/pages/gift-guide/#christmas-gifts" className="underline underline-offset-4">gift details</Link>
          </p>
          <p>{HOLIDAY.giftBox}</p>
          <p>{HOLIDAY.delivery}</p>
        </div>

        {/* Magnetic builder — only RowRowland bowls */}
        {product.builder && <MagneticBuilder product={product} landform={landform} onLandform={setLandform} />}
      </div>

      {/* Mobile fixed buy bar — price + Add to Bag always on screen (first screen included). */}
      <div className="fixed bottom-0 left-0 right-0 z-30 flex items-center justify-between px-5 py-3 border-t hairline shy-shadow md:hidden"
        style={{ background: "var(--bone)" }}>
        <div>
          <div className="text-sm">{product.name}</div>
          <div className="text-xs" style={{ color: "var(--stone)" }}>${chosenPrice.toFixed(2)}</div>
        </div>
        <button onClick={addToBag} className="px-5 py-2 text-xs tracking-widest" style={{ background: "var(--ink)", color: "var(--bone)" }} disabled={!canAdd}>
          Add to Bag
        </button>
      </div>
    </>
  );
}
