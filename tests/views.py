"""Inspect high quality frame grabs at authored marks. Requires the private QA bundle."""
import sys,os
from pathlib import Path
from playwright.sync_api import sync_playwright
base=Path(__file__).resolve().parents[2]/'scratch'
shots=base/'v7'/'views'
shots.mkdir(parents=True,exist_ok=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage'])
 page=b.new_page(viewport=dict(width=984,height=510),service_workers='block',has_touch=True,is_mobile=True)
 errors=[]
 page.on('pageerror',lambda e: print(e) or errors.append(str(e)))
 page.on('console',lambda msg:errors.append(msg.text[:600]) if msg.type=='error' else None)
 page.route('**/game.js',lambda route:route.fulfill(path=base/'qa.js',content_type='application/javascript'))
 ev=page.evaluate
 page.add_init_script('localStorage.setItem("villa5.prefs",JSON.stringify({quality:2,autoTalk:true}))')
 page.goto('http://127.0.0.1:3178')
 page.click('#new')
 page.wait_for_selector('#skip',timeout=60000)
 def snap(name):
  page.screenshot(path=shots/(name+'.jpg'),quality=94,animations='disabled',timeout=90000)
  print(name,errors,flush=True)
 print('loaded',errors);ev('window.requestAnimationFrame=()=>0;qa.simulate(5)')
 if 'drive' in sys.argv:
  snap('driver')
  ev('qa.simulate(11)');snap('road')
  ev('qa.simulate(22)');snap('glance')
 print('skip',errors);ev('document.querySelector("#skip").click();qa.settle()')
 print('ready',errors);ev('document.getElementById("hud").style.display="none";document.getElementById("view").style.filter="none"; window.w=qa.world')
 def view(name,pos,look,torch=.65,power=0):
  ev('''([pos,look,torch,power])=>{w.camera.position.set(...pos);w.camera.lookAt(...look);w.draw(11,.016,torch,false,power,false)}''',[pos,look,torch,power])
  snap(name)
 if 'car' in sys.argv:
  view('bonnet',[.86,1.31,21.5],[-1.88,.75,25.61],.25)
  view('boot',[-4.7,1.46,29.52],[-1.88,.8,25.61],.25)
  view('side',[2.3,.99,25.61],[-1.88,.87,25.61],.2)
  view('parked',[-2,1.53,21.8],[-1.88,.8,25.61])
 if 'face' in sys.argv:
  ev('w.friend.root.visible=true; w.friend.root.position.set(0,0,17);w.friend.root.rotation.y=0;w.friend.animate(1,.2,0,false,.35)')
  view('face',[0,1.64,17.425],[0,1.64,17],.48)
  view('profile',[.34,1.66,17.31],[0,1.64,17],.55)
  view('body',[.47,1.57,18.75],[0,1,17],.79)
 assert not errors,errors
 b.close()
