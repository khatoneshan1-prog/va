"""Follow the dining room route in Nightmare and Hard with enemies and collisions live."""
import os
from pathlib import Path

from playwright.sync_api import sync_playwright

base = Path(__file__).resolve().parents[2] / "scratch"
# A capture can end a run. Every new attempt starts from the gate with the
# same item layout and a different stream for random decisions. Only the
# game's own checkpoints can resume a Hard run. Nightmare has none.
campaign = """([d, stream]) => {
    const random = Math.random
    let seed = stream
    Math.random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
    try { qa.run(1982, d) } finally { Math.random = random }
    try { return walkCampaign('dining', 30, stream) }
    catch (e) {
        if (qa.mode !== 'attack' || !e.message.includes('"why":"Caught"')) throw e
        return { death: qa.stage, details: e.message }
    }
}"""

with sync_playwright() as pw:
    browser = pw.chromium.launch(
        executable_path=os.environ.get("CHROMIUM", "/usr/bin/chromium"),
        args=["--enable-unsafe-swiftshader", "--use-angle=swiftshader", "--disable-dev-shm-usage"],
    )
    page = browser.new_page(
        viewport=dict(width=735, height=370), service_workers="block", has_touch=True, is_mobile=True
    )
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.route("**/game.js", lambda route: route.fulfill(
        path=base / "qa.js", content_type="application/javascript"
    ))
    page.add_init_script('localStorage.setItem("villa5.prefs",JSON.stringify({quality:0,autoTalk:true}))')
    page.goto("http://127.0.0.1:3178")
    page.click("#new")
    page.click("#begin")
    page.wait_for_selector("#skip", timeout=90000)
    page.evaluate('window.requestAnimationFrame=()=>0;document.querySelector("#skip").click()')
    page.evaluate("qa.world.draw=()=>{}")
    for difficulty in (2, 1):
        for stream in (1483, 56, 1, 23, 95, 323, 876, 172, 127, 2907, 901, 5719):
            result = page.evaluate(campaign, [difficulty, stream])
            print(difficulty, stream, result, flush=True)
            if "death" in result:
                continue
            assert result["difficulty"] == difficulty
            assert result["stages"] == list(range(14))
            if difficulty == 2:
                assert result["retryStages"] == []
            break
        else:
            raise AssertionError(f"No successful run on difficulty {difficulty}")
    assert not errors, errors
    browser.close()
