"""Integration with real interactions, storage and WebGL. QA hooks never ship."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
base=Path(__file__).resolve().parents[2]/'scratch'
out=base/'v8'/'systems'
out.mkdir(parents=True,exist_ok=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'),args=['--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage'])
 p=b.new_page(viewport=dict(width=720,height=350),service_workers='block',has_touch=True,is_mobile=True)
 errors=[]
 p.on('pageerror',lambda e: errors.append(str(e)))
 p.on('console',lambda m:errors.append(m.text[:340]) if m.type=='error' else None)
 p.route('**/game.js',lambda route:route.fulfill(path=base/'qa.js',content_type='application/javascript'))
 ev=p.evaluate
 p.add_init_script('localStorage.setItem("villa5.prefs",JSON.stringify({quality:0,autoTalk:true}))')
 p.goto('http://127.0.0.1:3178')
 p.click('#new');p.click('#begin')
 p.wait_for_selector('#skip',timeout=150000)
 ev('window.requestAnimationFrame=()=>0;window.draw=qa.world.draw;qa.world.draw=()=>{};qa.simulate(27.5)')
 assert ev("qa.mode==='alight'")
 ev("qa.stepScene(39)")
 assert ev("qa.world.vehicle.doors[1].hinge.rotation.y>1.1")
 ev("qa.world.draw=draw;qa.stepScene(1);qa.world.draw=()=>{}")
 p.screenshot(path=out/'arrival-door.jpg',quality=94,timeout=120000)
 ev("qa.stepScene(80);if(qa.mode==='alight')qa.stepScene(381)")
 assert ev("qa.playing&&qa.world.vehicle.doors.every(d=>d.hinge.rotation.y===0)")
 def snap(name):
  ev('qa.world.draw=draw;qa.play(.09);qa.world.draw=()=>{}')
  p.screenshot(path=out/(name+'.jpg'),quality=94,timeout=120000)
 def click(sel):ev("sel=>document.querySelector(sel).click()",sel)
 def close():click('#panel button')
 ev("""void (window.face=(a)=>{
 const angle=a.angle??(a.direction<0?Math.PI:0), y=a.block?.l*3.6||Math.round((a.y-1.29)/3.6)*3.6
 for(const lateral of [0,.28,-.28,.6,-.6])for(const d of [1.68,1.32,1.05,.82,1.54,.56]){
 let x=a.x+Math.sin(angle)*d+Math.cos(angle)*lateral,z=a.z+Math.cos(angle)*d-Math.sin(angle)*lateral
 if(qa.world.layout.hit(x,z,y,.238))continue
 qa.pose(x,y,z,Math.atan2(a.x-x,z-a.z),Math.atan2(a.y-y-1.605,Math.hypot(a.x-x,a.z-z)))
 if(qa.targetObject===a)return true
 }
 return false
 })""")
 results=ev("""()=>{
 qa.stageSet(4)
 let res=[]
 for(let a of qa.world.items.filter(a=>a.slide||a.track||a.lever)){
  let ok=face(a)
  if(ok){
   qa.use()
   if(a.lever){ok=qa.data.cut.includes(a.circuit);qa.use()}
   else {
    qa.settle()
    ok=a.out&&(a.slide?a.slide.position.z>.27:a.fridge?a.track.rotation.y>1.3:Math.abs(a.track.position.x-a.offset)>.14)
    if(a.out&&!a.item){if(!face(a))ok=false;else {qa.use();qa.settle();ok=ok&&!a.out}}
    a.out=false;qa.settle()
   }
  }
  res.push([a.id,a.x,a.y,a.z,ok,qa.target,a.track?.rotation.y])
 }
 return res
 }""")
 print('Storage and switches',len(results),'failed',[r for r in results if not r[4]])
 for difficulty in range(3):
  ev('d=>{qa.run(1982,d);qa.stageSet(4)}',difficulty)
  hidden=ev("""()=>qa.world.items.filter(a=>a.hide).map((a,i)=>{
   if(!qa.lit)document.querySelector('#lamp').click()
   let ok=qa.hideAt(i)
   if(ok){qa.finishHide();ok=qa.lit===(qa.data.difficulty===2);qa.use();qa.finishHide()}
   return [i,a.id,ok]})""")
  print('Hiding',difficulty,len(hidden),'failed',[r for r in hidden if not r[-1]])
  assert all(r[-1] for r in hidden)
  ev("qa.stageSet(7);qa.world.grid.trip=.055;qa.play(.08)")
  assert ev('qa.data.outage')
  ev('qa.aim("breaker",2.5,-3.6,-7.2);qa.use()')
  assert ev('!qa.data.outage&&qa.data.cut.length===0')
  if difficulty==1:ev('qa.save();window.stored=JSON.stringify(localStorage)')
  if difficulty==2:
   ev("qa.data.charge=.0001;qa.play(.025)")
   assert not ev('qa.lit')
   ev('window.battery=qa.world.items.find(a=>a.item==="battery");if(!face(battery))throw Error("battery");qa.use();qa.settle();qa.use()')
   assert ev('qa.lit&&qa.data.charge>.95')
   ev("qa.save();qa.stageSet(9);qa.sight();qa.simulate(1.7)")
   assert ev("qa.mode==='panel' && JSON.stringify(localStorage)===stored")
   print('Battery replacement, no-save and prior hard checkpoint retained on death')
 for path in [1,2,3]:
  ev("qa.run(1982,0);qa.stageSet(12)")
  if path==2:
   ev("qa.aim('press',-7.61,0,-5.35);qa.use()")
   close()
   ev("qa.aim('develop',7,3.6,.184);qa.use()")
   if ev('qa.lit'):click('#lamp')
   ev("qa.advanceCue(3.77);qa.play(.016)")
   assert ev("qa.data.notes.includes('proofNote')&&qa.data.notes.includes('press')")
  if path==3:
   for item in ['receipt','locket']:
    ev("item=>{let a=qa.world.items.find(a=>a.item===item);if(!face(a))throw Error(item);qa.use();qa.settle();qa.use()}",item)
    assert ev("item=>qa.data.items.includes(item)",item)
    close()
   ev("qa.aim('gramophone',9.49,3.6,-7.067);qa.use()")
   assert ev("qa.data.notes.includes('recordNote')")
  ev("qa.aim('salon',-7.83,0,7);qa.use()")
  if path>1: click('#panel button:nth-of-type(2)')
  assert ev("qa.stage===13 && qa.data.outcome")==path
  ev("qa.moveEnd()")
  assert ev("qa.mode==='ending'")
  for t in ([12.1] if path==1 else [5,10]):
   ev("t=>{qa.world.draw=draw;qa.simulate(t);qa.world.draw=()=>{}}",t)
   if path==1:
    assert ev("qa.world.foe.root.visible && qa.world.vehicle.root.position.z>60 && document.querySelector('#view').style.filter==='brightness(1)'")
   p.screenshot(path=out/f'route-{path}-{t}.jpg',quality=94,timeout=120000)
  ev("qa.simulate(15)")
  assert ev("qa.mode==='panel'") and f'Ending {path} of 3' in p.inner_text('#panel')
  print(p.inner_text('#panel'))
 ev("qa.run(1982);qa.stageSet(4)")
 for label,pose in [('hall-floor',[2.39,0,5.57,1.28,-.82]),('kitchen',[5.73,0,-5.7,2.93,-.33]),('roof-floor',[3.48,7.2,5.38,-.085,-.42]),('phone',[0,0,6.6,0,0])]:
  ev('a=>qa.pose(...a)',pose)
  if label=='phone':ev("if(qa.world.holding!=='live')document.querySelector('#phone').click()")
  snap(label)
 assert not errors,errors
 assert all(r[4] for r in results),results
 print("passed")
 b.close()
