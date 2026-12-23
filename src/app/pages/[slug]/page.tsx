import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";

type Block = {
  h: string;
  p: string;
  /** Rendered after the paragraph; `anchor` is the exact text inside `p` that becomes the link. */
  link?: { label: string; href: string; anchor?: string };
};

const PAGES: Record<string, { title: string; intro: string; blocks: Block[] }> = {
  shipping: {
    title: "Shipping",
    intro: "We ship directly from our brand partners to customers in the United States.",
    blocks: [
      { h: "Delivery time", p: "Most orders arrive within 2–4 weeks. Please allow up to 4 weeks, longer around holidays or if held in customs. Delivery times are estimates, not guarantees." },
      { h: "Shipping cost", p: "Free standard shipping on orders of 2+ items over $89. Orders containing only tees or sponges ship for $5.99; all other orders below the free threshold ship for $9.99. The fee is shown in the bag and at checkout — no surprise charges after you pay." },
      { h: "Duties and taxes", p: "Import duties and taxes may apply depending on your state and the shipment. These are the responsibility of the recipient and are not included in the item price." },
      { h: "How fulfillment works", p: "Once you order, we notify the brand partner, who ships your item directly to you and sends back a tracking number. This is why delivery takes longer than a domestic order — but it also means your piece comes straight from the designer." },
    ],
  },
  returns: {
    title: "Returns",
    intro: "What you can return, how long you have, and where the refund goes.",
    blocks: [
      { h: "30-day window", p: "You have 30 days from the day your order is delivered to ask for a return. The window runs from the delivery date, not the order date." },
      { h: "Condition", p: "Items must be unused, in the condition you received them, and in the original packaging." },
      { h: "Refunds", p: "Refunds are processed manually and returned to the original payment method within 5–10 business days after the return arrives and passes inspection." },
      { h: "Where returns go", p: "Returns go to our US address below, not back to where the parcel shipped from. For defective or incorrect items, we'll arrange a replacement or refund without asking you to ship anything back." },
      { h: "Apparel sizing", p: "For clothing, please use the Measure Guide before ordering and size up between sizes. Most sizing issues come from measurement, not quality, and we'll help you find the right fit." },
      { h: "How to start", p: "Contact us on WhatsApp +1 (202) 579-8256, or send the details through the form on our Contact page, with your order number and a description before sending anything back. Photos help.", link: { label: "Contact page", href: "/pages/contact/#form", anchor: "the form on our Contact page" } },
      { h: "Return address", p: "933 64th St, Brooklyn, NY 11219, USA. Send the parcel here only after we've confirmed the return — please don't ship anything back before that." },
      { h: "Return shipping", p: "If the item is defective or wrong, we cover it; otherwise, return shipping is on you." },
    ],
  },
  "size-guide": {
    title: "Size Guide",
    intro: "Pet clothing is the highest-return category — so measure twice, order once.",
    blocks: [
      { h: "How to measure", p: "Measure chest girth (around the widest part of the ribcage), neck girth (where the collar sits) and back length (from the base of the neck to the tail). Keep the tape snug, not tight." },
      { h: "Between sizes", p: "If your pet falls between two sizes, choose the larger one. A little room is better than a tight fit." },
      { h: "Measurements", p: "Where the brand publishes a size table, the product page shows it in inches. Where the brand has not published a measurement, the table leaves that row out — we don't invent numbers." },
      { h: "Still unsure", p: "Send your pet's measurements and the product you're considering through the form on our Contact page — we'll recommend a size." },
    ],
  },
  about: {
    title: "About",
    intro: "Two designer brands, now in the US. Designer pet goods, reachable prices.",
    blocks: [
      { h: "What THE COMPLEXION is", p: "THE COMPLEXION is a US store for two designer pet brands: RowRowland and MMCHOKK. It sells designer pet goods at reachable prices — feeding bowls from one brand, pet fashion from the other — in a single place." },
      { h: "RowRowland — the bowls", p: "RowRowland designs magnetic landform pet bowls. Its Landform Series, by designer Wang Yuan, is shaped like terrain — Lake, Volcano, Boulder and Wind Erosion — and every bowl snaps onto one Magnet Square base, so you can swap the bowl and keep the base. The brand describes the series as Pentawards-featured." },
      { h: "MMCHOKK — the fashion", p: "MMCHOKK is a designer pet-fashion brand founded in 2022 by Patrick Kong, who studied at POLIMODA in Florence and Central Saint Martins in the UK. It makes crystal collars and harnesses, matching human-pet outfits, and knitwear. The brand describes itself as PETA-certified and its materials as biodegradable PU and recycled pineapple fiber; it is featured in Grazia and ELLE." },
      { h: "Why we import them", p: "Both brands were not previously sold in the US. We bring them in directly from the brands, so the pieces you buy here are the same ones their own customers get — not private-label copies." },
      { h: "How it ships", p: "Every order ships directly from our brand partners and most orders arrive within 2–4 weeks. Please allow up to 4 weeks, longer around holidays or if held in customs. Delivery times are estimates, not guarantees. Shipping is free on orders of 2+ items over $89; tees and sponges only ship for $5.99, and other orders below the threshold ship for $9.99." },
      { h: "Contact", p: "Questions about a piece, sizing or an order? Use the form on our Contact page — we reply within one business day." },
    ],
  },
  contact: {
    title: "Contact",
    intro: "Questions about sizing, an order, or a piece? We're here.",
    blocks: [
      { h: "The form", p: "Fill in the form on this page — it comes straight to us, and we reply within one business day." },
      { h: "What to include", p: "For order questions, include your order number. For sizing, include your pet's chest, neck and back measurements." },
      { h: "Wholesale & press", p: "For wholesale, collaboration or press enquiries, use the same form and say who you are in the message." },
    ],
  },
  privacy: {
    title: "Privacy Policy",
    intro: "How we handle the information you share with us.",
    blocks: [
      { h: "What we collect", p: "We collect the details you give us at checkout — name, address, contact and payment information — to process and deliver your order. Payment details are handled by our payment processors and are not stored on our servers." },
      { h: "Analytics", p: "We use Google Analytics and Meta Pixel to understand how the store is used and to improve it. These may set cookies in your browser." },
      { h: "Your data", p: "We don't sell your personal information. You can request access to or deletion of your data through the form on our Contact page." },
      { h: "Contact", p: "Questions about privacy? Use the form on our Contact page." },
    ],
  },
  terms: {
    title: "Terms of Service",
    intro: "The basics of shopping with THE COMPLEXION.",
    blocks: [
      { h: "Orders", p: "Placing an order is an offer to buy. We confirm every order before it ships. Prices are in USD and may change without notice." },
      { h: "Products", p: "We describe each piece as accurately as we can. Colors may appear slightly different on different screens." },
      { h: "Shipping & returns", p: "See our Shipping and Returns pages, which form part of these terms." },
      { h: "Contact", p: "Questions? Use the form on our Contact page." },
    ],
  },
};

