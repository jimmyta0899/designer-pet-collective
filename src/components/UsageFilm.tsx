"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/assets";

/**
 * 91-second usage film. Landscape on desktop, portrait on mobile.
 * Autoplays muted while on screen; one tap toggles sound, matching BrandFilm.
 */
export default function UsageFilm({ label = "How to use · 91 sec" }: { label?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const mq = window.matchMedia("(max-width: 768px)");
    const apply = () => {
      const src = asset(
        mq.matches
          ? "/videos/rowrowland-live-portrait-91s.mp4"
          : "/videos/rowrowland-live-landscape-91s.mp4",
      );
      if (v.getAttribute("src") !== src) {
        v.src = src;
        v.load();
        v.play().catch(() => {});
      }
    };
    apply();
    mq.addEventListener?.("change", apply);
    return () => mq.removeEventListener?.("change", apply);
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) v.play().catch(() => {});
          else v.pause();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggleSound = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (!v.muted && v.paused) v.play().catch(() => {});
  };

  return (
    <div className="my-16">
      <div className="flex items-center justify-between mb-4">
        <div className="micro-label">{label}</div>
        <button
          type="button"
          onClick={toggleSound}
          aria-pressed={!muted}
          className="text-[10px] tracking-[0.18em] uppercase underline"
          style={{ color: "var(--stone)" }}
        >
          {muted ? "Sound off" : "Sound on"}
        </button>
      </div>
      <div
        className="aspect-[9/16] md:aspect-video overflow-hidden"
        style={{ background: "var(--sand)" }}
      >
        <video
          ref={ref}
          poster={asset("/videos/rowrowland-live-91s-poster.jpg")}
          muted
          autoPlay
          loop
          playsInline
          preload="metadata"
          className="w-full h-full object-contain"
        />
      </div>
    </div>
  );
}
