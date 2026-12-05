import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/components/CartProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import Analytics from "@/components/Analytics";
import HolidayBanner from "@/components/HolidayBanner";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: { default: "THE COMPLEXION — Designer Pet Goods", template: "%s | THE COMPLEXION" },
  description: SITE.description,
  metadataBase: new URL(SITE.url),
  openGraph: {
    title: "THE COMPLEXION — Designer Pet Goods",
    description: SITE.description,
    type: "website",
    images: [{ url: `${SITE.url}/og-image.png`, width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", images: [`${SITE.url}/og-image.png`] },
  icons: { icon: `${SITE.url}/favicon.ico` },
  // Search Console: set NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION at build time.
  // No token, no tag — nothing is invented.
  verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "THE COMPLEXION",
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
    <html lang="en" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500&family=Jost:wght@300&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-full flex flex-col">
        <CartProvider>
          <Analytics />
          <HolidayBanner />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
      </body>
    </html>
  );
}
