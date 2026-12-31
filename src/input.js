import { $, prefs } from './ui.js'
export function controls(actions, active, look) {
  let keys = {},
    stick = [0, 0],
    drag = null,
    joy = null,
    held = false
  let map = {
    KeyP: 'phone',
    KeyE: 'use',
    KeyR: 'record',
    KeyF: 'lamp',
    KeyC: 'crouch',
    KeyI: 'bag',
    Escape: 'pause',
    Space: 'use',
  }
  // A secondary touch may never synthesize a click. Act on contact and
  // ignore only its matching compatibility click, preserving assistive input.
  for (const [id, action] of Object.entries({ ...actions, prompt: actions.use })) {
    const node = $(id)
    let fromTouch = false
    node.onpointerdown = (event) => {
      // WebKit can turn a touch into a mouse click after a long WebGL
      // frame. Only another physical pointerdown begins a new gesture.
      fromTouch = event.pointerType === 'touch'
      if (!fromTouch || !active()) return
      event.preventDefault()
      action()
    }
    node.onclick = (event) => {
      if (fromTouch && event.detail) return
      if (active()) action()
    }
  }
  window.onkeydown = (e) => {
    if (!active() || e.repeat || e.altKey || e.ctrlKey || e.metaKey) return
    keys[e.code] = 1
    if (map[e.code]) {
      e.preventDefault()
      actions[map[e.code]]()
    }
  }
  window.onkeyup = (e) => delete keys[e.code]
  let canvas = $('view'),
    pad = $('joystick')
  // Capture can fail after an iOS interruption. Keep tracking the ID at
  // window level even when the browser delivers the end to another node.
  function capture(node, id) {
    try {
      node.setPointerCapture(id)
      return !!node.hasPointerCapture?.(id)
    } catch {
      return false
    }
  }
  canvas.onpointerdown = (e) => {
    if (!active() || drag || e.button > 0) return
    drag = [e.pointerId, e.clientX, e.clientY]
    capture(canvas, e.pointerId)
  }
  canvas.ondblclick = () => {
    if (active() && matchMedia('(pointer:fine)').matches)
      canvas.requestPointerLock?.()?.catch(() => {})
  }
  canvas.onpointermove = (e) => {
    if (active() && document.pointerLockElement === canvas) {
      const k = (0.65 + prefs.sensitivity * 0.029) / Math.max(innerHeight, 480)
      look(e.movementX * k, -e.movementY * k)
      return
    }
    if (!active() || drag?.[0] !== e.pointerId) return
    let scale = (0.65 + prefs.sensitivity * 0.029) / Math.max(300, innerHeight)
    look((e.clientX - drag[1]) * scale, (drag[2] - e.clientY) * scale)
    drag[1] = e.clientX
    drag[2] = e.clientY
  }

  function move(e) {
    if (!active() || e.pointerId !== joy) return
    let rect = pad.getBoundingClientRect()
    if (!rect.width) return clear()
    let r = rect.width / 2
    let x = e.clientX - rect.x - r,
      y = e.clientY - rect.y - r
    // Smooth the transition out of the dead zone. Starting just off centre
    // should not trigger a footstep or alert the hunter.
    let length = Math.hypot(x, y)
    let strength = Math.min(1, Math.max(0, (length / r - 0.13) / 0.55))
    let scale = strength / (length || 1)
    stick = [x * scale, y * scale]
    $('thumb').style.transform = 'translate(' + stick[0] * 80 + '%,' + stick[1] * 80 + '%)'
  }
  pad.onpointerdown = (e) => {
    if (!active() || joy !== null || e.button > 0) return
    joy = e.pointerId
    held = capture(pad, joy)
    move(e)
  }
  pad.onpointermove = move
  function clear() {
    joy = null
    held = false
    stick = [0, 0]
    $('thumb').style.transform = ''
  }
  function release(e) {
    if (e.pointerId === joy) clear()
    if (e.pointerId === drag?.[0]) drag = null
  }
  function reset() {
    if (document.pointerLockElement) document.exitPointerLock()
    keys = {}
    clear()
    drag = null
  }
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture'])
    window.addEventListener(type, release, true)
  window.addEventListener(
    'pointermove',
    (e) => {
      if (!e.buttons) release(e)
    },
    true,
  )
  for (const type of ['touchend', 'touchcancel'])
    window.addEventListener(
      type,
      (e) => {
        if (!e.touches.length) {
          clear()
          drag = null
        }
      },
      { passive: true, capture: true },
    )
  for (const type of ['blur', 'pagehide', 'pageshow', 'orientationchange'])
    window.addEventListener(type, reset)
  document.addEventListener('visibilitychange', reset)
  document.addEventListener('freeze', reset)
  document.addEventListener('contextmenu', (e) => e.preventDefault())
  for (let type of ['gesturestart', 'gesturechange', 'gestureend'])
    document.addEventListener(type, (e) => e.preventDefault(), { passive: false })
  return {
    reset,
    read(dt) {
      // Capture loss may not dispatch until the next native pointer event.
      // Do not feed a stale vector to physics while the browser queues it.
      if (held && !pad.hasPointerCapture(joy)) clear()
      let axis = (a, b) => (keys[a] || 0) - (keys[b] || 0)
      look(axis('ArrowRight', 'ArrowLeft') * dt * 1.94, axis('ArrowUp', 'ArrowDown') * dt * 1.68)
      return [
        axis('KeyD', 'KeyA') + stick[0],
        axis('KeyW', 'KeyS') - stick[1],
        keys.ShiftLeft || keys.ShiftRight,
      ]
    },
  }
}
