import { Vector3, MathUtils, Quaternion, CatmullRomCurve3 } from 'three'
import { gait } from './surfaces.js'
import { footstep, sound } from './audio.js'

const { smoothstep: s, lerp } = MathUtils
const pi = Math.PI
const face = new Vector3()
export function eyeContact(m, eye, t, dt) {
  const f = m.root.position
  const yaw = Math.atan2(eye.x - f.x, eye.z - f.z)
  const error = yaw - m.root.rotation.y
  const turn = Math.atan2(Math.sin(error), Math.cos(error))
  m.root.rotation.y += turn * (1 - Math.exp(-10 * dt))
  m.head.rotation.y =
    MathUtils.clamp(turn * 0.44, -0.36, 0.36) - m.body.rotation.y + 0.018 * Math.sin(t * 2)
  m.head.rotation.x =
    -m.body.rotation.x +
    0.045 * Math.sin(t * 4.9) +
    Math.atan2(f.y + 1.63 - eye.y, Math.hypot(eye.x - f.x, eye.z - f.z))
  for (const pupil of m.eyes) pupil.rotation.y = 0.024 * Math.sin(t * 3.6)
}

// The camera, phone and flashlight share shoulder and elbow pivots. In
// local space the actor looks down +Z and a relaxed arm points down -Y.
export function hold(m, kind, t, pitch = 0) {
  const record = kind === 'record',
    phone = kind === 'live'
  m.camera.visible = record
  if (m.phone) m.phone.visible = phone
  if (m.lamp) m.lamp.visible = kind === 'light'
  if (!kind) return
  for (const [a, q, h, i] of m.arms) {
    if (!record && i !== (phone ? 1 : -1)) continue
    a.rotation.set(-0.89 - pitch * 0.47, 0, -i * (record ? 0.09 : 0.022))
    q.rotation.set(-1.38 - pitch * 0.24, 0, -i * (record ? 0.178 : 0.097))
    h.rotation.set(0.93, 0, 0.11 * i)
    h.userData.grip(true)
  }
  const prop = record ? m.camera : phone ? m.phone : m.lamp
  const lift = 0.45 + Math.sin(t * 3.7) * 0.005
  prop.position.set(record ? 0 : phone ? 0.164 : -0.164, lift + 0.29 * pitch, 0.484 - 0.056 * pitch)
  prop.rotation.set(-pitch, 0, 0.013 * Math.sin(t * 2.1))
}
export function reflection(w, t, dt) {
  const m = w.self,
    p = w.player
  m.root.position.set(p.x, p.y, p.z)
  m.root.rotation.y = pi - p.yaw
  gait(m, w.speed * dt, w.speed)
  m.animate(t, dt, w.speed)
  const squat = w.duck ? 1 : 0
  m.body.position.y -= squat * 0.42
  m.body.rotation.x += squat * 0.32
  m.head.rotation.set(-p.pitch - m.body.rotation.x, 0, 0)
  for (const [a, b, h] of m.legs) {
    a.position.y = 0.925 - squat * 0.42
    a.rotation.x -= squat * 1.08
    b.rotation.x += squat * 2.16
    h.rotation.x -= squat * 1.08
  }
  hold(m, w.holding, t, p.pitch - 0.32 * squat)
}
// Positions on the dry side of each gatepost, then round the front
// bumper. Hermite interpolation avoids a hard pivot at the corners.
const path = [
  [0, 18.84],
  [0, 20.2],
  [-0.04, 21.79],
  [-0.37, 22.54],
  [-1.72, 22.68],
  [-3.06, 22.85],
  [-3.49, 23.66],
  [-3.4, 25.41],
  [-3.34, 25.96],
].map(([x, z]) => new Vector3(x, 0, z))

const course = new CatmullRomCurve3(path)
const length = course.getLength(),
  dir = new Vector3(),
  point = new Vector3()
// Solve the two equal arm segments in torso space. The pole puts the
// elbow below and outside the wrist. Blend out as the door swings free.
const axis = new Vector3(),
  elbow = new Vector3(),
  lower = new Vector3(),
  down = new Vector3(0, -1, 0),
  upperQ = new Quaternion(),
  lowerQ = new Quaternion(),
  wristQ = new Quaternion(),
  relaxed = new Quaternion()
