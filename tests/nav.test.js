import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Scene } from 'three'
import { villa } from '../src/world.js'
import { restoreDoor, setDoor, tickDoor, doorAim, doorHit } from '../src/doors.js'
import { dist } from '../src/navigation.js'
const w = villa(new Scene()),
  nav = w.layout
const at = (x, y, z) => ({ x, y, z })
function follow(p, end) {
  let path = nav.path(p, end)
  for (let next of path)
    for (let i = 0; i < 180; i++) {
      let len = Math.hypot(next.x - p.x, next.z - p.z)
      if (len < 0.024) break
      nav.move(
        p,
        (next.x - p.x) * Math.min(1, 0.08 / len),
        (next.z - p.z) * Math.min(1, 0.08 / len),
      )
    }
  assert.ok(
    dist(p, end) < 0.54,
    JSON.stringify({ p, end, last: path.at(-1), hit: !!nav.hit(end.x, end.z, end.y) }),
  )
}
test('Closed gate, walls, locked door and furniture stop movement', () => {
  let p = at(0, 0, 24)
  nav.move(p, 0, -8)
  assert.ok(p.z > 21)
  assert.ok(nav.hit(7.84, 5.31, 0))
  assert.ok(nav.hit(3.4, 2, 0))
  assert.ok(nav.hit(0, 5.2, -3.6, 0.23, true))
})
test('Interactable route from the gate to both bases, through all floors and back to the car', () => {
  let p = at(0, 0, 24.27)
  for (let d of nav.doors) {
    restoreDoor(d, true)
    d.locked = false
  }
  let route = [
    [0, 0, 10],
    [0, 0, 6],
    [7.45, 0, -3.6],
    [2.5, -3.6, -7.2],
    [-7.8, 0, 6.83],
    [5, 0, 4.27],
    [-1.35, 0, -4.32],
    [0.55, 0, 7.44],
    [-6, 3.6, 4.01],
    [1.35, 3.6, 5.55],
    [0, 7.2, -6.14],
    [0, -3.6, 3.68],
    [0, -3.6, 6.78],
    [-7.82, 0, 6.73],
    [0, 0, 24.3],
  ]
  for (let v of route) follow(p, at(...v))
})
import { hunter, position } from '../src/ai.js'
import { Group } from 'three'
import { dict, chapter } from '../src/text.js'
function cast() {
  for (let d of nav.doors) {
    restoreDoor(d, true)
    d.locked = false
  }
  for (let name of ['friend', 'foe']) w[name] = { root: new Group(), animate() {} }
  return hunter(w)
}
test('Companion can follow a player down and back up the basement staircase', () => {
  let h = cast(),
    f = w.friend
  position(f, 1.3, 0, 6.7)
  for (let goal of [at(2.5, -3.6, -7.2), at(-7.8, 0, 6.9)]) {
    for (let i = 0; i < 960 && dist(f.root.position, goal) > 2.25; i++)
      h.friend(0.035, i * 0.035, goal, 4, false)
    assert.ok(dist(f.root.position, goal) < 2.35, JSON.stringify(f.root.position))
  }
})
test('Witness hears noise, loses sight across a wall and remembers a witnessed hiding attempt', () => {
  let h = cast(),
    p = at(0, 0, 7)
  h.reset(7)
  h.hear(p, 30)
  h.tick(0.02, 0, p, false, false, false, 7, () => {})
  assert.equal(h.state, 'investigating')
  position(w.foe, 0, 0, 4)
  h.tick(4.1, 4.12, p, false, true, false, 7, () => {})
  assert.equal(h.state, 'chasing')
  h.tick(2.2, 6.32, at(-6, 0, 8), false, false, false, 7, () => {})
  assert.equal(h.state, 'lost')
  position(w.foe, 0, 0, 6.3)
  h.hide(p, false, true)
  let attacked = false
  h.tick(0.03, 6.35, p, false, false, true, 7, () => (attacked = true))
  assert.equal(attacked, true)
})
test('All chapter goals and journal text have Persian and English entries', () => {
  for (let n = 0; n < 14; n++) {
    assert.ok(dict['obj' + n])
    assert.ok(dict['ch' + chapter(n)])
  }
  for (let [key, pair] of Object.entries(dict)) {
    assert.equal(pair.length, 2, key)
    assert.match(pair[1], /[\u0600-\u06ff]/, key)
  }
})
test('An unseen player can escape by hiding. The final chase crosses the front door and gate', () => {
  let h = cast(),
    p = at(0, 0, 23.59),
    attacks = 0
  h.reset(7)
  h.hide(p, true, false)
  h.tick(4.01, 4, p, true, false, true, 7, () => attacks++)
  assert.equal(attacks, 0)
  h.final()
  for (let n = 0; n < 380 && !attacks; n++)
    h.tick(0.035, n * 0.035, p, false, true, false, 13, () => attacks++)
  assert.equal(attacks, 1, JSON.stringify(w.foe.root.position))
})

