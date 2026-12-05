import { asset } from "@/lib/assets";

/**
 * Magnetic Squares — RowRowland's original design philosophy, not a feature.
 * Full concept block for the homepage and brand page; compact form for product pages.
 */
export default function MagneticSquares({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <section className="py-12 border-t hairline">
        <div className="grid md:grid-cols-[0.8fr_1.2fr] gap-8 items-center">
          <div>
            <div className="micro-label mb-3">The design philosophy</div>
            <h2 className="display text-3xl md:text-4xl">Magnetic Squares</h2>
          </div>
          <div>
            <p className="text-sm leading-relaxed" style={{ color: "var(--stone)" }}>
              RowRowland&apos;s square magnetic bases connect infinitely — build any configuration you want.
              Square base + ABS + magnet for a stable, tip-proof piece that won&apos;t slide. An original
              design philosophy running through the whole line, not a feature added on.
            </p>
            <div className="mt-5 aspect-[16/7] max-h-40 overflow-hidden" style={{ background: "var(--sand)" }}>
              <video autoPlay muted loop playsInline preload="metadata" className="w-full h-full object-cover">
                <source src={asset("/motion/brand-cubes.webm")} type="video/webm" />
                <source src={asset("/motion/brand-cubes.mp4")} type="video/mp4" />
              </video>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="content-wrap section-sm border-t hairline" id="magnetic-squares">
      <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
        <div>
          <div className="micro-label mb-5">An original design philosophy</div>
          <h2 className="display text-5xl md:text-6xl mb-6">Magnetic Squares</h2>
          <p className="display text-xl md:text-2xl leading-snug max-w-lg mb-5">
            Square magnetic bases connect infinitely. Build any configuration you want.
          </p>
          <p className="text-sm leading-relaxed max-w-md" style={{ color: "var(--stone)" }}>
            Square base + ABS + magnet = stable, tip-proof, won&apos;t slide. The design language behind
            every RowRowland piece — from the bowls to the bases to the sets. Not a feature we added later.
          </p>
        </div>
        <div className="aspect-video overflow-hidden" style={{ background: "var(--sand)" }}>
          <video autoPlay muted loop playsInline preload="metadata" className="w-full h-full object-cover">
            <source src={asset("/motion/brand-cubes.webm")} type="video/webm" />
            <source src={asset("/motion/brand-cubes.mp4")} type="video/mp4" />
          </video>
        </div>
      </div>
    </section>
  );
}
