import { auth, currentUser as clerkCurrentUser } from "@clerk/nextjs/server";
import { ensureClerkUser, findUserByClerkId, type SessionUser } from "./auth";

export function clerkConfigured(): boolean {
  return Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY && process.env.CLERK_SECRET_KEY);
}

export type ClerkIdentity = {
  clerkUserId: string;
  email: string | null;
  name: string | null;
};

/** Server-side Clerk identity. Returns null when Clerk is off or not signed in. */
export async function getClerkIdentity(): Promise<ClerkIdentity | null> {
  if (!clerkConfigured()) return null;
  try {
    const { userId } = await auth();
    if (!userId) return null;
    const user = await clerkCurrentUser();
    const email = user?.primaryEmailAddress?.emailAddress ?? user?.emailAddresses?.[0]?.emailAddress ?? null;
    const name = [user?.firstName, user?.lastName].filter(Boolean).join(" ") || user?.username || null;
    return { clerkUserId: userId, email, name };
  } catch {
    // No middleware / no request context — treat as signed out, never crash a page.
    return null;
  }
}

/** Resolve the signed-in person for orders: local cookie session first, then Clerk. */
export async function resolveRequestUser(): Promise<SessionUser | null> {
  const { currentUser } = await import("./auth");
  const local = await currentUser();
  if (local) return local;

  const identity = await getClerkIdentity();
  if (!identity) return null;
  const existing = await findUserByClerkId(identity.clerkUserId);
  if (existing) return existing;
  return ensureClerkUser(identity.clerkUserId, identity.email, identity.name);
}
