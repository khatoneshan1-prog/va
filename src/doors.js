// The same centreline and thickness drive hinge rotation, sight, and swept movement.
const halfThickness = 0.064
const swing = Math.PI * 0.506
export const sideOf = (d, x, z) => (x - d.x) * Math.sin(d.a) + (z - d.z) * Math.cos(d.a)
export const along = (d, x, z) => (x - d.x) * Math.cos(d.a) - (z - d.z) * Math.sin(d.a)
export function doorHit(d, x, z, r, angle = d.angle) {
  let u = along(d, x, z) + d.w * 0.5,
    v = sideOf(d, x, z)
  if (d.id === 'gate') u = Math.min(u, d.w - u)
  let c = Math.cos(angle),
    s = Math.sin(angle)
  let width = d.id === 'gate' ? d.w * 0.5 : d.w
  let f = u * c - v * s,
    across = u * s + v * c
  let excess = Math.max(-f, 0, f - width)
  return excess * excess + across * across < (r + halfThickness) ** 2
}
export function reachDoor(d, p) {
  let u = Math.abs(along(d, p.x, p.z)),
    v = Math.abs(sideOf(d, p.x, p.z))
  return (
    Math.abs(p.y - d.block.l * 3.6) < 0.7 &&
    (Math.hypot(Math.max(0, u - d.w * 0.5), v) < 1.9 || doorHit(d, p.x, p.z, 1.53))
  )
}
export function poseDoor(d, a) {
  d.angle = a
  d.leaf.rotation.y = a
  if (d.twin) d.twin.rotation.y = -a
}
export function restoreDoor(d, opened, sign = 0) {
  d.sign = d.fixedSign || sign || d.defaultSign
  d.open = opened
  d.motion = null
  poseDoor(d, opened ? d.sign * swing : 0)
}
export function setDoor(d, open, actor, style = 'hand', emit = () => {}) {
  if (open && d.locked) {
    emit('locked', d)
    return false
  }
  if (open === d.open) return false
  if (open && Math.abs(d.angle) < 0.05) {
    let side = actor && sideOf(d, actor.x, actor.z)
    d.sign = side ? Math.sign(side) : d.defaultSign
    // Stairs and cellar doors have space on only one side of the jamb.
    if (d.fixedSign) d.sign = d.fixedSign
  }
  d.open = open
  let material = d.id === 'gate' || d.id === 'vault' ? 'iron' : 'hinge'
  let duration =
    style === 'slow' ? 3.55 : style === 'slam' ? 0.36 : material === 'iron' ? 1.36 : 0.94
  let end = open ? d.sign * swing : 0
  d.motion = {
    from: d.angle,
    to: end,
    t: 0,
    duration: Math.max(0.26, (duration * Math.abs(end - d.angle)) / swing),
    style,
    emit,
  }
  emit(style === 'slow' ? 'creep' : material, d)
  return true
}
export function tickDoor(d, dt, bodies) {
  let motion = d.motion
  if (!motion) return
  motion.blocked = false
  let { from, to, style, duration, emit } = motion
  let t = Math.min(1, motion.t + dt / duration)
  let f = style === 'slam' ? t * t : t * t * (3 - 2 * t)
  let goal = from + (to - from) * f
  let count = Math.max(1, Math.ceil((Math.abs(goal - d.angle) * d.w) / 0.045))
  let delta = (goal - d.angle) / count
  for (let j = 0; j < count; j++) {
    let next = d.angle + delta
    for (let q of bodies) {
      if (!q || Math.abs(q.y - d.block.l * 3.6) > 0.82) continue
      if (doorHit(d, q.x, q.z, 0.235, next)) {
        // Reopen a blocked closer. Pause an opening leaf until the path clears.
        if (!d.open) setDoor(d, true, null, 'hand', emit)
        else motion.blocked = true
        return
      }
    }
    poseDoor(d, next)
  }
  motion.t = t
  if (t === 1) {
    d.motion = null
    poseDoor(d, to)
    if (!d.open) emit(style === 'slam' ? 'slam' : 'latch', d)
  }
}
export function doorAim(d, amount = 0.84, twin = false) {
  let length = d.id === 'gate' ? d.w / 2 : d.w
  let x = -d.w * 0.5 + length * amount * Math.cos(d.angle),
    z = -length * amount * Math.sin(d.angle)
  if (twin) x = -x
  return {
    x: d.x + x * Math.cos(d.a) + z * Math.sin(d.a),
    z: d.z - x * Math.sin(d.a) + z * Math.cos(d.a),
    y: d.y - 0.145,
  }
}

// Reticle hit in the local coordinates of the *moving* panel. Both halves of
// the gate use their own hinge. A ray through the open frame hits neither.
export function panelDistance(d, origin, ray) {
  let nearest = Infinity
  for (const leaf of d.twin ? [d.leaf, d.twin] : [d.leaf]) {
    const right = leaf === d.twin
    const width = right ? d.w / 2 : d.twin ? d.w / 2 : d.w
    const angle = d.a + (right ? -d.angle : d.angle)
    const s = Math.sin(angle),
      c = Math.cos(angle)
    const hinge = ((right ? 1 : -1) * d.w) / 2
    const x = origin.x - d.x - hinge * Math.cos(d.a)
    const z = origin.z - d.z + hinge * Math.sin(d.a)
    const u = x * c - z * s - ((right ? -1 : 1) * width) / 2
    const v = x * s + z * c
    let lo = 0,
      hi = d.range
    for (const [a, b, r] of [
      [u, ray.x * c - ray.z * s, width / 2 + 0.015],
      [v, ray.x * s + ray.z * c, halfThickness],
      [origin.y - (d.block.l * 3.6 + (d.h || 2.57) / 2), ray.y, (d.h || 2.57) / 2],
    ]) {
      if (Math.abs(b) < 1e-7) {
        if (Math.abs(a) > r) hi = -1
        continue
      }
      const t = (-r - a) / b,
        k = (r - a) / b
      lo = Math.max(lo, Math.min(t, k))
      hi = Math.min(hi, Math.max(t, k))
    }
    if (hi >= lo) nearest = Math.min(nearest, lo)
  }
  return nearest
}
