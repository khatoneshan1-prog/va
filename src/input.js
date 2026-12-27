import { $, prefs } from './ui.js'
export function controls(actions, active, look) {
  let keys = {},
    stick = [0, 0],
    drag = null,
    joy = null
  let map = {
    KeyE: 'use',
    KeyR: 'record',
    KeyF: 'lamp',
    KeyC: 'crouch',
    KeyI: 'bag',
    Escape: 'pause',
    Space: 'use',
  }
  for (let k of Object.keys(actions)) $(k).onclick = () => actions[k]()
  $('prompt').onclick = actions.use
  window.onkeydown = (e) => {
    if (!active() || e.repeat) return
    keys[e.code] = 1
    if (map[e.code]) {
      e.preventDefault()
      actions[map[e.code]]()
    }
  }
  window.onkeyup = (e) => delete keys[e.code]
  let canvas = $('view'),
    pad = $('joystick')
  canvas.onpointerdown = (e) => {
    if (!active() || drag) return
    drag = [e.pointerId, e.clientX, e.clientY]
    canvas.setPointerCapture(e.pointerId)
  }
  canvas.onpointermove = (e) => {
    if (!active() || drag?.[0] !== e.pointerId) return
    let scale = (0.65 + prefs.sensitivity * 0.029) / Math.max(300, innerHeight)
    look((e.clientX - drag[1]) * scale, (drag[2] - e.clientY) * scale)
    drag[1] = e.clientX
    drag[2] = e.clientY
  }
  canvas.onlostpointercapture =
    canvas.onpointerup =
    canvas.onpointercancel =
      (e) => {
        if (e.pointerId === drag?.[0]) drag = null
      }
  function move(e) {
    if (e.pointerId !== joy) return
    let rect = pad.getBoundingClientRect(),
      r = rect.width / 2
    let x = e.clientX - rect.x - r,
      y = e.clientY - rect.y - r
    let d = Math.max(r * 0.68, Math.hypot(x, y))
    stick = [x / d, y / d]
    $('thumb').style.transform = 'translate(' + stick[0] * 80 + '%,' + stick[1] * 80 + '%)'
  }
  pad.onpointerdown = (e) => {
    if (joy !== null) return
    joy = e.pointerId
    pad.setPointerCapture(joy)
    move(e)
  }
  pad.onpointermove = move
  function clear() {
    joy = null
    stick = [0, 0]
    $('thumb').style.transform = ''
  }
  pad.onlostpointercapture =
    pad.onpointerup =
    pad.onpointercancel =
      (e) => {
        if (e.pointerId === joy) clear()
      }
  document.addEventListener('contextmenu', (e) => e.preventDefault())
  for (let type of ['gesturestart', 'gesturechange', 'gestureend'])
    document.addEventListener(type, (e) => e.preventDefault(), { passive: false })
  return {
    reset() {
      keys = {}
      clear()
      drag = null
    },
    read(dt) {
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
