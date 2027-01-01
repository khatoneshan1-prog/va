import { MathUtils } from 'three'
import { dist, floorOf } from './navigation.js'
import { uniforms, pi } from './mesh.js'
import { sound, footstep, chime } from './audio.js'
import { setDoor } from './doors.js'
import { gait } from './surfaces.js'

// The apparition never moves the hunting actor. A real broken vessel
// attracts attention at the impact point through the loose-object system.
export function haunting(world) {
  const { layout, friend, echo, ornaments } = world
  let lastStage,
    remaining,
    next,
    still,
    kind,
    phase,
    steps,
    origin,
    history,
    previous,
    exposures,
    recording,
    hiding,
    hideDelay,
    visits,
    refuge,
    stress,
    mirrored,
    stared,
    heard
  let pending, music, note, projector, shoulder
  let cup, attention
  function stopRattle() {
    if (cup && !cup.falling && !cup.asleep) cup.mesh.rotation.set(0, 0, 0)
    cup = null
    attention = 0
  }
  const receiver = world.receiver
  const television = world.items.find((a) => a.id === 'tv')
  function tune(stage, state) {
    if (state === 'chasing' || state === 'attacking' || !receiver.play(stage)) return false
    music = remaining = 0
    echo.root.visible = world.inGlass = false
    next = Math.max(next, 13)
    return true
  }
  function wind() {
    if (music > 0) return false
    music = 6.9
    note = 0
    remaining = 0
    world.inGlass = false
    echo.root.visible = false
    sound('click', world.bird.position)
    return true
  }
  function behind(p, r, side = 0) {
    const x = Math.sin(p.yaw),
      z = Math.cos(p.yaw)
    return { x: p.x - r * x + side * z, y: p.y + 1.5, z: p.z + r * z + side * x }
  }
  function reset() {
    stopRattle()
    world.projector.reset()
    receiver.reset()
    world.tray.reset()
    lastStage = -1
    remaining = still = steps = phase = hiding = stress = stared = 0
    kind = previous = ''
    history = []
    exposures = 0
    recording = false
    next = 9
    visits = 0
    refuge = null
    world.glassBreath = 0
    mirrored = false
    heard = false
    echo.root.visible = false
    world.inGlass = false
    for (const [index, o] of ornaments.entries()) {
      o.start =
        o.initial + (world.variant == null ? 0 : (((index + world.variant) % 3) - 1) * 0.119)
      o.seen = false
      o.mesh.rotation.y = o.start
    }
    pending = null
    music = note = 0
    projector = null
    world.bird.rotation.y = pi
  }
  reset()
  function eyeLine(p, q) {
    let dx = q.x - p.x,
      dz = q.z - p.z
    return (Math.sin(p.yaw) * dx - Math.cos(p.yaw) * dz) / Math.max(0.01, Math.hypot(dx, dz))
  }
  // Only react to sustained attention on a reachable, intact vessel. The
  // pitch test uses the player's eye height, including a crouched view.
  function watchingCup(p) {
    for (const q of world.loose.pieces) {
      if (!q.shards || q.asleep || q.falling || q.block.l !== floorOf(p)) continue
      const d = Math.hypot(p.x - q.x, p.z - q.z)
      if (d < 1.12 || d > 3.8 || eyeLine(p, q) < 0.985) continue
      const rise = q.y + 0.1 - p.y - (world.duck ? 0.97 : 1.605)
      if (Math.abs(Math.atan2(rise, d) - (p.pitch || 0)) > 0.18) continue
      if (layout.see(p, { x: q.x, y: p.y, z: q.z })) return q
    }
  }
  function projection(p, behind = false) {
    for (let d of [5.4, 4.2, 3.2, 2.4, 1.66])
      for (let a of [-0.24, 0.19, 0]) {
        let yaw = p.yaw + a + (behind ? pi : 0)
        if (Math.abs(p.y - floorOf(p) * 3.6) > 0.06) return
        let at = { x: p.x + d * Math.sin(yaw), z: p.z - d * Math.cos(yaw), y: floorOf(p) * 3.6 }
        if (
          !layout.hit(at.x, at.z, at.y, 0.44) &&
          layout.see(p, at) &&
          Math.abs(at.z) < 8.6 &&
          Math.abs(at.x) < 11 &&
          (Math.abs(at.z) > 3 || Math.abs(at.x) > 3.4)
        )
          return at
      }
  }
  function trigger(id, p, place = null) {
    echo.root.visible = false
    world.inGlass = false
    let point = projection(p, id === 'steps' || id === 'breath' || id === 'silence')
    if (id === 'visitor') {
      // Only a second, false presence. Never lure the real hunter to a hiding
      // place or put a second figure on top of it. A blocked aisle stays empty.
      point = null
      if (place?.hide) {
        for (const d of [1.32, 1.66, 1.03]) {
          const q = {
            x: place.x + Math.sin(place.yaw) * d,
            y: p.y,
            z: place.z - Math.cos(place.yaw) * d,
          }
          if (layout.hit(q.x, q.z, q.y, 0.39) || !layout.see({ ...place, y: p.y }, q, place.block))
            continue
          if (world.foe.root.visible && dist(world.foe.root.position, q) < 2.78) continue
          point = q
          break
        }
      }
      if (!point) id = 'breath'
      else {
        refuge = place
        echo.root.position.set(point.x, point.y, point.z)
        echo.root.rotation.y = Math.atan2(place.x - point.x, place.z - point.z)
        sound('scrape', place)
      }
    }
    if (id === 'door') {
      let doors = layout.doors.filter(
        (d) =>
          d.id === 'door' &&
          d.block.l === floorOf(p) &&
          !d.motion &&
          dist(p, d) > 2.7 &&
          dist(p, d) < 8,
      )
      if (doors.length) {
        let d = doors[Math.floor(Math.random() * doors.length)]
        setDoor(d, !d.open, null, d.open ? 'slam' : 'slow', sound)
      } else id = 'whisper'
    }
    if (id === 'shape' || id === 'rush') {
      if (!point) id = 'silence'
      else {
        echo.root.position.set(point.x, point.y, point.z)
        echo.root.rotation.y = Math.atan2(p.x - point.x, p.z - point.z)
        echo.root.visible = true
        sound(id === 'shape' ? 'inhale' : 'snarl', point)
      }
    }
    if (id === 'negative') {
      if (!point || dist(p, point) < 2.9) id = 'silence'
      else {
        exposures = 0
        recording = false
        echo.root.position.set(point.x, point.y, point.z)
        echo.root.rotation.y = Math.atan2(p.x - point.x, p.z - point.z)
      }
    }
    if (id === 'mirror') {
      // Choose the side with room in the glass. Anchor her to this spot,
      // so sidestepping changes the parallax instead of dragging her along.
      shoulder = p.x < -7.72 ? 1 : -1
      point = { x: p.x, y: p.y, z: p.z }
      mirrored = true
    }
    if (id === 'knock') sound('knock', { x: -2, y: p.y + 2.9, z: p.z - 1 })
    if (id === 'whisper') sound('hiss', behind(p, 1, Math.random() < 0.5 ? 2.45 : -2.45))
    if (id === 'breath') sound('inhale', behind(p, 0.31, -0.23))
    kind = id
    history = [id, ...history.slice(0, 2)]
    phase = 0
    steps = 0
    origin = point || { x: p.x - 2 * Math.sin(p.yaw), y: p.y, z: p.z + 2 * Math.cos(p.yaw) }
    remaining =
      {
        visitor: 5.94,
        negative: 13.2,
        shape: 1.55,
        silence: 3.64,
        rush: 1.82,
        steps: 3.21,
        mirror: 3.78,
        knock: 1.6,
      }[id] || 2.45
    const respite = ['rush', 'negative', 'mirror'].includes(id) ? 17 : stress > 0.48 ? 12 : 6
    next = remaining + (respite + Math.random() * 16) / (world.rules?.inspect ?? 1)
    if (friend.root.visible) friend.startle = id === 'knock' ? 0.4 : 0.85
  }
  function tick(dt, t, p, n, film, hidden, speed, aiState, gentle = false, torch = true) {
    world.glassBreath = 0
    let chase = aiState === 'chasing' || aiState === 'attacking'
    if (n !== lastStage) {
      pending = { 4: 'steps', 5: 'door', 7: 'silence', 9: 'shape', 12: 'rush' }[n]
      if (pending) next = 3.1
      if (lastStage >= 0 && (n === 6 || n === 7)) remaining = 0
      lastStage = n
    }
    still = speed < 0.15 ? still + dt : 0
    if (hidden && !hiding) {
      hideDelay = visits++ === 0 ? 3.7 : 4.65 + Math.random() * 5.28
      next = Math.max(next, hideDelay)
    }
    hiding = hidden ? hiding + dt : 0
    if (!hidden) heard = false
    let indoors = p.z < 8.9
    let reaction
    let answer = false
    let printed = false
    if (world.tray.active) {
      const stop =
        chase ||
        n < 7 ||
        n === 13 ||
        hidden ||
        floorOf(p) !== 1 ||
        p.z >= 1.9 ||
        dist(p, { ...world.tray.item, y: p.y }) > 2.42
      const origin = world.tray.tick(dt, !torch, stop)
      if (world.tray.active) {
        next = Math.max(next, 8)
        remaining = music = 0
        if (origin) {
          sound('shutter', origin)
          reaction = 'liveStill'
          printed = true
        }
      }
    }
    if (receiver.active) {
      const abort =
        chase || n === 13 || hidden || floorOf(p) !== 0 || p.x > -3.4 || p.z < 2 || p.z > 8.9
      const watching =
        eyeLine(p, television) > 0.89 && Math.abs(p.pitch || 0) < 0.78 && p.z > television.z
      const cue = receiver.tick(dt, watching, film, abort, gentle)
      if (cue === 'reveal') {
        sound('filmBreak', television)
        answer = true
      }
      if (cue === 'off') sound('click', television)
    }
    // Keep the music box in the bedroom. Its answer follows the player.
    if (chase || n === 13) music = 0
    if (music > 0) {
      music = Math.max(0, music - dt)
      const elapsed = 6.9 - music
      world.bird.rotation.y = pi + Math.min(1, elapsed / 3.2) * pi * 2
      if (note < 5 && elapsed > note * 0.52) chime(world.bird.position, note++)
      if (note === 5 && elapsed > 4.42) {
        reaction = 'liveBox'
        chime(behind(p, 0.88), note++)
        sound('inhale', behind(p, 0.38))
      }
      next = Math.max(next, 4)
    }
    if (
      n === 11 &&
      !chase &&
      dist(p, world.print.position) < 6 &&
      !hidden &&
      !(remaining > 0 && kind === 'silence')
    ) {
      if (projector === null || (projector -= dt) <= 0) {
        sound(projector === null ? 'startProjector' : 'projector', world.spools[0].position)
        projector = 2.26
      }
    } else projector = null
    if (n === 11 && floorOf(p) === -1 && p.z > 5.3 && Math.abs(p.x) < 5) next = Math.max(next, 4.5)
    const portrait = film && n === 5
    if (
      kind === 'visitor' &&
      (hidden !== refuge ||
        (world.foe.root.visible && dist(world.foe.root.position, echo.root.position) < 2.45))
    )
      remaining = 0
    if (portrait || (hidden && kind !== 'visitor' && (echo.root.visible || kind === 'negative')))
      remaining = 0
    if (chase || !indoors || n === 13) {
      remaining = 0
      next = Math.max(next, 4)
    }
    const vessel =
      indoors &&
      n >= 7 &&
      n < 13 &&
      !hidden &&
      !chase &&
      !music &&
      !receiver.active &&
      !world.tray.active &&
      remaining <= 0 &&
      speed < 0.15 &&
      next > 0 &&
      world.loose &&
      !world.loose.marked &&
      watchingCup(p)
    if (!vessel || vessel !== cup) {
      if (cup) stopRattle()
      if (vessel) cup = vessel
    }
    if (cup) {
      const was = attention
      attention += dt
      if (attention >= 0.62) {
        next = Math.max(next, 2)
        const ring = attention - 0.62
        const shake = Math.sin(ring * 44) * (0.016 + 0.067 * ring)
        cup.mesh.rotation.set(0.42 * shake, 0, shake)
        if (was < 0.62 || (was < 1.22 && attention >= 1.22)) {
          sound('rattle', { x: cup.x, y: cup.y, z: cup.z, ear: 0.16 })
        }
        if (attention >= 1.66) {
          sound('skid', cup.mesh.position)
          cup.falling = true
          world.loose.mark(cup)
          stopRattle()
          next = Math.max(next, 7)
        }
      }
    }
    if (indoors && !chase && !portrait && n >= 2 && n < 13 && !music && !receiver.active) {
      next -= dt
      if (hidden && !heard && hiding >= hideDelay) {
        heard = true
        next = 0
      }
      if (
        !hidden &&
        !mirrored &&
        n > 3 &&
        floorOf(p) >= 0 &&
        floorOf(p) < 2 &&
        Math.abs(p.x + 7.72) < 1.17 &&
        p.z >= -1.96 &&
        p.z < 1.38 &&
        Math.abs(p.pitch || 0) < 0.6 &&
        eyeLine(p, { x: -7.72, z: -2.71 }) > 0.91
      )
        stared += dt
      else stared = 0
      if (remaining <= 0 && (next <= 0 || stared > 0.93)) {
        let possible =
          n < 4 ? ['knock', 'steps'] : ['steps', 'door', 'whisper', 'silence', 'flicker', 'breath']
        if (n >= 5) {
          possible.push('shape')
          // A recurring but different motif for each roll. History still
          // prevents an immediate repeat or a chain of identical scares.
          possible.push(['whisper', 'door', 'steps'][world.variant ?? 0])
        }
        if (film && n >= 6 && !hidden && !history.includes('negative'))
          possible.push('negative', 'negative', 'negative')
        if (n >= 7 && (still > 2.7 || film)) possible.push('rush')
        if (still > 5) possible.push('breath', 'steps')
        const fresh = possible.filter((k) => !history.includes(k))
        possible = fresh.length ? fresh : possible.filter((k) => k !== previous)
        if (!possible.length) possible = ['silence']
        const chosen =
          stared > 0.93
            ? 'mirror'
            : hidden
              ? n >= 7 &&
                hidden.hide &&
                !history.includes('visitor') &&
                (visits > 1 || history.includes('steps'))
                ? 'visitor'
                : !history.includes('steps')
                  ? 'steps'
                  : previous === 'breath'
                    ? 'knock'
                    : 'breath'
              : pending || possible[Math.floor(Math.random() * possible.length)]
        if (chosen === pending) pending = null
        trigger(chosen, p, hidden)
        previous = kind
      }
    }
    let hush = !!cup && attention > 0.62,
      beam = 1,
      aperture = 1,
      lamps = 1
    if (remaining > 0) {
      remaining -= dt
      phase += dt
      if (kind === 'mirror') {
        // Breathing on the glass. The noise comes from the pane first,
        // then the same shoulder as the figure. There is no physical foe.
        const s = MathUtils.smoothstep
        const pane = { x: -7.72, y: origin.y, z: -2.685, ear: 1.77 }
        const shoulderX = origin.x + 0.41 * shoulder
        const turn = s(phase, 1.82, gentle ? 2.26 : 1.98)
        const close = s(phase, 2.06, 2.86)
        const rise = s(phase, 0.52, 1.41)
        if (
          hidden ||
          Math.abs(origin.y - p.y) > 0.6 ||
          dist(origin, p) > 1.55 ||
          eyeLine(p, pane) < 0.53 ||
          Math.abs(p.pitch || 0) > 0.82
        ) {
          remaining = 0
        } else {
          hush = phase < 1.05
          if (!steps && phase >= 0.48) {
            sound('fogGlass', pane)
            steps++
          }
          if (steps === 1 && phase >= 1.83) {
            sound('atEar', { x: shoulderX, y: origin.y, z: origin.z + 0.24, ear: 1.59 })
            steps++
          }
          if (steps === 2 && phase >= 2.93) {
            reaction = 'liveGlass'
            sound('tapGlass', pane)
            steps++
          }
          world.glassBreath = s(phase, 0.29, 1.56) * (1 - s(phase, 2.71, 3.78))
          world.glassSide = shoulder
          world.inGlass = phase > 0.52 && phase < 2.93
          if (world.inGlass) {
            echo.root.position.set(
              shoulderX - shoulder * (0.32 * (1 - rise) + 0.113 * close),
              origin.y + 0.075 - (1 - rise) * 0.335,
              Math.min(1.63, origin.z + 0.87) - 0.52 * close,
            )
            echo.root.rotation.y = pi + 0.16 * shoulder
            echo.animate(t, dt, 0, false, 0.66, 'observing')
            if (echo.head) {
              echo.head.rotation.z = shoulder * (-0.08 + 0.62 * turn)
              echo.head.rotation.y = -0.22 * shoulder * (1 - turn)
              echo.head.rotation.x = 0.33 - 0.56 * turn
            }
          }
        }
      }
      if (kind === 'visitor') {
        // The doors drift apart, then the light dies. The visitor is gone
        // before it comes back. Under a bed only the wet hem passes the gap.
        const ramp = (a, b) => {
          const u = Math.max(0, Math.min(1, (phase - a) / (b - a)))
          return u * u * (3 - 2 * u)
        }
        const inSight = phase > 1.17 && phase < 4.96
        aperture = 1 + 0.64 * ramp(0.28, 2.52) - 1.5 * ramp(4.44, 4.96) + 0.86 * ramp(5.03, 5.93)
        lamps =
          1 - 0.993 * (ramp(0.42, 1.1) - ramp(1.31, 2.76) + ramp(4.38, 4.91) - ramp(5.15, 5.94))
        echo.root.visible = inSight
        if (inSight) {
          echo.animate(t, dt, 0, false, 0.12, 'watching')
          if (echo.head) echo.head.rotation.z = -0.09 - 0.53 * ramp(3.43, 3.55)
          if (!steps) {
            steps++
            footstep(origin, 'foe', 1.6)
          }
          if (phase > 3.44 && steps === 1) {
            steps++
            if (refuge.hide === 'wardrobe') reaction = 'liveSlats'
            sound('inhale', origin)
          }
        }
        // The timber closes on an empty room. Her voice remains at the
        // last visible position, at face height. An interrupted visit is silent.
        if (!inSight && steps === 2 && phase >= 4.96) {
          steps++
          sound('laugh', { ...origin, ear: refuge.hide === 'wardrobe' ? 1.48 : 0.55 })
        }
        hush = phase > 2.42 && phase < 3.36
      }
      if (kind === 'silence') {
        hush = phase < 2.76
        if (!hush && !steps++) {
          sound('knock', origin)
          sound('inhale', p)
        }
      }
      if (kind === 'steps' && steps < 4 && phase > steps * 0.614) {
        let f = steps * 0.186
        footstep(
          { x: origin.x * (1 - f) + p.x * f, z: origin.z * (1 - f) + p.z * f, y: p.y },
          'foe',
          2.4,
        )
        steps++
      }
      if (kind === 'flicker' || kind === 'rush') {
        let k = Math.pow(Math.max(0, Math.sin(phase * 14.8 + Math.cos(phase * 4))), 4)
        lamps = 1 - 0.76 * k
        beam = 1 - 0.28 * k
      }
      // A missing frame. It never advances while the player can see it.
      // Re-exposing the same shot reveals a closer pose, followed by empty film.
      if (kind === 'negative') {
        const q = echo.root.position
        const d = dist(q, p)
        if (d < 1.04 || eyeLine(p, q) < 0.52 || !layout.see(p, q) || hidden) remaining = 0
        else {
          if (recording && !film) {
            const step = Math.min(d - 1.08, 0.88 + exposures * 0.33)
            const mark = {
              x: q.x + ((p.x - q.x) * step) / d,
              y: q.y,
              z: q.z + ((p.z - q.z) * step) / d,
            }
            if (step > 0 && !layout.hit(mark.x, mark.z, mark.y, 0.26) && layout.see(q, mark))
              q.set(mark.x, mark.y, mark.z)
            if (++exposures >= 3) remaining = 0
          }
          if (!recording && film && exposures) sound('click', q)
          echo.root.visible = film
          recording = film
          echo.root.rotation.y = Math.atan2(p.x - q.x, p.z - q.z)
          echo.animate(t, dt, 0, false, 0.1, 'watching')
          echo.head && (echo.head.rotation.z = -0.31 + exposures * 0.34)
          hush = film && exposures > 0
          if (exposures > 0 && film && dist(q, p) < 1.36 && steps === 0) {
            steps++
            sound('inhale', behind(p, 0.2))
            remaining = Math.min(remaining, 0.49)
          }
        }
      }
      if (kind === 'shape' || kind === 'rush') {
        let q = echo.root.position
        let moved = 0
        echo.root.rotation.y = Math.atan2(p.x - q.x, p.z - q.z)
        if (kind === 'rush' && phase > 0.77) {
          let d = dist(q, p)
          if (d > 0.83) {
            const step = Math.min(d - 0.69, dt * 5.15),
              before = q.clone()
            layout.move(q, ((p.x - q.x) / d) * step, ((p.z - q.z) / d) * step)
            moved = dist(q, before)
            gait(echo, moved, 5.15)
          }
          if (!steps++) {
            sound('scream', q)
            lamps = 0.07
          }
        }
        echo.animate(
          t,
          dt,
          moved / Math.max(0.001, dt),
          false,
          0.72,
          kind === 'shape' ? 'observing' : moved ? 'chasing' : 'stalking',
        )
        if (eyeLine(p, q) < 0.33 || !layout.see(p, q) || dist(q, p) < 0.75) remaining = 0
      }
    }
    if (remaining <= 0) {
      world.glassBreath = 0
      world.inGlass = false
      echo.root.visible = false
    }
    if (n >= 4 && !hidden && !chase)
      for (let item of ornaments) {
        let q = item.mesh.position
        if (dist(p, q) > 7 || Math.abs(q.y - p.y) > 3.2) continue
        if (
          eyeLine(p, q) > 0.75 &&
          Math.abs(q.y - p.y - 1.6) < 1.9 &&
          layout.see(p, { x: q.x, z: q.z, y: p.y })
        )
          item.seen = true
        if (item.seen && eyeLine(p, q) < -0.27 && item.mesh.rotation.y === item.start) {
          item.mesh.rotation.y += pi
          item.seen = false
          sound('click', q)
        }
      }
    stress +=
      (Math.min(
        1,
        (chase ? 0.92 : 0) + (remaining > 0 ? 0.66 : 0.03) + n * 0.016 + (hidden ? 0.16 : 0),
      ) -
        stress) *
      Math.min(1, dt * 2.7)
    uniforms.lightning.value = indoors
      ? 0
      : Math.pow(Math.max(0, Math.sin(t * 0.357)), 145) * (0.48 + 0.26 * Math.cos(t * 22))
    return { lamps, beam, hush, stress, aperture, answer, printed, reaction }
  }
  return {
    reset,
    tick,
    trigger,
    tune,
    wind,
    get musicNote() {
      return note
    },
    get active() {
      return remaining > 0 ? kind : cup && attention >= 0.62 ? 'rattle' : null
    },
  }
}
