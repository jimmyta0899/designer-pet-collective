"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { asset } from "@/lib/assets";

type Props = {
  poster: string;
  src: string;
  srcSmall: string;
  className?: string;
  label?: string;
};

function fmt(s: number) {
  if (!isFinite(s) || s < 0) s = 0;
  const m = Math.floor(s / 60);
  const r = Math.floor(s % 60);
  return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
}

/**
 * Editorial film block: full 3:4 frame (never cropped), scroll parallax,
 * in-view autoplay, click-to-seek progress rail, mute toggle.
 * Poster is real markup, so the section reads fine without JS.
 */
export default function BrandFilm({ poster, src, srcSmall, className = "", label = "The film" }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [cur, setCur] = useState(0);
  const [ready, setReady] = useState(false);
  const [started, setStarted] = useState(false);
  const [reduced, setReduced] = useState(false);

  // P179: video stays off the critical path — src is only attached when the
  // film first scrolls into view (poster carries the section until then).
  const loadSrc = useCallback(() => {
    const v = videoRef.current;
    if (!v || v.getAttribute("src")) return;
    const small = window.matchMedia("(max-width: 768px)").matches;
    v.src = asset(small ? srcSmall : src);
    v.load();
  }, [src, srcSmall]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
  }, []);

  // autoplay only while on screen
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            loadSrc();
            v.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
          } else {
            v.pause();
            setPlaying(false);
          }
        }
      },
      { threshold: 0.25 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [loadSrc]);

  // scroll parallax on the frame (rAF-throttled, transform only)
  useEffect(() => {
    if (reduced) return;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const el = frameRef.current;
        const v = videoRef.current;
        if (!el || !v) return;
        const r = el.getBoundingClientRect();
        const vh = window.innerHeight || 1;
        const t = Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / vh));
        // A very light breathing scale only, no displacement, so the frame never breaks.
        const s = 1.055 - Math.abs(t) * 0.045;
        v.style.transform = `scale(${s.toFixed(4)})`;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduced]);

  const onTime = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    setCur(v.currentTime || 0);
    // Duration can arrive after the first frames; without this the clock read
    // 0:00 while the rail moved.
    if (v.duration && isFinite(v.duration)) {
      setProgress(v.currentTime / v.duration);
      setDuration((d) => (d ? d : v.duration));
    }
  }, []);

  const toggle = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().then(() => setPlaying(true)).catch(() => {});
    } else {
      v.pause();
      setPlaying(false);
    }
  }, []);

  const seek = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const v = videoRef.current;
    const rail = railRef.current;
    if (!v || !rail || !v.duration) return;
    const r = rail.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    v.currentTime = p * v.duration;
    setProgress(p);
  }, []);

  return (
    <div className={`relative ${className}`}>
      <div className="mb-4 flex items-center justify-between">
        <span className="micro-label" style={{ color: "var(--brass)" }}>{label}</span>
        <span className="text-[10px] tracking-[0.28em] tabular-nums" style={{ color: "rgba(247,243,236,0.5)" }}>
          ROW ROW LAND · 2026
        </span>
      </div>

      <div ref={frameRef} className="film-frame group relative will-change-transform">
        {/* offset hairline frame */}
        <span className="film-outline" aria-hidden />
        <div className="relative overflow-hidden" style={{ background: "#141310" }}>
          <div className="relative aspect-[3/4] max-h-[62vh] lg:max-h-[70vh] w-full">
            {/* Poster underlay: keeps a real frame on screen while the video
                loads or before autoplay starts, so the player is never black. */}
            <img
              src={asset(poster)}
              alt="RowRowland brand film poster frame"
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${started ? "opacity-0" : "opacity-100"}`}
            />
            <video
              ref={videoRef}
              poster={asset(poster)}
              muted={muted}
              playsInline
              preload="none"
              onTimeUpdate={onTime}
              onPlaying={() => setStarted(true)}
              onLoadedMetadata={(e) => {
                setDuration(e.currentTarget.duration || 0);
                setCur(e.currentTarget.currentTime || 0);
                setReady(true);
              }}
              onDurationChange={(e) => setDuration(e.currentTarget.duration || 0)}
              onClick={toggle}
              className={`relative h-full w-full cursor-pointer object-cover will-change-transform transition-opacity duration-300 ${started ? "opacity-100" : "opacity-0"}`}
            />
            {!playing && ready && (
              <button
                type="button"
                onClick={toggle}
                aria-label="Play film"
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
              >
                <span className="film-play">▶</span>
              </button>
            )}
          </div>

          {/* controls */}
          <div className="absolute inset-x-0 bottom-0 px-4 pb-3 pt-10"
               style={{ background: "linear-gradient(to top, rgba(20,19,16,0.72), rgba(20,19,16,0))" }}>
            <div className="mb-2 flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  const v = videoRef.current;
                  if (!v) return;
                  v.muted = !v.muted;
                  setMuted(v.muted);
                  if (!v.muted && v.paused) v.play().then(() => setPlaying(true)).catch(() => {});
                }}
                className="film-btn"
                aria-pressed={!muted}
              >
                {muted ? "Sound off" : "Sound on"}
              </button>
              <span className="text-[10px] tracking-[0.22em] tabular-nums" style={{ color: "rgba(247,243,236,0.72)" }}>
                {fmt(cur)} / {fmt(duration)}
              </span>
            </div>
            <div ref={railRef} onClick={seek} className="film-rail" role="progressbar"
                 aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)}>
              <span style={{ width: `${Math.max(0.5, progress * 100)}%` }} />
            </div>
          </div>
        </div>
      </div>

      <p className="mt-4 text-xs" style={{ color: "rgba(247,243,236,0.42)" }}>
        Magnetic modules, one base. Shot on the landform series.
      </p>
    </div>
  );
}
