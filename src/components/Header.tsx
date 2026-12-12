"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV } from "@/lib/site";
import { useCart } from "./CartProvider";
import ClerkHeader from "./ClerkHeader";
import { routeNeedsClerk } from "@/lib/clerk-key";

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
        style={{ background: "var(--bone)" }}>
        <nav className="content-wrap flex items-center justify-between">
          <Link href="/" aria-label="THE COMPLEXION home" className="wordmark text-xl">
            THE COMPLEXION
          </Link>

          <div className="hidden md:flex items-center gap-9">
            {NAV.map((item) => (
              <Link key={item.href} href={item.href}
                className={`text-[13px] tracking-wide transition-opacity hover:opacity-60 ${pathname.startsWith(item.href) ? "underline underline-offset-8" : ""}`}>
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-5">
            <Link href="/search" className="hidden sm:block text-[13px] hover:opacity-60">Search</Link>
            {showClerk && <ClerkHeader />}
            <Link href="/account" className="hidden sm:block text-[13px] hover:opacity-60">Account</Link>
            <Link href="/cart" className="text-[13px] flex items-center gap-1.5" aria-label={`Bag, ${count} items`}>
              Bag <span className="inline-flex min-w-5 h-5 items-center justify-center rounded-full bg-ink text-bone text-[11px] px-1">{count}</span>
            </Link>
            <button className="md:hidden text-[13px]" onClick={() => setMenu(true)} aria-label="Open menu">Menu</button>
          </div>
        </nav>
      </header>

      {menu && (
        <div className="fixed inset-0 z-50 flex flex-col p-8" style={{ background: "var(--bone)" }}>
          <div className="flex justify-between items-center">
            <span className="wordmark text-xl">THE COMPLEXION</span>
            <button onClick={() => setMenu(false)} className="text-sm tracking-widest">CLOSE</button>
          </div>
          <div className="flex flex-col gap-6 mt-20">
            {NAV.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setMenu(false)} className="display text-5xl">
                {item.label}
              </Link>
            ))}
            <Link href="/account" onClick={() => setMenu(false)} className="display text-5xl text-stone">Account</Link>
            <Link href="/search" onClick={() => setMenu(false)} className="display text-5xl text-stone">Search</Link>
          </div>
        </div>
      )}
    </>
  );
}
