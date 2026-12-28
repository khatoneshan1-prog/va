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
const skin = 0xb47c5a,
  hair = 0x211c1b,
  canvas = [0x829694, 13],
  denim = [0x9898a5, 13],
  silk = [0xfff6ea, 14],
  linen = [0xe8dbc4, 15],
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
function headModel(head, dead) {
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
  patch(head, [0xfff9f5, dead ? 11 : 10], 44, 36, (u, v) => {
    let j = 0
    while (skull[j + 1][0] < v) j++
    let f = (v - skull[j][0]) / (skull[j + 1][0] - skull[j][0])
    let [, w, z, d] = skull[j].map((n, k) => n + (skull[j + 1][k] - n) * f)
    let a = (u - 0.5) * pi,
      k = Math.sin(a),
      s = Math.abs(k),
      h = dead ? 0.25 : 0.263
    let nose =
      (dead ? 0.022 : 0.025) * hill(k * 7.7, (v - 0.397) * 7.5) +
      0.011 * hill(k * 13, (v - 0.55) * 5)
    let ridge = 0.012 * hill((s - 0.55) * 4, (v - 0.48) * 6)
    let sockets = 0.009 * hill((s - 0.434) * 6, (v - (dead ? 0.7 : 0.605)) * 16)
    return [
      w * k,
      v * h - 0.084,
      z +
        d * Math.cos(a) +
        nose +
        ridge -
        sockets +
        (dead ? 0.002 : 0.005) * hill(k * 4, (v - 0.245) * 21),
      0.5 + w * k * (dead ? 4.92 : 4.03),
      v,
    ]
  })
  // A second shell closes the skull behind the temples, including behind the ears.
  for (let section of [0, 1])
    patch(
      head,
      dead || section ? hair : 0x8c5c46,
      22,
      section ? skull.length - 6 : 5,
      (u, v, i, j) => {
        if (section) j += 5
        let [q, w, z, d] = skull[j],
          a = (u + 0.5) * pi
        return [Math.sin(a) * w, q * (dead ? 0.25 : 0.263) - 0.084, z + Math.cos(a) * d]
      },
    )
  for (let i of [-1, 1]) {
    let ear = group(head, i * 0.096, 0.034, -0.003)
    o(ear, 0, 0, 0, 0.016, 0.034, 0.023, dead ? bone : skin)
    o(ear, i * 0.01, 0.002, 0, 0.007, 0.022, 0.013, dead ? hair : 0x805241)
  }
  let crown = group(head)
  o(crown, 0, 0.123, -0.004, 0.103, 0.096, 0.117, hair, 18)
  if (dead) {
    o(crown, 0, 0.135, 0.002, 0.107, 0.079, 0.119, 0x191514, 19)
  }
  patch(crown, hair, 32, 12, (u, v) => {
    let a = turn * u,
      front = Math.cos(a),
      end = 1.95 - front * 0.81
    let k = v * end
    return [
      0.106 * Math.sin(k) * Math.sin(a),
      0.068 + 0.151 * Math.cos(k),
      -0.011 + 0.131 * Math.sin(k) * Math.cos(a),
    ]
  })
  for (let j = 0; j < (dead ? 121 : 144); j++) {
    let a = j * 2.399963,
      cy = Math.cos(a),
      sx = Math.sin(a),
      s = Math.sign(sx)
    let length = dead ? 0.34 + rand() * 0.41 : 0.11 + rand() * 0.076
    let spread = dead ? 0.12 + rand() * 0.08 : 0.115
    let root = rand() * 0.03,
      colour = [0x191515, 0x211c1b, 0x312925, 0x171415][j % 4]
    let width = dead ? 0.0018 + rand() * 0.009 : 0.005 + rand() * 0.012
    patch(crown, colour, 3, dead ? 11 : 6, (u, v) => {
      let k = (u - 0.5) * width * (1 - v * 0.85),
        sweep = v * (dead ? 1.52 : 1.58 - cy * 0.55)
      let curl = 0.006 * Math.cos(17 * v + a)
      if (dead) {
        let t = Math.sin(Math.min(1, v * 3) * 1.57),
          f = cy > 0.42
        return [
          sx * (0.092 + v * 0.031) * t + s * (f ? 0.062 : 0.012) * t + curl + k,
          0.216 - root - v * length,
          0.124 * cy * t -
            0.025 +
            v * (f ? 0.14 : -0.079) +
            k * 0.62 +
            0.013 * Math.sin(v * 17 - a),
        ]
      }
      let h = 0.069 + (0.155 + root * 0.44) * Math.cos(sweep)
      return [
        (spread + curl) * Math.sin(sweep) * sx + 0.028 * (1 - v) + k,
        h - 0.014 * v + curl,
        0.132 * Math.sin(sweep) * cy + 0.037 * (1 - v) + k * 0.5,
      ]
    })
  }
  if (dead) {
    // Crooked strips left from the photographic blindfold.
    for (let i = 0; i < 4; i++)
      patch(head, linen, 24, 2, (u, v) => {
        let a = (u - 0.5) * turn
        let radius = 1 - 0.075 * i
        return [
          0.109 * Math.sin(a) * radius,
          0.122 + 0.014 * i + 0.027 * v + 0.011 * Math.sin(a + i * 0.73),
          0.135 * Math.cos(a) * (1 - 0.03 * i) - 0.003,
        ]
      })
  }
  return freeze(crown)
}
function hand(p, i, dead, len) {
  let material = dead ? bone : skin
  let palm = group(p, 0, -len, 0)
  tailor(palm, material, [
    [-0.093, 0.017, 0.037, 0.006],
    [-0.074, 0.023, 0.048],
    [-0.034, 0.024, 0.044],
    [0.015, 0.026, 0.032],
  ])
  for (let j = 0; j < 4; j++) {
    let z = (1.5 - j) * 0.021,
      h = (dead ? 1.93 : 1) * [0.075, 0.088, 0.08, 0.063][j]
    let a = [0, -0.077, z],
      mid = [-i * 0.009, -0.077 - h * 0.53, z * 1.17],
      nail = [-i * 0.028, -0.076 - h * 0.93, z * 1.25]
    rod(palm, a, mid, 0.011, material, 0.009)
    o(palm, ...mid, 0.0097, 0.011, 0.01, material, 6)
    rod(palm, mid, nail, 0.009, material, 0.006)
    if (dead) rod(palm, nail, [-i * 0.052, -0.083 - h, z], 0.007, 0x2d221b, 0.001)
  }
  rod(palm, [0, -0.018, 0.031], [-i * 0.018, -0.054, 0.064], 0.015, material, 0.012)
  rod(palm, [-i * 0.018, -0.054, 0.064], [-i * 0.035, -0.086, 0.059], 0.012, material, 0.008)
  return freeze(palm)
}
export function actor(scene, monster = false) {
  let root = group(scene),
    body = makeBone(root, 0, 0.91),
    head = makeBone(body, 0, monster ? 0.685 : 0.696, monster ? 0.018 : 0.023)
  let garment = monster ? silk : canvas,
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
  let hairpiece = monster ? headModel(head, true) : likeness(body, head)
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
      [0.591, 0.092, 0.081],
    ])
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
    let palm = monster ? hand(fore, i, true, len) : fingers(fore, i, len)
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
  let model = { root, head, body, arms, legs, animate, phase: 0, behavior: 'idle', speaking: false }
  function animate(t, dt, speed, drive = false, fear = 0, behavior = model.behavior) {
    let ease = 1 - Math.exp(-dt * 9),
      panic = behavior === 'panic',
      attack = behavior === 'attacking'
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
      ? 0.264 * Math.sin(t * 0.795) + 0.31 * jit
      : 0.033 * breathe + stress * 0.044 * Math.sin(t * 5)
    head.rotation.x =
      (monster ? -0.095 - 0.18 * lean + 0.24 * jit : 0.044 + 0.08 * stress) +
      0.034 * Math.sin(t * 2.7)
    hairpiece.rotation.z = monster ? -0.056 * gait - 0.025 * breathe : -0.012 * gait
    if (skirt) {
      skirt.rotation.x = -body.rotation.x + 0.092 * stride
      skirt.rotation.y = -body.rotation.y * 0.87
      skirt.rotation.z = gait * 0.074
    }
    if (!monster) {
      for (const pupil of hairpiece.userData.eyes) {
        pupil.rotation.y = glance * 0.32
        pupil.scale.y = 1 - uniforms.blink.value * 0.92
      }
      uniforms.nerve.value = stress
      uniforms.jaw.value = model.speaking ? 0.52 + 0.43 * Math.sin(t * 18) : stress * 0.44
      uniforms.blink.value = Math.pow(
        Math.max(0, Math.cos(1.79 * t + 0.34 * Math.cos(2.4 * t))),
        200,
      )
    } else uniforms.alarm.value = attack ? Math.min(1, lean * 1.87) : lean * 0.5 + jit * 0.28
    for (let [a, q, palm, i] of arms) {
      if (!monster) palm.userData.grip(drive)
      let raised = stress * (i === 1 ? 0.71 : 0.37)
      a.rotation.z = i * (drive ? 0.044 : 0.137 + 0.026 * breathe + 0.078 * stress + lean * 0.106)
      a.rotation.x = drive
        ? -0.98 + 0.048 * i * Math.sin(t * 0.917)
        : gait * i * (running ? 0.75 : 0.51) -
          (monster ? 0.14 + lean * (1.09 + i * 0.28) : 0.094 + raised * 0.51)
      q.rotation.x = drive
        ? -0.97 - 0.023 * i * Math.sin(t * 0.917)
        : monster
          ? -0.22 - 0.21 * Math.sin(t * 2 + i) - lean * 0.39
          : -0.31 - (running ? 0.82 : 0.13) * stride - raised
      palm.rotation.x = drive
        ? -0.58
        : monster
          ? 0.21 + 0.264 * Math.sin(t * 3 + i)
          : -0.12 - 0.13 * stress
    }
    for (let [a, q, boot, i] of legs) {
      let swing = Math.max(0, i * Math.cos(phase)) * stride
      a.rotation.x = drive ? -1.36 : -gait * i * (running ? 0.78 : 0.54) - swing * 0.33
      q.rotation.x = drive ? 1.44 : 0.057 + swing * (running ? 1.36 : 0.81)
      boot.rotation.x = drive ? 0 : -(a.rotation.x + q.rotation.x) * (0.96 - 0.45 * swing)
    }
    if (camera) {
      camera.visible = !drive
      camera.rotation.z = 0.093 * gait
      camera.position.y = 0.211 + 0.013 * stride * Math.sin(phase * 2)
    }
  }
  return model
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
  for (let j = 0; j < 5; j++)
    b(inside, 0.555, 1.039 + j * 0.019, -0.739, 0.614, 0.012, 0.115, black)
  let wheel = group(root, -0.515, 1.133, -0.473)
  wheel.rotation.x = -0.37
  ring(wheel, 0, 0, 0, 0.269, 0.029, black)
  o(wheel, 0, 0, 0, 0.103, 0.071, 0.061, vinyl)
  for (let i = 0; i < 3; i++)
    rod(
      wheel,
      [0, 0, 0],
      [0.263 * Math.sin(i * 2.094), -0.263 * Math.cos(i * 2.094), 0],
      0.024,
      iron,
    )
  freeze(inside)
  freeze(outside)
  freeze(wheel)
  return { root, wheel }
}
