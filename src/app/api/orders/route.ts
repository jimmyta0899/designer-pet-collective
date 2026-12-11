import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { validEmail } from "@/lib/auth";
import { resolveRequestUser } from "@/lib/clerk";
import { databaseConfigured, query } from "@/lib/db";
import { getCartProduct } from "@/lib/products";
import { shippingFor, type ShipLine } from "@/lib/shipping";

export const runtime = "nodejs";

type IncomingLine = { slug?: string; qty?: number; size?: string; variant?: string; color?: string };

export async function POST(request: Request) {
  if (!databaseConfigured()) {
    return NextResponse.json({ error: "Orders are not being stored on this deployment." }, { status: 503 });
  }
  let body: {
    email?: string;
    lines?: IncomingLine[];
    method?: string;
    reference?: string;
  };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const incoming = Array.isArray(body.lines) ? body.lines.slice(0, 80) : [];
  const lines = incoming
    .filter((l): l is IncomingLine & { slug: string } => typeof l.slug === "string" && !!getCartProduct(l.slug))
    .map((l) => ({
      slug: l.slug,
      qty: Math.max(1, Math.min(99, Math.floor(Number(l.qty) || 1))),
      ...(l.size ? { size: String(l.size).slice(0, 24) } : {}),
      ...(l.variant ? { variant: String(l.variant).slice(0, 40) } : {}),
      ...(l.color ? { color: String(l.color).slice(0, 40) } : {}),
    }));
  if (lines.length === 0) return NextResponse.json({ error: "No valid items in the order." }, { status: 400 });

  // Local cookie session first; if Clerk is on, this also attaches a Clerk identity.
  const session = await resolveRequestUser();

  const suppliedEmail = typeof body.email === "string" ? body.email.trim() : "";
  const email = validEmail(suppliedEmail) ? suppliedEmail : session?.email ?? "";
  if (!validEmail(email)) return NextResponse.json({ error: "A valid email is required." }, { status: 400 });

  // Prices and shipping are recomputed here; the client cannot alter them.
  const quote = shippingFor(lines as ShipLine[]);
  const subtotalCents = Math.round(quote.subtotal * 100);
  const shippingCents = Math.round(quote.amount * 100);

  const id = randomUUID();
  const method = body.method === "paypal" ? "paypal" : "card";
  const reference = typeof body.reference === "string" ? body.reference.slice(0, 200) : null;

  await query(
    `insert into orders
      (id, user_id, email, status, payment_method, payment_ref,
       subtotal_cents, shipping_cents, total_cents, currency, lines)
     values ($1, $2, $3, 'paid', $4, $5, $6, $7, $8, 'USD', $9::jsonb)`,
    [
      id,
      session?.id ?? null,
      email,
      method,
      reference,
      subtotalCents,
      shippingCents,
      subtotalCents + shippingCents,
      JSON.stringify(lines),
    ],
  );

  return NextResponse.json({
    order: {
      id,
      email,
      totalCents: subtotalCents + shippingCents,
      attached: Boolean(session),
    },
  }, { status: 201 });
}

export async function GET() {
  if (!databaseConfigured()) return NextResponse.json({ orders: [] });
  const user = await resolveRequestUser();
  if (!user) return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  const orders = await query(
    `select id, status, payment_method, payment_ref, subtotal_cents, shipping_cents,
            total_cents, currency, lines, created_at
       from orders where user_id = $1 order by created_at desc limit 50`,
    [user.id],
  );
  return NextResponse.json({ orders });
}
