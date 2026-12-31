"""Production game in desktop WebKit with phone screen sizes and touch emulation."""
from playwright.sync_api import sync_playwright
import os

with sync_playwright() as pw:
    engine = os.environ.get('VILLA_BROWSER', 'webkit')
    browser = (pw.webkit.launch(headless=False) if engine == 'webkit' else pw.chromium.launch(
        executable_path=os.environ.get('CHROMIUM', '/usr/bin/chromium'),
        args=['--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--disable-dev-shm-usage']))
    def exercise(sizes,mobile):
        w,h=sizes[0]
        page = browser.new_page(viewport={'width': w, 'height': h}, is_mobile=mobile, has_touch=True,
                                reduced_motion='reduce', locale='fa-IR', service_workers='block')
        page.set_default_timeout(120000)
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.on('console', lambda m: errors.append(m.text[:240]) if m.type == 'error' else None)
        ev = page.evaluate
        page.goto('http://127.0.0.1:3178/')
        assert page.locator('html').get_attribute('lang') == 'fa', errors
        def visible(ids):
            failed=ev("""ids=>ids.filter(id=>{
                const button=document.getElementById(id), b=button.getBoundingClientRect()
                return !b.width||b.left<0||b.right>innerWidth||b.top<0||b.bottom>innerHeight||
                 !button.contains(document.elementFromPoint(b.x+b.width/2,b.y+b.height/2))
            })""",ids)
            assert not failed, (failed, page.viewport_size)
        if h>w:
            assert page.is_visible('#rotate') and not page.is_visible('#new')
            page.close()
            return
        visible(['new','settings','credits','language'])
        page.tap('#settings')
        assert page.locator('#panel input[type=checkbox]').nth(2).is_checked()
        page.tap('#panel button')
        print(engine, browser.version, 'Persian menu, touch, reduced motion passed')
        gl=ev("!!document.createElement('canvas').getContext('webgl2')")
        assert gl, 'WebGL 2 unavailable on runner'
        page.tap('#new');page.tap('#begin')
        page.wait_for_selector('#skip, #issue button', timeout=90000)
        assert page.is_visible('#skip'), (errors, page.locator('#issue').text_content())
        page.tap('#skip')
        page.wait_for_selector('#hud')
        for w,h in sizes:
            if (w,h) != sizes[0]:
                page.set_viewport_size(dict(width=w,height=h))
            # Wait for the engine to deliver the resize event and a layout frame.
            ev("() => new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve())))")
            print('viewport',w,h,ev("""()=>[innerWidth,innerHeight,visualViewport.width,visualViewport.height,screen.width,screen.height,
              ...['hud','joystick','record'].map(k=>{
                let r=document.getElementById(k).getBoundingClientRect()
                return [k,r.x,r.y,r.width,r.height,document.elementsFromPoint(r.x+r.width/2,r.y+r.height/2).map(el=>el.id||el.tagName).slice(0,5)]
              })]"""))
            assert ev('Math.abs(innerWidth - '+str(w)+') <= 1 && Math.abs(innerHeight - '+str(h)+') <= 1')
            assert ev("""()=> {
               const b=document.getElementById('hud').getBoundingClientRect()
               return Math.abs(b.width-innerWidth)<1 && Math.abs(b.height-innerHeight)<1
            }""")
            if w<h:
                assert page.is_visible('#rotate') and not page.is_visible('#hud')
                continue
            visible(['joystick','phone','bag','pause','sprint','lamp','crouch','use','record'])
            assert page.locator('#task').get_attribute('dir') == 'rtl'
        ev('''()=>{window.events=[]
          for(const kind of ['pointerdown','pointerup','click','pointercancel'])
            document.addEventListener(kind,e=>events.push([kind,e.pointerType,e.detail,e.target.closest('button')?.id,performance.now()]),true)
        }''')
        page.tap('#record')
        ev('() => new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve())))')
        print("record gesture",ev("events"),errors)
        page.wait_for_selector('#finder')
        page.wait_for_timeout(1200)
        page.tap('#record')
        page.wait_for_function("JSON.parse(localStorage['villa5.tape']).length>0")
        page.tap('#pause')
        page.tap('#panel button:first-of-type')
        page.wait_for_selector('#hud')
        assert not errors,errors
        print(engine, 'passed control placement, start, recording and pause',sizes)
        page.close()
    sizes=[(844,390),(390,844),(667,375),(932,430)]
    if engine=='webkit':
        # Playwright's emulated mobile WebKit can retain the original virtual screen on resize.
        # Test true mobile emulation at launch in each orientation, then resize a touch window.
        exercise([sizes[1]],True)
        exercise([sizes[0]],True)
        exercise(sizes,False)
    else:
        exercise(sizes,True)
    browser.close()
