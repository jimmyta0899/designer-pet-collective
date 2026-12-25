// Canonical apex redirect + A' edge HTML cache (caches.default), before OpenNext.
// Cache Rules alone do not HIT on Worker-generated responses, so cache here.
// Excluded (never cached): /checkout, /cart, /account, /api (slash + no-slash),
// non-GET, RSC/prefetch requests, non-200, non-HTML, Set-Cookie responses.
import worker from "./.open-next/worker.js";

export * from "./.open-next/worker.js";

const EXCLUDED = ["/checkout", "/cart", "/account", "/api"];
const isExcluded = (p) => EXCLUDED.some((x) => p === x || p.startsWith(x + "/"));

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.hostname === "guapopet.com") {
      url.protocol = "https:";
      url.hostname = "www.guapopet.com";
      url.port = "";
      return Response.redirect(url.toString(), 301);
    }
    const cacheable =
      (request.method === "GET" || request.method === "HEAD") &&
      url.hostname === "www.guapopet.com" &&
      !isExcluded(url.pathname) &&
      !url.searchParams.has("_rsc") &&
      request.headers.get("RSC") !== "1" &&
      request.headers.get("Next-Router-Prefetch") !== "1";
    if (!cacheable) return worker.fetch(request, env, ctx);

    const cache = caches.default;
    const key = new Request(url.toString(), { method: "GET" });
    const hit = await cache.match(key);
    if (hit) {
      const res = new Response(request.method === "HEAD" ? null : hit.body, hit);
      res.headers.set("cf-cache-status", "HIT");
      res.headers.set("x-pet-edge-cache", "HIT");
      return res;
    }
    const response = await worker.fetch(request, env, ctx);
    if (request.method === "HEAD") {
      const res = new Response(null, response);
      res.headers.set("cf-cache-status", "MISS");
      res.headers.set("x-pet-edge-cache", "MISS");
      return res;
    }
    const type = response.headers.get("content-type") || "";
    if (
      response.status === 200 &&
      type.includes("text/html") &&
      !response.headers.has("set-cookie")
    ) {
      const toCache = new Response(response.clone().body, response);
      toCache.headers.set("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
      toCache.headers.delete("set-cookie");
      toCache.headers.delete("vary");
      ctx.waitUntil(cache.put(key, toCache));
    }
    const res = new Response(response.body, response);
    res.headers.set("cf-cache-status", "MISS");
    res.headers.set("x-pet-edge-cache", "MISS");
    return res;
  },
};
