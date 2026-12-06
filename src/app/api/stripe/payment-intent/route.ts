import { NextResponse } from "next/server";
import Stripe from "stripe";
import { quoteCart, summaryFor } from "@/lib/checkout-pricing";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Creates a PaymentIntent for the current bag.
 * The amount is computed here from product data — never taken from the client.
 * STRIPE_SECRET_KEY lives in the Vercel environment; it is never logged.
 */
export async function POST(request: Request) {
  const secret = process.env.STRIPE_SECRET_KEY;
  if (!secret) {
    return NextResponse.json({ error: "Card payment is not available right now." }, { status: 503 });
  }

  let body: { lines?: unknown; email?: unknown } | null = null;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "We couldn't read that request." }, { status: 400 });
  }

  const quote = quoteCart(body?.lines);
  if ("error" in quote) {
    return NextResponse.json({ error: quote.error }, { status: 400 });
  }

  const email = typeof body?.email === "string" && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(body.email)
    ? body.email.slice(0, 200)
    : undefined;

  try {
    const stripe = new Stripe(secret);
    const intent = await stripe.paymentIntents.create({
      amount: quote.totalCents,
      currency: "usd",
      automatic_payment_methods: { enabled: true },
      receipt_email: email,
      description: summaryFor(quote),
      metadata: {
        order_summary: summaryFor(quote),
        shipping: quote.shippingLabel,
        item_count: String(quote.count),
        ...(email ? { customer_email: email } : {}),
      },
    });

    return NextResponse.json({
      clientSecret: intent.client_secret,
      amountCents: quote.totalCents,
      shippingLabel: quote.shippingLabel,
    });
  } catch (error) {
    // Log the type only — never the key, never the full Stripe payload.
    console.error("stripe payment intent failed:", error instanceof Error ? error.message : "unknown error");
    return NextResponse.json({ error: "We couldn't start the card payment. Please try again." }, { status: 502 });
  }
}
