import { getCartProduct } from "./products";
import { shippingFor, type ShipLine } from "./shipping";

/**
 * Server-side cart pricing. The browser never sends money amounts — only
 * slugs and quantities — so a tampered client cannot lower the charge.
 */
export type CartInput = { slug: string; qty: number; size?: string; variant?: string; color?: string };

export type QuoteLine = {
  slug: string;
  name: string;
  qty: number;
  unitCents: number;
  lineCents: number;
};

export type Quote = {
  lines: QuoteLine[];
  subtotalCents: number;
  shippingCents: number;
  totalCents: number;
  shippingLabel: string;
  freeShipping: boolean;
  count: number;
};

const MAX_QTY = 20;

/** Rounds to whole cents — all prices in products.ts have at most two decimals. */
const toCents = (dollars: number) => Math.round(dollars * 100);

export function quoteCart(raw: unknown): Quote | { error: string } {
  if (!Array.isArray(raw) || raw.length === 0) return { error: "Your bag is empty." };
  if (raw.length > 40) return { error: "Too many different items in one order." };

  const lines: QuoteLine[] = [];
  for (const item of raw as CartInput[]) {
    const slug = typeof item?.slug === "string" ? item.slug : "";
    const qty = Number(item?.qty);
    if (!slug || !Number.isFinite(qty) || qty < 1 || qty > MAX_QTY || !Number.isInteger(qty)) {
      return { error: "One of the items in your bag is no longer available." };
    }
    const product = getCartProduct(slug);
    if (!product) return { error: "One of the items in your bag is no longer available." };

    const unitCents = toCents(product.price);
    lines.push({ slug, name: product.name, qty, unitCents, lineCents: unitCents * qty });
  }

  const shipLines: ShipLine[] = lines.map((l) => ({ slug: l.slug, qty: l.qty }));
  const shipping = shippingFor(shipLines);
  const subtotalCents = lines.reduce((sum, l) => sum + l.lineCents, 0);
  const shippingCents = toCents(shipping.amount);

  return {
    lines,
    subtotalCents,
    shippingCents,
    totalCents: subtotalCents + shippingCents,
    shippingLabel: shipping.label,
    freeShipping: shipping.free,
    count: shipping.count,
  };
}

/** PayPal wants a decimal string with exactly two places. */
export const centsToAmount = (cents: number) => (cents / 100).toFixed(2);

/** A short, human-readable summary for payment metadata. */
export function summaryFor(quote: Quote): string {
  return quote.lines.map((l) => `${l.name} ×${l.qty}`).join(", ").slice(0, 480);
}
