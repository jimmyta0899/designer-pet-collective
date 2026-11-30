#!/usr/bin/env python3
"""Muse 循环心跳：跑在 GitHub Actions 云端，不依赖任何沙箱 / 本地会话。
每轮：读远端 loop 的 INBOX+STATUS -> 判断新指令 -> 写 STATUS 心跳
-> 基于当前 tree 增量提交（不丢 REVIEW.md 等文件）-> 更新 loop ref -> 远端验证。
token 由 workflow 注入（secrets.GITHUB_TOKEN），不写任何文件 / commit / STATUS。
"""
import os, re, sys, json, base64, requests
from datetime import datetime, timezone, timedelta

TOKEN = os.environ.get("GH_PAT", "")
if not TOKEN:
    sys.exit("GH_PAT not set")
API = "https://api.github.com/repos/jimmyta0899/designer-pet-collective"
H = {"Authorization": f"Bearer {TOKEN}", "Accept": "application/vnd.github+json",
     "X-GitHub-Api-Version": "2022-11-28"}
CST = timezone(timedelta(hours=8))
MARK = "## 循环心跳（每 10 分钟 · 自动）"


def req(method, path, payload=None, raw=False, timeout=90):
    h = dict(H)
    if raw:
        h["Accept"] = "application/vnd.github.raw+json"
    r = requests.request(method, f"{API}{path}", headers=h, json=payload, timeout=timeout)
    if r.status_code >= 300:
        print("ERR", method, path, r.status_code,
              r.text[:300].replace(TOKEN, "***REDACTED***"), flush=True)
        r.raise_for_status()
    return r


def now():
    return datetime.now(CST).strftime("%Y-%m-%d %H:%M:%S CST")


def blob(content):
    return req("POST", "/git/blobs",
               {"content": base64.b64encode(content.encode()).decode(), "encoding": "base64"},
               timeout=120).json()["sha"]


def main():
    ts = now()
    inbox_meta = req("GET", "/contents/INBOX.md?ref=loop").json()
    inbox_sha = inbox_meta["sha"]
    status = req("GET", "/contents/STATUS.md?ref=loop", raw=True).text
    plan = req("GET", "/contents/PLAN.md?ref=loop", raw=True).text
    inbox = req("GET", "/contents/INBOX.md?ref=loop", raw=True).text
    loop_ref = req("GET", "/git/ref/heads/loop").json()["object"]["sha"]

    # 从心跳区第一条提取上次的 INBOX sha（7 位短 sha 比较）
    last_sha = None
    mline = None
    for ln in status.split("\n"):
        if ln.startswith("- 20") and "INBOX" in ln and "sha " in ln:
            mline = ln
            break
    if mline:
        m = re.search(r"sha ([0-9a-f]+)", mline)
        last_sha = m.group(1) if m else None
    is_new = (last_sha != inbox_sha[:7])

    # 滚动保留最近 5 条心跳
    lines = status.split("\n")
    if MARK not in lines:
        i = lines.index("# STATUS") + 1 if "# STATUS" in lines else 0
        lines[i:i] = ["", MARK, ""]
    s = lines.index(MARK)
    e = s + 1
    while e < len(lines) and not lines[e].startswith("## "):
        e += 1
    hb = [l for l in lines[s + 1:e] if l.strip()]
    word = "检测到更新 ⚠ 新指令待执行" if is_new else "无新指令"
    hb.insert(0, f"- {ts} [GitHub Actions]：fetch loop OK；INBOX {word}（sha {inbox_sha[:7]}）；已 push；等待 Muse REVIEW。")
    hb = hb[:5]
    lines[s + 1:e] = [""] + hb + [""]
    new_status = "\n".join(lines)

    # 纯 API 增量提交：以当前 commit 的 tree 为 base，只替换三个文件，保留 REVIEW.md 等
    b_status = blob(new_status)
    b_plan = blob(plan)
    b_inbox = blob(inbox)
    base_tree = req("GET", "/git/commits/" + loop_ref).json()["tree"]["sha"]
    tree = req("POST", "/git/trees", {"base_tree": base_tree, "tree": [
        {"path": "STATUS.md", "mode": "100644", "type": "blob", "sha": b_status},
        {"path": "PLAN.md", "mode": "100644", "type": "blob", "sha": b_plan},
        {"path": "INBOX.md", "mode": "100644", "type": "blob", "sha": b_inbox},
    ]}, timeout=120).json()
    msg = f"loop(actions): heartbeat {ts} - INBOX {'UPDATED' if is_new else 'no new instruction'}"
    commit = req("POST", "/git/commits",
                 {"message": msg, "tree": tree["sha"], "parents": [loop_ref]}, timeout=120).json()
    req("PATCH", "/git/refs/heads/loop", {"sha": commit["sha"], "force": True})

    verified = ts in req("GET", "/contents/STATUS.md?ref=loop", raw=True).text
    print(json.dumps({"ts": ts, "inbox_sha": inbox_sha[:7], "new_inbox": is_new,
                      "push": "ok", "remote_verified": verified,
                      "ref": commit["sha"][:8]}, ensure_ascii=False), flush=True)


if __name__ == "__main__":
    main()
