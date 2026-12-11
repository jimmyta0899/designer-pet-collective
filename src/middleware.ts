import { NextResponse } from "next/server";
import { clerkMiddleware } from "@clerk/nextjs/server";

const enabled = Boolean(
  process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY && process.env.CLERK_SECRET_KEY,
);

// Clerk only runs when both keys exist. Without them, every request passes
// through untouched, so local and preview builds keep working.
export default enabled
  ? clerkMiddleware()
  : function noopMiddleware() {
      return NextResponse.next();
    };

export const config = {
  matcher: [
    // Skip Next internals and static files.
    "/((?!_next|.*\\..*).*)",
  ],
};
