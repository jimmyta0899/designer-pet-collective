import { NextResponse } from "next/server";
import { emailResetLink, issueResetToken, validEmail } from "@/lib/auth";
import { databaseConfigured } from "@/lib/db";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!databaseConfigured()) {
    return NextResponse.json({ error: "Accounts are not configured on this deployment yet." }, { status: 503 });
  }
  let body: { email?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const email = typeof body.email === "string" ? body.email.trim() : "";
  if (!validEmail(email)) return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });

  // Always answer the same way: an account's existence is not disclosed.
  const token = await issueResetToken(email);
  let devLink: string | null = null;
  if (token) {
    const origin = new URL(request.url).origin;
    const link = `${origin}/account/reset/?token=${encodeURIComponent(token)}`;
    await emailResetLink(email, link);
    if (process.env.AUTH_SHOW_RESET_LINK === "1") devLink = link;
  }
  return NextResponse.json({
    ok: true,
    message: "If that email has an account, a reset link is on its way. It expires in 60 minutes.",
    devLink,
  });
}
