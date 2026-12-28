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
