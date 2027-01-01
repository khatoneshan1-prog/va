"""Capture four fabric interactions and test both shelters after a dining impact.

Run node tests/playthrough.mjs and serve the project root on localhost port 3178.
Only this instrumented page can move the camera independently of the player.
"""
import base64
import os
from pathlib import Path

from playwright.sync_api import sync_playwright

scratch = Path(__file__).resolve().parents[2] / "scratch"
shots = scratch / "contact"
shots.mkdir(parents=True, exist_ok=True)

# Observer position, framing target and a reachable point of contact.
poses = {
    "bath": ([-7.86, 5.05, -1.43], [-9.62, 4.91, -0.21], [-9.21, 3.6, -0.49]),
    "towels": ([-6.56, 1.46, 0.23], [-7.26, 1.17, 1.7], [-7.51, 0, 1.36]),
    "curtain": ([9.47, 1.46, 6.62], [9.69, 1.32, 8.65], [10.32, 0, 8.41]),
    "blanket": ([-6.98, 4.73, 4.08], [-8.97, 4.15, 5.29], [-7.82, 3.6, 5.31]),
}

with sync_playwright() as pw:
    browser = pw.chromium.launch(
        executable_path=os.environ.get("CHROMIUM", "/usr/bin/chromium"),
        args=["--enable-unsafe-swiftshader", "--use-angle=swiftshader", "--disable-dev-shm-usage"],
    )
    page = browser.new_page(viewport={"width": 678, "height": 334}, service_workers="block",
                            has_touch=True, is_mobile=True)
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("console", lambda m: errors.append(m.text[:600]) if m.type == "error" else None)
    page.route("**/game.js", lambda r: r.fulfill(path=scratch / "qa.js", content_type="application/javascript"))
    ev = page.evaluate
    page.add_init_script("""localStorage.setItem("villa5.prefs",
        JSON.stringify({quality:0,adaptive:false,autoTalk:true}))""")
    page.set_default_timeout(360000)
    page.goto("http://127.0.0.1:3178")
    page.click("#new")
    page.click("#begin")
    page.wait_for_selector("#skip")
    ev("""window.requestAnimationFrame=()=>0
          window.w=qa.world
          window.draw=w.draw
          w.draw=()=>{}
          document.querySelector("#skip").click()
          qa.stageSet(4)
          qa.settle()""")

    def shot(name, cam, look):
        data = ev("""([cam,look])=>{
            w.friend.root.visible=false
            w.camera.position.set(...cam)
            w.camera.lookAt(...look)
            draw(17,.016,.72,false,.58,false)
            const canvas = document.querySelector('#view')
            if (canvas.getContext('webgl2').getError()) throw Error('WebGL error')
            return canvas.toDataURL('image/jpeg',.97).split(',')[1]
        }""", [cam, look])
        (shots / f"{name}.jpg").write_bytes(base64.b64decode(data))
        print(name, ev("[qa.stage,qa.mode,qa.world.profile.calls]"), flush=True)
        assert not errors, errors

    for name, (cam, look, brush) in poses.items():
        ev("qa.pose(0,0,5.76,0,0);qa.stepScene(85)")
        shot(name + "-1-still", cam, look)
        assert ev("([x,y,z])=> !w.layout.hit(x,z,y,.235)", brush), name
        ev("([x,y,z])=>{qa.pose(x,y,z,0,0);qa.stepScene(12)}", brush)
        shot(name + "-2-brush", cam, look)

    ev("qa.pose(7.48,0,4.22,Math.PI,0);qa.stepScene(3)")
    cam, look = [9.7, 1.67, 3.06], [7.22, 0.62, 5.67]
    shot("impact-1-setting", cam, look)
    page.keyboard.down("Shift")
    page.keyboard.down("w")
    ev("qa.stepScene(4)")
    page.keyboard.up("w")
    page.keyboard.up("Shift")
    for i, (frames, name) in enumerate([(3, "moving"), (9, "falling"), (49, "rest")], 2):
        ev("n=>qa.stepScene(n)", frames)
        shot(f"impact-{i}-{name}", cam, look)
    print("Table and breakage", ev("[w.dining.root.position.toArray(),w.dishes.filter(d=>d.broken).length]"))
    assert ev("w.dining.root.position.z>w.dining.origin.z && w.dishes.some(d=>d.broken)")
    indices = ev("""w.items.filter(a=>a.hide)
        .map((a,i)=>a.block===w.dining.collider?i:-1).filter(i=>i>=0)""")
    assert len(indices) == 2
    for index in indices:
        assert ev("i=>qa.hideAt(i)", index)
        ev("qa.finishHide();qa.stepScene(10)")
        assert ev("qa.shelter==='table'")
        ev("qa.use();qa.finishHide();qa.stepScene(25)")
        assert ev("!qa.shelter && !w.layout.hit(qa.player.x,qa.player.z,qa.player.y)")
        print("Shelter", index, "clear")
    assert not errors, errors
    browser.close()
