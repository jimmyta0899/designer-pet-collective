// SEO draft generator: free anonymous Pollinations text API, no key, no paid service.
// Input: TOPICS env = JSON array of {slug, topic, keyword}. Empty/invalid -> exit 1.
// Output: drafts/seo/<slug>.json + drafts/seo/<slug>.md (draft only; human review before merge).
import { mkdirSync, writeFileSync } from "node:fs";

const ALLOWED = {
  "how-to-choose-a-slow-feeder-for-a-large-dog-that-eats-too-fast": {
    sources: [
      ["Cornell Riney Canine Health Center", "https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center"],
      ["WSAVA Global Nutrition Guidelines", "https://wsava.org/global-guidelines/global-nutrition-guidelines/"],
      ["AKC dog nutrition advice", "https://www.akc.org/expert-advice/nutrition/"],
    ],
    links: [["Slow feeder for large breed", "/blogs/guides/slow-feeder-for-large-breed/"], ["Bloat (GDV) feeding habits", "/blogs/guides/bloat-gdv-feeding-habits/"], ["How to slow down a dog that eats too fast", "/blogs/guides/how-to-slow-down-a-dog-that-eats-too-fast/"]],
  },
  "how-to-clean-a-magnetic-pet-bowl-step-by-step": {
    sources: [
      ["King County disinfection recommendations for pet businesses (PDF)", "https://cdn.kingcounty.gov/-/media/king-county/depts/dph/documents/health-safety/environmental-health/pet-business/disinfection-recommendations-pet-businesses.pdf?rev=bd61b9f93f424afeb134f5e2fc00a7bd&hash=1DB93CB983E1DB1EECAC3C3060B63537"],
      ["ASPCA dog care", "https://www.aspca.org/pet-care/dog-care"],
      ["Cornell Riney Canine Health Center", "https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center"],
    ],
    links: [["How to clean a magnetic pet bowl", "/blogs/guides/how-to-clean-magnetic-pet-bowl/"], ["How often should you wash your dog's bowl", "/blogs/guides/how-often-should-you-wash-your-dogs-bowl/"], ["Slow feeder cleaning guide", "/blogs/guides/slow-feeder-cleaning-guide/"]],
  },
  "matching-dog-and-owner-outfits": {
    sources: [
      ["AKC dog health advice", "https://www.akc.org/expert-advice/health/"],
      ["ASPCA dog care", "https://www.aspca.org/pet-care/dog-care"],
    ],
    links: [["Matching outfits with your dog", "/blogs/guides/matching-outfits-with-your-dog/"], ["Matching dog and owner tee", "/products/matching-dog-and-owner-tee/"]],
  },
  "how-to-choose-a-wide-low-bowl-for-a-cat-with-whisker-fatigue": {
    sources: [
      ["Cornell Feline Health Center", "https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information"],
      ["International Cat Care advice", "https://icatcare.org/advice/"],
      ["ASPCA cat care", "https://www.aspca.org/pet-care/cat-care"],
    ],
    links: [["Whisker fatigue wide low bowls", "/blogs/guides/whisker-fatigue-wide-low-bowls/"], ["Giant Rock cat bowl", "/products/giant-rock-cat-bowl/"]],
  },
  "whisker-fatigue-wide-shallow-bowl": {
    sources: [
      ["International Cat Care advice", "https://icatcare.org/advice/"],
      ["Cornell Feline Health Center", "https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information"],
      ["ASPCA cat care", "https://www.aspca.org/pet-care/cat-care"],
    ],
    links: [["Whisker fatigue wide low bowls", "/blogs/guides/whisker-fatigue-wide-low-bowls/"], ["Lake slow feeder cat bowl", "/products/lake-slow-feeder-cat-bowl/"], ["Giant Rock cat bowl", "/products/giant-rock-cat-bowl/"]],
  },
  "how-to-slow-down-a-dog-that-eats-too-fast-step-by-step": {
    sources: [
      ["AKC mealtime training: hand feeding and slow feeders", "https://www.akc.org/expert-advice/training/turning-dinnertime-training-time/"],
      ["Cornell Riney Canine Health Center", "https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center"],
    ],
    links: [["How to slow down a dog that eats too fast", "/blogs/guides/how-to-slow-down-a-dog-that-eats-too-fast/"], ["Slow feeder alternatives", "/blogs/guides/slow-feeder-alternatives/"]],
  },
};

function fail(msg) { console.error("FAIL:", msg); process.exit(1); }

