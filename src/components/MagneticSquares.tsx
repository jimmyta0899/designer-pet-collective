/**
 * Magnetic Squares — RowRowland's original design philosophy, not a feature.
 * Full concept block for the homepage and brand page; compact form for product pages.
 * The short unboxing clip was removed (INBOX v100 task 1); this block is text-only now.
 */
export default function MagneticSquares({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <section className="py-12 border-t hairline">
        <div className="grid md:grid-cols-[0.8fr_1.2fr] gap-8 items-start">
          <div>
            <div className="micro-label mb-3">The design philosophy</div>
            <h2 className="display text-3xl md:text-4xl">Magnetic Squares</h2>
          </div>
          <div>
            <div className="micro-label mb-2">How it works</div>
            <p className="text-sm leading-relaxed" style={{ color: "var(--stone)" }}>
              Square base + ABS + magnet holds the bowl steady on a hard, flat floor during normal
              eating. It is not a lock: a determined pet can still lift the bowl off, and the hold
              weakens on high-pile carpet. Bases join as needed, as many as wanted. An original
              design philosophy running through the whole line, not a feature added on.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="content-wrap section-sm border-t hairline" id="magnetic-squares">
      <div className="max-w-2xl">
        <div className="micro-label mb-5">An original design philosophy</div>
        <h2 className="display text-5xl md:text-6xl mb-6">Magnetic Squares</h2>
        <p className="display text-xl md:text-2xl leading-snug mb-5">
          Square magnetic bases connect infinitely. Build any configuration you want.
        </p>
        <p className="text-sm leading-relaxed" style={{ color: "var(--stone)" }}>
          Square base + ABS + magnet holds the bowl steady on hardwood, tile and low-pile carpet
          during normal eating. It is not a lock: a determined pet can still lift the bowl off, no
          magnet stops a pet dragging the whole mat, and the hold weakens on high-pile carpet. The
          design language behind every RowRowland piece — from the bowls to the bases to the sets.
          Not a feature we added later.
        </p>
      </div>
    </section>
  );
}
