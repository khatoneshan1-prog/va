"""Open the exported HTML in a fresh offline browser without the source tree."""
from pathlib import Path
import os, sys
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    browser = pw.chromium.launch(
        executable_path=os.environ.get('CHROMIUM', '/usr/bin/chromium'),
        args=['--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--disable-dev-shm-usage'],
    )
    context = browser.new_context(offline=True, viewport={'width': 844, 'height': 390})
    page = context.new_page()
    errors = []
    external = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('console', lambda m: errors.append(m.text[:360]) if m.type == 'error' else None)
    root = Path(sys.argv[1] if len(sys.argv)>1 else 'build-preview/Abandoned-Villa-Preview.html').resolve().as_uri()
    page.on('request', lambda r: external.append(r.url[:120]) if r.url != root and not r.url.startswith(('data:', 'blob:')) else None)
    page.goto(root)
    page.locator('#new').click();page.locator('#begin').click()
    page.wait_for_selector('#skip', timeout=60000)
    page.locator('#skip').click()
    page.wait_for_selector('#hud')
    page.keyboard.press('r')
    page.wait_for_selector('#finder')
    page.wait_for_timeout(800)
    page.keyboard.press('r')
    page.wait_for_function("JSON.parse(localStorage['villa5.tape']).length>0")
    assert not errors, errors
    assert not external, external
    print('passed single-file game offline from file URL, including recording')
    browser.close()
