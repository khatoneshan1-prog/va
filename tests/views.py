"""Inspect high quality frame grabs at authored marks. Requires the private QA bundle."""
import sys,os,base64
from pathlib import Path
from playwright.sync_api import sync_playwright
base=Path(__file__).resolve().parents[2]/'scratch'
shots=base/'v8'/'views'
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
 page.click('#new');page.click('#begin')
 page.wait_for_selector('#skip',timeout=60000)
 def snap(name):
  page.screenshot(path=shots/(name+'.jpg'),quality=94,animations='disabled',timeout=90000)
  print(name,errors,flush=True)
 print('loaded',errors);ev('window.requestAnimationFrame=()=>0;qa.simulate(5)')
 if 'drive' in sys.argv:
  snap('driver')
  ev('qa.simulate(11)');snap('road')
  ev('qa.simulate(22.1)');snap('glance')
  ev('qa.simulate(22.72)');snap('lights-out')
 print('skip',errors);ev('document.querySelector("#skip").click();qa.settle()')
 print('ready',errors);ev('document.getElementById("hud").style.display="none";document.getElementById("view").style.filter="none"; window.w=qa.world;true')
 def view(name,pos,look,torch=.65,power=0):
  raw=ev('''([pos,look,torch,power])=>{w.camera.position.set(...pos);w.camera.lookAt(...look);w.draw(11,.016,torch,false,power,false);return document.querySelector("#view").toDataURL("image/jpeg",.944).split(",")[1]}''',[pos,look,torch,power])
  (shots/(name+".jpg")).write_bytes(base64.b64decode(raw))
  print(name,errors,flush=True)
 if 'parting' in sys.argv:
  ev('document.getElementById("hud").style.display="";qa.auto=false;qa.stageSet(6);qa.aim("entry",0,0,7.3);qa.use()')
  for i,n in enumerate([60,80,94,19,25,28,42,110,48]):
   if i in (2,3):
    ev('''()=>{const s=document.getElementById("sub")
      if(document.getElementById("speech").dataset.ready!=="true")s.click()
      s.click()}''')
   ev('n=>qa.stepScene(n)',n)
   assert ev('qa.mode')=='parting'
   if i==4: assert ev('w.friend.root.position.z>10')
   if i==8: assert ev('w.friend.root.position.z>23.5')
   snap('parting-%d'%i)
 if 'ending' in sys.argv:
  ev('document.getElementById("hud").style.display="";qa.stageSet(13);qa.moveEnd()')
  assert ev('qa.mode')=='ending'
  for t in (9.17,10.36,10.71,11.13,11.37,11.64,12.31,13.07):
   ev('t=>qa.simulate(t)',t)
   snap('turn-%d'%round(100*t))
 if 'darkroom' in sys.argv:
  ev('qa.stageSet(7);qa.settle();qa.aim("develop",7,3.6,.184)')
  view('1-east-1',[4.11,5.16,.23],[8.15,4.92,-.79],.65,.53)
  view('lab',[5.21,5.25,-1.23],[7.818,4.86,1.31],.68,.37)
  view('enlarger',[8.17,5.1,.19],[8.55,5.07,1.3],.65,.34)
  ev('qa.aim("develop",7,3.6,.184);qa.use();qa.advanceCue(.56)')
  assert ev('w.tray.active && !w.tray.amount && !w.tray.complete')
  def print_view(name):
   view(name,[7.028,4.99,.526],[7.005,4.542,1.28],0,.29)
  print_view('immersed')
  ev('document.querySelector("#lamp").click();qa.advanceCue(2)')
  print_view('exposed')
  ev('qa.advanceCue(1.49)')
  assert ev('w.tray.complete')
  print_view('developed')
  ev('qa.advanceCue(1.63)')
  view('behind',[6.81,5.08,.32],[6.18,4.96,-2.16],.48,.29)
  ev('qa.advanceCue(2.46)')
  assert ev('!w.tray.active && w.tray.complete')
 if 'cues' in sys.argv:
  ev('qa.restart();qa.stageSet(7);qa.settle();qa.pose(.08,0,3.54,Math.PI,0);qa.trigger("rush");qa.advanceCue(1.285)')
  assert ev('qa.cue')=='rush'
  snap('rush')
  ev('qa.advanceCue(.7);qa.trigger("silence");qa.advanceCue(1.45)')
  snap('hush')
  ev('qa.advanceCue(2.51);qa.trigger("flicker");qa.advanceCue(.505)')
  snap('flicker')
  ev('qa.advanceCue(2.4);qa.pose(-5.51,3.6,3.77,0,-.214)')
  snap('mantel')
  ev('qa.pose(-5.51,3.6,3.77,Math.PI,-.214);qa.pose(-5.51,3.6,3.77,0,-.214)')
  snap('mantel-turned')
  ev('qa.pose(0,0,-4.73,0,0);qa.trigger("door")')
  assert ev('qa.cue')=='door'
  ev('window.swing=w.layout.doors.find(d=>d.motion);qa.settle()')
  x,y,z,a=ev('[swing.x,swing.y,swing.z,swing.a]')
  if a: view('autonomous',[x+(-1 if x>0 else 1)*1.79,y+.229,z],[x,y,z],.74,.4)
  else: view('autonomous',[x,y+.229,z+1.79],[x,y,z],.74,.4)
 if 'equipment' in sys.argv:
  ev('w.friend.root.visible=false')
  view('sink',[7.73,1.755,-7.131],[8.04,.97,-8.29],.705,.32)
  view('hob',[9.17,1.61,-6.624],[9.776,.931,-8.35],.65,.53)
  view('galley',[5.41,1.61,-5.985],[8.74,1.2,-8.23],.78,.53)
  view('knife',[9.688,1.546,-6.22],[11.178,1.724,-6.59],.7,.58)
  view('case',[-7.73,1.51,6.716],[-7.83,1.01,5.51],.82,.38)
  ev('qa.stageSet(5);qa.settle();qa.pose(-7.83,0,6.693,0,0)')
  assert ev('qa.target')=='salon'
  view('camera',[-7.468,1.68,6.535],[-7.83,1.407,5.54],.78,.54)
  view('cameraback',[-8.26,1.51,4.573],[-7.83,1.42,5.5],.65,.39)
 if 'signal' in sys.argv:
  ev('qa.stageSet(7);qa.aim("tv",-4.75,0,4.89);qa.use();qa.advanceCue(1)')
  assert ev('w.receiver.active')
  def television(name):
   view('tv-'+name,[-4.92,1.467,4.55],[-4.693,1.226,3.54],.41,.2)
  television('departure')
  ev('qa.advanceCue(1.7)')
  assert not ev('w.receiver.changed')
  television('empty')
  ev('document.getElementById("record").click();qa.play(.027)')
  assert ev('w.receiver.changed')
  television('return')
  ev('document.getElementById("record").click();qa.advanceCue(4.3)')
  assert not ev('w.receiver.active')
  television('off')
 if 'cupboard' in sys.argv:
  def case(name):
   view('pantry-'+name,[7.61,1.48,-.405],[7.51,1.19,1.52],.66,.54)
  case('shut')
  ev('qa.aim("cabinet",7.51,0,.2);qa.use();document.querySelector("#panel button").click();qa.settle()')
  assert ev("qa.target")=='cabinet'
  case('slid')
  ev('qa.use();qa.settle()')
  assert ev('w.items.find(a=>a.cupboard).cupboard.position.x < -.295')
 if 'fixtures' in sys.argv:
  view('basin',[-7.18,1.49,-1.135],[-7.72,1.24,-2.538],.77,.53)
  view('towels',[-8.28,5.24,-1.254],[-6.55,4.81,1.796],.63,.52)
  view('washroom',[-4.262,5.18,.177],[-8.54,5.09,-.483],.59,.48)
  view('chandelier',[.69,1.62,6.97],[0,2.763,5.5],.48,.82)
  view('landing-lamp',[.55,5.19,7.6],[0,6.12,5.2],.8,.25)
  view('foyer-lit',[.04,1.654,7.796],[-.348,1.98,.173],.79,.72)
 if 'parlour' in sys.argv:
  ev('qa.stageSet(7);qa.aim("gramophone",9.49,3.6,-7.067);qa.use();qa.play(.05)')
  assert ev('w.recordPlayer.playing')
  ev('w.recordPlayer.tick(2,qa.ai)')
  view('horn',[8.95,5.24,-6.83],[9.46,5.13,-8.235],.69,.27)
  view('vinyl',[8.96,5.433,-7.62],[9.46,4.81,-8.21],.63,.31)
  view('music-room',[4.11,5.16,-5.27],[8.15,4.92,-6.29],.65,.53)
  view('bedside',[-4.8,5.25,4.91],[-8.37,4.63,5.9],.78,.5)
  view('twins',[4.18,5.17,4.67],[8.6,4.86,5.55],.58,.42)
  view('spare',[-4.13,5.15,-5.5],[-7.87,4.86,-6.62],.79,.42)
 if 'glass' in sys.argv:
  ev('w.marks.visible=true')
  view('scratches',[0,8.8,-6.27],[0,8.76,-7.86],.97,.27)
  view('black-glass',[1.17,8.7,-5.48],[0,8.76,-7.86],.54,.23)
  ev('w.marks.visible=false')
 if 'film' in sys.argv:
  ev('qa.stageSet(11);qa.pose(0,-3.6,6.25,3.14,0);qa.settle()')
  view('reel-beam',[.07,-2,5.88],[.09,-2.13,8.13],.34,.157)
  view('reel-side',[-.365,-2.1,7.35],[1.9,-2.1,6.1],.32,.157)
  view('first-print',[1.08,-2.05,7.55],[2.42,-1.92,5.372],.35,.157)
  ev('w.projector.update(.61,11,{x:1.08,y:-3.6,z:7.55,yaw:.57,pitch:0},11,false,false,false);w.projector.update(.1,11.1,{x:1.08,y:-3.6,z:7.55,yaw:3.12,pitch:0},11,false,false,false)')
  assert ev('w.projector.changed')
  view('other-print',[1.08,-2.05,7.55],[2.42,-1.92,5.372],.35,.157)
  view('projected',[2.2,-2,6.13],[.05,-2.21,7.91],.35,.157)
 if 'evidence' in sys.argv:
  ev('w.friend.root.visible=w.foe.root.visible=false')
  view('chair-reel',[-.21,-2.43,7.35],[2.13,-2.78,6.97],.6,.14)
  ev('qa.stageSet(2);qa.aim("drawer",6.14,0,-4.86,"fuse");qa.use();qa.settle()')
  view('fuse-open',[6.19,1.545,-4.86],[6.14,.815,-4.286],1,0)
  ev('qa.stageSet(7);qa.aim("drawer",-6.07,3.6,3.89,"key");qa.use();qa.settle()')
  view('letter-open',[-6.01,5.122,3.86],[-6.07,4.44,3.21],.84,.21)
 if 'lamp' in sys.argv:
  ev('w.friend.root.visible=w.foe.root.visible=false')
  view('torch-shadow',[-.17,1.53,4.35],[-1.64,.93,1.34],1,0)
  assert ev('qa.lighting.shade.value && qa.lighting.mist.value && qa.lighting.emitter.value.distanceTo(w.camera.position)>.2')
  view('torch-off',[-.17,1.53,4.35],[-1.64,.93,1.34],0,0)
  assert not ev('qa.lighting.shade.value')
  view('lamp-shadow',[6.8,1.62,3.24],[7.2,.95,6.12],1,.07)
  view('torch-floor',[0,1.56,6.2],[0,.8,-5.7],1,.12)
 if 'recheck' in sys.argv:
  ev('w.friend.root.visible=w.foe.root.visible=false')
  view('bedroom',[-4.8,5.25,4.91],[-8.37,4.63,5.9],.78,.5)
  view('bathroom',[-6.48,5.29,.125],[-10.19,4.77,-.49],.85,.57)
  view('pantry-after',[4.36,1.61,-.3],[10.23,1.42,-.49],.68,.54)
  view('sitting',[9.98,5.18,-4.64],[6.58,4.87,-7.3],.65,.62)
  view('entry-steps',[2.63,1.58,19.65],[-.61,3.6,8.95],.4)
  view('hall-ceiling',[-1.28,1.58,4.02],[-1.31,5.,.53],.71,.32)
  view('hall-on',[.14,1.56,7.63],[-.37,1.95,.85],.54,.81)
  view('pantry-door',[8.17,1.53,1.18],[8.49,1.54,-2.88],.69,.42)
  for level in (0,1):
   for j,side in enumerate([-1,1]):
    view('door-%02d'%(2+j*3+level*8),[2.74*side,level*3.6+1.6,-.5],[3.4*side,level*3.6+1.39,-.5],.54,.31)
 if 'hiding' in sys.argv:
  ev('w.friend.root.visible=w.foe.root.visible=false')
  ev('document.getElementById("hud").style.display="";qa.stageSet(4);qa.settle()')
  places=ev('w.items.filter(a=>a.hide).map(a=>a.hide)')
  visited=set()
  for j,kind in enumerate(places):
   if "twin" in sys.argv and j not in [10,14]:continue
   if not ev('j=>qa.hideAt(j)',j):
    print('blocked side',kind,j,flush=True)
    continue
   ev('qa.finishHide()')
   assert ev('qa.shelter')==kind
   page.wait_for_timeout(225)
   snap(f'{kind}-{j:02}')
   visited.add(ev('j=>{let b=w.items.filter(a=>a.hide)[j].block;return w.items.findIndex(a=>a.block===b)}',j))
   ev('qa.use();qa.finishHide()')
   assert not ev('qa.shelter')
  assert len(visited)==(2 if "twin" in sys.argv else 10),visited
 if 'rooms' in sys.argv:
  ev('w.friend.root.visible=w.foe.root.visible=false')
  for level in [0,1]:
   y=level*3.6
   for x,label in [(-1,'west'),(1,'east')]:
    for row,z in enumerate([5.5,-.5,-6]):
     view(f'{level}-{label}-{row}',[x*4.11,1.56+y,z+.73],[x*8.15,1.32+y,z-.29],.65,.53)
  for level,x in [(-1,1.35),(0,-1.35),(1,1.35)]:
   y=level*3.6
   view(f'up{level}',[x,1.58+y,3.8],[x,3.37+y,-1.12],.81,.35)
   view(f'down{level}',[x,5.18+y,-3.82],[x,2.4+y,1.52],.69,.55)
   view(f'soffit{level}',[.09,1.59+y,-3.13],[x,3.78+y,1.43],.64,.32)
  view('cellar',[-.22,-2.02,3.65],[-4,-2.4,-5.7],.78,.33)
  view('workshop',[.17,-2.02,-4.43],[8,-2.4,1.43],.78,.33)
  view('loft',[.05,8.8,-4.55],[-5,8.6,4.23],.81,.5)
  view('pantry',[8.17,1.53,1.18],[8.49,1.54,-2.88],.69,.42)
  view('hall-off',[.14,1.56,7.63],[-.37,1.95,.85],0,0)
  view('hall-on',[.14,1.56,7.63],[-.37,1.95,.85],.54,.81)
  view('hall-dark',[.14,1.56,7.63],[-.37,1.95,.85],1,.07)
  view('hall-ceiling',[-1.28,1.58,4.02],[-1.31,5.,.53],.71,.32)
  view('car-close',[.074,1.16,22.17],[-1.76,.86,25.08],.39)
  view('rear-road',[-.35,1.55,21.58],[-2.08,1.41,31.89],.36)
  view('entry-steps',[2.63,1.58,19.65],[-.61,3.6,8.95],.4)
 if 'doors' in sys.argv:
  for i,d in enumerate(ev('w.layout.doors.map(a=>[a.x,a.y,a.z,a.a])')):
   import math
   x,y,z,a=d
   sx,sz=math.sin(a),math.cos(a)
   sign=-1 if x>0 and abs(x)<4 and a or z==9 else 1
   if z>5 and y<0: sign=-1
   offset=.66 if abs(z+.5)<.2 else 1.76
   view(f'door-{i:02}',[x+sx*sign*offset,y+.26,z+sz*sign*offset],[x,y-.11,z],.57,.43)
 if 'spirit' in sys.argv:
  ev('w.foe.root.visible=true; w.foe.root.position.set(0,0,5.25);w.foe.root.rotation.y=0;w.foe.animate(2,.5,0,false,.12,"watching")')
  view('still',[.08,1.55,7.86],[0,1.26,5.25],.57,.14)
  ev('w.foe.animate(2.16,.33,1.24,false,.7,"stalking")')
  view('follow',[.54,1.58,7.2],[0,1.38,5.25],.82,.18)
  ev('w.foe.animate(4,.3,0,false,1,"attacking");w.foe.root.updateMatrixWorld()')
  ev('''()=>{let m=w.foe.head;const h=m.position.clone().set(0,.045,.02);m.localToWorld(h);w.camera.position.copy(h);w.camera.position.z+=.38;w.camera.position.y-=.04;w.camera.lookAt(h);w.draw(11,.016,.73,false,0,false)}''')
  snap('attack')
  ev('w.foe.root.visible=false')
 if 'car' in sys.argv:
  view('bonnet',[.86,1.31,21.5],[-1.88,.75,25.61],.25)
  view('boot',[-4.7,1.46,29.52],[-1.88,.8,25.61],.25)
  view('side',[2.3,.99,25.61],[-1.88,.87,25.61],.2)
  view('parked',[-2,1.53,21.8],[-1.88,.8,25.61])
 if 'face' in sys.argv:
  ev('w.friend.root.visible=true; w.friend.root.position.set(0,0,17);w.friend.root.rotation.y=0;w.friend.animate(1,.2,0,false,.35)')
  view('face',[0,1.64,17.425],[0,1.64,17],.48)
  view('profile',[.34,1.66,17.31],[0,1.64,17],.55)
  view('ear',[.39,1.64,17.014],[0,1.64,17],.62)
  view('reverse',[-.313,1.65,17.302],[0,1.64,17],.54)
  view('neck',[-.25,1.65,16.695],[0,1.64,17],.48)
  view('body',[.47,1.57,18.75],[0,1,17],.79)
 assert not errors,errors
 b.close()
