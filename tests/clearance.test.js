import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Group, Scene } from 'three'
import { villa } from '../src/world.js'
import { hunter, position } from '../src/ai.js'
import { restoreDoor, tickDoor, setDoor, doorHit } from '../src/doors.js'
import { settingsForRun } from '../src/runs.js'
import { curtains, sway } from '../src/cloth.js'
import { dist } from '../src/navigation.js'
const w = villa(new Scene())
const nav = w.layout
const away = { x: 22, y: 0, z: 22 }
const quiet = () => {}
const hit = () => assert.fail('Caught during the dining room escape')
for (const name of ['friend', 'foe']) w[name] = { root: new Group(), animate() {} }

test('Escape past the dining table after rattling the place settings', () => {
  const doors = nav.doors.filter(
    (d) =>
      d.id === 'door' &&
      d.block.l === 0 &&
      ((d.x === 3.4 && d.z === 5.5) || (d.x === 9.27 && d.z === 2)),
  )
  assert.equal(doors.length, 2)
  for (const d of nav.doors) {
    d.locked = false
    restoreDoor(d, false)
  }
  const [hall, pantry] = doors
  for (const hz of [24, 30, 60])
    for (const rules of settingsForRun) {
      w.rules = rules
      w.loose.reset({})
      w.dynamics.reset()
      const ai = hunter(w)
      const dt = 1 / hz
      restoreDoor(hall, false)
      restoreDoor(pantry, false)
      // From inside the dining room, open and close both exits with the
      // character clear of the swinging panel. Leave both open on escape.
      for (const [d, actor] of [
        [pantry, { x: 9.27, y: 0, z: 3.57 }],
        [hall, { x: 5, y: 0, z: 5.5 }],
      ]) {
        assert.ok(!nav.hit(actor.x, actor.z, 0))
        for (const target of [true, false, true]) {
          assert.ok(setDoor(d, target, actor))
          for (let i = 0; i < 2 * hz; i++) tickDoor(d, dt, [actor])
          assert.equal(d.motion, null)
          assert.equal(d.open, target)
        }
      }
      // The open leaf extends into the hall. Continue past its tip before turning.
      assert.ok(doorHit(hall, 2.39, 6.04, 0.235))
      assert.ok(!doorHit(hall, 1.91, 6.04, 0.235))
      const p = { x: 7.48, y: 0, z: 4.22, yaw: 0 }
      assert.ok(!nav.hit(p.x, p.z, 0))
      ai.reset(7, p)
      w.dynamics.tick(dt, p, 0, 5.39, ai, quiet)
      for (let i = 0; i < hz * 2; i++) w.dynamics.tick(dt, away, 0, 0, ai, quiet)
      assert.ok(w.dining.root.position.z > w.dining.origin.z)
      assert.ok(w.dishes.some((a) => a.broken))
      // Start pursuit with the Witness in the room, outside the opening arc.
      ai.reset(7, p)
      ai.tick(4.01, 4.01, p, false, false, false, 7, hit)
      position(w.foe, 9.57, 0, 3.48, -Math.PI / 2)
      ai.tick(dt, 4.02, p, false, false, false, 7, hit)
      assert.equal(ai.state, 'chasing')
      let elapsed = 0
      for (const [x, z] of [
        [5.25, 4.02],
        [5, 5.5],
        [1.91, 5.5],
        [1.91, 7.04],
      ]) {
        const goal = { x, y: 0, z }
        for (let i = 0; i < 2 * hz && dist(p, goal) > 0.01; i++) {
          const s = Math.min(1, (5.39 * dt) / dist(p, goal))
          const dx = (x - p.x) * s,
            dz = (z - p.z) * s
          w.dynamics.tick(dt, p, dx / dt, dz / dt, ai, quiet)
          nav.move(p, dx, dz)
          elapsed += dt
          ai.tick(dt, 4.02 + elapsed, p, false, false, false, 7, () =>
            assert.fail(JSON.stringify({ p, goal, foe: w.foe.root.position, hz, rules, elapsed })),
          )
          assert.ok(!nav.hit(p.x, p.z, p.y))
        }
        assert.ok(dist(p, goal) < 0.01, JSON.stringify({ p, goal, hz }))
      }
      assert.ok(w.foe.root.position.x < 8.3)
      assert.ok(p.x < 2 && p.z > 7)
    }
})
test('Every fabric responds from a collision-free position and curtain rails stay fixed', () => {
  w.dynamics.reset()
  function nearest(x, y, z) {
    for (let i = 0; i <= 34; i++)
      for (let a = 0; a < 32; a++) {
        const p = {
          x: x + 0.05 * i * Math.cos((a * Math.PI) / 16),
          y,
          z: z + 0.05 * i * Math.sin((a * Math.PI) / 16),
        }
        if (Math.abs(p.x) < 11.32 && Math.abs(p.z) < 8.86 && !nav.hit(p.x, p.z, p.y, 0.24)) return p
      }
  }
  assert.equal(w.drapes.length, 30)
  assert.equal(w.fabrics.length, 22)
  const missed = []
  for (const panel of [...w.fabrics, ...w.drapes]) {
    const c = panel.centre || panel
    const p = nearest(c.x, panel.centre ? Math.floor(c.y / 3.6) * 3.6 : c.y, c.z)
    if (!p) {
      missed.push([panel.kind, c.x, c.y, c.z])
      continue
    }
    // Isolate a brush from wind at the two drafty dining room panels.
    const wind = panel.wind
    if (wind) panel.wind = false
    const positions = panel.mesh.geometry.attributes.position.array
    // Moving seams must remain lit. An 8-bit normal buffer can round every
    // face contribution to zero before Three.js normalizes the vertex sums.
    const checkLighting = () => {
      const n = panel.mesh.geometry.attributes.normal
      for (let i = 0; i < n.count; i++) {
        const length = Math.hypot(n.getX(i), n.getY(i), n.getZ(i))
        if (Math.abs(length - 1) < 0.01) continue
        assert.fail(JSON.stringify({ kind: panel.kind || 'drape', i, length }))
      }
    }
    let peak = 0
    const step = (person, t, dt = 1 / 60) => {
      if (panel.centre) sway({ fabrics: [panel] }, person, t, dt, false)
      else curtains([panel], person, t, dt)
    }
    for (let i = 0; i < 23; i++) {
      step(p, i / 60)
      for (let j = 0; j < positions.length; j++)
        peak = Math.max(peak, Math.abs(positions[j] - panel.rest[j]))
    }
    checkLighting()
    if (peak < 0.01) missed.push([panel.kind, c.x, c.y, c.z, peak])
    if (!panel.centre) assert.deepEqual(positions.slice(0, 63), panel.rest.slice(0, 63))

    for (let i = 0; i < 125; i++) step({ ...p, x: 27 }, 1 + i / 30, 1 / 30)
    assert.deepEqual(positions, panel.rest)
    checkLighting()
    if (wind) {
      panel.wind = true
      step({ ...p, x: 27 }, 7)
      assert.notDeepEqual(positions, panel.rest)
    }
  }
  assert.deepEqual(missed, [])
})
