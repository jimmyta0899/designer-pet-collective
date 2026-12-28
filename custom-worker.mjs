// Canonical apex redirect + A' edge HTML cache (caches.default), before OpenNext.
// Cache Rules alone do not HIT on Worker-generated responses, so cache here.
// Excluded (never cached): /checkout, /cart, /account, /api (slash + no-slash),
// non-GET, RSC/prefetch requests, non-200, non-HTML, Set-Cookie responses.
// SEO edge fixes (Jimmy 2026-12-28): HSTS on every response; cached HTML gets
// title <=60 chars, meta description <=160 chars, heading levels never skip,
// HowTo JSON-LD completed with image + step urls, apex URLs in JSON-LD
// rewritten to www. Body copy is untouched.
import worker from "./.open-next/worker.js";

export * from "./.open-next/worker.js";

const EXCLUDED = ["/checkout", "/cart", "/account", "/api"];
const isExcluded = (p) => EXCLUDED.some((x) => p === x || p.startsWith(x + "/"));
const HSTS = "max-age=31536000; includeSubDomains";

const decodeEntities = (s) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
const encodeAttr = (s) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const encodeText = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function trimTo(text, max) {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  let cut = t.slice(0, max);
  const sp = cut.lastIndexOf(" ");
  if (sp > max * 0.6) cut = cut.slice(0, sp);
  return cut.replace(/[\s|—–\-:;,·&]+$/, "").trim();
}

function fixTitle(html) {
  return html.replace(/<title([^>]*)>([^<]*)<\/title>/i, (m, attrs, raw) => {
    let t = decodeEntities(raw).trim();
    if (t.length <= 60) return m;
    const noBrand = t.replace(/\s*\|\s*GuapoPet\s*$/i, "");
    t = noBrand.length <= 60 ? noBrand : trimTo(noBrand, 60);
    return `<title${attrs}>${encodeText(t)}</title>`;
  });
}

function fixMetaDescription(html) {
  return html.replace(
    /<meta([^>]*\bname=(?:"description"|'description')[^>]*)>/i,
    (m, attrs) => {
      const cm = attrs.match(/\bcontent="([^"]*)"/i);
      if (!cm) return m;
      const d = decodeEntities(cm[1]);
      if (d.length <= 160) return m;
      const fixed = encodeAttr(trimTo(d, 160));
      return `<meta${attrs.replace(cm[0], `content="${fixed}"`)}>`;
    },
  );
}

function fixHeadings(html) {
  const parts = html.split(/(<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>)/i);
  let prev = 0;
  const stack = [];
  return parts
    .map((part) => {
      if (/^<(script|style)/i.test(part)) return part;
      return part.replace(/<(\/?)h([1-6])(\s[^>]*)?>/gi, (m, slash, lvl, attrs = "") => {
        const n = Number(lvl);
        if (slash) {
          const open = stack.pop();
          return `</h${open ?? n}>`;
        }
        let use = n;
        if (prev && n > prev + 1) use = prev + 1;
        prev = use;
        stack.push(use);
        return `<h${use}${attrs}>`;
      });
    })
    .join("");
}

function fixJsonLd(html, pageUrl) {
  const og = html.match(/<meta[^>]*\bproperty="og:image"[^>]*\bcontent="([^"]*)"/i);
  const image = og ? decodeEntities(og[1]) : null;
  return html.replace(
    /(<script[^>]*type="application\/ld\+json"[^>]*>)([\s\S]*?)(<\/script>)/gi,
    (m, open, body, close) => {
      let data;
      try {
        data = JSON.parse(body);
      } catch {
        return m;
      }
      const walk = (node) => {
        if (Array.isArray(node)) return node.forEach(walk);
        if (!node || typeof node !== "object") return;
        for (const k of Object.keys(node)) {
          if (typeof node[k] === "string") {
            node[k] = node[k].replaceAll("https://guapopet.com/", "https://www.guapopet.com/");
          } else walk(node[k]);
        }
        if (node["@type"] === "HowTo") {
          if (image && !node.image) node.image = image;
          if (Array.isArray(node.step)) {
            node.step.forEach((s, i) => {
              if (s && typeof s === "object" && !s.url) {
                s.url = `${pageUrl}#step-${s.position ?? i + 1}`;
              }
            });
          }
        }
      };
      walk(data);
      return open + JSON.stringify(data) + close;
    },
  );
}

export function fixHtml(html, pageUrl) {
  return fixJsonLd(fixHeadings(fixMetaDescription(fixTitle(html))), pageUrl);
}

function withHsts(res) {
  const out = new Response(res.body, res);
  out.headers.set("Strict-Transport-Security", HSTS);
  return out;
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.hostname === "guapopet.com") {
      url.protocol = "https:";
      url.hostname = "www.guapopet.com";
      url.port = "";
      return withHsts(Response.redirect(url.toString(), 301));
    }
    const cacheable =
      (request.method === "GET" || request.method === "HEAD") &&
      url.hostname === "www.guapopet.com" &&
      !isExcluded(url.pathname) &&
      !url.searchParams.has("_rsc") &&
      request.headers.get("RSC") !== "1" &&
      request.headers.get("Next-Router-Prefetch") !== "1";
    if (!cacheable) return withHsts(await worker.fetch(request, env, ctx));

    const cache = caches.default;
    const key = new Request(url.toString(), { method: "GET" });
    const hit = await cache.match(key);
    if (hit) {
      const res = new Response(request.method === "HEAD" ? null : hit.body, hit);
      res.headers.set("cf-cache-status", "HIT");
      res.headers.set("x-pet-edge-cache", "HIT");
      res.headers.set("Strict-Transport-Security", HSTS);
      return res;
    }
    const response = await worker.fetch(request, env, ctx);
    if (request.method === "HEAD") {
      const res = new Response(null, response);
      res.headers.set("cf-cache-status", "MISS");
      res.headers.set("x-pet-edge-cache", "MISS");
      res.headers.set("Strict-Transport-Security", HSTS);
      return res;
    }
    const type = response.headers.get("content-type") || "";
    if (
      response.status === 200 &&
      type.includes("text/html") &&
      !response.headers.has("set-cookie")
    ) {
      const html = fixHtml(await response.text(), url.toString());
      const headers = new Headers(response.headers);
      headers.set("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
      headers.set("Strict-Transport-Security", HSTS);
      headers.delete("set-cookie");
      headers.delete("vary");
      headers.delete("content-length");
      headers.delete("content-encoding");
      const toCache = new Response(html, { status: 200, headers });
      ctx.waitUntil(cache.put(key, toCache.clone()));
      const res = new Response(toCache.body, toCache);
      res.headers.set("cf-cache-status", "MISS");
      res.headers.set("x-pet-edge-cache", "MISS");
      return res;
    }
    const res = new Response(response.body, response);
    res.headers.set("cf-cache-status", "MISS");
    res.headers.set("x-pet-edge-cache", "MISS");
    res.headers.set("Strict-Transport-Security", HSTS);
    return res;
  },
};
