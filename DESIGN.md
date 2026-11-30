# DESIGN.md — Quiet Luxury / Editorial

## Direction
Restrained luxury, editorial. Products carry the color; the interface stays
quiet. The quieter the shell, the more expensive the product looks. No gradient
backgrounds, no pure-white fields, no saturated section fills, no stacked
shadows. One button style site-wide: ink fill + bone text.

## Color tokens (exact HEX — no page-level deviations)

Base (~90% of surface):
- Bone      `#F7F3EC`  page background
- Paper     `#FFFEFA`  card background
- Ink       `#1C1A17`  primary text
- Stone     `#6E675C`  secondary text
- Line      `#E3DACB`  hairline dividers
- Sand      `#F1EBDF`  alternating section fill

Dark blocks (ONLY two places: homepage Lookbook + crystal product feature):
- Espresso  `#1E1B18`
- Cream     `#F3EEE6`
- Brass     `#B9975B`  accent

Product accent colors (only inside the matching product block; never buttons,
never nav):
- Moss `#7C9A3F` (Volcano) · Lemon `#E4C93C` (Wind Erosion) ·
  Lake `#9B8EC4` (Lake) · Slate `#8FA3B8` (Giant Rock) ·
  Sea `#2E6BE6` (Cinque Terre) · Mint `#7ED3B2` (Cinque Terre)

Rules: interface ≤3 colors (one base, one text, one accent). Product color
never enters the interface frame. Price in Ink, never red. Discount = struck
original price + one small line, no red badge, no countdown.

## Typography
- Display H1/H2: serif — `Cormorant Garamond`, fallback Georgia. Regular weight,
  never bold-blasted. Used for hero, section titles, product names.
- Body/UI: system sans stack (NOT Inter — overused AI tell). 15–16px,
  line-height 1.7. Secondary info in Stone.
- Price: sans, medium weight, same line as product name, never enlarged/red.
- Micro-labels: uppercase, letter-spacing widened (e.g. LANDFORM SERIES, NEW).

## Spacing & shape
- 8pt grid: all spacing multiples of 8. Desktop section gaps ≥96px.
- Content max width 1280px centered; product grid may widen to 1440px.
- Radius: images/cards ≤4px, buttons 0–2px. No large radius.
- Shadows: none by default. Only sticky buy bar and cart drawer get one faint
  shadow. Divide with background shifts and hairlines, not shadows.
- Product images 4:5 portrait; scene images 16:10 or full-bleed. Never mix
  ratios within one grid.

## Photography
- Product shots: brand official images, light gray/bone ground, centered,
  crop to 4:5. Provenance logged; credits neutral when unverifiable.
- Scene shots: real-home editorial, warm natural light. No white cutout + big
  promo sticker collages.
- MMCHOKK model shots first; human+pet matching outfits lead the product page.
- Every image: descriptive alt text + English keyword filename, no IMG_###.

## Motion
- Add to bag: bag icon nudge + cart drawer slides in (<300ms).
- Hover: product card swaps to second image; text links underline.
- Scroll: narrative images fade in (opacity + slight rise), respect
  prefers-reduced-motion.
- Magnetic builder: subtle snap on attach — the one playful motion, because
  it demonstrates the product's actual selling point.
- No bounce/elastic easing, no autoplay carousel, no sound-on video.

## Forbidden (launch period)
3D stores, AI-personalized home, coupon/exit popups, countdowns, "only X left",
red promo bars, homepage autoplay video with sound, seasonal reskins, Inter
as the display face, gradients, nested cards, gray text on colored fields.
