import { NextResponse } from "next/server";
import { currentUser } from "@/lib/auth";
import { databaseConfigured } from "@/lib/db";

export const runtime = "nodejs";

export async function GET() {
  if (!databaseConfigured()) return NextResponse.json({ user: null, configured: false });
  try {
    const user = await currentUser();
    return NextResponse.json({ user, configured: true });
  } catch (error) {
    console.error("[auth/me]", error);
    return NextResponse.json({ user: null, configured: true });
  }
}
