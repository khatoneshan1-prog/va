"""Read the actual WebGL backing store. SwiftShader timings include a GPU readback."""
from pathlib import Path
import os, statistics
from playwright.sync_api import sync_playwright
base=Path(__file__).resolve().parents[2]/'scratch'
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'),args=['--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage'])
 p=b.new_page(viewport=dict(width=960,height=540),device_scale_factor=3,service_workers='block')
 errors=[]
 p.on('pageerror',lambda e: errors.append(str(e)))
 p.on('console',lambda m:errors.append(m.text[:340]) if m.type=='error' else None)
 p.route('**/game.js',lambda route:route.fulfill(path=base/'qa.js',content_type='application/javascript'))
 ev=p.evaluate
 p.add_init_script('localStorage.setItem("villa5.prefs",JSON.stringify({quality:0,autoTalk:true,adaptive:false}))')
 p.goto('http://127.0.0.1:3178')
 p.click('#new');p.fill('#alias','نیما');p.click('#begin')
 p.wait_for_selector('#skip',timeout=150000)
 ev('window.requestAnimationFrame=()=>0;document.querySelector("#skip").click()')
 assert ev('qa.data.name')=='نیما'
 for q,width,height,shadow in [(0,1173,660,0),(1,1920,1080,1024),(2,2560,1440,2048),(3,2880,1620,4096)]:
  report=ev("""q=>{
   let gl=document.querySelector('#view').getContext('webgl2')
   let sample=new Uint8Array(4),costs=[]
   Object.assign(qa.options,{quality:q,resolution:q,adaptive:false})
   for(let i=0;i<4;i++){
    let t=performance.now()
    qa.pose(0,0,7.83,.01*i,.025)
    gl.readPixels(20,25,1,1,gl.RGBA,gl.UNSIGNED_BYTE,sample)
    costs.push(Math.round(performance.now()-t))
   }
   return {...qa.world.profile,actual:[gl.drawingBufferWidth,gl.drawingBufferHeight],map:qa.lighting.shadow.value.image.width,shade:qa.lighting.shade.value,costs,error:gl.getError(),audio:qa.audio.state}
  }""",q)
  print('quality',q,report,'median warm ms',statistics.median(report['costs'][1:]),flush=True)
  assert report['actual']==[width,height] and report['shadow']==shadow and report['msaa']
  assert (report['map']==shadow and report['shade']==1 if q else report['shade']==0)
  assert report['audio']=='running' and not report['error'] and not errors,errors
 b.close()
