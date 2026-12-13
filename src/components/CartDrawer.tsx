"use client";

import Link from "next/link";
import { useCart, resolveLine, lineKey } from "./CartProvider";
import { shippingFor, thresholdSubtotalFor, FREE_SHIPPING_THRESHOLD } from "@/lib/shipping";

export default function CartDrawer() {
  const { lines, subtotal, setQty, remove, open, setOpen } = useCart();
  if (!open) return null;
  const thresholdSubtotal = thresholdSubtotalFor(lines);
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - thresholdSubtotal);
  const shipping = shippingFor(lines);
  const total = subtotal + shipping.amount;
  const shipPct = Math.min(100, Math.max(0, (thresholdSubtotal / FREE_SHIPPING_THRESHOLD) * 100));

  return (
    <div className="fixed inset-0 z-[60] flex justify-end" role="dialog" aria-label="Shopping bag">
      <button className="absolute inset-0 bg-ink/30" onClick={() => setOpen(false)} aria-label="Close bag" />
      <aside className="relative h-full w-full max-w-md flex flex-col shy-shadow" style={{ background: "var(--paper)" }}>
        <div className="flex items-center justify-between px-6 py-6 border-b hairline">
          <span className="display text-2xl">Your Bag</span>
          <button onClick={() => setOpen(false)} className="text-xs tracking-widest">CLOSE</button>
        </div>
        <div className="px-6 py-3 text-sm" style={{ color: "var(--text-secondary)" }}>
          <p>{remaining > 0 ? `You're $${remaining.toFixed(2)} away from free shipping.` : "You've unlocked free shipping."}</p>
          <div className="ship-progress mt-2" role="progressbar"
            aria-valuemin={0} aria-valuemax={FREE_SHIPPING_THRESHOLD}
            aria-valuenow={Math.min(thresholdSubtotal, FREE_SHIPPING_THRESHOLD)}
            aria-label={remaining > 0 ? `$${remaining.toFixed(2)} away from free shipping` : "Free shipping unlocked"}>
            <div className="ship-progress-fill" style={{ width: `${shipPct}%` }} />
          </div>
        </div>
        <div className="flex-1 overflow-auto px-6">
          {lines.length === 0 && (
            <p className="py-16 text-center" style={{ color: "var(--stone)" }}>Your bag is empty.</p>
          )}
          {lines.map((line) => {
            const p = resolveLine(line);
            if (!p) return null;
            const href = `/products/${p.parentSlug ?? p.slug}`;
            return (
              <div key={lineKey(line)} className="flex gap-4 py-5 border-b hairline">
                <Link href={href} onClick={() => setOpen(false)}>
                  <img src={p.images[0].src} alt={p.images[0].alt} className="w-20 h-24 object-cover" style={{ background: "var(--sand)" }} />
                </Link>
                <div className="flex-1">
                  <Link href={href} onClick={() => setOpen(false)} className="display text-lg">{p.name}</Link>
                  {line.size && (
                    <div className="text-sm mt-1">Size {line.size}</div>
                  )}
                  {line.color && (
                    <div className="text-sm mt-1">Colour {line.color}</div>
                  )}
                  {line.variant && (
                    <div className="text-sm mt-1">Landform {line.variant}</div>
                  )}
                  <div className="text-sm mt-1" style={{ color: "var(--stone)" }}>${p.price.toFixed(2)}</div>
                  <div className="flex items-center gap-3 mt-3">
                    <button onClick={() => setQty(lineKey(line), line.qty - 1)} className="w-7 h-7 border hairline" aria-label="Decrease">−</button>
                    <span className="text-sm w-5 text-center">{line.qty}</span>
                    <button onClick={() => setQty(lineKey(line), line.qty + 1)} className="w-7 h-7 border hairline" aria-label="Increase">+</button>
                    <button onClick={() => remove(lineKey(line))} className="ml-auto text-xs underline" style={{ color: "var(--stone)" }}>Remove</button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="p-6 border-t hairline">
          <div className="flex justify-between mb-2">
            <span>Subtotal</span><span className="display text-lg">${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between mb-2 text-sm" style={{ color: "var(--stone)" }}>
            <span>Shipping</span><span>{shipping.label}</span>
          </div>
          <div className="flex justify-between mb-5">
            <span>Total</span><span className="display text-xl">${total.toFixed(2)}</span>
          </div>
          <Link href="/checkout" onClick={() => setOpen(false)}
            className="btn-ink w-full">Checkout</Link>
          <p className="text-xs mt-3 text-center" style={{ color: "var(--stone)" }}>
            Free shipping on 2+ items over $89. Tees and sponges only: $5.99; other orders: $9.99.
          </p>
        </div>
      </aside>
    </div>
  );
}
