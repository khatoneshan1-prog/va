import { InstancedMesh, Matrix4, Box3 } from 'three'
import { box as b, rod, tube as c, orb, patch, wood, oak, iron, gold, pi } from './mesh.js'
import { H, flights, stairHalf as half, run } from './navigation.js'

// Twenty 180 mm rises with 280 mm going. The landing doors sit outside the stair run.
export function staircase(w, door) {
  const { geo: g, layout, add } = w
  // All three flights use the same turned profile. Keep landing rails
  // independent of the rake so hidden floors have no instance cost.
  w.rails = []
  const profiles = new Map()
  function profile(m, far) {
    const k = (m === wood ? 1 : 0) + (far ? 2 : 0)
    if (!profiles.has(k)) {
      const radii = far
        ? [0.031, 0.019, 0.031]
        : [0.033, 0.033, 0.019, 0.032, 0.036, 0.021, 0.015, 0.022, 0.031, 0.031]
      const q = patch(null, m, far ? 5 : 7, radii.length - 1, (u, v, i, j) => [
        radii[j] * Math.cos(2 * pi * u),
        v,
        radii[j] * Math.sin(2 * pi * u),
      ])
      profiles.set(k, q)
    }
    return profiles.get(k)
  }
  for (const { x, l } of flights) {
    const y = l * H,
      top = y + H,
      service = l !== 0
    const tread = l === -1 ? [0xaba498, 5] : wood,
      riser = l === -1 ? [0x645f56, 5] : oak
    const rake = Math.atan(H / (2 * run))
    const length = Math.hypot(H, 2 * run)
    const zAt = (s) => run - 2 * run * s
    const step = H / 20
    for (let j = 0; j < 20; j++) {
      let z = zAt(j / 20),
        level = y + step * (j + 1)
      b(g, x, level - 0.029, z - 0.13, half * 2, 0.058, 0.307, tread, 0.009)
      b(g, x, level - 0.115, z - 0.016, half * 2, 0.152, 0.04, riser)
      if (!service) {
        const textile = [0x903f32, 14]
        b(g, x, level + 0.003, z - 0.13, 0.94, 0.009, 0.306, textile)
        b(g, x, level - 0.084, z + 0.022, 0.94, 0.174, 0.011, textile)
        for (let side of [-1, 1])
          b(g, x + side * 0.428, level + 0.01, z - 0.13, 0.03, 0.004, 0.306, [0xd3a677, 14])
        rod(
          g,
          [x - 0.51, level - step + 0.02, z + 0.03],
          [x + 0.51, level - step + 0.02, z + 0.03],
          0.013,
          gold,
        )
      }
    }
    b(g, x, y + H / 2 - 0.078, 0, 2 * half, 0.146, length, riser, 0, 1.9).rotation.x = rake
    function newel(X, Y, Z) {
      b(g, X, Y + 0.44, Z, 0.137, 0.88, 0.137, oak, 0.016)
      for (const a of [0.08, 0.8, 0.93]) b(g, X, Y + a, Z, 0.184, 0.073, 0.184, wood, 0.014)
      c(g, X, Y + 1.009, Z, 0.035, 0.126, gold, 0.066)
      orb(g, X, Y + 1.084, Z, 0.074, 0.092, 0.074, oak)
    }
    const banks = [[], []]
    function turned(X, Y, Z, h) {
      banks[h === 0.84 ? 0 : 1].push(new Matrix4().makeScale(1, h, 1).setPosition(X, Y, Z))
    }
    for (let side of [-1, 1]) {
      let X = x + side * half
      for (let level of [l, l + 1]) layout.add(level, X, 0, 0.123, 2 * run + 0.108)
      // Solid cheeks enclose the inaccessible triangular void beneath each flight.
      patch(g, riser, 1, 1, (u, v) => [X, y + (H * u + 0.07) * v, zAt(u), u * 2, v * u])
      b(g, X, y + H / 2 + 0.065, 0, 0.134, 0.238, length + 0.099, oak, 0, 1.8).rotation.x = rake
      b(g, X, y + H / 2 + 1.023, 0, 0.117, 0.091, length + 0.064, wood, 0.025).rotation.x = rake
      b(g, X, y + H / 2 + 0.958, 0, 0.067, 0.042, length, oak).rotation.x = rake
      for (let j = 1; j < 36; j++) turned(X, y + (H * j) / 36 + 0.12, zAt(j / 36), 0.84)
      newel(X, y, zAt(0))
      newel(X, top, zAt(1))
      newel(X, top, zAt(0))
      b(g, X, top + 0.976, 0, 0.114, 0.091, run * 2, wood, 0.022)
      b(g, X, top + 0.059, 0, 0.143, 0.122, run * 2, oak)
      for (let j = 1; j < 36; j++) turned(X, top + 0.1, zAt(j / 36), 0.86)
      b(g, X, top - 0.125, 0, 0.155, 0.25, run * 2, oak)
    }
    layout.add(l, x, -run - 0.05, half * 2, 0.1)
    layout.add(l + 1, x, run + 0.05, half * 2, 0.1)
    b(g, x, y + 1.74, -run - 0.017, half * 2, 3.5, 0.105, riser)
    b(g, x, top + 0.98, run, 0.117 + 2 * half, 0.096, 0.117, wood, 0.019)
    for (let j = -5; j <= 5; j++) turned(x + j * 0.135, top, run, 0.96)
    for (const transforms of banks) {
      const m = service ? iron : wood
      const fine = profile(m, false),
        coarse = profile(m, true)
      const rail = new InstancedMesh(fine.geometry, fine.material, transforms.length)
      transforms.forEach((matrix, i) => rail.setMatrixAt(i, matrix))
      rail.computeBoundingBox()
      rail.computeBoundingSphere()
      w.scene.add(rail)
      w.rails.push({
        rail,
        near: fine.geometry,
        far: coarse.geometry,
        box: new Box3().copy(rail.boundingBox).expandByScalar(0.01),
      })
    }
    if (l === 0) {
      b(g, x, 1.693, -2.899, 1.48, 1.87, 0.124, gold)
      b(g, x, 1.693, -2.969, 1.34, 1.731, 0.04, [0xf1dfd3, 9])
      add('portrait', x, 1.693, -3.01)
    }
    if (l === 1) {
      // A full landing separates the attic security door from the first riser.
      const z = 4.18,
        width = 1.08
      const d = door(l, x, z, width, 0, 'attic')
      // Swing inward along the left wall of the 1.38 m clear landing.
      // An outward swing traps a visitor standing at the centre of the lock.
      d.fixedSign = d.defaultSign = 1
      for (let i of [-1, 1]) {
        let X = x + i * half
        b(g, X, y + 1.72, 0.69, 0.122, 3.44, 6.98, [0x948275, 0], 0, 2.4)
        b(g, X, y + 0.523, 0.69, 0.144, 1.046, 6.98, oak, 0, 1.8)
        b(g, X, y + 1.05, 0.69, 0.19, 0.075, 6.98, wood)
        layout.add(l, X, 3.49, 0.14, 1.38)
        layout.add(l, x + i * (half + width / 2) * 0.5, z, half - width / 2, 0.146)
        b(
          g,
          x + i * (half + width / 2) * 0.5,
          y + 1.75,
          z,
          half - width / 2 + 0.09,
          3.5,
          0.146,
          oak,
        )
      }
      b(g, x, y + 2.823, z, width + 0.18, 1.286, 0.145, oak)
      // A shaded half-landing light below the head of the enclosed service stair.
      b(g, x, top - 0.397, -run - 0.151, 1.28, 0.074, 0.204, wood)
    }
  }
}
