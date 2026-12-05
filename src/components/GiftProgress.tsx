"use client";

import { useCart } from "./CartProvider";
import HolidayGifts from "./HolidayGifts";
import { thresholdSubtotalFor } from "@/lib/shipping";

/** Live basket-aware gift tier for server-rendered product pages. */
export default function GiftProgress() {
  const { lines } = useCart();
  return <HolidayGifts compact subtotal={thresholdSubtotalFor(lines)} />;
}
