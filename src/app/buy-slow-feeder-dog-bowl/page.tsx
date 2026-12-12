import type { Metadata } from "next";
import { pageBySlug } from "@/lib/landing-pages";
import LandingPageView from "@/components/LandingPageView";

const page = pageBySlug("buy-slow-feeder-dog-bowl")!;
const PATH = "/buy-slow-feeder-dog-bowl/";

export const metadata: Metadata = {
  title: { absolute: page.title },
  description: page.meta,
  alternates: { canonical: PATH },
  openGraph: {
    title: page.title,
    description: page.meta,
    url: PATH,
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", images: ["/og-image.png"] },
};

export default function Page() {
  return <LandingPageView page={page} />;
}
