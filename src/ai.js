import { eyeContact } from './direction.js'
import { dist, floorOf } from './navigation.js'
import { gait } from './surfaces.js'
import { setDoor, along, sideOf } from './doors.js'
import { footstep, sound } from './audio.js'
const at = (x, y, z) => ({ x, y, z })
const copy = (p) => at(p.x, p.y, p.z)
export function position(model, x, y, z, yaw = 0) {
  model.root.position.set(x, y, z)
  model.root.rotation.set(0, yaw, 0)
  model.root.visible = true
  model.path = []
  model.replan = 0
  model.phase = 0
}
function walk(world, m, dest, speed, t, dt, stop = 0.36, fear = 0) {
  let root = m.root,
    p = root.position
  m.replan -= dt
  let old = copy(p)
  if (dest && dist(p, dest) > stop) {
    if (m.replan <= 0) {
      m.path = world.layout.path(p, dest)
      m.replan = 0.56
    }
    while (m.path.length && dist(p, m.path[0]) < 0.17) m.path.shift()
    let target = m.path[0]
    if (target) {
      let a = Math.atan2(target.x - p.x, target.z - p.z)
      let diff = a - root.rotation.y
      root.rotation.y += Math.atan2(Math.sin(diff), Math.cos(diff)) * Math.min(1, dt * 9)
      let s = Math.min(Math.hypot(target.x - p.x, target.z - p.z), speed * dt)
      for (let d of world.layout.doors) {
        if (
          d.locked ||
          Math.abs(d.block.l * 3.6 - p.y) > 0.48 ||
          Math.abs(along(d, p.x, p.z)) > d.w / 2 + 0.24 ||
          Math.abs(sideOf(d, p.x, p.z)) > 1.17
        )
          continue
        let crosses = m.path
          .slice(0, 5)
          .some(
            (q) =>
              sideOf(d, p.x, p.z) * sideOf(d, q.x, q.z) <= 0 &&
              Math.abs(along(d, q.x, q.z)) < d.w * 0.53,
          )
        if (!crosses) continue
        if (!d.open) setDoor(d, true, p, 'hand', sound)
        if (d.motion && Math.abs(d.angle) < 1.17) s = 0
      }
      world.layout.move(p, s * Math.sin(a), s * Math.cos(a))
    } else speed = 0
  } else {
    speed = 0
    if (dest) {
      let a = Math.atan2(dest.x - p.x, dest.z - p.z) - root.rotation.y
      root.rotation.y += Math.atan2(Math.sin(a), Math.cos(a)) * Math.min(1, dt * 5)
    }
  }
  let traveled = dist(old, p)
  if (gait(m, traveled, speed)) footstep(p, m === world.foe ? 'foe' : 'friend', speed)
  m.animate(t, dt, traveled / Math.max(dt, 0.001), false, fear, m.behavior)
}
const patrol = [
  [0, 0, 6],
  [-6, 0, -5],
  [6, 0, 6],
  [1.5, 0, -6],
  [-5, 3.6, 5],
  [0, 3.6, -6],
  [5, 3.6, -6],
  [0, -3.6, -6],
  [0, -3.6, 3],
  [0, 7.2, -4],
]
export function hunter(world) {
  let { layout, foe, friend } = world,
    m = foe.root.position
  let exposure = 0,
    recoil = 0,
    resistance = 0,
    blink = 43
  let state = 'dormant',
    target,
    timer = 0,
    unseen = 0,
    witness = false,
    cooldown = 0,
    noise,
    grace = 0,
    watchCooldown = 0,
    searchPhase = 0
  function enter(s, goal, duration = 0) {
    if (s === 'chasing' && state !== s) sound('ghost', m)
    foe.behavior = s
    state = s
    target = goal && copy(goal)
    timer = duration
    foe.replan = 0
  }
  function patrolPoint() {
    // Pick the nearer landing even when a search times out midway up a flight.
    const floor = floorOf(m)
    let v = patrol.filter((k) => Math.round(k[1] / 3.6) === floor || Math.random() < 0.14)
    return at(...v[Math.floor(Math.random() * v.length)])
  }
  function sees(p, duck, light) {
    let d = dist(m, p),
      a = Math.atan2(p.x - m.x, p.z - m.z) - foe.root.rotation.y
    return (
      d <
        (duck ? 4.5 : light ? 14.8 : 9.6) *
          (world.rules?.vision ?? 1) *
          (world.blackout ? 1.18 : 1) &&
      (d < 1.6 || Math.cos(a) > (state === 'chasing' ? -0.45 : 0.14)) &&
      layout.see(m, p)
    )
  }
  return {
    get state() {
      return state
    },
    reset(stage, player) {
      noise = null
      unseen = 0
      exposure = recoil = resistance = 0
      blink = 42 + Math.random() * 18
      friend.startle = 0
      witness = false
      cooldown = 0
      watchCooldown = searchPhase = 0
      grace = 4
      // Start a room away from the only stair exit. On a retry, never
      // materialize within arm’s reach of the saved position.
      const marks = [at(7.23, 3.6, -6.14), at(-5.3, 0, -5.95), at(5.3, 3.6, 5.1)]
      const start =
        marks.find(
          (q) =>
            !layout.hit(q.x, q.z, q.y, 0.37) &&
            (!player || (dist(q, player) > 6 && !layout.see(player, q))),
        ) || marks[0]
      position(foe, start.x, start.y, start.z, Math.PI)
      enter(stage >= 7 ? 'observing' : 'dormant', null, 4)
      foe.root.visible = stage >= 7
      if (stage === 13) this.final()
    },
    final() {
      position(foe, 0, 0, -4)
      enter('chasing', at(0, 0, 6))
      unseen = 0
      grace = 1.7
    },
    hide(p, duck, light) {
      witness = state !== 'dormant' && sees(p, duck, light)
      if (witness) enter('chasing', p)
    },
    hear(p, radius) {
      if (state === 'dormant') return
      const separation = dist(m, p)
      // A wall muffles a footstep. A full floor slab costs substantially
      // more, but a shout or sprint still carries through the stairwell.
      const rise = Math.abs(m.y - p.y)
      const reach =
        radius *
        (world.rules?.hearing ?? 1) *
        (layout.see(m, p) ? 1 : rise > 5.4 ? 0.33 : rise > 2.2 ? 0.54 : 0.78)
      // A closer footfall takes precedence over another noise in the same frame.
      if (separation < reach && (!noise || separation < dist(m, noise))) noise = copy(p)
    },
    friend(dt, t, p, stage, leaving) {
      let dest = leaving ? at(0, 0, 25) : stage === 6 ? at(0, 0, 18.84) : p
      let d = dist(friend.root.position, dest)
      friend.behavior = leaving || stage === 6 ? 'panic' : stage === 5 ? 'afraid' : 'following'
      const f = friend.root.position
      const stops =
        !leaving &&
        friend.eyes &&
        ((stage === 6 && d <= 0.47) ||
          (friend.speaking &&
            dist(f, p) < 3.4 &&
            Math.abs(f.y - p.y) < 0.44 &&
            world.layout.see(f, p)))
      if (stops) {
        friend.animate(t, dt, 0, false, stage >= 5 ? 0.99 : 0.15, 'afraid')
        eyeContact(friend, world.camera?.position ?? { ...p, y: p.y + 1.61 }, t, dt)
        return
      }
      if (friend.startle > 0 && stage < 6) {
        friend.startle -= dt
        friend.animate(t, dt, 0, false, 0.95, 'afraid')
        return
      }
      walk(
        world,
        friend,
        dest,
        leaving || stage === 6 || d > 6 ? 4.3 : 2.33,
        t,
        dt,
        leaving || stage === 6 ? 0.44 : 2.13,
        stage >= 5 ? 0.88 : 0.06,
      )
    },
    tick(dt, t, p, duck, light, hidden, stage, attack) {
      if (stage < 7) return
      if (state === 'dormant') this.reset(stage)
      const rules = world.rules
      const range = dist(m, p)
      const aim =
        (Math.sin(p.yaw || 0) * (m.x - p.x) - Math.cos(p.yaw || 0) * (m.z - p.z)) /
        Math.max(0.001, range)
      if (hidden && light && rules?.inspect > 2 && range < 11 && layout.see(m, p)) witness = true
      const dazzled =
        light &&
        range < 7.5 &&
        aim > 0.962 &&
        Math.abs((p.pitch || 0) - Math.atan2(m.y - p.y, range)) < 0.32 &&
        layout.see(m, p)
      resistance -= dt
      recoil -= dt
      blink -= dt
      if (dazzled && resistance <= 0 && stage !== 13 && !hidden) {
        exposure += dt
        if (exposure > 0.44) {
          recoil = 1.35 / (rules?.pursuit || 1)
          resistance = 12 * (rules?.pursuit || 1)
          sound('inhale', m)
        }
      } else exposure = 0
      if (
        blink <= 0 &&
        rules &&
        stage !== 13 &&
        !hidden &&
        range > 9 &&
        !layout.see(p, m) &&
        ['patrolling', 'returning'].includes(state)
      ) {
        blink = (35 + Math.random() * 34) / rules.inspect
        const q = patrol
          .map((v) => at(...v))
          .find(
            (q) =>
              floorOf(q) === floorOf(p) &&
              dist(q, p) > 5.5 &&
              dist(q, p) < 10 &&
              !layout.hit(q.x, q.z, q.y, 0.52) &&
              !layout.see(p, q) &&
              Math.sin(p.yaw) * (q.x - p.x) - Math.cos(p.yaw) * (q.z - p.z) < 0,
          )
        if (q) {
          position(foe, q.x, q.y, q.z)
          sound('hiss', q)
          enter('observing', null, 2)
        }
      }
      grace -= dt
      watchCooldown -= dt
      cooldown -= dt
      timer -= dt
      let d = dist(m, p),
        sight = (!hidden || witness) && sees(p, duck, light) && grace <= 0
      if (!hidden) witness = false
      if ((sight || witness) && d < 1.06 && grace <= 0 && layout.see(m, p)) {
        enter('attacking', p)
        attack()
        return
      }
      // Mutual eye contact sometimes arrests the approach. This never grants
      // immunity near the player, after a witnessed hide or during the escape.
      const far = sight && !witness && d > 4.65 && stage !== 13
      const facing =
        (Math.sin(p.yaw || 0) * (m.x - p.x) - Math.cos(p.yaw || 0) * (m.z - p.z)) / Math.max(0.1, d)
      if (
        far &&
        facing > 0.81 &&
        state !== 'chasing' &&
        state !== 'watching' &&
        watchCooldown <= 0
      ) {
        enter('watching', p, 2.4 + Math.random() * 2.9)
        watchCooldown = 20 + Math.random() * 22
      }
      if (state === 'watching') {
        if (far && facing > 0.52 && timer > 0 && (!noise || dist(noise, m) > 5)) {
          const a = Math.atan2(p.x - m.x, p.z - m.z) - foe.root.rotation.y
          foe.root.rotation.y += Math.atan2(Math.sin(a), Math.cos(a)) * Math.min(1, dt * 6)
          foe.animate(t, dt, 0, false, 0.12, 'watching')
          noise = null
          return
        }
        enter('stalking', target, 1.3)
      }
      if (sight || witness || (stage === 13 && !hidden)) {
        if (state !== 'chasing' && state !== 'stalking' && d > 5 && stage !== 13)
          enter('stalking', p, 1.9)
        else if (state !== 'stalking' || timer <= 0 || d < 4) {
          if (state !== 'chasing') enter('chasing', p)
        }
        target = copy(p)
        unseen = 0
      } else if (state === 'chasing' || state === 'stalking') {
        unseen += dt
        if (unseen > 2 || dist(m, target) < 0.54) enter('lost', target, 1.21)
      } else if (noise && cooldown <= 0) {
        enter('investigating', noise, 9)
        cooldown = 1.1
      } else if (
        (state === 'lost' && timer <= 0) ||
        (state === 'investigating' && (timer <= 0 || dist(m, target) < 0.68))
      ) {
        // Sweep out from the last known point. Never sample the hidden player's location.
        let check = null
        const base = target || m
        searchPhase += 2.39996
        for (let i = 0; i < 8; i++) {
          let a = searchPhase + i * 0.7854
          let q = at(base.x + 2.35 * Math.cos(a), base.y, base.z + 2.35 * Math.sin(a))
          if (!layout.hit(q.x, q.z, q.y, 0.37) && layout.see(m, q) && dist(m, q) > 1.1) {
            check = q
            break
          }
        }
        enter('searching', check, 4.3)
        sound('hiss', m)
      } else if (state === 'searching' && timer <= 0) enter('returning', patrolPoint(), 8)
      else if (state === 'patrolling' || state === 'returning' || state === 'observing') {
        if (timer <= 0 || (target && dist(m, target) < 0.55)) enter('patrolling', patrolPoint(), 14)
      }
      noise = null
      if (state === 'searching' && target && dist(m, target) < 0.37) target = null
      if ((state === 'searching' && !target) || state === 'observing')
        foe.root.rotation.y += dt * 1.35
      let speed =
        state === 'chasing'
          ? stage === 13
            ? 3.89
            : 3.37
          : state === 'stalking'
            ? 1.87
            : state === 'investigating'
              ? 2.29
              : 1.26
      if (rules && stage !== 13) {
        if (state === 'investigating') speed = 3.12
        speed *= rules.pursuit * (world.blackout ? 1.12 : 0.96)
        if (recoil > 0) speed *= 0.18
        if (
          state === 'searching' &&
          hidden &&
          !witness &&
          target &&
          dist(m, p) < 2.1 &&
          layout.see(m, p)
        )
          speed *= 0.48
      }
      walk(world, foe, target, speed, t, dt, 0.24, state === 'chasing' ? 0.96 : 0.32)
    },
  }
}
