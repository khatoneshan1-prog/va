import { test } from 'node:test'
import assert from 'node:assert/strict'
import { validCheckpoint } from '../src/checkpoint.js'

test('Accept legacy door booleans and both bases. Reject broken checkpoint data', () => {
  const valid = {
    stage: 8,
    position: { x: -6.07, y: 3.6, z: 4.15, yaw: 0, pitch: 0.1 },
    base: 'salon',
    notes: ['letter'],
    items: ['key'],
    doors: [false, true],
  }
  assert.ok(validCheckpoint(valid))
  assert.ok(validCheckpoint({ ...valid, base: 'dining', swings: [-1, 1] }))
  for (const bad of [
    { stage: 15 },
    { stage: 4.5 },
    { position: null },
    { base: 'other' },
    { items: {} },
    { position: { ...valid.position, x: Infinity } },
    { notes: ['missing'] },
    { doors: [{}] },
    { swings: [0] },
  ])
    assert.equal(validCheckpoint({ ...valid, ...bad }), false)
  assert.ok(!validCheckpoint(null))
})
