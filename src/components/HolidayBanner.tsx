import Link from "next/link";
import { HOLIDAY } from "@/lib/holiday";

/** Homepage announcement bar — the offer in one line, above the hero. */
export default function HolidayBanner() {
  return (
    <div id="christmas-announcement" style={{ background: "var(--espresso)", color: "var(--cream)" }}>
      <div className="content-wrap py-2.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center">
        <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.14em]">
          {HOLIDAY.kicker} · {HOLIDAY.dates} — free gift at $89, $139 and $189. One per order.
        </p>
        <Link href="/pages/gift-guide" className="text-[10px] sm:text-[11px] uppercase tracking-[0.14em] underline underline-offset-4" style={{ color: "var(--brass)" }}>
          Gift guide
        </Link>
      </div>
    </div>
  );
}
