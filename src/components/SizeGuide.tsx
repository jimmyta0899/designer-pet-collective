"use client";

import { useState } from "react";
import { asset } from "@/lib/assets";

export function SizeGuideButton() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(true)} className="text-[13px] underline underline-offset-4" type="button">
        Measure Guide
      </button>
      {open && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4" role="dialog" aria-label="Size guide">
          <button className="absolute inset-0 bg-ink/40" onClick={() => setOpen(false)} aria-label="Close" />
          <div className="relative w-full max-w-2xl max-h-[88vh] overflow-auto p-8" style={{ background: "var(--paper)" }}>
            <div className="flex justify-between items-start mb-6">
              <div>
                <div className="micro-label mb-2">Fit guide</div>
                <h2 className="display text-4xl">Measure Guide</h2>
              </div>
              <button onClick={() => setOpen(false)} className="text-xs tracking-widest">CLOSE</button>
            </div>
            <p className="text-sm mb-6" style={{ color: "var(--stone)" }}>
              Measure chest girth, neck girth and back length, then compare with the piece measurements
              on the product page.<strong> Between sizes? Size up.</strong>
            </p>
            <div className="flex justify-center mb-8" style={{ background: "var(--sand)" }}>
              <img src={asset("/size-guide.svg")} alt="Diagram showing where to measure a dog: chest, neck and back length"
                className="h-56 object-contain" />
            </div>

          </div>
        </div>
      )}
    </>
  );
}

