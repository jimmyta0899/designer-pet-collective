import type { Metadata } from "next";
import { databaseConfigured } from "@/lib/db";
import OrdersClient from "./OrdersClient";

export const metadata: Metadata = {
  title: "Orders",
  robots: { index: false, follow: false },
  alternates: { canonical: "/account/orders/" },
};

export default function OrdersPage() {
  return <OrdersClient configured={databaseConfigured()} />;
}
