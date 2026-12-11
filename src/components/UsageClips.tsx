"use client";

import { asset } from "@/lib/assets";

/**
 * INBOX v107 task 2: the 91s how-to film already shows unboxing, base setup,
 * adding water, slow-feeding and the overall scene. These three clips answer
 * the questions the film does NOT: how the magnet snaps on, how to clean it,
 * and whether bowls can be swapped. No step-01-unbox, no repeat-of-film clips.
 * WebM primary, MP4 fallback, muted autoplay loop, playsinline, written steps
 * beside each video reuse existing brand copy (no new claims).
 */
const CLIPS = [
  {
    name: "step-03-snap-bowl",
    label: "Snap on a bowl",
    body: "Bring a ceramic module close to the base — the magnet finds its place, no tools, no fuss.",
  },
  {
    name: "step-06-clean",
    label: "Wipe it clean",
    body: "Lift the bowl off the base and wipe it with the sponge. The base wipes down just as easily.",
  },
  {
    name: "step-07-swap",
    label: "Swap the module",
    body: "Trade one landscape for another on the same base — any order you like.",
  },
];

export default function UsageClips() {
  return (
    <div className="my-16">
      <div className="micro-label mb-6">Good to know · three quick answers</div>
      <div className="grid gap-10 md:grid-cols-3">
        {CLIPS.map((c) => (
          <div key={c.name}>
            <div className="steps-visual" style={{ aspectRatio: "4/5" }}>
              <video
                className="steps-video"
                muted
                autoPlay
                loop
                playsInline
                preload="metadata"
                aria-label={c.label}
              >
                <source src={asset(`/motion/${c.name}.webm`)} type="video/webm" />
                <source src={asset(`/motion/${c.name}.mp4`)} type="video/mp4" />
              </video>
            </div>
            <h3 className="display text-2xl mt-4">{c.label}</h3>
            <p className="mt-2 text-sm" style={{ color: "var(--stone)" }}>{c.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
