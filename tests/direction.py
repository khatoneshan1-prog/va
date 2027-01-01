"""Render the two filming angles, mirror, portrait, gate and continuous car entry."""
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
 p.add_init_script('localStorage.setItem("villa5.prefs",JSON.stringify({quality:0,autoTalk:true,lang:1}))')
 p.goto('http://127.0.0.1:3178')
 p.click('#new');p.click('#begin')
 p.wait_for_selector('#skip',timeout=125000)
 ev('window.requestAnimationFrame=()=>0;window.draw=qa.world.draw;qa.world.draw=()=>{}')
 def snap(n):
  ev('qa.world.draw=draw;qa.stepScene(1);qa.world.draw=()=>{}')
  p.screenshot(path=out/(n+'.jpg'),quality=96,timeout=120000)
  assert not errors,errors
 ev('qa.simulate(27.1)')
 for t,name in [(5.91,'self'),(9.83,'arman'),(13.23,'intruder')]:
  ev('t=>qa.stepScene(Math.floor((t-qa.clock)*30))',t)
  snap(name)
  ev("if(window.walkFrames){const m=qa.world.friend.root;walkFrames.push([...m.position.toArray(),qa.world.vehicle.doors[0].hinge.rotation.y])}")
 ev('qa.stepScene(90)')
 assert ev('qa.playing')
 ev('qa.stageSet(4);qa.pose(-7.72,0,-1.45,0,.094);qa.world.friend.root.visible=false')
 snap('reflection')
 counts=ev('qa.world.profile')
 assert 0<counts['mirrorCalls']<150 and counts['calls']<250,counts
 assert not ev('qa.world.self.root.visible || qa.world.echo.root.visible')
 print("Reflected scene",counts,flush=True)
 ev('qa.stepScene(78)')
 assert ev('qa.cue==="mirror" && qa.world.inGlass')
 snap('shoulder')
 ev('qa.stepScene(27)')
 snap('lean')
 assert ev('qa.world.inGlass && !qa.world.echo.root.visible')
 ev('qa.stepScene(16)')
 snap('mist')
 assert ev('qa.world.kit.snapshot().queue.some(q=>q.key==="liveGlass")')
 assert ev('qa.world.holding!=="live"')
 assert ev('!qa.world.inGlass && qa.world.glassBreath>0')
 ev('qa.pose(-7.72,0,-1.45,Math.PI,0)')
 snap('away')
 assert not ev('qa.world.profile.mirrorCalls')
 ev('qa.stageSet(5);qa.aim("portrait",-1.35,0,-4.86);document.querySelector("#record").click();qa.stepScene(38)')
 assert ev('qa.world.foe.root.visible')
 snap('strike')
 ev('qa.stepScene(17);document.querySelector("#panel button").click();qa.aim("entry",0,0,7.3);qa.use()')
 assert ev('qa.mode==="parting"')
 ev('window.walkFrames=[]')
 for t,name in [(2,'fear'),(8.24,'walk'),(11.49,'car'),(12.46,'open'),(13.21,'sit'),(14.71,'shut')]:
  ev("""t=>{while(qa.clock<t&&qa.mode==='parting'){
   qa.stepScene(1)
   const m=qa.world.friend.root
   walkFrames.push([m.position.x,m.position.y,m.position.z,qa.world.vehicle.doors[0].hinge.rotation.y])
  }}""",t)
  snap(name)
  ev("if(window.walkFrames){const m=qa.world.friend.root;walkFrames.push([...m.position.toArray(),qa.world.vehicle.doors[0].hinge.rotation.y])}")
  print(name,ev('walkFrames.at(-1)'),flush=True)
 ev("""()=>{for(let i=1;i<walkFrames.length;i++){
  const d=walkFrames[i].slice(0,3).map((v,j)=>v-walkFrames[i-1][j])
  if(Math.hypot(...d)>.16)throw Error('jump '+i+' '+d)
 }}""")
 ev('qa.stepScene(50)')
 assert ev('qa.playing&&qa.stage===7')
 # Stand in the kitchen while the hunter is upstairs. The same vessel
 # must slide, fall, draw attention and remain broken on a checkpoint load.
 ev('qa.pose(5.57,0,-6.14,Math.PI/2,-.37);window.cup=qa.world.loose.pieces[12];qa.stepScene(24)')
 assert ev('qa.cue==="rattle" && !cup.falling && !cup.asleep')
 snap('rattle')
 ev('qa.stepScene(33)')
 assert ev('cup.falling && cup.mesh.position.y < cup.y && cup.mesh.position.x < cup.x')
 snap('drop')
 ev('qa.stepScene(19)')
 assert ev('cup.asleep && cup.shards.visible && !cup.mesh.visible && qa.world.kit.snapshot().queue.some(q=>q.key==="liveCup")')
 ev('qa.pose(5.57,0,-6.14,Math.PI/2,-.77)')
 snap('shards')
 print('Broken vessel', ev('[qa.ai.state,qa.world.loose.hauntedCup,qa.data.fallen]'),flush=True)
 ev('document.querySelector("#phone").click();qa.stepScene(11)')
 # Draw each intermediate frame while the phone rises into view.
 for _ in range(8):
  ev('qa.world.draw=draw;qa.stepScene(1);qa.world.draw=()=>{}')
 assert ev('qa.world.holding === "live"')
 snap('phone-fa')
 ev('qa.options.lang=0;qa.world.kit.chat("aside21");qa.stepScene(20)')
 snap('phone-en')
 ev('qa.save();qa.restore()')
 assert ev('qa.playing && qa.stage===7 && qa.world.loose.marked===cup && cup.asleep && cup.shards.visible && !cup.mesh.visible')
 assert not errors,errors
 b.close()
