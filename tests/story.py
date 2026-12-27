from playwright.sync_api import sync_playwright
from pathlib import Path
import sys
import os
base=Path(__file__).resolve().parents[2]/'scratch'
with sync_playwright() as pp:
 browser=pp.chromium.launch(executable_path=os.environ.get('CHROMIUM', '/usr/bin/chromium'),args=['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage'])
 page=browser.new_page(viewport={'width':1120,'height':600},service_workers='block',has_touch=True,is_mobile=True)
 errors=[]
 page.on('pageerror',lambda e: errors.append(str(e)))
 page.on('console',lambda msg:print(msg.text[:600]) if msg.type=='error' else None)
 page.route('**/game.js',lambda route:route.fulfill(path=base/'qa.js',content_type='application/javascript'))
 ev=page.evaluate
 page.add_init_script('localStorage.setItem("villa5.prefs",JSON.stringify({quality:2}));')
 page.goto('http://127.0.0.1:3178')
 page.click('#new')
 page.wait_for_selector('#skip',timeout=30000)
 def snap(name):
  if '--shots' in sys.argv:page.screenshot(path=base/(name+'.jpg'),quality=85,animations='disabled')
 def click(sel):ev('s=>document.querySelector(s).click()',sel)
 def check(n):
  assert ev('qa.stage')==n, (n,ev('qa.stage'),ev('qa.mode'),errors)
  print('stage',n,ev('qa.mode'),flush=True)
 def aim(id,x,y,z,variant=None):ev('args=>qa.aim(...args)',[id,x,y,z,variant])
 def act(id,x,y,z,variant=None):aim(id,x,y,z,variant);click('#use')
 def close():click('#panel button')
 ev('window.requestAnimationFrame=()=>0;qa.simulate(5)')
 snap('arman')
 click('#skip')
 check(0)
 ev('qa.pose(0,0,24.27,0,.2)');snap('gate')
 act('gate',0,0,22.5)
 check(1)
 act('entry',0,0,10.5)
 check(2)
 ev('qa.pose(0,0,7.44,0,0)');snap('foyer')
 aim('drawer',7.45,0,-3.69,'fuse');snap('fuse')
 click('#use');check(3)
 act('breaker',2.5,-3.6,-7.2)
 check(4)
 aim('salon',-7.83,0,7);snap('salon');click('#use')
 check(5)
 aim('portrait',-1.75,0,-4.45)
 click('#record');ev('qa.play(.09);qa.play(.09);qa.play(.09)');snap('portrait')
 ev('qa.film()');check(6);close()
 act('entry',0,0,7.3)
 assert ev('qa.mode')=='parting'
 click('#skip');check(7)
 ev('qa.sight()');assert ev('qa.mode')=='attack'
 ev('qa.simulate(.89)');snap('witness')
 ev('qa.simulate(1.6)');close()
 page.wait_for_timeout(200)
 check(7)
 act('wardrobe',-5.46,3.6,7)
 assert ev('!document.querySelector("#blind").hidden');ev('qa.play(.09);qa.play(.09)');snap('wardrobe');click('#use')
 ev('for(let j=0;j<7;j++)qa.play(.09)')
 act('bed',-7.03,3.6,5.44)
 ev('qa.play(.09);qa.play(.09);qa.play(.09)');snap('bed')
 assert ev('!document.querySelector("#blind").hidden');click('#use')
 ev('for(let j=0;j<7;j++)qa.play(.09)')
 act('drawer',-6.07,3.6,4.15,'key')
 check(8);close()
 act('attic',1.75,3.6,4.45)
 check(9)
 aim('plate',0,7.2,-6.27)
 click('#record');ev('qa.play(.016)');snap('attic')
 ev('qa.film()');check(10);close()
 act('vault',0,-3.6,3.6)
 for i in [4,1,7]:click('#panel button:nth-of-type('+str(i)+')')
 check(11)
 aim('reel',0,-3.6,6.65);snap('screening');click('#use');check(12);close()
 act('salon',-7.83,0,7);check(13)
 ev('qa.moveEnd()')
 assert ev('qa.mode')=='ending'
 ev('qa.simulate(12.1)');snap('ending')
 ev('qa.simulate(15)')
 assert ev('qa.mode')=='panel'
 report=ev('qa.audioReport()')
 print('audio',report)
 assert sorted(report['decoded'])==['breath','ghost','house'] and report['calls']>5 and report['state']=='running'
 assert not errors,errors
 print('passed')