const SEO: Record<string, { title: string; description: string }> = {
  shipping: { title: "Shipping & Returns | THE COMPLEXION", description: "Free standard shipping on 2+ items over $89. We ship directly from our brand partners in 2-4 weeks. Delivery times are estimates, not guarantees." },
  returns: { title: "Returns & Refunds | THE COMPLEXION", description: "30 days from delivery to ask for returns on unused items in original packaging. Refunds go back to the original payment method within 5-10 days." },
  "size-guide": { title: "Size Guide & Pet Fit | THE COMPLEXION", description: "Size guide for pet clothing: measure chest, neck and back snug but not tight. Between sizes choose the larger one. Tables show inches when the brand publishes them." },
  about: { title: "About Us & Our Brands | THE COMPLEXION", description: "Two designer brands, now in the US. RowRowland magnetic bowls and MMCHOKK pet fashion (described by the brand as PETA-certified) in one store, imported direct. Design first, reachable prices." },
  contact: { title: "Contact & Support | THE COMPLEXION", description: "Questions about sizing, an order, or a piece? Contact us through this form and we reply within one business day. Include your order number or pet measurements." },
  privacy: { title: "Privacy Policy & Data | THE COMPLEXION", description: "This privacy policy explains how we handle your data. Checkout delivers orders; Google Analytics and Meta Pixel improve the store. We never sell personal data." },
  terms: { title: "Terms of Service & Orders | THE COMPLEXION", description: "Terms of service: orders are offers we confirm before shipping, prices are in USD, colours vary by screen. Our Shipping and Returns pages are part of these terms." },
};

export function generateStaticParams() {
  return Object.keys(PAGES).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = PAGES[slug];
  const seo = SEO[slug];
  return p ? {
    title: { absolute: seo.title },
    description: seo.description,
    alternates: { canonical: `/pages/${slug}/` },
  } : {};
}

export default async function InfoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = PAGES[slug];
  if (!p) return null;
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: p.blocks.map((b) => ({
      "@type": "Question",
      name: b.h,
      acceptedAnswer: { "@type": "Answer", text: b.p },
    })),
  };
  return (
    <div className="content-wrap py-16 min-h-[70vh]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="max-w-3xl mx-auto">
        <div className="micro-label mb-4">THE COMPLEXION</div>
        <h1 className="display text-6xl mb-6">{p.title}</h1>
        <p className="text-lg mb-12" style={{ color: "var(--stone)" }}>{p.intro}</p>
        {p.blocks.map((b, i) => (
          <section key={i} className="mb-10">
            <h2 className="display text-3xl mb-3">{b.h}</h2>
            <p style={{ color: "var(--stone)" }}>
              {b.link && b.link.anchor && b.p.includes(b.link.anchor) ? (
                <>
                  {b.p.slice(0, b.p.indexOf(b.link.anchor))}
                  <Link href={b.link.href} className="underline underline-offset-4" style={{ color: "var(--ink)" }}>
                    {b.link.label}
                  </Link>
                  {b.p.slice(b.p.indexOf(b.link.anchor) + b.link.anchor.length)}
                </>
              ) : (
                b.p
              )}
            </p>
            {b.link && !b.link.anchor && (
              <Link href={b.link.href} className="inline-block mt-2 text-sm underline underline-offset-4">
                {b.link.label}
              </Link>
            )}
          </section>
        ))}
        {slug === "contact" && (
          <section id="form" className="mb-12 scroll-mt-28">
            <h2 className="display text-3xl mb-6">Send us a message</h2>
            <ContactForm />
          </section>
        )}
        <div className="pt-8 border-t hairline">
          <Link href="/" className="text-sm underline underline-offset-4">Back to the store →</Link>
        </div>
      </div>
    </div>
  );
}
