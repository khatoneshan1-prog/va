"""Run production mobile Chrome. Hold a line past the old timer, then advance by touch."""
from pathlib import Path
import os, sys
from playwright.sync_api import sync_playwright
base=Path(__file__).resolve().parents[2]/'scratch'/'v8'/'story'
base.mkdir(exist_ok=True,parents=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'),args=['--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage'])
 for locale,w,h in [('fa-IR',736,298),('en-US',844,390)]:
  if len(sys.argv)>1 and sys.argv[1]!=locale:continue
  p=b.new_page(is_mobile=True,has_touch=True,locale=locale,viewport=dict(width=w,height=h),service_workers='block')
  errors=[]
  p.on('pageerror',lambda e: errors.append(str(e)))
  p.on('console',lambda m:errors.append(m.text[:360]) if m.type=='error' else None)
  p.set_default_timeout(140000)
  # This is the production bundle. Use Low for input checks on software GL.
  # The separate quality test renders all four modes at full pixel density.
  p.add_init_script('localStorage.setItem("villa5.prefs",JSON.stringify({quality:0}))')
  p.goto('http://127.0.0.1:3178')
  p.tap('#new');p.tap('#begin');p.wait_for_selector('#speech')
  first=p.inner_text('#speech')
  p.wait_for_timeout(6100)
  assert p.inner_text('#speech')==first
  p.wait_for_function("document.getElementById('speech').dataset.ready==='true'")
  p.screenshot(path=base/(locale+'-sub.jpg'))
  for j in range(6):
   p.wait_for_selector('#sub',timeout=200000)
   before=p.inner_text('#speech')
   print(locale,j,before,flush=True)
   p.wait_for_function("document.getElementById('speech').dataset.ready==='true'")
   assert p.eval_on_selector('#speech',"(el)=>el.children.length>1&&[...el.children].every(w=>w.style.opacity==='1')")
   p.tap('#sub')
   p.wait_for_function("text=>document.getElementById('sub').hidden||document.getElementById('speech').textContent!==text||!document.getElementById('hud').hidden",arg=before,timeout=200000)
  p.wait_for_selector('#hud',timeout=460000)
  p.screenshot(path=base/(locale+'-walk.jpg'))
  assert p.locator('#mission').bounding_box()['height']/h<.21
  assert not errors,errors
  p.close()
 b.close()
