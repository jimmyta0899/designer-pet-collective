import Link from "next/link";
import { ForgotForm } from "@/components/auth/AuthForms";

export default function ForgotPage() {
  return (
    <div className="content-wrap py-16 min-h-[70vh] max-w-md">
      <div className="micro-label mb-4">Store account</div>
      <h1 className="display text-5xl mb-4">Reset password</h1>
      <p className="text-sm mb-8" style={{ color: "var(--stone)" }}>
        We send a link that expires in 60 minutes. The same answer is shown whether or not the email has an account.
      </p>
      <ForgotForm />
      <p className="text-xs mt-8" style={{ color: "var(--stone)" }}>
        Back to <Link className="underline underline-offset-4" href="/account/login">sign in</Link>.
      </p>
    </div>
  );
}
