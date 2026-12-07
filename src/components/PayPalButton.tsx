"use client";

import { useEffect, useRef, useState } from "react";

/* eslint-disable @typescript-eslint/no-explicit-any */

type Props = {
  lines: { slug: string; qty: number }[];
  disabled?: boolean;
  onPaid: (result: { reference: string; amount: number }) => void;
};

/** PayPal JS SDK buttons; order creation and capture both happen server-side. */
export default function PayPalButton({ lines, disabled, onPaid }: Props) {
  const clientId = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID ?? "";
  const holder = useRef<HTMLDivElement | null>(null);
  const [message, setMessage] = useState("");
  const linesKey = JSON.stringify(lines);
  const linesRef = useRef(lines);
  linesRef.current = lines;

  useEffect(() => {
    if (!clientId || !holder.current) return;
    let cancelled = false;
    const host = holder.current;

    (async () => {
      try {
        const w = window as any;
        if (!w.paypal) {
          await new Promise<void>((resolve, reject) => {
            const id = "paypal-sdk";
            const existing = document.getElementById(id) as HTMLScriptElement | null;
            if (existing) {
              existing.addEventListener("load", () => resolve());
              existing.addEventListener("error", () => reject(new Error("paypal sdk failed")));
              return;
            }
            const script = document.createElement("script");
            script.id = id;
            script.src = `https://www.paypal.com/sdk/js?client-id=${encodeURIComponent(clientId)}&currency=USD&intent=capture&components=buttons&locale=en_US`;
            script.async = true;
            script.onload = () => resolve();
            script.onerror = () => reject(new Error("paypal sdk failed"));
            document.head.appendChild(script);
          });
        }
        if (cancelled || !(window as any).paypal) return;

        host.innerHTML = "";
        const buttons = (window as any).paypal.Buttons({
          style: { layout: "vertical", color: "gold", shape: "rect", label: "paypal" },
          createOrder: async () => {
            setMessage("");
            const res = await fetch("/api/paypal/order/", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ lines: linesRef.current }),
            });
            const data = (await res.json()) as { orderId?: string; error?: string };
            if (!res.ok || !data.orderId) throw new Error(data.error ?? "Could not start PayPal.");
            return data.orderId;
          },
          onApprove: async (data: { orderID: string }) => {
            const res = await fetch("/api/paypal/capture/", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ orderId: data.orderID, lines: linesRef.current }),
            });
            const result = (await res.json()) as { orderId?: string; captureId?: string; amountCents?: number; error?: string };
            if (!res.ok) {
              setMessage(result.error ?? "PayPal could not complete the payment.");
              return;
            }
            onPaid({ reference: result.captureId ?? result.orderId ?? data.orderID, amount: (result.amountCents ?? 0) / 100 });
          },
          onError: () => {
            setMessage("PayPal hit a problem. Please try again, or pay by card.");
          },
          onCancel: () => {
            setMessage("PayPal was closed before the payment went through.");
          },
        });
        await buttons.render(host);
      } catch {
        if (!cancelled) setMessage("PayPal couldn't load. Pay by card instead, or refresh and try again.");
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [clientId, linesKey]);

  if (!clientId) {
    return (
      <p className="text-sm p-5" style={{ background: "var(--paper)", color: "var(--stone)" }}>
        PayPal is not available right now. Pay by card instead, or write to us and we&apos;ll take the order another way.
      </p>
    );
  }

  return (
    <div>
      <div ref={holder} className={disabled ? "pointer-events-none opacity-40" : ""} />
      {message && <p className="text-xs mt-3" style={{ color: "#8A2B1F" }} role="alert">{message}</p>}
      <p className="text-[11px] mt-3 text-center" style={{ color: "var(--stone)" }}>
        You&apos;ll confirm the payment in PayPal, then come back here.
      </p>
    </div>
  );
}
