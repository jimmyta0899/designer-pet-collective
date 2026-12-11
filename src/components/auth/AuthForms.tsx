"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

const inputClass =
  "w-full border hairline bg-transparent px-4 py-3 text-sm outline-none focus:border-ink";

function Field({
  label,
  type = "text",
  value,
  onChange,
  autoComplete,
  required = true,
}: {
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  autoComplete?: string;
  required?: boolean;
}) {
  return (
    <label className="block mb-4">
      <span className="block text-xs mb-1.5" style={{ color: "var(--stone)" }}>{label}</span>
      <input
        className={inputClass}
        type={type}
        value={value}
        required={required}
        autoComplete={autoComplete}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}

function ErrorLine({ children }: { children: string }) {
  if (!children) return null;
  return <p className="text-xs mt-3" style={{ color: "#8A2B1F" }} role="alert">{children}</p>;
}

export function LoginForm({ next = "/account" }: { next?: string }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Could not sign in.");
        return;
      }
      window.location.href = next;
    } catch {
      setError("Could not reach the account service. Try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} noValidate>
      <Field label="Email" type="email" value={email} onChange={setEmail} autoComplete="email" />
      <Field label="Password" type="password" value={password} onChange={setPassword} autoComplete="current-password" />
      <ErrorLine>{error}</ErrorLine>
      <button className="btn-ink w-full mt-5" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
      <div className="flex justify-between text-xs mt-5" style={{ color: "var(--stone)" }}>
        <Link className="underline underline-offset-4" href="/account/forgot">Forgot password?</Link>
        <Link className="underline underline-offset-4" href="/account/signup">Create account</Link>
      </div>
    </form>
  );
}

export function SignupForm({ next = "/account" }: { next?: string }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, name }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Could not create the account.");
        return;
      }
      window.location.href = next;
    } catch {
      setError("Could not reach the account service. Try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} noValidate>
      <Field label="Name (optional)" value={name} onChange={setName} autoComplete="name" required={false} />
      <Field label="Email" type="email" value={email} onChange={setEmail} autoComplete="email" />
      <Field label="Password (8+ characters)" type="password" value={password} onChange={setPassword} autoComplete="new-password" />
      <ErrorLine>{error}</ErrorLine>
      <button className="btn-ink w-full mt-5" disabled={busy}>{busy ? "Creating…" : "Create account"}</button>
      <p className="text-xs mt-5" style={{ color: "var(--stone)" }}>
        Already have an account? <Link className="underline underline-offset-4" href="/account/login">Sign in</Link>
      </p>
    </form>
  );
}

export function ForgotForm() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [link, setLink] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    setMessage("");
    setLink("");
    try {
      const res = await fetch("/api/auth/forgot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Could not start the reset.");
        return;
      }
      setMessage(data.message ?? "If that email has an account, a reset link is on its way.");
      if (data.devLink) setLink(data.devLink);
    } catch {
      setError("Could not reach the account service. Try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} noValidate>
      <Field label="Email" type="email" value={email} onChange={setEmail} autoComplete="email" />
      <ErrorLine>{error}</ErrorLine>
      <button className="btn-ink w-full mt-5" disabled={busy}>{busy ? "Sending…" : "Send reset link"}</button>
      {message && <p className="text-xs mt-4" style={{ color: "var(--stone)" }}>{message}</p>}
      {link && (
        <p className="text-xs mt-2 break-all">
          Local test link: <a className="underline" href={link}>{link}</a>
        </p>
      )}
      <p className="text-xs mt-5" style={{ color: "var(--stone)" }}>
        Remembered it? <Link className="underline underline-offset-4" href="/account/login">Sign in</Link>
      </p>
    </form>
  );
}

export function ResetForm({ token }: { token: string }) {
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    setMessage("");
    try {
      const res = await fetch("/api/auth/reset", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Could not reset the password.");
        return;
      }
      setMessage("Password updated. You can sign in now.");
    } catch {
      setError("Could not reach the account service. Try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} noValidate>
      <Field label="New password (8+ characters)" type="password" value={password} onChange={setPassword} autoComplete="new-password" />
      <ErrorLine>{error}</ErrorLine>
      <button className="btn-ink w-full mt-5" disabled={busy || !token}>{busy ? "Saving…" : "Set new password"}</button>
      {message && (
        <p className="text-xs mt-4" style={{ color: "var(--stone)" }}>
          {message} <Link className="underline" href="/account/login">Sign in</Link>
        </p>
      )}
      {!token && <p className="text-xs mt-4" style={{ color: "#8A2B1F" }}>This link is missing its token.</p>}
    </form>
  );
}