function followHandle(m, door, inside, weight) {
  const [a, b, h] = m.arms[1]
  axis.set(inside ? 0.105 : -0.067, inside ? 0.83 : 0.842, inside ? 0.738 : 0.907)
  a.parent.worldToLocal(door.hinge.localToWorld(axis)).sub(a.position)
  const length = -b.position.y
  const mid = MathUtils.clamp((axis.length() - 0.081) * 0.5, 0.01, length - 0.0001)
  axis.normalize()
  elbow.set(0.55, -0.68, -0.41)
  elbow
    .addScaledVector(axis, -elbow.dot(axis))
    .setLength(Math.sqrt(length * length - mid * mid))
    .addScaledVector(axis, mid)
  lower
    .copy(axis)
    .multiplyScalar(2 * mid)
    .sub(elbow)
  upperQ.setFromUnitVectors(down, elbow.normalize())
  lowerQ.setFromUnitVectors(down, lower.normalize())
  wristQ.setFromUnitVectors(down, axis).premultiply(relaxed.copy(lowerQ).invert())
  lowerQ.premultiply(relaxed.copy(upperQ).invert())
  a.quaternion.slerp(upperQ, weight)
  b.quaternion.slerp(lowerQ, weight)
  h.quaternion.slerp(wristQ, weight)
  h.userData.grip(weight > 0.42)
}
export function farewell(w, dt, t, elapsed) {
  const m = w.friend,
    f = m.root.position,
    c = w.camera
  const at = (a, b) => s(elapsed, a, b)
  if (!elapsed) {
    c.position.set(0.34 + 0.09 * Math.sin(t * 0.8), 1.589 + 0.008 * Math.sin(t * 3), 17.48)
    m.animate(t, dt, 0, false, 0.99, 'afraid')
    eyeContact(m, c.position, t, dt)
    m.arms[1][0].rotation.x -= 0.36 + 0.12 * Math.sin(t * 5)
    m.arms[1][1].rotation.x -= 0.51 + 0.14 * Math.sin(t * 3)
  } else {
    const u = at(0.12, 4.93)
    course.getPointAt(u, point)
    course.getTangentAt(u, dir)
    const travel = f.distanceTo(point)
    if (u < 1 && gait(m, travel, travel / dt)) footstep(point, 'friend', travel / dt)
    f.copy(point)
    const angle = Math.atan2(dir.x, dir.z)
    const open = at(4.85, 5.63) - at(7.12, 7.87)
    const turn = at(4.32, 5.23),
      sit = at(5.85, 6.76),
      pull = at(6.27, 7.24)
    const bend = at(5.46, 6.27) - at(6.62, 7.21)
    const reach = at(4.4, 4.91) - at(5.55, 5.91) + at(6.88, 7.21) - at(7.65, 8.13)
    f.x += 0.991 * at(5.91, 7.02) - 0.24 * Math.sin(pi * at(4.92, 5.86))
    f.z += 0.37 * Math.sin(pi * at(4.71, 6.64)) - 0.197 * at(5.96, 7.15)
    const catchDoor = at(4.24, 4.77) - at(5.08, 5.53)
    const drawDoor = at(6.72, 7.1) - at(7.77, 8.23)
    // Shift weight onto the seat edge until the door is halfway in.
    f.x += 0.085 * catchDoor - 0.294 * (at(6.55, 7.07) - at(7.14, 7.54))
    f.z -= 0.112 * catchDoor + 0.119 * (at(6.59, 7.11) - at(7.22, 7.59))
    f.y = -0.303 * sit
    const facing = lerp(lerp(lerp(pi, angle, at(0, 0.69)), 1.78, turn), 4.55, at(5.02, 5.93))
    m.root.rotation.y = lerp(facing, pi, pull)
    m.animate(t, dt, u < 1 ? travel / dt : 0, false, 0.94, 'afraid')
    m.body.rotation.x += 0.67 * bend - 0.12 * sit + 0.275 * catchDoor + 0.34 * drawDoor
    m.body.rotation.z -= 0.39 * drawDoor
    m.head.rotation.y *= 0.21
    m.head.rotation.x -= 0.23 * bend
    m.camera.visible = sit < 0.94
    for (const [a, b, h, i] of m.arms) {
      const handle = i === 1 ? reach : 0
      a.rotation.x = lerp(a.rotation.x, -0.98, sit) - handle * 0.76
      a.rotation.z += i * (handle * 0.53 + 0.13 * bend)
      b.rotation.x = lerp(b.rotation.x, -0.97, sit) + 0.64 * handle
      h.userData.grip(sit > 0.3 || handle > 0.45)
    }
    for (const [a, b, h, i] of m.legs) {
      const fold = at(5.77 + i * 0.21, 6.82 + i * 0.24)
      a.rotation.x = lerp(a.rotation.x, -1.85, fold)
      a.rotation.z = i * 0.42 * bend
      b.rotation.x = lerp(b.rotation.x, 1.04, fold) + 0.38 * bend
      h.rotation.x = lerp(h.rotation.x, 0.28, fold)
    }
    w.vehicle.openDoors(open, -1)
    if (catchDoor || drawDoor) followHandle(m, w.vehicle.doors[0], !!drawDoor, catchDoor + drawDoor)
    if (elapsed - dt < 4.86 && elapsed >= 4.86) sound('latch', f)
    if (elapsed - dt < 7.81 && elapsed >= 7.81) sound('slam', f)
    if (elapsed < 2.59)
      c.position.set(0.45 - 0.24 * elapsed, 1.59 + 0.018 * Math.sin(5 * t), 17.66 + elapsed * 1.06)
    else c.position.set(-5.37 + 0.77 * at(4, 8), 1.43 + 0.16 * at(5, 8), 27.48 - 0.45 * at(4, 8))
  }
  c.lookAt(f.x, f.y + 1.49 - 0.43 * at(0.04, 1.1) + 0.23 * at(4.1, 6.9), f.z)
}
export function strike(w, amount, t, dt, gentle) {
  const { camera: c, foe: m } = w
  m.root.visible = true
  m.root.rotation.y = c.rotation.y
  m.animate(t, dt, 0, false, 1, 'attacking')
  m.head.rotation.z = -0.34 + 0.42 * amount
  m.head.rotation.y = 0.11 * (1 - amount)
  m.head.rotation.x = -m.body.rotation.x - c.rotation.x
  // Aim the orbit, not the root, at the optical axis, even on a steep shot.
  m.root.position.set(0, 0, 0)
  m.head.localToWorld(face.set(0, 0.042, 0.094))
  c.getWorldDirection(dir)
  m.root.position
    .copy(c.position)
    .addScaledVector(dir, lerp(1.38, gentle ? 0.91 : 0.377, amount))
    .sub(face)
  if (!gentle) {
    c.rotation.z += 0.063 * amount * Math.sin(59 * t)
    c.rotation.x += 0.029 * Math.sin(79 * t)
  }
}
