import { group, box, orb, rod, ring, tube, patch, pi, iron, black, gold, cream } from './mesh.js'
const enamel = [0xede2c9, 0, 0.045, 0.12],
  bronze = [0xa57443, -1, 0.06, 0.71]
function profile(p, material, rows, count = 28, shape = 1) {
  const curve = (x) => Math.sign(x) * Math.pow(Math.abs(x), shape)
  patch(p, material, count, rows.length - 1, (u, v, i, j) => {
    const [h, x, z = x, offset = 0] = rows[j],
      a = 2 * pi * u
    return [x * curve(Math.sin(a)), h, z * curve(Math.cos(a)) + offset, u, v]
  })
}
export function faucet(p, x, y, z) {
  const tap = group(p, x, y, z)
  for (const side of [-1, 1]) {
    const knob = group(tap, side * 0.145, 0, 0)
    tube(knob, 0, 0.016, 0, 0.042, 0.032, bronze, 0.055)
    tube(knob, 0, 0.071, 0, 0.018, 0.104, iron)
    rod(knob, [-0.056, 0.115, 0], [0.056, 0.115, 0], 0.011, bronze)
    rod(knob, [0, 0.115, -0.048], [0, 0.115, 0.048], 0.011, bronze)
    for (const j of [-1, 1]) orb(knob, j * 0.056, 0.115, 0, 0.016, 0.016, 0.016, enamel, 7)
    tube(knob, 0, 0.128, 0, 0.014, 0.019, side < 0 ? 0x894638 : 0x2e5563)
  }
  tube(tap, 0, 0.032, 0, 0.043, 0.067, bronze, 0.054)
  const path = (t) => [0, 0.142 + 0.104 * Math.sin(t), 0.106 - 0.106 * Math.cos(t)]
  rod(tap, [0, 0, 0], path(0), 0.025, bronze)
  for (let j = 0; j < 12; j++)
    rod(tap, path((pi * j) / 12), path((pi * (j + 1)) / 12), 0.023, bronze, 0.023, 10)
  tube(tap, 0, 0.137, 0.212, 0.031, 0.047, iron, 0.028)
  tube(tap, 0, 0.112, 0.212, 0.019, 0.006, black)
}
export function washstand(p) {
  profile(p, enamel, [
    [0.019, 0.211, 0.174],
    [0.034, 0.22, 0.183],
    [0.085, 0.218, 0.18],
    [0.112, 0.178, 0.141],
    [0.164, 0.153, 0.135],
    [0.188, 0.151, 0.131],
    [0.204, 0.134, 0.118],
    [0.556, 0.111, 0.102],
    [0.588, 0.126, 0.113],
    [0.614, 0.132, 0.117],
    [0.645, 0.127, 0.117],
    [0.764, 0.246, 0.151],
    [0.82, 0.307, 0.179],
  ])
  profile(
    p,
    enamel,
    [
      [0.737, 0.12, 0.093],
      [0.759, 0.302, 0.175],
      [0.839, 0.484, 0.294],
      [0.946, 0.57, 0.345],
      [0.988, 0.597, 0.352],
      [1.021, 0.588, 0.349],
      [1.037, 0.557, 0.335],
      [1.034, 0.497, 0.247, 0.048],
      [1.017, 0.456, 0.236, 0.052],
      [0.961, 0.419, 0.203, 0.054],
      [0.869, 0.308, 0.158, 0.058],
      [0.816, 0.186, 0.11, 0.06],
      [0.808, 0.051, 0.046, 0.06],
      [0.808, 0, 0, 0.06],
    ],
    44,
    0.84,
  )
  tube(p, 0, 0.813, 0.06, 0.052, 0.012, iron, 0.052, 18)
  for (let i = 0; i < 6; i++)
    tube(
      p,
      Math.sin(i * 1.047) * 0.026,
      0.82,
      0.06 + Math.cos(i * 1.047) * 0.026,
      0.007,
      0.004,
      black,
    )
  faucet(p, 0, 1.028, -0.247)
  for (const x of [-0.21, 0.21]) {
    rod(p, [x, 0.192, -0.391], [x, 0.192, -0.14], 0.019, bronze)
    rod(p, [x, 0.192, -0.14], [x, 0.891, -0.14], 0.018, iron)
    tube(p, x, 0.39, -0.14, 0.036, 0.055, bronze)
  }
  // A bar of soap on an enamel dish.
  orb(p, 0.458, 1.035, -0.099, 0.081, 0.019, 0.057, bronze)
  box(p, 0.458, 1.065, -0.096, 0.096, 0.036, 0.072, [0xd9c49a, 0], 0.012)
  const rim = ring(p, 0, 1.88, -0.233, 0.501, 0.017, bronze)
  rim.scale.y = 1.267
}
export function linens(geo, layout, level) {
  const x = -7.237,
    z = 1.812
  const rack = group(geo, x, level * 3.6, z)
  rack.rotation.y = pi
  layout.add(level, x, 1.786, 1.763, 0.24, 'frame')
  for (const side of [-1, 1]) {
    const a = side * 0.819
    rod(rack, [a, 1.71, -0.104], [a, 1.71, 0.111], 0.021, bronze)
    rod(rack, [a, 1.71, -0.094], [a, 1.71, -0.049], 0.072, bronze)
    orb(rack, a, 1.71, 0.105, 0.042, 0.042, 0.042, gold)
  }
  rod(rack, [-0.825, 1.71, 0.106], [0.825, 1.71, 0.106], 0.019, bronze)
  for (const side of [-1, 1]) {
    const size = side === -1 ? 0.593 : 0.704
    const drop = level === 0 ? 0.824 : side === 1 ? 1.04 : 0.473
    const shape = (u, v) => {
      const t = Math.min(1, Math.max(0, (v - 0.35) / 0.107))
      const y =
        v < 0.35
          ? 1.71 - (0.35 - v) * 1.11
          : v > 0.457
            ? 1.71 - ((v - 0.457) * drop) / 0.543
            : 1.71 + 0.037 * Math.sin(pi * t)
      const fold = Math.sin(10 * pi * u + 3 * v) + 0.52 * Math.sin(16 * pi * u + v)
      const d = Math.abs(v - 0.408)
      return [
        0.376 * side + size * (u - 0.5) + 0.033 * d * Math.sin(5 * v),
        y + 0.027 * d * fold + 0.045 * d * (u - 0.5),
        0.106 - 0.037 * Math.cos(t * pi) + fold * (0.008 + 0.039 * d),
      ]
    }
    patch(rack, side === 1 ? [0x967d64, 15] : [0x727c7a, 14], 34, 32, shape)
    for (const row of [0.887, 0.93])
      patch(rack, [0xbdb391, 15], 34, 2, (u, v) => {
        const q = shape(u, row + v * 0.017)
        q[2] += 0.004
        return q
      })
  }
  // An old ribbed iron radiator, with return pipes through the floor.
  const heat = group(geo, -5.079, level * 3.6, 1.631)
  layout.add(level, -5.079, 1.631, 1.386, 0.388, 'low')
  for (let j = 0; j < 9; j++) {
    const x = (j - 4) * 0.127
    box(heat, x, 0.51, 0, 0.086, 0.784, 0.22, [0xc1b9ae, 8, 0, 0.36], 0.038)
    if (j % 8 === 0) tube(heat, x, 0.086, 0, 0.029, 0.163, iron, 0.045)
  }
  for (const y of [0.212, 0.826]) rod(heat, [-0.614, y, 0], [0.613, y, 0], 0.053, bronze)
  for (const s of [-1, 1]) {
    rod(heat, [s * 0.61, 0, 0], [s * 0.61, 0.826, 0], 0.023, iron)
    tube(heat, 0.61 * s, 0.856, 0, 0.067, 0.025, bronze)
  }
}

