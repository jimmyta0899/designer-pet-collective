import type { Metadata } from "next";
import Link from "next/link";
import { SignUp } from "@clerk/nextjs";

export const metadata: Metadata = {
  title: "Create account",
  robots: { index: false, follow: false },
  alternates: { canonical: "/sign-up/" },
};

export default function SignUpPage() {
  const enabled = Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY);
  if (!enabled) {
    return (
      <div className="content-wrap py-24 min-h-[70vh] max-w-xl">
        <div className="micro-label mb-4">Accounts</div>
        <h1 className="display text-5xl mb-5">Create account</h1>
        <p className="mb-6" style={{ color: "var(--stone)" }}>
          Clerk is not connected on this deployment yet. The store account (email + password) works now.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/account/signup" className="btn-ink">Create with email</Link>
          <Link href="/account/login" className="text-sm underline underline-offset-4 self-center">Sign in</Link>
        </div>
      </div>
    );
  }
  return (
    <div className="content-wrap py-16 min-h-[70vh] flex justify-center">
      <SignUp routing="path" path="/sign-up" signInUrl="/sign-in" fallbackRedirectUrl="/account" />
    </div>
  );
}
