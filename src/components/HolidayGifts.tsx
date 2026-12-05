import Link from "next/link";
import { HOLIDAY, giftTierFor } from "@/lib/holiday";

type Props = {
  /** Cart version: one narrow panel, plus what this order qualifies for. */
  compact?: boolean;
  subtotal?: number;
};

export default function HolidayGifts({ compact = false, subtotal }: Props) {
  if (compact) {
    const earned = subtotal === undefined ? null : giftTierFor(subtotal);
    const toFirst = subtotal === undefined ? 0 : Math.max(0, HOLIDAY.tiers[0].threshold - subtotal);

    return (
      <section id="christmas-gifts" className="p-6 mb-10" style={{ background: "var(--paper)" }}>
        <div className="micro-label mb-2">{HOLIDAY.kicker} · {HOLIDAY.dates}</div>
        <h2 className="display text-2xl mb-3">Gifts with your order</h2>
        {earned ? (
          <p className="text-sm mb-4" style={{ color: "var(--ink)" }}>
            Your order includes a free {earned.gift}
            {earned.value ? ` — value ${earned.value}.` : "."}
          </p>
        ) : (
          <p className="text-sm mb-4" style={{ color: "var(--brass)" }}>
            You&apos;re ${toFirst.toFixed(2)} away from a free sponge.
          </p>
        )}
        <ul className="text-sm space-y-2 mb-5">
          {HOLIDAY.tiers.map((t) => (
            <li key={t.threshold} className="flex gap-3">
              <span className="w-16 shrink-0" style={{ color: "var(--brass)" }}>${t.threshold}</span>
              <span className="capitalize">
                {t.gift}
                {t.value ? <span style={{ color: "var(--stone)" }}> · value {t.value}</span> : null}
              </span>
            </li>
          ))}
        </ul>
        <p className="text-xs mb-3" style={{ color: "var(--stone)" }}>{HOLIDAY.rule}</p>
        <p className="text-xs mb-3" style={{ color: "var(--stone)" }}>{HOLIDAY.giftBox}</p>
        <p className="text-xs" style={{ color: "var(--stone)" }}>{HOLIDAY.delivery}</p>
      </section>
    );
  }

  return (
    <section id="christmas-gifts" className="section-sm" style={{ background: "var(--paper)", maxWidth: "none", paddingInline: "max(24px, calc((100vw - 1280px)/2))" }}>
      <div className="max-w-2xl mb-10">
        <div className="micro-label mb-3">{HOLIDAY.kicker} · {HOLIDAY.dates}</div>
        <h2 className="display text-4xl md:text-5xl mb-4">A free gift, at three levels.</h2>
        <p style={{ color: "var(--stone)" }}>
          Spend $89, $139 or $189 and the gift grows with the order. One per order — at the highest level you reach.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-5 mb-9">
        {HOLIDAY.tiers.map((t) => (
          <div key={t.threshold} className="p-6" style={{ background: "var(--bone)" }}>
            <div className="display text-4xl mb-2" style={{ color: "var(--brass)" }}>Spend ${t.threshold}</div>
            <div className="display text-2xl mb-2 capitalize">{t.gift}</div>
            <p className="text-sm" style={{ color: "var(--stone)" }}>{t.detail}</p>
            {t.value ? <div className="micro-label mt-5">Gift value {t.value}</div> : null}
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6 pt-8 border-t hairline mb-6">
        <p className="text-sm" style={{ color: "var(--stone)" }}>{HOLIDAY.rule}</p>
        <p className="text-sm" style={{ color: "var(--stone)" }}>{HOLIDAY.giftBox}</p>
      </div>

      <p className="text-sm mb-4" style={{ color: "var(--stone)" }}>{HOLIDAY.delivery}</p>
      <Link href="/pages/gift-guide" className="text-sm underline underline-offset-4">See the gift guide →</Link>
    </section>
  );
}
