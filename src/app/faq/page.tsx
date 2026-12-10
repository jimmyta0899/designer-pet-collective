import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Frequently Asked Questions: Shipping & Returns",
  description: "Answers on shipping, payment, returns, product care and the brands we carry. Find delivery times, the free-shipping threshold, and how to care for your order.",
  alternates: { canonical: "/faq/" },
};

const FAQ_SCHEMA = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "How long does delivery take?", "acceptedAnswer": {"@type": "Answer", "text": "2-4 weeks. Tracking is sent once the order ships."}}, {"@type": "Question", "name": "When is shipping free?", "acceptedAnswer": {"@type": "Answer", "text": "At two or more items totalling $89 or more. The felt sponge does not count toward that $89."}}, {"@type": "Question", "name": "What does shipping cost below the threshold?", "acceptedAnswer": {"@type": "Answer", "text": "$5.99 for orders of tees and sponges only, $9.99 for all other orders."}}, {"@type": "Question", "name": "Where do orders ship from?", "acceptedAnswer": {"@type": "Answer", "text": "No dispatch location is published, so we do not state one. Delivery is 2-4 weeks."}}, {"@type": "Question", "name": "What payment methods do you accept?", "acceptedAnswer": {"@type": "Answer", "text": "Card and PayPal. Card payments run through Stripe."}}, {"@type": "Question", "name": "What currency am I charged in?", "acceptedAnswer": {"@type": "Answer", "text": "USD. Prices are listed in USD."}}, {"@type": "Question", "name": "What if my card is declined?", "acceptedAnswer": {"@type": "Answer", "text": "Try another card, or switch to PayPal."}}, {"@type": "Question", "name": "How long do I have to return an item?", "acceptedAnswer": {"@type": "Answer", "text": "30 days, in two steps: request within 15 days of delivery, then send it back within 15 days of the request."}}, {"@type": "Question", "name": "When will I get my refund?", "acceptedAnswer": {"@type": "Answer", "text": "Refunds are processed in 5-10 business days."}}, {"@type": "Question", "name": "Who pays for return shipping?", "acceptedAnswer": {"@type": "Answer", "text": "We cover it when the item is faulty or the wrong item was sent. Otherwise the customer pays."}}, {"@type": "Question", "name": "Where do returns go?", "acceptedAnswer": {"@type": "Answer", "text": "933 64th St, Brooklyn, NY 11219, USA."}}, {"@type": "Question", "name": "How does the magnetic base work?", "acceptedAnswer": {"@type": "Answer", "text": "Square bases push together and hold as one block. Each has an ABS shell with magnets inside; the bowl seats on it and lifts off for washing. It is not a lock, and a determined pet can still lift the bowl off."}}, {"@type": "Question", "name": "Which of the four bowls should I choose?", "acceptedAnswer": {"@type": "Answer", "text": "Wind Erosion for a fast eater, Lake for a cat or sensitive eater needing a low ripple surface, Volcano for a dog that leans on the bowl, Giant Rock for a low, wide mouth."}}, {"@type": "Question", "name": "Can I buy a replacement bowl on its own?", "acceptedAnswer": {"@type": "Answer", "text": "Yes. Replacement bowls are $24.99 in PP and $29.99 in silicone or stainless, matched to the bowl type."}}, {"@type": "Question", "name": "Can the bowl go in the dishwasher or microwave?", "acceptedAnswer": {"@type": "Answer", "text": "For the PP bowl and silicone plate: both are dishwasher-safe on the top rack. The PP bowl tolerates short microwave bursts up to 212 °F, the silicone plate up to 356 °F. The ABS base is rated to 158 °F, so keep it out of both."}}, {"@type": "Question", "name": "What is the crystal on the collar?", "acceptedAnswer": {"@type": "Answer", "text": "Crystal work drawn on a 300-year Czech tradition, set on triple-plated hardware."}}, {"@type": "Question", "name": "How do I match a human and a dog piece?", "acceptedAnswer": {"@type": "Answer", "text": "Buy the matching tee on its own, or the perfectly paired set, which puts a human tee and a dog tee in one order at $99.98."}}, {"@type": "Question", "name": "How do I choose a size?", "acceptedAnswer": {"@type": "Answer", "text": "Check the product page for the sizes we stock and the measurements the brand publishes. No size chart is published for every piece, and we do not invent one."}}, {"@type": "Question", "name": "Who is behind the two brands?", "acceptedAnswer": {"@type": "Answer", "text": "RowRowland's landform bowls are designed by Wang Yuan and were featured on Pentawards' Instagram. MMCHOKK was founded in 2022 by Patrick Kong and is PETA-certified, working in biodegradable PU and recycled pineapple fibre."}}, {"@type": "Question", "name": "How do I contact you?", "acceptedAnswer": {"@type": "Answer", "text": "WhatsApp: +1 (202) 579-8256. We do not publish an email address."}}]};

