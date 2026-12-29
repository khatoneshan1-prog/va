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
