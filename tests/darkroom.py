"""Photograph the upstairs linen press and its visitor with the game renderer.
Use the private QA bundle and local server. Output stays outside the game until reviewed.
"""
from pathlib import Path
import base64, os
from playwright.sync_api import sync_playwright
scratch = Path(__file__).resolve().parents[2] / 'scratch'
out = scratch / 'v8' / 'proofs'
out.mkdir(parents=True, exist_ok=True)
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM', '/usr/bin/chromium'),
        args=['--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage'])
    page = browser.new_page(viewport=dict(width=600,height=468),service_workers='block')
    page.route('**/game.js',lambda route:route.fulfill(path=scratch/'qa.js',content_type='application/javascript'))
    page.add_init_script('localStorage.setItem("villa5.prefs",JSON.stringify({quality:2,autoTalk:true}))')
    page.goto('http://127.0.0.1:3178')
    page.click('#new');page.click('#begin')
    page.wait_for_selector('#skip',timeout=90000)
    page.evaluate('window.requestAnimationFrame=()=>0;document.querySelector("#skip").click();qa.settle()')
    for n,name in enumerate(['press','proof','emulsion']):
        raw=page.evaluate("""n=>{
          const w=qa.world, ghost=w.echo
          w.friend.root.visible=w.foe.root.visible=false
          const press=w.items.find(a=>a.hide==='wardrobe' && a.x===6.2)
          press.openGap(n===1?.68:0)
          ghost.root.visible=n!==0
          ghost.root.position.set(n===1?6.2:6.44,3.6,n===1?-2.07:-1.22)
          ghost.root.rotation.y=.23
          ghost.animate(8,.72,0,false,.46,'watching')
          ghost.head.rotation.z=-.49
          ghost.head.rotation.x=-.19
          ghost.body.rotation.x=.16
          w.camera.position.set(6.81,5.08,.32)
          w.camera.lookAt(6.18,4.96,-2.16)
          w.draw(14,.016,1,true,.83,false)
          return document.querySelector('#view').toDataURL('image/webp',.94).split(',')[1]
        }""",n)
        (out/(name+'.webp')).write_bytes(base64.b64decode(raw))
    browser.close()
