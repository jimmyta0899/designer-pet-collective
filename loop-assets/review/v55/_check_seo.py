import re
from pathlib import Path

root = Path(r"C:\Users\Administrator\WB\2026-11-30-17-38-00\site-source\out")
pages = [
    "wind-erosion-slow-feeder-dog-bowl", "giant-rock-cat-bowl", "volcano-dog-bowl",
    "lake-slow-feeder-cat-bowl", "landform-magnetic-bowl-set",
    "european-crystal-dog-collar", "european-crystal-dog-harness",
]
for slug in pages:
    t = (root / "products" / slug / "index.html").read_text(encoding="utf-8")
    title = re.search(r"<title>(.*?)</title>", t).group(1)
    desc = re.search(r'<meta name="description" content="(.*?)"', t).group(1)
    h1s = re.findall(r"<h1[^>]*>(.*?)</h1>", t)
    magnet = "How it works" in t
    print(f"{slug:38s} title={len(title):3d} desc={len(desc):3d} h1s={len(h1s)} magnet={magnet}")
