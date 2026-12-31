import { DataTexture, LinearFilter } from 'three'

// Four 24 m floor plans in a single texture. Store independent visibility
// terms for wall corners, low furniture, and full-height cabinetry. Fade
// each with height in the shader. Moving doors are handled by the depth pass.
export function bakeOcclusion(layout, N = 256) {
  const W = 2 * N,
    data = new Uint8Array(W * W * 4).fill(255)
  const unit = 24 / N
  const texel = (v) => Math.min(N - 1, Math.max(0, Math.floor((v + 12) / unit)))
  function stamp({ minX, maxX, minZ, maxZ, l, kind, door }) {
    if (door || l < -1 || l > 2 || minZ >= 11) return
    const channel = kind === 'low' ? 1 : kind === 'tall' ? 2 : 0
    const x0 = ((l + 1) % 2) * N,
      y0 = Math.floor((l + 1) / 2) * N
    const radius = [1.17, 0.54, 0.79][channel]
    for (let j = texel(minZ - radius); j <= texel(maxZ + radius); j++) {
      const z = (j + 0.5) * unit - 12,
        dz = Math.max(minZ - z, 0, z - maxZ)
      for (let i = texel(minX - radius); i <= texel(maxX + radius); i++) {
        const x = (i + 0.5) * unit - 12,
          dx = Math.max(minX - x, 0, x - maxX)
        const t = Math.max(0, 1 - Math.sqrt(dx * dx + dz * dz) / radius)
        const k = ((y0 + j) * W + x0 + i) * 4 + channel
        data[k] = Math.round(data[k] * (1 - t * t * (channel === 0 ? 0.68 : 0.82)))
      }
    }
  }
  const moving = []
  for (const b of layout.walls) {
    if (b.dynamic) moving.push(b)
    else stamp(b)
  }
  const tex = new DataTexture(data, W, W)
  tex.minFilter = tex.magFilter = LinearFilter
  // Reapply only furniture after a collision, at most ten times a second.
  // An idle room does no texture uploads. Keep the filtered static floor
  // terms intact so one overlapping shadow cannot erase another.
  const base = moving.length ? data.slice() : null
  let last = -Infinity,
    revision = -1
  tex.userData.refresh = (time) => {
    if (!base || revision === layout.revision || (time >= last && time - last < 0.1)) return
    revision = layout.revision
    last = time
    data.set(base)
    for (const b of moving) stamp(b)
    tex.needsUpdate = true
  }
  tex.userData.refresh(-Infinity)
  tex.needsUpdate = true
  return tex
}
