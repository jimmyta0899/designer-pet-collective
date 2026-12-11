"use client";

import Link from "next/link";
import OrderHistory from "../OrderHistory";
import { useAccountOrders } from "../useAccountOrders";

export default function OrdersClient({ configured }: { configured: boolean }) {
  const { me, orders, failed } = useAccountOrders(configured);

  return (
    <div className="content-wrap py-16 min-h-[70vh]">
      <div className="micro-label mb-4">Your space</div>
      <h1 className="display text-5xl mb-8">Orders</h1>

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
          <p className="text-sm mb-8" style={{ color: "var(--stone)" }}>
            Order history is not available on this deployment yet. Guest checkout is unaffected —
            you still get your receipt and tracking by email.
          </p>
          <Link href="/collections/designer-dog-bowls" className="btn-ink">Start shopping</Link>
        </div>
      )}

      {me && me.configured && !me.user && (
        <div className="max-w-2xl">
          <p className="text-sm mb-8" style={{ color: "var(--stone)" }}>
            You are not signed in. Sign in to see the orders placed with your account.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/account/login" className="btn-ink">Sign in</Link>
            <Link href="/account/signup" className="text-sm underline underline-offset-4 self-center">Create account</Link>
          </div>
        </div>
      )}

      {me && me.configured && me.user && (
        <div className="max-w-2xl">
          <p className="text-sm mb-8" style={{ color: "var(--stone)" }}>
            Signed in as <span style={{ color: "var(--ink)" }}>{me.user.email}</span>
          </p>
          <OrderHistory orders={orders} />
        </div>
      )}
    </div>
  );
}
