import type { Metadata } from "next";
import { databaseConfigured } from "@/lib/db";
import AccountClient from "./AccountClient";

export const metadata: Metadata = {
  title: "Account",
  robots: { index: false, follow: false },
  alternates: { canonical: "/account/" },
};

export default function AccountPage() {
  return <AccountClient configured={databaseConfigured()} />;
}