let topics;
try { topics = JSON.parse(process.env.TOPICS || ""); } catch { fail("TOPICS input is not valid JSON"); }
if (!Array.isArray(topics) || topics.length === 0) fail("TOPICS input is empty: refusing to generate empty-topic drafts");
for (const t of topics) {
  if (!t.slug || !t.topic || !t.keyword) fail(`topic entry missing slug/topic/keyword: ${JSON.stringify(t)}`);
  if (!/^[a-z0-9-]+$/.test(t.slug)) fail(`bad slug: ${t.slug}`);
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function callAI(prompt) {
  for (let attempt = 1; attempt <= 6; attempt++) {
    try {
      const useGH = false;
      const res = await fetch(useGH ? "https://models.github.ai/inference/chat/completions" : "https://text.pollinations.ai/openai", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...(useGH ? { Authorization: `Bearer ${process.env.GH_TOKEN}`, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" } : {}) },
        body: JSON.stringify({ model: useGH ? "openai/gpt-4o" : "openai", temperature: 0.7, ...(useGH ? {} : { seed: Math.floor(Math.random() * 1e9) }), messages: [
          { role: "system", content: "You write SEO guide drafts for a US pet store. Reply with valid JSON only, no markdown fences." },
          { role: "user", content: prompt },
        ] }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const raw = await res.text();
      let data; try { data = JSON.parse(raw); } catch { throw new Error(`non-JSON response (${useGH ? "github-models" : "pollinations"}): ${raw.slice(0, 300)}`); }
      const text = data.choices?.[0]?.message?.content || "";
      if (!text.includes("{")) throw new Error(`no JSON in content (${useGH ? "github-models" : "pollinations"}): ${JSON.stringify(data).slice(0, 400)}`);
      const cleaned = text.replace(/^```(?:json)?/m, "").replace(/```$/m, "").trim();
      let body = cleaned.slice(cleaned.indexOf("{"), cleaned.lastIndexOf("}") + 1);
      try { return JSON.parse(body); } catch {
        body = body.replace(/,\s*([}\]])/g, "$1").replace(/[\u201c\u201d]/g, "'").replace(/\n/g, " ");
        return JSON.parse(body);
      }
    } catch (e) {
      console.error(`AI attempt ${attempt} failed: ${e.message}`);
      if (attempt === 6) throw e;
      await sleep(15000 * attempt);
    }
  }
}

function validate(d, t) {
  const errs = [];
  if (!d.title) errs.push("no title");
  if (!d.metaTitle || d.metaTitle.length > 60) errs.push(`metaTitle ${d.metaTitle?.length}`);
  if (!d.metaDescription || d.metaDescription.length > 160) errs.push(`metaDescription ${d.metaDescription?.length}`);
  if (!d.intro || d.intro.split(/\s+/).length < 30) errs.push("intro short");
  if (!Array.isArray(d.sections) || d.sections.length < 6) errs.push("sections <6");
  if (!Array.isArray(d.faqs) || d.faqs.length < 4) errs.push("faqs <4");
  if (!d.table?.head || !Array.isArray(d.table?.rows) || d.table.rows.length < 4) errs.push("table rows <4");
  const words = JSON.stringify(d).split(/\s+/).length;
  if (words < 700) errs.push(`words ${words} <700`);
  const allowedUrls = new Set((ALLOWED[t.slug]?.sources || []).map((s) => s[1]));
  const urls = [...JSON.stringify(d).matchAll(/https?:\/\/[^\s"')]+/g)].map((m) => m[0]);
  for (const u of urls) if (!allowedUrls.has(u)) errs.push(`unallowed URL ${u}`);
  if (urls.length < 2) errs.push("fewer than 2 source citations");
  return errs;
}

mkdirSync("drafts/seo", { recursive: true });
for (const t of topics) {
  const a = ALLOWED[t.slug] || { sources: [], links: [] };
  const prompt = `Write a guide draft. Slug (fixed, reuse of an old URL): ${t.slug}
New topic: ${t.topic}
Target keyword (use naturally, do not stuff): ${t.keyword}
Audience: US pet owners. US English, US units.
Rules:
- No invented statistics, studies, prices, product specs or first-hand testing claims. Say plainly where evidence is limited.
- Cite sources with placeholders only: ${a.sources.map((s, i) => `[SOURCE${i + 1}] = ${s[0]}`).join("; ")}. Put [SOURCE1] etc. inline at least 3 times. Never write a URL yourself.
- Internal links ONLY from: ${a.links.map((l) => `[${l[0]}](${l[1]})`).join(" ")} (use 2-3)
- General information, not veterinary advice for a specific animal; say when to see a vet.
- Disclosure: GuapoPet sells pet bowls and matching apparel; mention this where a product type is discussed.
Use single quotes inside text, never unescaped double quotes. Return JSON: {"title":"...","metaTitle":"<=60 chars","metaDescription":"<=160 chars","category":"GUIDES","intro":"60-90 words","byline":"AI-assisted draft disclosure line, no first-hand testing","sections":[{"h":"...","p":"130-170 words, may use **bold**, internal markdown links and [SOURCE1] placeholders"} x7],"faqs":[{"q":"...","a":"40-70 words"} x4],"table":{"title":"...","head":["...","...","..."],"rows":[["...","...","..."] x5]},"readNext":[{"label":"...","href":"/blogs/guides/.../"}]}`;
  let draft, errs = ["not run"];
  for (let round = 1; round <= 3 && errs.length; round++) {
    draft = await callAI(round === 1 ? prompt : prompt + `\nPrevious draft failed validation: ${errs.join("; ")}. Fix all of these. Write longer sections and include [SOURCE1] [SOURCE2] placeholders.`);
    let dj = JSON.stringify(draft);
    a.sources.forEach((src, i) => { dj = dj.split(`[SOURCE${i + 1}]`).join(`[${src[0]}](${src[1]})`); });
    draft = JSON.parse(dj);
    errs = validate(draft, t);
    console.log(t.slug, "round", round, errs.length ? `invalid: ${errs.join("; ")}` : "valid");
  }
  if (errs.length) fail(`${t.slug} still invalid: ${errs.join("; ")}`);
  const out = { slug: t.slug, topic: t.topic, keyword: t.keyword, generator: "github-actions + pollinations anonymous free tier (no key); github-models returned OK only for this account", ...draft };
  writeFileSync(`drafts/seo/${t.slug}.json`, JSON.stringify(out, null, 2));
  const md = `# ${draft.title}\n\nSlug: ${t.slug}\nKeyword: ${t.keyword}\nMeta: ${draft.metaTitle} | ${draft.metaDescription}\n\n${draft.intro}\n\n` +
    draft.sections.map((s) => `## ${s.h}\n\n${s.p}`).join("\n\n") +
    `\n\n## FAQ\n\n` + draft.faqs.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n") + "\n";
  writeFileSync(`drafts/seo/${t.slug}.md`, md);
  console.log("wrote", t.slug);
  await sleep(3000);
}
console.log("DONE", topics.length, "drafts");
