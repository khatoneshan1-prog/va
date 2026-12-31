import { likeness, makeBone, fingers } from './models.js'
import {
  box as b,
  orb as o,
  group,
  rod,
  ring,
  tube as c,
  freeze,
  rand,
  iron,
  gold,
  glass,
  black,
  lit,
  red,
  pi,
  patch,
  uniforms,
} from './mesh.js'
import { cameraModel } from './furniture.js'
const hair = 0x211c1b,
  canvas = [0x829694, 13],
  denim = [0x9898a5, 13],
  silk = [0x766761, 14],
  linen = [0x9d8a78, 15],
  bone = [0xe8decf, 0],
  lining = [0x574f48, 5]
const turn = 2 * pi
// Cross sections are height, half-width, depth, then the forward and lateral offsets.
function tailor(parent, m, profile, fold = 0.0, N = 16) {
  return patch(parent, m, N, profile.length - 1, (u, v, i, j) => {
    let [y, w, d, z = 0, x = 0] = profile[j],
      angle = turn * (u - 0.5)
    let crease = 1 + fold * (Math.sin(angle * 5 + v * 1.7) + 0.46 * Math.cos(angle * 3 - v * 6))
    return [x + w * Math.sin(angle) * crease, y, z + d * Math.cos(angle) * crease]
  })
}
function witnessHead(head) {
  // Project the portrait onto a sculpt with separate eye wells, cheekbones, lips and nasal bridge.
  const skull = [
    [0, 0.025, 0.096, 0.014],
    [0.044, 0.05, 0.058, 0.056],
    [0.12, 0.071, 0.04, 0.074],
    [0.23, 0.081, 0.017, 0.101],
    [0.31, 0.087, 0.009, 0.106],
    [0.39, 0.092, 0.002, 0.111],
    [0.49, 0.098, 0, 0.115],
    [0.55, 0.098, 0, 0.11],
    [0.61, 0.098, 0, 0.112],
    [0.677, 0.099, 0, 0.12],
    [0.78, 0.099, 0, 0.118],
    [0.89, 0.093, 0, 0.111],
    [1, 0.082, 0, 0.092],
  ]
  const hill = (x, y) => Math.exp(-x * x - y * y)
  patch(head, [0xfff9f5, 11], 44, 36, (u, v) => {
    let j = 0
    while (skull[j + 1][0] < v) j++
    let f = (v - skull[j][0]) / (skull[j + 1][0] - skull[j][0])
    let [, w, z, d] = skull[j].map((n, k) => n + (skull[j + 1][k] - n) * f)
    let a = (u - 0.5) * pi,
      k = Math.sin(a),
      s = Math.abs(k),
      h = 0.25
    let nose = 0.017 * hill(k * 7.7, (v - 0.397) * 7.5) + 0.011 * hill(k * 13, (v - 0.55) * 5)
    let ridge = 0.012 * hill((s - 0.55) * 4, (v - 0.48) * 6)
    let sockets = 0.017 * hill((s - 0.434) * 6, (v - 0.7) * 16)
    return [
      w * k,
      v * h - 0.084,
      z +
        d * Math.cos(a) +
        nose +
        ridge -
        sockets -
        0.018 * hill(k * 2.83, (v - 0.203) * 17) +
        0.002 * hill(k * 4, (v - 0.245) * 21),
      0.5 + w * k * 4.92,
      v,
    ]
  })
  // A second shell closes the skull behind the temples, including behind the ears.
  for (let section of [0, 1])
    patch(head, hair, 22, section ? skull.length - 6 : 5, (u, v, i, j) => {
      if (section) j += 5
      let [q, w, z, d] = skull[j],
        a = (u + 0.5) * pi
      return [Math.sin(a) * w, q * 0.25 - 0.084, z + Math.cos(a) * d]
    })

  // The lens in one orbit has gone opaque. Small brass sutures fastening the
  // mandible stretch with the same jaw deformation as the emulsion.
  for (let i of [-1, 1]) {
    let eye = group(head, i * 0.044, 0.091, 0.092)
    eye.rotation.y = i * 0.375
    o(eye, 0, 0, 0, 0.019, 0.012, 0.014, 0x211c1a, 14)
    o(eye, 0, 0, 0.008, 0.013, 0.01, 0.008, i > 0 ? [0x958974, -1, 0.17, 0.18] : 0x1a1614, 14)
    o(eye, 0.002, 0, 0.015, 0.003, 0.006, 0.003, 0x1a1514, 12)
    o(eye, 0.004, 0.002, 0.018, 0.0014, 0.0016, 0.001, [0xcac8ab, -1, 0.77])
    for (let k = 0; k < 4; k++) {
      const x = i * (0.033 + 0.005 * k),
        y = -0.032 + k * 0.004
      patch(head, [0x483a2d, -2, 0, 0.4], 3, 7, (u, v) => {
        const z = 0.113 - 0.004 * k + 0.006 * Math.sin(v * pi)
        return [
          x + 0.0025 * u + i * 0.006 * (v - 0.5),
          y + 0.029 * (v - 0.5),
          z,
          0.5 + x * 4.92,
          (y + 0.084 + 0.029 * (v - 0.5)) * 4,
        ]
      })
    }
  }
  // An actual recessed mouth, broken upper incisors and a second moving row.
  // Soot-stained gauze follows the burn on her left cheek. A line of
  // hanging silver salts catches the beam before the rest of the face.
  for (let row = 0; row < 8; row++) {
    patch(head, [row % 2 ? 0x332220 : 0x49302a, 15], 2, 10, (u, v) => {
      const x = -0.081 + 0.0051 * row + 0.018 * v + 0.004 * Math.sin(13 * v + row)
      return [
        x + 0.004 * u,
        0.097 - 0.133 * v,
        0.13 - 5.77 * x * x + 0.005 * Math.cos(v * 10 + row),
      ]
    })
  }
  const maw = group(head, 0, -0.031, 0.109)
  o(maw, 0, 0, 0, 0.038, 0.016, 0.009, 0x100c0c, 22)
  for (let i = -5; i <= 5; i++) {
    const x = i * 0.006
    const h = 0.005 + rand() * 0.009
    c(head, x, -0.021 + 0.002 * Math.abs(i), 0.119 - x * x * 6, 0.0032, h, [0x967555, 0], 0.0018, 6)
    c(
      maw,
      x,
      -0.011 + Math.abs(i) * 0.0008,
      0.011 - x * x * 6,
      0.0014,
      h * 0.58,
      [0x664c39, 0],
      0.0024,
      5,
    )
  }
  const crown = group(head)
  crown.userData.maw = maw
  const mourning = [0x231e21, 14],
    dust = [0x65574b, 15]
  // Torn darkroom cloth. A high broken ridge on the left gives her an
  // asymmetric silhouette even in a completely backlit doorway.
  function veil(u, v, layer) {
    const a = pi * (0.198 + u * 1.6),
      f = Math.sin(a),
      z = Math.cos(a)
    const pleat = 0.012 * Math.sin(29 * a + 5 * v) + 0.006 * Math.sin(13 * a - v)
    const radius = 0.119 + 0.124 * v + 0.063 * Math.sin(v * pi) + pleat + 0.016 * layer
    return [
      f * radius - 0.071 * (1 - v) + v * 0.098,
      0.207 +
        0.023 * Math.sin(4 * a) -
        0.06 * f -
        v *
          (0.708 +
            0.115 * Math.sin(3 * a) +
            0.113 * Math.sin(9 * a) +
            0.123 * Math.cos(17 * a) -
            layer * 0.172),
      -0.032 + z * (radius + 0.048) - 0.078 * v + 0.029 * Math.sin(7 * v + a),
      u * 2,
      v,
    ]
  }
  patch(crown, mourning, 56, 17, (u, v) => veil(u, v, 0))
  patch(crown, [0x4c3b35, 14], 52, 12, (u, v) => veil(u, v, 1))
  patch(crown, mourning, 56, 10, (u, v) => {
    const [x, y, z] = veil(u, 0, 1)
    return [
      x * v - 0.048 * (1 - v),
      y * v + 0.276 * (1 - v) + 0.03 * Math.sin(pi * v),
      z * v + 0.051 * (1 - v),
    ]
  })
  // The bandage winds into the veil instead of terminating above the ears.
  for (let i = 0; i < 5; i++)
    patch(head, i === 0 ? dust : mourning, 36, 3, (u, v) => {
      const a = turn * (u - 0.5),
        r = 1 + 0.022 * i
      return [
        Math.sin(a) * 0.12 * r - 0.004 * i,
        0.121 + i * 0.019 + v * 0.035 - 0.024 * Math.sin(a) - 0.009 * Math.cos(a * 2 + i * 0.64),
        0.144 * r * Math.cos(a) - 0.002,
      ]
    })
  for (let j = 0; j < 68; j++) {
    const i = j % 2 ? 1 : -1,
      k = rand(),
      drop = 0.153 + 0.446 * rand(),
      width = 0.001 + rand() * 0.005
    patch(crown, [0x161417, 0x201c1a, 0x42322b][j % 3], 2, 10, (u, v) => {
      const sweep = 0.009 * Math.cos(10 * v + 13 * k)
      return [
        i * (0.061 + 0.063 * k + 0.03 * v) + sweep + width * u,
        0.149 + 0.033 * k - drop * v,
        0.139 - 0.113 * k + 0.028 * Math.sin(v * 7 + k * 12) + v * 0.059,
      ]
    })
  }
  const tails = group(crown)
  crown.userData.tails = tails
  // Slivers of the missing film trail from the torn edge down one shoulder.
  for (let k = 0; k < 5; k++) {
    const strip = (u, v) => [
      -0.133 - 0.042 * k - 0.043 * Math.sin(6 * v + 2 * k) + 0.027 * u,
      0.184 - k * 0.037 - v * (0.67 + 0.12 * k),
      -0.074 +
        0.107 * Math.cos(6 * v + k) +
        0.094 * Math.sin(pi * v) +
        0.029 * u * Math.sin(11 * v),
    ]
    patch(tails, 0x191719, 3, 23, strip)
    for (let j = 1; j < 21; j++) {
      patch(tails, [0x9a8b76, 15], 1, 1, (u, v) => {
        const q = strip(0.03 + u * 0.14, (j + 0.36 * v) / 22)
        q[2] += 0.004
        return q
      })
    }
  }
  freeze(tails)
  freeze(maw)
  return freeze(crown)
}
function hand(p, i, len) {
  let material = bone
  let palm = group(p, 0, -len, 0)
  tailor(palm, material, [
    [-0.093, 0.017, 0.037, 0.006],
    [-0.074, 0.023, 0.048],
    [-0.034, 0.024, 0.044],
    [0.015, 0.026, 0.032],
  ])
  for (let j = 0; j < 4; j++) {
    let z = (1.5 - j) * 0.021,
      h = 1.93 * [0.075, 0.088, 0.08, 0.063][j]
    let a = [0, -0.077, z],
      mid = [-i * 0.009, -0.077 - h * 0.53, z * 1.17],
      nail = [-i * 0.028, -0.076 - h * 0.93, z * 1.25]
    rod(palm, a, mid, 0.011, material, 0.009)
    o(palm, ...mid, 0.0097, 0.011, 0.01, material, 6)
    rod(palm, mid, nail, 0.009, material, 0.006)
    rod(palm, nail, [-i * 0.052, -0.083 - h, z], 0.007, 0x2d221b, 0.001)
  }
  rod(palm, [0, -0.018, 0.031], [-i * 0.018, -0.054, 0.064], 0.015, material, 0.012)
  rod(palm, [-i * 0.018, -0.054, 0.064], [-i * 0.035, -0.086, 0.059], 0.012, material, 0.008)
  return freeze(palm)
}
export function actor(scene, monster = false, creator = false) {
  let root = group(scene),
    body = makeBone(root, 0, 0.91),
    head = makeBone(body, 0, monster ? 0.685 : 0.696, monster ? 0.018 : 0.023)
  let garment = monster ? [0x756960, 15] : creator ? [0xad633e, 13] : canvas,
    legs = [],
    arms = []
  let shape = monster
    ? [
        [0, 0.145, 0.116],
        [0.09, 0.139, 0.101],
        [0.21, 0.112, 0.086],
        [0.34, 0.147, 0.108],
        [0.42, 0.161, 0.118],
        [0.493, 0.19, 0.087],
        [0.534, 0.134, 0.078],
        [0.553, 0.069, 0.061],
      ]
    : [
        [-0.028, 0.185, 0.126],
        [0.013, 0.191, 0.14],
        [0.06, 0.185, 0.131],
        [0.116, 0.177, 0.132],
        [0.204, 0.17, 0.117],
        [0.31, 0.19, 0.138],
        [0.403, 0.213, 0.141],
        [0.467, 0.218, 0.125],
        [0.493, 0.195, 0.112],
        [0.538, 0.112, 0.085],
        [0.55, 0.07, 0.07],
      ]
  tailor(body, garment, shape, 0.034, 26)
  if (monster)
    tailor(body, bone, [
      [0.491, 0.081, 0.076],
      [0.562, 0.063, 0.065],
      [0.647, 0.06, 0.062, 0.015],
      [0.68, 0.071, 0.065, 0.016],
    ])
  let hairpiece = monster ? witnessHead(head) : likeness(body, head, creator)
  let skirt
  if (monster) {
    skirt = group(body)
    patch(skirt, silk, 72, 15, (u, v, i) => {
      let a = turn * u,
        fold = 1 + 0.088 * Math.sin(a * 13 + 2 * v) + 0.06 * Math.sin(7 * a - 3 * v)
      let y = 0.122 - (1.024 - 0.097 * Math.sin(a * 8) - 0.066 * Math.cos(a * 17)) * v
      return [
        Math.sin(a) * (0.137 + 0.172 * v) * fold,
        y,
        Math.cos(a) * (0.102 + 0.194 * v) * fold - 0.095 * v * v,
      ]
    })
    for (let i = 0; i < 19; i++) {
      let a = (turn * i) / 19
      patch(skirt, i % 5 ? silk : linen, 2, 7, (u, v) => {
        let s = a + 0.16 * (u - 0.5) * (1 - v * 0.77),
          r = 0.22 + 0.144 * v + 0.033 * Math.sin(a + v * 6)
        return [
          Math.sin(s) * r,
          -0.258 - v * (0.522 + 0.16 * Math.cos(a * 7)),
          Math.cos(s) * r - 0.107 * v,
        ]
      })
    }
    freeze(skirt)
    for (let i = 0; i < 5; i++) c(body, 0, 0.532 + i * 0.015, 0, 0.069, 0.023, linen, 0.085, 18)
    for (let i of [-1, 1]) rod(body, [0, 0.396, 0.124], [i * 0.076, 0.54, 0.04], 0.007, gold)
    o(body, 0, 0.392, 0.126, 0.024, 0.038, 0.009, gold)
    o(body, 0, 0.392, 0.137, 0.018, 0.028, 0.007, 0x221318)
  } else {
    tailor(body, denim, [
      [0.492, 0.133, 0.095],
      [0.522, 0.116, 0.111],
      [0.567, 0.104, 0.091],
      [0.592, 0.105, 0.093],
      [0.615, 0.094, 0.091],
      [0.619, 0.084, 0.087],
      [0.603, 0.071, 0.081],
    ])
    for (const j of [0, 1, 2]) {
      patch(body, [0x777975, 13], 36, 2, (u, v) => {
        const a = turn * u,
          r = 0.101 + 0.004 * Math.sin(a * 4 + j)
        return [
          r * Math.sin(a),
          0.574 + 0.013 * j + 0.005 * v + 0.008 * Math.sin(a * 2),
          r * Math.cos(a) * 0.94 + 0.007,
        ]
      })
    }
    // A soft hood gathered around the back of the jacket.
    patch(body, [0x607676, 13], 40, 10, (u, v) => {
      const a = turn * u,
        h = Math.cos(a),
        q = (1 - h) / 2
      const w = 0.083 + v * 0.056 + Math.sin(v * pi) * 0.041
      return [
        Math.sin(a) * w,
        0.575 + q * 0.067 - v * (0.07 + 0.238 * q * q) + 0.014 * Math.cos(a * 4 + v),
        h * (w + 0.026 * q) - 0.012,
      ]
    })
    for (let i of [-1, 1]) {
      let lapel = group(body, 0.079 * i, 0.422, 0.126)
      lapel.rotation.z = -i * 0.414
      b(lapel, 0, 0, 0, 0.059, 0.236, 0.023, canvas, 0.009)
      b(body, i * 0.106, 0.322, 0.127, 0.133, 0.101, 0.027, canvas, 0.013)
      b(body, i * 0.106, 0.366, 0.15, 0.138, 0.049, 0.015, canvas, 0.006)
      o(body, i * 0.106, 0.359, 0.161, 0.007, 0.007, 0.003, gold)
      rod(body, [i * 0.094, 0.551, 0.042], [i * 0.103, 0.225, 0.204], 0.009, black)
      rod(body, [i * 0.151, 0.144, 0.085], [i * 0.076, 0.071, 0.139], 0.009, lining)
    }
    for (let j = 0; j < 6; j++) o(body, 0.003, 0.075 + j * 0.059, 0.137, 0.009, 0.009, 0.006, iron)
    b(body, 0, 0.21, 0.128, 0.018, 0.41, 0.018, lining)
  }
  let camera = monster ? null : cameraModel(body, 0, 0.211, 0.187)
  let phone, lamp
  if (creator) {
    phone = group(body)
    b(phone, 0, 0, 0, 0.088, 0.175, 0.013, black, 0.005)
    b(phone, 0, 0, -0.008, 0.082, 0.162, 0.002, [0x78b4cd, -1, 0.65])
    for (const y of [0.043, 0.065]) o(phone, -0.023, y, 0.008, 0.009, 0.009, 0.004, glass)
    freeze(phone)
    lamp = group(body)
    rod(lamp, [0, 0, -0.096], [0, 0, 0.089], 0.031, iron, 0.042, 18)
    rod(lamp, [0, 0, 0.072], [0, 0, 0.129], 0.051, black, 0.059, 18)
    o(lamp, 0, 0, 0.13, 0.05, 0.05, 0.005, lit)
    freeze(lamp)
    phone.visible = lamp.visible = false
    for (const i of [-1, 1]) {
      b(body, 0.118 * i, 0.329, 0.105, 0.097, 0.112, 0.035, garment, 0.01)
      b(body, 0.118 * i, 0.371, 0.129, 0.11, 0.047, 0.017, denim, 0.004)
      o(body, 0.118 * i, 0.365, 0.141, 0.009, 0.009, 0.004, gold)
    }
  }
  if (camera) freeze(camera)
  for (let i of [-1, 1]) {
    let arm = makeBone(body, i * (monster ? 0.172 : 0.202), 0.465, 0),
      len = monster ? 0.386 : 0.305,
      fore = makeBone(arm, 0, -len, 0)
    tailor(
      arm,
      garment,
      [
        [-len - 0.03, 0.041, 0.045],
        [-len, 0.065, 0.071],
        [-len + 0.048, 0.057, 0.061],
        [-len * 0.6, 0.066, 0.072],
        [-0.05, 0.081, 0.086],
        [0.002, 0.073, 0.079],
        [0.044, 0.053, 0.061],
        [0.055, 0.019, 0.027],
      ],
      0.04,
    )
    let palm = monster ? hand(fore, i, len) : fingers(fore, i, len)
    tailor(
      fore,
      monster ? linen : canvas,
      [
        [-len, 0.034, 0.039],
        [-len + 0.022, 0.045, 0.045],
        [-len + 0.078, 0.049, 0.057],
        [-len * 0.49, 0.062, 0.065],
        [-0.04, 0.063, 0.069],
        [0.018, 0.059, 0.06],
        [0.044, 0.034, 0.037],
      ],
      0.043,
    )
    c(fore, 0, -len + 0.025, 0, 0.048, 0.045, monster ? silk : denim, 0.042)
    arms.push([arm, fore, palm, i])
    let thigh = makeBone(root, i * 0.093, 0.925, 0),
      shin = makeBone(thigh, 0, -0.432, 0)
    tailor(
      thigh,
      monster ? silk : denim,
      [
        [-0.477, 0.051, 0.056],
        [-0.423, 0.066, 0.078],
        [-0.36, 0.063, 0.07],
        [-0.18, 0.084, 0.093],
        [-0.044, 0.098, 0.119],
        [0.049, 0.083, 0.101],
      ],
      0.028,
    )
    tailor(
      shin,
      monster ? bone : denim,
      [
        [-0.425, 0.045, 0.046],
        [-0.381, 0.057, 0.058],
        [-0.343, 0.05, 0.052],
        [-0.24, 0.058, 0.061, -0.012],
        [-0.116, 0.068, 0.071, -0.014],
        [0.023, 0.061, 0.071],
      ],
      0.033,
    )
    let boot = makeBone(shin, 0, -0.408, 0.015)
    tailor(boot, black, [
      [-0.065, 0.063, 0.142, 0.037],
      [-0.036, 0.068, 0.139, 0.04],
      [0.003, 0.061, 0.11, 0.027],
      [0.045, 0.055, 0.067],
      [0.083, 0.062, 0.061],
    ])
    b(boot, 0, -0.069, 0.043, 0.125, 0.032, 0.277, lining, 0.014)
    for (let j = 0; j < 3; j++)
      b(boot, 0, 0.018 + j * 0.014, 0.1 - j * 0.015, 0.081, 0.007, 0.009, iron)
    legs.push([thigh, shin, boot, i])
  }
  for (let [a, q, h] of [...arms, ...legs]) {
    freeze(h)
    freeze(q)
    freeze(a)
  }
  freeze(head)
  freeze(body)
  if (monster) root.scale.set(1.02, 1.215, 1.04)
  let stride = 0,
    stress = 0,
    lean = 0,
    glance = 0,
    nextLook = 0,
    phase = 0
  let model = {
    root,
    camera,
    phone,
    lamp,
    eyes: hairpiece.userData.eyes,
    head,
    body,
    arms,
    legs,
    animate,
    phase: 0,
    behavior: 'idle',
    speaking: false,
  }
  function animate(t, dt, speed, drive = false, fear = 0, behavior = model.behavior) {
    let ease = 1 - Math.exp(-dt * 9),
      panic = behavior === 'panic',
      attack = behavior === 'attacking'
    const passenger = monster && behavior === 'passenger'
    let running = speed > 3 || panic
    stride += (Math.min(1, speed * 0.62) - stride) * ease
    stress += ((panic ? 1 : fear) - stress) * ease
    lean +=
      ((attack ? 1 : behavior === 'chasing' ? 0.74 : behavior === 'stalking' ? 0.41 : 0) - lean) *
      ease
    if (t > nextLook) {
      glance = (rand() - 0.5) * (monster ? 0.73 : 0.45 + stress * 0.75)
      nextLook = t + 0.44 + rand() * 2.13
    }
    phase = model.phase * pi
    let gait = Math.sin(phase) * stride,
      breathe = Math.sin(t * (monster ? 1.7 : 2.28) + stress * Math.sin(6 * t)),
      jit = monster ? Math.pow(Math.max(0, Math.sin(t * 2.53)), 22) : 0
    body.position.y =
      0.91 + breathe * (0.005 + stress * 0.004) - 0.015 * stride * Math.abs(Math.sin(phase))
    body.rotation.y = gait * 0.119 + glance * 0.15 + (drive ? Math.sin(t * 0.917) * 0.016 : 0)
    body.rotation.x = drive
      ? -0.036
      : 0.08 * stride + stress * 0.103 + (monster ? 0.157 + 0.182 * lean : 0)
    head.rotation.y +=
      ((drive
        ? -0.76 * Math.max(0, Math.sin((t - 2) * 0.572))
        : glance + 0.092 * Math.cos(t * 1.28)) -
        head.rotation.y) *
      ease
    head.rotation.z = monster
      ? -0.115 + 0.051 * Math.sin(t * 0.62) + 0.21 * jit
      : 0.033 * breathe + stress * 0.044 * Math.sin(t * 5)
    head.rotation.x =
      (monster ? -0.095 - 0.18 * lean + 0.24 * jit : 0.044 + 0.08 * stress) +
      0.034 * Math.sin(t * 2.7)
    hairpiece.rotation.z = monster ? -0.056 * gait - 0.025 * breathe : -0.012 * gait
    if (skirt) {
      if (!passenger) {
        body.position.y += 0.013 * Math.sin(t * 1.94)
        body.rotation.y *= 0.32
        head.rotation.y *= 0.57
      }
      const held = behavior === 'watching'
      const jaw = hairpiece.userData.maw
      jaw.scale.y = 1 + lean * 1.42 + 0.18 * jit
      jaw.position.y = -0.031 - lean * 0.023
      body.rotation.z = 0.074 + 0.053 * lean - 0.026 * gait
      if (held) {
        head.rotation.z = -0.49 + 0.004 * breathe
        head.rotation.y *= 0.12
        body.rotation.x = 0.114
      }
      // Fold at the waist over the seat. The face stays on the centre
      // aisle and turns independently of the veil's tip under the headliner.
      if (passenger) {
        const rise = Math.min(1, Math.max(0, (t - 10.63) / 1.44))
        const listen = rise * rise * (3 - 2 * rise)
        body.rotation.set(1.015 - 0.121 * listen + 0.009 * breathe, 0.021, -0.041)
        head.rotation.set(
          -body.rotation.x + 0.111 - 0.126 * listen,
          -0.025 + 0.05 * breathe,
          -0.36 + 0.29 * listen + 0.022 * breathe,
        )
        hairpiece.rotation.z = -0.018 * breathe
        jaw.scale.y = 0.94 + 0.54 * listen + 0.064 * breathe
      }
      // Gather the trailing cloth where it meets the seat, keeping the band above the eyes.
      hairpiece.scale.y = passenger ? 0.63 : 1
      hairpiece.position.y = passenger ? 0.073 : 0
      hairpiece.userData.tails.scale.y = passenger ? 0.73 : 1
      skirt.scale.y = passenger ? 0.49 : 1
      skirt.rotation.x = (passenger ? -2.05 : 0) - body.rotation.x + 0.092 * stride
      skirt.rotation.y = -body.rotation.y * 0.87
      skirt.rotation.z = gait * 0.074
    }
    if (!monster) {
      if (!drive && stride < 0.18) {
        body.rotation.z = 0.017 * breathe + stress * 0.036
        body.rotation.y += 0.056 * stress * Math.sin(t * 2.35)
        if (model.speaking) head.rotation.x += 0.048 * Math.sin(t * 7.82)
        head.rotation.y *= 0.66
        head.rotation.x += stress * 0.046
      }
      for (const pupil of hairpiece.userData.eyes) {
        pupil.rotation.y = glance * 0.32
        pupil.scale.y = (0.883 + 0.102 * stress) * (1 - uniforms.blink.value * 0.92)
      }
      uniforms.nerve.value = stress
      uniforms.jaw.value = model.speaking ? 0.52 + 0.43 * Math.sin(t * 18) : stress * 0.44
      uniforms.blink.value = Math.pow(
        Math.max(0, Math.cos(1.79 * t + 0.34 * Math.cos(2.4 * t))),
        200,
      )
    } else
      uniforms.alarm.value = passenger
        ? 0.32
        : attack
          ? Math.min(1, lean * 1.87)
          : lean * 0.5 + jit * 0.28
    for (let [a, q, palm, i] of arms) {
      if (!monster) {
        // Clear the prior frame's camera or handle pose before the next blend.
        a.rotation.y = q.rotation.y = q.rotation.z = palm.rotation.y = palm.rotation.z = 0
        palm.userData.grip(drive)
      }
      let raised = stress * (i === 1 ? 0.71 : 0.37)
      a.rotation.z = i * (drive ? -0.001 : 0.137 + 0.026 * breathe + 0.078 * stress + lean * 0.106)
      a.rotation.x = drive
        ? -0.98 + 0.048 * i * Math.sin(t * 0.917)
        : gait * i * (running ? 0.75 : 0.51) -
          (monster ? 0.14 + lean * (1.09 + i * 0.28) : 0.094 + raised * 0.51)
      q.rotation.x = drive
        ? -0.97 - 0.023 * i * Math.sin(t * 0.917)
        : monster
          ? -0.22 - 0.21 * Math.sin(t * 2 + i) - lean * 0.39
          : -0.31 - (running ? 0.82 : 0.13) * stride - raised
      if (monster) {
        if (passenger) {
          a.rotation.set(-body.rotation.x - 0.036, 0, -0.08 * i)
          q.rotation.set(-2.28, 0, -0.11 * i)
          palm.rotation.set(0.832, 0.063 * i, 0.082 * i)
          continue
        }
        palm.rotation.y = 0
        const broken = i === -1 ? 0.68 : 0.12
        a.rotation.z += i * (broken * 0.36 + lean * 0.27)
        a.rotation.x -= 0.32 * broken + 0.14 * jit
        q.rotation.z = i * broken * (0.6 + 0.28 * breathe)
        palm.rotation.z = i * (0.19 + 0.167 * breathe)
        if (behavior === 'watching' && i < 0) {
          a.rotation.z = 0.28
          q.rotation.z = 0.83
          a.rotation.x = -0.87
          q.rotation.x = -2.4
          palm.rotation.x = -0.44
          continue
        }
      }
      palm.rotation.x = drive
        ? 0.067
        : monster
          ? 0.21 + 0.264 * Math.sin(t * 3 + i)
          : -0.12 - 0.13 * stress
    }
    for (let [a, q, boot, i] of legs) {
      let swing = Math.max(0, i * Math.cos(phase)) * stride
      a.rotation.z = passenger ? 0.38 * i : 0
      a.rotation.x = passenger
        ? -2.7
        : drive
          ? -1.85
          : -gait * i * (running ? 0.78 : 0.54) - swing * 0.33
      q.rotation.x = passenger ? 2.59 : drive ? 1.04 : 0.057 + swing * (running ? 1.36 : 0.81)
      boot.rotation.x = passenger
        ? 0.11
        : drive
          ? 0.28
          : -(a.rotation.x + q.rotation.x) * (0.96 - 0.45 * swing)
    }
    if (camera) {
      camera.visible = !drive
      camera.rotation.z = 0.093 * gait
      camera.position.y = 0.211 + 0.013 * stride * Math.sin(phase * 2)
    }
  }
  return model
}
