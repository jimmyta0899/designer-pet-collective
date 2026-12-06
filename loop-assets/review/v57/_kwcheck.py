import re, os, html

base = r"c:/Users/Administrator/WB/2026-11-30-17-38-00/site-source/out"
rows = [
    ("crystal dog collar", "products/european-crystal-dog-collar"),
    ("crystal dog harness", "products/european-crystal-dog-harness"),
    ("magnetic modular dog bowl", "products/landform-magnetic-bowl-set"),
    ("slow feeder cat bowl", "products/lake-slow-feeder-cat-bowl"),
    ("whisker-friendly bowl", "products/lake-slow-feeder-cat-bowl"),
    ("tip-proof dog bowl", "products/volcano-dog-bowl"),
    ("matching dog and owner outfits", "products/matching-dog-and-owner-tee"),
    ("PETA-certified dog collar", "products/european-crystal-dog-collar"),
    ("PETA-certified dog collar (brand page line)", "brands/mmchokk"),
    ("designer dog bowl", "collections/designer-dog-bowls"),
]


def clean(s):
    s = re.sub(r"<[^>]+>", "", s)
    s = html.unescape(s).replace("<!-- -->", "")
    return " ".join(s.split())


for kw, path in rows:
    h = open(os.path.join(base, path, "index.html"), encoding="utf-8").read()
    title = clean(re.search(r"<title>(.*?)</title>", h, re.S).group(1))
    desc = clean(re.search(r'<meta name="description" content="(.*?)"', h, re.S).group(1))
    h1s = [clean(x) for x in re.findall(r"<h1[^>]*>(.*?)</h1>", h, re.S)]
    low = (title + " || " + desc + " || " + " ".join(h1s)).lower()
    kwl = kw.split(" (")[0].lower()
    print(f"[{kw}] {path}")
    print(f"   kw_in={kwl in low}  title({len(title)})={title}")
    print(f"   meta({len(desc)})={desc}")
    print(f"   h1_count={len(h1s)} h1={h1s}")
