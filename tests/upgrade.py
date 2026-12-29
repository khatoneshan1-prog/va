"""Run the real 6.0 -> development update on loopback with an isolated Chrome profile."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import json
import os
import re
import subprocess
import tarfile
import tempfile
import threading

from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
runtime = ["index.html", "style.css", "game.js", "game.webmanifest", "sw.js", "assets"]


def cache_info(folder):
    worker = (folder / "sw.js").read_text()
    cache, files = re.search(r'cacheName="([^"]+)",files=(\[.*?\])', worker).groups()
    return cache, len(json.loads(files))


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=site, **kwargs)

    def do_GET(self):
        if self.path == "/":
            self.send_response(200)
            self.send_header("Content-Type", "text/html")
            self.end_headers()
            self.wfile.write(b"<!doctype html><title>Update observer</title>")
        elif self.path.startswith("/game/"):
            self.path = self.path[len("/game"):]
            super().do_GET()
        else:
            self.send_error(404)

    def log_message(self, *args):
        pass

    def end_headers(self):
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()


def verify(browser, url):
    global site
    ctx = browser.new_context(viewport={"width": 844, "height": 390}, has_touch=True,
                              is_mobile=True, locale="fa-IR")
    errors = []
    ctx.on("page", lambda tab: tab.on("pageerror", lambda exc: errors.append(str(exc))))
    p = ctx.new_page()
    p.set_default_timeout(90000)
    p.goto(url)
    p.wait_for_function("!!navigator.serviceWorker.controller")
    assert "6.0" in p.inner_text("#version")
    assert p.evaluate("caches.keys()") == [old]
    p.tap("#settings")
    p.locator("#panel select").first.select_option("0")
    p.tap("#panel button")
    p.tap("#new")
    p.tap("#skip")
    p.wait_for_selector("#hud")
    # Move to the gate with a live touch, stop, then open it for the second checkpoint.
    joy = p.locator("#joystick").bounding_box()
    x, y = joy["x"] + joy["width"] / 2, joy["y"] + joy["height"] / 2
    session = ctx.new_cdp_session(p)
    def touch(kind, points):
        session.send("Input.dispatchTouchEvent", {"type": kind, "touchPoints": points})
    touch("touchStart", [{"x": x, "y": y, "id": 0}])
    touch("touchMove", [{"x": x, "y": y-38, "id": 0}])
    p.wait_for_function("document.querySelector('#prompt').textContent.length>0")
    touch("touchEnd", [])
    p.tap("#use")
    p.wait_for_function("JSON.parse(localStorage['villa5.game']).stage===1")
    p.tap("#record")
    p.wait_for_selector("#finder")
    p.wait_for_timeout(1500)
    p.tap("#record")
    p.wait_for_function("JSON.parse(localStorage['villa5.tape']).length>0")
    p.tap("#pause")
    before = p.evaluate("JSON.parse(localStorage['villa5.game'])")
    tape = p.evaluate("localStorage['villa5.tape']")
    assert before["stage"] == 1 and tape
    backup = p.evaluate("localStorage['villa5.backup']")
    assert json.loads(backup)["stage"] == 0
    print("6.0 opened the gate, saved a backup and made a recording", flush=True)
    site = root
    p.evaluate("navigator.serviceWorker.ready.then(r=>r.update()).then(()=>true)")
    p.wait_for_function("navigator.serviceWorker.ready.then(r=>r.waiting?.state==='installed')")
    assert "6.0" in p.inner_text("#version")
    assert set(p.evaluate("caches.keys()")) == {old, new}
    print("8.0 waited for the open 6.0 tab to close", flush=True)
    # Keep this context alive without any document controlled by the game worker.
    q = ctx.new_page()
    q.set_default_timeout(90000)
    observer = ctx.new_page()
    observer.goto(url.replace("/game/", "/"), wait_until="domcontentloaded")
    p.close()
    # Wait for the new worker to claim the same scope before going offline.
    # An uncontrolled sibling document can observe registration changes.
    observer.wait_for_function("navigator.serviceWorker.getRegistration('/game/').then(r=>r?.active?.state==='activated'&&!r.waiting)")
    observer.close()
    ctx.set_offline(True)
    q.goto(url)
    q.wait_for_function("!!navigator.serviceWorker.controller")
    q.wait_for_function("caches.keys().then(a=>a.length===1)")
    assert q.evaluate("caches.keys()") == [new]
    assert q.evaluate("name=>caches.open(name).then(c=>c.keys()).then(k=>k.length)", new) == count
    assert "8.0" in q.inner_text("#version")
    assert q.evaluate("document.documentElement.lang") == "fa"
    assert q.evaluate("JSON.parse(localStorage['villa5.prefs']).quality") == 0
    assert q.evaluate("JSON.parse(localStorage['villa5.game'])") == before
    q.tap("#continue")
    q.wait_for_selector("#hud")
    assert q.evaluate("JSON.parse(localStorage['villa5.game']).stage") == 1
    assert q.evaluate("localStorage['villa5.tape']") == tape
    assert q.evaluate("localStorage['villa5.backup']") == backup
    assert q.evaluate("JSON.parse(localStorage['villa5.game']).doors") == before["doors"]
    q.tap("#bag")
    q.tap("#panel button")
    q.wait_for_selector("#replay")
    q.wait_for_function("document.querySelector('#replay img').naturalWidth===320")
    assert not errors, errors
    print("8.0 resumed offline with Persian, quality, checkpoint and playable 6.0 footage", flush=True)
    ctx.close()


with tempfile.TemporaryDirectory() as directory:
    site = Path(directory)
    archive = site / "base.tar"
    subprocess.run(["git", "archive", "--output", str(archive), "v6.0.0", *runtime],
                   cwd=root, check=True)
    with tarfile.open(archive) as tar:
        tar.extractall(path=site, filter="data")
    old, _ = cache_info(site)
    new, count = cache_info(root)
    assert new != old
    with ThreadingHTTPServer(("127.0.0.1", 0), Handler) as server, sync_playwright() as pw:
        threading.Thread(target=server.serve_forever, daemon=True).start()
        chrome = pw.chromium.launch(executable_path=os.environ.get("CHROMIUM", "/usr/bin/chromium"),
                                   args=["--enable-unsafe-swiftshader", "--use-angle=swiftshader",
                                         "--disable-dev-shm-usage"])
        try:
            verify(chrome, "http://127.0.0.1:%d/game/" % server.server_port)
        finally:
            chrome.close()
            server.shutdown()
