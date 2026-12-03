// Deploy out/ -> GitHub main via REST Git Data API.
// Concurrency 3, Retry-After aware, content-sha dedupe, resumable cache.
// No token in argv; token comes from GH_TOKEN.
import fs from "fs";
import path from "path";
import crypto from "crypto";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const TOKEN = process.env.GH_TOKEN || "";
const OWNER = process.env.GH_OWNER || "jimmyta0899";
const REPO = process.env.GH_REPO || "designer-pet-collective";
const BRANCH = process.env.GH_BRANCH || "main";
const OUT = path.join(__dirname, "..", "out");
const CACHE = path.join(__dirname, "..", "..", ".deploy-cache", "v43.json");
const API = "https://api.github.com";
const CONCURRENCY = 3;
const DRY = !TOKEN;

const HEADERS = {
  Accept: "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28",
  "Content-Type": "application/json",
  "User-Agent": "complexion-deploy",
  ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}),
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function api(method, url, body, opts = {}) {
  let last = "";
  for (let attempt = 0; attempt < 5; attempt++) {
    try {
      const r = await fetch(`${API}${url}`, {
        method,
        headers: HEADERS,
        body: body ? JSON.stringify(body) : undefined,
        signal: AbortSignal.timeout(60000),
      });
      let data = {};
      try { data = await r.json(); } catch { /* empty */ }
      if (r.ok) return data;
      if (opts.allowError) return data;
      const retryAfter = Number(r.headers.get("retry-after") || 0);
      if (r.status === 403 || r.status === 429) {
        const reset = Number(r.headers.get("x-ratelimit-reset") || 0);
        const waitMs = retryAfter ? retryAfter * 1000
          : reset ? Math.max(1000, reset * 1000 - Date.now() + 500)
          : 2000 * (attempt + 1);
        last = data.message || String(r.status);
        console.log(`  [${r.status}] ${last} — wait ${Math.round(waitMs / 1000)}s`);
        await sleep(Math.min(waitMs, 60000));
        continue;
      }
      throw new Error(`${r.status}: ${data.message || JSON.stringify(data).slice(0, 160)}`);
    } catch (e) {
      last = e.message;
      if (opts.softFail) return { __error: last.slice(0, 160) };
      await sleep(1500 * (attempt + 1));
    }
  }
  if (opts.softFail) return { __error: last };
  throw new Error(`API ${method} ${url} failed: ${last}`);
}

function walk(dir, base, acc = []) {
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    if (fs.statSync(full).isDirectory()) walk(full, base, acc);
    else acc.push({ full, rel: path.relative(base, full).split(path.sep).join("/") });
  }
  return acc;
}

const blobSha = (buf) =>
  crypto.createHash("sha1").update(`blob ${buf.length}\0`).update(buf).digest("hex");

(async () => {
  const files = walk(OUT, OUT);
  const totalBytes = files.reduce((s, f) => s + fs.statSync(f.full).size, 0);
  console.log(`local out/: ${files.length} files, ${(totalBytes / 1048576).toFixed(1)} MB`);
  console.log(DRY ? "mode: DRY-RUN (no GH_TOKEN)" : "mode: DEPLOY");

  const ref = await api("GET", `/repos/${OWNER}/${REPO}/git/ref/heads/${BRANCH}`, null, { allowError: true });
  if (!ref.object?.sha) throw new Error(`cannot read ref: ${ref.message || JSON.stringify(ref)}`);
  const baseSha = ref.object.sha;
  const commit = await api("GET", `/repos/${OWNER}/${REPO}/git/commits/${baseSha}`);
  const headTree = commit.tree.sha;
  console.log(`remote head: ${baseSha.slice(0, 10)} tree ${headTree.slice(0, 10)}`);

  const remoteTree = await api("GET", `/repos/${OWNER}/${REPO}/git/trees/${headTree}?recursive=1`);
  const remote = new Map(remoteTree.tree.filter((e) => e.type === "blob").map((e) => [e.path, e.sha]));
  console.log(`remote blobs: ${remote.size}`);

  // local blob shas
  const local = files.map((f) => {
    const buf = fs.readFileSync(f.full);
    return { ...f, sha: blobSha(buf), size: buf.length };
  });

  const reuse = local.filter((f) => remote.get(f.rel) === f.sha);
  const upload = local.filter((f) => remote.get(f.rel) !== f.sha);
  const deletions = [...remote.keys()].filter((p) => !local.some((f) => f.rel === p));

  const upBytes = upload.reduce((s, f) => s + f.size, 0);
  console.log(`reuse: ${reuse.length} | upload: ${upload.length} (${(upBytes / 1048576).toFixed(1)} MB) | delete: ${deletions.length}`);

  if (DRY) {
    console.log("dry-run complete — nothing pushed");
    return;
  }

  fs.mkdirSync(path.dirname(CACHE), { recursive: true });
  const cache = fs.existsSync(CACHE) ? JSON.parse(fs.readFileSync(CACHE, "utf8")) : {};
  let done = 0, failed = 0;
  const treeEntries = [];

  for (const f of reuse) treeEntries.push({ path: f.rel, mode: "100644", type: "blob", sha: f.sha });
  for (const p of deletions) treeEntries.push({ path: p, mode: "100644", type: "blob", sha: null });

  let cursor = 0;
  async function worker() {
    while (cursor < upload.length) {
      const f = upload[cursor++];
      if (cache[f.rel] === f.sha) {
        treeEntries.push({ path: f.rel, mode: "100644", type: "blob", sha: f.sha });
        done++;
        continue;
      }
      const buf = fs.readFileSync(f.full);
      const r = await api("POST", `/repos/${OWNER}/${REPO}/git/blobs`, {
        content: buf.toString("base64"), encoding: "base64",
      }, { softFail: true });
      if (r && r.sha) {
        cache[f.rel] = f.sha;
        fs.writeFileSync(CACHE, JSON.stringify(cache));
        treeEntries.push({ path: f.rel, mode: "100644", type: "blob", sha: r.sha });
      } else {
        failed++;
        console.error(`  FAILED ${f.rel}: ${r.__error}`);
      }
      done++;
      if (done % 25 === 0) console.log(`  blobs ${done}/${upload.length}`);
    }
  }
  await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));
  if (failed) throw new Error(`${failed} blobs failed — aborting before commit (cache kept, rerun resumes)`);
  console.log(`blobs ready: ${treeEntries.length} entries`);

  const tree = await api("POST", `/repos/${OWNER}/${REPO}/git/trees`, {
    base_tree: headTree, tree: treeEntries,
  });
  console.log(`new tree: ${tree.sha}`);

  const msg = `Deploy v43: 4:5 main image on mobile + truthful magnetic-set module`;
  const created = await api("POST", `/repos/${OWNER}/${REPO}/git/commits`, {
    message: msg, tree: tree.sha, parents: [baseSha],
  });
  console.log(`commit: ${created.sha}`);

  await api("PATCH", `/repos/${OWNER}/${REPO}/git/refs/heads/${BRANCH}`, {
    sha: created.sha, force: false,
  });
  console.log(`ref ${BRANCH} -> ${created.sha}`);
  console.log("DEPLOY_DONE", created.sha);
})().catch((e) => {
  console.error("FATAL:", e.message);
  process.exit(1);
});
