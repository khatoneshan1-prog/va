import { Vector3, Quaternion, MathUtils } from 'three'
import { freeze, group, box, glass, cream } from './mesh.js'
import { sound } from './audio.js'
import { H } from './navigation.js'

const { clamp } = MathUtils
export function movable(w, root, kind, mass, collider = root.userData.collider) {
  w.scene.attach(root)
  const origin = root.position.clone(),
    level = collider.l
  const u = (collider.maxX - collider.minX) / 2,
    v = (collider.maxZ - collider.minZ) / 2
  const links = w.items
    .filter((a) => a.block === collider && a.hide)
    .map((a) => [a, a.x - origin.x, a.z - origin.z, a.yaw])
  const b = {
    root,
    kind,
    mass,
    origin,
    level,
    collider,
    links,
    u,
    v,
    home: root.quaternion.clone(),
    load: [],
  }
  collider.dynamic = true
  ;(w.bodies ??= []).push(b)
  return b
}
export function china(w, b, root, kind, radius) {
  b.root.attach(root)
  freeze(root)
  const shards = group(w.scene)
  for (let j = 0; j < 12; j++) {
    const angle = j * 2.4,
      d = 0.05 + 0.016 * j
    box(
      shards,
      d * Math.cos(angle),
      0.008,
      d * Math.sin(angle),
      0.017 + 0.005 * (j % 4),
      0.012,
      0.041,
      kind === 'glass' ? glass : cream,
    ).rotation.y = angle
  }
  freeze(shards)
  shards.visible = false
  const part = {
    b,
    root,
    kind,
    radius,
    rest: root.position.clone(),
    home: root.quaternion.clone(),
    shards,
  }
  b.load.push(part)
  ;(w.dishes ??= []).push(part)
  return part
}
const axis = new Vector3(),
  turn = new Quaternion(),
  tilt = new Quaternion()
