import {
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
  lit,
  red,
  pi,
  patch,
} from './mesh.js'
import * as T from 'three'
import { Reflector } from 'three/addons/objects/Reflector.js'
export function details(w) {
  let { scene, geo, layout } = w
  w.ornaments = []
  w.mirrors = []
  function portrait(x, y, z, a, width, height, tex, tilt = 0) {
    const vertical = Math.abs(Math.sin(a)) > 0.8
    const span = width * Math.cos(tilt) + height * Math.abs(Math.sin(tilt))
    const block = layout.add(
      Math.floor(y / 3.6),
      x + 0.04 * Math.sin(a),
      z + 0.04 * Math.cos(a),
      vertical ? 0.16 : span,
      vertical ? span : 0.16,
      'frame',
    )
    ;(w.frames ??= []).push({ x, y, z, a, width, height, block })
    let q = group(geo, x, y, z)
    q.rotation.set(0, a, tilt, 'YXZ')
    b(q, 0, 0, 0, width, height, 0.088, oak)
    b(q, 0, 0, 0.05, width - 0.12, height - 0.12, 0.04, gold)
    b(q, 0, 0, 0.078, width - 0.158, height - 0.158, 0.03, black)
    b(q, 0, 0, 0.107, width - 0.196, height - 0.196, 0.018, [0xffffff, tex])
    for (let i of [-1, 1])
      for (let j of [-1, 1])
        o(q, i * (width / 2 - 0.078), j * (height / 2 - 0.078), 0.08, 0.04, 0.055, 0.022, gold, 6)
  }
  function candles(x, y, z, n) {
    for (let i = 0; i < n; i++) {
      let h = 0.073 + rand() * 0.271,
        X = x + (i - n / 2) * 0.103,
        Z = z + rand() * 0.12
      c(geo, X, y + h / 2, Z, 0.034, h, cream, 0.041)
      c(geo, X, y + h, Z, 0.005, 0.041, black)
      c(geo, X, y + 0.013, Z, 0.05, 0.024, white, 0.056)
    }
  }
  function paper(x, y, z, tex = 0) {
    b(geo, x, y, z, 0.231, 0.003, 0.302, [0xfff0cc, tex]).rotation.y = rand() * 3
  }
  function stand(x, y, z, a) {
    let q = group(scene, x, y, z)
    q.rotation.y = a
    b(q, 0, 0, 0, 0.42, 0.48, 0.052, gold, 0.013)
    b(q, 0, 0, 0.031, 0.371, 0.431, 0.016, [0xfff1da, 19])
    b(q, 0, 0, -0.031, 0.371, 0.431, 0.016, [0xf1eddd, 11])
    freeze(q)
    w.ornaments.push({ mesh: q, initial: a })
  }
  for (let l of [0, 1]) {
    let y = l * 3.6
    // A real secondary camera in the bathroom reflects the room and the apparition.
    let mirror = new Reflector(new T.CircleGeometry(0.476, 36), {
      color: 0x9ca6a5,
      textureWidth: 432,
      textureHeight: 488,
      clipBias: 0.004,
      multisample: 0,
    })
    mirror.scale.y = 1.27
    mirror.position.set(-7.72, y + 1.88, -2.712)
    let render = mirror.onBeforeRender
    mirror.onBeforeRender = function (renderer, scene, camera, ...args) {
      if (
        camera.userData.insideMirror ||
        scene.overrideMaterial ||
        camera.position.distanceTo(mirror.position) > 5.8
      )
        return
      const echo = w.echo?.root
      const visible = echo?.visible
      if (echo) echo.visible = w.inGlass === true
      mirror.camera.userData.insideMirror = true
      try {
        render.call(this, renderer, scene, camera, ...args)
      } finally {
        if (echo) echo.visible = visible
      }
    }
    w.mirrors.push(mirror)
    scene.add(mirror)
    portrait(-3.209, y + 1.93, 2.38, pi / 2, 1.53, 1.62, l ? 18 : 19, -0.048)
    portrait(3.21, y + 1.93, 2.61, -pi / 2, 1.58, 1.35, l ? 19 : 18, 0.04)
    portrait(0, y + 1.93, -8.81, 0, 2.76, 1.65, l ? 19 : 18, -0.045)
    for (let j of [-1, 1]) {
      for (let k = 0; k < 8; k++) {
        let x = j * (0.64 + rand() * 2.57),
          z = rand() * 14.1 - 7
        if (Math.abs(z) < 3.29) continue
        let m = rand() > 0.42 ? oak : [0x81796a, 5]
        b(geo, x, y + 0.042, z, 0.025 + rand() * 0.09, 0.027, rand() * 0.29 + 0.065, m).rotation.y =
          rand() * 3
      }
    }
    for (let j of [-1, 1]) {
      for (let z of [2.14, 8.802])
        for (let i = 0; i < 6; i++)
          if (!(j === 1 && l === 0 && z < 3 && i >= 3))
            b(geo, j * (4.14 + 1.26 * i), y + 0.572, z, 1.04, 0.56, 0.05, oak, 0.016)
      for (let z of [-8.28, -3.84, 1.51, 8.22]) {
        let x = j * 10.91
        for (let i = 0; i < 4; i++)
          rod(
            geo,
            [x, y + 3.33, z],
            [x + j * 0.25, y + 2.65 + rand() * 0.54, z - 0.5 + rand()],
            0.002,
            white,
            0.001,
            3,
          )
      }
    }
    // Detached plaster, fallen leaves, letters and dirt at room boundaries.
    for (let k = 0; k < 74; k++) {
      let x = (rand() > 0.5 ? 1 : -1) * (3.92 + rand() * 7),
        z = rand() * 16 - 8
      if (k % 7 === 0) paper(x, y + 0.033, z, k % 2 ? 0 : 9)
      else
        b(
          geo,
          x,
          y + 0.038,
          z,
          0.049 + rand() * 0.18,
          0.014,
          0.049 + rand() * 0.14,
          rand() > 0.5 ? oak : cream,
        ).rotation.y = rand() * pi
    }
    candles(-7.45, y + 0.82, -2.28, 3)
    // Chained ceiling chandelier above the entry rug.
    let hub = group(geo, 0, y + 2.735, 5.5)
    c(hub, 0, 0.342, 0, 0.031, 0.78, iron)
    for (let i = 0; i < 8; i++) {
      let t = turn(i, 8),
        x = 0.601 * Math.cos(t),
        z = 0.601 * Math.sin(t)
      rod(hub, [0, -0.27, 0], [x, -0.15, z], 0.024, gold)
      rod(hub, [0, 0.38, 0], [x, -0.15, z], 0.014, iron)
      c(hub, x, -0.045, z, 0.046, 0.183, cream)
      c(hub, x, -0.148, z, 0.093, 0.072, gold, 0.034)
      o(hub, x, 0.092, z, 0.027, 0.059, 0.027, [0xffb456, -1, -1.32])
      o(hub, x, -0.242, z, 0.019, 0.089, 0.019, glass)
    }
    ring(hub, 0, -0.14, 0, 0.6, 0.025, iron).rotation.x = pi / 2
  }
  function turn(i, n) {
    return (i * 2 * pi) / n
  }
  portrait(-11.209, 2, 5.42, pi / 2, 2.71, 1.63, 18, 0.04)
  portrait(6.96, 1.97, 2.14, 0, 1.43, 1.61, 19, -0.037)
  portrait(-11.2, 5.59, 5.39, pi / 2, 2.56, 1.73, 19, -0.025)
  portrait(7.7, 5.61, 2.19, 0, 1.49, 1.57, 18)
  portrait(-5.42, 5.48, -8.78, 0, 1.03, 1.29, 19, 0.07)
  portrait(10.39, 5.26, -3.16, pi, 1.27, 1.19, 18, 0.19)
  candles(-7.66, 0.86, -6.8, 3)
  candles(6.88, 1.07, -4.51, 2)
  stand(-5.51, 4.91, 2.69, 0.06)
  stand(-7.88, 1.08, -7.07, 0.21)
  stand(7.82, 1.29, -4.69, 0.08)
  stand(8.15, 4.91, -3.64, pi)
  // The kitchenette, pantry and work room.
  for (let i = 0; i < 6; i++) {
    let x = 5.5 + i * 0.214
    c(geo, x, 1.16, -8.52, 0.063, 0.24, glass, 0.076)
    c(geo, x, 1.31, -8.52, 0.033, 0.081, glass)
    c(geo, x, 1.36, -8.52, 0.034, 0.024, gold)
  }
  for (let i = 0; i < 6; i++) c(geo, 6.11, 1.066 + 0.023 * i, -8, 0.182, 0.026, cream, 0.154)
  b(geo, 7.77, 2.51, -8.71, 1.85, 0.13, 0.076, oak)
  for (let i = 0; i < 5; i++) {
    let x = 7.06 + i * 0.34
    b(geo, x, 2.38, -8.61, 0.045, 0.243, 0.047, oak)
    b(geo, x + 0.055, 2.11, -8.61, 0.121, 0.34, 0.018, iron)
  }
  for (let x of [-9, -7.83, -5.75])
    for (let i = 0; i < 4; i++) paper(x + rand() * 0.44, 0.027 + i * 0.004, -6 + rand() * 0.53)
  // Film hung up to dry between rafters and the projectionist's contact sheets.
  for (let row = 0; row < 3; row++) {
    let q = group(geo, -4 + row * 0.16, 7.2, -4 + row * 0.63)
    rod(q, [-5, 2.7, 0], [2.5, 2.41, 0], 0.011, iron)
    for (let i = 0; i < 12; i++) {
      let x = -4.5 + i * 0.562,
        y = 2.69 - (x + 5) * 0.039
      b(q, x, y - 0.204, 0, 0.33, 0.417, 0.016, cream).rotation.z = 0.055
      b(q, x, y - 0.204, 0.014, 0.292, 0.36, 0.011, [0xc0ad9a, i % 3 === 0 ? 19 : 9]).rotation.z =
        0.055
      b(q, x, y, 0, 0.033, 0.097, 0.05, wood)
    }
  }
  for (let i of [-1, 1]) {
    for (let j = 0; j < 10; j++) {
      let q = group(geo, i * (1.17 + j * 0.61), -1.78 + Math.sin(j) * 0.2, 8.78)
      q.rotation.y = pi
      q.rotation.z = rand() * 0.34 - 0.17
      b(q, 0, 0, 0, 0.508, 0.594, 0.021, cream)
      b(q, 0, 0, 0.017, 0.444, 0.496, 0.012, [0xd8c6b7, j % 4 ? 9 : 11])
    }
    for (let j = 0; j < 3; j++) {
      rod(geo, [i * (3 + j * 0.26), -0.39, -8.85], [i * (3 + j * 0.26), -0.39, 5.05], 0.091, iron)
      for (let z = -8; z < 5; z += 2)
        c(geo, i * (3 + j * 0.26), -0.39, z, 0.109, 0.06, gold).rotation.x = pi / 2
    }
  }
  // The attic was a darkroom. Paired drying lines and a trail of torn negatives
  // lead from the packing crates to the plate rather than crossing the walking lane.
  for (let sign of [-1, 1]) {
    let x = sign * 2.99
    for (let row = 0; row < 2; row++) {
      let z = -8.69 + 0.18 * row
      let y = 9.64 - 0.68 * row
      rod(geo, [x - 1.6, y, z], [x + 1.6, y - 0.115, z], 0.007, iron)
      for (let j = 0; j < 8; j++) {
        let m = group(geo, x - 1.41 + 0.404 * j, y - 0.054 - 0.016 * j, z)
        m.rotation.z = 0.137 * Math.sin(j + row * 7 + sign)
        b(m, 0, -0.196, 0, 0.312, 0.411, 0.011, [0xb19c80, 0])
        b(m, 0, -0.18, 0.009, 0.279, 0.343, 0.012, [
          0x998e7c,
          row === 1 && j === 5 ? 11 : j % 3 === 0 ? 18 : 9,
        ])
        b(m, 0.04, 0.019, 0.021, 0.027, 0.113, 0.024, wood)
      }
    }
    for (let j = 0; j < 18; j++)
      paper(
        sign * (0.81 + rand() * 3.32),
        7.235 + 0.003 * (j % 4),
        -5.3 - rand() * 3.42,
        j % 2 ? 9 : 0,
      )
    let x0 = sign * 1.35
    for (let k = 0; k < 4; k++) {
      let z = -7.65 + rand() * 0.45
      c(geo, x0 + sign * k * 0.177, 7.26, z, 0.11, 0.08, iron, 0.109, 16)
      c(geo, x0 + sign * k * 0.177, 7.307, z, 0.056, 0.017, gold)
    }
  }
  // Electrical leads descend from the cellar junction boxes.
  for (let j = 0; j < 5; j++) {
    let x = 1.96 + j * 0.267
    rod(geo, [x, -1.31, -8.522], [x, -0.346, -8.6], 0.021, black)
    rod(geo, [x, -0.346, -8.6], [3.6, -0.346 - 0.052 * j, -8.6], 0.022, black)
    c(geo, x, -1.186, -8.54, 0.034, 0.113, iron)
  }
  for (let j = 0; j < 12; j++) paper(-0.77 + rand() * 1.64, -3.57, 6.4 + rand() * 1.25, 9)
  // Wet flagstones, iron fencing and split dead branches at the approach.
  for (let z of [13.88, 14.4, 19.1, 23.5]) {
    for (let i = 0; i < 4; i++)
      o(
        geo,
        rand() * 1.74 - 0.87,
        0.006,
        z + rand() * 0.31,
        0.47 + rand() * 0.54,
        0.004,
        0.23 + rand() * 0.26,
        [0x556875, 5, 0.18, 1],
        14,
      )
  }
  for (let s of [-1, 1]) {
    for (let j = 0; j < 33; j++) {
      let x = s * (2.99 + j * 0.338)
      c(geo, x, 2.57, 21, 0.023, 0.82, iron)
      c(geo, x, 3.03, 21, 0.001, 0.169, iron, 0.06)
    }
    b(geo, s * 8.46, 2.76, 21, 11.06, 0.051, 0.056, iron)
    for (let i = 0; i < 66; i++) {
      let x = s * (2.09 + rand() * 7),
        z = 10 + rand() * 10
      for (let j = 0; j < 4; j++)
        rod(
          geo,
          [x, 0, z],
          [x + rand() * 0.43 - 0.22, 0.13 + rand() * 0.45, z + rand() * 0.5 - 0.25],
          0.032,
          [0x766e4d, 5],
          0.001,
          3,
        )
    }
    for (let j = 0; j < 31; j++) {
      let x = s * (3.25 + rand() * 7.65),
        y = 3.49 + rand() * 0.08,
        z = 9.57
      for (let i = 0; i < 2 + rand() * 7; i++) {
        rod(geo, [x, y, z], [x + 0.09 * s, y - 0.165, z], 0.018, oak)
        o(geo, x + 0.07 * s, y - 0.11, z, 0.067, 0.105, 0.044, [0x56613b, 5], 5).rotation.z =
          rand() * 1.3
        y -= 0.163
        x += s * 0.064
      }
    }
  }
}
