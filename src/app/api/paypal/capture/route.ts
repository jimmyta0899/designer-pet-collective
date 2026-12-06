import { NextResponse } from "next/server";
import { quoteCart, centsToAmount } from "@/lib/checkout-pricing";
import { paypalAccessToken, paypalConfig } from "@/lib/paypal";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Captures a PayPal order and verifies the captured amount against our own prices. */
export async function POST(request: Request) {
  const config = paypalConfig();
  if (!config) {
    return NextResponse.json({ error: "PayPal is not available right now." }, { status: 503 });
  }

  let body: { orderId?: unknown; lines?: unknown } | null = null;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "We couldn't read that request." }, { status: 400 });
  }

  const orderId = typeof body?.orderId === "string" ? body.orderId : "";
  if (!/^[A-Z0-9]{8,30}$/i.test(orderId)) {
    return NextResponse.json({ error: "That PayPal order could not be found." }, { status: 400 });
  }

  const quote = quoteCart(body?.lines);
  if ("error" in quote) {
    return NextResponse.json({ error: quote.error }, { status: 400 });
  }

  try {
    const token = await paypalAccessToken(config.clientId, config.secret, config.base);
    const res = await fetch(`${config.base}/v2/checkout/orders/${orderId}/capture`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      cache: "no-store",
    });

    const data = (await res.json()) as {
      id?: string;
      status?: string;
      purchase_units?: { payments?: { captures?: { id?: string; status?: string; amount?: { value?: string; currency_code?: string } }[] } }[];
    };

    if (!res.ok) {
      console.error("paypal capture failed:", res.status);
      return NextResponse.json({ error: "PayPal could not complete the payment." }, { status: 502 });
    }

    const capture = data.purchase_units?.[0]?.payments?.captures?.[0];
    const capturedValue = capture?.amount?.value;
    const expected = centsToAmount(quote.totalCents);

    if (data.status !== "COMPLETED" || !capture || capture.status !== "COMPLETED" || capture.amount?.currency_code !== "USD") {
      console.error("paypal capture not completed:", data.status ?? "unknown");
      return NextResponse.json({ error: "PayPal did not confirm the payment." }, { status: 409 });
    }

    if (capturedValue !== expected) {
      // Amount mismatch: never report success. The capture exists, so flag it loudly.
      console.error(`paypal amount mismatch: captured=${capturedValue} expected=${expected}`);
      return NextResponse.json(
        { error: "The amount PayPal captured did not match your order. Please contact us before retrying." },
        { status: 409 },
      );
    }

    return NextResponse.json({
      orderId: data.id ?? orderId,
      captureId: capture.id,
      amountCents: quote.totalCents,
      capturedAmount: capturedValue,
    });
  } catch (error) {
    console.error("paypal capture error:", error instanceof Error ? error.message : "unknown");
    return NextResponse.json({ error: "We couldn't confirm the PayPal payment. Please try again." }, { status: 502 });
  }
}
