import http.server
import socketserver
import threading
from functools import partial
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = r"c:/Users/Administrator/WB/2026-11-30-17-38-00/site-source/out"
OUT = Path(r"C:\Users\Administrator\WB\2026-11-30-17-38-00\site-loop\loop-assets\review\v57")
OUT.mkdir(parents=True, exist_ok=True)
PORT = 8902


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


handler = partial(Quiet, directory=ROOT)
httpd = socketserver.TCPServer(("127.0.0.1", PORT), handler)
threading.Thread(target=httpd.serve_forever, daemon=True).start()

shots = [
    ("/products/european-crystal-dog-collar/", "v57-kw-collar-crystal-dog-collar"),
    ("/products/european-crystal-dog-harness/", "v57-kw-harness-crystal-dog-harness"),
    ("/products/landform-magnetic-bowl-set/", "v57-kw-set-magnetic-modular-dog-bowl"),
    ("/products/lake-slow-feeder-cat-bowl/", "v57-kw-lake-slow-feeder-cat-bowl"),
    ("/products/volcano-dog-bowl/", "v57-kw-volcano-tip-proof-dog-bowl"),
    ("/products/matching-dog-and-owner-tee/", "v57-kw-tee-matching-dog-and-owner-outfits"),
    ("/collections/designer-dog-bowls/", "v57-kw-collection-designer-dog-bowl"),
]

with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(viewport={"width": 1440, "height": 900})
    page = ctx.new_page()
    for path, name in shots:
        page.goto(f"http://127.0.0.1:{PORT}{path}", wait_until="networkidle")
        page.wait_for_timeout(700)
        h1 = page.locator("h1").first
        box = h1.bounding_box()
        page.screenshot(path=str(OUT / f"{name}.png"),
                        clip={"x": 0, "y": max(0, box["y"] - 90), "width": 1440, "height": min(760, box["height"] + 260)})
        print("shot", name, "| H1:", h1.inner_text().strip())
    ctx.close()

    # brand page line
    ctx2 = b.new_context(viewport={"width": 1440, "height": 1000})
    p2 = ctx2.new_page()
    p2.goto(f"http://127.0.0.1:{PORT}/brands/mmchokk/", wait_until="networkidle")
    p2.wait_for_timeout(700)
    line = p2.get_by_text("The European Crystal Collar is a PETA-certified dog collar").first
    line.scroll_into_view_if_needed()
    p2.wait_for_timeout(500)
    p2.screenshot(path=str(OUT / "v57-kw-brand-peta-certified-dog-collar.png"),
                  clip={"x": 0, "y": max(0, line.bounding_box()["y"] - 120), "width": 1440, "height": 320})
    print("shot brand line")
    ctx2.close()

    # set page buyer section after R04 removal
    ctx3 = b.new_context(viewport={"width": 1440, "height": 900})
    p3 = ctx3.new_page()
    p3.goto(f"http://127.0.0.1:{PORT}/products/landform-magnetic-bowl-set/", wait_until="networkidle")
    p3.wait_for_timeout(700)
    sec = p3.locator("section").filter(has_text="Buyer photos from our brands' Taobao stores").first
    sec.scroll_into_view_if_needed()
    p3.wait_for_timeout(600)
    sec.screenshot(path=str(OUT / "v57-set-buyer-r04-removed.png"))
    print("shot set buyer, imgs:", sec.locator("img").count())
    ctx3.close()
    b.close()

httpd.shutdown()
