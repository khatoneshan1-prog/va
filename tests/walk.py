"""Steer through the game using normal movement and interaction from spawn to the car."""
from pathlib import Path
import os,sys
from playwright.sync_api import sync_playwright
base=Path(__file__).resolve().parents[2]/'scratch'
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'),args=['--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage'])
 page=b.new_page(viewport=dict(width=735,height=370),service_workers='block',has_touch=True,is_mobile=True)
 errors=[]
 page.on('pageerror',lambda e: errors.append(str(e)))
 page.route('**/game.js',lambda route:route.fulfill(path=base/'qa.js',content_type='application/javascript'))
 page.add_init_script('localStorage.setItem("villa5.prefs",JSON.stringify({quality:0,autoTalk:true}))')
 page.goto('http://127.0.0.1:3178')
 page.click('#new');page.click('#begin')
 page.wait_for_selector('#skip',timeout=90000)
 page.evaluate('window.requestAnimationFrame=()=>0;document.querySelector("#skip").click()')
 for place in sys.argv[1:] or ['salon','dining']:
  result=page.evaluate('base=>{qa.restart();return walkCampaign(base)}',place)
  print(result,flush=True)
  assert result['stages']==list(range(14))
 assert not errors,errors
 b.close()
