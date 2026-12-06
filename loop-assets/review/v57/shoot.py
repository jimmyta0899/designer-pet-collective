import json
from pathlib import Path

from playwright.sync_api import sync_playwright

BASE = "https://thecomplexion.com"
OUT = Path(r"C:\Users\Administrator\WB\2026-11-30-17-38-00\site-loop\loop-assets\review\v57")
OUT.mkdir(parents=True, exist_ok=True)

results = {}


def note(key, ok, extra=""):
    results[key] = {"ok": bool(ok), "detail": extra}
    print(("PASS " if ok else "FAIL ") + key + (" " + extra if extra else ""))


with sync_playwright() as p:
    browser = p.chromium.launch()

    # ---------- desktop ----------
    ctx = browser.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=1)
    page = ctx.new_page()

    page.goto(BASE + "/", wait_until="networkidle")
    page.wait_for_timeout(1200)

    # 1. Christmas banner
    banner = page.locator("text=Free sponge over $89").first
    note("home.banner_text_visible", banner.count() > 0 and banner.is_visible())
    if banner.count() > 0:
        box = banner.bounding_box()
        page.screenshot(path=str(OUT / "v57-home-banner-desktop.png"),
                        clip={"x": 0, "y": 0, "width": 1440, "height": max(90, box["y"] + box["height"] + 20)})

    # 2. exact delivery phrase on homepage
    note("home.delivery_phrase", page.locator("text=Order by Dec 11 for the best chance before Christmas").count() > 0)
    # 3. magnet square
    magnet = page.locator("#magnetic-squares")
    note("home.magnetic_squares", magnet.count() > 0)
    if magnet.count() > 0:
        magnet.first.scroll_into_view_if_needed()
        page.wait_for_timeout(600)
        magnet.first.screenshot(path=str(OUT / "v57-home-magnet-desktop.png"))
    note("home.magnet_sentence", page.locator("text=Square base + ABS + magnet = stable, tip-proof, won't slide").count() > 0)
    note("home.free_shipping_89", page.locator("text=Free shipping on 2+ items over $89").count() > 0)

    # 4. buyer photo sections
    pages = [
        ("volcano-dog-bowl", "volcano"),
        ("landform-magnetic-bowl-set", "set"),
        ("wind-erosion-slow-feeder-dog-bowl", "wind"),
        ("rrl-wool-felt-sponge", "sponge"),
    ]
    for slug, name in pages:
        page.goto(f"{BASE}/products/{slug}/", wait_until="networkidle")
        page.wait_for_timeout(900)
        sec = page.locator("section", has=page.locator("div.micro-label", has_text="Buyer photos from our brands"))
        sec = page.locator("section").filter(has_text="Buyer photos from our brands' Taobao stores").first
        note(f"{name}.buyer_section", sec.count() > 0)
        if sec.count() > 0:
            sec.scroll_into_view_if_needed()
            page.wait_for_timeout(800)
            sec.screenshot(path=str(OUT / f"v57-{name}-buyer-desktop.png"))
            note(f"{name}.buyer_imgs", sec.locator("img").count(), f"imgs={sec.locator('img').count()}")

    # 5. replacement prices on Volcano page
    page.goto(BASE + "/products/volcano-dog-bowl/", wait_until="networkidle")
    page.wait_for_timeout(600)
    page.get_by_text("Replacement").first.scroll_into_view_if_needed()
    page.wait_for_timeout(400)
    note("volcano.price_2499", page.locator("text=$24.99").count() > 0, f"n={page.locator('text=$24.99').count()}")
    note("volcano.price_2999", page.locator("text=$29.99").count() > 0, f"n={page.locator('text=$29.99').count()}")
    # screenshot the block that holds both prices
    block = page.locator("div").filter(has_text="$24.99").filter(has_text="$29.99").last
    block.scroll_into_view_if_needed()
    page.wait_for_timeout(500)
    block.screenshot(path=str(OUT / "v57-volcano-refill-desktop.png"))

    # 6. cart: bowl + sponge -> shipping 9.99, no free shipping
    page.goto(BASE + "/products/volcano-dog-bowl/", wait_until="networkidle")
    page.wait_for_timeout(800)
    add = page.get_by_role("button", name="Add to bag")
    if add.count() == 0:
        add = page.get_by_role("button").filter(has_text="Add")
    add.first.click()
    page.wait_for_timeout(1200)
    page.goto(BASE + "/products/rrl-wool-felt-sponge/", wait_until="networkidle")
    page.wait_for_timeout(800)
    add2 = page.get_by_role("button", name="Add to bag")
    if add2.count() == 0:
        add2 = page.get_by_role("button").filter(has_text="Add")
    add2.first.click()
    page.wait_for_timeout(1200)
    page.goto(BASE + "/cart/", wait_until="networkidle")
    page.wait_for_timeout(1500)
    body = page.inner_text("body")
    note("cart.shipping_999", "$9.99" in body)
    note("cart.no_free", "Free" not in body.split("Shipping")[-1][:200] if "Shipping" in body else True)
    note("cart.threshold_copy", "do not count" in body)
    page.screenshot(path=str(OUT / "v57-cart-bowl-sponge-desktop.png"), full_page=True)

    ctx.close()

    # ---------- mobile ----------
    m = browser.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=2, is_mobile=True)
    mp = m.new_page()
    mp.goto(BASE + "/", wait_until="networkidle")
    mp.wait_for_timeout(1500)
    mb = mp.locator("text=Free sponge over $89").first
    note("mobile.banner_text_visible", mb.count() > 0 and mb.is_visible())
    mp.screenshot(path=str(OUT / "v57-home-banner-mobile.png"))
    mp.goto(BASE + "/products/volcano-dog-bowl/", wait_until="networkidle")
    mp.wait_for_timeout(1000)
    msec = mp.locator("section").filter(has_text="Buyer photos from our brands' Taobao stores").first
    note("mobile.volcano_buyer", msec.count() > 0)
    if msec.count() > 0:
        msec.scroll_into_view_if_needed()
        mp.wait_for_timeout(800)
        msec.screenshot(path=str(OUT / "v57-volcano-buyer-mobile.png"))
    m.close()
    browser.close()

(OUT / "live-check.json").write_text(json.dumps(results, indent=2), encoding="utf-8")
print("TOTAL", len(results), "FAIL", [k for k, v in results.items() if not v["ok"]])