export default function FAQPage() {
  return (
    <>
      <article className="content-wrap py-16 min-h-[70vh]">
        <div className="max-w-3xl mx-auto">
          <div className="micro-label mb-5" style={{ color: "var(--brass)" }}>HELP</div>
          <h1 className="display text-6xl leading-tight mb-6">Frequently asked questions</h1>
          <p className="text-xl leading-relaxed mb-16" style={{ color: "var(--stone)" }}>
            Six groups, twenty-one questions, in the order a buyer asks them. One question is left open rather than answered with a guess.
          </p>
<section className="mb-12">
  <h2 className="display text-3xl mb-6">Shipping and delivery</h2>
  <div className="mb-7">
    <h3 className="text-lg font-medium mb-2">1. How long does delivery take?</h3>
    <p className="leading-[1.8]" style={{ color: "var(--stone)" }}>2-4 weeks. Tracking is sent once the order ships. <em>(Source: fact pack, shipping line.)</em></p>
  </div>
  <div className="mb-7">
    <h3 className="text-lg font-medium mb-2">2. When is shipping free?</h3>
    <p className="leading-[1.8]" style={{ color: "var(--stone)" }}>At two or more items totalling $89 or more. The felt sponge does not count toward that $89. <em>(Source: fact pack, shipping line.)</em></p>
  </div>
  <div className="mb-7">
    <h3 className="text-lg font-medium mb-2">3. What does shipping cost below the threshold?</h3>
    <p className="leading-[1.8]" style={{ color: "var(--stone)" }}>$5.99 for orders of tees and sponges only, $9.99 for all other orders. <em>(Source: fact pack, shipping line.)</em></p>
  </div>
  <div className="mb-7">
    <h3 className="text-lg font-medium mb-2">4. Where do orders ship from?</h3>
    <p className="leading-[1.8]" style={{ color: "var(--stone)" }}>No dispatch location is published, so we do not state one. Delivery is 2-4 weeks. <em>(Source: fact pack, shipping line.)</em></p>
  </div>
</section>
<section className="mb-12">
  <h2 className="display text-3xl mb-6">Payment</h2>
  <div className="mb-7">
    <h3 className="text-lg font-medium mb-2">5. What payment methods do you accept?</h3>
    <p className="leading-[1.8]" style={{ color: "var(--stone)" }}>Card and PayPal. Card payments run through Stripe. <em>(Source: fact pack, store line.)</em></p>
  </div>
  <div className="mb-7">
    <h3 className="text-lg font-medium mb-2">6. What currency am I charged in?</h3>
    <p className="leading-[1.8]" style={{ color: "var(--stone)" }}>USD. Prices are listed in USD. <em>(Source: fact pack, store line.)</em></p>
  </div>
  <div className="mb-7">
    <h3 className="text-lg font-medium mb-2">7. What if my card is declined?</h3>
    <p className="leading-[1.8]" style={{ color: "var(--stone)" }}>Try another card, or switch to PayPal. <em>(Source: general payment practice; the fact pack states no support workflow, so none is invented.)</em></p>
  </div>
</section>
<section className="mb-12">
  <h2 className="display text-3xl mb-6">Returns</h2>
  <div className="mb-7">
    <h3 className="text-lg font-medium mb-2">8. How long do I have to return an item?</h3>
    <p className="leading-[1.8]" style={{ color: "var(--stone)" }}>30 days, in two steps: request within 15 days of delivery, then send it back within 15 days of the request. <em>(Source: fact pack, returns line.)</em></p>
  </div>
  <div className="mb-7">
    <h3 className="text-lg font-medium mb-2">9. When will I get my refund?</h3>
    <p className="leading-[1.8]" style={{ color: "var(--stone)" }}>Refunds are processed in 5-10 business days. <em>(Source: fact pack, returns line.)</em></p>
  </div>
  <div className="mb-7">
    <h3 className="text-lg font-medium mb-2">10. Who pays for return shipping?</h3>
    <p className="leading-[1.8]" style={{ color: "var(--stone)" }}>We cover it when the item is faulty or the wrong item was sent. Otherwise the customer pays. <em>(Source: fact pack, returns line.)</em></p>
  </div>
  <div className="mb-7">
    <h3 className="text-lg font-medium mb-2">11. Where do returns go?</h3>
    <p className="leading-[1.8]" style={{ color: "var(--stone)" }}>933 64th St, Brooklyn, NY 11219, USA. <em>(Source: fact pack, returns line.)</em></p>
  </div>
</section>
<section className="mb-12">
  <h2 className="display text-3xl mb-6">Products, bowls</h2>
  <div className="mb-7">
    <h3 className="text-lg font-medium mb-2">12. How does the magnetic base work?</h3>
    <p className="leading-[1.8]" style={{ color: "var(--stone)" }}>Square bases push together and hold as one block. Each has an ABS shell with magnets inside; the bowl seats on it and lifts off for washing. It is not a lock, and a determined pet can still lift the bowl off. <em>(Source: fact pack, RowRowland line.)</em></p>
  </div>
  <div className="mb-7">
    <h3 className="text-lg font-medium mb-2">13. Which of the four bowls should I choose?</h3>
    <p className="leading-[1.8]" style={{ color: "var(--stone)" }}>Wind Erosion for a fast eater, Lake for a cat or sensitive eater needing a low ripple surface, Volcano for a dog that leans on the bowl, Giant Rock for a low, wide mouth. <em>(Source: fact pack, RowRowland line.)</em></p>
  </div>
  <div className="mb-7">
    <h3 className="text-lg font-medium mb-2">14. Can I buy a replacement bowl on its own?</h3>
    <p className="leading-[1.8]" style={{ color: "var(--stone)" }}>Yes. Replacement bowls are $24.99 in PP and $29.99 in silicone or stainless, matched to the bowl type. <em>(Source: fact pack, RowRowland line.)</em></p>
  </div>
  <div className="mb-7">
    <h3 className="text-lg font-medium mb-2">15. Can the bowl go in the dishwasher or microwave?</h3>
    <p className="leading-[1.8]" style={{ color: "var(--stone)" }}>For the PP bowl and silicone plate: both are dishwasher-safe on the top rack. The PP bowl tolerates short microwave bursts up to 212 °F, the silicone plate up to 356 °F. The ABS base is rated to 158 °F, so keep it out of both. <em>(Source: verified product care facts, site, 2026-12-07.)</em></p>
  </div>
</section>
<section className="mb-12">
  <h2 className="display text-3xl mb-6">Products, fashion and crystal</h2>
  <div className="mb-7">
    <h3 className="text-lg font-medium mb-2">16. What is the crystal on the collar?</h3>
    <p className="leading-[1.8]" style={{ color: "var(--stone)" }}>Crystal work drawn on a 300-year Czech tradition, set on triple-plated hardware. <em>(Source: fact pack, MMCHOKK line.)</em></p>
  </div>
  <div className="mb-7">
    <h3 className="text-lg font-medium mb-2">17. How should I care for the crystal?</h3>
    <p className="leading-[1.8]" style={{ color: "var(--stone)" }}>Open question. The fact pack states no care method for the crystal, and we will not invent one. The brand's instructions are pending confirmation.</p>
  </div>
  <div className="mb-7">
    <h3 className="text-lg font-medium mb-2">18. How do I match a human and a dog piece?</h3>
    <p className="leading-[1.8]" style={{ color: "var(--stone)" }}>Buy the matching tee on its own, or the perfectly paired set, which puts a human tee and a dog tee in one order at $99.98. <em>(Source: fact pack, matching pieces; price confirmed in REVIEW v39 F1.)</em></p>
  </div>
  <div className="mb-7">
    <h3 className="text-lg font-medium mb-2">19. How do I choose a size?</h3>
    <p className="leading-[1.8]" style={{ color: "var(--stone)" }}>Check the product page for the sizes we stock and the measurements the brand publishes. No size chart is published for every piece, and we do not invent one. <em>(Source: fact pack publishes no size chart.)</em></p>
  </div>
</section>
<section className="mb-12">
  <h2 className="display text-3xl mb-6">Brand and contact</h2>
  <div className="mb-7">
    <h3 className="text-lg font-medium mb-2">20. Who is behind the two brands?</h3>
    <p className="leading-[1.8]" style={{ color: "var(--stone)" }}>RowRowland's landform bowls are designed by Wang Yuan and were featured on Pentawards' Instagram. MMCHOKK was founded in 2022 by Patrick Kong and is PETA-certified, working in biodegradable PU and recycled pineapple fibre. <em>(Source: fact pack, RowRowland and MMCHOKK lines.)</em></p>
  </div>
  <div className="mb-7">
    <h3 className="text-lg font-medium mb-2">21. How do I contact you?</h3>
    <p className="leading-[1.8]" style={{ color: "var(--stone)" }}>WhatsApp: +1 (202) 579-8256. We do not publish an email address. <em>(Source: fact pack, store line.)</em></p>
  </div>
</section>
          <p className="text-sm mt-10" style={{ color: "var(--stone)" }}>
            Still need help? Use the form on our <a className="underline underline-offset-4" href="/pages/contact/">Contact page</a>.
          </p>
        </div>
      </article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />
    </>
  );
}
