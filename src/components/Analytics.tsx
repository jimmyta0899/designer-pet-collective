"use client";

import { useEffect } from "react";

/** GA4 + Meta Pixel. IDs injected via NEXT_PUBLIC_* env. No-op until configured. */
export default function Analytics() {
  useEffect(() => {
    const ga = process.env.NEXT_PUBLIC_GA_ID;
    const fb = process.env.NEXT_PUBLIC_FB_PIXEL_ID;
    if (ga && !(window as any).__gaLoaded) {
      (window as any).__gaLoaded = true;
      const s = document.createElement("script");
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtag/js?id=${ga}`;
      document.head.appendChild(s);
      (window as any).dataLayer = (window as any).dataLayer || [];
      (function (...a: any[]) { (window as any).dataLayer.push(a); })("js", new Date());
      (window as any).dataLayer.push({ config: ga });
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
