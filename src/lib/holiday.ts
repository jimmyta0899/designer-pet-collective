/**
 * Christmas Week 2026 gift-with-purchase — display copy only.
 * Live 12/5–12/11. This offer changes no prices: thresholds are whole dollars
 * because every price ends in .98/.99, and a .99 line would block a natural basket.
 */
export type GiftTier = {
  threshold: number;
  gift: string;
  /** Gift value, shown only where a listed price exists. A refill has none. */
  value?: string;
  detail: string;
};

export const HOLIDAY = {
  kicker: "Christmas Week",
  dates: "December 5–11",
  orderBy: "December 11",
  tiers: [
    {
      threshold: 89,
      gift: "RowRowland sponge",
      value: "$14.99",
      detail: "One wool-felt sponge — the same one we sell on its own.",
    },
    {
      threshold: 139,
      gift: "A replacement bowl",
      detail: "Choose PP, silicone or stainless steel to match the bowl in your order.",
    },
    {
      threshold: 189,
      gift: "European Crystal Collar",
      value: "$79.99",
      detail: "Hand-set European crystal, from the MMCHOKK line.",
    },
  ] satisfies GiftTier[],
  rule: "One gift per order, at the highest tier you reach. Tiers do not stack — a $189 order gets the crystal collar, not all three.",
  giftBox:
    "Christmas Week orders ship in a gift box with the price left off, and a handwritten card is included free. Leave your message at checkout.",
  delivery:
    "Delivery usually takes 2–4 weeks. Order by December 11 for the best chance of arrival before Christmas — we can't guarantee Christmas delivery.",
} as const;

/** The single gift an order earns at this subtotal, or null below the first tier. */
export function giftTierFor(subtotal: number): GiftTier | null {
  const tiers = [...HOLIDAY.tiers].reverse();
  return tiers.find((t) => subtotal >= t.threshold) ?? null;
}
