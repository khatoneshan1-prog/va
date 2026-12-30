"""Use real Chromium keyboard and mouse events against the game's input handlers."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[2]
with sync_playwright() as pw:
    browser = pw.chromium.launch(
        executable_path=os.environ.get('CHROMIUM', '/usr/bin/chromium'),
        args=['--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--disable-dev-shm-usage'],
    )
    page = browser.new_page(viewport=dict(width=1024, height=576), service_workers='block')
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.route('**/game.js', lambda r: r.fulfill(
        path=root / 'scratch' / 'qa.js', content_type='application/javascript'))
    page.add_init_script('localStorage.setItem("villa5.prefs",JSON.stringify({quality:0,autoTalk:true}))')
    page.goto('http://127.0.0.1:3178')
    page.click('#new')
    page.fill('#alias', 'Nasim')
    k, m, ev = page.keyboard, page.mouse, page.evaluate
    k.press('Enter')
    page.wait_for_selector('#skip', timeout=120000)
    ev('window.requestAnimationFrame=()=>0;document.querySelector("#skip").click()')
    ev('qa.world.draw=()=>{};qa.pose(0,0,24.27,0,0)')
    assert ev('qa.data.name') == 'Nasim'

    def move(*keys):
        start = ev('[qa.player.x,qa.player.z]')
        for key in keys:
            k.down(key)
        ev('qa.play(.04)')
        for key in reversed(keys):
            k.up(key)
        return ev('([x,z])=>Math.hypot(qa.player.x-x,qa.player.z-z)', start)

    walk = move('w')
    assert walk > .08 and ev('qa.player.z') < 24.27
    assert abs(walk - move('s')) < .001
    assert abs(walk - move('a')) < .001
    assert abs(walk - move('d')) < .001
    assert move('Shift', 'w') > 1.8 * walk
    k.press('c')
    assert 0 < move('s') < .6 * walk
    k.press('c')
    move('ArrowLeft')
    assert ev('qa.player.yaw') < -.06
    move('ArrowRight')
    m.move(512, 255)
    m.down()
    m.move(585, 207, steps=4)
    m.up()
    direction = ev('[qa.player.yaw,qa.player.pitch]')
    assert min(direction) > .04, direction
    m.move(540, 216)
    assert ev('[qa.player.yaw,qa.player.pitch]') == direction
    print('WASD, sprint, crouch, keyboard look, mouse drag and release passed')

    m.dblclick(532, 213)
    page.wait_for_function('document.pointerLockElement===document.querySelector("#view")', polling=50, timeout=5000)
    m.move(610, 245)
    assert ev('qa.player.yaw') != direction[0]
    k.down('w')
    k.press('Escape')
    page.wait_for_function('qa.mode==="panel" && !document.pointerLockElement', polling=50)
    ev('document.querySelector("#panel button").click()')
    assert ev('qa.playing')
    assert move() == 0
    k.up('w')
    print('Mouse capture, relative look, pause, release and input reset passed')

    light = ev('qa.lit')
    k.press('f')
    assert ev('qa.lit') != light
    k.press('f')
    ev('qa.play(.015)')
    phone = ev('qa.world.holding==="live"')
    k.press('p')
    assert ev('qa.play(.015);qa.world.holding==="live"') != phone
    k.press('r')
    assert ev('qa.play(.015);qa.world.holding==="record"')
    k.press('r')
    k.press('i')
    assert ev('qa.mode==="panel"')
    ev('document.querySelector("#panel button:last-of-type").click()')
    assert ev('qa.playing')
    ev('qa.aim("gate",0,0,22.5)')
    k.press('e')
    assert ev('qa.stage') == 1
    assert not errors, errors
    print('Torch, phone, recording, inventory and gate interaction passed')
    browser.close()
