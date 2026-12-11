import { NextResponse } from "next/server";
import { clerkConfigured, getClerkIdentity } from "@/lib/clerk";
import { ensureClerkUser } from "@/lib/auth";
import { databaseConfigured } from "@/lib/db";

export const runtime = "nodejs";

/** Called by the signed-in Clerk panel so the Clerk id maps to a local user row. */
export async function POST() {
  if (!clerkConfigured()) return NextResponse.json({ error: "Clerk is not configured." }, { status: 503 });
  if (!databaseConfigured()) return NextResponse.json({ error: "Database is not configured." }, { status: 503 });
  const identity = await getClerkIdentity();
  if (!identity) return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  const user = await ensureClerkUser(identity.clerkUserId, identity.email, identity.name);
  return NextResponse.json({ user });
}
