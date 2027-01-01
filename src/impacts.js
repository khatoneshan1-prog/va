import { group, box, tube, glass, cream, iron, freeze, pi } from './mesh.js'
import { sound } from './audio.js'
import { Vector3 } from 'three'
import { floorOf } from './navigation.js'

// All loose pieces have an assigned support plane. Once asleep, they leave
// the integrator until a new run. Only impact events propagate sound.
export function looseObjects(w) {
  const pieces = [],
    spin = new Vector3()
  for (const f of w.frames) {
    const { x, y, z, a, width, height, mesh, block } = f
    const bottom = block.l * 3.6 + 0.038
    const extent =
      height * 0.5 * Math.cos(mesh.rotation.z) + width * 0.5 * Math.abs(Math.sin(mesh.rotation.z))
    pieces.push({
      x,
      y,
      z,
      a,
      mesh,
      block,
      type: 'frame',
      rest: bottom + extent,
      tilt: mesh.rotation.z,
    })
  }
  for (const [x, y, z, a, type, finish = 0] of [
    [7.31, 0.844, -6.14, -pi / 2, 'glass', 0.022],
    [-8.69, 0.844, -6.61, -pi / 2, 'ceramic'],
    [8.78, 4.154, -5.57, 0, 'glass'],
    [-7.07, 0.844, 5.73, pi / 2, 'glass', 0.0205],
    [0.55, 8.044, -7.472, 0, 'ceramic', 0.0205],
    [7.73, 0.844, 6.94, 0, 'glass', 0.0205],
    [6.22, 4.479, 1.42, -pi / 2, 'ceramic', 0.022],
  ]) {
    const mesh = group(w.scene, x, y, z)
    const m = type === 'glass' ? glass : cream
    tube(mesh, 0, 0.093, 0, 0.068, 0.186, m, 0.052, 16)
    tube(mesh, 0, 0.186, 0, 0.068, 0.008, iron, 0.068, 16)
    tube(mesh, 0, 0.187, 0, 0.061, 0.008, 0x211c17, 0.061, 16)
    freeze(mesh)
    const floor = Math.round((y - 0.85) / 3.6),
      rest = floor * 3.6 + finish + 0.007
    const shards = group(w.scene)
    for (let i = 0; i < 11; i++) {
      const r = 0.041 + 0.014 * i
      box(
        shards,
        Math.sin(i * 2.4) * r,
        0,
        Math.cos(i * 2.4) * r,
        0.014 + 0.005 * (i % 4),
        0.012,
        0.045,
        m,
      ).rotation.y = i * 2.4
    }
    freeze(shards)
    pieces.push({ x, y, z, a, mesh, type, rest, shards, tilt: 0, block: { l: floor } })
  }
  // Keep the support point even after the table has left the shards behind.
  for (const t of pieces) t.origin = [t.x, t.z]
  const capture = () =>
    pieces.map((t) =>
      t.falling
        ? [t.x, t.z, t.travel, t.v, ...t.mesh.position.toArray(), ...t.mesh.quaternion.toArray()]
        : [t.x, t.z],
    )
  let marked = null
  const mark = (piece) => {
    marked = piece
  }
  const reset = (s) => {
    marked = pieces[s.room?.hauntedCup] ?? null
    s.fallen ??= []
    for (const [i, t] of pieces.entries()) {
      const data = s.room?.pieces[i] ?? t.origin
      t.x = data[0]
      t.z = data[1]
      t.travel = 0
      t.v = 0
      t.falling = t.asleep = false
      t.mesh.position.set(t.x, t.y, t.z)
      if (t.shards) t.mesh.rotation.set(0, 0, 0)
      else t.mesh.rotation.z = t.tilt
      t.mesh.visible = true
      if (t.shards) t.shards.visible = false
      if (s.fallen.includes(i)) settle(t)
      else if (data.length === 11) {
        t.travel = data[2]
        t.v = data[3]
        t.mesh.position.fromArray(data, 4)
        t.mesh.quaternion.fromArray(data, 7)
        t.falling = true
      }
    }
  }
  function settle(t) {
    t.asleep = true
    t.falling = false
    t.mesh.position.y = t.rest
    if (t.shards) {
      t.mesh.visible = false
      t.shards.position.set(t.x + 0.39 * Math.sin(t.a), t.rest, t.z + 0.39 * Math.cos(t.a))
      t.shards.visible = true
    }
  }
  function tick(s, dt, p, speed, ai, noisy) {
    for (const [i, t] of pieces.entries()) {
      if (t.asleep) continue
      if (!t.falling) {
        if (speed < (t.shards ? 2.45 : 4.15) || floorOf(p) !== t.block.l) continue
        const b = t.block
        const hit = t.shards
          ? Math.hypot(p.x - t.x, p.z - t.z) < 0.56
          : p.x > b.minX - 0.321 &&
            p.x < b.maxX + 0.321 &&
            p.z > b.minZ - 0.321 &&
            p.z < b.maxZ + 0.321
        if (!hit) continue
        t.falling = true
      }
      const q = t.mesh.position
      t.travel = Math.min(0.39, t.travel + dt * 0.93)
      // A cup slides to the lip before it can drop. A painting is already unsupported.
      const falling = !t.shards || t.travel > 0.16
      if (falling) {
        t.v += 9.81 * dt
        q.y -= t.v * dt
      }
      if (t.shards) {
        q.x = t.x + t.travel * Math.sin(t.a)
        q.z = t.z + t.travel * Math.cos(t.a)
        if (falling) t.mesh.rotateOnAxis(spin.set(Math.cos(t.a), 0, -Math.sin(t.a)), dt * 6.7)
      } else t.mesh.rotation.z = t.tilt + 0.021 * Math.sin(t.v * 2)
      if (q.y <= t.rest) {
        settle(t)
        s.fallen.push(i)
        const point = { x: q.x, y: t.block.l * 3.6, z: q.z }
        sound(t.shards ? t.type : 'slam', point)
        ai.hear(point, t.shards ? 22 : 17)
        noisy(t === marked ? 'liveCup' : 'liveNoise')
      }
    }
  }
  return {
    pieces, reset, tick, capture, mark,
    get marked() { return marked },
    get hauntedCup() { return marked ? pieces.indexOf(marked) : undefined },
  }
}
