import {
  group,
  box as b,
  orb as o,
  tube as c,
  rod,
  ring,
  patch,
  freeze,
  pi,
  iron,
  oak,
  wood,
  gold,
  black,
} from './mesh.js'

const brass = [0xe0a355, -1, 0.115, 0.68]
const patina = [0x835534, -1, 0.09, 0.62]

// Mina's wind-up gramophone. The horn bends from the rear bracket and
// opens into a rolled, twelve-lobed brass bell with ribs on the outside.
export function gramophone(w, p) {
  const base = group(p, 0, 0.866, 0)
  for (const x of [-0.346, 0.346])
    for (const z of [-0.29, 0.29]) {
      o(base, x, 0.039, z, 0.041, 0.038, 0.041, patina)
      c(base, x, 0.182, z, 0.028, 0.248, gold, 0.031, 10)
    }
  b(base, 0, 0.181, 0, 0.68, 0.212, 0.57, oak, 0.024)
  for (const y of [0.092, 0.268, 0.293]) {
    b(base, 0, y, 0, 0.776, 0.043, 0.649, wood, 0.019)
    b(base, 0, y + 0.022, 0, 0.731, 0.009, 0.603, patina)
  }
  b(base, 0, 0.18, 0.284, 0.38, 0.113, 0.014, wood, 0.005)
  o(base, 0, 0.18, 0.295, 0.098, 0.041, 0.007, brass)
  o(base, 0, 0.18, 0.302, 0.062, 0.028, 0.005, patina)
  for (let i = -2; i <= 2; i++) b(base, i * 0.021, 0.18, 0.309, 0.005, 0.024, 0.003, brass)
  rod(base, [-0.333, 0.18, 0], [-0.47, 0.18, 0], 0.014, iron)
  rod(base, [-0.47, 0.18, 0], [-0.47, 0.096, 0.071], 0.015, brass)
  rod(base, [-0.47, 0.096, 0.071], [-0.569, 0.096, 0.071], 0.019, oak, 0.026)
  const disc = group(w.scene, p.position.x - 0.041, 4.804, p.position.z + 0.015)
  c(base, -0.041, 0.323, 0.015, 0.248, 0.026, patina)
  c(disc, 0, 0.004, 0, 0.241, 0.01, [0x1d1d21, -1, 0, 0.52], 0.241, 40)
  for (let k = 0; k < 8; k++)
    ring(disc, 0, 0.009, 0, 0.106 + 0.016 * k, 0.0016, 0x3c3b3b).rotation.x = pi / 2
  c(disc, 0, 0.01, 0, 0.075, 0.006, [0x942b1d, 0], 0.075, 24)
  c(disc, 0, 0.016, 0, 0.011, 0.023, brass)
  b(disc, 0.038, 0.014, 0, 0.015, 0.002, 0.056, gold)
  c(base, 0.251, 0.454, -0.223, 0.049, 0.29, patina, 0.074)
  c(base, 0.251, 0.605, -0.223, 0.061, 0.038, brass)
  const arm = group(w.scene, p.position.x + 0.251, 4.934, p.position.z - 0.223)
  rod(arm, [0, 0, 0], [-0.026, 0, 0.226], 0.022, brass)
  rod(arm, [-0.026, 0, 0.226], [-0.117, -0.037, 0.293], 0.022, brass)
  c(arm, -0.117, -0.052, 0.285, 0.045, 0.041, patina, 0.045, 16).rotation.x = pi / 2
  rod(arm, [-0.117, -0.072, 0.291], [-0.113, -0.121, 0.304], 0.007, iron, 0.002)
  const bell = group(base, 0.251, 0.62, -0.223)
  bell.rotation.y = -0.64
  function flare(u, t, pad = 0) {
    const a = u * pi * 2,
      angle = 1.423 * t,
      fluted = Math.pow(t, 3.46)
    const r = 0.051 + 0.067 * t + fluted * (0.294 + 0.017 * Math.cos(12 * a)) + pad
    return [
      Math.cos(a) * r,
      0.436 * Math.sin(angle) - Math.sin(angle) * Math.sin(a) * r,
      0.436 * (1 - Math.cos(angle)) + Math.cos(angle) * Math.sin(a) * r,
    ]
  }
  patch(bell, [0xf2bd78, 2, 0.21, 0.67], 96, 24, flarePoint)
  function flarePoint(u, v) {
    return flare(u, v)
  }
  for (let i = 0; i < 12; i++) {
    let pt = flare(i / 12, 0.17, 0.004)
    for (let j = 1; j <= 9; j++) {
      const end = flare(i / 12, 0.17 + (0.83 * j) / 9, 0.004)
      rod(bell, pt, end, 0.005, brass, 0.004, 5)
      pt = end
    }
  }
  for (let j = 0; j < 96; j++)
    rod(bell, flare(j / 96, 1), flare((j + 1) / 96, 1), 0.011, brass, 0.011, 6)
  c(bell, 0, 0.027, 0, 0.054, 0.013, black)
  for (let j = 0; j < 4; j++) {
    const q = group(p, 0.587, 0.871 + j * 0.013, 0)
    q.rotation.y = 0.036 - j * 0.096
    b(q, 0, 0, 0, 0.362, 0.011, 0.354, [j % 2 ? 0x77624f : 0xddc39e, 0])
    c(q, 0, 0.006, 0, 0.151, 0.003, black, 0.151, 24)
    c(q, 0, 0.009, 0, 0.042, 0.003, gold)
  }
  w.turntable = { disc: freeze(disc), arm: freeze(arm) }
}

export function phonograph(w, emit) {
  const { disc, arm } = w.turntable
  const target = { x: disc.position.x, y: 3.6, z: disc.position.z + 0.83 }
  let elapsed = 0,
    playing = false,
    repeat = 0,
    stop,
    previousAngle
  function reset() {
    stop?.()
    stop = null
    playing = false
    disc.rotation.y = 0
    arm.rotation.set(-0.32, 0.45, 0)
  }
  reset()
  function start() {
    if (playing) return false
    stop = emit(disc.position)
    previousAngle = disc.rotation.y
    playing = true
    elapsed = repeat = 0
    return true
  }
  function tick(dt, ai) {
    if (!playing) return
    elapsed += dt
    const v = Math.min(1, elapsed * 2.5),
      brake = Math.max(0, elapsed - 10.8)
    disc.rotation.y = previousAngle - 8.168 * (elapsed - 0.2 * v * (2 - v) - (brake * brake) / 5.2)
    arm.rotation.x = -0.32 * (1 - v)
    arm.rotation.y = 0.45 * (1 - v) - (0.41 * elapsed) / 13.4
    if (elapsed >= repeat && elapsed < 10.3) {
      ai.hear(target, 17)
      repeat += 2.52
    }
    if (elapsed >= 13.4) reset()
  }
  return {
    start,
    reset,
    tick,
    get playing() {
      return playing
    },
  }
}
