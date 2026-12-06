import { NextResponse } from "next/server";
import { quoteCart, centsToAmount, summaryFor } from "@/lib/checkout-pricing";
import { paypalAccessToken, paypalConfig } from "@/lib/paypal";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Creates a PayPal order for the current bag, priced server-side. */
export async function POST(request: Request) {
  const config = paypalConfig();
  if (!config) {
    return NextResponse.json({ error: "PayPal is not available right now." }, { status: 503 });
  }

  let body: { lines?: unknown } | null = null;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "We couldn't read that request." }, { status: 400 });
  }

  const quote = quoteCart(body?.lines);
  if ("error" in quote) {
    return NextResponse.json({ error: quote.error }, { status: 400 });
  }

  try {
    const token = await paypalAccessToken(config.clientId, config.secret, config.base);
    const res = await fetch(`${config.base}/v2/checkout/orders`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        intent: "CAPTURE",
        purchase_units: [
          {
            description: summaryFor(quote),
            amount: { currency_code: "USD", value: centsToAmount(quote.totalCents) },
          },
        ],
        application_context: { shipping_preference: "NO_SHIPPING", user_action: "PAY_NOW" },
      }),
      cache: "no-store",
    });

    if (!res.ok) {
      console.error("paypal order create failed:", res.status);
      return NextResponse.json({ error: "We couldn't start the PayPal payment. Please try again." }, { status: 502 });
    }

    const order = (await res.json()) as { id?: string };
    if (!order.id) {
      return NextResponse.json({ error: "PayPal did not return an order. Please try again." }, { status: 502 });
    }

    return NextResponse.json({ orderId: order.id, amountCents: quote.totalCents });
  } catch (error) {
    console.error("paypal order create error:", error instanceof Error ? error.message : "unknown");
    return NextResponse.json({ error: "We couldn't reach PayPal. Please try again." }, { status: 502 });
  }
}
