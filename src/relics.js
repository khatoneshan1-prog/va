import { china } from './dynamics.js'
import { projector } from './projector.js'
import {
  box as b,
  orb as o,
  group,
  rod,
  ring,
  tube as c,
  freeze,
  wood,
  oak,
  cream,
  white,
  iron,
  gold,
  glass,
  black,
  pi,
  patch,
} from './mesh.js'

// Physical props tied to the Nouri family's last screening.
export function relics(w) {
  const { scene, geo, layout } = w
  const brass = [0xca9f65, 8, 0.08, 0.54],
    porcelain = [0xe6d6b7, 0, 0, 0.8]
  // The hands stick at the time the stream ends. The pendulum keeps swinging.
  layout.add(0, 2.38, 8.74, 0.81, 0.39, 'tall')
  layout.add(1, -3.12, -3.65, 0.43, 1.38, 'tall')
  const clock = group(geo, 2.38, 1.97, 8.74)
  clock.rotation.y = pi
  b(clock, 0, -0.214, 0, 0.66, 1.57, 0.156, oak, 0.037)
  b(clock, 0, -0.566, 0.08, 0.483, 0.744, 0.042, black, 0.018)
  for (let i of [-1, 1]) {
    c(clock, 0.315 * i, -0.308, 0.094, 0.035, 1.26, wood)
    for (let y of [-0.93, 0.281]) c(clock, 0.315 * i, y, 0.094, 0.051, 0.056, brass)
    rod(clock, [i * 0.13, -0.31, 0.121], [i * 0.13, -0.8, 0.121], 0.008, brass)
  }
  for (const [y, width] of [
    [-1.024, 0.81],
    [0.43, 0.72],
    [0.53, 0.81],
  ])
    b(clock, 0, y, 0.048, width, 0.09, 0.19, wood, 0.019)
  c(clock, 0, 0.095, 0.105, 0.319, 0.07, porcelain, 0.319, 32).rotation.x = pi / 2
  ring(clock, 0, 0.095, 0.15, 0.317, 0.023, brass)
  for (let j = 0; j < 12; j++) {
    const a = (pi * j) / 6
    b(
      clock,
      0.253 * Math.sin(a),
      0.095 + 0.253 * Math.cos(a),
      0.146,
      0.014,
      0.052,
      0.009,
      black,
    ).rotation.z = -a
  }
  rod(clock, [0, 0.095, 0.159], [0.008, 0.245, 0.159], 0.016, black, 0.008)
  o(clock, 0, 0.095, 0.183, 0.027, 0.027, 0.018, brass)
  let hand = group(scene, 2.38, 2.065, 8.574)
  b(hand, 0, 0.111, 0, 0.017, 0.24, 0.013, black)
  let weight = group(scene, 2.38, 1.712, 8.59)
  rod(weight, [0, 0, 0], [0, -0.451, 0], 0.014, gold)
  c(weight, 0, -0.473, 0, 0.116, 0.061, brass, 0.116, 18).rotation.x = pi / 2
  ring(weight, 0, -0.473, -0.031, 0.076, 0.008, oak)
  w.clock = { hand: freeze(hand), weight: freeze(weight) }
  // The house still has four place settings, but only two cups contain tea.
  for (let side of [-1, 1])
    for (let row of [-1, 1]) {
      const q = group(geo, 7.26 + side * 0.48, 0.875, 5.76 + row * 0.69)
      q.rotation.y = (-side * pi) / 2
      const plate = group(q)
      c(plate, 0, -0.012, 0, 0.21, 0.031, cream, 0.16, 22)
      ring(plate, 0, 0, 0, 0.171, 0.006, gold).rotation.x = pi / 2
      for (let j of [-1, 1]) {
        b(q, j * 0.245, -0.019, 0, 0.021, 0.014, 0.241, iron, 0.006)
        if (j === 1) b(q, 0.24, -0.016, -0.126, 0.034, 0.014, 0.135, iron, 0.005)
        else
          for (let k = -1; k <= 1; k++)
            b(q, -0.245 + k * 0.012, -0.015, -0.134, 0.006, 0.008, 0.088, iron)
      }
      const cup = group(q, 0.206, -0.024, -0.251)
      c(cup, 0, 0.058, 0, 0.071, 0.112, porcelain, 0.05, 12)
      c(cup, 0, 0.114, 0, 0.063, 0.002, row === 1 ? 0x2d1e18 : oak)
      ring(cup, 0, 0.116, 0, 0.069, 0.004, brass).rotation.x = pi / 2
      ring(cup, 0.074, 0.061, 0, 0.035, 0.01, porcelain)
      for (let k = 0; k < 4; k++)
        o(
          plate,
          0.111 * Math.cos(1.7 * k),
          0.003,
          0.094 * Math.sin(k * 2),
          0.012,
          0.006,
          0.009,
          oak,
          5,
        )
      china(w, w.dining, cup, 'cup', 0.072)
      china(w, w.dining, plate, 'plate', 0.21)
      w.dining.root.attach(q)
    }
  // An old bellows camera and a stack of portrait prints in Davoud's study.
  const bellows = group(geo, -7.97, 0.855, -6.84)
  bellows.rotation.y = 0.29
  b(bellows, 0, 0.157, 0, 0.39, 0.311, 0.078, wood, 0.013)
  for (let i = 0; i < 8; i++) {
    const r = 0.301 - 0.012 * i
    b(bellows, 0, 0.155, 0.037 + i * 0.028, r, r * 0.79, 0.04, i % 2 ? black : [0x673932, 14], 0.01)
  }
  for (let i of [-1, 1])
    rod(bellows, [0.179 * i, 0.027, 0], [0.179 * i, 0.027, 0.319], 0.012, brass)
  c(bellows, 0, 0.158, 0.285, 0.087, 0.139, brass, 0.093, 18).rotation.x = pi / 2
  c(bellows, 0, 0.158, 0.359, 0.067, 0.017, black).rotation.x = pi / 2
  o(bellows, 0, 0.158, 0.369, 0.05, 0.05, 0.013, glass)
  for (let j = 0; j < 3; j++) {
    const q = group(geo, -7.25 + j * 0.084, 0.852 + j * 0.005, -6.95)
    q.rotation.y = -0.3 + j * 0.24
    b(q, 0, 0, 0, 0.197, 0.003, 0.258, white)
    b(q, 0, 0.002, 0, 0.173, 0.002, 0.212, [0xdbcdbb, j === 2 ? 9 : 18])
  }
  // Mina's twin room. A wind-up music box with a brass bird and a portrait under the lid.
  const stand = group(geo, 7.79, 3.6, 7.64)
  const block = layout.add(1, 7.79, 7.64, 0.98, 0.69, 'low')
  stand.rotation.y = pi
  for (let i of [-1, 1])
    for (let j of [-1, 1]) c(stand, 0.389 * i, 0.36, 0.25 * j, 0.036, 0.72, wood, 0.058)
  b(stand, 0, 0.715, 0, 0.98, 0.093, 0.69, oak, 0.014)
  b(stand, 0, 0.84, 0, 0.614, 0.171, 0.43, wood, 0.022)
  b(stand, 0, 0.929, 0, 0.58, 0.02, 0.398, brass)
  b(stand, 0, 0.943, 0, 0.494, 0.018, 0.319, [0x632828, 14])
  b(stand, 0, 1.133, -0.242, 0.608, 0.406, 0.051, wood, 0.009).rotation.x = -0.19
  b(stand, 0, 1.133, -0.212, 0.507, 0.334, 0.021, [0xffeed9, 9]).rotation.x = -0.19
  b(stand, 0, 0.839, 0.225, 0.073, 0.069, 0.025, brass, 0.008)
  const bird = group(scene, 7.79, 4.567, 7.64)
  c(bird, 0, 0.025, 0, 0.079, 0.047, brass)
  for (let j of [-1, 1]) {
    rod(bird, [0.033 * j, 0.038, 0], [0.038 * j, 0.123, 0], 0.008, brass)
    o(bird, j * 0.056, 0.158, -0.013, 0.028, 0.053, 0.099, gold).rotation.x = 0.29
    o(bird, j * 0.041, 0.244, 0.092, 0.008, 0.01, 0.012, black)
  }
  o(bird, 0, 0.145, 0, 0.067, 0.076, 0.101, porcelain)
  o(bird, 0, 0.236, 0.077, 0.053, 0.054, 0.056, porcelain)
  rod(bird, [0, 0.227, 0.11], [0, 0.211, 0.185], 0.027, brass, 0.002)
  for (let j = -1; j < 2; j++)
    rod(bird, [0, 0.14, -0.066], [j * 0.05, 0.217, -0.159], 0.023, brass, 0.01)
  w.bird = freeze(bird)
  w.add('bird', 7.79, 4.72, 7.64, { block })
  // Old coats, loose sleeves and pegs above a pair of shoes in the upstairs hall.
  const pegs = group(geo, -3.18, 3.6, -3.65)
  pegs.rotation.y = pi / 2
  b(pegs, 0, 2.21, 0, 1.36, 0.138, 0.117, oak, 0.02)
  for (let i of [-1, 0, 1]) rod(pegs, [i * 0.51, 2.18, 0], [i * 0.51, 2.26, 0.153], 0.02, brass)
  for (let i of [-1, 0]) {
    const x = i * 0.51,
      mat = i ? [0x62544b, 13] : [0xad9879, 12]
    patch(pegs, mat, 24, 11, (u, v) => {
      const a = u * pi * 2,
        f = 0.9 + 0.1 * Math.cos(a * 7),
        r = 0.246 - 0.052 * v - 0.142 * Math.pow(v, 12)
      return [
        x + Math.sin(a) * r * f,
        0.71 + v * 1.52 + 0.046 * (1 - v) * Math.sin(5 * a),
        0.158 + r * 0.42 * Math.cos(a) * f,
      ]
    })
    for (let j of [-1, 1])
      rod(pegs, [x + j * 0.127, 2.046, 0.147], [x + j * 0.215, 1.321, 0.205], 0.072, mat, 0.058)
    o(pegs, x, 0.08, 0.26, 0.095, 0.07, 0.186, [0x554544, 12]).rotation.y = i * 0.33
  }
  // The empty chair in the newspaper clipping, surrounded by the projectionist's film.
  const chair = group(scene, 2.13, -3.6, 6.99)
  chair.rotation.y = -1.05
  layout.add(-1, 2.13, 6.99, 1.074, 1.074, 'low')
  b(chair, 0, 0.528, 0, 0.658, 0.109, 0.613, [0x8c4c48, 14], 0.042)
  for (let i of [-1, 1]) {
    for (let j of [-1, 1])
      rod(chair, [0.29 * i, 0, j * 0.252], [0.259 * i, 0.493, j * 0.22], 0.033, wood, 0.048)
    rod(chair, [0.272 * i, 0.506, -0.244], [0.291 * i, 1.362, -0.398], 0.043, wood)
    o(chair, 0.291 * i, 1.389, -0.398, 0.064, 0.071, 0.064, brass)
  }
  for (let i = -2; i <= 2; i++)
    rod(chair, [i * 0.09, 0.53, -0.253], [i * 0.09, 1.241, -0.38], 0.019, oak)
  b(chair, 0, 1.244, -0.38, 0.6, 0.158, 0.061, wood, 0.023)
  for (let j = 0; j < 46; j++) {
    const t = j * 0.196,
      x = 1.98 + Math.cos(t) * (0.26 + 0.066 * t),
      z = 6.9 + Math.sin(t) * (0.26 + 0.066 * t)
    b(geo, x, -3.579 + 0.001 * Math.sin(t * 2), z, 0.154, 0.007, 0.039, black).rotation.y =
      -t - pi / 2
  }
  w.chair = freeze(chair)
  projector(w)
}
