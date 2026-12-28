import { test } from 'node:test'
import assert from 'node:assert/strict'
import { recording, clipFrames } from '../src/clip.js'

test('Fifteen seconds yields 45 frames even when the update rate is not divisible by three', () => {
  for (const hz of [20, 24, 25, 29, 30, 32, 40, 50, 59, 60, 61, 72, 90, 95, 120, 144]) {
    const clip = recording()
    let captures = 0
    for (let i = 0; i < 15 * hz; i++) clip.sample(1 / hz, () => ++captures)
    assert.equal(captures, 45, String(hz))
    assert.equal(
      clip.flush(() => true),
      45,
    )
  }
})

test('Bound the recording and keep the latest frames under storage pressure', () => {
  const clip = recording()
  for (let i = 1; i <= 63; i++) clip.sample(1 / 3, () => i)
  const attempts = []
  const saved = clip.flush((frames) => {
    attempts.push(frames.length)
    assert.equal(frames.at(-1), 63)
    assert.equal(frames[0], 64 - frames.length)
    return frames.length <= 6
  })
  assert.equal(saved, 5)
  assert.deepEqual(attempts, [45, 22, 11, 5])
  assert.equal(
    clip.flush(() => true),
    0,
  )
})

test('If no write fits, keep the clip in memory until reset or a later write', () => {
  const clip = recording()
  clip.sample(0.01, () => 1)
  assert.equal(
    clip.flush(() => false),
    0,
  )
  assert.equal(
    clip.flush(() => true),
    1,
  )
  clip.sample(0.5, () => 2)
  clip.reset()
  assert.equal(
    clip.flush(() => true),
    0,
  )
  clip.sample(0.01, () => 3)
  assert.equal(
    clip.flush(() => true),
    1,
  )
})

test('Read only a bounded array of embedded JPEGs from the journal', () => {
  const valid = 'data:image/jpeg;base64,/9j/2Q=='
  for (const tape of [null, 1, 'bad', {}, [], [null, 'x', 'https://example.org/a.jpg']])
    assert.deepEqual(clipFrames(tape), [])
  assert.deepEqual(clipFrames([{}, valid]), [valid])
  assert.equal(clipFrames(Array(70).fill(valid)).length, 45)
})

test('Preserve a clue before flushing without leaking it into a new recording', () => {
  const clip = recording()
  const still = 'data:image/jpeg;base64,/9j/2Q=='
  clip.sample(0.016, () => still)
  const note = clip.latest
  assert.equal(note, still)
  assert.equal(
    clip.flush(() => true),
    1,
  )
  assert.equal(clip.latest, undefined)
  clip.sample(0.016, () => 'another camera')
  clip.reset()
  assert.equal(clip.latest, undefined)
  assert.deepEqual(
    clipFrames([
      note,
      still + '" onerror="x',
      still + '<',
      still + ' ',
      still + '\n',
      'data:image/jpeg;base64,nope',
    ]),
    [still],
  )
})
