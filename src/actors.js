import {
  armanFace,
  box as b,
  orb as o,
  group,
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
import { cameraModel } from './furniture.js'
const skin = 0xbc8567,
  hair = 0x251d1b,
  jacket = [0x718189, 5],
  jeans = [0x414655, 5],
  shroud = [0x383336, 1],
  bone = [0xeedbc9, 0]
export function actor(scene, monster = false) {
  let root = group(scene),
    body = group(root, 0, 0.91, 0),
    head = group(body, 0, 0.685, 0.015)
  let fabric = monster ? shroud : jacket,
    derm = monster ? bone : skin
  let arms = [],
    legs = []
  // The body and each articulated segment have separate local origins.
  o(body, 0, 0.07, 0, 0.176, 0.162, 0.126, fabric)
  c(body, 0, 0.274, 0, 0.206, 0.36, fabric, 0.17, 14).scale.z = 0.705
  o(body, 0, 0.461, 0, 0.253, 0.146, 0.15, fabric)
  c(body, 0, 0.595, 0, 0.076, 0.187, derm)
  if (monster) o(head, 0, 0.069, 0, 0.101, 0.136, 0.111, derm, 16)
  if (monster) {
    c(body, 0, -0.238, 0, 0.159, 0.817, shroud, 0.294, 16)
    for (let i = 0; i < 19; i++) {
      let a = (i * 2 * pi) / 19
      rod(
        body,
        [0.156 * Math.sin(a), 0.128, 0.118 * Math.cos(a)],
        [0.32 * Math.sin(a), -0.611 - rand() * 0.297, 0.306 * Math.cos(a)],
        0.064,
        shroud,
        0.014,
      )
    }
    for (let i = 0; i < 12; i++) {
      let a = i * 0.44
      rod(
        head,
        [0.085 * Math.sin(a), 0.14, 0.085 * Math.cos(a)],
        [0.158 * Math.sin(a), -0.212 - rand() * 0.277, 0.145 * Math.cos(a) - 0.11],
        0.036,
        hair,
        0.004,
      )
    }
    for (let i = 0; i < 7; i++) {
      let q = o(head, 0, 0.04 + i * 0.023, 0.016, 0.115, 0.029, 0.127, i % 2 ? bone : cream)
      q.rotation.z = Math.sin(i * 1.7) * 0.23
    }
    o(head, 0, -0.045, 0.102, 0.056, 0.104, 0.047, 0x270808)
    o(head, 0, -0.045, 0.12, 0.042, 0.084, 0.043, black)
    for (let j of [-1, 1])
      for (let i = -3; i < 4; i++)
        c(
          head,
          i * 0.011,
          -0.042 + j * (0.059 - 0.003 * Math.abs(i)),
          0.152,
          0.001,
          0.031,
          bone,
          0.005,
        ).rotation.z = j < 0 ? pi : 0
    for (let j = -1; j < 2; j++) ring(body, 0, 0.311 + j * 0.094, 0.14, 0.088, 0.007, iron)
  } else {
    armanFace(head)
    o(head, 0, 0.054, -0.02, 0.094, 0.111, 0.088, skin, 16)
    o(head, 0, 0.102, -0.043, 0.101, 0.121, 0.092, hair, 18)
    o(head, 0, 0.177, 0.005, 0.107, 0.058, 0.116, hair, 16)
    for (let i of [-1, 1]) {
      o(head, 0.096 * i, 0.034, -0.002, 0.016, 0.036, 0.023, skin)
      o(head, 0.094 * i, 0.108, -0.002, 0.012, 0.048, 0.045, hair)
    }
    for (let i = 0; i < 18; i++) {
      let a = i * 2.39
      o(
        head,
        0.077 * Math.cos(a),
        0.18 + rand() * 0.019,
        0.08 * Math.sin(a),
        0.032,
        0.034,
        0.033,
        hair,
        8,
      )
    }
    o(body, 0, 0.503, -0.103, 0.214, 0.142, 0.124, [0x494950, 5])
    ring(body, 0, 0.554, 0, 0.123, 0.043, jacket).rotation.x = pi / 2
    b(body, 0, 0.278, 0.145, 0.013, 0.471, 0.012, iron)
    for (let i of [-1, 1]) {
      rod(body, [i * 0.172, 0.55, 0.096], [i * 0.075, 0.272, 0.18], 0.012, black)
      b(body, i * 0.089, 0.174, 0.122, 0.102, 0.042, 0.025, jacket).rotation.z = -i * 0.49
    }
  }
  for (let i of [-1, 1]) {
    let arm = group(body, i * 0.207, 0.464, 0),
      len = monster ? 0.48 : 0.31,
      fore = group(arm, 0, -len, 0)
    o(arm, 0, -len * 0.44, 0, 0.081, len * 0.68, 0.089, fabric)
    o(fore, 0, -len * 0.41, 0, 0.063, len * 0.609, 0.069, monster ? derm : fabric)
    c(fore, 0, -len * 0.889, 0, 0.062, 0.057, monster ? iron : jeans, 0.047)
    o(fore, 0, -len - 0.043, 0, 0.041, 0.086, 0.049, derm)
    for (let j = 0; j < 5; j++)
      rod(
        fore,
        [0, -len - 0.067, (j - 2) * 0.018],
        [
          -i * 0.019,
          -len - (monster ? 0.27 + rand() * 0.07 : 0.137),
          (j - 2) * (monster ? 0.045 : 0.018),
        ],
        0.012,
        derm,
        monster ? 0.001 : 0.009,
      )
    arms.push([arm, fore, i])
    let thigh = group(root, i * 0.106, 0.925, 0),
      shin = group(thigh, 0, -0.436, 0)
    o(thigh, 0, -0.206, 0, 0.098, 0.283, 0.113, monster ? shroud : jeans)
    o(shin, 0, -0.191, 0, 0.072, 0.261, 0.079, monster ? bone : jeans)
    o(shin, 0, -0.417, 0.049, 0.081, 0.069, 0.151, black)
    b(shin, 0, -0.465, 0.052, 0.154, 0.043, 0.298, iron, 0.019)
    legs.push([thigh, shin, i])
  }
  let camera = monster ? null : cameraModel(body, 0, 0.29, 0.198)
  if (camera) freeze(camera)
  for (let [a, q] of arms.concat(legs)) {
    freeze(q)
    freeze(a)
  }
  freeze(head)
  freeze(body)
  if (monster) root.scale.set(0.93, 1.27, 0.91)
  let step = 0
  function animate(t, dt, speed, drive = false, fear = 0) {
    step += dt * (speed > 3 ? 12 : 7.8)
    let k = Math.min(1, speed * 0.54),
      stride = Math.sin(step) * k
    body.position.y = 0.91 + Math.sin(t * 2.14) * 0.007 + Math.abs(stride) * 0.047
    body.rotation.y = stride * 0.097
    body.rotation.x = 0.066 * k + fear * 0.14
    head.rotation.y = drive ? -0.66 * Math.max(0, Math.sin(t * 0.73)) : 0.185 * Math.sin(t * 1.37)
    head.rotation.z = monster
      ? 0.35 * Math.sin(t * 1.64) + 0.151 * Math.sin(t * 12)
      : 0.034 * Math.cos(t * 2)
    head.rotation.x = (monster ? 0.263 : 0.071) + 0.042 * Math.sin(t * 3.1)
    for (let [a, q, i] of arms) {
      a.rotation.z = i * (drive ? 0.06 : 0.174 + 0.041 * Math.sin(t * 2.53))
      a.rotation.x = drive ? -0.88 : stride * i * 0.6 - (monster ? 0.27 + fear * 0.74 : 0.14)
      q.rotation.x = drive ? -0.965 : -(monster ? 0.27 : 0.4 + 0.53 * k)
    }
    for (let [a, q, i] of legs) {
      a.rotation.x = drive ? -1.31 : -stride * i * 0.61 - 0.106 * k
      q.rotation.x = drive ? 1.28 : 0.105 + Math.max(0, i * Math.cos(step)) * 0.961 * k
    }
    if (camera) camera.visible = !drive
  }
  return { root, head, animate }
}
export function car(scene) {
  let root = group(scene),
    inside = group(root),
    outside = group(root)
  let vinyl = [0x404550, 8],
    seat = [0x3e4146, 5],
    paint = [0x52636c, 8, 0, 0.8]
  b(inside, 0, 0.38, 0, 2.14, 0.18, 4.31, vinyl, 0.077)
  b(inside, 0, 1.88, 0.18, 2.128, 0.121, 2.81, vinyl, 0.056)
  b(inside, 0, 0.828, -1.053, 2.089, 0.593, 0.57, vinyl, 0.102)
  b(inside, 0, 1.129, -1.061, 2.072, 0.083, 0.54, black, 0.039)
  b(inside, 0, 0.682, 0, 0.351, 0.433, 1.83, vinyl, 0.064)
  c(inside, 0, 0.998, -0.429, 0.019, 0.29, iron)
  o(inside, 0, 1.141, -0.429, 0.047, 0.066, 0.056, black)
  for (let i of [-1, 1]) {
    let x = i * 0.519
    b(inside, x, 0.698, 0.224, 0.71, 0.24, 0.87, seat, 0.11)
    b(inside, x, 1.112, 0.551, 0.72, 0.932, 0.193, seat, 0.083).rotation.x = 0.132
    b(inside, x, 1.589, 0.617, 0.459, 0.299, 0.174, vinyl, 0.068)
    b(inside, i * 1.033, 0.789, 0.032, 0.126, 0.673, 2.99, vinyl, 0.051)
    b(inside, i * 0.95, 0.909, 0.063, 0.151, 0.093, 0.88, black, 0.041)
    b(inside, i * 1.012, 1.433, 0.67, 0.092, 0.848, 0.163, black)
    rod(inside, [i * 1.01, 1.109, -1.344], [i * 0.962, 1.86, -0.946], 0.064, vinyl)
    rod(inside, [i * 1.01, 1.109, 1.57], [i * 0.96, 1.86, 1.388], 0.087, vinyl)
    b(inside, i * 1.148, 1.165, -0.77, 0.25, 0.135, 0.11, glass, 0.042)
    b(outside, i * 1.064, 0.854, -0.15, 0.019, 0.046, 0.26, iron)
    for (let j of [-1, 1]) {
      let q = c(outside, i * 0.947, 0.44, j * 1.421, 0.441, 0.272, black, 0.441, 20)
      q.rotation.z = pi / 2
      c(outside, i * 1.095, 0.44, j * 1.421, 0.272, 0.044, iron, 0.272, 16).rotation.z = pi / 2
    }
    b(outside, i * 0.723, 0.824, -2.262, 0.505, 0.188, 0.052, lit, 0.025)
    b(outside, i * 0.723, 0.814, 2.201, 0.51, 0.187, 0.041, red)
  }
  b(outside, 0, 0.711, -1.804, 2.12, 0.642, 0.94, paint, 0.134)
  b(outside, 0, 0.71, 1.803, 2.12, 0.642, 0.834, paint, 0.134)
  b(outside, 0, 0.91, 1.375, 2.02, 0.315, 0.38, seat, 0.057)
  b(inside, 0, 1.674, -0.895, 0.424, 0.158, 0.046, black, 0.022)
  b(inside, 0, 1.673, -0.868, 0.396, 0.127, 0.019, glass, 0.009)
  c(inside, 0, 1.805, -0.91, 0.013, 0.129, iron)
  for (let i of [-1, 1]) {
    let x = -0.521 + 0.13 * i
    c(inside, x, 1.076, -0.734, 0.119, 0.052, black, 0.119, 20).rotation.x = pi / 2
    ring(inside, x, 1.076, -0.699, 0.101, 0.005, [0x98d8e6, -1, 0.87])
    rod(inside, [x, 1.076, -0.688], [x + 0.053, 1.144, -0.687], 0.005, red)
    for (let j = 0; j < 12; j++)
      b(
        inside,
        x + 0.084 * Math.sin((j * pi) / 6),
        1.076 + 0.084 * Math.cos((j * pi) / 6),
        -0.692,
        0.006,
        0.012,
        0.007,
        lit,
      )
  }
  b(inside, 0, 0.925, -0.733, 0.348, 0.331, 0.089, black, 0.014)
  b(inside, 0, 0.969, -0.68, 0.301, 0.157, 0.021, [0x436470, 8, 0.95])
  for (let i = -3; i <= 3; i++)
    c(inside, i * 0.044, 0.841, -0.668, 0.017, 0.041, i === 0 ? red : iron).rotation.x = pi / 2
  for (let j = 0; j < 5; j++) b(inside, 0.555, 1.039 + j * 0.019, -0.739, 0.614, 0.012, 0.115, black)
  let wheel = group(root, -0.515, 1.133, -0.473)
  wheel.rotation.x = -0.37
  ring(wheel, 0, 0, 0, 0.269, 0.029, black)
  o(wheel, 0, 0, 0, 0.103, 0.071, 0.061, vinyl)
  for (let i = 0; i < 3; i++)
    rod(wheel, [0, 0, 0], [0.263 * Math.sin(i * 2.094), -0.263 * Math.cos(i * 2.094), 0], 0.024, iron)
  freeze(inside)
  freeze(outside)
  freeze(wheel)
  return { root, wheel }
}
