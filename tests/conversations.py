"""Simulate time beyond each line of the departure and ending. Input goes through #sub."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
base = Path(__file__).resolve().parents[2] / 'scratch'
out = base / 'v8' / 'conversations'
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
    # Observe Web Audio scheduling without replacing the audio engine or the buffers.
    page.add_init_script("""{
        const start = AudioBufferSourceNode.prototype.start
        window.cues = []
        AudioBufferSourceNode.prototype.start = function(when,offset,...rest) {
            const result = start.call(this,when,offset,...rest)
            if (!this.loop) cues.push([offset,this.buffer.duration])
            return result
        }
    }""")
    page.goto('http://127.0.0.1:3178')
    page.click('#new');page.click('#begin')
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
                ev('window.cues.length=0')
                ev('t=>qa.simulate(t+2.35)',boundary)
                assert ev('qa.mode')==mode and ev('qa.clock') < boundary
                if mode=='ending':
                    assert ev('qa.world.foe.root.visible')==(j==3)
                    if j==2:
                        assert ev('Math.cos(qa.world.camera.rotation.y)<-.7')
                    if j==3:
                        assert ev('Math.cos(qa.world.camera.rotation.y)>.99')
                        # Two different takes. The ambient hiss used to double one at random.
                        assert ev('cues.filter(([offset,d])=>d>9.9&&d<10.2).map(([offset])=>offset)')==[6.84,.42]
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
            if mode=='parting':
                ev('qa.stepScene(278)')
                assert ev("qa.world.friend.root.position.z>21")
            ev('t=>qa.simulate(t+.1)',count*duration)
            assert ev('qa.mode')==('play' if mode=='parting' else 'panel')
            print(lang,mode,len(lines),'lines held, revealed and advanced',flush=True)
    # Rapid reveals still allow the door swing, exit and camera turn to finish.
    advance = """()=>{const el = document.querySelector('#sub')
        if (document.querySelector('#speech').dataset.ready!='true') el.click()
        el.click()}"""
    ev('qa.restart();qa.stageSet(6);qa.aim("entry",0,0,7.3);qa.use();qa.stepScene(1)')
    for mode,count in [('parting',3),('ending',4)]:
        if mode=='ending':
            ev('qa.stageSet(13);qa.moveEnd();qa.stepScene(1)')
        for i in range(count):
            assert ev('qa.mode')==mode
            assert ev('document.getElementById("speech").textContent')
            ev(advance)
            if i+1<count:
                ev('qa.stepScene(19)')
        ev('qa.stepScene(44)')
        assert ev('qa.mode')==mode
        if mode=='parting':
            assert ev('qa.world.friend.root.position.z > 10 && qa.world.friend.root.visible')
        else:
            assert ev('qa.world.foe.root.visible && Math.cos(qa.world.camera.rotation.y)>.99')
        ev('qa.stepScene(278)' if mode=='parting' else 'qa.stepScene(26)')
        if mode=='parting':assert ev('qa.world.friend.root.position.z>21')
        assert ev('qa.mode')==('play' if mode=='parting' else 'panel')
        print(mode,'rapid advances preserved the action',flush=True)
    ev('qa.restart();qa.captions=false;qa.stageSet(6);qa.aim("entry",0,0,7.3);qa.use()')
    ev('cues.length=0;qa.simulate(.2)')
    assert ev('qa.world.friend.speaking && document.getElementById("sub").hidden')
    assert ev('cues.some(([offset])=>offset===1.87)')
    ev('qa.simulate(1.2)')
    assert ev('cues.filter(([offset])=>offset===1.87).length===1')
    ev('qa.simulate(3.8)')
    assert ev('!qa.world.friend.speaking && document.getElementById("sub").hidden')
    assert ev('cues.some(([offset])=>offset===.93)')
    ev('qa.simulate(10.4);qa.stepScene(276)')
    assert ev('qa.mode')=='play'
    print('Hidden subtitles retained voice cues, speaker animation and automatic progress',flush=True)
    assert not errors,errors
    browser.close()
