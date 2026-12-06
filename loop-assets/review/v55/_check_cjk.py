import re
from pathlib import Path

root = Path(r"C:\Users\Administrator\WB\2026-11-30-17-38-00\site-source\out")
cjk = re.compile(r"[\u4e00-\u9fff\u3400-\u4dbf\u3040-\u30ff]")
hits = []
for p in root.rglob("*.html"):
    t = p.read_text(encoding="utf-8", errors="ignore")
    for m in cjk.finditer(t):
        hits.append((p.relative_to(root).as_posix(), m.group(0)))
        break
print("html files:", len(list(root.rglob('*.html'))))
print("files with CJK:", len(hits))
for h in hits[:10]:
    print(h)
imgs = sorted((root / "reviews").glob("*.webp"))
print("review images in out:", len(imgs))
