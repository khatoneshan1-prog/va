"""Three concurrent contacts, interruptions and a ten-minute update soak."""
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
 ev('document.querySelector("#skip").click();qa.aim("gate",0,0,22.5)')
 c=p.context.new_cdp_session(p)
 def pos(sel,i):
  r=p.locator('#'+sel).bounding_box()
  return dict(id=i,x=r['x']+r['width']/2,y=r['y']+r['height']/2)
 def touch(kind,*pts):
  c.send('Input.dispatchTouchEvent',dict(type='touch'+kind,touchPoints=list(pts)))
 ev('document.querySelector("#joystick").addEventListener("pointerdown",e=>window.stickId=e.pointerId)')
 joy=pos('joystick',1)
 drag=dict(id=2,x=452,y=174)
 look=dict(drag,x=508,y=162)
 forward=dict(joy,y=joy['y']-38)
 touch('Start',joy,drag)
 touch('Start',joy,drag,pos('use',3))
 touch('End')
 assert ev('qa.stage')==1
 for i,event in enumerate(['end','cancel','blur','orientationchange','visibilitychange','freeze','pagehide','pause','pageshow','lostpointercapture']*2):
  ev('qa.pose(0,0,7.45,0,0)')
  sprint=ev('document.querySelector("#sprint").classList.contains("on")')
  touch('Start',joy,drag)
  touch('Move',forward,look)
  touch('Start',forward,look,pos('sprint',3))
  ev('qa.stepScene(2)')
  assert ev('qa.player.z<7.43 && qa.player.yaw>.1 && !!document.querySelector("#thumb").style.transform'), (event,ev('qa.player'))
  assert ev('document.querySelector("#sprint").classList.contains("on")')!=sprint
  if event=='pause':
   ev('document.querySelector("#pause").click();document.querySelector("#panel > button").click()')
  elif event=='lostpointercapture':
   ev('document.querySelector("#joystick").releasePointerCapture(window.stickId)')
   ev('qa.stepScene(1)')
   touch('Move',dict(forward,x=joy['x']+12),look)
  elif event not in ('cancel','end'):
   ev("event=>(['freeze','visibilitychange'].includes(event)?document:window).dispatchEvent(new Event(event))",event)
  if event not in ('end','cancel'):
   assert ev('!document.querySelector("#thumb").style.transform'),event
  touch('Cancel' if event=='cancel' else 'End')
  assert ev("""()=>{const {x,z,yaw}=qa.player;qa.stepScene(6)
   return qa.playing&&qa.player.x===x&&qa.player.z===z&&qa.player.yaw===yaw&&!document.querySelector('#thumb').style.transform}"""), event
  if i==0: print('Interaction, sprint, movement and turning with three concurrent contacts passed')
 print('No joystick drift after',i+1,'interruption trials')
 def heap():
  c.send('HeapProfiler.collectGarbage')
  return c.send('Runtime.getHeapUsage')['usedSize']
 ev('qa.stageSet(4);qa.settle();qa.stepScene(90)')
 print('JS heap bytes after GC',heap())
 for i in range(2):
  report=ev("""()=>{
   const start=performance.now(), elapsed=qa.data.elapsed
   let peaks=[]
   for(let n=0;n<300;n++){
    let t=performance.now()
    qa.stepScene(30)
    peaks.push(performance.now()-t)
   }
   peaks.sort((a,b)=>a-b)
   return {seconds:qa.data.elapsed-elapsed,ms:performance.now()-start,p95BatchMs:peaks[284],peakBatchMs:peaks.at(-1),mode:qa.mode,audio:qa.audio.state}
  }""")
  print("Update only",report,"JS heap bytes after GC",heap())
  assert abs(report["seconds"]-300)<.1 and report["mode"]=="play" and report["audio"]=="running"
 assert not errors,errors
 b.close()
