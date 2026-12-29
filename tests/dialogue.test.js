import { test } from 'node:test'
import assert from 'node:assert/strict'
import { scenes, sceneStep } from '../src/dialogue.js'

test('Manual dialogue holds each line at a readable frame until advanced', () => {
  for (const [scene, [count, length]] of Object.entries(scenes)) {
    let t = 0
    for (let line = 0; line < count; line++) {
      for (let i = 0; i < 600; i++) t = sceneStep(scene, t, 1 / 30, line, true)
      const remaining = (line + 1) * length - t
      assert.ok(remaining > 0 && remaining < 1)
      if (line === count - 1) assert.ok(remaining >= 0.88)
      assert.equal(sceneStep(scene, t, 1 / 30, line, true), t)
    }
    assert.ok(sceneStep(scene, t, 1 / 30, 0, false) > t)
  }
})

test('Rapid reading preserves the exit and the rear seat reveal at different update rates', () => {
  for (const hz of [12, 24, 30, 60, 120]) {
    for (const [scene, minimum] of [
      ['parting', 1.85],
      ['ending', 1.6],
    ]) {
      const [count, length] = scenes[scene]
      const start = (count - 1) * length
      let t = start,
        n = 0
      while (t < count * length && n < hz * 4) {
        t = sceneStep(scene, t, 1 / hz, count, true)
        n++
        if (n / hz < minimum) assert.ok(Math.abs(t - start - n / hz) < 1e-8)
      }
      assert.ok(n / hz > minimum && n / hz < minimum + 0.5, scene + ' at ' + hz)
    }
  }
})
