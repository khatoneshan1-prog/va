import { box, group, freeze, cream, iron, red, pi, uniforms } from './mesh.js'
import { floorOf } from './navigation.js'
import { sound } from './audio.js'

// Room indices must agree with the nine-cell plan per storey in mesh.js.
export function circuit({ x, y, z }) {
  let l = floorOf({ y })
  if (l === -1) return z > 5.18 ? 7 : 4
  if (l === 2) return 31
  return (l + 1) * 9 + (z > 2 ? 6 : z < -3 ? 0 : 3) + (x < -3.4 ? 0 : x > 3.4 ? 2 : 1)
}
export function switches(w) {
  const place = (x, f, z, a) => {
    const p = group(w.geo, x, 3.6 * f + 1.29, z)
    p.rotation.y = a
    box(p, 0, 0, 0, 0.148, 0.213, 0.052, iron, 0.016)
    box(p, 0, 0, 0.028, 0.125, 0.18, 0.036, cream, 0.008)
    const lever = group(w.scene, x + Math.sin(a) * 0.06, 3.6 * f + 1.29, z + Math.cos(a) * 0.06)
    lever.rotation.order = 'YXZ'
    lever.rotation.y = a
    box(lever, 0, 0, 0, 0.066, 0.094, 0.035, iron, 0.007)
    box(lever, 0, 0.026, 0.018, 0.036, 0.009, 0.006, red)
    freeze(lever)
    w.add('switch', x + Math.sin(a) * 0.105, 3.6 * f + 1.29, z + Math.cos(a) * 0.105, {
      lever,
      angle: a,
      circuit: circuit({ x, y: f * 3.6, z }),
      range: 2.05,
    })
  }
  for (const floor of [0, 1]) {
    for (const s of [-1, 1])
      for (const z of [-7.21, -1.72, 4.27]) place(3.522 * s, floor, z, (s * pi) / 2)
    place(-3.278, floor, 7.18, pi / 2)
    place(-3.278, floor, -7.2, pi / 2)
    place(3.278, floor, -1.81, -pi / 2)
  }
  place(1.7, -1, 4.996, pi)
  place(-1.6, -1, 5.364, 0)
  place(1.56, 2, -8.86, 0)
}
export function resetPower(w, s) {
  const config = w.rules
  w.grid = {
    trip: config.trip * (0.82 + Math.random() * 0.32),
    cut: config.cut,
    linger: 0,
    warn: false,
  }
  w.blackout = false
  applyGrid(w, s)
}
export function applyGrid(w, s) {
  const bits = uniforms.rooms.value
  bits.fill(1)
  for (const i of s.cut) bits[i] = 0
  for (const a of w.items) if (a.lever) a.lever.rotation.x = bits[a.circuit] ? 0.32 : -0.32
}
export function flip(w, s, i) {
  if (s.cut.includes(i)) s.cut = s.cut.filter((x) => x !== i)
  else s.cut.push(i)
  applyGrid(w, s)
}
export function survival(w, s, p, dt, torch, hidden, ai, announce) {
  const g = w.grid,
    c = w.rules,
    room = circuit(p)
  s.elapsed += dt
  if (s.difficulty === 2 && torch) {
    s.charge = Math.max(0, s.charge - dt / 164)
    if (s.charge <= 0) {
      sound('click')
      if (s.cells > 0) {
        s.cells--
        s.charge = 1
        announce('battery')
      } else {
        torch = false
        announce('emptyCell')
      }
    }
  }
  const hunting = s.stage >= 7 && s.stage < 13
  if (hunting && !s.outage) {
    g.cut -= dt
    g.trip -= dt
    if (g.trip < 4 && !g.warn) {
      g.warn = true
      sound('currentFail', p)
    }
    if (g.trip <= 0) {
      s.outage = true
      sound('breaker', p)
      announce('tripped', 4)
    } else if (g.cut <= 0 && !hidden) {
      g.cut = c.cut * (0.81 + Math.random() * 0.55)
      if (!s.cut.includes(room)) {
        flip(w, s, room)
        const sw = w.items.find((a) => a.circuit === room)
        sound('click', sw || p)
        sound('inhale', sw || p)
      }
    }
  }
  w.blackout = s.outage || s.cut.includes(room)
  g.linger = !hidden && hunting && w.blackout ? g.linger + dt : 0
  if (g.linger > 15 / c.inspect) {
    sound('knock', p)
    ai.hear(p, 19)
    g.linger = -5
  }
  return torch
}
