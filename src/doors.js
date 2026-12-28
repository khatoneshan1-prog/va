// The same centreline and thickness drive hinge rotation, sight, and swept movement.
const halfThickness = 0.078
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
  d.sign = sign || d.defaultSign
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
    if (d.id === 'attic') d.sign = 1
  }
  d.open = open
  let material = d.id === 'gate' || d.id === 'vault' ? 'iron' : 'hinge'
  let duration = style === 'slow' ? 3.55 : style === 'slam' ? 0.36 : material === 'iron' ? 1.36 : 0.94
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
