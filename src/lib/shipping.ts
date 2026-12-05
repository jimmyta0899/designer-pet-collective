import { getCartProduct } from "./products";

/** Free shipping needs BOTH: two or more items AND $89+ after any discounts. */
export const FREE_SHIPPING_THRESHOLD = 89;
/** Everything else that is not free: one flat rate. */
export const STANDARD_SHIPPING = 9.99;
/** Orders made only of tees and sponges: the small-item rate. */
export const SMALL_ITEM_SHIPPING = 5.99;

/** T-shirt and sponge SKUs — the only pieces that qualify for $5.99 shipping. */
const SMALL_ITEM = /(?:^|-)(?:tee|sponge)(?:$|-)/i;

export type ShipLine = { slug: string; qty: number };

export function isTeeOrSponge(slug: string): boolean {
  return SMALL_ITEM.test(slug);
}

/** Sponges count as items, but their price never counts toward $89/$139/$189. */
export function isSponge(slug: string): boolean {
  return /(?:^|-)sponge(?:$|-)/i.test(slug);
}

/** Dollar sum used for free-shipping and gift-tier thresholds (sponges excluded). */
export function thresholdSubtotalFor(lines: ShipLine[]): number {
  return lines.reduce((sum, line) => {
    if (isSponge(line.slug)) return sum;
    const product = getCartProduct(line.slug);
    return sum + (product ? product.price * line.qty : 0);
  }, 0);
}

export type ShippingQuote = {
  amount: number;
  free: boolean;
  smallOnly: boolean;
  count: number;
  subtotal: number;
  /** "Free", "$5.99" or "$9.99" — ready for the bag and checkout summary. */
  label: string;
};

/** One source of truth for shipping, used by the bag, the drawer and checkout. */
export function shippingFor(lines: ShipLine[]): ShippingQuote {
  const count = lines.reduce((sum, line) => sum + line.qty, 0);
  const subtotal = lines.reduce((sum, line) => {
    const product = getCartProduct(line.slug);
    return sum + (product ? product.price * line.qty : 0);
  }, 0);

  if (count === 0) {
    return { amount: 0, free: false, smallOnly: false, count, subtotal, label: "$0.00" };
  }

  const thresholdSubtotal = thresholdSubtotalFor(lines);
  const free = count >= 2 && thresholdSubtotal >= FREE_SHIPPING_THRESHOLD;
  const smallOnly = lines.every((line) => isTeeOrSponge(line.slug));
  const amount = free ? 0 : smallOnly ? SMALL_ITEM_SHIPPING : STANDARD_SHIPPING;

  return {
    amount,
    free,
    smallOnly,
    count,
    subtotal,
    label: free ? "Free" : `$${amount.toFixed(2)}`,
  };
}
