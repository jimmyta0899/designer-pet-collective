import { FREE_SHIPPING_THRESHOLD } from "./shipping";

/**
 * Christmas Week 2026 gift-with-purchase — display copy only.
 * Live 12/5–12/11, banner taken down 12/12. This offer changes no prices:
 * thresholds are whole dollars because every price ends in .98/.99, and a .99
 * line would block a natural basket. The $89 free-shipping line and the $89
 * sponge line are the same line.
 */
export type GiftTier = {
  threshold: number;
  gift: string;
  /** Gift value, shown only where a listed price exists. A refill has none. */
  value?: string;
  detail: string;
};

export const HOLIDAY = {
  kicker: "Christmas Gifts",
  dates: "Dec 5–11",
  banner:
    "Christmas Gifts — Free sponge over $89 · Free replacement set over $139 · Free crystal collar over $189 · Dec 5–11",
  tiers: [
    {
      threshold: FREE_SHIPPING_THRESHOLD,
      gift: "sponge",
      value: "$14.99",
      detail: "One RowRowland RRL Signature Sponge — the same one we sell on its own.",
    },
    {
      threshold: 139,
      gift: "replacement set",
      detail: "Choose PP, silicone or stainless steel to match the bowl in your order.",
    },
    {
      threshold: 189,
      gift: "crystal collar",
      value: "$79.99",
      detail: "The European Crystal Collar from the MMCHOKK line.",
    },
  ] satisfies GiftTier[],
  rule: "One gift per order, at the highest tier you reach. Tiers do not stack — a $189 order gets the crystal collar, not all three. Sponges do not count toward these thresholds.",
  giftBox:
    "Christmas Week orders ship in a gift box with the price left off, and a handwritten card is included free. Leave your message at checkout.",
  delivery: "Order by Dec 11 for the best chance before Christmas",
} as const;

/** The single gift an order earns at this subtotal, or null below the first tier. */
export function giftTierFor(subtotal: number): GiftTier | null {
  const tiers = [...HOLIDAY.tiers].reverse();
  return tiers.find((t) => subtotal >= t.threshold) ?? null;
}
