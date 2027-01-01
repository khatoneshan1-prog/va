import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Layout } from '../src/navigation.js'
import { bakeOcclusion } from '../src/occlusion.js'
test('Room occlusion separates floors, static furniture and swinging doors', () => {
  const l = new Layout()
  for (const [floor, type] of [
    [-1, 'low'],
    [0, 'wall'],
    [1, 'tall'],
  ])
    l.add(floor, 0, 0, 1, 1, type)
  l.add(2, 0, 0, 1, 1).door = true
  const tex = bakeOcclusion(l, 128)
  const get = (x, y) => [...tex.image.data.slice((y * 256 + x) * 4, (y * 256 + x) * 4 + 3)]
  assert.deepEqual(get(64, 64), [255, 46, 255])
  assert.deepEqual(get(192, 64), [82, 255, 255])
  assert.deepEqual(get(64, 192), [255, 255, 46])
  assert.deepEqual(get(192, 192), [255, 255, 255])
  assert.deepEqual(get(80, 64), [255, 255, 255])
})
import { resolution, frameBudget } from '../src/quality.js'
test('16:9 presets, ultrawide native and fixed resolution ignore transient stalls', () => {
  const q = { quality: 3, adaptive: false }
  for (const [mode, expected] of [
    [1, [1920, 1080]],
    [2, [2560, 1440]],
    [3, [3840, 2160]],
  ]) {
    q.resolution = mode
    assert.deepEqual(resolution(1920, 1080, 2, q, 0.6, 4096), expected)
  }
  assert.deepEqual(resolution(844, 390, 3, q, 1, 4096), [2532, 1170])
  const measure = frameBudget()
  q.adaptive = true
  for (let i = 0; i < 60; i++) measure(0.04, q)
  assert.ok(measure(0.04, q) < 1)
  q.adaptive = false
  assert.equal(measure(0.04, q), 1)
})
import { occluded } from '../src/visibility.js'
import { Box3, Vector3 } from 'three'
test('Visibility keeps the gate line, wing doorways and open stairwells', () => {
  const box = (x, y, z) =>
    new Box3(new Vector3(x - 0.1, y - 0.1, z - 0.1), new Vector3(x + 0.1, y + 0.1, z + 0.1))
  const hall = new Vector3(0, 1.63, 5.5)
  assert.equal(occluded(hall, box(-8, 1, 5.52)), false)
  assert.equal(occluded(hall, box(-8, 1, -1.7)), true)
  assert.equal(occluded(hall, box(0, 1, 25)), false)
  assert.equal(occluded(hall, box(-10, 1, 25)), true)
  assert.equal(occluded(new Vector3(0, 1, 18), box(0, 1, -4)), false)
  assert.equal(occluded(new Vector3(-1.35, 1.6, 2), box(-1.35, 5, -2)), false)
  assert.equal(occluded(hall, box(-5, 5, 5)), true)
})
test('Adaptive budget recovers under persistent overload but ignores individual outliers', () => {
  const q = { adaptive: true, quality: 2, resolution: 0 },
    step = frameBudget()
  for (let j = 0; j < 130; j++) step(j === 40 ? 3 : 0.016, q)
  assert.equal(step(0.016, q), 1)
  for (let j = 0; j < 100; j++) step(0.5, q)
  assert.equal(step(0.5, q), 0.6)
  for (let j = 0; j < 400; j++) step(0.016, q)
  assert.ok(step(0.016, q) > 0.6)
})

test('A sealed wing is skipped until its door starts to move, including at first contact', () => {
  const hall = new Vector3(0, 1.62, -6)
  const behind = new Box3(new Vector3(5, 0, -6.3), new Vector3(6, 1.7, -5.6))
  const wing = [-6, -0.5, 5.5].map((z) => ({ z, w: 1.08, open: false, angle: 0 }))
  const portals = new Map([[3.4, wing]])
  assert.equal(occluded(hall, behind, portals), true)
  wing[2].open = true
  assert.equal(occluded(hall, behind, portals), true)
  wing[0].motion = { t: 0 }
  assert.equal(occluded(hall, behind, portals), false)
  wing[0].motion = null
  wing[0].angle = 0.2
  assert.equal(occluded(hall, behind, portals), false)
})

test('Only the matching upper wing door reveals props from the stairs', () => {
  const eye = new Vector3(-1.35, 3.4, 1.48)
  const b = new Box3(new Vector3(-9, 3.6, 4), new Vector3(-5, 6, 8.74))
  const wing = [-6, -0.5, 5.5].map((z) => ({ z, w: 1.08, open: z !== 5.5, angle: 0 }))
  const portals = new Map([[-3.4 + 10, wing]])
  assert.ok(occluded(eye, b, portals))
  wing[2].motion = { t: 0.1 }
  assert.ok(!occluded(eye, b, portals))
})

test('Floor shadows follow pushed objects without redrawing a resting room',()=>{
  const layout=new Layout()
  const c=layout.add(0,0,0,1,1,'low')
  c.dynamic=true
  const ao=bakeOcclusion(layout,128)
  const sample=x=>ao.image.data[4*(64*256+x)+1]
  assert.equal(sample(192),46)
  const first=ao.version
  ao.userData.refresh(1)
  assert.equal(ao.version,first)
  layout.relocate(c,2.5,3.5,-.5,.5)
  ao.userData.refresh(2)
  assert.equal(sample(192),255)
  assert.equal(sample(208),46)
  assert.equal(ao.version,first+1)
  layout.relocate(c,1,2,-.5,.5)
  ao.userData.refresh(2.03)
  assert.equal(ao.version,first+1)
  ao.userData.refresh(2.15)
  assert.equal(sample(208),255)
  assert.equal(sample(200),46)
})

test('Entrance hides both directions only while fully sealed and leaves the threshold intact', () => {
  const box = (x, y, z) => new Box3().setFromCenterAndSize(
    new Vector3(x, y, z), new Vector3(0.2, 0.2, 0.2),
  )
  const hall = new Vector3(0, 1.63, 5.5)
  const garden = new Vector3(0, 1.63, 18)
  const door = { open: false, angle: 0 }
  const visible = (from, item, state = door) => !occluded(from, item, new Map(), state)
  assert.ok(!visible(garden, box(0, 1, 5)))
  assert.ok(!visible(garden, box(0, 10.55, -4)))
  assert.ok(!visible(hall, box(0, 1, 25)))
  assert.ok(visible(garden, box(0, 1, 9)))
  assert.ok(visible(hall, box(0, 1, 9)))
  assert.ok(visible(garden, box(0, 11, -4)))
  for (const change of [{ motion: {} }, { open: true }, { angle: 0.03 }, { angle: -1.5 }]) {
    const state = { ...door, ...change }
    assert.ok(visible(garden, box(0, 1, 5), state))
    assert.ok(visible(hall, box(0, 1, 25), state))
    assert.ok(!visible(hall, box(-10, 1, 25), state))
  }
})

test('Very slow frames trigger early scaling only in continuous adaptive play', () => {
  const q = { adaptive: true, quality: 1, resolution: 0 }
  const step = frameBudget()
  for (let i = 0; i < 5; i++) assert.equal(step(0.075, q), 1)
  assert.equal(step(0, q), 1)
  for (let i = 0; i < 5; i++) assert.equal(step(0.075, q), 1)
  assert.equal(step(0.075, q), 0.86)
  assert.equal(step(0.1, { ...q, quality: 2 }), 1)
  for (let i = 0; i < 60; i++) assert.equal(step(0.2, { ...q, adaptive: false }), 1)
})
