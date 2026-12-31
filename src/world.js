import { dynamics } from './dynamics.js'
import { switches } from './power.js'
import { looseObjects } from './impacts.js'
import { staircase } from './stairs.js'
import { relics } from './relics.js'
import { details } from './detail.js'
import { restoreDoor } from './doors.js'
import {
  group,
  patch,
  box as b,
  orb as o,
  rod,
  tube as c,
  ring,
  freeze,
  rand,
  pi,
  wood,
  oak,
  iron,
  black,
  lit,
  red,
  cream,
  white,
  gold,
  glass,
} from './mesh.js'
import { Layout, H, flights, stairHalf } from './navigation.js'
import { lamp, furnish } from './furniture.js'
export function villa(scene) {
  let geo = group(scene),
    layout = new Layout(),
    items = []
  function add(id, x, y, z, extra = {}) {
    let item = { id, x, y, z, range: 2.55, ...extra }
    items.push(item)
    return item
  }
  const shell = group(scene)
  let world = { scene, geo, layout, add, items, shell }
  function door(l, x, z, w, a = 0, id = 'door', opened = false) {
    let y = l * H,
      vert = !!a,
      h = id === 'gate' ? 2.84 : id === 'entry' ? 2.37 : 2.18
    let frame = group(geo, x, y, z)
    frame.rotation.y = a
    let mount = group(scene, x, y, z)
    mount.rotation.y = a
    let leaf = group(mount, -w / 2),
      p = group(leaf, w / 2)
    let block = layout.add(l, x, z, vert ? 0.15 : w, vert ? w : 0.15)
    let item = add(id, x, y + 1.35, z, {
      h,
      leaf,
      block,
      open: opened,
      angle: 0,
      w,
      locked: id === 'vault' || id === 'attic',
      a,
      range: 2.72,
    })
    block.door = item
    layout.doors.push(item)
    item.defaultSign = a ? -Math.sign(x) : id === 'vault' ? -1 : 1
    if (a && Math.abs(z) < 2) item.fixedSign = item.defaultSign
    // The kitchen leaf parks in the pantry, leaving a clear aisle for both fridge doors.
    if (!a && id === 'door') item.fixedSign = item.defaultSign = z > 0 ? 1 : -1
    if (id === 'gate') {
      p.position.x = w * 0.25
      w *= 0.5
      for (let j = 0; j <= 16; j++) {
        let X = (j / 16 - 0.5) * w,
          H = 2.3 + Math.sin((j / 16) * pi) * 0.61
        c(p, X, H / 2, 0, 0.022, H, iron)
        c(p, X, H + 0.083, 0, 0.001, 0.21, iron, 0.062)
      }
      for (let Y of [0.26, 0.63, 2.1]) b(p, 0, Y, 0, w, 0.063, 0.071, iron)
      ring(p, 0, 1.39, 0.06, 0.52, 0.034, iron)
      for (let j of [-1, 1]) {
        ring(p, j * 0.43, 1.87, 0.01, 0.179, 0.019, iron)
        ring(p, j * 0.43, 1.02, 0.01, 0.179, 0.019, iron)
        rod(p, [j * 0.97, 0.32, 0], [j * 0.97, 2.38, 0], 0.05, iron)
        rod(p, [j * 0.83, 1.11, 0.095], [j * 0.83, 1.48, 0.095], 0.035, gold)
      }
      for (let j = 0; j < 7; j++)
        rod(
          p,
          [0, 1.39, 0],
          [0.5 * Math.sin(j * 0.897), 1.39 + 0.5 * Math.cos(j * 0.897), 0],
          0.016,
          iron,
        )
    } else {
      for (let j of [-1, 1]) {
        b(frame, j * (w / 2 + 0.065), h / 2, 0, 0.16, h, 0.34, oak)
        b(frame, j * (w / 2 + 0.063), h / 2, 0, 0.062, h, 0.38, wood)
      }
      b(frame, 0, h + 0.075, 0, w + 0.44, 0.18, 0.39, wood)
      b(frame, 0, h + 0.19, 0, w + 0.54, 0.077, 0.45, oak)
      b(p, 0, h / 2, 0, w, h, 0.058, id === 'vault' ? iron : wood)
      if (id !== 'vault') b(p, 0, h / 2, 0, w - 0.048, h - 0.035, 0.069, [0xeed3ba, 16])
      for (let Y of [0.23, h * 0.5, h - 0.23]) {
        c(p, -w / 2, Y, 0, 0.036, 0.235, iron)
        c(p, -w / 2, Y + 0.119, 0, 0.042, 0.035, gold)
      }
      if (id === 'vault')
        for (let Y of [0.55, 1.63])
          for (let i of [-1, 1]) {
            b(p, i * w * 0.228, Y, 0, w * 0.392, 0.97, 0.124, oak)
            b(p, i * w * 0.228, Y, 0, w * 0.339, 0.86, 0.139, wood)
          }
      for (let j of [-1, 1]) {
        let X = w / 2 - 0.157
        const knob = id === 'entry' && j === -1 ? group(p) : p
        b(knob, X, 1.14, j * 0.055, 0.093, 0.34, 0.029, gold, 0.013)
        c(knob, X, 1.19, j * 0.087, 0.016, 0.065, iron).rotation.x = pi / 2
        o(knob, X, 1.19, j * 0.11, 0.031, 0.031, 0.026, gold)
        rod(knob, [X, 1.19, j * 0.112], [X - 0.133, 1.179, j * 0.117], 0.014, gold, 0.019, 12)
        o(knob, X - 0.13, 1.179, j * 0.117, 0.022, 0.019, 0.018, gold)
        o(knob, X, 1.041, j * 0.072, 0.015, 0.029, 0.012, black)
        if (knob !== p) world.handle = freeze(knob)
      }
      if (id !== 'vault')
        for (const sign of [-1, 1]) {
          for (const y of [0.15, h - 0.15, h * 0.46])
            b(p, 0, y, 0.041 * sign, w - 0.17, 0.048, 0.025, oak, 0.008)
          for (const side of [-1, 1])
            b(p, side * (w / 2 - 0.098), h / 2, 0.041 * sign, 0.048, h - 0.3, 0.025, oak, 0.008)
          for (const y of [1.035, 1.255])
            o(p, w / 2 - 0.157, y, 0.072 * sign, 0.008, 0.008, 0.007, iron)
        }
      if (item.locked) {
        const z = id === 'vault' ? -0.11 : 0.11
        b(p, 0, 1.4, z, 0.3, 0.39, 0.095, iron, 0.019)
        for (let i of [-1, 0, 1])
          c(p, i * 0.084, 1.4, z * 1.52, 0.038, 0.058, gold).rotation.x = pi / 2
      }
    }
    freeze(leaf)
    if (id === 'gate') {
      item.twin = leaf.clone()
      item.twin.scale.x = -1
      item.twin.position.x = w
      mount.add(item.twin)
    }
    restoreDoor(item, opened)
    return item
  }
  function wall(l, x, z, w, d, m, trim = true, base = 0, h = H) {
    // Terminate all walls and lintels inside the underside of the slab.
    h = Math.min(h, H - base - 0.166)
    let y = l * H + base
    b(shell, x, y + h / 2, z, w, h, d, m, 0, 3.55)
    if (base === 0) layout.add(l, x, z, w, d)
    if (trim)
      for (let [e, t] of [
        [0.135, 0.24],
        [1.04, 0.057],
        [3.43, 0.16],
        [3.54, 0.085],
      ]) {
        b(geo, x, l * H + e, z, w + 0.077, t, d + 0.073, e === 3.43 ? wood : oak, 0, 2.44)
      }
    if (trim) b(geo, x, l * H + 0.596, z, w + 0.035, 0.813, d + 0.036, wood, 0, 1.4)
  }
  function slab(l, x1, x2, z1, z2, m) {
    b(shell, (x1 + x2) / 2, l * H - 0.089, (z1 + z2) / 2, x2 - x1, 0.178, z2 - z1, m, 0, 3.7)
  }
  for (let l = -1; l <= 2; l++) {
    let M = l === -1 ? [0xdddddf, 5] : l === 2 ? wood : [0xc3b5a2, l === 0 ? 1 : 0],
      F = l === -1 ? [0xaaaaaa, 5] : [0xc4b49f, 3]
    let hole = flights.find((k) => k.l === l - 1)
    if (!hole) slab(l, -11.4, 11.4, -9, 9, F)
    else {
      let x = hole.x
      slab(l, -11.4, x - stairHalf, -9, 9, F)
      slab(l, x + stairHalf, 11.4, -9, 9, F)
      slab(l, x - stairHalf, x + stairHalf, -9, -2.8, F)
      slab(l, x - stairHalf, x + stairHalf, 2.8, 9, F)
    }
    for (let i of [-1, 1]) wall(l, i * 11.4, 0, 0.25, 18.3, M, l === 0 || l === 1)
    wall(l, 0, -9, 22.8, 0.22, M, l >= 0 && l < 2)
    if (l === 0) {
      for (let i of [-1, 1]) wall(l, i * 6.055, 9, 10.69, 0.28, [0xbbc5c6, 0])
      wall(l, 0, 9, 1.42, 0.28, cream, false, 2.37, 1.23)
      door(l, 0, 9, 1.42, 0, 'entry')
    } else wall(l, 0, 9, 22.8, 0.25, M, false)
    if (l === 0 || l === 1) {
      if (l === 0) b(geo, 7.4, 0.011, -6, 7.78, 0.022, 5.85, [0xadaba3, 4], 0, 3.2)
      for (let i of [-1, 1]) {
        let last = -9
        for (let Z of [-6, -0.5, 5.5]) {
          let start = Z - 0.54
          wall(l, i * 3.4, (last + start) / 2, 0.19, start - last, M)
          wall(l, i * 3.4, Z, 0.19, 1.08, M, false, 2.18, 1.42)
          door(l, i * 3.4, Z, 1.08, pi / 2, 'door', Z === 5.5 && l === 0)
          last = Z + 0.54
        }
        wall(l, i * 3.4, (last + 9) / 2, 0.19, 9 - last, M)
        for (let Z of [-3, 2]) {
          if (i === 1 && l === 0) {
            wall(l, 6.065, Z, 5.33, 0.19, M)
            wall(l, 10.605, Z, 1.59, 0.19, M)
            wall(l, 9.27, Z, 1.08, 0.19, M, false, 2.18, 1.42)
            door(l, 9.27, Z, 1.08, 0, 'door', true)
          } else wall(l, 7.4 * i, Z, 8, 0.19, M)
        }
        b(geo, i * 7.42, l * H + 0.012, -0.5, 7.73, 0.02, 4.76, [0xdbcab9, 4], 0, 3.2)
      }
    }
    for (let X of l === -1 ? [0] : [-7.4, 0, 7.4])
      for (let Z of [-6, -0.5, 5.5]) {
        if (l === -1 && Z > 0) continue
        if (X === 0 && Z === -0.5) continue
        if ((l === 0 || l === 1) && X === 0 && Z === 5.5) continue // Chandelier in the stair hall.
        if (l === 1 && X > 0 && Z === -0.5) continue // Safelight in the print room.
        lamp(geo, X, l * H + 2.61, Z)
      }
  }
  slab(3, -11.65, 11.65, -9.25, 9.25, oak)
  staircase(world, door)
  for (let i of [-1, 1]) wall(-1, i * 6.02, 5.18, 10.76, 0.3, [0xaaaaaa, 5], false)
  wall(-1, 0, 5.18, 1.28, 0.3, oak, false, 2.18, 1.42)
  door(-1, 0, 5.18, 1.28, 0, 'vault')
  for (let i = -1; i <= 1; i++)
    rod(geo, [-10 + i * 0.4, -0.54, -8.84], [-10 + i * 0.4, -0.54, 8.85], 0.13, iron)
  for (let j = -4; j <= 4; j++) {
    b(geo, 0, 10.39, 2 * j, 22.68, 0.37, 0.31, oak, 0, 2)
    for (let i of [-1, 1]) rod(geo, [i * 11, 8.02, j * 2], [i * 8.46, 10.36, j * 2], 0.131, oak)
  }
  // Continuous plaster soffits and mouldings above the inhabited rooms.
  for (let level of [0, 1]) {
    let Y = (level + 1) * H - 0.188
    for (let i of [-1, 1]) {
      for (let [a, z] of [
        [-6, 5.78],
        [-0.5, 4.78],
        [5.5, 6.76],
      ]) {
        let X = i * 7.4
        b(shell, X, Y, a, 7.88, 0.035, z, [0xafa08b, 0], 0, 3.48)
        for (let q of [-1, 1]) {
          b(geo, X + q * 3.68, Y - 0.043, a, 0.115, 0.084, z - 0.42, wood)
          b(geo, X, Y - 0.043, a + q * (z / 2 - 0.24), 7.37, 0.084, 0.115, wood)
        }
        for (let j of [-1, 1]) b(geo, X + j * 1.24, Y - 0.025, a, 0.072, 0.054, z - 0.48, oak)
      }
    }
    for (let z of [-8.66, -3.21, 4.55, 8.62]) {
      if (level === 1 && z === 4.55) continue
      b(geo, 0, Y - 0.085, z, 6.66, 0.16, 0.148, wood)
      b(geo, 0, Y - 0.162, z, 6.66, 0.064, 0.186, oak)
    }
  }
  function windowAt(x, y, z, a, out, kitchen = false) {
    let p = group(geo, x, y, z)
    p.rotation.y = a
    if (kitchen) {
      // Above the tap, inside the gap between the upper cupboards.
      b(p, 0, 0.382, 0, 1.746, 1.65, 0.103, oak)
      b(p, 0, 0.382, 0.056, 1.612, 1.529, 0.041, [0x9cbdda, 17, 0.74])
      for (const X of [-0.786, 0, 0.786]) b(p, X, 0.382, 0.093, 0.051, 1.55, 0.057, wood)
      for (const Y of [-0.363, 0.171, 0.651, 1.127]) b(p, 0, Y, 0.098, 1.62, 0.038, 0.06, wood)
      b(p, 0, -0.441, 0.104, 1.813, 0.095, 0.264, cream)
      return
    }
    b(p, 0, 0, 0, 1.63, 2.03, 0.095, oak)
    b(p, 0, 0, 0.053, 1.48, 1.88, 0.041, out ? [0x859bac, 17, 0.14] : [0x9cbdda, 17, 0.75])
    for (let X of [-0.71, 0, 0.71]) b(p, X, 0, 0.1, 0.047, 1.95, 0.072, wood)
    for (let Y of [-0.87, -0.25, 0.43, 0.92]) b(p, 0, Y, 0.1, 1.54, 0.045, 0.07, wood)
    b(p, 0, -1.035, 0.13, 1.92, 0.1, 0.31, cream)
    if (out)
      for (let i of [-1, 1]) {
        let q = group(p, i * 1.14, 0, 0.059)
        q.rotation.z = (rand() - 0.5) * 0.18
        b(q, 0, 0, 0, 0.61, 2, 0.064, oak)
        for (let j = -5; j <= 5; j++)
          if (rand() > 0.15) b(q, 0, j * 0.157, 0.064, 0.56, 0.11, 0.053, wood).rotation.x = 0.29
      }
    else {
      b(p, 0, 1.27, 0.14, 2.81, 0.036, 0.055, gold)
      for (const sign of [-1, 1]) {
        const cloth = group(scene, x, y + 1.262, z)
        cloth.rotation.y = a
        const mesh = patch(cloth, [0x96796a, 14], 20, 18, (u, v) => [
          sign * (0.63 + 0.72 * u + 0.09 * Math.sin(pi * v)),
          -2.91 * v + 0.027 * v * Math.sin(29 * u),
          0.23 + 0.077 * Math.cos(u * 31.416 + 0.9 * v) + 0.048 * v * v,
        ])
        ;(world.drapes ??= []).push({
          x: x + sign * 0.99 * Math.cos(a),
          y: y - 1.86,
          z: z - sign * 0.99 * Math.sin(a),
          mesh,
          speed: 0,
          rest: mesh.geometry.attributes.position.array.slice(),
          wind: z > 8.6 && x > 8 && y < 3,
          amount: 0,
        })
      }
    }
  }
  for (let i of [-1, 1])
    for (let l = 0; l <= 1; l++) {
      let y = l * H + 1.86
      for (let X of [5.4, 9.34]) {
        windowAt(X * i, y, 9.21, 0, true)
        // The linen press in the front bedroom occupies the inner west bay.
        if (l !== 1 || i > 0 || X > 7) windowAt(X * i, y, 8.78, pi, false)
      }
      windowAt(i === 1 && l === 0 ? 8 : i * 7.3, y, -8.78, 0, false, i === 1 && l === 0)
      windowAt(i * 11.17, y, -0.55, (-i * pi) / 2, false)
    }
  windowAt(0, 5.38, 9.21, 0, true)
  windowAt(0, 5.38, 8.78, pi, false)
  for (let j of [-1, 1]) {
    for (let Y of [3.58, 7.18, 10.69]) b(geo, 0, Y, 9.128, 23.33, 0.18, 0.57, [0xbabab2, 5], 0, 2)
    for (let X of [2.78, 11.29]) {
      c(geo, j * X, 3.6, 9.25, 0.189, 7.2, cream, 0.273)
      c(geo, j * X, 7.1, 9.25, 0.419, 0.23, cream)
    }
    b(geo, j * 6.12, 12.19, 0, 13.43, 0.37, 19.5, iron, 0, 3.3).rotation.z = -j * 0.261
    for (let k = 0; k < 2; k++) {
      let x = j * (2.5 + k * 0.47)
      c(geo, x, 1.78, 11.31, 0.153, 3.56, [0xa1a3a4, 0], 0.219)
      layout.add(0, x, 11.31, 0.41, 0.41)
      for (let Y of [0.24, 3.43]) c(geo, x, Y, 11.31, 0.269, 0.35, cream)
    }
    b(geo, j * 1.55, 4.31, 10.42, 3.87, 0.18, 3.49, iron).rotation.z = -j * 0.396
    lamp(geo, j * 1.59, 2.71, 9.55)
  }
  b(geo, 0, 3.64, 10.54, 6.65, 0.24, 3.12, cream)
  // Continuous gable ends and cornices. The two outer slopes meet the
  // main roof ridge and enclose the roof space at the back as well.
  for (const z of [-9, 9]) {
    const g = group(geo, 0, 10.72, z)
    if (z < 0) g.rotation.y = pi
    gable(g, 11.86, 3.16, 0.216, [0x796358, 2])
    for (let i of [-1, 1]) {
      rod(g, [0, 3.17, 0.239], [11.84 * i, 0, 0.239], 0.075, wood)
      rod(g, [11.56 * i, 0.185, 0.238], [0, 0.185, 0.238], 0.077, wood)
    }
  }
  function gable(q, w, h, d, m) {
    for (let side of [-1, 1]) {
      patch(q, m, 2, 1, (u, v) => {
        const x = u * 2 - 1,
          y = h * (1 - Math.abs(x)) * v
        return [w * x, y, side * d, w * u, y * 0.38]
      })
      patch(q, m, 1, 1, (u, v) => [side * w * u, h * (1 - u), d * (2 * v - 1), u * w, v])
    }
    b(q, 0, 0.023, 0, w * 2, 0.13, d * 2, wood, 0, 2.2)
  }
  for (let x of [-7, 6, 0]) {
    let q = group(geo, x, 0, 9.77),
      Y = x ? 7.19 : 3.71
    gable(group(q, 0, Y, 0), 3.29, 3.26, 0.69, [0xaab4bc, 0])
    for (let i of [-1, 1])
      b(q, i * 1.72, Y + 1.68, 0, 5.12, 0.23, 2.02, iron).rotation.z = -i * 0.786
    ring(q, 0, Y + 1.3, 0.73, 0.604, 0.095, wood)
    c(q, 0, Y + 1.3, 0.715, 0.56, 0.08, glass, 0.56, 32).rotation.x = pi / 2
    // Backlit attic glass, high enough to be seen over the perimeter wall
    // from the passenger seat. The muntins remain when the lamp goes out.
    for (let i = 0; i < 4; i++) {
      const muntin = b(q, 0, Y + 1.3, 0.815, 1.083, 0.045, 0.045, oak)
      muntin.rotation.z = i * pi * 0.25
    }
    ring(q, 0, Y + 1.3, 0.816, 0.235, 0.027, wood)
    if (x === 6) {
      const pane = group(scene, x, Y + 1.3, 10.544)
      c(pane, 0, 0, 0, 0.544, 0.017, [0xffbd70, -1, 3.8], 0.544, 40).rotation.x = pi / 2
      // An uneven gauze curtain and a suggestion of a head behind the spokes.
      o(pane, -0.154, 0.09, 0.019, 0.082, 0.135, 0.012, 0x211810)
      o(pane, -0.168, -0.216, 0.018, 0.155, 0.244, 0.013, 0x29211e)
      world.litWindow = freeze(pane)
    }
  }
  for (let i of [-1, 1]) {
    b(geo, i * 9, -0.08, 16.53, 15, 0.14, 14.94, [0x49543a, 7], 0, 2)
    wall(0, i * 14, 15, 0.51, 12, [0x8c948c, 5], false, 0, 2.8)
    wall(0, i * 8, 21, 12, 0.54, [0x96948a, 5], false, 0, 2.33)
    b(geo, i * 2.35, 1.69, 21, 0.78, 3.38, 0.86, [0xc5c5b7, 5], 0, 2)
    b(geo, i * 2.35, 3.45, 21, 1, 0.19, 1, cream)
    o(geo, i * 2.35, 3.73, 21, 0.231, 0.269, 0.23, iron)
    for (let k = 0; k < 10; k++) {
      let x = i * (4 + rand() * 9),
        z = 10 + rand() * 10
      tree(geo, x, z, 1 + rand() * 0.45)
      layout.add(0, x, z, 0.59, 0.59)
      for (let j = 0; j < 8; j++) {
        let dx = x + rand() * 2 - 1,
          dz = z + rand() * 2 - 1
        rod(
          geo,
          [dx, 0, dz],
          [dx + rand() - 0.5, 0.3 + rand() * 0.65, dz + rand() - 0.5],
          0.097,
          [0x53613e, 5],
          0,
          4,
        )
      }
    }
  }
  b(geo, 0, -0.071, 15.77, 4.27, 0.14, 13.67, [0xb1b5b4, 7], 0, 2.5)
  door(0, 0, 21, 4, 0, 'gate')
  b(geo, 0, -0.08, 99, 45, 0.13, 155, [0x595c5f, 5], 0, 3.1)
  for (let j = 0; j < 34; j++) b(geo, 0, 0.001, 31 + j * 4.25, 0.09, 0.014, 2.1, cream)
  for (let x of [-4, 4]) b(geo, x, 0, 101, 0.14, 0.012, 141, white)
  for (let i of [-1, 1])
    for (let j = 0; j < 18; j++) {
      // Four blocks repeat in the rain beyond the crossing. The road can
      // move for any number of circuits, with the same windows and trees.
      let laneSeed = 12783 + (j % 4) * 727 + i * 340
      const sample = () => (laneSeed = (laneSeed * 16807) % 2147483647) / 2147483647
      let z = 28 + j * 8.5
      if (j === 4) {
        b(geo, i * 15, -0.019, z, 22, 0.03, 7, [0x696963, 5])
        continue
      }
      let x = i * (10 + sample() * 2),
        h = 5 + sample() * 6
      b(geo, x, h * 0.5, z, 7, h, 8, [0x9a958e, 0], 0, 4)
      b(geo, x, h, z, 7.5, 0.27, 8.35, iron)
      const face = x - i * 3.5
      const stone = [0x807d75, 0],
        rust = [0x452a24, 8]
      b(geo, face, 0.283, z, 0.218, 0.574, 8, stone, 0, 1.4)
      b(geo, i * 5.2, 0.042, z, 2.38, 0.094, 8.5, [0x777673, 5], 0, 1.2)
      b(geo, face - i * 0.082, 1.19, z, 0.158, 2.38, 1.38, [0x57362c, 2], 0.013)
      b(geo, face - i * 0.187, 2.44, z, 0.65, 0.115, 1.88, rust)
      b(geo, face - i * 0.193, 0.125, z, 0.703, 0.234, 1.844, stone)
      b(geo, face - i * 0.19, 1.561, z, 0.052, 0.748, 0.964, glass)
      c(geo, face - i * 0.128, h / 2, z + 3.794, 0.06, h, rust)
      for (let y = 1.6; y < h - 1; y += 2.9) {
        b(geo, face, y + 1.238, z, 0.162, 0.13, 8.2, stone)
        for (let dx of [-2, 1.8]) {
          const pane = sample() > 0.69 ? [0xe7b57a, 0, 0.53] : [0x476177, 5, 0.029, 0.36]
          b(geo, face - i * 0.036, y, z + dx, 0.085, 1.486, 1.749, rust)
          b(geo, face - i * 0.094, y, z + dx, 0.042, 1.353, 1.615, pane)
          for (let offset of [-0.403, 0, 0.403])
            b(geo, face - i * 0.125, y, z + dx + offset, 0.039, 1.364, 0.036, rust)
          b(geo, face - i * 0.12, y + 0.322, z + dx, 0.034, 0.054, 1.629, rust)
          b(geo, face - i * 0.137, y - 0.741, z + dx, 0.294, 0.082, 1.89, stone)
        }
      }
      if (j % 2) {
        c(geo, 4.9 * i, 2.7, z, 0.067, 5.4, iron)
        rod(geo, [4.9 * i, 5.36, z], [i * 3.65, 5.6, z], 0.05, iron)
        b(geo, i * 3.64, 5.57, z, 0.65, 0.103, 0.38, lit)
      } else tree(geo, i * 5.2, z, 0.86, sample)
    }
  // Finish the return street behind both reverse angles at the gate.
  // Keep its geometry outside the car's turning bay and the villa lot.
  for (const side of [-1, 1]) {
    let seed = 7292 + side * 157
    const weather = () => (seed = (seed * 16807) % 2147483647) / 2147483647
    const edge = group(geo, side * 17.6, 0, 22)
    edge.rotation.y = (-side * pi) / 2
    const stucco = [0x928981, 0],
      ledge = [0x6d6660, 5],
      brick = [0x734f3b, 8]
    b(edge, 0, 0, 0, 24, 0.09, 6, ledge, 0, 2)
    b(edge, 0, 0.072, 2.91, 24, 0.12, 0.18, cream)
    b(edge, -2, 0.39, 2.14, 19, 0.75, 0.27, stucco)
    for (let j = 0; j < 6; j++) {
      const x = j * 3.76 - 11.4
      b(edge, x, 1.19, 2.14, 0.45, 2.38, 0.43, stucco)
      b(edge, x, 2.39, 2.14, 0.54, 0.14, 0.54, ledge)
      if (j === 5) break
      for (const y of [0.83, 1.91]) b(edge, x + 1.88, y, 2.15, 3.43, 0.05, 0.08, iron)
      for (let k = 1; k <= 13; k++)
        b(edge, x + 0.175 + 0.244 * k, 1.43, 2.14, 0.035, 1.34, 0.035, iron)
    }
    for (let i = 0; i < 3; i++) {
      const x = -8 + i * 8,
        h = 5.7 + weather() * 4.2
      b(edge, x, h * 0.5, -4.7, 7.92, h, 6, stucco, 0, 3)
      b(edge, x, h, -4.7, 8.1, 0.24, 6.5, iron)
      b(edge, x + 2, h + 0.43, -3, 0.82, 1.58, 0.83, brick)
      for (let y = 1.8; y < h - 0.78; y += 2.93) {
        for (const dx of [-2.5, 0, 2.5]) {
          b(edge, x + dx, y, -1.68, 1.47, 1.81, 0.12, brick)
          b(
            edge,
            x + dx,
            y,
            -1.6,
            1.28,
            1.65,
            0.062,
            weather() > 0.79 ? [0xe3a568, 0, 0.43] : glass,
          )
          b(edge, x + dx, y, -1.53, 0.068, 1.66, 0.07, iron)
          b(edge, x + dx, y + 0.24, -1.53, 1.28, 0.08, 0.07, iron)
          b(edge, x + dx, y - 0.91, -1.56, 1.66, 0.105, 0.31, ledge)
        }
      }
    }
    for (const z of [18, 24.6]) tree(geo, side * 17.36, z, 1.17, weather)
    c(edge, -1, 2.51, 2.62, 0.081, 5.02, iron)
    rod(edge, [-1, 4.98, 2.62], [-1, 5.23, 3.77], 0.048, iron)
    b(edge, -1, 5.17, 3.77, 0.45, 0.099, 0.74, lit)
  }
  world.signals = [group(scene), group(scene)]
  for (let i of [-1, 1]) {
    c(geo, i * 4.29, 2.52, 60.17, 0.085, 5.04, iron)
    b(geo, i * 4.29, 4.76, 60.19, 0.47, 1.32, 0.42, black, 0.058)
    for (let n = 0; n < 3; n++) {
      const y = 5.17 - n * 0.412
      c(geo, i * 4.29, y, 60.433, 0.156, 0.082, iron).rotation.x = pi / 2
      b(geo, i * 4.29, y + 0.165, 60.556, 0.344, 0.033, 0.27, black)
      if (n !== 1)
        o(world.signals[n / 2], i * 4.29, y, 60.49, 0.136, 0.136, 0.038, [
          n ? 0x37d488 : 0xfe3925,
          -1,
          2.1,
        ])
    }
    for (let j = 0; j < 18; j++) {
      if (j < 12) b(geo, i * (0.36 + j * 0.67), 0.008, 61, 0.38, 0.012, 1.97, [0xd0c8b6, 5])
      let p = group(geo, i * 4.169, 0.09, 28 + j * 8.5)
      for (let k = 0; k < 8; k++)
        b(p, 0, 0.03, 0.505 + k * 1.056, 0.25, 0.157, 1.031, [0x777578, 5], 0.016)
      if (j % 4 === 0) {
        c(p, i * 1.01, 0.883, 0, 0.064, 1.766, iron)
        b(p, i * 1.01, 1.75, 0, 0.813, 0.296, 0.074, [0x477687, 8], 0.033)
        for (let k = 0; k < 4; k++)
          b(p, i * 1.01 - 0.237 + 0.146 * k, 1.757, 0.04, 0.078, 0.115, 0.008, cream)
      }
    }
  }
  world.signals.forEach((g) => freeze(g))
  furnish(world)
  details(world)
  relics(world)
  switches(world)
  world.loose = looseObjects(world)
  world.dynamics = dynamics(world)
  freeze(shell, 10)
  freeze(geo, 6)
  return world
}
function tree(g, x, z, s, sample = rand) {
  let p = group(g, x, 0, z),
    bark = [0x554341, 2]
  rod(p, [0, 0, 0], [0.17, 4 * s, 0], 0.32 * s, bark, 0.114)
  for (let i = 0; i < 6; i++) {
    let X = Math.sin(i * 2.4) * s,
      Z = Math.cos(i * 2.4) * s,
      Y = s * (2 + sample() * 2)
    rod(p, [0.1, Y, 0], [X, Y + 1, Z], 0.091, bark, 0.063, 5)
    for (let j of [-1, 1])
      rod(
        p,
        [X, Y + 1, Z],
        [X * 1.85 + j * 0.53, Y + 1.43 + sample() * 1.6, Z * 1.9],
        0.056,
        bark,
        0.007,
        4,
      )
  }
}
