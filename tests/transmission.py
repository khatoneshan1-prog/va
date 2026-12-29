"""Generate three negatives of the hall using the actual game rigs and stairs.
Build tests/playthrough.mjs, start the local server and run this before asset review.
"""
from pathlib import Path
import base64, os
from playwright.sync_api import sync_playwright
scratch=Path(__file__).resolve().parents[2]/'scratch'
out=scratch/'v8'/'footage'
out.mkdir(parents=True,exist_ok=True)
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'),args=['--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage'])
    page=browser.new_page(viewport=dict(width=544,height=408),service_workers='block')
    page.route('**/game.js',lambda route:route.fulfill(path=scratch/'qa.js',content_type='application/javascript'))
    page.add_init_script('localStorage.setItem("villa5.prefs",JSON.stringify({quality:2,autoTalk:true}))')
    page.goto('http://127.0.0.1:3178')
    page.click('#new');page.click('#begin')
    page.wait_for_selector('#skip',timeout=90000)
    page.evaluate('window.requestAnimationFrame=()=>0;document.querySelector("#skip").click();qa.settle()')
    for n,name in enumerate(['departure','vacant','return']):
        raw=page.evaluate("""n=>{
          const w=qa.world, ghost=w.echo,a=w.friend
          w.foe.root.visible=false
          const d=w.layout.doors.find(a=>a.id==='entry')
          d.leaf.rotation.y=n===0?-1.57:0
          a.root.visible=n===0
          a.root.position.set(.13,0,7.88)
          a.root.rotation.y=-.54
          a.phase=.42
          a.animate(12.4,.51,3.8,false,.82,'panic')
          ghost.root.visible=n===2
          ghost.root.position.set(.53,0,5.83)
          ghost.root.rotation.y=-2.51
          ghost.animate(8,.72,0,false,.46,'watching')
          ghost.head.rotation.z=-.49
          ghost.head.rotation.x=-.59
          ghost.body.rotation.x=.21
          w.camera.position.set(-.42,2.38,4.12)
          w.camera.lookAt(.49,1.35,8.35)
          w.draw(14,.016,.67,true,.52,false)
          return document.querySelector('#view').toDataURL('image/webp',.91).split(',')[1]
        }""",n)
        (out/(name+'.webp')).write_bytes(base64.b64decode(raw))
    browser.close()
