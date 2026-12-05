"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart, resolveLine, lineKey } from "@/components/CartProvider";
import { SITE } from "@/lib/site";
import { HOLIDAY } from "@/lib/holiday";
import { shippingFor } from "@/lib/shipping";

export default function CheckoutPage() {
  const { lines, subtotal, clear } = useCart();
  const shipping = shippingFor(lines);
  const total = subtotal + shipping.amount;
  const [pay, setPay] = useState<"card" | "paypal">("card");
  const [done, setDone] = useState(false);
  const [email, setEmail] = useState("");
  const [giftNote, setGiftNote] = useState("");

  if (done) {
    return (
      <div className="content-wrap py-24 min-h-[70vh] text-center">
        <div className="micro-label mb-4">Order received</div>
        <h1 className="display text-5xl mb-6">Thank you.</h1>
        <p className="max-w-lg mx-auto mb-8" style={{ color: "var(--stone)" }}>
          Your order is in, {email ? `and a confirmation is on its way to ${email}. ` : ""}We&apos;ll notify our brand partners
          and send tracking once it ships — typically within 2–4 weeks.
        </p>
        <Link href="/" className="btn-ink">Continue shopping</Link>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="content-wrap py-24 text-center min-h-[70vh]">
        <h1 className="display text-2xl mb-6">Your bag is empty.</h1>
        <Link href="/collections/designer-dog-bowls" className="btn-ink">Shop the Collection</Link>
      </div>
    );
  }

  const placeOrder = (e: React.FormEvent) => {
    e.preventDefault();
    // Demo flow — replace with real Stripe PaymentIntent / PayPal order capture
    // once merchant accounts are live. Orders are fulfilled manually per plan.
    setDone(true);
    clear();
    try {
      const orders = JSON.parse(localStorage.getItem("tc-orders") || "[]");
      orders.push({ id: `TC-${Date.now()}`, lines, subtotal, email, pay, giftNote, ts: Date.now() });
      localStorage.setItem("tc-orders", JSON.stringify(orders));
    } catch { /* ignore */ }
  };

  return (
    <div className="content-wrap py-16 min-h-[70vh]">
      <h1 className="display text-5xl mb-10">Checkout</h1>
      <form onSubmit={placeOrder} className="grid md:grid-cols-[1fr_420px] gap-12">
        <div className="space-y-10">
          {/* Contact */}
          <section>
            <h2 className="display text-2xl mb-5">Contact</h2>
            <label className="block text-sm mb-2">Your email</label>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
              className="w-full border hairline bg-transparent px-4 py-3 text-sm outline-none focus:border-ink" placeholder="you@example.com" />

            <div id="christmas-card-message">
            <label className="block text-sm mt-6 mb-2">Handwritten card message (free)</label>
            <textarea value={giftNote} onChange={(e) => setGiftNote(e.target.value)} rows={3}
              className="w-full border hairline bg-transparent px-4 py-3 text-sm outline-none focus:border-ink"
              placeholder="What should we write on the card?" />
            <p className="text-xs mt-2" style={{ color: "var(--stone)" }}>
              Christmas Week orders are gift-boxed with the price left off. Leave this blank if you&apos;d rather write the card yourself.
            </p>
            </div>
          </section>

          {/* Shipping */}
          <section>
            <h2 className="display text-2xl mb-5">Shipping address</h2>
            <div className="grid grid-cols-2 gap-4">
              <Field label="First name" required /><Field label="Last name" required />
              <div className="col-span-2"><Field label="Address" required /></div>
              <Field label="City" required /><Field label="State" required />
              <Field label="ZIP" required /><Field label="Country" value="United States" />
            </div>
          </section>

          {/* Payment — card first, PayPal second, per plan */}
          <section>
            <h2 className="display text-2xl mb-5">Payment</h2>
            <div className="flex gap-3 mb-6">
              <button type="button" onClick={() => setPay("card")}
                className={`px-5 py-2.5 border text-sm ${pay === "card" ? "border-ink" : "border-line"}`}
                style={pay === "card" ? { background: "var(--ink)", color: "var(--bone)" } : {}}>Card</button>
              <button type="button" onClick={() => setPay("paypal")}
                className={`px-5 py-2.5 border text-sm ${pay === "paypal" ? "border-ink" : "border-line"}`}
                style={pay === "paypal" ? { background: "var(--ink)", color: "var(--bone)" } : {}}>PayPal</button>
            </div>
            {pay === "card" ? (
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2"><Field label="Card number" required placeholder="4242 4242 4242 4242" /></div>
                <Field label="Expiry" required placeholder="MM / YY" /><Field label="CVC" required placeholder="123" />
              </div>
            ) : (
              <p className="text-sm p-5" style={{ background: "var(--paper)", color: "var(--stone)" }}>
                You'll be redirected to PayPal to complete payment. Venmo is available inside PayPal Checkout.
              </p>
            )}
          </section>
        </div>

        {/* Order summary */}
        <aside className="p-7 self-start" style={{ background: "var(--paper)" }}>
          <h2 className="display text-2xl mb-5">Your order</h2>
          {lines.map((line) => {
            const p = resolveLine(line);
            if (!p) return null;
            return (
              <div key={lineKey(line)} className="flex justify-between items-center py-3 border-b hairline text-sm">
                <span>
                  {p.name} <span style={{ color: "var(--stone)" }}>×{line.qty}</span>
                  {line.size && <span className="block text-xs" style={{ color: "var(--stone)" }}>Size {line.size}</span>}
                  {line.color && <span className="block text-xs" style={{ color: "var(--stone)" }}>Colour {line.color}</span>}
                  {line.variant && <span className="block text-xs" style={{ color: "var(--stone)" }}>Landform {line.variant}</span>}
                </span>
                <span>${(p.price * line.qty).toFixed(2)}</span>
              </div>
            );
          })}
          <div className="flex justify-between mt-5 mb-2"><span>Total before shipping</span><span>${subtotal.toFixed(2)}</span></div>
          <div className="flex justify-between mb-1" style={{ color: "var(--stone)" }}><span>Shipping</span><span>{shipping.label}</span></div>
          <div className="flex justify-between mb-4 pt-3 border-t hairline"><span className="display text-xl">Total</span><span className="display text-xl">${total.toFixed(2)}</span></div>
          <p className="text-xs mb-6" style={{ color: "var(--stone)" }}>
            {shipping.free
              ? `${SITE.shipsFrom} · Duties may apply`
              : `Free shipping on 2+ items over $89. ${shipping.smallOnly ? "Tees and sponges only: $5.99." : "Flat $9.99."} Duties may apply.`}
          </p>
          <p className="text-xs mb-6" style={{ color: "var(--stone)" }}>{HOLIDAY.delivery}</p>
          <button type="submit" className="btn-ink w-full">Place order · ${total.toFixed(2)}</button>
          <p className="text-[11px] mt-4 text-center" style={{ color: "var(--stone)" }}>
            Demo checkout — no real charge. Stripe + PayPal go live once merchant accounts are verified.
          </p>
        </aside>
      </form>
    </div>
  );
}

function Field({ label, required, placeholder, value }: { label: string; required?: boolean; placeholder?: string; value?: string }) {
  return (
    <div>
      <label className="block text-xs mb-1.5" style={{ color: "var(--stone)" }}>{label}</label>
      <input required={required} placeholder={placeholder} defaultValue={value}
        className="w-full border hairline bg-transparent px-4 py-3 text-sm outline-none focus:border-ink" />
    </div>
  );
}
