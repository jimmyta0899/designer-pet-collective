"use client";

import Link from "next/link";
import { SignedIn, SignedOut, UserButton } from "@clerk/nextjs";

/** Header slot that only exists when ClerkProvider is mounted. */
export default function ClerkHeader() {
  return (
    <>
      <SignedOut>
        <Link href="/sign-in" className="hidden sm:block text-[13px] hover:opacity-60">Sign in</Link>
      </SignedOut>
      <SignedIn>
        <UserButton appearance={{ elements: { avatarBox: "w-7 h-7" } }} />
      </SignedIn>
    </>
  );
}
