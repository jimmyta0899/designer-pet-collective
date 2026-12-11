import Link from "next/link";
import { LoginForm } from "@/components/auth/AuthForms";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  const safeNext = typeof next === "string" && next.startsWith("/") ? next : "/account";
  return (
    <div className="content-wrap py-16 min-h-[70vh] max-w-md">
      <div className="micro-label mb-4">Store account</div>
      <h1 className="display text-5xl mb-4">Sign in</h1>
      <p className="text-sm mb-8" style={{ color: "var(--stone)" }}>
        Email and password. Orders placed while signed in appear in your account.
      </p>
      <LoginForm next={safeNext} />
      <p className="text-xs mt-8" style={{ color: "var(--stone)" }}>
        Prefer Clerk? <Link className="underline underline-offset-4" href="/sign-in">Use the Clerk sign-in</Link>.
      </p>
    </div>
  );
}
