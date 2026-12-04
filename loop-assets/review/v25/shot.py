import os, threading, functools, http.server, socketserver, json
from playwright.sync_api import sync_playwright

OUT = r"C:/Users/Administrator/WB/2026-11-30-17-38-00/site-source/out"
DEST = r"C:/Users/Administrator/WB/2026-11-30-17-38-00/site-loop/loop-assets/review/v25"
PORT = 4325
BASE = f"http://127.0.0.1:{PORT}"

Handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=OUT)
httpd = socketserver.ThreadingTCPServer(("127.0.0.1", PORT), Handler)
httpd.daemon_threads = True
threading.Thread(target=httpd.serve_forever, daemon=True).start()

os.makedirs(DEST, exist_ok=True)

def shot(page, selector, name, full=False):
    page.add_style_tag(content="header{display:none!important}")
    loc = page.locator(selector).first
    loc.wait_for(state="visible", timeout=15000)
    loc.scroll_into_view_if_needed()
    page.wait_for_timeout(300)
    path = os.path.join(DEST, name)
    loc.screenshot(path=path)
    print("SHOT", name, os.path.getsize(path))

with sync_playwright() as p:
    browser = p.chromium.launch()
    ctx = browser.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=2)
    page = ctx.new_page()
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))

    # 1 home banner + 2 home gifting section
    page.goto(BASE + "/", wait_until="networkidle")
    shot(page, "#christmas-announcement", "v25-1-home-banner.png")
    shot(page, "#christmas-gifts", "v25-2-home-gift-tiers.png")
    print("BANNER", page.locator("#christmas-announcement").inner_text().replace("\n", " | "))

    # 4 product page gift note
    page.goto(BASE + "/products/wind-erosion-slow-feeder-dog-bowl/", wait_until="networkidle")
    shot(page, "#christmas-gift-note", "v25-4-product-gift-note.png")
    print("PRODUCT_NOTE", page.locator("#christmas-gift-note").inner_text().replace("\n", " | "))

    # cart: seed 44.99 + 2 x 79.99 = 204.97 -> top tier
    page.goto(BASE + "/", wait_until="domcontentloaded")
    page.evaluate("""localStorage.setItem('tc-cart', JSON.stringify([
        {slug:'wind-erosion-slow-feeder-dog-bowl', qty:1},
        {slug:'european-crystal-dog-collar', qty:2}
    ]))""")
    page.goto(BASE + "/cart/", wait_until="networkidle")
    shot(page, "#christmas-gifts", "v25-3-cart-gift-panel.png")
    print("CART_PANEL", page.locator("#christmas-gifts").inner_text().replace("\n", " | "))

    # 5 checkout card message
    page.goto(BASE + "/checkout/", wait_until="networkidle")
    shot(page, "#christmas-card-message", "v25-5-checkout-card-field.png")
    print("CHECKOUT_FIELD", page.locator("#christmas-card-message").inner_text().replace("\n", " | "))

    # 6 gift guide full page + 7 delivery copy block
    page.goto(BASE + "/pages/gift-guide/", wait_until="networkidle")
    page.add_style_tag(content="header{display:none!important}")
    page.screenshot(path=os.path.join(DEST, "v25-6-gift-guide.png"), full_page=True)
    print("SHOT v25-6-gift-guide.png", os.path.getsize(os.path.join(DEST, "v25-6-gift-guide.png")))
    gifts = page.locator("section", has_text="Gifts with your order").first
    gifts.wait_for(state="visible")
    gifts.scroll_into_view_if_needed()
    page.wait_for_timeout(300)
    gifts.screenshot(path=os.path.join(DEST, "v25-7-delivery-copy.png"))
    print("SHOT v25-7-delivery-copy.png", os.path.getsize(os.path.join(DEST, "v25-7-delivery-copy.png")))
    print("GUIDE_H1", page.locator("h1").first.inner_text())
    print("GUIDE_PERSONAS", page.locator("h2").all_inner_texts())
    print("DELIVERY", gifts.inner_text().replace("\n", " | "))

    print("PAGEERRORS", json.dumps(errors))
    browser.close()

httpd.shutdown()
