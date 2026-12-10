"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Order = { id: string; subtotal: number; pay: string; ts: number; lines: { slug: string; qty: number }[] };

export default function AccountPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  useEffect(() => {
    try { setOrders(JSON.parse(localStorage.getItem("tc-orders") || "[]")); } catch { /* ignore */ }
  }, []);
  return (
    <div className="content-wrap py-16 min-h-[70vh]">
      <div className="micro-label mb-4">Your space</div>
      <h1 className="display text-5xl mb-6">Account</h1>
      <p className="max-w-2xl mb-10 text-sm" style={{ color: "var(--stone)" }}>
        Accounts are not live yet — checkout is guest-only and no password is collected.
        The orders below are the ones placed in this browser, stored on this device only;
        they are not linked to an account or visible on other devices.
      </p>
      <div className="max-w-2xl">
        <h2 className="display text-2xl mb-5">Orders placed in this browser</h2>
        {orders.length === 0 ? (
          <div className="p-8" style={{ background: "var(--paper)" }}>
            <p className="mb-5" style={{ color: "var(--stone)" }}>No orders placed in this browser yet. Your receipt and tracking arrive by email at checkout.</p>
            <Link href="/collections/designer-dog-bowls" className="btn-ink">Start shopping</Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.slice().reverse().map((o) => (
              <div key={o.id} className="p-6 border hairline">
                <div className="flex justify-between mb-2"><span className="display text-xl">{o.id}</span><span>${o.subtotal.toFixed(2)}</span></div>
                <div className="text-xs" style={{ color: "var(--stone)" }}>
                  {new Date(o.ts).toLocaleString()} · {o.pay === "card" ? "Card" : "PayPal"} · {o.lines.reduce((s, l) => s + l.qty, 0)} item(s)
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
