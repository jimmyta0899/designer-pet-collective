import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/components/CartProvider";
import AuthProvider from "@/components/AuthProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import Analytics from "@/components/Analytics";
import { SITE } from "@/lib/site";
import { clerkKeyLooksValid } from "@/lib/clerk-key";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-cormorant",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["300"],
  display: "swap",
  variable: "--font-jost",
});

/** GA4 Measurement ID. Public by design; override with NEXT_PUBLIC_GA_ID if it ever changes. */
const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? "G-Y0HC8PK7GX";

export const metadata: Metadata = {
  title: { default: "GuapoPet — Designer Pet Goods", template: "%s | GuapoPet" },
  description: SITE.description,
  metadataBase: new URL(SITE.url),
  openGraph: {
    title: "GuapoPet — Designer Pet Goods",
    description: SITE.description,
    type: "website",
    images: [{ url: `${SITE.url}/og-image.png`, width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", images: [`${SITE.url}/og-image.png`] },
  icons: { icon: { url: `${SITE.url}/logo-guapopet.webp`, type: "image/webp" } },
  // Search Console: set NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION at build time.
  // No token, no tag — nothing is invented.
  verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "GuapoPet",
    description: SITE.description,
    url: SITE.url,
    // Only real, verified profiles — no placeholder socials.
    sameAs: ["https://www.instagram.com/mmchokk/"],
    // Return address (structured data only — not displayed on any page).
    address: {
      "@type": "PostalAddress",
      streetAddress: "933 64th St",
      addressLocality: "Brooklyn",
      addressRegion: "NY",
      postalCode: "11219",
      addressCountry: "US",
    },
  };
  return (
    <html lang="en" className={`h-full ${cormorant.variable} ${jost.variable}`}>
      <head>
        {/* GA4 config queued inline so the tag/ID is present in HTML; the gtag.js
            library itself is fetched at idle by Analytics (measurement preserved,
            first paint no longer competes with the 182KB download). ID unchanged. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){window.dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <AuthProvider>
          <CartProvider>
            <Analytics />
            <Header clerkEnabled={clerkKeyLooksValid(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY)} />
            <main className="flex-1">{children}</main>
            <Footer />
            <CartDrawer />
          </CartProvider>
        </AuthProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
      </body>
    </html>
  );
}
