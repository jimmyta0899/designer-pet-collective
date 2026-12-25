import Link from "next/link";
import { SITE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-24 pt-16 pb-10" style={{ background: "var(--surface-alt)", color: "var(--text-primary)" }}>
      <div className="content-wrap">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 pb-14">
          <div className="col-span-2 md:col-span-1">
            <div className="wordmark text-2xl mb-4">GuapoPet</div>
            <p className="text-sm leading-relaxed max-w-xs" style={{ color: "var(--text-secondary)" }}>{SITE.tagline}</p>
          </div>
          <div>
            <div className="micro-label mb-5" style={{ color: "var(--action-primary)" }}>Shop</div>
            <ul className="space-y-3 text-sm" style={{ color: "var(--text-secondary)" }}>
              <li><Link href="/brands/rowrowland" className="hover:opacity-60">RowRowland</Link></li>
              <li><Link href="/brands/mmchokk" className="hover:opacity-60">MMCHOKK</Link></li>
              <li><Link href="/collections/designer-dog-bowls" className="hover:opacity-60">Dog Bowls</Link></li>
              <li><Link href="/collections/designer-dog-clothes" className="hover:opacity-60">Dog Clothes</Link></li>
              <li><Link href="/collections/crystal-dog-collars" className="hover:opacity-60">Crystal Collars</Link></li>
              <li><Link href="/pages/gift-guide" className="hover:opacity-60">Gift Guide</Link></li>
            </ul>
          </div>
          <div>
            <div className="micro-label mb-5" style={{ color: "var(--action-primary)" }}>Help</div>
            <ul className="space-y-3 text-sm" style={{ color: "var(--text-secondary)" }}>
              <li><Link href="/pages/shipping" className="hover:opacity-60">Shipping</Link></li>
              <li><Link href="/pages/returns" className="hover:opacity-60">Returns</Link></li>
              <li><Link href="/pages/size-guide" className="hover:opacity-60">Size Guide</Link></li>
              <li><Link href="/pages/about" className="hover:opacity-60">About</Link></li>
              <li><Link href="/pages/contact" className="hover:opacity-60">Contact</Link></li>
              <li><a href="https://www.trustpilot.com/review/thecomplexion.com" target="_blank" rel="noopener noreferrer" className="hover:opacity-60">Review us</a></li>
            </ul>
          </div>
          <div>
            <div className="micro-label mb-5" style={{ color: "var(--action-primary)" }}>Stay close</div>
            <p className="text-sm mb-4" style={{ color: "var(--text-secondary)" }}>New drops, design notes, nothing loud.</p>
            <form className="flex border-b" style={{ borderColor: "var(--line-v2)" }}>
              <input type="email" required placeholder="Your email" aria-label="Your email"
                className="bg-transparent outline-none text-sm py-2 flex-1 placeholder:opacity-50" />
              <button type="submit" className="text-xs tracking-widest py-2 touch-target px-1" style={{ color: "var(--action-primary)" }}>JOIN</button>
            </form>
          </div>
        </div>
        <div className="border-t pt-6 flex flex-col md:flex-row justify-between gap-3 text-xs" style={{ color: "var(--text-secondary)" }}
          style={{ borderColor: "var(--line-v2)" }}>
          <span>© {new Date().getFullYear()} GuapoPet. Two designer brands, now in the US.</span>
          <div className="flex flex-wrap gap-5">
            <Link href="/pages/shipping">Shipping</Link>
            <Link href="/pages/returns">Returns</Link>
            <Link href="/pages/privacy">Privacy</Link>
            <Link href="/pages/terms">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
