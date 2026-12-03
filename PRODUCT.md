# PRODUCT.md — THE COMPLEXION

## What this is
A US-facing direct-to-consumer storefront for two Chinese designer pet brands —
RowRowland (landform feeding bowls) and MMCHOKK (pet fashion & accessories).
A curated boutique, not a marketplace. One store, two brands, one lifestyle:
feed + fashion for the design-loving pet parent.

## Who it's for
US pet owners, 28–45, design-literate, willing to pay $44.99–$89.99 for a bowl
or collar that looks like an object, not a pet product. They care about how it
looks in their home and what it says about them. They shop with their eyes.

## What it must do
1. Make two unknown Chinese brands feel legitimate, designed, and premium.
2. Sell 13 SKUs at designer prices without a single red sale badge.
3. Explain why two brands share one store — in one screen (RowRowland feeds,
   MMCHOKK dresses).
4. Be honest about cross-border reality: ships from the brands, 2–4 weeks, stated
   plainly. Honesty reduces disputes.
5. Convert on mobile first. Most US shoppers are on a phone.

## Constraints
- Price band $14.99–$89.99. No discount theater, no countdowns, no popups.
- No pet food. Freeze-dried treats excluded pending import review.
- Payment: Stripe + PayPal Checkout. Merchant accounts opened by owner.
- Fulfillment: manual — order → notify brand partner → ship from brand partner →
  tracking backfill. 2–4 weeks.
- SEO URLs fixed before launch, never changed after (301 only if unavoidable).
- Every product image must have traceable provenance. No invented photographer
  credits. Neutral wording when source cannot be verified.
- Copy claims must not exceed what the product actually is. Crystal pieces:
  no safety guarantees beyond the product itself.

## Definition of done (launch)
- 13 product pages + 5 collections + 2 brand pages + policy/utility pages.
- Cart + checkout flow working in test mode.
- GA4 + Meta Pixel/CAPI + GSC wired; sitemap submitted.
- Lighthouse ≥94, mobile LCP ≤2.5s, zero anti-pattern detector findings.
- Every image alt present, every product 4:5, design tokens consistent.
