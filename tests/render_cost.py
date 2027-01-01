"""Compare software WebGL costs at a stationary foyer camera.

Run node tests/playthrough.mjs and serve the project root on port 3178 first.
Only the QA page changes materials. Timings include a synchronizing pixel read.
"""
import json
import os
import statistics
from pathlib import Path

from playwright.sync_api import sync_playwright

scratch = Path(__file__).resolve().parents[2] / "scratch"
with sync_playwright() as pw:
    browser = pw.chromium.launch(
        executable_path=os.environ.get("CHROMIUM", "/usr/bin/chromium"),
        args=["--enable-unsafe-swiftshader", "--use-angle=swiftshader", "--disable-dev-shm-usage"],
    )
    page = browser.new_page(viewport={"width": 568, "height": 304}, service_workers="block")
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("console", lambda m: errors.append(m.text[:600]) if m.type == "error" else None)
    page.route("**/game.js", lambda r: r.fulfill(path=scratch / "qa.js", content_type="application/javascript"))
    ev = page.evaluate
    page.add_init_script("""localStorage.setItem("villa5.prefs",
        JSON.stringify({quality:0,adaptive:false,autoTalk:true}))""")
    page.set_default_timeout(300000)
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
          qa.settle()
          qa.pose(0,0,7.83,0,.025)
          w.friend.root.visible=false
          window.mat=w.shell.children.find(o=>o.isMesh).material
          if(!mat.isShaderMaterial)throw Error('Expected scene shader')
          window.lit=mat.fragmentShader
          window.gl=document.querySelector('#view').getContext('webgl2')
          window.pixel=new Uint8Array(4)
          window.measure=()=>{
              const start=performance.now()
              draw(17,.016,.72,false,.58,false)
              gl.readPixels(gl.drawingBufferWidth/2,gl.drawingBufferHeight/2,1,1,
                  gl.RGBA,gl.UNSIGNED_BYTE,pixel)
              const ms=+(performance.now()-start).toFixed(2)
              if(gl.getError()||gl.isContextLost())throw Error('WebGL failure')
              const {calls, triangles, totalCalls}=w.profile
              return {ms,pixel:[...pixel],calls,triangles,totalCalls,
                      width:gl.drawingBufferWidth,height:gl.drawingBufferHeight}
          }""")
    result = {
        "chromium": browser.version,
        "renderer": ev("gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL)"),
        "quality": "Low, fixed, DPR 1",
        "scene": "stage 4, foyer, no companion, stationary camera",
        "runs": [],
    }
    geometry = set()
    for width, height in [(568, 304), (426, 228)]:
        page.set_viewport_size({"width": width, "height": height})
        for mode in ("lit", "flat", "restored"):
            ev("""mode=>{
                mat.fragmentShader=mode==='flat'
                    ? 'void main(){gl_FragColor=vec4(.5,.37,.24,1.);}' : lit
                mat.needsUpdate=true
                measure()
            }""", mode)
            samples = [ev("measure()") for _ in range(5)]
            assert not errors, errors
            first = samples[0]
            for row in samples:
                assert (row["width"], row["height"]) == (width, height), row
                geometry.add((row["calls"], row["triangles"], row["totalCalls"]))
                assert row["pixel"] == first["pixel"], samples
            if mode == "lit":
                lit_pixel = first["pixel"]
            else:
                assert (first["pixel"] == lit_pixel) == (mode == "restored"), first
            times = [row["ms"] for row in samples]
            run = {**first, "mode": mode, "ms": times, "medianMs": statistics.median(times)}
            result["runs"].append(run)
            print(run, flush=True)
    assert len(geometry) == 1, geometry
    browser.close()
(scratch / "render-cost.json").write_text(json.dumps(result, indent=2) + "\n")
