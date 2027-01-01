"""Sustained render and touch-handler check in Chromium, including GPU readback.

The player is placed at each observation point. The game keeps its real RAF,
simulation, rendering and audio. Synthetic pointer events reach the game
handlers directly. tests/touch_stress.py covers browser input dispatch.
"""
import json
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[2]
with sync_playwright() as pw:
    browser = pw.chromium.launch(
        executable_path=os.environ.get("CHROMIUM", "/usr/bin/chromium"),
        args=["--enable-unsafe-swiftshader", "--use-angle=swiftshader",
              "--disable-dev-shm-usage", "--enable-precise-memory-info"],
    )
    page = browser.new_page(viewport=dict(width=568, height=304), service_workers="block",
                            has_touch=True, is_mobile=True)
    page.set_default_timeout(300000)
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("console", lambda m: print(m.text, flush=True) if m.text.startswith("Cycle ") else None)
    page.route("**/game.js", lambda r: r.fulfill(
        path=root / "scratch" / "qa.js", content_type="application/javascript"))
    page.add_init_script("""localStorage.setItem("villa5.prefs",
        JSON.stringify({quality:0, adaptive:true, stats:true, autoTalk:true}))""")
    page.goto("http://127.0.0.1:3178")
    page.tap("#new")
    page.tap("#begin")
    page.wait_for_selector("#skip")
    page.evaluate("""document.querySelector('#skip').click()
        qa.stageSet(4)
        qa.world.friend.root.visible=false
        qa.pose(0,0,7.65,0,0)""")
    print("Ready", flush=True)
    report = page.evaluate("""async duration=>{
        const byId=id=>document.getElementById(id), p=qa.player, w=qa.world
        const gl=byId('view').getContext('webgl2'), pixel=new Uint8Array(4)
        const frame=()=>new Promise(resolve=>requestAnimationFrame(resolve))
        const now=()=>performance.now(), start=now(), gameStart=qa.data.elapsed
        let positions=[[0,0,7.65,0,0],[-7.72,0,-1.45,0,.094],[5.57,0,-6.14,1.57,-.37],[0,0,18.3,0,0]]
        const data={frames:0,cycles:0,travel:0,mirrors:0,phone:0,finder:0,drift:0,missing:0,
                    lost:0, low:Infinity, high:0, peakTextures:0, heap:[performance.memory.usedJSHeapSize]}
        function send(target,type,pointerId,x=0,y=0) {
            const el=byId(target), rect=el.getBoundingClientRect()
            el.dispatchEvent(new PointerEvent(type,{pointerType:'touch',pointerId,bubbles:true,
                cancelable:true,button:0,buttons:type==='pointerup'?0:1,
                clientX:rect.left+rect.width/2+x,clientY:rect.top+rect.height/2+y}))
        }
        function tap(id){send(id,'pointerdown',13);send(id,'pointerup',13)}
        async function observe() {
            await frame()
            gl.readPixels(5,5,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel)
            if (!qa.playing || gl.getError() || gl.isContextLost()) throw Error('Render interrupted: '+qa.mode)
            data.frames++
            if (w.profile.mirrorCalls) data.mirrors++
            if (w.holding==='live') data.phone++
            if (!byId('finder').hidden) data.finder++
            if (qa.audio.state!=='running') data.lost++
            data.low=Math.min(data.low,gl.drawingBufferWidth)
            data.high=Math.max(data.high,gl.drawingBufferWidth)
            data.peakTextures=Math.max(data.peakTextures,w.profile.textures)
        }
        await observe()
        w.meter.clear()
        while(now()-start<duration || data.cycles<4) {
            const [x,y,z,yaw,pitch]=positions[data.cycles%4]
            Object.assign(p,{x,y,z,yaw,pitch})
            const key=['phone','lamp','record','sprint'][data.cycles%4]
            send('joystick','pointerdown',11);send('view','pointerdown',12)
            send('joystick','pointermove',11,0,-20);send('view','pointermove',12,18,-3)
            tap(key)
            await observe()
            await observe()
            data.travel+=Math.hypot(x-p.x,z-p.z)
            if (Math.hypot(x-p.x,z-p.z)<.001 || Math.abs(yaw-p.yaw)<.01) data.missing++
            send('joystick','pointerup',11);send('view','pointerup',12)
            const stop=[p.x,p.z,p.yaw]
            await observe()
            if (p.x!==stop[0] || p.z!==stop[1] || p.yaw!==stop[2] || byId('thumb').style.transform) data.drift++
            tap(key)
            await observe()
            data.cycles++
            data.heap.push(performance.memory.usedJSHeapSize)
            console.log('Cycle '+data.cycles+' '+key+' '+Math.round((now()-start)/1000)+'s '+data.frames+' frames')
        }
        data.metrics=w.meter.summary()
        data.gameSeconds=qa.data.elapsed-gameStart
        data.wallSeconds=(now()-start)/1000
        return data
    }""", 300000)
    print(json.dumps(report), flush=True)
    assert not errors, errors
    assert not report["lost"] and not report["drift"] and not report["missing"]
    assert report["phone"] and report["finder"] and report["mirrors"]
    assert report["gameSeconds"] > 0 and report["wallSeconds"] >= 300
    browser.close()
