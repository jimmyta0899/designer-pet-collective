"use client";

import { useState } from "react";
import { asset } from "@/lib/assets";
import { USE_INTRO, USE_STEPS, USE_STEP_IMAGES, USE_STEP_VIDEOS } from "@/lib/brand-content";

function ModuleDiagram({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 140"
      fill="none"
      className={className}
      role="img"
      aria-label="One magnetic base with four Landform bowls"
    >
      <g stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
        <path d="M26 108c0-22 7-34 19-34s19 12 19 34" />
        <path d="M72 108c0-22 7-34 19-34s19 12 19 34" />
        <path d="M118 108c0-22 7-34 19-34s19 12 19 34" />
        <path d="M164 108c0-22 7-34 19-34s19 12 19 34" />
        <rect x="18" y="108" width="184" height="10" rx="2" />
        <path d="M45 122v6M91 122v6M137 122v6M183 122v6" opacity="0.4" />
      </g>
    </svg>
  );
}

export default function UseSteps() {
  const [active, setActive] = useState(0);
  const total = USE_STEPS.length;
  if (total === 0) return null;

  const step = USE_STEPS[active];
  const still = USE_STEP_IMAGES[active] ?? "";
  const clip = USE_STEP_VIDEOS[active] ?? "";
  const count = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="steps-root">
      <div className="steps-intro">
        <div className="steps-intro-copy">
          <div className="micro-label" style={{ color: "var(--brass)" }}>{USE_INTRO.eyebrow}</div>
          <h2 className="display text-4xl sm:text-5xl mt-4">{USE_INTRO.title}</h2>
          <p className="steps-intro-body">{USE_INTRO.body}</p>
        </div>
        <ModuleDiagram className="steps-diagram" />
      </div>

      <div className="steps-progress">
        <span className="micro-label">Now reading · step {count(active + 1)} of {count(total)}</span>
        <span className="steps-track">
          <span className="steps-fill" style={{ width: `${((active + 1) / total) * 100}%` }} />
        </span>
      </div>

      <div className="steps-grid">
        <div
          className="steps-list"
          role="tablist"
          aria-label="How to use the landform set"
          onKeyDown={(e) => {
            const dir =
              e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 :
              e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
            if (!dir) return;
            e.preventDefault();
            const next = (active + dir + total) % total;
            setActive(next);
            document.getElementById(`steps-tab-${next}`)?.focus();
          }}
        >
          {USE_STEPS.map((s, i) => (
            <button
              key={s.n}
              id={`steps-tab-${i}`}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-controls="steps-panel"
              className={`steps-item ${i === active ? "is-active" : ""}`}
              onClick={() => setActive(i)}
            >
              <span className="steps-num">{count(s.n)}</span>
              <span className="steps-name">{s.title}</span>
            </button>
          ))}
        </div>

        <div
          key={active}
          id="steps-panel"
          role="tabpanel"
          aria-labelledby={`steps-tab-${active}`}
          className="steps-panel"
        >
          <div className="steps-visual">
            {clip ? (
              <video
                key={clip}
                className="steps-video"
                poster={still ? asset(still) : undefined}
                muted
                autoPlay
                loop
                playsInline
                preload="metadata"
                aria-label={step.title}
              >
                <source src={asset(`/motion/${clip}.webm`)} type="video/webm" />
                <source src={asset(`/motion/${clip}.mp4`)} type="video/mp4" />
              </video>
            ) : still ? (
              <img src={asset(still)} alt={step.title} className="steps-image" loading="lazy" />
            ) : (
              <ModuleDiagram className="steps-fallback" />
            )}
          </div>
          <div className="steps-detail">
            <div className="micro-label" style={{ color: "var(--brass)" }}>Step {count(active + 1)}</div>
            <h3 className="display text-3xl sm:text-4xl mt-3">{step.title}</h3>
            <p className="steps-body">{step.body}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
