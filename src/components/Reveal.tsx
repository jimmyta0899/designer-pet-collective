import type { ReactNode } from "react";

/** Subtle one-time fade-in via CSS animation. Content is ALWAYS visible —
 * no JS-gated opacity that can leave sections blank in static capture or
 * for users who don't scroll. Honors prefers-reduced-motion. */
export default function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`fade-up ${className}`}>{children}</div>;
}
