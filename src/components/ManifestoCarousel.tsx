"use client";

import { useCallback, useEffect, useState } from "react";
import { asset } from "@/lib/assets";

type Props = {
  images: string[];
  captions?: string[];
  eyebrow?: string;
  motion?: string[];
};

type Slide =
  | { kind: "image"; src: string; caption: string }
  | { kind: "video"; name: string; caption: string };

const DEFAULT_CAPTIONS = [
  "Made to be seen.",
  "Land, reimagined.",
  "One base, endless forms.",
];

const DEFAULT_MOTION: string[] = [];
const MOTION_CAPTIONS = ["Play with your food.", "R, out in the open."];

function buildSlides(images: string[], captions: string[], motion: string[]): Slide[] {
  const slides: Slide[] = [];
  images.forEach((src, i) => {
    slides.push({ kind: "image", src, caption: captions[i % captions.length] ?? "" });
    const m = [2, 4].indexOf(i + 1);
    if (m !== -1 && motion[m]) {
      slides.push({
        kind: "video",
        name: motion[m],
        caption: MOTION_CAPTIONS[m % MOTION_CAPTIONS.length],
      });
    }
  });
  return slides;
}

export default function ManifestoCarousel({
  images,
  captions = DEFAULT_CAPTIONS,
  eyebrow = "Manifesto",
  motion = DEFAULT_MOTION,
}: Props) {
  const slides = buildSlides(images, captions, motion);
  const total = slides.length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback(
    (dir: number) => setActive((i) => (i + dir + total) % total),
    [total],
  );

  useEffect(() => {
    if (total < 2 || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive((i) => (i + 1) % total), 5000);
    return () => window.clearInterval(id);
  }, [paused, total]);

  if (total === 0) return null;

  return (
    <div
      className="mf-root"
      role="region"
      aria-roledescription="carousel"
      aria-label="Brand manifesto"
      tabIndex={0}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
        if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
      }}
    >
      <div className="mf-head">
        <span className="micro-label">{eyebrow}</span>
        <span className="mf-count">
          {String(active + 1).padStart(2, "0")}
          <span className="mf-count-sep"> / </span>
          {String(total).padStart(2, "0")}
        </span>
      </div>

      <div className="mf-stage">
        {slides.map((slide, i) => (
          <div
            key={`${slide.kind}-${i}`}
            className={`mf-slide ${i === active ? "is-active" : ""}`}
            aria-hidden={i !== active}
          >
            {slide.kind === "image" ? (
              <img
                src={asset(slide.src)}
                alt={slide.caption}
                className="mf-img"
                loading={i === 0 ? "eager" : "lazy"}
              />
            ) : (
              <video
                className="mf-img"
                aria-label={slide.caption}
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
              >
                <source src={asset(`/motion/${slide.name}.webm`)} type="video/webm" />
                <source src={asset(`/motion/${slide.name}.mp4`)} type="video/mp4" />
              </video>
            )}
          </div>
        ))}
      </div>

      {/* Caption sits below the image, never over it — the poster's own
          wordmark and the dog's legs stay whole. */}
      <div className="mf-caption">
        <span className="display">{slides[active]?.caption ?? ""}</span>
      </div>

      <div className="mf-controls">
        <div className="mf-arrows">
          <button type="button" className="mf-arrow" onClick={() => go(-1)} aria-label="Previous image">←</button>
          <button type="button" className="mf-arrow" onClick={() => go(1)} aria-label="Next image">→</button>
        </div>
        <div className="mf-dots" role="group" aria-label="Choose image">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              className={`mf-dot ${i === active ? "is-active" : ""}`}
              aria-label={`Go to image ${i + 1}`}
              aria-current={i === active}
              onClick={() => setActive(i)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
