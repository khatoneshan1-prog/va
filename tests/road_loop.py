"""Hold every caption for many street crossings and check manual stream control."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
base = Path(__file__).resolve().parents[2] / 'scratch'
out = base / 'rev' / 'shots'
out.mkdir(parents=True, exist_ok=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'),args=['--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage'])
 p=b.new_page(viewport=dict(width=848,height=382),service_workers='block',has_touch=True,is_mobile=True)
 errors=[]
 p.on('pageerror',lambda e: errors.append(str(e)))
 p.on('console',lambda m: errors.append(m.text[:950]) if m.type=='error' else None)
 p.route('**/game.js',lambda route:route.fulfill(path=base/'qa.js',content_type='application/javascript'))
 ev=p.evaluate
 p.add_init_script('localStorage.setItem("villa5.prefs",JSON.stringify({quality:0,autoTalk:false,lang:1}))')
 p.goto('http://127.0.0.1:3178')
 p.click('#new');p.click('#begin')
 p.wait_for_selector('#skip',timeout=125000)
 ev('window.requestAnimationFrame=()=>0;window.draw=qa.world.draw;qa.world.draw=()=>{}')
 def snap(n):
  ev('qa.world.draw=draw;qa.stepScene(1);qa.world.draw=()=>{}')
  p.screenshot(path=out/(n+'.jpg'),quality=96,timeout=120000)
  assert not errors,errors
 for i in range(6):
  ev('qa.stepScene(37)')
  ev("""()=>{const r=qa.world.road
   for(let i=0;i<600;i++){
    const from=r.z-r.offset
    qa.stepScene(1)
    if(from-(r.z-r.offset)<.14||qa.mode!=='intro')throw Error('stalled '+JSON.stringify(r))
   }
  }""")
  print(i,ev('qa.world.road'),flush=True)
  if not i:snap('rain')
  ev("""()=>{const el=document.querySelector('#sub')
   if(document.querySelector('#speech').dataset.ready!=='true')el.click()
   el.click()}""")
 ev('qa.stepScene(495)')
 assert ev('qa.mode!=="intro"')
 ev('qa.restart();qa.world.kit.chat("liveHunt");qa.stepScene(6)')
 assert ev('qa.world.holding!=="live" && qa.world.kit.audience>2350 && document.querySelector("#phone").classList.contains("unread")')
 ev('document.getElementById("phone").click();qa.stepScene(18)')
 assert ev('qa.world.holding==="live" && !document.querySelector("#phone").classList.contains("unread")')
 snap('stream')
 print('offline audience', ev('qa.world.kit.audience'))
 assert not errors, errors
 b.close()
