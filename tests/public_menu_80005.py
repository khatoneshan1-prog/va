"""Check production HTML, integrity-bound JS, worker ownership and offline launch."""
import os
from playwright.sync_api import sync_playwright

base = 'https://khatoneshan1-prog.github.io/va/'
url = base + 'preview-8-80005/'
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.environ['CHROMIUM'],
        args=['--enable-unsafe-swiftshader', '--use-angle=swiftshader'])
    ctx = browser.new_context(is_mobile=True, has_touch=True, viewport={'width':844,'height':390}, locale='fa-IR')
    page = ctx.new_page()
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.set_default_timeout(110000)
    for route in (base, base+'preview-8/', url):
        assert page.goto(route).status == 200
        page.wait_for_function('navigator.serviceWorker.controller?.scriptURL===new URL("./sw.js",location.href).href')
        print(route, page.inner_text('#version'), page.evaluate('navigator.serviceWorker.controller.scriptURL'))
    assert page.inner_text('#version') == 'V 8.0 • PREVIEW R4.1 · 80005'
    assert page.get_attribute('html','lang') == 'fa'
    assert page.is_visible('#new')
    entries = page.evaluate("""async () => (await (await caches.open('av8-build-80005-9e027fc87549b4')).keys()).map(r=>r.url)""")
    assert len(entries) == 78 and all(item.startswith(url) for item in entries)
    print(len(entries), 'offline entries. All scoped to', url)
    ctx.set_offline(True)
    response = page.reload()
    assert response.from_service_worker
    page.wait_for_selector('#version.ready')
    assert page.inner_text('#version') == 'V 8.0 • PREVIEW R4.1 · 80005'
    page.tap('#settings')
    page.locator('#panel select').first.select_option('0')
    page.tap('#panel button')
    page.tap('#new')
    page.tap('#begin')
    page.tap('#skip')
    page.wait_for_selector('#hud')
    assert not errors, errors
    print('Offline launch reached the HUD with Persian controls')
    browser.close()
