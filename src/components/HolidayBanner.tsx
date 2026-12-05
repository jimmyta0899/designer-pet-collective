"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HOLIDAY } from "@/lib/holiday";

const DISMISS_KEY = "tc-christmas-banner-dismissed";

/** Homepage slim bar. Dismissible; dismissal lasts the browser session only.
 *  Taken down after 11 Dec 2026 — from 12 Dec the bar never renders. */
export default function HolidayBanner() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const now = Date.now();
    const start = new Date(2026, 11, 5).getTime(); // 5 Dec 2026
    const end = new Date(2026, 11, 12).getTime(); // 12 Dec 2026
    if (now < start || now >= end) return;
    try {
      if (sessionStorage.getItem(DISMISS_KEY) === "1") return;
    } catch {
      /* private mode — show the bar, nothing to remember */
    }
    // Defer one tick: avoids a synchronous cascade during hydration.
    const id = window.setTimeout(() => setVisible(true), 0);
    return () => window.clearTimeout(id);
  }, []);

  if (!visible || pathname !== "/") return null;

  return (
    <div id="christmas-announcement" className="relative" style={{ background: "var(--espresso)", color: "var(--cream)" }}>
      <div className="content-wrap flex flex-wrap items-center justify-center gap-x-3 gap-y-0.5 py-1.5 pr-9 text-center">
        <p className="text-[10px] sm:text-[11px] leading-tight tracking-[0.06em]">{HOLIDAY.banner}</p>
        <Link
          href="/pages/gift-guide/#christmas-gifts"
          className="text-[10px] sm:text-[11px] tracking-[0.12em] underline underline-offset-4"
          style={{ color: "var(--brass)" }}
        >
          Details
        </Link>
      </div>
      <button
        type="button"
        aria-label="Dismiss Christmas banner"
        onClick={() => {
          try { sessionStorage.setItem(DISMISS_KEY, "1"); } catch { /* ignore */ }
          setVisible(false);
        }}
        className="absolute right-2 top-1/2 -translate-y-1/2 px-2 py-1 text-sm leading-none opacity-70 hover:opacity-100"
        style={{ color: "var(--cream)" }}
      >
        ×
      </button>
    </div>
  );
}
