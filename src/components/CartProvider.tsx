"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { PRODUCTS, type Product } from "@/lib/products";

export type CartLine = { slug: string; qty: number };
type CartCtx = {
  lines: CartLine[];
  count: number;
  subtotal: number;
  add: (slug: string, qty?: number) => void;
  setQty: (slug: string, qty: number) => void;
  remove: (slug: string) => void;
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
      if (raw) setLines(JSON.parse(raw));
    } catch { /* ignore malformed cart */ }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) localStorage.setItem("tc-cart", JSON.stringify(lines));
  }, [lines, hydrated]);

  const add = (slug: string, qty = 1) => {
    setLines((prev) => {
      const found = prev.find((l) => l.slug === slug);
      return found
        ? prev.map((l) => (l.slug === slug ? { ...l, qty: l.qty + qty } : l))
        : [...prev, { slug, qty }];
    });
    setOpen(true);
  };
  const setQty = (slug: string, qty: number) =>
    setLines((prev) => prev.map((l) => (l.slug === slug ? { ...l, qty: Math.max(0, qty) } : l)).filter((l) => l.qty > 0));
  const remove = (slug: string) => setLines((prev) => prev.filter((l) => l.slug !== slug));
  const clear = () => setLines([]);

  const count = lines.reduce((s, l) => s + l.qty, 0);
  const subtotal = lines.reduce((s, l) => {
    const p = PRODUCTS.find((x) => x.slug === l.slug);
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
  return PRODUCTS.find((p) => p.slug === line.slug);
}
