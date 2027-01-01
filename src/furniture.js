import { movable, china } from './dynamics.js'
import { seam } from './cloth.js'
import { storage } from './storage.js'
import { darkroom } from './darkroom.js'
import { receiver } from './receiver.js'
import { washstand, faucet, linens, kitchen } from './fixtures.js'
import { gramophone } from './music-room.js'
import { mountDrawer } from './drawers.js'
import { upholstery } from './models.js'
import {
  box as b,
  orb as o,
  group,
  patch,
  rod,
  ring,
  tube as c,
  freeze,
  rand,
  wood,
  oak,
  cream,
  white,
  iron,
  gold,
  glass,
  black,
  cloth,
  lit,
  red,
  pi,
} from './mesh.js'
export function lamp(p, x, y, z, stand = false) {
  if (stand) {
    c(p, x, y + 0.31, z, 0.025, 0.59, gold)
    c(p, x, y + 0.035, z, 0.15, 0.07, iron)
  } else {
    c(p, x, y + 0.48, z, 0.012, 0.7, iron)
    c(p, x, y + 0.81, z, 0.14, 0.05, oak)
  }
  c(p, x, y + (stand ? 0.62 : 0), z, 0.145, 0.27, [0xeabb82, 0, -0.62], 0.26, 16)
  o(p, x, y + (stand ? 0.55 : -0.09), z, 0.102, 0.127, 0.102, [0xffd690, -1, -1.6])
}
function legs(p, w, h, d) {
  for (let i of [-1, 1])
    for (let j of [-1, 1]) {
      let x = i * (w / 2 - 0.095),
        z = j * (d / 2 - 0.095)
      c(p, x, h / 2, z, 0.046, h, oak, 0.025)
      c(p, x, h * 0.77, z, 0.064, 0.125, wood)
      c(p, x, 0.05, z, 0.037, 0.08, gold)
    }
}
export function table(p, w, d, h = 0.8) {
  legs(p, w, h, d)
  b(p, 0, h - 0.11, 0, w - 0.12, 0.17, d - 0.12, oak)
  b(p, 0, h, 0, w, 0.088, d, wood, 0.025)
}
function chair(p, x, z, a) {
  let q = group(p, x, 0, z)
  q.rotation.y = a
  upholstery(q)
  q.scale.set(0.91, 1.1, 1.02)
  return q
}
function book(p, x, y, z, a = 0) {
  let q = group(p, x, y, z)
  q.rotation.y = a
  b(q, 0, 0.03, 0, 0.2, 0.042, 0.28, white)
  for (let j of [0, 0.055]) b(q, 0, j, 0, 0.21, 0.012, 0.29, oak)
}
function vase(p, x, y, z) {
  c(p, x, y + 0.14, z, 0.09, 0.28, cream, 0.055)
  c(p, x, y + 0.31, z, 0.04, 0.09, white, 0.09)
  c(p, x, y + 0.38, z, 0.048, 0.075, gold)
  for (let j = 0; j < 6; j++)
    rod(
      p,
      [x, y + 0.39, z],
      [x + rand() * 0.32 - 0.16, y + 0.5 + rand() * 0.35, z + rand() * 0.25 - 0.12],
      0.007,
      oak,
    )
}
export function cameraModel(p, x, y, z) {
  let q = group(p, x, y, z)
  const leather = [0x423e37, 13],
    rim = [0x697377, -1, 0.065, 0.63]
  b(q, 0, 0, 0, 0.219, 0.135, 0.093, leather, 0.018)
  b(q, 0.079, -0.002, 0.036, 0.062, 0.133, 0.071, black, 0.019)
  b(q, -0.013, 0.071, -0.014, 0.078, 0.049, 0.082, rim, 0.011)
  b(q, -0.013, 0.079, -0.055, 0.046, 0.032, 0.011, black, 0.004)
  b(q, -0.013, 0.079, -0.062, 0.031, 0.023, 0.006, glass)
  b(q, -0.027, -0.004, -0.048, 0.134, 0.093, 0.012, black, 0.006)
  b(q, -0.027, -0.004, -0.055, 0.119, 0.078, 0.005, [0x4a5d60, -1, 0.062, 0.76])
  for (const x of [-0.082, 0.071]) {
    c(q, x, 0.075, 0, 0.024, 0.016, rim, 0.025, 12)
    c(q, x, 0.084, 0, 0.019, 0.004, black)
    b(q, x, 0.087, -0.009, 0.003, 0.003, 0.011, cream)
  }
  for (const y of [-0.04, -0.011, 0.016])
    c(q, 0.078, y, -0.054, 0.009, 0.017, rim).rotation.x = pi / 2
  const lens = group(q, -0.014, 0, 0.039)
  for (const [z, r, h, m] of [
    [0.013, 0.065, 0.021, rim],
    [0.039, 0.061, 0.041, black],
    [0.061, 0.059, 0.006, rim],
    [0.08, 0.063, 0.034, leather],
    [0.108, 0.06, 0.021, black],
    [0.118, 0.062, 0.006, rim],
    [0.121, 0.056, 0.005, black],
  ]) {
    c(lens, 0, 0, z, r, h, m, r, 20).rotation.x = pi / 2
  }
  for (let i = 0; i < 24; i++) {
    const a = (pi * i) / 12
    rod(
      lens,
      [0.063 * Math.cos(a), 0.063 * Math.sin(a), 0.067],
      [0.063 * Math.cos(a), 0.063 * Math.sin(a), 0.095],
      0.0025,
      black,
      0.0025,
      4,
    )
  }
  o(lens, 0, 0, 0.119, 0.045, 0.045, 0.01, [0x283942, -1, 0.081, 0.84], 16)
  ring(lens, 0, 0, 0.125, 0.044, 0.0018, gold)
  o(lens, -0.013, 0.018, 0.13, 0.009, 0.004, 0.001, [0x78a4ca, -1, 0.48], 8)
  o(q, 0.056, 0.044, 0.068, 0.006, 0.006, 0.004, red, 8)
  return q
}
export function furnish(world) {
  const { geo, scene, layout, add } = world
  let l = 0
  function place(x, z, w, d, a = 0, low = true) {
    let p = group(geo, x, l * 3.6, z)
    p.rotation.y = a
    let flip = Math.abs(Math.sin(a)) > 0.5
    p.userData.collider = layout.add(l, x, z, flip ? d : w, flip ? w : d, low ? 'low' : 'tall')
    return p
  }
  function action(p, id, x, y, z, extra = {}) {
    let a = p.rotation.y,
      s = Math.sin(a),
      q = Math.cos(a)
    return add(id, p.position.x + x * q + z * s, p.position.y + y, p.position.z + z * q - x * s, {
      block: p.userData.collider,
      ...extra,
    })
  }
  function rug(x, z, w, d) {
    b(geo, x, l * 3.6 + 0.012, z, w, 0.017, d, [0xd2c3ad, 6])
  }
  function wardrobe(x, z, a) {
    let p = place(x, z, 1.9, 0.85, a, false)
    // Two recessed sliding doors. They travel inside the frame, so the floor
    // footprint stays accurate even when the path in front is very narrow.
    const inset = group(scene, x, l * 3.6, z)
    inset.rotation.y = a
    const leaves = []
    rod(p, [-0.84, 2.04, -0.139], [0.84, 2.04, -0.139], 0.018, iron)
    for (const sign of [-1, 1]) {
      const coat = group(p, sign * 0.398, 0, -0.153)
      const m = sign < 0 ? [0x735847, 13] : [0x5a6565, 14]
      rod(p, [sign * 0.398, 2.05, -0.153], [sign * 0.398, 1.928, -0.153], 0.011, iron)
      for (const k of [-1, 1])
        rod(p, [sign * 0.398, 1.94, -0.153], [sign * 0.398 + k * 0.234, 1.843, -0.153], 0.019, wood)
      patch(coat, m, 30, 22, (u, v) => {
        const a = 2 * pi * u
        const radius =
          0.077 +
          0.16 * Math.min(1, v * 14) -
          0.041 * Math.sin(v * 4) +
          0.018 * Math.sin(9 * a + v * 5)
        return [
          Math.sin(a) * radius,
          1.94 - v * 1.33 + 0.02 * Math.sin(a * 5) * v,
          0.37 * Math.cos(a) * radius,
        ]
      })
      for (const k of [-1, 1])
        patch(coat, m, 12, 11, (u, v) => {
          const a = 2 * pi * u,
            r = 0.091 - 0.04 * v
          return [
            k * (0.164 + 0.108 * v) + Math.sin(a) * r,
            1.832 - v * 0.79 + 0.023 * Math.cos(5 * v),
            0.05 * v + r * Math.cos(a),
          ]
        })
      seam(world, coat, 'coat')
    }
    b(p, 0, 1.18, -0.383, 1.9, 2.32, 0.074, oak)
    for (const y of [0.09, 2.26, 2.35]) {
      b(p, 0, y, 0, 1.94, 0.09, 0.865, wood, 0.014)
      b(p, 0, y - 0.041, 0.42, 1.958, 0.014, 0.028, oak)
    }
    for (const sign of [-1, 1]) {
      b(p, 0.908 * sign, 1.18, 0, 0.084, 2.32, 0.8, oak)
      o(p, 0.7 * sign, 2.43, 0, 0.075, 0.105, 0.075, gold)
      const leaf = group(inset, sign * 0.227, 0, 0.33)
      leaves.push(leaf)
      for (const fixed of [true, false]) {
        const face = fixed ? p : leaf
        const u = fixed ? sign * 0.679 : 0,
          v = fixed ? 0.4 : 0
        b(face, u, 1.17, v, 0.454, 2.14, 0.052, wood, 0.008)
        for (const [center, height] of [
          [0.622, 0.786],
          [1.61, 1.014],
        ]) {
          b(face, u, center, v + 0.027, 0.363, height, 0.032, oak, 0.016)
          b(face, u, center, v + 0.043, 0.329, height - 0.047, 0.018, wood, 0.009)
          b(face, u, center, v - 0.026, 0.36, height, 0.018, oak)
          for (const d of [-1, 1]) {
            b(face, u + d * 0.17, center, v - 0.04, 0.022, height, 0.018, wood)
            b(face, u, center + d * height * 0.485, v - 0.04, 0.36, 0.024, 0.018, wood)
          }
        }
      }
      for (const y of [0.18, 1.05, 2.168]) b(p, sign * 0.697, y, 0.446, 0.411, 0.016, 0.018, gold)
      const grip = -sign * 0.19
      for (const y of [1.046, 1.18]) o(leaf, grip, y, 0.035, 0.025, 0.025, 0.018, gold)
      c(leaf, grip, 1.113, 0.055, 0.012, 0.14, gold)
      c(leaf, -sign * 0.205, 1.124, -0.035, 0.007, 2.08, gold)
      freeze(leaf)
    }
    action(p, 'wardrobe', 0, 1.34, 0.478, {
      inset,
      hide: 'wardrobe',
      yaw: pi - a,
      openGap(width) {
        for (const [i, leaf] of leaves.entries())
          leaf.position.x = (i * 2 - 1) * (0.227 + width * 0.5)
      },
    })
  }
  function sofa(x, z, a, w = 2.6, m = [0x86867a, 1]) {
    let p = place(x, z, w, 1.03, a)
    const upholstered = group(p)
    upholstery(upholstered, w > 2)
    if (w > 2) upholstered.scale.set(w / 2.19, 1.16, 1.04)
    else upholstered.scale.set(1.46, 1.29, 1.52)
    if (w > 2)
      b(p, 0.22 * w, 0.68, -0.182, 0.45, 0.45, 0.19, cloth, 0.083).rotation.set(-0.37, 0, 0.35)
  }
  function sillBench() {
    const q = place(10.645, -0.55, 1.69, 0.67, -pi / 2)
    table(q, 1.69, 0.67, 0.736)
    for (let k = 0; k < 4; k++) {
      const x = -0.604 + k * 0.211,
        h = 0.14 + 0.08 * (k % 2)
      c(q, x, 0.776 + h * 0.5, 0, 0.074, h, glass, 0.074, 14)
      c(q, x, 0.788 + h, 0, 0.08, 0.027, k % 2 ? iron : gold)
      c(q, x, 0.773 + h * 0.52, 0, 0.075, 0.061, [0xc0ad81, 0], 0.075, 14)
    }
    book(q, 0.484, 0.791, 0.088, -0.21)
  }
  function shelf(x, z, a, books = true) {
    let p = place(x, z, 2.1, 0.55, a, false)
    b(p, 0, 1.2, -0.25, 2.1, 2.4, 0.05, oak)
    for (let i of [-1, 1]) b(p, i * 1.015, 1.2, 0, 0.08, 2.4, 0.55, wood)
    for (let i = 0; i < 6; i++) {
      let h = 0.1 + i * 0.46
      b(p, 0, h, 0, 2.08, 0.054, 0.54, wood)
      if (i === 5) continue
      if (books)
        for (let k = 0; k < 16; k++) {
          let w = 0.063 + rand() * 0.052,
            H = 0.22 + rand() * 0.18,
            X = -0.91 + k * 0.12
          if (rand() < 0.18) continue
          b(p, X, h + 0.03 + H / 2, 0, w, H, 0.33, [
            [0xa17a5b, 0x96605b, 0x738371, 0x50516a][k % 4],
            5,
          ])
          b(p, X, h + 0.09, 0.169, w, 0.02, 0.01, gold)
        }
      else
        for (let j of [-0.67, 0.02, 0.67])
          if (rand() > 0.24) {
            b(p, j, h + 0.19, 0, 0.55, 0.31, 0.43, [0xdcbb8a, 5])
            b(p, j, h + 0.27, 0.22, 0.18, 0.07, 0.01, cream)
          }
    }
  }
  function bed(x, z, a, w) {
    let p = place(x, z, w, 2.55, a)
    legs(p, w, 0.5, 2.5)
    b(p, 0, 0.48, 0, w, 0.16, 2.52, oak, 0.045)
    b(p, 0, 0.686, 0, w - 0.04, 0.28, 2.45, cream, 0.105)
    b(p, 0, 0.95, -1.23, w, 0.97, 0.12, wood, 0.06)
    for (let i of [-1, 1]) {
      c(p, i * (w * 0.5 - 0.05), 0.78, -1.22, 0.052, 1.55, oak)
      o(p, i * (w * 0.5 - 0.05), 1.58, -1.22, 0.08, 0.08, 0.08, gold)
      b(p, i * w * 0.22, 0.87, -0.84, w * 0.43, 0.21, 0.53, cream, 0.1).rotation.z = i * 0.07
    }
    // A stitched cover drapes over the mattress on three sides. Keep the
    // bottom edge above the hiding camera and vary the folds for each bed.
    const textile = [w > 2 ? 0xa89885 : x < 0 ? 0x587374 : 0x705255, 14]
    function drape(u, v) {
      const edge = 2 * u - 1,
        drop = Math.max(0, (Math.abs(edge) - 0.84) / 0.16)
      const foot = Math.max(0, (v - 0.89) / 0.11)
      const rumple = Math.sin(9 * v + edge * 8 + x) + 0.47 * Math.sin(16 * edge - 5 * v + z)
      return [
        Math.sign(edge) *
          ((Math.min(0.84, Math.abs(edge)) * w) / 1.68 + drop * (0.048 + 0.027 * rumple)),
        0.872 +
          0.022 * rumple +
          0.012 * Math.sin(34 * edge + 17 * v) -
          0.452 * drop ** 1.36 -
          0.229 * foot ** 1.4 +
          0.22 * drop * foot,
        -0.41 + 1.86 * Math.min(0.89, v) + 0.048 * foot + 0.02 * Math.sin(15 * u + z),
      ]
    }
    const sheet = group(p)
    patch(sheet, textile, 46, 26, drape)
    for (let k of [0.085, 0.8, 0.814])
      patch(sheet, [0xab926c, 15], 46, 2, (u, v) => {
        const q = drape(u, k + 0.009 * v)
        q[1] += 0.008
        return q
      })
    patch(sheet, [0xbdb6a4, 15], 46, 9, (u, v) => {
      const q = drape(u, v * 0.083)
      q[1] += 0.026 + 0.039 * Math.sin(pi * v)
      return q
    })
    seam(world, sheet, 'blanket')
    action(p, 'bed', 0, 0.58, 1.29, { hide: 'bed', yaw: pi - a, range: 2.9 })
    for (let i of [-1, 1])
      action(p, 'bed', i * w * 0.51, 0.6, 0, { hide: 'bed', yaw: (i * pi) / 2 - a, range: 2.5 })
  }
  function drawers(x, z, a, item) {
    let p = group(geo, x, l * 3.6, z)
    p.rotation.y = a
    legs(p, 1.68, 0.28, 0.78)
    b(p, 0, 1.02, 0, 1.68, 0.088, 0.78, wood, 0.02)
    b(p, 0, 0.625, -0.36, 1.58, 0.703, 0.026, oak)
    for (const side of [-1, 1]) b(p, side * 0.772, 0.625, 0, 0.043, 0.703, 0.705, wood)
    b(p, 0, 0.243, 0, 1.647, 0.075, 0.736, wood, 0.014)
    let pivot = group(scene, x, l * 3.6, z)
    pivot.rotation.y = a
    for (let i = 2; i >= 0; i--) {
      const slide = group(pivot, 0, (i - 2) * 0.23)
      b(slide, 0, 0.86, 0.367, 1.49, 0.213, 0.07, wood, 0.014)
      b(slide, 0, 0.86, 0.403, 1.36, 0.138, 0.016, oak, 0.005)
      for (let j of [-1, 1]) o(slide, j * 0.43, 0.86, 0.435, 0.047, 0.034, 0.044, gold)
      b(slide, 0, 0.755, 0, 1.48, 0.04, 0.65, oak)
      for (let j of [-1, 1]) b(slide, j * 0.72, 0.835, 0, 0.046, 0.16, 0.66, wood)
      b(slide, 0, 0.835, -0.31, 1.407, 0.155, 0.035, oak)
      if (i === 2)
        for (const side of [-1, 1]) {
          const papers = group(slide, side * 0.448, 0.778, 0.083)
          papers.rotation.y = side * 0.13
          for (let i = 0; i < 3; i++)
            b(papers, 0, 0.004 * i, 0, 0.241, 0.003, 0.327, [0xd5b37e, 0]).rotation.y = i * 0.106
          if (side === 1)
            for (let i = 0; i < 2; i++)
              rod(
                papers,
                [-0.078 + i * 0.026, 0.014, -0.071],
                [-0.036 + i * 0.018, 0.014, 0.114],
                0.006,
                wood,
              )
          else
            b(papers, -0.043, 0.014, 0.025, 0.123, 0.174, 0.003, [0xd4b387, 9]).rotation.x = -pi / 2
        }
      freeze(slide)
      action(
        p,
        'drawer',
        0,
        0.86 + slide.position.y,
        0.46,
        mountDrawer(layout, l, x, z, a, slide, i === 2 ? item : undefined),
      )
    }
    lamp(p, -0.57, 1.066, 0, true)
    book(p, 0.23, 1.072, 0.05, 0.3)
    return p
  }
  function bathroom() {
    rug(-7.3, -0.55, 1.24, 2.3)
    let p = place(-10.2, -0.54, 2.62, 1.25, pi / 2)
    legs(p, 1.79, 0.29, 0.72)
    // Cross-section from the enamel foot, round the lip, into a recessed basin.
    const bath = [
      [0.16, 0.83, 0.323],
      [0.21, 0.97, 0.391],
      [0.46, 1.121, 0.47],
      [0.72, 1.219, 0.564],
      [0.78, 1.258, 0.591],
      [0.823, 1.231, 0.565],
      [0.829, 1.192, 0.535],
      [0.79, 1.149, 0.49],
      [0.732, 1.146, 0.484],
      [0.331, 0.927, 0.368],
      [0.263, 0.84, 0.326],
      [0.248, 0.691, 0.245],
      [0.246, 0, 0],
    ]
    patch(p, [0xd2cabb, 0, 0, 0.13], 44, bath.length - 1, (u, v, i, j) => {
      let [y, w, d] = bath[j]
      const edge = (n) => Math.sign(n) * Math.pow(Math.abs(n), 0.61)
      return [w * edge(Math.cos(pi * 2 * u)), y, d * edge(Math.sin(pi * 2 * u)), 2 * u, v]
    })
    c(p, 0.619, 0.25, 0, 0.055, 0.01, iron, 0.055, 16)
    for (let j = 0; j < 5; j++)
      c(
        p,
        0.619 + 0.026 * Math.cos(j * 1.257),
        0.256,
        0.026 * Math.sin(j * 1.257),
        0.005,
        0.002,
        black,
      )
    faucet(p, 0.76, 0.79, -0.49)
    rod(p, [-1.16, 2.52, 0.62], [1.16, 2.52, 0.62], 0.019, iron)
    for (const a of [-1, 1]) rod(p, [a * 1.16, 2.52, 0.62], [a * 1.16, 3.44, 0.62], 0.012, iron)
    const length = l === 1 ? 1.67 : 0.72
    for (let i = 0; i < 9; i++) ring(p, -1.1 + (length * i) / 8, 2.478, 0.62, 0.053, 0.006, iron)
    const shower = group(p)
    patch(shower, [0x948f82, 15], 54, 17, (u, v) => {
      const fold = Math.sin(17 * pi * u + v * 0.45)
      return [
        -1.12 + u * length - 0.063 * v,
        2.45 - 2.11 * v + 0.016 * fold,
        0.62 + fold * (0.051 + 0.047 * v) + 0.023 * Math.sin(v * 8) + 0.138 * v * v,
      ]
    })
    seam(world, shower, 'shower')
    p = place(-5.28, -2.36, 0.62, 0.94, 0)
    b(p, 0, 0.83, -0.31, 0.59, 0.56, 0.27, cream, 0.06)
    c(p, 0, 0.238, 0, 0.21, 0.45, white, 0.18)
    o(p, 0, 0.43, 0.086, 0.33, 0.2, 0.415, cream)
    o(p, 0, 0.58, 0.1, 0.232, 0.053, 0.29, black)
    const seat = ring(p, 0, 0.59, 0.1, 0.28, 0.045, white)
    seat.scale.set(0.94, 1.21, 0.64)
    seat.rotation.x = pi / 2
    c(p, 0.186, 1.116, -0.305, 0.035, 0.038, iron)
    p = place(-7.72, -2.51, 1.198, 0.727)
    washstand(p)
    linens(geo, layout, l, world)
    o(p, 0, 1.88, -0.31, 0.54, 0.68, 0.046, gold)
    o(p, 0, 1.88, -0.26, 0.48, 0.61, 0.032, glass)
  }
  function base(x, z, id) {
    let p = place(x, z, 1.7, 0.89, 0)
    table(p, 1.7, 0.89)
    const shell = [0x536061, 8, 0, 0.28]
    const rubber = [0x302e28, 13]
    b(p, 0, 0.926, 0, 1.03, 0.158, 0.545, shell, 0.028)
    b(p, 0, 1.022, 0, 1.043, 0.042, 0.558, rubber, 0.014)
    b(p, 0, 1.047, 0, 1.042, 0.016, 0.562, iron, 0.007)
    b(p, 0, 1.086, 0, 1.032, 0.068, 0.552, shell, 0.023)
    for (const s of [-1, 1]) {
      b(p, s * 0.348, 1.035, 0.291, 0.097, 0.119, 0.036, black, 0.012)
      b(p, s * 0.348, 1.063, 0.311, 0.074, 0.071, 0.016, gold, 0.006)
      rod(p, [s * 0.381, 1.036, 0.324], [s * 0.315, 1.036, 0.324], 0.009, iron)
      b(p, s * 0.144, 0.989, 0.303, 0.064, 0.08, 0.063, iron, 0.012)
      rod(p, [s * 0.144, 0.989, 0.327], [s * 0.144, 0.989, 0.402], 0.017, iron)
      for (const row of [-1, 1]) {
        b(p, s * 0.491, 1.077, row * 0.239, 0.065, 0.093, 0.084, iron, 0.016)
        b(p, s * 0.491, 0.893, row * 0.239, 0.066, 0.094, 0.084, iron, 0.016)
      }
      for (let j = 0; j < 3; j++)
        b(p, s * (0.291 + 0.053 * j), 1.121, 0, 0.017, 0.017, 0.419, rubber, 0.006)
    }
    rod(p, [-0.16, 0.989, 0.398], [0.16, 0.989, 0.398], 0.027, rubber, 0.027, 12)
    b(p, -0.356, 0.931, 0.275, 0.14, 0.044, 0.006, cream)
    for (let i = 0; i < 9; i++)
      b(p, -0.398 + i * 0.01, 0.931, 0.28, 0.003 + (i % 2) * 0.002, 0.033, 0.005, black)
    const rig = group(scene, x, 1.122, z)
    cameraModel(rig, 0, 0.48, 0)
    c(rig, 0, 0.393, 0, 0.038, 0.053, iron, 0.026)
    b(rig, 0, 0.417, 0, 0.107, 0.017, 0.081, black, 0.005)
    for (let j = 0; j < 3; j++) {
      const leg = group(rig)
      leg.rotation.y = pi * (1 + (2 * j) / 3)
      rod(leg, [0, 0.385, 0], [0, 0.144, 0.144], 0.016, iron, 0.014)
      rod(leg, [0, 0.147, 0.142], [0, 0.013, 0.224], 0.012, black)
      rod(leg, [0, 0.154, 0.138], [0, 0.132, 0.151], 0.02, black)
      o(leg, 0, 0.012, 0.224, 0.022, 0.014, 0.025, rubber, 8)
    }
    freeze(rig)
    action(p, id, 0, 1, 0.28, { rig })
  }
  rug(0, 5.83, 3.8, 4.7)
  rug(0, -6, 3.65, 4.2)
  rug(-7.5, 5.39, 4.88, 4.5)
  sofa(-10.43, 5.48, pi / 2)
  sofa(-8, 8.05, pi, 1.34, cloth)
  base(-7.83, 5.5, 'salon')
  let p = place(-4.65, 3.03, 1.74, 0.81)
  table(p, 1.74, 0.81, 0.62)
  b(p, 0, 1.18, 0, 1.35, 1.05, 0.72, wood, 0.088)
  b(p, -0.097, 1.19, 0.364, 1.03, 0.82, 0.16, black, 0.078)
  b(p, -0.097, 1.19, 0.403, 0.944, 0.733, 0.119, glass, 0.059)
  world.receiver = receiver(world, p)
  action(p, 'tv', -0.097, 1.19, 0.51)
  shelf(-8.15, 2.49, 0)
  wardrobe(-4.06, 7.53, -pi / 2)
  bathroom()
  shelf(-10.83, -5, pi / 2)
  shelf(-10.83, -7.41, pi / 2)
  p = place(-7.61, -6.8, 2.36, 1.04)
  table(p, 2.36, 1.04)
  lamp(p, -0.9, 0.85, 0, true)
  book(p, 0.76, 0.86, 0.25)
  b(p, 0.03, 0.86, 0.21, 0.32, 0.009, 0.41, white).rotation.y = -0.09
  action(p, 'table', 0, 0.42, 0.52, { hide: 'table', yaw: pi, range: 2.6 })
  action(p, 'press', 0, 0.93, 0.22)
  movable(world, chair(p, 0, -1.03, 0), 'chair', 7, layout.add(0, -7.61, -7.83, 0.56, 0.56, 'low'))
  sofa(-6, -3.86, pi, 1.4)
  rug(7.26, 5.76, 4.54, 4.02)
  p = place(7.26, 5.76, 1.46, 2.58)
  table(p, 1.46, 2.58)
  for (const sign of [-1, 1])
    action(p, 'table', 0, 0.49, sign * 1.29, { hide: 'table', yaw: sign > 0 ? pi : 0, range: 2.6 })
  const dining = (world.dining = movable(world, p, 'table', 41))
  const flowers = group(p, 0, 0.844, 0)
  vase(flowers, 0, 0, 0)
  china(world, dining, flowers, 'vase', 0.093)
  for (let i of [-1, 1])
    for (let j of [-1, 1]) {
      const seat = chair(p, i * 1.04, j * 0.69, (-i * pi) / 2)
      movable(
        world,
        seat,
        'chair',
        6.7,
        layout.add(l, 7.26 + i * 1.04, 5.76 + j * 0.69, 0.53, 0.53, 'low'),
      )
      const tumbler = group(p, i * 0.42, 0.85, j * 0.35)
      c(tumbler, 0, 0.077, 0, 0.05, 0.154, glass)
      china(world, dining, tumbler, 'glass', 0.05)
    }
  base(5.05, 3.12, 'dining')
  storage(world, place(10.73, 5.3, 2.94, 0.76, -pi / 2, false), 2.94, 1.89, 0.76)
  // The shallow pantry cabinet contains the photographer's instructions.
  p = place(7.51, 1.441, 1.32, 0.838, pi, false)
  const body = group(p, 0, 0, -0.079)
  b(body, 0, 1.13, -0.32, 1.32, 2.26, 0.072, oak)
  for (const side of [-1, 1]) {
    b(body, 0.628 * side, 1.13, 0.054, 0.061, 2.26, 0.79, wood)
    b(body, 0, 1.13 + 1.08 * side, 0.062, 1.32, 0.091, 0.8, wood)
    b(body, 0, 1.13 + 1.025 * side, 0.404, 1.265, 0.017, 0.105, gold)
  }
  for (const y of [0.66, 1.1, 1.63]) b(body, 0, y, 0, 1.26, 0.064, 0.68, wood)
  for (const x of [-0.42, -0.19, 0.34]) c(body, x, 0.842, 0.03, 0.067, 0.31, glass, 0.098)
  book(body, 0.21, 1.14, 0.098, 0.25)
  const page = group(body, -0.289, 1.138, 0.104)
  page.rotation.y = -0.18
  b(page, 0, 0, 0, 0.246, 0.012, 0.345, cream)
  for (let row = 0; row < 9; row++) {
    const width = 0.179 - (row % 3) * 0.024
    b(page, -0.092 + width / 2, 0.006, -0.109 + 0.02 * row, width, 0.001, 0.004, oak)
  }
  vase(body, -0.261, 1.664, 0)
  // A bypass door travels over a recessed stationary panel. The full track
  // and the pull remain inside the pantry footprint, even at arm's length.
  const cupboard = group(scene, 7.51, 0, 1.52)
  cupboard.rotation.y = pi
  const door = group(cupboard, -0.296, 0, 0.426)
  for (const moving of [false, true]) {
    const front = moving ? door : group(body, 0.296, 0, 0.359)
    b(front, 0, 1.13, 0, 0.604, 2.034, 0.032, wood, 0.008)
    for (const y of [0.647, 1.614]) {
      b(front, 0, y, 0.019, 0.51, 0.862, 0.018, oak, 0.006)
      b(front, 0, y, 0.029, 0.448, 0.778, 0.014, wood, 0.005)
      for (const sign of [-1, 1]) b(front, sign * 0.228, y, 0.034, 0.008, 0.782, 0.009, gold)
    }
  }
  for (const y of [1.105, 1.283]) rod(door, [0.232, y, 0.012], [0.232, y, 0.058], 0.016, gold)
  c(door, 0.232, 1.194, 0.057, 0.013, 0.216, gold)
  freeze(door)
  action(p, 'cabinet', 0, 1.26, 0.409, {
    cupboard: door,
    movePanel(dt) {
      const end = this.out ? 0.296 : -0.296
      door.position.x += (end - door.position.x) * Math.min(1, dt * 8)
    },
  })
  sillBench()
  shelf(6.08, -2.51, 0, false)
  wardrobe(5.66, 1.48, pi)
  p = place(8, -8.227, 5.85, 1.284)
  p = group(p, 0, 0, -0.093)
  for (let i of [-1, 0, 1]) {
    let q = group(p, i * 1.9)
    if (i !== 0) {
      storage(world, q, 1.9, 0.96, 1)
      let s = group(q, 0, 1.99, -0.27)
      storage(world, s, 1.82, 0.94, 0.52)
    }
  }
  kitchen(p)
  storage(world, p, 1.84, 0.96, 1, false, true)
  layout.add(0, 11.226, -6.475, 0.212, 1.38, 'frame')
  p = place(10.54, -4.58, 1.24, 1.08, -pi / 2, false)
  storage(world, p, 1.24, 2.34, 1.03, true)
  drawers(6.14, -3.595, pi, 'fuse')
  drawers(-8.39, -3.641, pi)
  p = place(7.98, -6.055, 1.52, 0.83)
  table(p, 1.52, 0.83)
  book(p, -0.4, 0.85, -0.046)
  action(p, 'table', 0, 0.51, 0.415, { hide: 'table', yaw: pi, range: 2.55 })
  action(p, 'table', 0, 0.51, -0.415, { hide: 'table', yaw: 0, range: 2.55 })
  const prep = movable(world, p, 'table', 22)
  for (let x of [0.29, 0.53]) {
    const bottle = group(p, x, 0.844, 0.118)
    c(bottle, 0, 0.114, 0, 0.061, 0.228, glass, 0.057, 16)
    c(bottle, 0, 0.241, 0, 0.023, 0.044, glass, 0.061, 16)
    c(bottle, 0, 0.302, 0, 0.023, 0.081, glass)
    c(bottle, 0, 0.14, 0, 0.062, 0.094, [0xb59869, 15], 0.062, 16)
    c(bottle, 0, 0.348, 0, 0.025, 0.018, gold)
    china(world, prep, bottle, 'glass', 0.062)
  }
  l = 1
  rug(0, -6, 4, 3.75)
  rug(0, 6, 3.9, 4)
  bed(-9.45, 5.44, pi / 2, 2.44)
  rug(-7.34, 5.41, 3, 4.1)
  wardrobe(-5.46, 8.22, pi)
  drawers(-6.07, 2.64, 0, 'key')
  bathroom()
  bed(-7.86, -7.42, 0, 1.55)
  rug(-7.693, -4.63, 3.367, 2.259)
  for (const [x, z, a] of [
    [-6.401, -7.941, 0],
    [-9.44, 3.51, pi / 2],
    [-9.44, 7.476, pi / 2],
  ]) {
    const q = place(x, z, 0.795, 0.651, a)
    table(q, 0.795, 0.651, 0.673)
    lamp(q, -0.104, 0.717, -0.052, true)
    book(q, 0.207, 0.723, 0.113, -0.14)
    b(q, 0, 0.224, 0, 0.71, 0.052, 0.584, oak, 0.014)
    book(q, 0.057, 0.253, -0.055, 0.032)
  }
  rug(7.311, 4.337, 4.791, 2.114)
  shelf(-10.78, -5.7, pi / 2)
  drawers(-5.1, -3.67, pi)
  bed(6.26, 7.37, pi, 1.42)
  bed(9.32, 7.37, pi, 1.42)
  wardrobe(9.3, 2.62, 0)
  sillBench()
  wardrobe(6.2, -2.38, 0)
  p = place(7.59, 1.36, 3.04, 0.99, pi, false)
  table(p, 3.04, 0.99, 0.835)
  darkroom(world, p)
  sofa(10.5, -5.31, -pi / 2)
  rug(7, -6, 3, 4)
  shelf(5.036, -8.43, 0)
  p = place(9.51, -8.227, 1.74, 0.91)
  table(p, 1.74, 0.91, 0.82)
  gramophone(world, p)
  action(p, 'gramophone', 0, 1.344, 0.245)
  // A pair of chairs faces the horn. Keep a clear path between them and the door.
  sofa(5.72, -4.12, pi, 1.22)
  p = place(8.843, -5.863, 1.146, 0.782)
  table(p, 1.146, 0.782, 0.51)
  book(p, -0.27, 0.569, 0, -0.16)
  book(p, -0.287, 0.628, -0.02, 0.06)
  c(p, 0.31, 0.562, 0, 0.148, 0.016, cream, 0.133, 16)
  c(p, 0.31, 0.643, 0, 0.081, 0.142, cream, 0.061, 16)
  c(p, 0.31, 0.715, 0, 0.069, 0.003, 0x251810)
  ring(p, 0.391, 0.654, 0, 0.041, 0.009, gold)
  movable(world, p, 'table', 14)
  p = drawers(7.93, -3.68, pi)
  vase(p, 0.58, 1.069, -0.08)
  l = 2
  for (let i = 0; i < 4; i++) {
    shelf(-10.77, -7 + i * 4, pi / 2, false)
    shelf(10.82, -7 + i * 4, -pi / 2, false)
  }
  for (const [x, z] of [
    [-7.8, 4.92],
    [7.54, 2.34],
    [5.6, -6.12],
  ]) {
    const stool = place(x, z, 0.48, 0.48)
    legs(stool, 0.51, 0.54, 0.51)
    c(stool, 0, 0.531, 0, 0.263, 0.069, oak, 0.264, 24)
    c(stool, 0, 0.577, 0, 0.244, 0.037, cloth, 0.25, 24)
    movable(world, stool, 'stool', 4.1)
  }
  sofa(-6, 4, 0.0)
  wardrobe(7, -5.76, 0)
  rug(0, -6.2, 3.35, 3.24)
  p = place(0, -7.79, 2, 0.81)
  table(p, 2, 0.81)
  b(p, 0, 1.57, -0.19, 1.81, 1.41, 0.115, wood)
  b(p, 0, 1.57, -0.123, 1.63, 1.26, 0.045, [0x333336, 5, 0.05, 0.69])
  action(p, 'plate', 0, 1.58, 0)
  for (let i of [-1, 1]) lamp(p, 0.85 * i, 0.853, 0.25, true)
  let marks = group(scene, 0, 8.76, -7.86)
  for (let [i, num] of [
    [-1, 7],
    [0, 7],
    [1, 7],
  ])
    for (let k = 0; k < num; k++) {
      // Distinct incisions in the emulsion. Keep the three groups legible
      // even when the viewfinder is downscaled on a phone.
      const phase = 17 * i + k * 2.31
      const x = 0.499 * i + (k - (num - 1) / 2) * 0.055
      const h = 0.312 + 0.066 * Math.sin(phase * 4.3)
      const slope = 0.042 + 0.018 * Math.sin(phase)
      const stroke = (u, v) => {
        const width =
          0.002 +
          0.021 *
            Math.pow(Math.max(0, Math.sin(pi * v)), 0.48) *
            (0.86 + 0.17 * Math.cos(48 * v + phase))
        return [
          x + slope * (v - 0.5) + 0.003 * Math.sin(v * 27 + phase) + (u - 0.5) * width,
          (v - 0.5) * h + 0.024 * Math.cos(phase * 1.7),
          0,
        ]
      }
      const strokeRoot = group(marks)
      patch(strokeRoot, [0xffe2a4, 0, 1.64], 1, 21, stroke)
      for (let n = 1; n <= 6; n++) {
        const [sx, sy] = stroke(n % 2, 0.14 + n * 0.106)
        rod(
          strokeRoot,
          [sx, sy, 0.0008],
          [sx + 0.007 * Math.sin(phase + n), sy - 0.016, 0.001],
          0.003,
          [0xb48460, -1, 0.86],
          0.0001,
          4,
        )
      }
      freeze(strokeRoot)
    }
  for (const side of [-1, 1]) {
    b(p, 0, 1.57 + side * 0.647, -0.091, 1.71, 0.028, 0.017, gold)
    b(p, side * 0.832, 1.57, -0.091, 0.028, 1.31, 0.017, gold)
    for (const top of [-1, 1])
      o(p, side * 0.82, 1.57 + top * 0.633, -0.079, 0.026, 0.026, 0.017, iron)
  }
  world.marks = marks
  for (let i of [-1, 1])
    for (let j of [-1, 1])
      for (let k = 0; k < 5; k++) {
        let q = place(i * (4.9 + k * 0.87), j * 7, 0.82, 0.82)
        b(q, 0, 0.4, 0, 0.8, 0.8, 0.8, [0xe8c999, 5])
        b(q, 0, 0.41, 0, 0.112, 0.835, 0.83, oak)
      }
  l = -1
  for (let z of [-6, -2, 2, 6]) shelf(-10.81, z, pi / 2, false)
  for (let z of [-6, -2, 2]) shelf(10.81, z, -pi / 2, false)
  for (let i of [-1, 1])
    for (let j of [-1, 1]) {
      p = place(i * 6.28, j * 3.41, 1.66, 1.66, 0, false)
      c(p, 0, 1.33, 0, 0.78, 2.66, iron, 0.78, 16)
      for (let h of [0.15, 1.49, 2.56]) c(p, 0, h, 0, 0.82, 0.081, oak, 0.82, 16)
      ring(p, 0, 1.31, 0.85, 0.25, 0.033, [0x9b3b27, 8])
    }
  p = place(2.5, -8.58, 1.7, 0.51, 0, false)
  world.switch = group(scene, 2.5, -2.36, -8.25)
  b(world.switch, 0, 0, 0.064, 0.18, 0.114, 0.29, red)
  freeze(world.switch)
  b(p, 0, 1.55, 0, 1.64, 1.63, 0.37, iron)
  b(p, 0, 1.55, 0.19, 1.51, 1.48, 0.05, black)
  for (let i = -2; i <= 2; i++) {
    c(p, i * 0.262, 1.84, 0.22, 0.051, 0.411, i === 0 ? red : cream)
    b(p, i * 0.262, 1.26, 0.25, 0.17, 0.22, 0.22, iron)
  }
  for (let side of [-1, 1]) {
    b(p, side * 0.769, 1.55, 0.283, 0.052, 1.54, 0.22, iron)
    b(p, 0, 1.55 + side * 0.748, 0.283, 1.53, 0.042, 0.22, iron)
    for (let i = 0; i < 8; i++)
      b(p, side * 0.647, 1.47 + 0.042 * i, 0.236, 0.123, 0.018, 0.018, oak)
  }
  for (let i = -2; i <= 2; i++) {
    let x = i * 0.262
    for (const y of [1.672, 2.009]) {
      c(p, x, y, 0.223, 0.069, 0.083, gold)
      o(p, x, y, 0.285, 0.019, 0.019, 0.013, iron)
    }
    const wire = i % 2 ? [0x7d2010, -1] : [0x1d5152, -1]
    rod(p, [x, 2.04, 0.23], [x + 0.084, 2.17, 0.23], 0.013, wire)
    rod(p, [x + 0.084, 2.17, 0.23], [x + 0.084, 2.286, 0.23], 0.013, wire)
    b(p, x, 1.513, 0.222, 0.21, 0.091, 0.012, cream)
    for (let j = 0; j <= 2; j++)
      b(p, x - 0.057 + 0.054 * j, 1.512, 0.23, 0.023, 0.051, 0.003, black)
    b(p, x, 1.241, 0.369, 0.136, 0.17, 0.031, black, 0.012)
    if (i) b(p, x, 1.286, 0.4, 0.108, 0.056, 0.079, cream, 0.008)
    rod(p, [x, 1.17, 0.239], [x, 0.85, 0.243], 0.015, wire)
  }
  action(p, 'breaker', 0, 1.54, 0.35)
  p = place(0, 8.3, 2.6, 0.95, pi)
  table(p, 2.6, 0.95)
  // Davoud's hand-threaded projector. The two spools turn on independent shafts.
  let enamel = [0x566162, 8, 0, 0.4],
    brass = [0x9b805a, 8, 0, 0.58]
  b(p, 0, 0.903, 0, 1.26, 0.084, 0.712, enamel, 0.02)
  b(p, 0, 1.172, 0, 1.08, 0.544, 0.605, enamel, 0.043)
  b(p, 0, 1.181, 0.312, 1.014, 0.482, 0.022, iron, 0.019)
  b(p, 0.291, 1.176, 0.341, 0.364, 0.396, 0.052, enamel, 0.018)
  for (let i = 0; i < 8; i++)
    b(p, 0.294, 1.051 + i * 0.035, 0.369, 0.27, 0.016, 0.018, black, 0.004)
  for (let i of [-1, 1])
    for (let j of [-1, 1]) o(p, i * 0.482, 1.18 + j * 0.21, 0.336, 0.013, 0.013, 0.008, brass)
  for (let x of [-0.44, -0.346, -0.252]) {
    c(p, x, 1.039, 0.365, 0.036, 0.065, black).rotation.x = pi / 2
    b(p, x, 1.054, 0.4, 0.007, 0.024, 0.004, gold)
  }
  b(p, -0.35, 1.273, 0.34, 0.188, 0.113, 0.013, brass)
  b(p, -0.35, 1.275, 0.352, 0.163, 0.08, 0.008, cream)
  rod(p, [-0.35, 1.246, 0.36], [-0.316, 1.306, 0.36], 0.005, black)
  let lens = group(p, -0.048, 1.214, 0.356)
  lens.rotation.set(-0.13, -0.74, 0, 'YXZ')
  world.lens = lens.localToWorld(lens.position.clone().set(0, 0, 0.21))
  for (let i = 0; i < 5; i++)
    c(
      lens,
      0,
      0,
      i * 0.037,
      0.158 - i * 0.008,
      0.038,
      i % 2 ? brass : black,
      undefined,
      24,
    ).rotation.x = pi / 2
  ring(lens, 0, 0, 0.181, 0.113, 0.009, gold)
  o(lens, 0, 0, 0.172, 0.102, 0.102, 0.026, [0x97b1b8, 8, 0.6, 0.92], 18)
  o(lens, 0.031, 0.028, 0.193, 0.026, 0.026, 0.007, lit)
  world.spools = []
  for (let i of [-1, 1]) {
    let x = i * 0.376,
      h = i === 1 ? 1.82 : 1.75,
      r = i === 1 ? 0.325 : 0.267
    rod(p, [0.088 * i, 1.345, 0.195], [x, h, 0.195], 0.042, iron)
    c(p, x, h, 0.282, r - 0.028, 0.089, black, undefined, 32).rotation.x = pi / 2
    for (let n = 0; n < 6; n++) ring(p, x, h, 0.328, r - 0.035 - 0.022 * n, 0.004, 0x42372c)
    rod(p, [x - i * (r - 0.04), h, 0.335], [0.127 * i, 1.39, 0.335], 0.012, 0x302320)
    let spindle = group(scene, -x, -3.6 + h, 8.3 - 0.35)
    spindle.rotation.y = pi
    ring(spindle, 0, 0, 0, r, 0.017, brass)
    ring(spindle, 0, 0, 0, r - 0.021, 0.011, iron)
    for (let j = 0; j < 6; j++) {
      let arm = group(spindle)
      arm.rotation.z = (pi * j) / 3
      b(arm, 0, 0.49 * r, 0, 0.053, r - 0.03, 0.021, brass, 0.01)
      o(arm, 0, 0.223 * r, 0.012, 0.008, 0.008, 0.006, black)
    }
    c(spindle, 0, 0, 0.007, 0.067, 0.042, iron, undefined, 16).rotation.x = pi / 2
    c(spindle, 0, 0, 0.039, 0.025, 0.039, gold).rotation.x = pi / 2
    world.spools.push(freeze(spindle))
    // Spare film canisters lying beside the machine.
    for (let k = 0; k < (i === 1 ? 2 : 3); k++) {
      c(p, 0.91 * i, 0.875 + k * 0.063, -0.08, 0.232, 0.057, iron, 0.23, 24)
      c(p, 0.91 * i, 0.899 + k * 0.063, -0.08, 0.238, 0.013, brass, 0.238, 24)
    }
  }
  action(p, 'reel', 0, 1.4, 0.48)
}
