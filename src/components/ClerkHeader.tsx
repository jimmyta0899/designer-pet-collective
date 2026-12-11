"use client";

import Link from "next/link";
import { UserButton, useAuth } from "@clerk/nextjs";

/** Header slot that only exists when ClerkProvider is mounted. */
export default function ClerkHeader() {
  const { isLoaded, isSignedIn } = useAuth();

  // Clerk v7 removed <SignedIn>/<SignedOut>; the hook is the supported path.
  if (!isLoaded) return null;

  if (!isSignedIn) {
    return (
      <Link href="/sign-in" className="hidden sm:block text-[13px] hover:opacity-60">Sign in</Link>
    );
  }

  return <UserButton appearance={{ elements: { avatarBox: "w-7 h-7" } }} />;
}
