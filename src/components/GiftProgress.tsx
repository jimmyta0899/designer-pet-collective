"use client";

import { useCart } from "./CartProvider";
import HolidayGifts from "./HolidayGifts";

/** Live basket-aware gift tier for server-rendered product pages. */
export default function GiftProgress() {
  const { subtotal } = useCart();
  return <HolidayGifts compact subtotal={subtotal} />;
}
