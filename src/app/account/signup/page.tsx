import Link from "next/link";
import { SignupForm } from "@/components/auth/AuthForms";

export default async function SignupPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  const safeNext = typeof next === "string" && next.startsWith("/") ? next : "/account";
  return (
    <div className="content-wrap py-16 min-h-[70vh] max-w-md">
      <div className="micro-label mb-4">Store account</div>
      <h1 className="display text-5xl mb-4">Create account</h1>
      <p className="text-sm mb-8" style={{ color: "var(--stone)" }}>
        One password, no marketing list. Guest checkout stays available either way.
      </p>
      <SignupForm next={safeNext} />
      <p className="text-xs mt-8" style={{ color: "var(--stone)" }}>
        Prefer Clerk? <Link className="underline underline-offset-4" href="/sign-up">Create a Clerk account</Link>.
      </p>
    </div>
  );
}
