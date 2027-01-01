"""Replay an existing 8.0 game after installing R4.1 over an earlier Pages worker.

Pass the exported preview-8 directory. The isolated browser sees both builds
at the same URL, with an observer outside the worker's scope.
"""
import json
import os
from pathlib import Path
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import subprocess
import sys
import tarfile
import tempfile
import threading
from playwright.sync_api import sync_playwright
from worker_wait import wait_activated, wait_installed

repo = Path(__file__).resolve().parents[1]
new = Path(sys.argv[1]).resolve()
baselines = {
    'original': '42537f7c0e5779b8c5e2e4b205f4b8c1e0467794',
    '--r2': '7961a9d5ccbc1da713c3a404984391626f2e07af',
    '--r3': '2e537c74ce148648d9397fbea7ba147c177c7e0a',
    '--r4': '05b910808e63308f5e56eb2c3d91ffe3dd7a2274',
}
source = sys.argv[2] if len(sys.argv)>2 else 'original'
previous = baselines[source]
has_room = source != 'original'

class Preview(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=site, **kwargs)

    def do_GET(self):
        if self.path == '/':
            self.send_response(200)
            self.send_header('Content-Type', 'text/html')
            self.end_headers()
            self.wfile.write(b'<title>Outside the game</title>')
        elif self.path.startswith('/va/preview-8/'):
            self.path = self.path[len('/va/preview-8'):]
            super().do_GET()
        else:
            self.send_error(404)

    def log_message(self, *args):
        pass

    def end_headers(self):
        self.send_header('Cache-Control','no-cache')
        super().end_headers()


def verify(browser, url):
    global site
    ctx = browser.new_context(viewport={'width':568,'height':304}, has_touch=True,
                              is_mobile=True, locale='fa-IR')
    ctx.set_default_timeout(210000)
    errors = []
    ctx.on('page',lambda tab: tab.on('pageerror',lambda exc:errors.append(str(exc))))
    observer = ctx.new_page()
    observer.goto(url)
    p = ctx.new_page()
    p.goto(url+'va/preview-8/')
    p.wait_for_function('!!navigator.serviceWorker.controller')
    version = p.inner_text('#version')
    assert '8.0' in version and 'R4.1' not in version
    for suffix in ('R2','R3','R4'):
        assert (suffix in version) == (source=='--'+suffix.lower())
    p.tap('#settings')
    p.locator('#panel select').first.select_option('0')
    p.tap('#panel button')
    p.tap('#new')
    p.tap('#begin')
    p.wait_for_selector('#skip')
    p.evaluate("document.querySelector('#skip').click()")
    p.wait_for_selector('#hud')
    p.evaluate("document.querySelector('#record').click()")
    p.wait_for_selector('#finder')
    p.wait_for_timeout(1200)
    p.evaluate("document.querySelector('#record').click()")
    p.wait_for_function("JSON.parse(localStorage['av8-preview.tape']).length>0")
    p.evaluate("document.querySelector('#pause').click()")
    before = p.evaluate("JSON.parse(localStorage['av8-preview.game'])")
    tape = p.evaluate("localStorage['av8-preview.tape']")
    assert before['stage']==0 and ('broadcast' in before)==has_room and ('room' in before)==has_room
    print('Previous preview paused with a real recording and checkpoint',flush=True)
    site = new
    p.evaluate('navigator.serviceWorker.ready.then(r=>r.update()).then(()=>true)')
    wait_installed(p)
    assert p.inner_text('#version') == version
    # A cache can exist with zero entries while addAll is in progress.
    worker = (new/'sw.js').read_text()
    target = json.JSONDecoder().raw_decode(worker.split('cacheName=')[1])[0]
    count = len(json.JSONDecoder().raw_decode(worker.split('files=')[1])[0])
    assert len(p.evaluate('caches.keys()')) == 2
    assert p.evaluate("async k => (await (await caches.open(k)).keys()).length",target) == count
    print('R4.1 is installed and waiting with', count, 'entries', flush=True)
    p.close()
    wait_activated(observer, '/va/preview-8/', target)
    ctx.set_offline(True)
    q = ctx.new_page()
    q.goto(url+'va/preview-8/')
    assert 'PREVIEW R4.1' in q.inner_text('#version')
    assert q.evaluate('caches.keys()') == [target]
    assert q.evaluate("JSON.parse(localStorage['av8-preview.game'])") == before
    assert q.evaluate("JSON.parse(localStorage['av8-preview.prefs']).quality") == 0
    assert q.get_attribute('html','lang')=='fa'
    print('R4.1 loaded offline and found the checkpoint', flush=True)
    q.tap('#continue')
    q.wait_for_selector('#hud')
    after = q.evaluate("JSON.parse(localStorage['av8-preview.game'])")
    assert all(after[k] == before[k] for k in ('stage','doors','name','seed','items','notes'))
    assert len(after['room']['bodies'])==11 and after['broadcast']['audience']>=3900
    if has_room:
        assert after['broadcast']['queue']==before['broadcast']['queue']
        assert after['room']['bodies']==before['room']['bodies']
    assert q.evaluate("localStorage['av8-preview.tape']")==tape
    q.evaluate("document.querySelector('#bag').click()")
    q.evaluate("document.querySelector('#panel button').click()")
    q.wait_for_function("document.querySelector('#replay img')?.naturalWidth===320")
    assert not errors, errors
    print('R4.1 resumed offline with the same seed, inventory, doors and Persian settings and decoded the previous tape')
    ctx.close()

with tempfile.TemporaryDirectory() as folder, sync_playwright() as pw:
    old = Path(folder)
    archive = old/'baseline.tar'
    subprocess.run(['git','archive','--output',str(archive),previous,'preview-8'],cwd=repo,check=True)
    with tarfile.open(archive) as src:
        src.extractall(old,filter='data')
    site = old/'preview-8'
    with ThreadingHTTPServer(('127.0.0.1',0),Preview) as server:
        threading.Thread(target=server.serve_forever,daemon=True).start()
        b = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'),
                               args=['--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage'])
        try:
            verify(b,f'http://127.0.0.1:{server.server_port}/')
        finally:
            b.close()
            server.shutdown()
