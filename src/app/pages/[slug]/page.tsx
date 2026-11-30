import type { Metadata } from "next";
import Link from "next/link";

const PAGES: Record<string, { title: string; intro: string; blocks: { h: string; p: string }[] }> = {
  shipping: {
    title: "Shipping",
    intro: "We ship directly from our brand partners in China to customers in the United States.",
    blocks: [
      { h: "Delivery time", p: "Orders typically arrive in 5–11 business days. Tracking is provided by email as soon as your order leaves China. Peak periods and customs may add a few days." },
      { h: "Shipping cost", p: "Free standard shipping on orders over $50. Below that, a flat shipping fee is calculated at checkout. No surprise charges after you pay." },
      { h: "Duties and taxes", p: "Import duties and taxes may apply depending on your state and the shipment. These are the responsibility of the recipient and are not included in the item price." },
      { h: "How fulfillment works", p: "Once you order, we notify the brand partner, who ships your item directly to you and sends back a tracking number. This is why delivery takes longer than a domestic order — but it also means your piece comes straight from the designer." },
    ],
  },
  returns: {
    title: "Returns",
    intro: "We want you to love what arrives. Here's how we handle the practical realities of cross-border returns.",
    blocks: [
      { h: "30-day window", p: "Contact us within 30 days of delivery if something isn't right. We'll review each case and work toward a fair outcome." },
      { h: "Cross-border reality", p: "Returning an item to China is costly and slow. For defective or incorrect items, we'll arrange a replacement or refund without asking you to ship back where impractical." },
      { h: "Apparel sizing", p: "For clothing, please use the Measure Guide before ordering and size up between sizes. Most sizing issues come from measurement, not quality, and we'll help you find the right fit." },
      { h: "How to start", p: "Email us with your order number and a description (photos help). We reply within one business day." },
    ],
  },
  "size-guide": {
    title: "Size Guide",
    intro: "Pet clothing is the highest-return category — so measure twice, order once.",
    blocks: [
      { h: "How to measure", p: "Measure chest girth (around the widest part of the ribcage), neck girth (where the collar sits) and back length (from the base of the neck to the tail). Keep the tape snug, not tight." },
      { h: "Between sizes", p: "If your pet falls between two sizes, choose the larger one. A little room is better than a tight fit." },
      { h: "Dimensions (cm / inch)", p: "XS — chest 30–36, neck 20–24, back 20–24. S — chest 36–44, neck 24–30, back 24–30. M — chest 44–52, neck 30–36, back 30–36. L — chest 52–60, neck 36–42, back 36–44." },
      { h: "Still unsure", p: "Email us your pet's measurements and the product you're considering — we'll recommend a size." },
    ],
  },
  about: {
    title: "About",
    intro: "Two Chinese designer brands, meeting for the first time in the US — in one store.",
    blocks: [
      { h: "Why a collection store", p: "RowRowland makes sculptural feeding bowls; MMCHOKK makes pet fashion. Together they cover a cat or dog's whole day — what it eats from and what it wears. One store, one lifestyle, designed with intent." },
      { h: "The brands", p: "RowRowland is led by designer Wang Yuan, whose Landform Series has been recognised by Pentawards. MMCHOKK is a new pet-fashion label built around the human-pet bond and pieces made to be noticed." },
      { h: "What we stand for", p: "Design first. No private label, no cheap imitations, no discount theater. We'd rather show you why a piece is worth it than mark it down." },
      { h: "Honesty about shipping", p: "Our pieces ship from China and take 5–11 days. We say so plainly, everywhere — because trust matters more than a surprise." },
    ],
  },
  contact: {
    title: "Contact",
    intro: "Questions about sizing, an order, or a piece? We're here.",
    blocks: [
      { h: "Email", p: "hello@thecollected.pet — we reply within one business day." },
      { h: "What to include", p: "For order questions, include your order number. For sizing, include your pet's chest, neck and back measurements." },
      { h: "Wholesale & press", p: "For wholesale, collaboration or press enquiries, write to the same address with a short note about who you are." },
    ],
  },
  privacy: {
    title: "Privacy Policy",
    intro: "How we handle the information you share with us.",
    blocks: [
      { h: "What we collect", p: "We collect the details you give us at checkout — name, address, email and payment information — to process and deliver your order. Payment details are handled by our payment processors and are not stored on our servers." },
      { h: "Analytics", p: "We use Google Analytics and Meta Pixel to understand how the store is used and to improve it. These may set cookies in your browser." },
      { h: "Your data", p: "We don't sell your personal information. You can request access to or deletion of your data by emailing us." },
      { h: "Contact", p: "Questions about privacy? Email hello@thecollected.pet." },
    ],
  },
  terms: {
    title: "Terms of Service",
    intro: "The basics of shopping with The Collected.",
    blocks: [
      { h: "Orders", p: "Placing an order is an offer to buy. We confirm by email. Prices are in USD and may change without notice." },
      { h: "Products", p: "We describe each piece as accurately as we can. Colors may appear slightly different on different screens." },
      { h: "Shipping & returns", p: "See our Shipping and Returns pages, which form part of these terms." },
      { h: "Contact", p: "Questions? Email hello@thecollected.pet." },
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(PAGES).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = PAGES[slug];
  return p ? { title: p.title, description: p.intro } : {};
}

export default async function InfoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = PAGES[slug];
  if (!p) return null;
  return (
    <div className="content-wrap py-16 min-h-[70vh]">
      <div className="max-w-3xl mx-auto">
        <div className="micro-label mb-4">The Collected</div>
        <h1 className="display text-6xl mb-6">{p.title}</h1>
        <p className="text-lg mb-12" style={{ color: "var(--stone)" }}>{p.intro}</p>
        {p.blocks.map((b, i) => (
          <section key={i} className="mb-10">
            <h2 className="display text-3xl mb-3">{b.h}</h2>
            <p style={{ color: "var(--stone)" }}>{b.p}</p>
          </section>
        ))}
        <div className="pt-8 border-t hairline">
          <Link href="/" className="text-sm underline underline-offset-4">Back to the store →</Link>
        </div>
      </div>
    </div>
  );
}
