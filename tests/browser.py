"""Smoke de navegação no bundle web servido localmente."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
import shutil
from playwright.sync_api import sync_playwright, expect

root = Path(__file__).resolve().parents[1]
server = ThreadingHTTPServer(("127.0.0.1", 0), partial(SimpleHTTPRequestHandler, directory=root / "dist"))
Thread(target=server.serve_forever, daemon=True).start()
try:
    with sync_playwright() as api:
        browser = api.chromium.launch(executable_path=shutil.which("chromium"))
        page = browser.new_page()
        page.goto(f"http://127.0.0.1:{server.server_port}")
        expect(page.get_by_role("alert")).to_contain_text("aplicativo desktop")
        page.get_by_role("navigation").get_by_text("Favoritos").click()
        expect(page.get_by_role("heading", name="Favoritos", exact=True)).to_be_visible()
        page.get_by_role("navigation").get_by_text("Novo projeto").click()
        page.get_by_label("Nome do projeto").fill("Entrevista")
        expect(page.get_by_role("button", name="Criar projeto")).to_be_disabled()
        browser.close()
finally:
    server.shutdown()
    server.server_close()
