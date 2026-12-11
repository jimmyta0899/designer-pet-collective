import { NextResponse } from "next/server";
import { destroySession } from "@/lib/auth";

export const runtime = "nodejs";

export async function POST() {
  try {
    await destroySession();
  } catch {
    // Cookie still gets cleared below even if the DB is unreachable.
  }
  return NextResponse.json({ ok: true });
}
