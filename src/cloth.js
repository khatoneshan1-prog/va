// Fixed rail, independently lagging hem and crosswise ripples. The same
// vertices feed both the flashlight depth pass and the surface pass.
export function curtains(drapes, p, time, dt) {
  for (const d of drapes) {
    const dist = Math.hypot(d.x - p.x, d.z - p.z)
    const pressure = dist < 0.95 && Math.abs(d.y - p.y) < 0.38 ? (0.95 - dist) * 0.72 : 0
    if (!d.wind && !pressure && !d.amount && !d.speed) continue
    const h = Math.min(0.04, dt)
    d.speed += (pressure - d.amount) * h * 44
    d.speed *= Math.exp(-h * 7.5)
    d.amount += d.speed * h
    if (!pressure && Math.abs(d.amount) + Math.abs(d.speed) < 0.001) d.amount = d.speed = 0
    const g = d.mesh.geometry,
      a = g.attributes.position
    for (let j = 1; j <= 18; j++) {
      const v = j / 18
      const gust = d.wind
        ? 0.061 +
          0.04 * Math.sin(time * 1.6 + d.x - v * 2.7) +
          0.017 * Math.sin(time * 3.1 - v * 4.9)
        : 0
      const lift = v * (gust + Math.max(-0.043, d.amount - d.speed * 0.055 * v))
      for (let i = 0; i <= 20; i++) {
        const k = j * 21 + i,
          f = lift * (1 + 0.18 * Math.cos(0.74 * i - 5 * v + time * 2.1))
        a.setXYZ(
          k,
          d.rest[3 * k] + f * 0.19,
          d.rest[3 * k + 1] + 0.22 * f * f,
          d.rest[3 * k + 2] + f,
        )
      }
    }
    a.needsUpdate = true
    g.computeVertexNormals()
    g.computeBoundingSphere()
  }
}

import { Box3, Vector3 } from 'three'
import { freeze } from './mesh.js'

// Merge stitching and hems into the simulation so that their edges stay
// registered as they move. Compute flexion once per vertex at construction.
export function seam(w, root, kind) {
  w.scene.attach(root)
  freeze(root, 0, true)
  const mesh = root.children.find((o) => o.isMesh)
  const g = mesh.geometry,
    a = g.attributes.position
  const range = new Box3().setFromObject(root)
  const centre = range.getCenter(new Vector3())
  const flex = new Float32Array(a.count)
  g.computeBoundingBox()
  const { min, max } = g.boundingBox
  const blanket = kind === 'blanket'
  for (let i = 0; i < a.count; i++) {
    const h = (max.y - a.getY(i)) / (max.y - min.y)
    flex[i] = blanket ? 0.035 + 0.965 * Math.pow(h, 1.32) : h ** 1.4
  }
  g.boundingSphere.radius += 0.52
  ;(w.fabrics ??= []).push({
    kind,
    root,
    mesh,
    centre,
    range,
    flex,
    rest: a.array.slice(),
    value: 0,
    v: 0,
  })
}
export function sway(w, p, time, dt, storm) {
  for (const panel of w.fabrics) {
    const { kind, range, centre, flex, rest, mesh } = panel
    if (Math.abs(p.y + 0.99 - centre.y) > 2.04) continue
    const d = Math.hypot(
      Math.max(0, range.min.x - p.x, p.x - range.max.x),
      Math.max(0, range.min.z - p.z, p.z - range.max.z),
    )
    const gust = storm && d < 6 ? 0.14 * Math.sin(time * 6 + centre.z) : 0
    const strength = kind === 'blanket' ? 0.081 : kind === 'shower' ? 0.32 : 0.14
    const target = gust + strength * Math.max(0, 1 - d / (kind === 'coat' ? 1.32 : 0.89))
    if (!target && !panel.value) continue
    const h = Math.min(0.05, dt)
    panel.v += (target - panel.value) * h * (kind === 'towel' ? 39 : 61)
    panel.v *= Math.exp(-h * 5.8)
    panel.value += h * panel.v
    if (!target && Math.abs(panel.value) + Math.abs(panel.v) < 0.001) panel.value = panel.v = 0
    const g = mesh.geometry,
      a = g.attributes.position
    for (let i = 0; i < a.count; i++) {
      const k = 3 * i,
        x = rest[k],
        y = rest[k + 1],
        z = rest[k + 2]
      const f =
        flex[i] *
        (panel.value - 0.039 * panel.v * flex[i]) *
        (1 + 0.24 * Math.sin(6 * x + 7 * y + time * 3))
      if (kind === 'blanket')
        a.setXYZ(i, x + Math.sign(x) * Math.abs(f) * 0.43, y + Math.abs(f) * 0.65, z + f * 0.19)
      else if (kind === 'shower') {
        // The lower edge hangs outside the enamel rim. Gather the fabric
        // sideways at contact and limit inward pressure near the lip.
        const rim = Math.max(0, Math.min(1, (1.19 - y) / 0.46))
        const drift = -f * (1 - rim) + rim * Math.abs(f) * 0.32
        a.setXYZ(i, x + f * 0.64, y + f * f * 0.45, z + drift)
      } else {
        const drift = kind === 'towel' ? Math.max(-0.04, f) : f
        a.setXYZ(i, x + f * 0.28, y + f * f * 0.45, z + drift)
      }
    }
    a.needsUpdate = true
    g.computeVertexNormals()
  }
}
