import Link from "next/link";
import type { OrderRow } from "./useAccountOrders";

const money = (cents: number) => `$${(cents / 100).toFixed(2)}`;

/** Order history list + empty state, shared by /account/ and /account/orders/. */
export default function OrderHistory({ orders }: { orders: OrderRow[] }) {
  return (
    <>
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
    </>
  );
}