export function dynamics(w) {
  const nav = w.layout
  for (const b of w.bodies) {
    freeze(b.root)
    b.support = w.loose.pieces
      .filter(
        (t) =>
          t.shards &&
          t.block.l === b.level &&
          Math.abs(t.x - b.origin.x) < b.u &&
          Math.abs(t.z - b.origin.z) < b.v,
      )
      .map((t) => [t, t.x - b.origin.x, t.z - b.origin.z])
  }
  function sync(b) {
    const { root, angle, roll, u, v, collider: c } = b,
      x = root.position.x,
      z = root.position.z
    const si = Math.sin(angle),
      co = Math.cos(angle)
    turn.setFromAxisAngle(axis.set(0, 1, 0), angle)
    tilt.setFromAxisAngle(axis.set(b.tz, 0, -b.tx), roll)
    root.quaternion.copy(b.home).premultiply(turn).premultiply(tilt)
    for (const [a, dx, dz, yaw] of b.links) {
      a.x = x + co * dx + si * dz
      a.z = z + co * dz - si * dx
      a.yaw = yaw - angle
    }
    for (const [t, dx, dz] of b.support) {
      if (t.falling || t.asleep) continue
      t.x = t.mesh.position.x = x + co * dx + si * dz
      t.z = t.mesh.position.z = z + co * dz - si * dx
    }
    const radius = Math.min(u, v),
      extent = b.kind === 'chair' ? 1.02 : 0.59
    const high = Math.sin(roll) * extent
    const rx = Math.abs(co) * u + Math.abs(si) * v,
      rz = Math.abs(si) * u + Math.abs(co) * v
    root.position.y = b.origin.y + radius * Math.sin(roll)
    nav.relocate(
      c,
      x - rx + Math.min(0, high * b.tx),
      x + rx + Math.max(0, high * b.tx),
      z - rz + Math.min(0, high * b.tz),
      z + rz + Math.max(0, high * b.tz),
    )
  }
  // Save only dynamic values. Collider bounds, floor heights and links are
  // always reconstructed from the authored villa on load.
  function capture() {
    return {
      bodies: w.bodies.map((b) => [
        b.root.position.x,
        b.root.position.z,
        b.angle,
        b.roll,
        b.tx,
        b.tz,
        b.fall,
        b.vx,
        b.vz,
        b.spin,
        +b.sleep,
        b.cool,
        +b.contact,
      ]),
      dishes: w.dishes.map((a) =>
        a.broken
          ? [a.shards.position.x, a.shards.position.z]
          : a.flying
            ? [
                ...a.root.position.toArray(),
                a.vx,
                a.vy,
                a.vz,
                +a.onTop,
                ...a.root.quaternion.toArray(),
              ]
            : null,
      ),
    }
  }
  function reset(saved) {
    for (const [i, b] of w.bodies.entries()) {
      b.root.position.copy(b.origin)
      Object.assign(b, {
        vx: 0,
        vz: 0,
        spin: 0,
        roll: 0,
        angle: 0,
        tx: 0,
        tz: 0,
        fall: 0,
        sleep: true,
        cool: 0,
        contact: false,
      })
      if (saved) {
        const [x, z, angle, roll, tx, tz, fall, vx, vz, spin, sleep, cool, contact] =
          saved.bodies[i]
        b.root.position.set(x, b.origin.y, z)
        Object.assign(b, {
          angle,
          roll,
          tx,
          tz,
          fall,
          vx,
          vz,
          spin,
          sleep: !!sleep,
          cool,
          contact: !!contact,
        })
      }
      sync(b)
    }
    for (const [i, a] of w.dishes.entries()) {
      a.b.root.add(a.root)
      a.root.position.copy(a.rest)
      a.root.quaternion.copy(a.home)
      a.shards.visible = a.flying = a.broken = false
      a.root.visible = true
      const data = saved?.dishes[i]
      if (!data) continue
      if (data.length === 2) {
        a.shards.position.set(data[0], a.b.origin.y + 0.021, data[1])
        a.shards.visible = a.broken = true
        a.root.visible = false
      } else {
        w.scene.add(a.root)
        a.root.position.fromArray(data)
        a.root.quaternion.fromArray(data, 7)
        a.vx = data[3]
        a.vy = data[4]
        a.vz = data[5]
        a.flying = true
        a.onTop = !!data[6]
      }
    }
  }
  // Reserve the full sweep, including the handle and a walking margin on
  // both approaches. Bodies cannot be used to barricade the only exit.
  function clear(b, x, z, dx, dz, p) {
    const l = b.level
    if (
      Math.abs(p.y - l * H) < 0.52 &&
      Math.abs(p.x - x) < dx + 0.221 &&
      Math.abs(p.z - z) < dz + 0.221
    )
      return false
    for (const d of nav.doors)
      if (
        d.block.l === l &&
        Math.abs(x - d.x) < dx + d.w + 0.36 &&
        Math.abs(z - d.z) < dz + d.w + 0.36
      )
        return false
    for (const c of nav.walls) {
      if (c === b.collider || c.l !== l || c.door) continue
      if (c.minX < x + dx && c.maxX > x - dx && c.minZ < z + dz && c.maxZ > z - dz) return false
    }
    return true
  }
  function release(b, nx, nz, force) {
    for (const part of b.load) {
      if (part.broken || part.flying) continue
      const { x, z } = part.rest,
        soft = part.kind === 'plate' ? 0.65 : 0.37
      const edge = Math.min(b.u - Math.abs(x), b.v - Math.abs(z))
      if (force < 2.6 + soft + edge * 2.1) continue
      w.scene.attach(part.root)
      const dir = Math.atan2(x + nx * 0.19, z + nz * 0.19)
      part.vx = Math.sin(dir) * force * 0.39
      part.vz = Math.cos(dir) * force * 0.39
      part.vy = 0.06
      part.flying = true
      part.onTop = true
    }
    if (force > 3.7) for (const [t] of b.support) if (!t.asleep) t.falling = true
  }
  function impact(b, nx, nz, force, p, ai) {
    const { mass, root, kind } = b
    const J = (force * mass * 17) / (mass + 17)
    const f = root.position
    const twist = (p.z - f.z) * nx - (p.x - f.x) * nz
    b.vx += ((J * nx) / mass) * 0.56
    b.vz += ((J * nz) / mass) * 0.56
    b.spin += clamp((twist * J) / (mass * (b.u * b.u + b.v * b.v)), -1.7, 1.7)
    b.sleep = false
    b.cool = 0.72
    if (kind !== 'table' && force > 3.55 && !b.roll) {
      const reach = kind === 'chair' ? 1.04 : 0.62
      for (const offset of [0, 0.83, -0.83, 1.5, -1.5]) {
        const dir = Math.atan2(nx, nz) + offset,
          tx = Math.sin(dir),
          tz = Math.cos(dir)
        if (
          clear(
            b,
            f.x + (tx * reach) / 2,
            f.z + (tz * reach) / 2,
            b.u + (Math.abs(tx) * reach) / 2,
            b.v + (Math.abs(tz) * reach) / 2,
            p,
          )
        ) {
          b.tx = tx
          b.tz = tz
          b.fall = 1.9
          b.spin = b.vx = b.vz = 0
          break
        }
      }
    }
    release(b, nx, nz, force)
    sound('chair', f)
    ai.hear(f, kind === 'table' ? 14 : 9)
  }
  function tick(dt, p, vx, vz, ai, noise) {
    for (const b of w.bodies) {
      const { root, collider: c, kind } = b,
        f = root.position
      b.cool = Math.max(0, b.cool - dt)
      const dx = clamp(p.x, c.minX, c.maxX) - p.x,
        dz = clamp(p.z, c.minZ, c.maxZ) - p.z
      const dist = Math.hypot(dx, dz)
      const pressing = Math.abs(p.y - f.y) < 0.54 && dist < 0.306 && dist > 0.001
      if (pressing && !b.contact && !b.cool && !b.roll) {
        const force = (vx * dx + vz * dz) / dist
        if (force > (kind === 'table' ? 2.65 : 1.9)) impact(b, dx / dist, dz / dist, force, p, ai)
      }
      b.contact = pressing && vx * dx + vz * dz > dist * (kind === 'table' ? 2.65 : 1.9)
      if (b.sleep) continue
      if (b.fall) {
        b.fall += dt * 9.81 * (0.23 + Math.sin(b.roll))
        b.roll = Math.min(Math.PI / 2, b.roll + dt * b.fall)
        if (b.roll >= Math.PI / 2) {
          b.fall = 0
          b.sleep = true
          sound('slam', f)
          ai.hear(f, 18)
          noise()
        }
      } else {
        const a = clamp(b.angle + b.spin * dt, -0.22, 0.22)
        const co = Math.cos(a),
          si = Math.abs(Math.sin(a))
        const x = f.x + b.vx * dt,
          z = f.z + b.vz * dt
        if (clear(b, x, z, b.u * co + b.v * si, b.v * co + b.u * si, p)) {
          f.x = x
          f.z = z
          b.angle = a
        } else if (
          clear(
            b,
            x,
            z,
            b.u * Math.cos(b.angle) + b.v * Math.abs(Math.sin(b.angle)),
            b.v * Math.cos(b.angle) + b.u * Math.abs(Math.sin(b.angle)),
            p,
          )
        ) {
          f.x = x
          f.z = z
          b.spin = 0
        } else b.vx = b.vz = b.spin = 0
        const speed = Math.hypot(b.vx, b.vz)
        const friction = kind === 'table' ? 0.32 : 0.235
        const drag = Math.max(0, 1 - (9.81 * friction * dt) / Math.max(0.001, speed))
        b.vx *= drag
        b.vz *= drag
        b.spin *= Math.exp(-dt * 8)
        b.sleep = speed < 0.015 && Math.abs(b.spin) < 0.02
      }
      sync(b)
    }
    for (const a of w.dishes) {
      if (!a.flying) continue
      const pos = a.root.position,
        b = a.b,
        c = b.collider
      const n = Math.ceil(dt / 0.016),
        h = dt / n
      for (let i = 0; i < n && a.flying; i++) {
        const x = pos.x + a.vx * h,
          z = pos.z + a.vz * h
        if (a.onTop && (x < c.minX || x > c.maxX || z < c.minZ || z > c.maxZ)) a.onTop = false
        const obstacle = nav.hit(x, z, b.origin.y, 0.045)
        if (obstacle && obstacle !== c && !a.onTop && pos.y < b.origin.y + 0.69) {
          a.vx *= -0.38
          a.vz *= -0.38
        } else {
          pos.x = x
          pos.z = z
        }
        if (a.onTop) continue
        a.vy -= 9.81 * h
        pos.y += a.vy * h
        a.root.rotation.z += h * 6.7
        a.root.rotation.x += h * 3.4
        if (pos.y <= b.origin.y + 0.04) {
          pos.y = b.origin.y + 0.021
          a.shards.position.copy(pos)
          a.shards.visible = a.broken = true
          a.flying = a.root.visible = false
          sound(a.kind === 'glass' ? 'glass' : 'ceramic', pos)
          ai.hear(pos, 22)
          noise()
        }
      }
    }
  }
  reset()
  return { reset, tick, capture }
}
