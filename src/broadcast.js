import * as T from 'three'
import { box, group, orb, rod, ring, freeze, black, iron, red, glass, pi } from './mesh.js'
import { cameraModel } from './furniture.js'
import { prefs, tr } from './ui.js'

const skin = [0xc59671, -1, 0.22],
  sleeve = [0x4d565a, 13, 0.14],
  rubber = [0x23262b, -1, 0.15, 0.25]
function hand(parent, sign) {
  const wrist = group(parent, sign * 0.044, -0.068, 0.011)
  rod(wrist, [sign * 0.102, -0.204, 0.132], [sign * 0.017, -0.052, 0.006], 0.066, sleeve, 0.043, 18)
  rod(wrist, [sign * 0.031, -0.072, 0.019], [sign * 0.012, -0.039, 0.002], 0.048, rubber, 0.043, 18)
  orb(wrist, 0, -0.013, -0.009, 0.033, 0.054, 0.029, skin, 24)
  for (let i = 0; i < 4; i++) {
    let y = 0.051 - i * 0.019,
      l = 0.052 - 0.004 * Math.abs(i - 1)
    rod(wrist, [0, y * 0.42, 0], [0.016 * sign, y, -0.021], 0.011, skin, 0.01)
    rod(wrist, [0.016 * sign, y, -0.021], [-0.015 * sign, y + 0.006, -0.047], 0.01, skin, 0.009)
    orb(wrist, -0.014 * sign, y + 0.005, -0.047, 0.012, 0.009, 0.009, skin)
    rod(wrist, [-0.015 * sign, y + 0.005, -0.047], [-l * sign, y, -0.042], 0.009, skin, 0.008)
  }
  rod(wrist, [sign * 0.016, -0.025, 0.012], [sign * 0.017, 0.013, 0.026], 0.017, skin, 0.014)
  rod(wrist, [sign * 0.017, 0.013, 0.026], [-sign * 0.009, 0.043, 0.026], 0.013, skin, 0.01)
  orb(wrist, -sign * 0.009, 0.043, 0.026, 0.011, 0.014, 0.011, skin, 18).rotation.z = sign * 0.57
  orb(wrist, -sign * 0.009, 0.043, 0.036, 0.007, 0.009, 0.002, [0xd6ac91, -1, 0.2], 16).rotation.z =
    sign * 0.57
  orb(wrist, sign * 0.017, 0.013, 0.026, 0.013, 0.014, 0.013, skin, 16)
}
export function equipment() {
  const scene = new T.Scene(),
    lens = new T.PerspectiveCamera(54, 1, 0.02, 3)
  const phone = group(scene),
    cam = group(scene),
    light = group(scene)
  box(phone, 0, 0, 0, 0.098, 0.189, 0.013, iron, 0.006)
  box(phone, 0, 0, 0.005, 0.096, 0.187, 0.008, black, 0.004)
  box(phone, -0.05, 0.037, 0, 0.004, 0.03, 0.004, rubber)
  hand(phone, -1)
  const shell = cameraModel(cam, 0, 0, 0)
  shell.rotation.y = pi
  const grip = group(cam, 0.056, 0.021, 0)
  hand(grip, 1)
  box(cam, 0.083, 0.05, 0.058, 0.012, 0.005, 0.004, red)
  const torch = group(light)
  hand(torch, 1)
  for (const [z, r, h, m] of [
    [0.014, 0.033, 0.218, rubber],
    [-0.105, 0.056, 0.06, iron],
    [-0.158, 0.059, 0.046, rubber],
    [0.118, 0.038, 0.023, iron],
  ]) {
    rod(torch, [0, 0, z - h / 2], [0, 0, z + h / 2], r, m, r, 20)
  }
  for (let i = 0; i < 6; i++) ring(torch, 0, 0, -0.137 + i * 0.009, 0.056, 0.003, iron)
  box(torch, 0, 0.033, 0.012, 0.023, 0.009, 0.039, rubber, 0.004)
  for (const model of [phone, cam, light]) freeze(model)
  function display(root, x, y, z, w, h) {
    const canvas = document.createElement('canvas')
    canvas.width = 384
    canvas.height = 720
    const map = new T.CanvasTexture(canvas)
    map.colorSpace = T.SRGBColorSpace
    map.generateMipmaps = false
    map.minFilter = T.LinearFilter
    const screen = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map }))
    root.add(screen)
    screen.position.set(x, y, z)
    return [canvas.getContext('2d'), map]
  }
  const [ctx, texture] = display(phone, 0, 0, 0.0095, 0.089, 0.171)
  const [lcd, led] = display(cam, 0.027, -0.004, 0.059, 0.115, 0.074)
  const badge = document.getElementById('phone'),
    feed = document.getElementById('feed')
  const names = [
    'Nilo',
    'Farid.H',
    'raha',
    'soroosh87',
    'AVIN',
    'Saba.mp4',
    'tin4',
    'Reza_V',
    'Shayan',
    'Parnia',
    'Dorsa',
    'amir.jpg',
    'Kimia',
    'N.M',
    'shabgard',
  ]
  let stream = 0,
    audience,
    goal,
    last,
    queue,
    next,
    changed,
    unread,
    oldTime = -1,
    clock,
    quiet,
    previous
  function reset() {
    stream = clock = quiet = 0
    goal = audience = 3900 + Math.floor(Math.random() * 2900)
    last = ''
    queue = []
    next = 5
    previous = -1
    changed = true
    unread = false
    badge.classList.remove('unread')
    feed.textContent = ''
  }
  function chat(key) {
    if (queue.some((m) => m.key === key)) return
    const users = names.filter((name) => !queue.some((m) => m.name === name))
    queue = [...queue.slice(-2), { key, name: users[Math.floor(Math.random() * users.length)] }]
    const spike = {
      liveHunt: 1240,
      live6: 1930,
      liveNoise: 390,
      liveTrip: 260,
      liveWhisper: 610,
      live13: 800,
      live7: -540,
      liveCrash: 775,
    }
    goal = Math.max(2400, goal + (spike[key] ?? Math.random() * 270 - 112))
    unread = true
    changed = true
    quiet = 0
  }
  function tick(dt, mode, stage) {
    clock += dt
    quiet += dt
    if (clock >= next) {
      next = clock + 5 + Math.random() * 8
      const pool =
        stage < 2
          ? [0, 1, 2, 3, 4, 5]
          : stage < 6
            ? [3, 5, 6, 7, 8, 9]
            : [8, 9, 10, 11, 12, 13, 14, 15]
      if (quiet > 4) chat('aside' + pool[Math.floor(Math.random() * pool.length)])
    }
    if (mode === 'live') unread = false
    badge.classList.toggle('unread', unread)
    if (Math.floor(clock * 2) === previous) return
    previous = Math.floor(clock * 2)
    goal = Math.max(2400, goal + Math.random() * 29 - 15)
    audience = Math.round(audience + (goal - audience) * 0.064 + Math.random() * 13 - 6)
    const comment = queue[queue.length - 1]
    feed.textContent =
      '◉ ' +
      audience.toLocaleString(prefs.lang ? 'fa-IR' : 'en-US') +
      (comment && quiet < 4.5 ? '   ' + comment.name + '  ' + tr(comment.key) : '')
    changed = true
  }
  reset()
  function draw(renderer, aspect, t, dt, mode, speed, step, threat) {
    let target = mode === 'live' ? phone : mode === 'record' ? cam : mode === 'light' ? light : null
    if (!target) {
      stream = 0
      last = ''
      return
    }
    if (mode !== last) {
      stream = 0
      changed = true
      last = mode
    }
    stream = Math.min(1, stream + dt * 4.3)
    for (const g of [phone, cam, light]) g.visible = g === target
    lens.aspect = aspect
    lens.updateProjectionMatrix()
    let sway = prefs.gentle ? 0 : 0.004 * Math.sin(t * (2 + speed))
    const x = target === phone ? -0.17 : target === cam ? 0.195 : 0.209
    target.position.set(
      x * Math.min(1, aspect / 1.94),
      (target === phone ? -0.003 : target === cam ? -0.17 : -0.196) -
        0.19 * (1 - stream) ** 2 +
        sway,
      target === phone ? -0.389 : -0.425,
    )
    target.rotation.set(
      -0.16 + 0.5 * (1 - stream),
      target === phone ? 0.24 : -0.19,
      sway * 2 + (target === phone ? -0.079 : 0.042),
    )
    if (target === phone) {
      if (changed) {
        ctx.fillStyle = '#101b21'
        ctx.fillRect(0, 0, 384, 720)
        ctx.fillStyle = '#c4283c'
        ctx.fillRect(20, 30, 130, 54)
        ctx.fillStyle = 'white'
        ctx.font = 'bold 34px sans-serif'
        ctx.fillText('LIVE', 40, 70)
        ctx.fillText('◉  ' + audience, 220, 70)
        ctx.font = '25px monospace'
        ctx.fillStyle = '#cebc9a'
        ctx.fillText(prefs.lang ? 'گفت‌وگوی زنده' : 'LIVE CHAT', 22, 154)
        ctx.direction = prefs.lang ? 'rtl' : 'ltr'
        ctx.textAlign = 'start'
        queue.forEach(({ key, name }, i) => {
          const x = prefs.lang ? 356 : 24
          ctx.fillStyle = '#d3ab82'
          ctx.font = 'bold 29px sans-serif'
          ctx.fillText(name, x, 232 + i * 129)
          ctx.fillStyle = '#f8ede7'
          ctx.font = '32px Fa,sans-serif'
          ctx.fillText(tr(key), x, 282 + i * 129, 335)
        })
        ctx.direction = 'ltr'
        ctx.textAlign = 'left'
        ctx.fillStyle = '#bc3442'
        ctx.fillRect(146, 639, 92, 9)
        texture.needsUpdate = true
        changed = false
      }
    } else if (target === cam && t - oldTime > 0.23) {
      oldTime = t
      lcd.fillStyle = '#182328'
      lcd.fillRect(0, 0, 384, 720)
      lcd.strokeStyle = '#cdd3bf'
      lcd.lineWidth = 5
      lcd.strokeRect(36, 73, 312, 579)
      lcd.fillStyle = '#e65d42'
      lcd.font = 'bold 48px monospace'
      lcd.fillText('● REC', 62, 182)
      lcd.fillStyle = '#dbe2d5'
      lcd.fillText('+', 173, 385)
      lcd.font = '34px monospace'
      lcd.fillText('F2.8  1/60', 82, 596)
      led.needsUpdate = true
    }
    const auto = renderer.autoClear
    renderer.autoClear = false
    renderer.clearDepth()
    renderer.render(scene, lens)
    renderer.autoClear = auto
  }
  return {
    reset,
    chat,
    tick,
    draw,
    get audience() {
      return audience
    },
  }
}
