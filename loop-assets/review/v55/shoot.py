import json
from pathlib import Path

from playwright.sync_api import sync_playwright

BASE = "http://127.0.0.1:8901"
OUT = Path(r"C:\Users\Administrator\WB\2026-11-30-17-38-00\site-loop\loop-assets\review\v55")
OUT.mkdir(parents=True, exist_ok=True)


def shoot(page, path, name, full=False):
    page.goto(BASE + path, wait_until="networkidle")
    page.wait_for_timeout(700)
    page.screenshot(path=str(OUT / f"{name}.png"), full_page=full)
    print("ok", name)


with sync_playwright() as p:
    browser = p.chromium.launch()

    # Desktop — buyer photo section on each page it lands on
    ctx = browser.new_context(viewport={"width": 1280, "height": 900}, device_scale_factor=1)
    page = ctx.new_page()
    targets = [
        ("volcano-dog-bowl", "buyer-volcano"),
        ("landform-magnetic-bowl-set", "buyer-set"),
        ("wind-erosion-slow-feeder-dog-bowl", "buyer-wind"),
        ("rrl-wool-felt-sponge", "buyer-sponge"),
    ]
    for slug, name in targets:
        page.goto(f"{BASE}/products/{slug}/", wait_until="networkidle")
        page.wait_for_timeout(400)
        el = page.locator("section", has=page.get_by_role("heading", name="Buyer photos from our brands' Taobao stores")).first
        el.scroll_into_view_if_needed()
        page.wait_for_timeout(500)
        el.screenshot(path=str(OUT / f"{name}-desktop.png"))
        print("ok", name)

    # Magnet how-it-works
    page.goto(f"{BASE}/products/volcano-dog-bowl/", wait_until="networkidle")
    el = page.locator("section", has=page.get_by_role("heading", name="Square base, one system.")).first
    el.scroll_into_view_if_needed()
    page.wait_for_timeout(400)
    el.screenshot(path=str(OUT / "magnet-howitworks-desktop.png"))
    print("ok magnet")

    # Mobile — buyer section on volcano
    mob = browser.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=2,
                              is_mobile=True, has_touch=True)
    mp = mob.new_page()
    mp.goto(f"{BASE}/products/volcano-dog-bowl/", wait_until="networkidle")
    el = mp.locator("section", has=mp.get_by_role("heading", name="Buyer photos from our brands' Taobao stores")).first
    el.scroll_into_view_if_needed()
    mp.wait_for_timeout(600)
    el.screenshot(path=str(OUT / "buyer-volcano-mobile.png"))
    print("ok buyer mobile")

    # Cart test: bowl + sponge should not clear $89
    page.goto(f"{BASE}/products/volcano-dog-bowl/", wait_until="networkidle")
    page.get_by_role("button", name="Add to Bag").first.click()
    page.wait_for_timeout(400)
    page.goto(f"{BASE}/products/rrl-wool-felt-sponge/", wait_until="networkidle")
    page.get_by_role("button", name="Add to Bag").first.click()
    page.wait_for_timeout(400)
    page.goto(f"{BASE}/cart/", wait_until="networkidle")
    page.wait_for_timeout(900)
    page.screenshot(path=str(OUT / "cart-bowl-sponge-desktop.png"), full_page=True)
    body = page.inner_text("body")
    Path(OUT / "cart-bowl-sponge.txt").write_text(body, encoding="utf-8")
    print("cart text len", len(body))

    browser.close()
