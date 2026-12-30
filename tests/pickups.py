"""Use every possible item in every eligible drawer, then check audio interruption recovery."""
import json
import os
from pathlib import Path
import subprocess

from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
# Use real seeds for each slot, including middle and bottom drawers. The separate
# walking test verifies approaches. Here the camera is placed at a valid angle.
cases = json.loads(subprocess.check_output(["node", "--input-type=module", "-e", """
import { generate, itemAt } from './src/runs.js'
const found = new Map()
for (let seed=0; seed<18000 && found.size<75; seed++) {
    const run=generate(seed,2)
    for (let i=0;i<15;i++) {
        const item=itemAt(run,i)
        if (!item || found.has(item+i)) continue
        found.set(item+i,[seed,i,item])
    }
}
console.log(JSON.stringify([...found.values()]))
"""], cwd=root))
assert len(cases) == 75
with sync_playwright() as pw:
    browser = pw.chromium.launch(
        executable_path=os.environ.get("CHROMIUM", "/usr/bin/chromium"),
        args=["--enable-unsafe-swiftshader", "--use-angle=swiftshader", "--disable-dev-shm-usage"],
    )
    page = browser.new_page(viewport=dict(width=735, height=370), service_workers="block",
                            has_touch=True, is_mobile=True)
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.route("**/game.js", lambda route: route.fulfill(
        path=root.parent / "scratch" / "qa.js", content_type="application/javascript"
    ))
    page.add_init_script("""
        localStorage.setItem("villa5.prefs", JSON.stringify({quality:0,autoTalk:true}))
        window.AudioContext = class extends window.AudioContext {
            constructor(...args){ super(...args); window.testContext = this }
        }
    """)
    page.goto("http://127.0.0.1:3178")
    page.click("#new")
    page.click("#begin")
    page.wait_for_selector("#skip", timeout=120000)
    page.evaluate('window.requestAnimationFrame=()=>0;document.querySelector("#skip").click()')
    page.evaluate("qa.world.draw=()=>{}")
    before = page.evaluate("JSON.stringify(localStorage)")
    for seed, slot, kind in cases:
        result = page.evaluate("""([seed,slot,item])=>{
            qa.run(seed,2)
            qa.stageSet(item==='key'?7:2)
            const a = qa.world.items.filter(obj=>obj.slide)[slot]
            if (a.item!==item || a.taken) throw Error('Wrong initial contents')
            function face(){
                for (const gap of [1.32,1.05,1.68,.82]) for (const side of [0,.28,-.28,.6,-.6]){
                    const x=a.x+side, y=a.block.l*3.6, z=a.z+gap*a.direction
                    if(qa.world.layout.hit(x,z,y,.238)) continue
                    qa.pose(x,y,z,Math.atan2(a.x-x,z-a.z),
                        Math.atan2(a.y-y-1.6,Math.hypot(a.x-x,a.z-z)))
                    if(qa.targetObject===a) return true
                }
                return false
            }
            if(!face())return 'target'
            qa.use()
            qa.settle()
            if(!a.out || !a.pickup.visible || a.stopped) return 'open'
            if(!face())return 'reacquire'
            qa.use()
            if(a.pickup.visible || !a.taken || !qa.data.looted.includes(slot))return 'remove'
            if(item==='battery'?qa.data.cells!==1:!qa.data.items.includes(item))return 'collect'
            if(item==='key' && (qa.stage!==8 || !qa.data.notes.includes('letter')))return 'letter'
            if(item==='fuse' && qa.stage!==3)return 'power'
            return 'ok'
        }""", [seed, slot, kind])
        assert result == 'ok', (seed, slot, kind, result)
    assert page.evaluate("JSON.stringify(localStorage)") == before
    print("All 75 drawer and item pairs collected. Prior storage unchanged.")
    page.evaluate("qa.run(1982, 0)")
    for target, event in [('window', 'pageshow'), ('document', 'visibilitychange'), ('window', 'pointerdown')]:
        page.evaluate("testContext.suspend()")
        assert page.evaluate("qa.audio.state") == "suspended"
        page.evaluate("([t,e])=>window[t].dispatchEvent(new Event(e))", [target, event])
        page.wait_for_function("qa.audio.state==='running'", polling=50, timeout=3000)
        assert page.evaluate("qa.playing")
        print("Web Audio resumed on", event)
    assert not errors, errors
    browser.close()
