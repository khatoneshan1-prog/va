import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Scene } from 'three'
import { villa } from '../src/world.js'
import { sway } from '../src/cloth.js'
const w = villa(new Scene())
const heard = []
const ai = {
  hear(p, r) {
    heard.push(r)
  },
}
const noise = () => {}
const away = { x: -30, y: 0, z: 0 }
function step(p, x, z, count = 1) {
  for (let i = 0; i < count; i++) w.dynamics.tick(1 / 60, p, x, z, ai, noise)
}
test('The table moves with its hiding places. A sprint breaks dishes and alerts the hunter', () => {
  const b = w.dining
  const p = { x: 7.48, y: 0, z: 4.22 }
  step(p, 0, 1.38, 10)
  assert.equal(b.root.position.z, b.origin.z)
  step(p, 0, 5.39)
  step(away, 0, 0, 180)
  assert.ok(b.root.position.z > b.origin.z + 0.045)
  assert.ok(Math.abs(b.angle) > 0.001)
  assert.ok(b.links[0][0].z > 4.47)
  assert.ok(b.sleep)
  assert.ok(w.dishes.some((a) => a.kind === 'plate' && a.broken))
  assert.ok(w.dishes.some((a) => a.kind === 'glass' && a.broken))
  assert.ok(heard.includes(22))
  assert.equal(w.layout.hit(b.root.position.x, b.root.position.z, 0), b.collider)
  const count = heard.length
  step(away, 0, 0, 120)
  assert.equal(heard.length, count)
  w.dynamics.reset()
  assert.ok(w.dishes.every((a) => !a.broken && !a.shards.visible && a.root.visible))
})
test('A chair and a stool tip around the feet. The resting footprint follows the back', () => {
  for (const kind of ['chair', 'stool']) {
    const b = w.bodies.find((b) => b.kind === kind && b.origin.x > 0)
    let { x, y, z } = b.origin
    step({ x, y, z: z + b.v + 0.244 }, 0, -5.39)
    step(away, 0, 0, 120)
    assert.ok(b.sleep && b.roll === Math.PI / 2, JSON.stringify([kind, b.roll, b.angle]))
    assert.ok(heard.includes(18))
    const hit = w.layout.hit(x + b.tx * 0.51, z + b.tz * 0.51, y, 0.01)
    assert.equal(hit, b.collider)
    w.dynamics.reset()
    assert.notEqual(w.layout.hit(x + b.tx * 0.51, z - 0.51, y, 0.01), b.collider)
  }
})
test('Folds, stitching and hems move together, settle at rest, and respond without contact', () => {
  for (const type of ['blanket', 'towel', 'coat', 'shower']) {
    const panel = w.fabrics.find((p) => p.kind === type)
    assert.ok(panel)
    const data = panel.mesh.geometry.attributes.position.array
    const p = { ...panel.centre, y: panel.root.position.y }
    for (let i = 0; i < 32; i++) sway(w, p, i / 30, 1 / 30, false)
    const moved = () => data.some((n, i) => Math.abs(n - panel.rest[i]) > 0.01)
    assert.ok(moved(), type)
    for (let i = 0; i < 165; i++) sway(w, { ...p, x: 30 }, i / 30, 1 / 30, false)
    assert.ok(!moved(), type)
    for (let i = 0; i < 23; i++) sway(w, { ...p, x: p.x + 3 }, i / 30, 1 / 30, true)
    assert.ok(moved(), type)
  }
})

import { validCheckpoint } from '../src/checkpoint.js'
test('Resume the flying dishes and table, preserve fallen shards and rebuild moving hiding spots', () => {
  const s = { stage: 1, position: { ...away, x: 0, yaw: 0, pitch: 0 }, items: [], notes: [] }
  w.loose.reset(s)
  w.dynamics.reset()
  const save = () =>
    JSON.parse(
      JSON.stringify({ ...s, room: { ...w.dynamics.capture(), pieces: w.loose.capture() } }),
    )
  const load = (data) => {
    w.loose.reset(data)
    w.dynamics.reset(data.room)
  }
  function advance(n) {
    for (let i = 0; i < n; i++) {
      step(away, 0, 0)
      w.loose.tick(s, 1 / 60, away, 0, ai, noise)
    }
  }
  step({ x: 7.48, y: 0, z: 4.22 }, 0, 5.39)
  w.loose.pieces[0].falling = true
  advance(6)
  const mid = save()
  assert.ok(
    validCheckpoint(mid),
    JSON.stringify([mid.room.bodies.length, mid.room.dishes.length, mid.room.pieces.length]),
  )
  assert.ok(mid.room.dishes.some((d) => d?.length === 11))
  assert.ok(mid.room.pieces[0].length === 11)
  const anchor = w.dining.links[0][0].z
  load({})
  load(mid)
  assert.deepEqual(save().room, mid.room)
  assert.equal(w.dining.links[0][0].z, anchor)
  advance(180)
  const end = save()
  assert.ok(validCheckpoint(end))
  assert.ok(end.room.dishes.some((d) => d?.length === 2))
  const count = heard.length
  load({})
  load(end)
  advance(100)
  assert.equal(heard.length, count)
  assert.deepEqual(save(), end)
  assert.ok(w.dishes.some((a) => a.broken && !a.root.visible && a.shards.visible))
  end.room.bodies[0][0] = 99999
  assert.ok(!validCheckpoint(end))
  mid.room.dishes[0] = [1, null]
  assert.ok(!validCheckpoint(mid))
  load({})
})

test('Glass and pottery scatter, bounce and sleep without changing the saved break point', () => {
  for (const shards of [
    ...w.loose.pieces.filter((q) => q.shards).map((q) => q.shards),
    ...w.dishes.map((q) => q.shards),
  ]) {
    const pos = shards.geometry.attributes.position
    shards.userData.settle()
    const rest = pos.array.slice()
    const centre = shards.position.clone()
    shards.userData.burst()
    assert.ok(shards.visible && shards.isMesh)
    const peak = () => Math.max(...pos.array.filter((_, i) => i % 3 === 1))
    assert.ok(peak() < 0.012)
    shards.userData.advance(0.074)
    assert.ok(peak() > 0.032)
    assert.notDeepEqual(pos.array, rest)
    for (let i = 0; i < 32; i++) {
      shards.userData.advance(0.02)
      assert.ok(pos.array.every((v, j) => j % 3 === 1 ? v >= 0 : Math.abs(v) < 0.4))
    }
    assert.deepEqual(pos.array, rest)
    assert.deepEqual(shards.position, centre)
    const version = pos.version
    shards.userData.advance(0.05)
    assert.equal(pos.version, version)
    shards.userData.burst()
    shards.userData.advance(0.03)
    shards.userData.settle(true)
    assert.deepEqual(pos.array, rest)
  }
})
