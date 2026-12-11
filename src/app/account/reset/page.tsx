import Link from "next/link";
import { ResetForm } from "@/components/auth/AuthForms";

export default async function ResetPage({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  const { token } = await searchParams;
  return (
    <div className="content-wrap py-16 min-h-[70vh] max-w-md">
      <div className="micro-label mb-4">Store account</div>
      <h1 className="display text-5xl mb-4">Set a new password</h1>
      <p className="text-sm mb-8" style={{ color: "var(--stone)" }}>
        Choose a password you have not used elsewhere. The link works once.
      </p>
      <ResetForm token={typeof token === "string" ? token : ""} />
      <p className="text-xs mt-8" style={{ color: "var(--stone)" }}>
        Need a new link? <Link className="underline underline-offset-4" href="/account/forgot">Request one</Link>.
      </p>
    </div>
  );
}
