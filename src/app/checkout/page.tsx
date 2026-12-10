"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useCart, resolveLine, lineKey } from "@/components/CartProvider";
import StripeCardForm from "@/components/StripeCardForm";
import PayPalButton from "@/components/PayPalButton";
import { SITE } from "@/lib/site";
import { HOLIDAY } from "@/lib/holiday";
import { shippingFor } from "@/lib/shipping";

type Paid = { reference: string; amount: number; method: "card" | "paypal" };

export default function CheckoutPage() {
  const { lines, subtotal, clear } = useCart();
  const shipping = shippingFor(lines);
  const total = subtotal + shipping.amount;

  const [method, setMethod] = useState<"card" | "paypal">("card");
  const [email, setEmail] = useState("");
  const [giftNote, setGiftNote] = useState("");
  const [paid, setPaid] = useState<Paid | null>(null);

  const emailOk = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
  const payLines = useMemo(() => lines.map((l) => ({ slug: l.slug, qty: l.qty })), [lines]);

  const onPaid = (method: "card" | "paypal") => (result: { reference: string; amount: number }) => {
    setPaid({ reference: result.reference, amount: result.amount, method });
    clear();
  };

  if (paid) {
    return (
      <div className="content-wrap py-24 min-h-[70vh] text-center">
        <div className="micro-label mb-4">Payment received</div>
        <h1 className="display text-5xl mb-6">Thank you.</h1>
        <p className="max-w-lg mx-auto mb-3" style={{ color: "var(--stone)" }}>
          We received ${paid.amount.toFixed(2)} by {paid.method === "card" ? "card" : "PayPal"}. We&apos;ll confirm
          your order by email, then send tracking once it ships — typically within 2–4 weeks.
        </p>
        <p className="max-w-lg mx-auto mb-8 text-xs" style={{ color: "var(--stone)" }}>
          Payment reference: <span className="font-mono">{paid.reference}</span>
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

  return (
    <div className="content-wrap py-16 min-h-[70vh]">
      <h1 className="display text-5xl mb-10">Checkout</h1>
      <div className="grid md:grid-cols-[1fr_420px] gap-12">
        <div className="space-y-10">
          {/* Contact */}
          <section>
            <h2 className="display text-2xl mb-5">Contact</h2>
            <label className="block text-sm mb-2">Your email</label>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
              className="w-full border hairline bg-transparent px-4 py-3 text-sm outline-none focus:border-ink" placeholder="you@example.com" />
            <p className="text-xs mt-2" style={{ color: "var(--stone)" }}>
              Guest checkout — no account is created and no password is asked for. We use this
              email only for your receipt and tracking.
            </p>
            {!emailOk && (
              <p className="text-xs mt-2" style={{ color: "var(--stone)" }}>
                We need an email to send the order confirmation and tracking.
              </p>
            )}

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

          {/* Payment */}
          <section>
            <h2 className="display text-2xl mb-5">Payment</h2>
            <div className="flex gap-3 mb-6">
              <button type="button" onClick={() => setMethod("card")}
                className={`px-5 py-2.5 border text-sm ${method === "card" ? "border-ink" : "border-line"}`}
                style={method === "card" ? { background: "var(--ink)", color: "var(--bone)" } : {}}>Card</button>
              <button type="button" onClick={() => setMethod("paypal")}
                className={`px-5 py-2.5 border text-sm ${method === "paypal" ? "border-ink" : "border-line"}`}
                style={method === "paypal" ? { background: "var(--ink)", color: "var(--bone)" } : {}}>PayPal</button>
            </div>

            {!emailOk && (
              <p className="text-sm mb-4" style={{ color: "var(--stone)" }}>
                Add your email above to unlock payment.
              </p>
            )}

            {method === "card" ? (
              <StripeCardForm lines={payLines} email={email} disabled={!emailOk} onPaid={onPaid("card")} />
            ) : (
              <PayPalButton lines={payLines} disabled={!emailOk} onPaid={onPaid("paypal")} />
            )}

            <p className="mt-6 text-sm" style={{ color: "var(--stone)" }}>
              Having problem with your payment?{" "}
              <a href="https://wa.me/12025798256" target="_blank" rel="noopener noreferrer" className="underline" style={{ color: "var(--ink)" }}>
                Talk to us
              </a>
            </p>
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
          <p className="text-[11px] text-center" style={{ color: "var(--stone)" }}>
            Pay by card or PayPal. The charge appears as THE COMPLEXION on your statement.
          </p>
        </aside>
      </div>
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
