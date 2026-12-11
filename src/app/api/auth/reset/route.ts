import { NextResponse } from "next/server";
import { consumeResetToken } from "@/lib/auth";
import { databaseConfigured } from "@/lib/db";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!databaseConfigured()) {
    return NextResponse.json({ error: "Accounts are not configured on this deployment yet." }, { status: 503 });
  }
  let body: { token?: string; password?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const token = typeof body.token === "string" ? body.token : "";
  const password = typeof body.password === "string" ? body.password : "";
  if (!token) return NextResponse.json({ error: "This reset link is incomplete." }, { status: 400 });
  if (password.length < 8) return NextResponse.json({ error: "Use at least 8 characters for the password." }, { status: 400 });

  const ok = await consumeResetToken(token, password);
  if (!ok) return NextResponse.json({ error: "This reset link has expired or was already used." }, { status: 400 });
  return NextResponse.json({ ok: true });
}
