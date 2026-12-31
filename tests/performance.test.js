import test from 'node:test'
import assert from 'node:assert/strict'
import { playMeter, timingReport } from '../src/performance.js'
import { dict } from '../src/text.js'

test('Paused sessions exclude interrupted input, keep the first contact and count hitches', () => {
  const m = playMeter()
  m.input(1)
  m.interrupt()
  m.frame(501, 0)
  assert.equal(m.summary(), null)
  m.input(510)
  m.input(515)
  m.frame(520, 0.019)
  m.input(1722222222000)
  m.frame(710, 0.19)
  for (let i = 0; i < 8; i++) m.frame(730 + 20 * i, 0.02)
  const data = m.summary()
  assert.equal(data.stalls, 1)
  assert.equal(data.count, 10)
  assert.deepEqual(data.inputs, { count: 1, median: 10, p95: 10, max: 10 })
  assert.equal(data.frames.p95, 190)
  for (const lang of [0, 1]) {
    const html = timingReport(data, { width: 844, height: 390 }, (key) => dict[key][lang])
    assert.match(html, /844 × 390/)
    assert.match(html, /10.0 ms/)
  }
  m.clear()
  assert.equal(m.summary(), null)
})

test('Bounded samples roll over without losing session frame rate or old stall count', () => {
  const m = playMeter()
  m.frame(110, 0.11)
  for (let i = 1; i <= 600; i++) {
    m.input(110 + 20 * i - (i <= 360 ? 14 : 7))
    m.frame(110 + 20 * i, 0.02)
  }
  const result = m.summary()
  assert.equal(result.stalls, 1)
  assert.equal(result.inputs.count, 240)
  assert.equal(result.inputs.max, 7)
  assert.equal(result.frames.max, 20)
  assert.ok(Math.abs(result.fps - 601 / 12.11) < 1e-6)
})
