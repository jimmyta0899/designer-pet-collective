"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/* eslint-disable @typescript-eslint/no-explicit-any */

type Props = {
  lines: { slug: string; qty: number }[];
  email: string;
  disabled?: boolean;
  onPaid: (result: { reference: string; amount: number }) => void;
};

const STRIPE_JS = "https://js.stripe.com/v3/";

function loadStripeJs(): Promise<any> {
  const w = window as any;
  if (w.Stripe) return Promise.resolve(w.Stripe);
  const existing = document.querySelector<HTMLScriptElement>(`script[src="${STRIPE_JS}"]`);
  if (existing) {
    return new Promise((resolve, reject) => {
      existing.addEventListener("load", () => resolve((window as any).Stripe));
      existing.addEventListener("error", () => reject(new Error("stripe.js failed to load")));
    });
  }
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = STRIPE_JS;
    script.async = true;
    script.onload = () => resolve((window as any).Stripe);
    script.onerror = () => reject(new Error("stripe.js failed to load"));
    document.head.appendChild(script);
  });
}

/** Stripe Elements card form. The PaymentIntent is created server-side. */
export default function StripeCardForm({ lines, email, disabled, onPaid }: Props) {
  const publishableKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY ?? "";
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [amountCents, setAmountCents] = useState<number | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "paying" | "error">("idle");
  const [message, setMessage] = useState<string>("");
  const stripeRef = useRef<any>(null);
  const elementsRef = useRef<any>(null);
  const mountRef = useRef<HTMLDivElement | null>(null);
  const linesKey = JSON.stringify(lines);

  // Create (or re-create) the PaymentIntent whenever the bag changes.
  useEffect(() => {
    if (!publishableKey) return;
    let cancelled = false;
    setStatus("loading");
    setMessage("");

    (async () => {
      try {
        const res = await fetch("/api/stripe/payment-intent/", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ lines, email }),
        });
        const data = (await res.json()) as { clientSecret?: string; amountCents?: number; error?: string };
        if (cancelled) return;
        if (!res.ok || !data.clientSecret) {
          setStatus("error");
          setMessage(data.error ?? "We couldn't start the card payment.");
          return;
        }
        setClientSecret(data.clientSecret);
        setAmountCents(data.amountCents ?? null);
      } catch {
        if (!cancelled) {
          setStatus("error");
          setMessage("We couldn't reach the payment service. Check your connection and try again.");
        }
      }
    })();

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [linesKey, email, publishableKey]);

  // Mount Elements once the client secret exists.
  useEffect(() => {
    if (!clientSecret || !publishableKey) return;
    let cancelled = false;

    (async () => {
      try {
        const StripeCtor = await loadStripeJs();
        if (cancelled) return;
        const stripe = StripeCtor(publishableKey);
        stripeRef.current = stripe;
        const elements = stripe.elements({
          clientSecret,
          locale: "en",
          appearance: {
            variables: { colorPrimary: "#1C1A17", colorText: "#1C1A17", fontFamily: "-apple-system, BlinkMacSystemFont, Segoe UI, Helvetica, Arial, sans-serif", borderRadius: "0px" },
          },
        });
        elementsRef.current = elements;
        if (mountRef.current) {
          mountRef.current.innerHTML = "";
          const paymentElement = elements.create("payment");
          paymentElement.mount(mountRef.current);
        }
        setStatus("ready");
      } catch {
        if (!cancelled) {
          setStatus("error");
          setMessage("The card form couldn't load. Refresh the page and try again.");
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [clientSecret, publishableKey]);

  const pay = useCallback(async () => {
    const stripe = stripeRef.current;
    const elements = elementsRef.current;
    if (!stripe || !elements) return;
    setStatus("paying");
    setMessage("");

    const { error, paymentIntent } = await stripe.confirmPayment({
      elements,
      redirect: "if_required",
      confirmParams: { return_url: `${window.location.origin}/checkout/` },
    });

    if (error) {
      setStatus("ready");
      setMessage(error.message ?? "That card was declined. Try another card.");
      return;
    }
    if (paymentIntent && paymentIntent.status === "succeeded") {
      onPaid({ reference: paymentIntent.id, amount: (amountCents ?? 0) / 100 });
      return;
    }
    setStatus("ready");
    setMessage("The payment didn't complete. Please try again.");
  }, [amountCents, onPaid]);

  if (!publishableKey) {
    return (
      <p className="text-sm p-5" style={{ background: "var(--paper)", color: "var(--stone)" }}>
        Card payment is not available right now. Choose PayPal, or write to us and we&apos;ll take the order another way.
      </p>
    );
  }

  return (
    <div>
      <div ref={mountRef} className="min-h-[120px]" />
      {status === "loading" && <p className="text-xs mt-3" style={{ color: "var(--stone)" }}>Preparing secure card form…</p>}
      {message && (
        <p className="text-xs mt-3" style={{ color: "#8A2B1F" }} role="alert">{message}</p>
      )}
      <button
        type="button"
        onClick={pay}
        disabled={disabled || status !== "ready"}
        className="btn-ink w-full mt-5 disabled:opacity-40"
      >
        {status === "paying" ? "Processing…" : amountCents ? `Pay $${(amountCents / 100).toFixed(2)}` : "Pay by card"}
      </button>
      <p className="text-[11px] mt-3 text-center" style={{ color: "var(--stone)" }}>
        Card details are entered in Stripe&apos;s secure form — they never touch our server.
      </p>
    </div>
  );
}
