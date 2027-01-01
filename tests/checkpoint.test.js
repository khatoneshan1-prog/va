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

test('Reject malformed audience and comment history while keeping pre-stream saves readable', () => {
  const saved = {
    stage: 1,
    position: { x: 0, y: 0, z: 8, yaw: 0, pitch: 0 },
    items: [],
    notes: [],
    broadcast: {
      clock: 43.27,
      goal: 4510.5,
      audience: 4475,
      unread: true,
      queue: [
        { name: 'Nilo', key: 'liveCrash' },
        { name: 'Reza_V', key: 'aside15' },
      ],
    },
  }
  assert.ok(validCheckpoint(saved))
  for (const key of ['liveCup', 'liveGlass', 'liveBox', 'liveStill', 'liveSlats', 'aside27']) {
    const broadcast = { ...saved.broadcast, queue: [{ name: 'Nilo', key }] }
    assert.ok(validCheckpoint({ ...saved, broadcast }))
  }
  for (const patch of [
    { clock: NaN },
    { audience: Infinity },
    { queue: Array(4).fill(saved.broadcast.queue[0]) },
    { queue: [{ name: 'Nilo', key: 'bad' }] },
    { queue: [null] },
    { unread: 'no' },
  ]) {
    assert.ok(!validCheckpoint({ ...saved, broadcast: { ...saved.broadcast, ...patch } }))
  }
})
