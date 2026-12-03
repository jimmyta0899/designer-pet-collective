"use client";

import { useState } from "react";

const ENDPOINT = "https://formsubmit.co/ajax/info@christopherbu.com";
const WHATSAPP = "+1 (202) 579-8256";
const WHATSAPP_HREF = "https://wa.me/12025798256";

const SUBJECTS = ["Returns", "Sizing", "An order", "Something else"] as const;

type Status = "idle" | "sending" | "ok" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({
    name: "",
    email: "",
    order: "",
    subject: SUBJECTS[0] as string,
    message: "",
  });

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          order: form.order || "—",
          subject: form.subject,
          message: form.message,
          _subject: `THE COMPLEXION — ${form.subject}`,
          _template: "table",
          _captcha: "false",
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && (data as { success?: string | boolean }).success !== false) {
        setStatus("ok");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "ok") {
    return (
      <div className="p-10" style={{ background: "var(--paper)" }}>
        <p className="display text-3xl mb-3">Message sent.</p>
        <p className="text-sm" style={{ color: "var(--stone)" }}>
          Thank you — we&apos;ll get back to you within one business day.
        </p>
      </div>
    );
  }

  const field = "w-full border hairline bg-transparent px-4 py-3 text-sm outline-none focus:border-ink";

  return (
    <form onSubmit={submit} className="space-y-6">
      <div className="grid sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="cf-name" className="block text-xs mb-1.5" style={{ color: "var(--stone)" }}>Name</label>
          <input id="cf-name" required value={form.name} onChange={set("name")} className={field} autoComplete="name" />
        </div>
        <div>
          <label htmlFor="cf-email" className="block text-xs mb-1.5" style={{ color: "var(--stone)" }}>Your contact address</label>
          <input id="cf-email" type="email" required value={form.email} onChange={set("email")} className={field} autoComplete="email" />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="cf-order" className="block text-xs mb-1.5" style={{ color: "var(--stone)" }}>Order number (optional)</label>
          <input id="cf-order" value={form.order} onChange={set("order")} className={field} placeholder="TC-…" />
        </div>
        <div>
          <label htmlFor="cf-subject" className="block text-xs mb-1.5" style={{ color: "var(--stone)" }}>What is it about?</label>
          <select id="cf-subject" value={form.subject} onChange={set("subject")} className={field}>
            {SUBJECTS.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="cf-message" className="block text-xs mb-1.5" style={{ color: "var(--stone)" }}>Message</label>
        <textarea id="cf-message" required rows={6} value={form.message} onChange={set("message")} className={field} />
      </div>

      <div className="flex flex-wrap items-center gap-5">
        <button type="submit" className="btn-ink" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
        <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className="text-sm underline underline-offset-4">
          Or message us on WhatsApp {WHATSAPP}
        </a>
      </div>

      {status === "error" && (
        <p className="text-sm" style={{ color: "var(--brass)" }}>
          That didn&apos;t go through. Please try again, or message us on WhatsApp {WHATSAPP}.
        </p>
      )}
    </form>
  );
}
