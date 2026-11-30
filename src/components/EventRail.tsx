"use client";

import { useCallback, useRef } from "react";
import { asset } from "@/lib/assets";

type Props = {
  images: string[];
  captions?: string[];
  eyebrow?: string;
  title?: string;
};

const DEFAULT_CAPTIONS = [
  "Energy Island, 2026",
  "In good company",
  "On the road",
  "A shared table",
  "Objects in the open",
  "The room did the talking",
];

export default function EventRail({
  images,
  captions = DEFAULT_CAPTIONS,
  eyebrow = "In the field",
  title = "Out in the world",
}: Props) {
  const railRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ down: false, startX: 0, startLeft: 0 });

  const scroll = useCallback((dir: number) => {
    const el = railRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(280, el.clientWidth * 0.7), behavior: "smooth" });
  }, []);

  if (images.length === 0) return null;

  const caption = (i: number) => captions[i % captions.length] ?? "";

  return (
    <div className="rail-root">
      <div className="rail-head">
        <div>
          <div className="micro-label" style={{ color: "var(--brass)" }}>{eyebrow}</div>
          <h2 className="display text-4xl sm:text-5xl mt-4">{title}</h2>
        </div>
        <div className="rail-arrows">
          <button type="button" className="rail-arrow" onClick={() => scroll(-1)} aria-label="Scroll left">←</button>
          <button type="button" className="rail-arrow" onClick={() => scroll(1)} aria-label="Scroll right">→</button>
        </div>
      </div>

      <div
        ref={railRef}
        className="rail-track"
        onPointerDown={(e) => {
          if (e.pointerType !== "mouse") return;
          const el = railRef.current;
          if (!el) return;
          drag.current = { down: true, startX: e.clientX, startLeft: el.scrollLeft };
          el.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (!drag.current.down) return;
          const el = railRef.current;
          if (!el) return;
          el.scrollLeft = drag.current.startLeft - (e.clientX - drag.current.startX);
        }}
        onPointerUp={(e) => {
          const el = railRef.current;
          if (el?.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
          drag.current.down = false;
        }}
        onPointerCancel={() => { drag.current.down = false; }}
      >
        {images.map((src, i) => (
          <figure key={`${src}-${i}`} className="rail-card">
            <div className="rail-image-wrap">
              <img src={asset(src)} alt={caption(i)} className="rail-image" loading="lazy" draggable={false} />
            </div>
            <figcaption className="rail-caption">
              <span className="micro-label">{String(i + 1).padStart(2, "0")}</span>
              <span>{caption(i)}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
