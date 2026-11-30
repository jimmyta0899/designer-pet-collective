// Deploy out/ to GitHub via REST API using Node's built-in fetch.
// No curl, no token in argv, no E2BIG. Parallel blobs with retry/backoff.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const TOKEN = process.env.GH_TOKEN;
const OWNER = process.env.GH_OWNER || "jimmyta0899";
const REPO = process.env.GH_REPO || "designer-pet-collective";
const BRANCH = process.env.GH_BRANCH || "main";
const OUT = path.join(__dirname, "..", "out");
const API = "https://api.github.com";
const CONCURRENCY = 8;

if (!TOKEN) { console.error("GH_TOKEN missing"); process.exit(1); }

const HEADERS = {
  Authorization: `Bearer ${TOKEN}`,
  Accept: "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28",
  "Content-Type": "application/json",
};

async function api(method, url, body, opts = {}) {
  let lastErr;
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      const r = await fetch(`${API}${url}`, {
        method, headers: HEADERS,
        body: body ? JSON.stringify(body) : undefined,
        signal: AbortSignal.timeout(60000),
      });
      let data;
      try { data = await r.json(); } catch { data = {}; }
      if (r.ok) return data;
      // 409 "empty"/already-exists and 404 are handled by caller via allowError
      if (opts.allowError) return data;
      // rate limit / secondary limit -> backoff
      if (r.status === 403 || r.status === 429) {
        const reset = Number(r.headers.get("x-ratelimit-reset") || 0);
        const waitMs = reset ? Math.max(1000, reset * 1000 - Date.now() + 500) : 2000 * (attempt + 1);
        console.log(`  rate limited (${r.status}), waiting ${Math.round(waitMs/1000)}s... ${data.message||""}`.slice(0,160));
        await new Promise(res => setTimeout(res, Math.min(waitMs, 30000)));
        lastErr = data.message; continue;
      }
      throw new Error(`${r.status}: ${data.message || JSON.stringify(data).slice(0,100)}`);
    } catch (e) {
      lastErr = e.message;
      if (opts.softFail) return { __error: e.message.slice(0, 160) };
      await new Promise(res => setTimeout(res, 1000 * (attempt + 1)));
    }
  }
  if (opts.softFail) return { __error: (lastErr || "unknown").slice(0, 160) };
  console.error(`API ${method} ${url} failed:`, lastErr);
  process.exit(2);
}

function walk(dir, base, acc = []) {
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    if (fs.statSync(full).isDirectory()) walk(full, base, acc);
    else acc.push({ full, rel: path.relative(base, full).split(path.sep).join("/") });
  }
  return acc;
}

(async () => {
  const files = walk(OUT, OUT);
  console.log(`Deploying ${files.length} files -> ${OWNER}/${REPO}@${BRANCH}`);

  const ref = await api("GET", `/repos/${OWNER}/${REPO}/git/ref/heads/${BRANCH}`, null, { allowError: true });
  if (!ref.object?.sha) { console.error("No HEAD/ref found:", ref.message || ref); process.exit(1); }
  const baseSha = ref.object.sha;
  const commit = await api("GET", `/repos/${OWNER}/${REPO}/git/commits/${baseSha}`);
  const headTree = commit.tree.sha;
  console.log(`Base commit: ${baseSha.slice(0, 8)}`);

  // Reuse blobs already uploaded by prior partial runs (by path+size) — we don't
  // track them, so just recreate. Blobs are content-addressed, cheap.
  const results = new Array(files.length);
  let cursor = 0, done = 0, failed = 0;
  async function worker() {
    while (cursor < files.length) {
      const i = cursor++;
      const f = files[i];
      const r = await api("POST", `/repos/${OWNER}/${REPO}/git/blobs`, {
        content: fs.readFileSync(f.full).toString("base64"), encoding: "base64",
      }, { softFail: true });
      if (r && r.sha) results[i] = { path: f.rel, mode: "100644", type: "blob", sha: r.sha };
      else { failed++; console.error(`  blob FAILED: ${f.rel} (${r.__error || r.message || "?"})`.slice(0,180)); }
      done++;
      if (done % 50 === 0) console.log(`  blobs ${done}/${files.length}`);
    }
  }
  await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));
  if (failed) { console.error(`${failed} blobs failed — aborting`); process.exit(6); }
  console.log("All blobs created");

  const treeRes = await api("POST", `/repos/${OWNER}/${REPO}/git/trees`, {
    base_tree: headTree, tree: results,
  });
  console.log("Tree:", treeRes.sha?.slice(0, 8));

  const newCommit = await api("POST", `/repos/${OWNER}/${REPO}/git/commits`, {
    message: "Deploy pet store: 57 pages, 13 SKUs, 22 posts (static export)",
    tree: treeRes.sha, parents: [baseSha],
  });
  console.log("Commit:", newCommit.sha?.slice(0, 8));

  await api("PATCH", `/repos/${OWNER}/${REPO}/git/refs/heads/${BRANCH}`, { sha: newCommit.sha, force: false });
  console.log(`Ref updated: ${BRANCH} -> ${newCommit.sha.slice(0, 8)}`);

  const pg = await api("POST", `/repos/${OWNER}/${REPO}/pages`, {
    build_type: "legacy", source: { branch: BRANCH, path: "/" },
  }, { softFail: true });
  console.log("Pages:", pg.html_url || pg.message || "requested");
  console.log("DEPLOY_DONE", newCommit.sha);
})().catch(e => { console.error("FATAL:", e); process.exit(9); });
