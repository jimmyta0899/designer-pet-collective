"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/assets";

function fmt(s: number) {
  if (!isFinite(s) || s < 0) s = 0;
  const m = Math.floor(s / 60);
  const r = Math.floor(s % 60);
  return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
}

/**
 * 91-second usage film. Landscape on desktop, portrait on mobile.
 * Autoplays muted while on screen; one tap toggles sound, matching BrandFilm.
 */
export default function UsageFilm({ label = "How to use · 1:24" }: { label?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  // Explicit readout: the native timeline can sit at 0:00 in some browsers,
  // so the clock is driven by timeupdate / durationchange here.
  const [cur, setCur] = useState(0);
  const [dur, setDur] = useState(0);
  // Landscape poster on desktop, portrait on mobile — each fills its frame,
  // so the top of the player never sits empty.
  const [poster, setPoster] = useState("/videos/rowrowland-live-91s-poster.jpg");

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const mq = window.matchMedia("(max-width: 768px)");
    const apply = () => {
      setPoster(
        mq.matches
          ? "/videos/rowrowland-live-91s-poster-portrait.jpg"
          : "/videos/rowrowland-live-91s-poster.jpg",
      );
    };
    apply();
    mq.addEventListener?.("change", apply);
    // P179: 91s film (9.9-15.6MB) loads only when scrolled into view.
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting) && !v.getAttribute("src")) {
          v.src = asset(
            mq.matches
              ? "/videos/rowrowland-live-portrait-91s.mp4"
              : "/videos/rowrowland-live-landscape-91s.mp4",
          );
          v.load();
          io.disconnect();
        }
      },
      { rootMargin: "200px" },
    );
    io.observe(v);
    return () => {
      mq.removeEventListener?.("change", apply);
      io.disconnect();
    };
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
        <div className="flex items-center gap-5">
          <span className="text-[10px] tracking-[0.18em] tabular-nums" style={{ color: "var(--stone)" }}>
            {fmt(cur)} / {fmt(dur)}
          </span>
          <button
            type="button"
            onClick={toggleSound}
            aria-pressed={!muted}
            className="text-[10px] tracking-[0.18em] uppercase underline min-h-6 px-2 py-1"
            style={{ color: "var(--stone)" }}
          >
            {muted ? "Sound off" : "Sound on"}
          </button>
        </div>
      </div>
      <div
        className="aspect-[3/4] md:aspect-video overflow-hidden"
        style={{ background: "var(--sand)" }}
      >
        <video
          ref={ref}
          poster={asset(poster)}
          muted
          controls
          playsInline
          preload="none"
          className="w-full h-full object-contain"
          onTimeUpdate={(e) => setCur(e.currentTarget.currentTime)}
          onLoadedMetadata={(e) => {
            setDur(e.currentTarget.duration || 0);
            setCur(e.currentTarget.currentTime || 0);
          }}
          onDurationChange={(e) => setDur(e.currentTarget.duration || 0)}
        />
      </div>
    </div>
  );
}
