from pathlib import Path
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
import threading,functools,json
from playwright.sync_api import sync_playwright
import sys,os
base=Path(sys.argv[1]).resolve()
class Site(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
with ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Site,directory=str(base))) as server, sync_playwright() as pw:
 threading.Thread(target=server.serve_forever,daemon=True).start()
 root=f'http://127.0.0.1:{server.server_port}/va/'
 test=root+'preview-8/'
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'),args=['--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage'])
 ctx=b.new_context(viewport={'width':844,'height':390},locale='fa-IR',has_touch=True,is_mobile=True)
 ctx.set_default_timeout(200000)
 errors=[]
 def tab(url,version):
  p=ctx.new_page()
  p.on('pageerror',lambda e: errors.append(str(e)))
  p.on('response',lambda r: errors.append((r.status,r.url)) if r.status>=400 else None)
  p.goto(url)
  assert version in p.inner_text('#version')
  p.wait_for_function('document.getElementById("version").classList.contains("ready")')
  p.wait_for_function('navigator.serviceWorker.controller?.scriptURL===new URL("./sw.js",location.href).href')
  print(p.inner_text('#version'),p.evaluate('navigator.serviceWorker.controller.scriptURL'),flush=True)
  return p
 stable=tab(root,'6.0')
 stable.evaluate("""()=>{localStorage.setItem('villa5.game',JSON.stringify({stage:1,items:[],notes:[],position:{x:0,y:0,z:22.3,yaw:0,pitch:0}}));localStorage.setItem('villa5.tape','["6.0"]');localStorage.setItem('villa5.prefs','{"lang":0,"quality":1}') }""")
 old=stable.evaluate("Object.entries(localStorage).filter(([k])=>k.startsWith('villa5.')).sort()")
 v7=tab(root+'preview-7/','7.0')
 v7.evaluate("localStorage.setItem('av7-preview.prefs',JSON.stringify({lang:0}))")
 rv=tab(test,'8.0')
 assert rv.is_disabled('#continue') and rv.get_attribute('html','lang')=='fa'
 assert rv.evaluate('navigator.serviceWorker.getRegistrations().then(rs=>rs.length)')==3
 caches=rv.evaluate('''async()=>Object.fromEntries(await Promise.all((await caches.keys()).map(async k=>[k,(await (await caches.open(k)).keys()).map(q=>q.url)])))''')
 print({k:len(v) for k,v in caches.items()},flush=True)
 assert len(caches)==3
 worker=(base/'va'/'preview-8'/'sw.js').read_text()
 files=json.JSONDecoder().raw_decode(worker.split('files=',1)[1])[0]
 expected={test+name for name in files}
 for k,urls in caches.items():
  if k.startswith('villa-'):assert len(urls)==39 and not any(u.startswith(test) for u in urls)
  elif k.startswith('av7-preview-'):assert len(urls)==68 and all(u.startswith(root+'preview-7/') for u in urls)
  else:assert k.startswith('av8-preview-') and set(urls)==expected
 rv.screenshot(path=base/'pages8-start.jpg')
 rv.tap('#settings')
 rv.locator('#panel select').first.select_option('0')
 rv.tap('#panel button')
 ctx.set_offline(True)
 rv.reload()
 rv.tap('#new');rv.tap('#begin')
 rv.tap('#skip')
 rv.wait_for_selector('#hud')
 rv.screenshot(path=base/'pages8-playing.jpg')
 rv.tap('#record')
 rv.wait_for_selector('#finder')
 rv.wait_for_timeout(1450)
 rv.tap('#record')
 rv.wait_for_function("JSON.parse(localStorage['av8-preview.tape']).length>0")
 rv.tap('#pause')
 assert rv.evaluate("JSON.parse(localStorage['av8-preview.game']).stage===0")
 assert rv.evaluate("Object.entries(localStorage).filter(([k])=>k.startsWith('villa5.')).sort()")==old
 assert rv.evaluate("JSON.parse(localStorage['av8-preview.prefs']).quality===0")
 rv.reload()
 rv.wait_for_selector('#continue:enabled')
 v7.reload()
 assert '7.0' in v7.inner_text('#version') and v7.get_attribute('html','lang')=='en'
 stable.reload()
 stable.wait_for_selector('#continue:enabled')
 assert '6.0' in stable.inner_text('#version') and '8.0' in rv.inner_text('#version')
 assert stable.get_attribute('html','lang')=='en' and rv.get_attribute('html','lang')=='fa'
 assert not errors,errors
 print('All three versions reopened offline with separate checkpoints, recordings and settings.',flush=True)
 b.close()
 server.shutdown()
