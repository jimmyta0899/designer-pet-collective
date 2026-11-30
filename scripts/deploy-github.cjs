// Deploy out/ to GitHub via REST API. Parallel blob creation for speed.
const fs = require("fs");
const path = require("path");
const { execFile } = require("child_process");
const { promisify } = require("util");
const execFileP = promisify(execFile);

const TOKEN = process.env.GH_TOKEN;
const OWNER = process.env.GH_OWNER || "jimmyta0899";
const REPO = process.env.GH_REPO || "designer-pet-collective";
const BRANCH = process.env.GH_BRANCH || "main";
const OUT = path.join(__dirname, "..", "out");
const API = "https://api.github.com";
const CONCURRENCY = 24;

if (!TOKEN) { console.error("GH_TOKEN missing"); process.exit(1); }

async function api(method, url, body, opts = {}) {
  const payload = body ? JSON.stringify(body) : null;
  const args = ["-sS", "-X", method, `${API}${url}`,
    "-H", `Authorization: Bearer ${TOKEN}`,
    "-H", "Accept: application/vnd.github+json",
    "-H", "X-GitHub-Api-Version: 2022-11-28",
    "-H", "Content-Type: application/json"];
  const spawnOpts = { encoding: "utf8", maxBuffer: 64 * 1024 * 1024, timeout: 60000 };
  if (payload) { args.push("--data-binary", "@-"); spawnOpts.input = payload; }
  let raw;
  try { const r = await execFileP("curl", args, spawnOpts); raw = r.stdout; }
  catch (e) {
    if (opts.softFail) return { __error: (e.stderr?.toString() || e.message).slice(0, 200) };
    console.error(`API ${method} ${url} failed:`, (e.stderr?.toString() || e.message).slice(0, 200));
    process.exit(2);
  }
  let data;
  try { data = JSON.parse(raw); } catch { return opts.softFail ? { __error: raw.slice(0, 200) } : (console.error("Non-JSON:", raw.slice(0, 200)), process.exit(3)); }
  if (data && data.message && !data.sha && !Array.isArray(data)) {
    if (opts.allowError || opts.softFail) return data;
    console.error(`API ${method} ${url} error:`, data.message); process.exit(4);
  }
  return data;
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
  if (!ref.object?.sha) { console.error("No HEAD/ref found"); process.exit(1); }
  const baseSha = ref.object.sha;
  const commit = await api("GET", `/repos/${OWNER}/${REPO}/git/commits/${baseSha}`);
  const headTree = commit.tree.sha;
  console.log(`Base commit: ${baseSha.slice(0, 8)}`);

  // Parallel blob creation with worker pool + retry
  const results = new Array(files.length);
  let cursor = 0, done = 0;
  async function worker() {
    while (cursor < files.length) {
      const i = cursor++;
      const f = files[i];
      let ok = false, attempt = 0;
      while (!ok && attempt < 3) {
        attempt++;
        const r = await api("POST", `/repos/${OWNER}/${REPO}/git/blobs`, {
          content: fs.readFileSync(f.full).toString("base64"), encoding: "base64",
        }, { softFail: true });
        if (r && r.sha) { results[i] = { path: f.rel, mode: "100644", type: "blob", sha: r.sha }; ok = true; }
        else { console.error(`  retry ${f.rel} (${r.__error || r.message || '?'})`); await new Promise(res => setTimeout(res, 800)); }
      }
      if (!ok) { console.error("FAILED blob:", f.rel); process.exit(6); }
      done++;
      if (done % 50 === 0) console.log(`  blobs ${done}/${files.length}`);
    }
  }
  await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));
  console.log("All blobs created");

  // Build tree: start from head tree so README is preserved, then overlay all files.
  const treeRes = await api("POST", `/repos/${OWNER}/${REPO}/git/trees`, {
    base_tree: headTree, tree: results,
  });
  console.log("Tree:", treeRes.sha.slice(0, 8));

  const newCommit = await api("POST", `/repos/${OWNER}/${REPO}/git/commits`, {
    message: "Deploy: 58 SKUs (13 + 45 scraped), 4 new collections, 100 sitemap URLs",
    tree: treeRes.sha, parents: [baseSha],
  });
  console.log("Commit:", newCommit.sha.slice(0, 8));

  await api("PATCH", `/repos/${OWNER}/${REPO}/git/refs/heads/${BRANCH}`, { sha: newCommit.sha, force: false });
  console.log(`Ref updated: ${BRANCH} -> ${newCommit.sha.slice(0, 8)}`);

  // Enable Pages (may 409 if already enabled)
  const pg = await api("POST", `/repos/${OWNER}/${REPO}/pages`, {
    build_type: "legacy", source: { branch: BRANCH, path: "/" },
  }, { softFail: true });
  console.log("Pages:", pg.html_url || pg.message || "requested");

  console.log("DEPLOY_DONE", newCommit.sha);
})().catch(e => { console.error("FATAL:", e); process.exit(9); });
