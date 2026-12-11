"use client";

import { useEffect, useState } from "react";

export type SessionUser = { id: string; email: string; name: string | null; clerk_user_id?: string | null };
export type MeResponse = { user: SessionUser | null; configured: boolean };
export type OrderRow = {
  id: string;
  status: string;
  payment_method: string;
  subtotal_cents: number;
  total_cents: number;
  created_at: string;
  lines: { slug: string; qty: number; size?: string; color?: string }[];
};

/**
 * Session + order history for the signed-in customer. Shared by /account/ and
 * /account/orders/ so both surfaces use one fetch path and one data shape.
 */
export function useAccountOrders(configured: boolean) {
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

  return { me, orders, failed };
}
