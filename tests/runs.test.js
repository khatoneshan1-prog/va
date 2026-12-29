import { test } from 'node:test'
import assert from 'node:assert/strict'
import { generate, solution, itemAt, safeName } from '../src/runs.js'
import { validCheckpoint } from '../src/checkpoint.js'
test('Every tally, reading order and difficulty has a valid combination', () => {
  for (let n = 0; n < 343; n++)
    for (const inverse of [false, true])
      for (const difficulty of [0, 1, 2]) {
        const pattern = [(n % 7) + 1, (Math.floor(n / 7) % 7) + 1, Math.floor(n / 49) + 1]
        const code = solution({ pattern, inverse, difficulty })
        assert.match(code, /^[1-8]{3}$/)
        let read = [...code].map((x) => (difficulty === 2 ? 9 - x : Number(x)))
        if (inverse && difficulty) read.reverse()
        assert.deepEqual(read, pattern)
      }
})
test('All 54 fuse and key combinations occur without competing with evidence or batteries', () => {
  const found = new Set()
  for (let n = 0; n < 18000; n++) {
    let run = generate(n, 2),
      items = Array.from({ length: 15 }, (_, i) => itemAt(run, i))
    assert.ok(run.fuse < 6 && run.key >= 6 && run.key < 15)
    found.add(run.fuse + '-' + run.key)
    for (const id of ['receipt', 'photograph', 'locket', 'key', 'fuse', 'battery'])
      assert.equal(items.filter((x) => x === id).length, id === 'battery' ? 5 : 1)
  }
  assert.equal(found.size, 54)
  assert.equal(safeName('  مینا<>\u202e '), 'مینا')
  assert.equal(
    validCheckpoint({
      difficulty: 2,
      stage: 0,
      position: { x: 0, y: 0, z: 0, pitch: 0, yaw: 0 },
      items: [],
      notes: [],
    }),
    false,
  )
})
import { outcomes } from '../src/runs.js'
test('The two investigations unlock independent choices and never remove the escape', () => {
  for (let bits = 0; bits < 32; bits++) {
    const notes = ['press', 'proofNote', 'recordNote', 'receipt', 'locket'].filter(
      (_, i) => bits & (1 << i),
    )
    const paths = outcomes({ notes, items: notes })
    assert.equal(paths[0], 1)
    assert.equal(paths.includes(2), (bits & 3) === 3)
    assert.equal(paths.includes(3), (bits & 28) === 28)
  }
})
