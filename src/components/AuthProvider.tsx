import { ClerkProvider } from "@clerk/nextjs";

/**
 * Clerk is optional at build time. Without a publishable key this is a no-op,
 * so local dev and preview deployments keep running with the custom account
 * system until Jimmy pastes the two keys into Vercel.
 */
export default function AuthProvider({ children }: { children: React.ReactNode }) {
  const key = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;
  if (!key) return <>{children}</>;
  return (
    <ClerkProvider publishableKey={key} afterSignOutUrl="/">
      {children}
    </ClerkProvider>
  );
}
