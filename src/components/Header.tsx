"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV } from "@/lib/site";
import { useCart } from "./CartProvider";
import ClerkHeader from "./ClerkHeader";
import { routeNeedsClerk } from "@/lib/clerk-key";
import { asset } from "@/lib/assets";

/** F8: one authored 1.5px-stroke icon language (no glyphs, no emoji). */
function Icon({ name, className = "" }: { name: "search" | "user" | "bag" | "menu"; className?: string }) {
  const s = {
    width: 18, height: 18, viewBox: "0 0 24 24", fill: "none",
    stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const, className, "aria-hidden": true,
  };
  if (name === "search") return <svg {...s}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.6-3.6" /></svg>;
  if (name === "user") return <svg {...s}><circle cx="12" cy="8" r="4" /><path d="M4.5 21c0-4 3.4-6 7.5-6s7.5 2 7.5 6" /></svg>;
  if (name === "bag") return <svg {...s}><path d="M5 8h14l1 12H4L5 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></svg>;
  return <svg {...s}><path d="M4 7h16M4 12h16M4 17h16" /></svg>;
}

export default function Header({ clerkEnabled = false }: { clerkEnabled?: boolean }) {
  const pathname = usePathname();
  const showClerk = clerkEnabled && routeNeedsClerk(pathname);
  const { count } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menu]);

  return (
    <>
      <header className={`sticky top-0 z-40 transition-all ${scrolled ? "py-2 shy-shadow" : "py-5"}`}
        style={{ background: "var(--surface)" }}>
        <nav className="content-wrap flex items-center justify-between">
          <Link href="/" aria-label="THE COMPLEXION home" className="wordmark">
            <img width="1816" height="590" src={asset("/logo-complexion-tight.jpg.webp")} alt="The Complexion" className="h-10 w-auto md:h-12" />
          </Link>

          <div className="hidden md:flex items-center gap-9">
            {NAV.map((item) => (
              <Link key={item.href} href={item.href}
                className={`text-[13px] tracking-wide transition-opacity hover:opacity-60 ${pathname.startsWith(item.href) ? "nav-active" : ""}`}>
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-5">
            <Link href="/search" className="hidden sm:flex items-center gap-1.5 text-[13px] hover:opacity-60 touch-target py-3"><Icon name="search" />Search</Link>
            {showClerk && <ClerkHeader />}
            <Link href="/account" className="hidden sm:flex items-center gap-1.5 text-[13px] hover:opacity-60 touch-target py-3"><Icon name="user" />Account</Link>
            <Link href="/cart" className="text-[13px] flex items-center gap-1.5 touch-target py-3" aria-label={`Bag, ${count} items`}>
              <Icon name="bag" />Bag <span className="inline-flex min-w-5 h-5 items-center justify-center rounded-full border text-[11px] px-1" style={{ borderColor: "var(--line-v2)", color: "var(--text-secondary)" }}>{count}</span>
            </Link>
            <button className="md:hidden text-[13px] touch-target flex items-center gap-1.5" onClick={() => setMenu(true)} aria-label="Open menu"><Icon name="menu" />Menu</button>
          </div>
        </nav>
      </header>

      {menu && (
        <div className="fixed inset-0 z-50 flex flex-col p-8" style={{ background: "var(--surface)" }}>
          <div className="flex justify-between items-center">
            <span className="wordmark"><img width="1816" height="590" src={asset("/logo-complexion-tight.jpg.webp")} alt="The Complexion" className="h-10 w-auto md:h-12" /></span>
            <button onClick={() => setMenu(false)} className="text-sm tracking-widest touch-target px-3 -mr-3">CLOSE</button>
          </div>
          <div className="flex flex-col gap-4 mt-16 overflow-y-auto">
            {NAV.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setMenu(false)} className="display text-4xl leading-tight">
                {item.label}
              </Link>
            ))}
            <Link href="/account" onClick={() => setMenu(false)} className="display text-4xl leading-tight" style={{ color: "var(--text-secondary)" }}>Account</Link>
            <Link href="/search" onClick={() => setMenu(false)} className="display text-4xl leading-tight" style={{ color: "var(--text-secondary)" }}>Search</Link>
          </div>
        </div>
      )}
    </>
  );
}
