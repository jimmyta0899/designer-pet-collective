import type { Metadata } from "next";

// Transactional pages: keep them out of the index. A client component cannot
// export metadata, so the noindex lives in this server layout.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
  alternates: { canonical: "/checkout/" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
