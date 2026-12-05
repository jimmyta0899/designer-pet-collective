"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { ALL_PRODUCTS, type Product } from "@/lib/products";

// A line is a product plus an optional size and/or variant (a set's landform).
// Lines written before these fields existed have no key at all — they still
// resolve and render, just without one.
export type CartLine = { slug: string; qty: number; size?: string; variant?: string; color?: string };

/** Identity of a line: same product in two sizes/variants/colours is two lines. */
export const lineKey = (line: Pick<CartLine, "slug" | "size" | "variant" | "color">) =>
  `${line.slug}::${line.size ?? ""}::${line.variant ?? ""}::${line.color ?? ""}`;

type CartCtx = {
  lines: CartLine[];
  count: number;
  subtotal: number;
  add: (slug: string, qty?: number, size?: string, variant?: string, color?: string) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
  open: boolean;
  setOpen: (v: boolean) => void;
};

const Ctx = createContext<CartCtx | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [open, setOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("tc-cart");
      if (raw) {
        const parsed = JSON.parse(raw);
        // Old carts predate the size field; some may also hold junk. Keep only
        // rows we can render, and leave `size` undefined when it was never set.
        if (Array.isArray(parsed)) {
          setLines(parsed.filter((l): l is CartLine =>
            !!l && typeof l.slug === "string" && typeof l.qty === "number"));
        }
      }
    } catch { /* ignore malformed cart */ }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) localStorage.setItem("tc-cart", JSON.stringify(lines));
  }, [lines, hydrated]);

  const add = (slug: string, qty = 1, size?: string, variant?: string, color?: string) => {
    const key = lineKey({ slug, size, variant, color });
    setLines((prev) => {
      const found = prev.find((l) => lineKey(l) === key);
      if (found) return prev.map((l) => (lineKey(l) === key ? { ...l, qty: l.qty + qty } : l));
      const line: CartLine = { slug, qty };
      if (size) line.size = size;
      if (variant) line.variant = variant;
      if (color) line.color = color;
      return [...prev, line];
    });
    setOpen(true);
  };
  const setQty = (key: string, qty: number) =>
    setLines((prev) => prev.map((l) => (lineKey(l) === key ? { ...l, qty: Math.max(0, qty) } : l)).filter((l) => l.qty > 0));
  const remove = (key: string) => setLines((prev) => prev.filter((l) => lineKey(l) !== key));
  const clear = () => setLines([]);

  const count = lines.reduce((s, l) => s + l.qty, 0);
  const subtotal = lines.reduce((s, l) => {
    const p = ALL_PRODUCTS.find((x) => x.slug === l.slug);
    return s + (p ? p.price * l.qty : 0);
  }, 0);

  return (
    <Ctx.Provider value={{ lines, count, subtotal, add, setQty, remove, clear, open, setOpen }}>
      {children}
    </Ctx.Provider>
  );
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be used inside CartProvider");
  return c;
}

export function resolveLine(line: CartLine): Product | undefined {
  // Must search the same list the product pages come from — the 45 catalog SKUs
  // are only in ALL_PRODUCTS, and a line that cannot resolve disappears from the bag.
  return ALL_PRODUCTS.find((p) => p.slug === line.slug);
}
