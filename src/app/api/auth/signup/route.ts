import { NextResponse } from "next/server";
import { createLocalUser, createSession, findUserByEmail, normalizeEmail, validEmail } from "@/lib/auth";
import { databaseConfigured } from "@/lib/db";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!databaseConfigured()) {
    return NextResponse.json({ error: "Accounts are not configured on this deployment yet." }, { status: 503 });
  }
  let body: { email?: string; password?: string; name?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const email = typeof body.email === "string" ? body.email.trim() : "";
  const password = typeof body.password === "string" ? body.password : "";
  if (!validEmail(email)) return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  if (password.length < 8) return NextResponse.json({ error: "Use at least 8 characters for the password." }, { status: 400 });

  const existing = await findUserByEmail(email);
  if (existing) {
    return NextResponse.json({
      error: existing.clerk_user_id
        ? "This email is already linked to a sign-in account. Use that sign-in, or reset the password."
        : "An account with this email already exists. Sign in instead.",
    }, { status: 409 });
  }

  try {
    const user = await createLocalUser(email, password, body.name);
    await createSession(user.id);
    return NextResponse.json({ user: { id: user.id, email: user.email, name: user.name } }, { status: 201 });
  } catch (error) {
    // Unique violation from a simultaneous signup.
    if (typeof error === "object" && error && "code" in error && (error as { code?: string }).code === "23505") {
      return NextResponse.json({ error: "An account with this email already exists. Sign in instead." }, { status: 409 });
    }
    console.error("[auth/signup]", error);
    return NextResponse.json({ error: "We could not create the account. Try again." }, { status: 500 });
  }
}
