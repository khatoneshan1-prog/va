"""Test the shipping bundle, including simultaneous touch input and offline resume."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import sys
import os
url=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:3178/'
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM', '/usr/bin/chromium'),args=['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage'])
 context=browser.new_context(viewport={'width':844,'height':390},is_mobile=True,has_touch=True)
 p=context.new_page()
 errors=[]
 p.on('pageerror',lambda e: errors.append(str(e)))
 p.on('console',lambda msg:errors.append(msg.text) if msg.type=='error' else None)
 p.goto(url)
 p.evaluate('navigator.serviceWorker.ready')
 p.wait_for_function('!!navigator.serviceWorker.controller')
 print('cached resources',p.evaluate('caches.keys().then(async keys=>(await (await caches.open(keys[0])).keys()).length)'))
 ev=p.evaluate
 def click(css):ev('s=>document.querySelector(s).click()',css)
 def snap(name):
  if '--shots' in sys.argv:p.screenshot(path=Path(__file__).resolve().parents[2]/'scratch'/(name+'.jpg'))
 click('#language');click('#panel button:nth-of-type(2)')
 assert ev('document.documentElement.lang')=='fa'
 snap('persian')
 click('#settings')
 ev('document.querySelector("select").value=0;document.querySelector("select").dispatchEvent(new Event("input"))')
 snap('settings')
 click('#panel button')
 context.set_offline(True)
 p.reload()
 assert ev('document.documentElement.lang')=='fa'
 click('#new');click('#begin');p.wait_for_selector('#skip');click('#skip')
 p.wait_for_selector('#hud')
 snap('faGame')
 client=context.new_cdp_session(p)
 def touch(kind,pts):
  client.send('Input.dispatchTouchEvent',dict(type=kind,touchPoints=[dict(x=x,y=y,id=i) for i,(x,y) in enumerate(pts)]))
 joy=p.locator('#joystick').bounding_box();x=joy['x']+joy['width']/2;y=joy['y']+joy['height']/2
 touch('touchStart',[(x,y)])
 touch('touchStart',[(x,y),(550,153)])
 touch('touchMove',[(x,y-38),(556,184)])
 p.wait_for_function("document.querySelector('#prompt').textContent.length>0",timeout=35000)
 touch('touchEnd',[])
 click('#use')
 p.wait_for_function("JSON.parse(localStorage['villa5.game']).stage===1",timeout=6000)
 print('gate opened using touch controls')
 click('#record')
 p.wait_for_function("!document.getElementById('finder').hidden")
 p.wait_for_timeout(800)
 click('#record')
 assert ev("JSON.parse(localStorage['villa5.tape']).length")>0
 click('#bag')
 click('#panel button')
 p.wait_for_selector('#replay')
 click('#panel button:last-of-type')
 assert ev("document.querySelector('#panel button:last-of-type').textContent")=='پخش'
 ev("const s=document.querySelector('#panel input');s.value=s.max;s.dispatchEvent(new Event('input'))")
 assert ev("document.querySelector('#replay img').src === JSON.parse(localStorage['villa5.tape']).at(-1)")
 click('#panel button:last-of-type')
 click('#panel button')
 click('#panel button:last-of-type')
 click('#pause')
 p.reload()
 assert ev('!document.getElementById("continue").disabled')
 click('#continue')
 p.wait_for_selector('#hud',timeout=30000)
 assert ev("JSON.parse(localStorage['villa5.game']).stage")==1
 assert not errors,errors
 click('#pause')
 assert ev("JSON.parse(localStorage['villa5.backup']).stage===0")
 ev("localStorage.setItem('villa5.game','{broken')")
 p.reload()
 p.wait_for_selector('#continue:enabled')
 click('#continue')
 p.wait_for_selector('#hud',timeout=45000)
 assert ev("JSON.parse(localStorage['villa5.game']).stage===0")
 assert not errors,errors
 print('passed offline restart, Persian, settings, multitouch, recording, and resume')
