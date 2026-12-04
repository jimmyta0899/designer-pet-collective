import threading, functools, http.server, socketserver
from playwright.sync_api import sync_playwright

OUT = r"C:/Users/Administrator/WB/2026-11-30-17-38-00/site-source/out"
PORT = 4326
Handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=OUT)
httpd = socketserver.ThreadingTCPServer(("127.0.0.1", PORT), Handler)
httpd.daemon_threads = True
threading.Thread(target=httpd.serve_forever, daemon=True).start()

with sync_playwright() as p:
    b = p.chromium.launch()
    c = b.new_context(viewport={"width": 390, "height": 844})
    pg = c.new_page()
    pg.goto(f"http://127.0.0.1:{PORT}/", wait_until="domcontentloaded")
    pg.evaluate("""localStorage.setItem('tc-cart', JSON.stringify([
        {slug:'wind-erosion-slow-feeder-dog-bowl',qty:1},
        {slug:'european-crystal-dog-collar',qty:2}]))""")
    for path in ["/cart/", "/checkout/", "/products/wind-erosion-slow-feeder-dog-bowl/"]:
        pg.goto(f"http://127.0.0.1:{PORT}{path}", wait_until="networkidle")
        print(path, "inner/scrollW/bodyW", pg.evaluate("[innerWidth, document.documentElement.scrollWidth, document.body.scrollWidth]"))
        print("  main", pg.evaluate("""(()=>{const m=document.querySelector('main')||document.body;const s=getComputedStyle(m);return [m.getBoundingClientRect().width, s.paddingLeft, s.paddingRight]})()"""))
    pg.goto(f"http://127.0.0.1:{PORT}/checkout/", wait_until="networkidle")
    print("field", pg.locator("#christmas-card-message").evaluate("e=>[e.getBoundingClientRect().x,e.getBoundingClientRect().width,e.scrollWidth]"))
    print("textarea", pg.locator("textarea").evaluate("e=>[e.getBoundingClientRect().x,e.getBoundingClientRect().width,e.scrollWidth]"))
    b.close()
httpd.shutdown()