export function chandelier(geo, y) {
  const hub = group(geo, 0, y + 2.735, 5.5)
  const crystal = [0xbab7a6, -1, 0.21, 0.71]
  function drop(p, x, h, z, size) {
    tube(p, x, h - size * 0.3, z, 0.003, size * 0.58, bronze, 0.007, 5)
    tube(p, x, h - size * 0.66, z, size * 0.069, size * 0.38, crystal, size * 0.143, 6)
    tube(p, x, h - size * 0.89, z, size * 0.143, size * 0.235, crystal, 0.001, 6)
  }
  profile(hub, bronze, [
    [-0.347, 0.001],
    [-0.303, 0.039],
    [-0.281, 0.128],
    [-0.249, 0.153],
    [-0.214, 0.129],
    [-0.196, 0.081],
    [-0.147, 0.056],
    [-0.081, 0.082],
    [0.013, 0.032],
    [0.217, 0.026],
    [0.27, 0.088],
    [0.323, 0.059],
    [0.411, 0.026],
  ])
  profile(
    hub,
    [0xdac498, 0],
    [
      [0.583, 0.033],
      [0.591, 0.109],
      [0.638, 0.224],
      [0.628, 0.261],
      [0.67, 0.358],
      [0.691, 0.364],
    ],
    32,
  )
  for (let i = 0; i < 6; i++) {
    const r = ring(hub, 0, 0.406 + i * 0.038, 0, 0.022, 0.005, bronze)
    r.scale.y = 1.33
    if (i % 2) r.rotation.y = pi / 2
  }
  drop(hub, 0, -0.306, 0, 0.17)
  for (let i = 0; i < 8; i++) {
    const arm = group(hub)
    arm.rotation.y = (pi * i) / 4
    let point = [0, -0.212, 0]
    for (let k = 1; k <= 12; k++) {
      const u = k / 12
      const next = [
        0.596 * u + 0.052 * Math.sin(pi * u),
        -0.212 + 0.158 * u - 0.13 * Math.sin(pi * u * 1.13),
        0,
      ]
      rod(arm, point, next, 0.014, bronze, 0.014, 6)
      if (k === 7 || k === 10) drop(arm, next[0], next[1], 0, k === 7 ? 0.113 : 0.156)
      point = next
    }
    rod(arm, point, [0.596, 0.01, 0], 0.013, bronze)
    const cup = group(arm, 0.596, 0, 0)
    tube(cup, 0, -0.026, 0, 0.081, 0.06, gold, 0.026, 12)
    tube(cup, 0, 0.007, 0, 0.08, 0.014, bronze, 0.085, 12)
    tube(cup, 0, 0.094, 0, 0.027, 0.168, cream, 0.034)
    orb(cup, 0, 0.211, 0, 0.031, 0.061, 0.031, [0xffd596, -1, -2.09], 9)
    drop(cup, 0, -0.05, 0, 0.215)
    let lastBead
    for (let k = 0; k <= 8; k++) {
      const f = k / 8
      const x = 0.055 + 0.535 * f,
        z = 0.277 - 0.28 * f - 0.128 * Math.sin(pi * f)
      if (k)
        rod(
          arm,
          [x - 0.535 / 8, 0.277 - 0.28 * (f - 0.125) - 0.128 * Math.sin(pi * (f - 0.125)), 0],
          [x, z, 0],
          0.0045,
          bronze,
          0.0045,
          5,
        )
      orb(arm, x, z, 0, 0.014, 0.017, 0.014, k % 3 ? crystal : gold, 5)
      const t = (f * pi) / 4
      const bead = [0.596 * Math.cos(t), -0.05 - 0.087 * Math.sin(f * pi), 0.596 * Math.sin(t)]
      if (lastBead) rod(arm, lastBead, bead, 0.004, bronze, 0.004, 5)
      if (k < 8) orb(arm, ...bead, 0.018, 0.021, 0.018, crystal, 5)
      lastBead = bead
    }
  }
}

