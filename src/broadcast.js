import * as T from 'three'
import { mat, box, group, orb, rod, ring, freeze, black, iron, red, glass, pi } from './mesh.js'
import { cameraModel } from './furniture.js'
import { prefs, tr } from './ui.js'

const skin = [0xc59671, -1, 0.22],
  sleeve = [0x4d565a, 13, 0.14],
  rubber = [0x23262b, -1, 0.15, 0.25]
// Loft across the thenar pad and thumb joints, keeping shallow creases and a
// continuous silhouette. The left hand rolls round the phone's side rail.
function gripSurface(parent, sign, loops, thumb = false) {
  const count = 16
  const position = [],
    uv = [],
    index = [],
    pigment = [],
    surface = []
  for (let i = 0; i < loops.length; i++) {
    const [x, y, z, r, d, shade] = loops[i]
    const before = loops[Math.max(0, i - 1)],
      after = loops[Math.min(loops.length - 1, i + 1)]
    const angle = thumb ? Math.atan2(after[0] - before[0], after[1] - before[1]) : 0
    for (let j = 0; j < count; j++) {
      const a = (j * 2 * pi) / count,
        h = Math.cos(a) * r
      const k = i * count + j,
        b = i * count + ((j + 1) % count)
      position.push(sign * (x + h * Math.cos(angle)), y - h * Math.sin(angle), z + d * Math.sin(a))
      uv.push(j / count, i / loops.length)
      const tone = shade * (1 - 0.19 * Math.max(0, -Math.sin(a)))
      pigment.push(0.78 * tone, 0.56 * tone, 0.435 * tone)
      surface.push(-1, 0.22, 0)
      if (i)
        index.push(
          ...(sign > 0
            ? [k - count, k, b, b, b - count, k - count]
            : [k - count, b, k, b, k - count, b - count]),
        )
    }
  }
  const geo = new T.BufferGeometry()
  for (const [name, buf] of Object.entries({ position, uv, pigment, surface }))
    geo.setAttribute(name, new T.Float32BufferAttribute(buf, name === 'uv' ? 2 : 3))
  geo.setIndex(index)
  geo.computeVertexNormals()
  parent.add(new T.Mesh(geo, mat))
}
function hand(parent, sign, phone = false) {
  const wrist = group(parent, sign * (phone ? 0.056 : 0.044), phone ? -0.079 : -0.068, 0.011)
  rod(wrist, [sign * 0.102, -0.204, 0.132], [sign * 0.017, -0.052, 0.006], 0.066, sleeve, 0.043, 18)
  rod(wrist, [sign * 0.031, -0.072, 0.019], [sign * 0.012, -0.039, 0.002], 0.048, rubber, 0.043, 18)
  gripSurface(wrist, sign, [
    [0.015, -0.058, 0.002, 0.028, 0.024, 0.65],
    [0.012, -0.038, 0.002, 0.03, 0.025, 0.85],
    [0.009, -0.025, 0.0, 0.032, 0.024, 0.94],
    [0.009, -0.013, -0.002, 0.032, 0.024, 0.98],
    [0.012, 0.002, -0.005, 0.026, 0.024, 1],
    [0.016, 0.012, -0.009, 0.021, 0.023, 0.98],
    [0.017, 0.021, -0.011, 0.017, 0.018, 0.95],
    [0.016, 0.032, -0.013, 0.013, 0.012, 0.89],
    [0.015, 0.043, -0.015, 0.008, 0.01, 0.84],
    [0.015, 0.046, -0.014, 0, 0, 0.81],
  ])
  for (let i = 0; i < 4; i++) {
    const y = 0.056 - i * 0.0195,
      outside = 0.014 - 0.001 * i,
      depth = phone ? -0.03 : -0.047
    const l = 0.059 - 0.006 * Math.abs(i - 1),
      r = 0.0095 - i * 0.0004
    const knuckle = [outside * sign, y, -0.013]
    rod(wrist, [0.021 * sign, y - 0.016, -0.008], knuckle, r + 0.001, skin, r, 12)
    orb(wrist, ...knuckle, r, r, r, [0xbc8969, -1, 0.22], 14)
    rod(wrist, knuckle, [-0.005 * sign, y + 0.005, depth], r, skin, r - 0.0006, 12)
    orb(wrist, -0.005 * sign, y + 0.005, depth, r, r, r, skin)
    rod(wrist, [-0.005 * sign, y + 0.005, depth], [-l * sign, y, depth], r, skin, r - 0.001)
  }
  gripSurface(
    wrist,
    sign,
    [
      [0.017, -0.029, 0.007, 0.015, 0.013, 0.85],
      [0.015, -0.014, 0.014, 0.019, 0.015, 0.94],
      [0.013, -0.003, 0.016, 0.018, 0.014, 0.96],
      [0.009, 0.009, 0.018, 0.0148, 0.0126, 1],
      [0.006, 0.015, 0.019, 0.0139, 0.012, 1],
      [0.002, 0.021, 0.018, 0.012, 0.011, 0.97],
      [-0.003, 0.027, 0.017, 0.011, 0.0106, 1],
      [-0.006, 0.03, 0.016, 0.0114, 0.0109, 0.98],
      [-0.0069, 0.031, 0.0158, 0.0111, 0.0106, 0.83],
      [-0.008, 0.032, 0.0156, 0.011, 0.0105, 1],
      [-0.014, 0.037, 0.014, 0.0102, 0.01, 1.05],
      [-0.021, 0.042, 0.013, 0.009, 0.009, 1.07],
      [-0.025, 0.044, 0.013, 0.006, 0.006, 1.04],
      [-0.027, 0.045, 0.013, 0, 0, 1],
    ],
    true,
  )
  const nail = orb(
    wrist,
    -sign * 0.017,
    0.039,
    0.023,
    0.0065,
    0.008,
    0.0019,
    [0xdeb197, -1, 0.22],
    16,
  )
  nail.rotation.set(-0.19, 0.08 * sign, sign * 0.87)
}
// Use two lines on the handset. Squeezing a long sentence into one line
// made the characters almost indistinguishable in a landscape viewport.
function paintChat(ctx, fa, audience, queue) {
  const x = fa ? 360 : 24
  ctx.save()
  ctx.direction = 'ltr'
  ctx.textAlign = 'left'
  ctx.fillStyle = '#0c1419'
  ctx.fillRect(0, 0, 384, 720)
  ctx.fillStyle = '#bc2337'
  ctx.fillRect(22, 24, 126, 53)
  ctx.fillStyle = '#fff'
  ctx.font = 'bold 34px sans-serif'
  ctx.fillText('LIVE', 44, 63)
  ctx.textAlign = 'right'
  ctx.fillText('◉  ' + audience.toLocaleString(fa ? 'fa-IR' : 'en-US'), 357, 63, 178)
  ctx.textAlign = fa ? 'right' : 'left'
  ctx.direction = fa ? 'rtl' : 'ltr'
  ctx.font = '28px Fa,sans-serif'
  ctx.fillStyle = '#b7c9cc'
  ctx.fillText(fa ? 'گفت‌وگوی زنده' : 'LIVE CHAT', x, 127)
  queue.forEach(({ key, name }, i) => {
    const top = 151 + i * 165
    ctx.fillStyle = '#26323a'
    ctx.fillRect(24, top, 336, 2)
    ctx.fillStyle = '#efba87'
    ctx.font = 'bold 29px sans-serif'
    ctx.direction = 'ltr'
    const inset = i === 2 ? 56 : 0
    const left = fa ? x : x + inset
    const available = 336 - inset
    ctx.fillText(name, left, top + 44, available)
    ctx.direction = fa ? 'rtl' : 'ltr'
    ctx.fillStyle = '#f8ede7'
    ctx.font = '36px Fa,sans-serif'
    const message = tr(key)
    const words = message.split(' ')
    let split = words.length
    if (ctx.measureText(message).width > available) {
      let best = Infinity
      for (let k = 1; k < words.length; k++) {
        const widest = Math.max(
          ctx.measureText(words.slice(0, k).join(' ')).width,
          ctx.measureText(words.slice(k).join(' ')).width,
        )
        if (widest < best) {
          split = k
          best = widest
        }
      }
    }
    ctx.fillText(words.slice(0, split).join(' '), left, top + 91, available)
    if (split < words.length) ctx.fillText(words.slice(split).join(' '), left, top + 137, available)
  })
  ctx.fillStyle = '#a8b7b9'
  ctx.fillRect(140, 677, 104, 7)
  ctx.restore()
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
  hand(phone, -1, true)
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
  function display(root, x, y, z, w, h, width = 384, height = 720) {
    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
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
  const [lcd, led] = display(cam, 0.027, -0.004, 0.059, 0.115, 0.074, 320, 206)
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
  let raised = 0,
    audience,
    goal,
    last,
    queue,
    next,
    changed,
    unread,
    monitorReady = false,
    clock,
    quiet,
    previous
  function reset(saved) {
    monitorReady = false
    raised = quiet = 0
    clock = saved?.clock ?? 0
    audience = saved?.audience ?? 3900 + Math.floor(Math.random() * 2900)
    goal = saved?.goal ?? audience
    last = ''
    queue = saved?.queue.map(({ key, name }) => ({ key, name })) ?? []
    next = clock + 5
    previous = -1
    changed = true
    unread = saved?.unread ?? false
    badge.classList.toggle('unread', unread)
    feed.textContent = ''
  }
  function snapshot() {
    return { clock, audience, goal, unread, queue: queue.map(({ key, name }) => ({ key, name })) }
  }
  // Reuse the exact pre-overlay camera sample for the LCD, so recordings
  // contain neither a floating camera nor a recursively reflected LCD.
  function monitor(frame) {
    lcd.fillStyle = '#081113'
    lcd.fillRect(0, 0, 320, 206)
    lcd.drawImage(frame, 0, 13, 320, 180)
    lcd.strokeStyle = '#f5f0ddbd'
    lcd.lineWidth = 2
    for (const x of [18, 302])
      for (const y of [29, 177]) {
        lcd.beginPath()
        lcd.moveTo(x + (x === 18 ? 17 : -17), y)
        lcd.lineTo(x, y)
        lcd.lineTo(x, y + (y === 29 ? 13 : -13))
        lcd.stroke()
      }
    lcd.fillStyle = '#b52529'
    lcd.fillRect(32, 35, 73, 23)
    lcd.fillStyle = '#fff7ee'
    lcd.font = 'bold 17px monospace'
    lcd.fillText('● REC', 40, 53)
    lcd.fillText('+', 155, 109)
    lcd.font = '14px monospace'
    lcd.fillText('F2.8   1/60', 179, 171)
    led.needsUpdate = monitorReady = true
  }
  function chat(key) {
    if (queue.some((m) => m.key === key)) return
    const users = names.filter((name) => !queue.some((m) => m.name === name))
    queue = [...queue.slice(-2), { key, name: users[Math.floor(Math.random() * users.length)] }]
    const spike = {
      liveHunt: 1240,
      live6: 1930,
      liveNoise: 390,
      liveCup: 713,
      liveTrip: 260,
      liveWhisper: 610,
      live13: 800,
      live7: -540,
      liveCrash: 775,
      liveGlass: 931,
      liveSlats: 880,
      liveStill: 431,
      liveBox: 215,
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
          ? [0, 1, 2, 3, 4, 5, 16, 17, 20, 23]
          : stage < 6
            ? [3, 5, 6, 7, 8, 9, 17, 18, 19, 22, 23, 26]
            : [8, 9, 10, 11, 12, 13, 14, 15, 18, 21, 22, 23, 24, 25, 26, 27]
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
  // Keep the live LCD above the bottom crop and left of the touch cluster.
  // Only measure on a new grip or after the layout changes. The LCD's
  // right edge is 7 cm right of the body origin, 36 cm from the eye.
  const controls = document.getElementById('controls')
  let lastWidth, lastHeight, lastPad, gripX
  cam.scale.setScalar(0.88)
  function cameraGrip() {
    const w = window.visualViewport?.width || innerWidth
    const h = window.visualViewport?.height || innerHeight
    if (last !== 'record' || w !== lastWidth || h !== lastHeight || lastPad !== prefs.padSize) {
      lastWidth = w
      lastHeight = h
      lastPad = prefs.padSize
      const available = controls.getBoundingClientRect().left - 0.5 * w - 9
      gripX = T.MathUtils.clamp((available * 0.36) / h - 0.07, 0.042, 0.174)
    }
    return gripX
  }
  function draw(renderer, aspect, t, dt, mode, speed, step, threat) {
    let target = mode === 'live' ? phone : mode === 'record' ? cam : mode === 'light' ? light : null
    if (!target) {
      raised = 0
      last = ''
      return
    }
    const cameraX = target === cam ? cameraGrip() : 0
    if (mode !== last) {
      raised = 0
      changed = true
      last = mode
    }
    raised = Math.min(1, raised + dt * 4.3)
    for (const g of [phone, cam, light]) g.visible = g === target
    lens.aspect = aspect
    lens.updateProjectionMatrix()
    let sway = prefs.gentle ? 0 : 0.004 * Math.sin(t * (2 + speed))
    const x = target === phone ? -0.133 : 0.209
    target.position.set(
      target === cam ? cameraX : x * Math.min(1, aspect / 1.94),
      (target === phone ? 0.008 : target === cam ? -0.137 : -0.196) -
        0.19 * (1 - raised) ** 2 +
        sway,
      target === phone ? -0.318 : -0.425,
    )
    target.rotation.set(
      -0.16 + 0.5 * (1 - raised),
      target === phone ? 0.19 : -0.19,
      sway * 2 + (target === phone ? -0.079 : 0.042),
    )
    if (target === phone) {
      if (changed) {
        paintChat(ctx, prefs.lang, audience, queue)
        texture.needsUpdate = true
        changed = false
      }
    } else if (target === cam && !monitorReady) {
      lcd.fillStyle = '#081113'
      lcd.fillRect(0, 0, 320, 206)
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
    snapshot,
    monitor,
    get clock() {
      return clock
    },
    chat,
    tick,
    draw,
    get audience() {
      return audience
    },
  }
}
