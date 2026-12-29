"""Simulate time beyond each line of the departure and ending. Input goes through #sub."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
base = Path(__file__).resolve().parents[2] / 'scratch'
out = base / 'v7' / 'conversations'
out.mkdir(parents=True, exist_ok=True)
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM', '/usr/bin/chromium'),
        args=['--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage'])
    page = browser.new_page(viewport=dict(width=736,height=298),is_mobile=True,has_touch=True,service_workers='block')
    errors=[]
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('console', lambda m: errors.append(m.text[:400]) if m.type=='error' else None)
    page.route('**/game.js',lambda route:route.fulfill(path=base/'qa.js',content_type='application/javascript'))
    page.add_init_script('localStorage.setItem("villa5.prefs",JSON.stringify({quality:0,autoTalk:false}))')
    page.goto('http://127.0.0.1:3178')
    page.click('#new')
    page.wait_for_selector('#skip', timeout=90000)
    ev=page.evaluate
    ev('window.requestAnimationFrame=()=>0;document.querySelector("#skip").click()')
    for lang in ['fa','en']:
        ev('n=>{qa.restart();qa.languages(n);qa.stageSet(6);qa.aim("entry",0,0,7.3);qa.use()}',int(lang=='fa'))
        for mode,count,duration in [('parting',3,3.4),('ending',4,3.5)]:
            if mode=='ending':
                ev('qa.stageSet(13);qa.moveEnd()')
            assert ev('qa.mode')==mode
            lines=set()
            for j in range(count):
                boundary=(j+1)*duration
                ev('t=>qa.simulate(t+2.35)',boundary)
                assert ev('qa.mode')==mode and ev('qa.clock') < boundary
                if mode=='ending':
                    assert ev('qa.world.foe.root.visible')==(j==3)
                    if j==2:
                        assert ev('Math.cos(qa.world.camera.rotation.y)<-.7')
                    if j==3:
                        assert ev('Math.cos(qa.world.camera.rotation.y)>.99')
                speaker=page.inner_text('#speaker')
                text=page.text_content('#speech')
                assert speaker and text and text not in lines, (mode,speaker,text)
                lines.add(text)
                if ev('document.querySelector("#speech").dataset.ready!=="true"'):
                    ev('document.querySelector("#sub").click()')
                assert ev('document.querySelector("#speech").dataset.ready==="true"')
                assert ev("""()=>{const el=document.querySelector('#sub'),r=el.getBoundingClientRect()
                    return r.x>=0&&r.right<=innerWidth+.1&&r.y>=0&&r.bottom<=innerHeight+.1&&
                    el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))}""")
                if j==count-1 or j==0:
                    page.screenshot(path=out/f'{lang}-{mode}-{j}.jpg',quality=94)
                page.tap('#sub',timeout=60000)
            ev('t=>qa.simulate(t+.1)',count*duration)
            assert ev('qa.mode')==('play' if mode=='parting' else 'panel')
            print(lang,mode,len(lines),'lines held, revealed and advanced',flush=True)
    assert not errors,errors
    browser.close()