// Break the counter around the bowl. The cabinet beneath it is hollow up to
// the apron, so no worktop passes through the exposed sink or drain.
export function kitchen(p) {
  const granite = [0xbbbbbb, 5]
  for (const s of [-1, 1]) {
    box(p, s * 1.7825, 0.99, 0, 2.285, 0.1, 1.11, granite, 0, 1.12)
    box(p, 0, 0.99, s * 0.4525, 1.28, 0.1, 0.205, granite)
    box(p, s * 0.917, 0.483, 0, 0.06, 0.923, 0.974, 0x56372c)
    const panel = group(p, s * 0.449, 0.485, 0.512)
    box(panel, 0, 0, 0, 0.881, 0.858, 0.061, [0xd6ac8a, 2], 0.013)
    box(panel, 0, 0, 0.038, 0.719, 0.685, 0.035, [0x93644e, 2], 0.012)
    box(panel, 0, 0, 0.06, 0.639, 0.598, 0.016, [0xd6ac8a, 2], 0.007)
    for (const y of [0.137, 0.296])
      rod(panel, [-s * 0.368, y, 0.046], [-s * 0.368, y, 0.113], 0.016, gold)
    tube(panel, -s * 0.368, 0.218, 0.113, 0.016, 0.178, gold)
  }
  box(p, 0, 0.036, 0, 1.85, 0.072, 0.925, 0x412b20)
  box(p, 0, 0.493, -0.463, 1.85, 0.913, 0.065, 0x412b20)
  const steel = [0x9da09b, -1, 0.028, 0.57]
  // Rounded rectangular basin with a stamped platform at the far edge.
  profile(
    p,
    steel,
    [
      [1.035, 0.72, 0.407],
      [1.055, 0.726, 0.408],
      [1.069, 0.709, 0.389],
      [1.066, 0.592, 0.315, 0.019],
      [1.042, 0.56, 0.297, 0.019],
      [0.847, 0.52, 0.256, 0.025],
      [0.819, 0.478, 0.222, 0.025],
      [0.798, 0.058, 0.058, 0.037],
      [0.798, 0, 0, 0.037],
    ],
    48,
    0.29,
  )
  tube(p, 0, 0.802, 0.037, 0.063, 0.009, iron, 0.066, 18)
  tube(p, 0, 0.809, 0.037, 0.049, 0.009, black, 0.046, 18)
  for (const s of [-1, 1]) {
    rod(p, [-0.05, 0.814, 0.037 + s * 0.012], [0.05, 0.814, 0.037 + s * 0.012], 0.004, steel)
    rod(p, [s * 0.012, 0.814, -0.013], [s * 0.012, 0.814, 0.087], 0.004, steel)
  }
  faucet(p, 0, 1.059, -0.344)
  for (let i = 0; i < 6; i++)
    box(p, -0.82 - 0.063 * i, 1.047, 0.031, 0.034, 0.02, 0.72, steel, 0.01)
  // Cast-iron hobs and a kettle.
  const stove = group(p, 1.85, 1.04, 0)
  box(stove, 0, 0.014, 0, 1.247, 0.028, 0.966, steel, 0.013)
  box(stove, 0, -0.496, 0.595, 1.26, 0.794, 0.063, iron, 0.018)
  box(stove, 0, -0.562, 0.629, 1.106, 0.546, 0.022, black, 0.01)
  box(stove, 0, -0.57, 0.643, 0.994, 0.419, 0.015, [0x192323, -1, 0.026, 0.64])
  for (const s of [-1, 1])
    rod(stove, [s * 0.463, -0.281, 0.622], [s * 0.463, -0.281, 0.715], 0.022, iron)
  rod(stove, [-0.511, -0.281, 0.712], [0.511, -0.281, 0.712], 0.023, black)
  for (const i of [-1, 1])
    for (const j of [-1, 1]) {
      const hob = group(stove, 0.34 * i, 0.034, 0.237 * j)
      tube(hob, 0, 0, 0, 0.117, 0.013, black, 0.115, 16)
      ring(hob, 0, 0.019, 0, 0.157, 0.012, black).rotation.x = pi / 2
      for (const s of [-1, 1]) {
        box(hob, 0, 0.025, s * 0.124, 0.013, 0.043, 0.15, black)
        box(hob, s * 0.124, 0.025, 0, 0.15, 0.043, 0.013, black)
      }
      const knob = group(stove, 0.134 * i + 0.29 * j, -0.179, 0.648)
      tube(knob, 0, 0, 0, 0.053, 0.058, black, 0.062, 12).rotation.x = pi / 2
      box(knob, 0, 0.023, 0.032, 0.009, 0.038, 0.005, enamel)
    }
  const pot = group(stove, -0.34, 0.081, 0.237)
  pot.rotation.y = 0.72
  profile(
    pot,
    [0xedbd85, 8, 0.12, 0.53],
    [
      [0, 0.127],
      [0.015, 0.169],
      [0.072, 0.19],
      [0.128, 0.175],
      [0.205, 0.108],
      [0.216, 0.107],
      [0.217, 0.06],
    ],
  )
  tube(pot, 0, 0.224, 0, 0.071, 0.022, iron, 0.127, 20)
  tube(pot, 0, 0.247, 0, 0.031, 0.043, black, 0.021)
  rod(pot, [-0.12, 0.07, 0], [-0.246, 0.143, 0], 0.071, bronze, 0.031, 14)
  rod(pot, [-0.245, 0.143, 0], [-0.293, 0.219, 0], 0.031, bronze, 0.039, 14)
  rod(pot, [-0.293, 0.219, 0], [-0.295, 0.222, 0], 0.03, black, 0.03, 14)
  const grip = ring(pot, 0, 0.212, 0, 0.166, 0.017, black)
  grip.scale.y = 1.27
  for (const s of [-1, 1]) orb(pot, 0.16 * s, 0.163, 0, 0.027, 0.027, 0.024, gold)
}
