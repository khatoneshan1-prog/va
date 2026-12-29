"""Exercise both filming choices. Only the final sprint uses continuous movement."""
import json
import os
from pathlib import Path
import subprocess
from tempfile import TemporaryDirectory

from playwright.sync_api import sync_playwright


def run(browser, bundle, base, lang, rate):
    errors = []
    context = browser.new_context(
        viewport={"width": 844, "height": 390},
        is_mobile=True,
        has_touch=True,
        service_workers="block",
    )
    try:
        page = context.new_page()
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.route("**/game.js", lambda route: route.fulfill(
            path=bundle, content_type="application/javascript",
        ))
        prefs = {"quality": 0, "lang": int(lang == "fa")}
        page.add_init_script(
            "localStorage.setItem('villa5.prefs', JSON.stringify(" + json.dumps(prefs) + "))"
        )
        page.goto("http://127.0.0.1:3178/")
        page.locator("#new").click();page.locator("#begin").click()
        page.wait_for_selector("#skip", timeout=90000)
        result = page.evaluate(
            """([base, rate]) => {
                // Use fixed simulation steps. A single synchronous task prevents
                // animation frames from interleaving with interactions.
                document.getElementById('skip').click()
                return window.escapeTest(base, rate)
            }""",
            [base, rate],
        )
        assert page.locator("html").get_attribute("lang") == lang
        assert page.locator("#task").get_attribute("dir") == ("rtl" if lang == "fa" else "ltr")
        assert result["stages"] == list(range(14)), result
        assert not errors, errors
        print(lang, result, flush=True)
    finally:
        context.close()


if __name__ == "__main__":
    with TemporaryDirectory() as output, sync_playwright() as pw:
        bundled = Path(output) / "escape.js"
        subprocess.run(["node", "tests/escape.mjs", str(bundled)], check=True)
        chromium = pw.chromium.launch(
            executable_path=os.environ.get("CHROMIUM", "/usr/bin/chromium"),
            args=["--enable-unsafe-swiftshader", "--use-angle=swiftshader", "--disable-dev-shm-usage"],
        )
        try:
            for location, language in [("salon", "en"), ("dining", "fa")]:
                for hz in [24, 30, 60]:
                    run(chromium, bundled, location, language, hz)
        finally:
            chromium.close()