test('The two gate leaves turn away from the visitor and keep their own colliders', () => {
  const d = nav.doors.find((d) => d.id === 'gate')
  restoreDoor(d, false)
  setDoor(d, true, at(0, 0, 23))
  tickDoor(d, 0.4, [])
  assert.ok(d.angle > 0 && d.angle < Math.PI / 2)
  assert.equal(d.leaf.rotation.y, -d.twin.rotation.y)
  for (const side of [-1, 1]) {
    const target = doorAim(d, 0.84, side === 1)
    assert.ok(doorHit(d, target.x, target.z, 0.05))
  }
  tickDoor(d, 2, [])
  assert.ok(!doorHit(d, 0, 21, 0.24))
  assert.ok(doorHit(d, -2, 20, 0.24))
  assert.ok(doorHit(d, 2, 20, 0.24))
})

test('Closing reverses when blocked. An obstruction on another floor has no effect', () => {
  const d = nav.doors.find((d) => d.id === 'entry')
  restoreDoor(d, true)
  setDoor(d, false, null, 'slam')
  tickDoor(d, 0.4, [at(0, 0, 9)])
  assert.ok(d.angle > 0 && d.open)
  tickDoor(d, 1, [])
  setDoor(d, false)
  tickDoor(d, 1, [at(0, 3.6, 9)])
  assert.equal(d.angle, 0)
  assert.ok(!nav.see(at(0, 0, 8), at(0, 0, 10)))
  setDoor(d, true, at(0, 0, 7))
  tickDoor(d, 1, [])
  assert.ok(nav.see(at(0, 0, 8), at(0, 0, 10)))
  assert.ok(doorHit(d, -d.w / 2, 10, 0.1))
})

test('Locks, obstructions and restored swings respect the actual panel', () => {
  const d = nav.doors.find((d) => d.id === 'attic')
  restoreDoor(d, false)
  d.locked = true
  assert.equal(setDoor(d, true), false)
  assert.ok(!d.open)
  d.locked = false
  setDoor(d, true)
  tickDoor(d, 1, [at(1.35, 3.6, 3.52)])
  assert.ok(Math.abs(d.angle) < Math.PI / 2 && d.motion.blocked)
  tickDoor(d, 1, [])
  assert.equal(d.angle, Math.PI * 0.506)
  restoreDoor(d, true, -1)
  assert.equal(d.leaf.rotation.y, Math.PI * 0.506)
  restoreDoor(d, true)
})

test('Pathfinding can start at the stair landing itself in both directions', () => {
  const low = at(-1.35, 0, 3.6),
    high = at(-1.35, 3.6, -3.6)
  follow(low, high)
  follow(high, at(-1.35, 0, 3.6))
})
test('Every actual bed and wardrobe has a walkable approach and a clear view out', () => {
  cast()
  const options = new Map()
  for (const a of w.items.filter((q) => q.hide)) {
    const group = options.get(a.block) || []
    options.set(a.block, group)
    for (let r = 0.56; r <= 1.51; r += 0.2) {
      const x = a.x + r * Math.sin(a.yaw),
        z = a.z - r * Math.cos(a.yaw),
        y = a.block.l * 3.6
      if (nav.hit(x, z, y, 0.262) || !nav.see(at(x, y, z), { x: a.x, y, z: a.z }, a.block)) continue
      const dest = at(x, y, z)
      const path = nav.path(at(0, y, -4.74), dest)
      if (!path.length || dist(path.at(-1), dest) > 0.42) continue
      group.push(dest)
      break
    }
  }
  assert.equal(options.size, 13)
  for (const [b, group] of options) {
    assert.ok(group.length > 0, JSON.stringify(b))
    follow(at(0, b.l * 3.6, -4.74), group[0])
  }
})

