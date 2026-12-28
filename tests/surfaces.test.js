import { test } from 'node:test'
import assert from 'node:assert/strict'
import { surfaceAt, stride } from '../src/surfaces.js'
test('The villa and drive distinguish all seven materials', () => {
  for (const [x, y, z, kind] of [
    [0, 0, 6, 'wood'],
    [2, -3.6, 4, 'stone'],
    [-5, 3.6, 0, 'tiles'],
    [6, 0, -6, 'tiles'],
    [0, 0, 22, 'gravel'],
    [1, 0, 17, 'stone'],
    [0, 0, 14.4, 'wet'],
    [2.8, 0, 16, 'soil'],
    [5, 0, 16, 'grass'],
  ])
    assert.equal(surfaceAt({ x, y, z }), kind)
})
test('Crouching shortens the stride, sprinting lengthens it', () => {
  assert.ok(stride(1) < stride(2.79))
  assert.ok(stride(2.79) < stride(5.39))
})
