"""Renders the résumé PDFs (and optional screenshots) with headless Chrome.
Usage, from the repo root: python3 src/render.py [--shots]
"""
import pathlib
import sys
import http.server
import threading
import functools
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
PRINT = ROOT / "src" / ".print"
FILES = ["Diego_Pereira_CV_EN", "Diego_Pereira_Curriculo_PT"]

handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(ROOT))
handler.log_message = lambda *a: None
srv = http.server.ThreadingHTTPServer(("127.0.0.1", 8765), handler)
threading.Thread(target=srv.serve_forever, daemon=True).start()

with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    pg = b.new_page()
    for f in FILES:
        pg.goto(f"http://127.0.0.1:8765/src/.print/{f}.html")
        pg.evaluate("document.fonts.ready")
        pg.pdf(path=str(ROOT / "cv" / f"{f}.pdf"), format="A4", print_background=True, prefer_css_page_size=True)
    if "--shots" in sys.argv:
        out = ROOT / "src" / ".shots"
        out.mkdir(exist_ok=True)
        for name, url, w, scheme in [
            ("en-desktop", "/", 1366, "light"),
            ("pt-desktop", "/pt/", 1366, "light"),
            ("en-dark", "/", 1366, "dark"),
            ("en-mobile", "/", 390, "light"),
        ]:
            ctx = b.new_context(viewport={"width": w, "height": 900}, color_scheme=scheme, reduced_motion="reduce")
            page = ctx.new_page()
            page.goto("http://127.0.0.1:8765" + url)
            page.evaluate("document.fonts.ready")
            page.screenshot(path=str(out / f"{name}.png"), full_page=True)
            ctx.close()
    b.close()
srv.shutdown()
print("rendered")
