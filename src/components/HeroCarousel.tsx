"use client";

import { useCallback, useState } from "react";
import { asset } from "@/lib/assets";

/**
 * Home hero carousel — two images (cat + dog) supplied by Jimmy. Manual only:
 * no autoplay, per DESIGN.md ("no autoplay carousel"). Nothing here touches
 * copy, price, data, Clerk or GA4. Alt text is descriptive only; no provenance
 * claim is made in the alt copy (see IMAGE-PROVENANCE.csv).
 */
const SLIDES = [
  {
    src: "/hero/hero-cat-bowls.webp",
    alt: "A cat with the landform slow-feeder bowl",
  },
  {
    src: "/hero/hero-dog-bowls.jpg.webp",
    alt: "A dog with the landform slow-feeder bowl",
  },
];

const arrowStyle: React.CSSProperties = {
  width: 34,
  height: 34,
  display: "grid",
  placeItems: "center",
  borderRadius: "50%",
  border: "1px solid var(--accent-sage)",
  background: "rgba(255,255,255,0.86)",
  color: "#1b1b1b",
  fontSize: 16,
  lineHeight: 1,
  cursor: "pointer",
};

export default function HeroCarousel() {
  const [active, setActive] = useState(0);
  const total = SLIDES.length;
  const go = useCallback(
    (dir: number) => setActive((i) => (i + dir + total) % total),
    [total],
  );

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured photos"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
        if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
      }}
      style={{ position: "relative", width: "100%", height: "100%", outline: "none" }}
    >
      {SLIDES.map((slide, i) => (
        <img
          key={slide.src}
          src={asset(slide.src)}
          alt={slide.alt}
          aria-hidden={i !== active}
          loading={i === 0 ? "eager" : "lazy"}
          fetchPriority={i === 0 ? "high" : undefined}
          className="w-full h-full object-cover"
          style={{
            position: "absolute",
            inset: 0,
            opacity: i === active ? 1 : 0,
            background: "var(--surface-alt)",
            transition: "opacity 450ms ease",
          }}
        />
      ))}

      {/* count */}
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 12,
          right: 12,
          padding: "4px 9px",
          borderRadius: 999,
          background: "rgba(255,255,255,0.86)",
          color: "#1b1b1b",
          fontSize: 11,
          letterSpacing: "0.08em",
        }}
      >
        {String(active + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
      </span>

      {/* controls */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 14,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 14,
        }}
      >
        <button type="button" onClick={() => go(-1)} aria-label="Previous photo" style={arrowStyle}>←</button>
        <div role="group" aria-label="Choose photo" style={{ display: "flex", gap: 8 }}>
          {SLIDES.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to photo ${i + 1}`}
              aria-current={i === active}
              onClick={() => setActive(i)}
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                border: "1px solid var(--accent-sage)",
                background: i === active ? "var(--accent-sage)" : "rgba(255,255,255,0.86)",
                cursor: "pointer",
                padding: 0,
              }}
            />
          ))}
        </div>
        <button type="button" onClick={() => go(1)} aria-label="Next photo" style={arrowStyle}>→</button>
      </div>
    </div>
  );
}
