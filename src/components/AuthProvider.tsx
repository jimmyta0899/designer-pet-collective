"use client";

import { usePathname } from "next/navigation";
import { ClerkProvider } from "@clerk/nextjs";
import { clerkKeyLooksValid, routeNeedsClerk } from "@/lib/clerk-key";

/**
 * Clerk is only mounted on auth-facing routes (/sign-in, /sign-up, /account/*).
 * Public landing, product, cart and checkout pages run on the custom account
 * system and must never download clerk.browser.js — that was the whole-site
 * speed-index tax. Without a valid publishable key this is a no-op.
 */
export default function AuthProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const key = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;
  const enabled = clerkKeyLooksValid(key) && routeNeedsClerk(pathname);
  if (!enabled) return <>{children}</>;
  return (
    <ClerkProvider publishableKey={key} afterSignOutUrl="/">
      {children}
    </ClerkProvider>
  );
}
