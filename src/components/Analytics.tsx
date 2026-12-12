"use client";

import { useEffect } from "react";

/** GA4 (public Measurement ID) + optional Meta Pixel via NEXT_PUBLIC_* env. */
export default function Analytics() {
  useEffect(() => {
    const ga = process.env.NEXT_PUBLIC_GA_ID ?? "G-Y0HC8PK7GX";
    const fb = process.env.NEXT_PUBLIC_FB_PIXEL_ID;
    // Defer the 182KB gtag.js library to idle; the inline config in <head>
    // already queued the pageview, so nothing is lost — it flushes on load.
    const loadGa = () => {
      if (ga && !document.querySelector('script[data-ga-defer]')) {
        const s = document.createElement("script");
        s.async = true;
        s.dataset.gaDefer = "1";
        s.src = `https://www.googletagmanager.com/gtag/js?id=${ga}`;
        document.head.appendChild(s);
      }
    };
    if ("requestIdleCallback" in window) {
      (window as any).requestIdleCallback(loadGa, { timeout: 3000 });
    } else {
      setTimeout(loadGa, 1500);
    }
    if (fb && !(window as any).__fbLoaded) {
      (window as any).__fbLoaded = true;
      const w = window as any;
      const fbq = function (...args: any[]) {
        if ((fbq as any).callMethod) (fbq as any).callMethod.apply(fbq, args);
        else (fbq as any).queue.push(args);
      };
      (fbq as any).queue = [];
      (fbq as any).loaded = true;
      (fbq as any).version = "2.0";
      w.fbq = fbq;
      w._fbq = fbq;
      const script = document.createElement("script");
      script.async = true;
      script.src = "https://connect.facebook.net/en_US/fbevents.js";
      const first = document.getElementsByTagName("script")[0];
      first?.parentNode?.insertBefore(script, first);
      fbq("init", fb);
      fbq("track", "PageView");
    }
  }, []);
  return null;
}
