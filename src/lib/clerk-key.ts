/**
 * Clerk publishable keys embed the frontend-API host as base64:
 *   pk_test_<base64("clerk.<domain>$")>
 * A key that exists but names a wrong / unreachable domain renders a blank
 * Clerk widget (white screen on /sign-up and /sign-in). Presence alone is
 * therefore not enough: the key must actually belong to this store.
 *
 * Pure, dependency-free so both server components and the client provider can
 * share the exact same verdict.
 */
export function clerkKeyLooksValid(key: string | undefined | null): boolean {
  if (!key) return false;
  if (!/^pk_(test|live)_[A-Za-z0-9+/=]+$/.test(key)) return false;
  const encoded = key.replace(/^pk_(test|live)_/, "");
  let decoded: string;
  try {
    if (typeof atob === "function") {
      decoded = atob(encoded);
    } else {
      // Node server components (older runtimes without global atob).
      decoded = Buffer.from(encoded, "base64").toString("utf8");
    }
  } catch {
    return false;
  }
  // Trust only keys whose embedded host is this store's real domain or a
  // standard Clerk-hosted development domain. A typo'd domain (the Defect A
  // case) matches neither and is treated as if Clerk were simply not wired.
  return decoded.includes("guapopet.com") || decoded.includes("thecomplexion.com") || decoded.includes(".clerk.accounts.dev");
}

/**
 * Only auth-facing routes need Clerk. Public landing / product / cart / checkout
 * pages run on the custom account system and must not download clerk.browser.js.
 * Shared by the client AuthProvider and Header so the mount verdict is identical.
 */
export function routeNeedsClerk(pathname: string | null | undefined): boolean {
  if (!pathname) return false;
  return ["/sign-in", "/sign-up", "/account"].some(
    (p) => pathname === p || pathname.startsWith(p + "/"),
  );
}
