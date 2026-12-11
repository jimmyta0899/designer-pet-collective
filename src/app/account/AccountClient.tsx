"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type SessionUser = { id: string; email: string; name: string | null; clerk_user_id?: string | null };
type MeResponse = { user: SessionUser | null; configured: boolean };
type OrderRow = {
  id: string;
  status: string;
  payment_method: string;
  subtotal_cents: number;
  total_cents: number;
  created_at: string;
  lines: { slug: string; qty: number; size?: string; color?: string }[];
};

const money = (cents: number) => `$${(cents / 100).toFixed(2)}`;

export default function AccountClient({ configured }: { configured: boolean }) {
  const [me, setMe] = useState<MeResponse | null>(configured ? null : { user: null, configured: false });
  const [orders, setOrders] = useState<OrderRow[]>([]);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!configured) return;
    let alive = true;
    (async () => {
      try {
        const res = await fetch("/api/auth/me", { cache: "no-store" });
        const data = (await res.json()) as MeResponse;
        if (!alive) return;
        setMe(data);
        if (data.user) {
          const o = await fetch("/api/orders", { cache: "no-store" });
          if (o.ok) {
            const od = await o.json();
            if (alive) setOrders(Array.isArray(od.orders) ? od.orders : []);
          }
        }
      } catch {
        if (alive) setFailed(true);
      }
    })();
    return () => { alive = false; };
  }, [configured]);

  return (
    <div className="content-wrap py-16 min-h-[70vh]">
      <div className="micro-label mb-4">Your space</div>
      <h1 className="display text-5xl mb-8">Account</h1>

      {failed && (
        <p className="text-sm max-w-2xl" style={{ color: "var(--stone)" }}>
          Could not reach the account service. Refresh to try again.
        </p>
      )}

      {!failed && !me && (
        <p className="text-sm" style={{ color: "var(--stone)" }}>Checking your session…</p>
      )}

      {me && !me.configured && (
        <div className="max-w-2xl">
          <div className="p-8 mb-8" style={{ background: "var(--paper)" }}>
            <h2 className="display text-2xl mb-3">Order history is PENDING DATABASE_URL</h2>
            <p className="text-sm mb-4" style={{ color: "var(--stone)" }}>
              Accounts and stored orders are wired, but this deployment has no database
              connection yet. Nothing is invented: until <code>DATABASE_URL</code> is set,
              no order history can be shown and no account can be created.
            </p>
            <p className="text-sm" style={{ color: "var(--stone)" }}>
              Guest checkout is unaffected — you still get your receipt and tracking by email.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link href="/collections/designer-dog-bowls" className="btn-ink">Start shopping</Link>
            <Link href="/account/login" className="text-sm underline underline-offset-4 self-center">Sign in</Link>
            <Link href="/account/signup" className="text-sm underline underline-offset-4 self-center">Create account</Link>
          </div>
        </div>
      )}

      {me && me.configured && !me.user && (
        <div className="max-w-2xl">
          <p className="text-sm mb-8" style={{ color: "var(--stone)" }}>
            You are not signed in. Orders placed while signed in appear here.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/account/login" className="btn-ink">Sign in</Link>
            <Link href="/account/signup" className="text-sm underline underline-offset-4 self-center">Create account</Link>
          </div>
        </div>
      )}

      {me && me.configured && me.user && (
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-baseline justify-between gap-3 mb-8">
            <p className="text-sm" style={{ color: "var(--stone)" }}>
              Signed in as <span style={{ color: "var(--ink)" }}>{me.user.email}</span>
            </p>
            <form action="/api/auth/logout" method="post">
              <button type="submit" className="text-xs underline underline-offset-4">Sign out</button>
            </form>
          </div>

          <h2 className="display text-2xl mb-5">Order history</h2>
          {orders.length === 0 ? (
            <div className="p-8" style={{ background: "var(--paper)" }}>
              <p className="mb-5" style={{ color: "var(--stone)" }}>No orders on this account yet.</p>
              <Link href="/collections/designer-dog-bowls" className="btn-ink">Start shopping</Link>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((o) => (
                <div key={o.id} className="p-6 border hairline">
                  <div className="flex justify-between mb-2">
                    <span className="display text-xl">{o.id.slice(0, 8)}</span>
                    <span>{money(o.total_cents)}</span>
                  </div>
                  <div className="text-xs" style={{ color: "var(--stone)" }}>
                    {new Date(o.created_at).toLocaleString()} · {o.payment_method === "paypal" ? "PayPal" : "Card"} ·{" "}
                    {o.lines.reduce((s, l) => s + l.qty, 0)} item(s) · {o.status}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
