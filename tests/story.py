from playwright.sync_api import sync_playwright
from pathlib import Path
import sys, os
base=Path(__file__).resolve().parents[2]/'scratch'
shots=base/'v8'/'story'
shots.mkdir(exist_ok=True,parents=True)
high='--high' in sys.argv
with sync_playwright() as pp:
 browser=pp.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage'])
 page=browser.new_page(viewport={'width':1120,'height':600} if high else {'width':770,'height':408},service_workers='block',has_touch=True,is_mobile=True)
 errors=[]
 page.on('pageerror',lambda e: errors.append(str(e)))
 page.on('console',lambda msg:errors.append(msg.text[:600]) if msg.type=='error' else None)
 page.route('**/game.js',lambda route:route.fulfill(path=base/'qa.js',content_type='application/javascript'))
 ev=page.evaluate
 page.add_init_script('localStorage.setItem("villa5.prefs",JSON.stringify({quality:QUALITY,autoTalk:true}));'.replace('QUALITY','2' if high else '0'))
 # Observe the real pre-overlay recording and LCD canvases in the test page.
 page.add_init_script("""const originalContext=HTMLCanvasElement.prototype.getContext;
 HTMLCanvasElement.prototype.getContext=function(...args){
  const ctx=originalContext.apply(this,args)
  if(args[0]==='2d' && this.width===320) {
   if(this.height===206) window.monitorCtx=ctx
   if(this.height===180) window.frameCtx=ctx
  }
  return ctx
 }""")
 page.goto('http://127.0.0.1:3178')
 if '--shots' in sys.argv: page.screenshot(path=shots/'menu.jpg',quality=95,animations='disabled',timeout=120000)
 page.click('#new');page.click('#begin')
 page.wait_for_selector('#skip',timeout=90000)
 def snap(name):
  if '--shots' in sys.argv:page.screenshot(path=shots/(name+'.jpg'),quality=95,animations='disabled',timeout=120000)
 def click(sel):ev('s=>document.querySelector(s).click()',sel)
 def check(n):
  assert ev('qa.stage')==n, (n,ev('qa.stage'),ev('qa.mode'),errors)
  print('stage',n,ev('qa.mode'),flush=True)
 def aim(id,x,y,z,variant=None):ev('args=>qa.aim(...args)',[id,x,y,z,variant])
 def act(id,x,y,z,variant=None):aim(id,x,y,z,variant);click('#use')
 def close():click('#panel button')
 ev('window.requestAnimationFrame=()=>0;qa.simulate(5)')
 snap('driver')
 ev('qa.simulate(22.1)')
 assert ev('qa.pane')
 snap('last-light')
 ev('qa.simulate(23)')
 assert not ev('qa.pane')
 print(ev('qa.audio'))
 assert len(ev('qa.audio.decoded'))==len(list(Path('assets/sound').glob('*.mp3')))+1 and ev('qa.audio.state')=='running'
 click('#skip')
 check(0)
 ev('qa.pose(0,0,24.27,0,.19)');snap('gate')
 act('gate',0,0,22.5)
 check(1)
 ev('qa.pose(0,0,16.9,0,.24);qa.settle()');snap('villa')
 act('entry',0,0,10.5)
 check(2)
 ev('qa.settle();qa.pose(0,0,7.83,0,.025)');snap('foyer')
 if high:
  separation=ev('qa.lighting.emitter.value.distanceTo(qa.world.camera.position)')
  assert .2<separation<.235 and ev('qa.lighting.mist.value && qa.lighting.shade.value')
 aim('drawer',6.14,0,-4.46,'fuse');snap('fuse')
 click('#use');check(2);ev('qa.settle()')
 assert ev('qa.target')=='drawer' and 'Step back' in ev("document.querySelector('#prompt').innerText")
 ev('qa.pose(6.14,0,-4.86,3.14159,-.99);qa.settle()');snap('ceramic')
 assert ev("document.querySelector('#prompt').innerText")=='Take fuse'
 click('#use');check(3)
 ev('qa.play(.018)');snap('collected')
 act('breaker',2.5,-3.6,-7.2)
 check(4)
 ev('qa.pose(-7.72,0,-.8,0,.108);qa.advanceCue(1.37)')
 assert ev('qa.inGlass')
 snap('mirror')
 ev('qa.advanceCue(2.6)')
 assert not ev('qa.inGlass')
 aim('press',-7.61,0,-5.35);snap('study');click('#use');close()
 ev('qa.pose(5.09,0,6.64,1.08,-.13)');snap('dining')
 aim('salon',-7.83,0,7);snap('salon');click('#use')
 check(5)
 ev('qa.pose(.08,0,3.74,Math.PI,.08);qa.trigger("shape")')
 assert ev('qa.cue')=='shape'
 snap('corridor')
 ev('qa.advanceCue(1.8)')
 assert not ev('qa.cue')
 aim('portrait',-1.35,0,-4.86)
 click('#record');ev('qa.play(.016);qa.stepScene(36)');assert ev('qa.lighting.latent.value')>.9;snap('portrait')
 def monitor():
  return ev("""()=>{
   const a=monitorCtx.getImageData(58,78,72,46).data
   const b=frameCtx.getImageData(58,65,72,46).data
   if(!a.every((v,i)=>v===b[i]) || qa.world.holding!=='record')throw Error('LCD differs from camera')
   return monitorCtx.canvas.toDataURL()
  }""")
 firstLCD=monitor()
 def clue(key):
  frame=ev("key=>JSON.parse(localStorage.getItem('villa5.game')).stills[key]",key)
  assert frame.startswith('data:image/jpeg;base64,/9j/')
  assert ev("document.querySelector('#panel img.still').src")==frame
  assert ev("JSON.parse(localStorage.getItem('villa5.tape')).at(-1)")==frame
  assert ev("document.querySelector('#panel img.still').decode().then(()=>document.querySelector('#panel img.still').naturalWidth)") == 320
  snap('journal-'+key)
  return frame
 ev('qa.film()');check(6)
 portrait=clue('portrait')
 close()
 act('entry',0,0,7.3)
 assert ev('qa.mode')=='parting'
 ev('qa.simulate(2.07)');snap('arman')
 click('#skip');check(7)
 assert not ev('qa.handle')
 ev('qa.sight()');assert ev('qa.mode')=='attack'
 ev('qa.simulate(.62)');snap('witness');ev('qa.simulate(1.6)');close()
 page.wait_for_timeout(200)
 check(7)
 # No entity in the room to the eye. Each time the camera is put away
 # the same posture is one step closer on the next exposure.
 ev('qa.pose(.08,0,3.54,Math.PI,0);qa.trigger("negative")')
 assert ev('qa.cue')=='negative'
 distance=99
 for j in range(3):
  assert not ev('qa.world.echo.root.visible')
  click('#record')
  ev('qa.play(.016)')
  assert ev('qa.world.echo.root.visible')
  current=ev('qa.world.echo.root.position.z-qa.player.z')
  assert 0<current<distance,(distance,current)
  distance=current
  snap(f'negative-{j}')
  click('#record')
  ev('qa.play(.016)')
 assert not ev('qa.cue') and not ev('qa.world.echo.root.visible')
 act('tv',-4.75,0,4.89)
 ev('qa.advanceCue(1)')
 assert ev('qa.world.receiver.active')
 snap('transmission')
 ev('qa.advanceCue(1.7)')
 assert not ev('qa.world.receiver.changed')
 snap('silent-hall')
 click('#record')
 ev('qa.play(.027)')
 assert ev('qa.world.receiver.changed')
 snap('transmission-return')
 click('#record')
 ev('qa.advanceCue(4.3)')
 assert not ev('qa.world.receiver.active')
 act('develop',7,3.6,.184)
 ev('qa.advanceCue(.32)')
 assert ev('qa.world.tray.active && !qa.world.tray.amount')
 assert ev('document.querySelector("#prompt").innerText')=='Turn off the flashlight'
 click('#lamp')
 ev('qa.advanceCue(1.82)')
 assert ev('qa.world.tray.amount>.5 && !qa.world.tray.complete')
 snap('developing')
 ev('qa.advanceCue(1.67)')
 assert ev('qa.world.tray.complete')
 snap('exposure')
 click('#lamp')
 ev('qa.pose(6.81,3.6,.32,-.236,-.125);qa.advanceCue(1.37)')
 snap('press-open')
 ev('qa.advanceCue(2.64)')
 assert not ev('qa.world.tray.active')
 act('bird',7.79,3.6,6.48)
 ev('qa.advanceCue(1.44)');snap('music-box')
 ev('qa.advanceCue(3.35)');assert ev('qa.chimes')==6
 ev('qa.advanceCue(2.5)')
 act('gramophone',9.49,3.6,-7.067)
 assert ev('qa.world.recordPlayer.playing')
 ev('qa.pose(8.95,3.6,-6.83,.349,-.04)')
 snap('gramophone')
 act('wardrobe',-5.46,3.6,7)
 def check_hiding():
  ev('qa.finishHide()')
  assert ev('''() => {
   let el=s=>document.getElementById(s)
   return !el('blind').hidden && +getComputedStyle(el('hud')).zIndex>+getComputedStyle(el('blind')).zIndex &&
   ['mission','cross','prompt','joystick','use','bag','pause','sprint','lamp','record','crouch'].every(id=>{
   let node=el(id),b=node.getBoundingClientRect()
   if(!b.width||!b.height||b.left<0||b.right>innerWidth||b.bottom>innerHeight)return false
   return ['mission','cross'].includes(id)||node.contains(document.elementFromPoint(b.x+b.width/2,b.y+b.height/2))
   })}''')
  print("hide camera",ev('qa.camera'))
  page.wait_for_timeout(240)
 check_hiding();snap('wardrobe')
 ev('qa.languages(1)');check_hiding();snap('wardrobe-fa')
 ev('qa.trigger("visitor");qa.advanceCue(3.84)')
 assert ev('qa.cue')=='visitor' and ev('qa.world.echo.root.visible')
 snap('visitor')
 ev('qa.advanceCue(2.4)')
 assert not ev('qa.world.echo.root.visible')
 page.tap('#use');ev('qa.finishHide()')
 assert ev('document.querySelector("#blind").hidden')
 ev('qa.languages(0)')
 act('bed',-7.15,3.6,5.44);check_hiding();snap('under-bed')
 page.keyboard.press('e');ev('qa.finishHide()')
 assert ev('document.querySelector("#blind").hidden')
 act('drawer',-6.07,3.6,4.15,'key')
 check(7);ev('qa.settle()');snap('letter')
 assert ev("document.querySelector('#prompt').innerText")=='Take key and letter'
 click('#use');check(8);close()
 act('attic',1.35,3.6,5.65)
 check(9)
 ev('qa.pose(1.35,7.2,-3.01,-.47,.049);qa.settle()');snap('rafters')
 aim('plate',0,7.2,-6.27)
 click('#record');ev('qa.play(.016)');snap('attic')
 assert monitor()!=firstLCD
 ev('qa.film()');check(10)
 plate=clue('plate')
 assert portrait != plate
 click('#panel summary')
 assert ev("document.querySelector('#panel details').open")
 close()
 click('#bag')
 ev("""Array.from(document.querySelectorAll('#panel button')).find(b=>b.textContent==='Family portrait').click()""")
 assert ev("document.querySelector('#panel img.still').src")==portrait
 close()
 click('#panel button:last-of-type')
 assert ev('qa.mode')=='play'
 print('Journal retained both captures across pursuit, retry, and replacement tape')
 act('vault',0,-3.6,3.6)
 for i in [7,1,3]:click('#panel button:nth-of-type('+str(i)+')')
 check(11)
 ev('qa.play(.016)');assert ev('qa.curtain')
 ev('qa.settle();qa.pose(0,-3.6,5.96,3.14159,-.09)');snap('screening')
 ev('qa.pose(.2,-3.6,7.37,1.28,-.29)');snap('empty-chair')
 act('reel',0,-3.6,6.65);check(12);close()
 act('salon',-7.83,0,7);assert ev('qa.mode')=='panel';click('#panel button');check(13)
 assert ev('qa.handle')
 ev('qa.pose(6,0,24,0,0)')
 assert ev('qa.mode')=='play'
 ev('qa.moveEnd()')
 assert ev('qa.mode')=='ending'
 ev('qa.stepScene(363,30)')
 assert ev("qa.world.foe.root.visible && qa.world.vehicle.root.position.z>60 && document.querySelector('#view').style.filter==='brightness(1)'")
 snap('ending')
 ev('qa.simulate(15)')
 assert ev('qa.mode')=='panel'
 assert not errors,errors
 print(ev('qa.audio'));assert ev('qa.audio.heard')>10
 print('passed')
