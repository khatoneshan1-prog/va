"""Use the published game files without QA hooks. Exercise a timing session in both languages."""
import functools
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
import sys
import threading
from playwright.sync_api import sync_playwright

root = Path(sys.argv[1]).resolve()
out = Path(__file__).resolve().parents[2] / 'scratch' / 'timings'
if len(sys.argv) > 2:
    out = Path(sys.argv[2]).resolve()
out.mkdir(parents=True, exist_ok=True)

class Local(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def exercise(browser, url, lang):
    errors = []
    screen = {'width': 736, 'height': 344}
    page = browser.new_page(viewport=screen, is_mobile=True, has_touch=True, locale=lang,
                            service_workers='block')
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.set_default_timeout(210000)
    page.goto(url)
    assert 'PREVIEW R4.1' in page.inner_text('#version')
    assert page.get_attribute('html', 'lang') == lang[:2]
    page.tap('#settings')
    page.locator('#panel select').first.select_option('0')
    options = page.locator('#panel input[type=checkbox]')
    # Exercise fixed and adaptive resolution. Frame timing can change the
    # latter, so compare against the real canvas instead of the CSS viewport.
    if lang == 'en-US':
        options.nth(-2).uncheck()
    options.last.check()
    page.tap('#panel button')
    assert page.evaluate('JSON.parse(localStorage["av8-preview.prefs"]).stats')
    assert page.evaluate('JSON.parse(localStorage["av8-preview.prefs"]).adaptive') == (lang == 'fa-IR')
    print(lang, 'starting', flush=True)
    page.tap('#new')
    page.tap('#begin')
    page.wait_for_selector('#skip')
    page.tap('#skip')
    page.wait_for_selector('#hud')
    page.wait_for_function('document.querySelector("#stats").textContent.includes("FPS")')
    print(lang, 'touch controls', flush=True)
    initial = page.evaluate('document.querySelector("#lamp").classList.contains("on")')
    for target in (not initial, initial):
        page.tap('#lamp')
        page.wait_for_function('on => document.querySelector("#lamp").classList.contains("on") === on', arg=target)
    page.tap('#pause')
    details = page.locator('#panel .timings')
    details.locator('summary').tap()
    readout = details.inner_text()
    print(lang, readout, flush=True)
    w, h = page.locator('#view').evaluate('el => [el.width, el.height]')
    assert 'FPS' in readout and f'{w} × {h}' in readout
    if lang == 'en-US':
        assert (w, h) == (736, 344)
    else:
        assert 441 <= w <= 736 and 206 <= h <= 344 and abs(w * 344 - h * 736) <= 736
    assert details.locator('bdi').count() == 4 and details.locator('bdi').last.inner_text().endswith('ms')
    assert page.evaluate("""() => {
        const panel = document.querySelector('#panel')
        return panel.scrollWidth <= panel.clientWidth + 1 &&
          document.querySelector('details').open && !window.qa
    }""")
    details.scroll_into_view_if_needed()
    page.screenshot(path=out / (lang + '.jpg'), quality=96)
    page.set_viewport_size(dict(width=344, height=736))
    page.wait_for_function("document.documentElement.classList.contains('portrait')")
    page.set_viewport_size(screen)
    page.wait_for_function("!document.documentElement.classList.contains('portrait')")
    page.tap('#panel > button:first-of-type')
    page.wait_for_selector('#hud')
    page.wait_for_function('document.querySelector("#stats").textContent.includes("FPS")')
    assert not errors, errors
    print(lang, 'rotated and resumed', flush=True)
    page.close()


with ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Local, directory=str(root))) as server:
    threading.Thread(target=server.serve_forever, daemon=True).start()
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM', '/usr/bin/chromium'),
                                     args=['--enable-unsafe-swiftshader', '--use-angle=swiftshader',
                                           '--disable-dev-shm-usage'])
        try:
            for locale in ('fa-IR', 'en-US'):
                exercise(browser, f'http://127.0.0.1:{server.server_port}/', locale)
        finally:
            browser.close()
            server.shutdown()
