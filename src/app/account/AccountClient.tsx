"use client";

import Link from "next/link";
import OrderHistory from "./OrderHistory";
import { useAccountOrders } from "./useAccountOrders";

export default function AccountClient({ configured }: { configured: boolean }) {
  const { me, orders, failed } = useAccountOrders(configured);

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

          <OrderHistory orders={orders} />
        </div>
      )}
    </div>
  );
}
