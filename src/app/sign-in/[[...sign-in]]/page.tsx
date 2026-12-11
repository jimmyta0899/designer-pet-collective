import type { Metadata } from "next";
import Link from "next/link";
import { SignIn } from "@clerk/nextjs";

export const metadata: Metadata = {
  title: "Sign in",
  robots: { index: false, follow: false },
  alternates: { canonical: "/sign-in/" },
};

export default function SignInPage() {
  const enabled = Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY);
  if (!enabled) {
    return (
      <div className="content-wrap py-24 min-h-[70vh] max-w-xl">
        <div className="micro-label mb-4">Accounts</div>
        <h1 className="display text-5xl mb-5">Sign in</h1>
        <p className="mb-6" style={{ color: "var(--stone)" }}>
          Clerk is not connected on this deployment yet. The store account (email + password) works now.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/account/login" className="btn-ink">Sign in with email</Link>
          <Link href="/account/signup" className="text-sm underline underline-offset-4 self-center">Create an account</Link>
        </div>
      </div>
    );
  }
  return (
    <div className="content-wrap py-16 min-h-[70vh] flex justify-center">
      <SignIn routing="path" path="/sign-in" signUpUrl="/sign-up" fallbackRedirectUrl="/account" />
    </div>
  );
}
