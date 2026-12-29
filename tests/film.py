"""Render the projector's two exposures from the actual room and Witness rig.
Run after tests/playthrough.mjs, with the dev server at localhost:3178.
The output goes to scratch for art review before inclusion in assets.
"""
import os, base64
from pathlib import Path
from playwright.sync_api import sync_playwright
scratch = Path(__file__).resolve().parents[2]/'scratch'
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'),args=['--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage'])
 page=browser.new_page(viewport=dict(width=756,height=640),service_workers='block')
 page.route('**/game.js',lambda route:route.fulfill(path=scratch/'qa.js',content_type='application/javascript'))
 page.add_init_script('localStorage.setItem("villa5.prefs",JSON.stringify({quality:2,autoTalk:true}))')
 page.goto('http://127.0.0.1:3178')
 page.click('#new');page.click('#begin')
 page.wait_for_selector('#skip',timeout=90000)
 page.evaluate('window.requestAnimationFrame=()=>0;document.querySelector("#skip").click();qa.settle()')
 for occupied in [False,True]:
  result=page.evaluate("""present=>{
    const w=qa.world,ghost=w.echo
    w.friend.root.visible=w.foe.root.visible=false
    w.camera.position.set(.03,-2.31,7.52)
    w.camera.lookAt(2.13,-2.55,6.99)
    ghost.root.visible=present
    ghost.root.position.set(2.77,-3.6,6.82)
    ghost.root.rotation.y=-1.34
    ghost.animate(3.86,.7,0,false,.6,'stalking')
    ghost.head.rotation.z=-.61
    ghost.body.rotation.x=.63
    for(const [a,q,palm,i] of ghost.arms){
      a.rotation.set(-.84,0,i*.08)
      q.rotation.set(.79,0,0)
      palm.rotation.set(.074,0,-i*.13)
    }
    ghost.head.rotation.x=-.33
    w.draw(11,.015,.95,true,.16,false)
    return document.querySelector('#view').toDataURL('image/webp',.93).split(',')[1]
  }""",occupied)
  (scratch/'v8'/('occupied.webp' if occupied else 'chair.webp')).write_bytes(base64.b64decode(result))
 browser.close()
