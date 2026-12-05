"use client";

import Link from "next/link";
import { useCart, resolveLine, lineKey } from "@/components/CartProvider";
import HolidayGifts from "@/components/HolidayGifts";
import { shippingFor, thresholdSubtotalFor, FREE_SHIPPING_THRESHOLD } from "@/lib/shipping";
import { SITE } from "@/lib/site";

export default function CartPage() {
  const { lines, subtotal, count, setQty, remove } = useCart();
  const shipping = shippingFor(lines);
  const thresholdSubtotal = thresholdSubtotalFor(lines);
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - thresholdSubtotal);
  const total = subtotal + shipping.amount;

  return (
    <div className="content-wrap py-16 min-h-[70vh]">
      <h1 className="display text-5xl mb-10">Your Bag</h1>
      {lines.length === 0 ? (
        <div className="text-center py-20">
          <p className="display text-2xl mb-6">Your bag is empty.</p>
          <Link href="/collections/designer-dog-bowls" className="btn-ink">Shop the Collection</Link>
          <div className="max-w-xl mx-auto mt-12 text-left"><HolidayGifts compact subtotal={0} /></div>
        </div>
      ) : (
        <>
        <HolidayGifts compact subtotal={thresholdSubtotal} />
        <div className="grid md:grid-cols-[1fr_380px] gap-12">
          <div>
            {lines.map((line) => {
              const p = resolveLine(line);
              if (!p) return null;
              const href = `/products/${p.parentSlug ?? p.slug}`;
              return (
                <div key={lineKey(line)} className="flex gap-6 py-6 border-b hairline">
                  <Link href={href}>
                    <img src={p.images[0].src} alt={p.images[0].alt} className="w-28 h-36 object-cover" style={{ background: "var(--sand)" }} />
                  </Link>
                  <div className="flex-1">
                    <div className="micro-label mb-1">{p.brand}</div>
                    <Link href={href} className="display text-2xl">{p.name}</Link>
                    {line.size && <p className="text-sm mt-1">Size {line.size}</p>}
                    {line.color && <p className="text-sm mt-1">Colour {line.color}</p>}
                    {line.variant && <p className="text-sm mt-1">Landform {line.variant}</p>}
                    <p className="text-sm mt-1" style={{ color: "var(--stone)" }}>${p.price.toFixed(2)}</p>
                    <div className="flex items-center gap-4 mt-4">
                      <div className="flex items-center border hairline">
                        <button onClick={() => setQty(lineKey(line), line.qty - 1)} className="w-9 h-9" aria-label="Decrease">−</button>
                        <span className="w-8 text-center text-sm">{line.qty}</span>
                        <button onClick={() => setQty(lineKey(line), line.qty + 1)} className="w-9 h-9" aria-label="Increase">+</button>
                      </div>
                      <button onClick={() => remove(lineKey(line))} className="text-xs underline" style={{ color: "var(--stone)" }}>Remove</button>
                    </div>
                  </div>
                  <div className="display text-xl">${(p.price * line.qty).toFixed(2)}</div>
                </div>
              );
            })}
          </div>
          <aside className="p-7 self-start" style={{ background: "var(--paper)" }}>
            <h2 className="display text-3xl mb-5">Summary</h2>
            <div className="flex justify-between mb-3"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
            <div className="flex justify-between mb-3" style={{ color: "var(--stone)" }}><span>Shipping</span><span>{shipping.label}</span></div>
            {remaining > 0 && (
              <p className="text-xs mb-4" style={{ color: "var(--brass)" }}>
                {count < 2
                  ? count === 1
                    ? `Add one more item${remaining > 0 ? ` and $${remaining.toFixed(2)}` : ""} for free shipping.`
                    : "Add 2+ items and reach $89 for free shipping."
                  : `Add $${remaining.toFixed(2)} for free shipping.`}
              </p>
            )}
            <div className="flex justify-between pt-4 border-t hairline mb-2"><span className="display text-xl">Total</span><span className="display text-xl">${total.toFixed(2)}</span></div>
            {!shipping.free && (
              <p className="text-xs mb-4" style={{ color: "var(--stone)" }}>
                Free shipping on 2+ items over $89; sponges do not count toward the $89 threshold. Orders of tees and sponges only ship for $5.99; all other orders below the threshold ship for $9.99.
              </p>
            )}
            <Link href="/checkout" className="btn-ink w-full">Checkout</Link>
            <p className="text-xs mt-4 text-center" style={{ color: "var(--stone)" }}>{SITE.shipsFrom}</p>
          </aside>
        </div>
        </>
      )}
    </div>
  );
}
