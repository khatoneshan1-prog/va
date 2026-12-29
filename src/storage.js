import {
  group,
  box,
  tube,
  rod,
  freeze,
  wood,
  oak,
  iron,
  cream,
  gold,
  glass,
  pi,
  V,
} from './mesh.js'

// Bypass tracks let an open cabinet stay usable even across a narrow passage.
export function storage(w, p, width, h, d, fridge = false, sink = false) {
  const trim = fridge ? cream : wood,
    side = fridge ? [0xabab9f, 5] : oak
  const origin = p.localToWorld(V())
  const angle = p.rotation.y
  const block = w.layout.walls.find(
    (b) =>
      b.l === 0 && origin.x > b.minX && origin.x < b.maxX && origin.z > b.minZ && origin.z < b.maxZ,
  )
  if (!sink) {
    box(p, 0, h / 2, -d * 0.46, width, h, 0.065, side)
    for (let sign of [-1, 1]) {
      box(p, sign * (width / 2 - 0.039), h / 2, 0, 0.074, h, d, trim, 0.012)
      box(p, 0, h / 2 + sign * (h / 2 - 0.041), 0, width, 0.08, d, trim, 0.009)
    }
    for (let y = 0.45; y < h - 0.1; y += 0.48) {
      box(p, 0, y, -0.027, width - 0.1, 0.036, d - 0.128, fridge ? glass : wood)
      if (y > 0.7 || fridge)
        for (let j = 0; j < 3; j++) {
          let x = 0.16 * j - width * 0.29
          tube(p, x, y + 0.138, -0.06, 0.062, 0.24, j % 2 ? glass : cream, 0.064)
          tube(p, x, y + 0.26, -0.06, 0.066, 0.023, iron)
        }
    }
  }
  const obstructions = []
  const mount = group(w.scene, ...origin.toArray())
  mount.rotation.y = angle
  for (let sign of [-1, 1]) {
    const y = fridge ? (sign === 1 ? 1.945 : 0.83) : h / 2
    const x = fridge ? 0 : sign * width * 0.24
    const z = d / 2 + (fridge ? 0.047 : sign * 0.061)
    const W = fridge ? width - 0.016 : width * 0.474,
      H = fridge ? (sign === 1 ? 0.71 : 1.474) : h - 0.132
    const track = group(mount, fridge ? W / 2 : x, y, z),
      leaf = group(track, fridge ? -W / 2 : 0)
    box(leaf, 0, 0, 0, W, H, fridge ? 0.113 : 0.05, trim, 0.022)
    if (!fridge) {
      box(leaf, 0, 0, 0.03, W - 0.09, H - 0.11, 0.023, oak, 0.009)
      box(leaf, 0, 0, 0.045, W - 0.134, H - 0.166, 0.015, wood, 0.007)
    } else {
      box(leaf, 0, 0, -0.061, W - 0.044, H - 0.043, 0.023, iron, 0.01)
      box(leaf, 0, 0, -0.078, W - 0.076, H - 0.081, 0.024, cream)
    }
    const grip = fridge ? -0.47 : -sign * (W * 0.5 - 0.084)
    for (let v of [-0.09, 0.09]) rod(leaf, [grip, v, 0.02], [grip, v, 0.1], 0.013, iron)
    tube(leaf, grip, 0, 0.1, 0.016, 0.206, fridge ? iron : gold)
    freeze(track)
    const pos = mount.localToWorld(V(x, y, z))
    const a = w.add(fridge ? 'fridge' : 'locker', ...pos.toArray(), {
      block,
      track,
      obstructions,
      angle,
      width: W,
      height: H,
      fridge,
      offset: x,
      sign,
      movePanel(dt, bodies) {
        let k = 1 - Math.exp(-dt * (fridge ? 4.8 : 8))
        if (!fridge) {
          track.position.x += ((this.out ? -x : x) - track.position.x) * k
          return
        }
        let goal = track.rotation.y + ((this.out ? 1.38 : 0) - track.rotation.y) * k
        // The refrigerator opens towards the free side, never across the pantry entrance.
        const end = origin.z + W / 2
        this.stalled = false
        if (
          bodies.some((b) => {
            let dx = origin.x - z - b.x,
              dz = end - b.z
            const s = Math.sin(goal),
              c = Math.cos(goal)
            return (
              Math.abs(b.y) < 0.45 &&
              Math.hypot(
                dx * s + dz * c - Math.min(W, Math.max(0, dx * s + dz * c)),
                dx * c - dz * s,
              ) < 0.33
            )
          })
        ) {
          this.stalled = true
          return
        }
        track.rotation.y = goal
        this.bounds.minX = origin.x - z - 0.055 - Math.sin(goal) * W
        this.bounds.minZ = end - Math.cos(goal) * W - 0.069
      },
    })
    if (fridge) {
      const end = origin.z + W / 2
      a.bounds = w.layout.add(0, origin.x - z - W / 2, end - W / 2, W + 0.14, W + 0.14, 'tall')
      obstructions.push(a.bounds)
      // Narrow the sweep to its current leaf (the two heights share this footprint).
      a.bounds.minX = origin.x - z - 0.055
      a.bounds.maxZ = end + 0.069
      a.bounds.minZ = end - W - 0.069
    }
  }
}
