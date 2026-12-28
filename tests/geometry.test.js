import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Scene } from 'three'
import { actor } from '../src/actors.js'
import { car } from '../src/vehicle.js'
import { villa } from '../src/world.js'

test('Batched scene preserves indexed triangles, seams and attribute bounds', () => {
  const scene = new Scene()
  villa(scene)
  actor(scene)
  actor(scene, true)
  actor(scene, true)
  car(scene)
  const geometries = new Set()
  let triangles = 0,
    bytes = 0,
    vertices = 0
  scene.traverse((q) => {
    if (!q.isMesh || geometries.has(q.geometry)) return
    const g = q.geometry
    geometries.add(g)
    const n = g.attributes.position.count
    vertices += n
    for (const attr of Object.values(g.attributes)) {
      bytes += attr.array.byteLength
      assert.equal(attr.count, n)
    }
    assert.ok(g.index, 'A merged mesh unnecessarily expanded shared vertices')
    assert.equal(g.index.count % 3, 0)
    bytes += g.index.array.byteLength
    triangles += g.index.count / 3
    for (const index of g.index.array) {
      if (index >= n) assert.fail('Out of bounds geometry index')
    }
  })
  console.log({ geometries: geometries.size, triangles, vertices, bytes })
  assert.ok(vertices < 1.4 * triangles, 'Check for lost vertex sharing')
})