test('Attic unlock clears a centred approach and both directions across its landing', () => {
  const d = nav.doors.find((d) => d.id === 'attic')
  d.locked = false
  for (const z of [4.67, 5.25, 5.63]) {
    restoreDoor(d, false)
    const p = at(1.35, 3.6, z)
    setDoor(d, true, p)
    tickDoor(d, 1.25, [p])
    assert.equal(d.motion, null)
    nav.move(p, 0, 3.22 - z)
    assert.ok(Math.abs(p.z - 3.22) < 0.015)
    nav.move(p, 0, z - 3.22)
    assert.ok(Math.abs(p.z - z) < 0.015)
  }
})
test('Hunter starts off the stair exit and a footstep above is muffled by the slab', () => {
  const h = cast(),
    p = at(0, 0, 6.49)
  h.reset(7, p)
  const q = w.foe.root.position
  assert.ok(Math.abs(q.x) > 3.8 && !nav.hit(q.x, q.z, q.y, 0.37))
  position(w.foe, 0, 0, 6)
  const overhead = at(0, 3.6, 6)
  h.hear(overhead, 4.7)
  h.tick(0.03, 0, p, false, false, false, 7, () => assert.fail())
  assert.equal(h.state, 'observing')
  h.hear(overhead, 12)
  h.tick(0.03, 0.03, p, false, false, false, 7, () => assert.fail())
  assert.equal(h.state, 'investigating')
})
test('Every seeded drawer can be reached from the foyer before either special lock is solved', () => {
  const drawers = w.items.filter((a) => a.slide)
  assert.equal(drawers.length, 15)
  for (const door of nav.doors) {
    door.locked = ['attic', 'vault'].includes(door.id)
    restoreDoor(door, !door.locked)
  }
  for (const [i, d] of drawers.entries()) {
    const start = at(0, 0, 6.42),
      end = [1.01, 1.39, 1.61, 0.8]
        .flatMap((gap) =>
          [0, -0.4, 0.4, -0.68, 0.68].map((dx) =>
            at(d.x + dx, d.block.l * 3.6, d.face + gap * d.direction),
          ),
        )
        .find(
          (q) => !nav.hit(q.x, q.z, q.y, 0.24) && nav.see(q, { x: d.x, y: q.y, z: d.z }, d.block),
        )
    assert.ok(end, i)
    assert.ok(i >= 6 || end.y === 0)
    follow(start, end)
    assert.ok(nav.see(end, { x: d.x, y: end.y, z: d.z }, d.block), i)
  }
})

test('Walk through every open door in both directions with its panel left parked', () => {
  const cases = []
  for (const door of nav.doors) {
    door.locked = false
    restoreDoor(door, true)
  }
  for (const d of nav.doors) {
    for (const sign of d.fixedSign ? [d.fixedSign] : [1, -1]) {
      restoreDoor(d, true, sign)
      const dx = Math.sin(d.a),
        dz = Math.cos(d.a)
      for (const s of [1, -1]) {
        const end = at(d.x + dx * 0.74 * s, d.block.l * 3.6, d.z + dz * 0.74 * s)
        const p = at(d.x - dx * 0.74 * s, end.y, d.z - dz * 0.74 * s)
        assert.ok(!nav.hit(p.x, p.z, p.y), JSON.stringify({ door: d.id, p }))
        nav.move(p, dx * 1.48 * s, dz * 1.48 * s)
        assert.ok(dist(p, end) < 0.01, JSON.stringify({ name: d.id, p, end, sign }))
        cases.push([d.id, s, sign])
      }
    }
  }
  assert.equal(nav.doors.length, 18)
  assert.ok(cases.length >= 36)
})
