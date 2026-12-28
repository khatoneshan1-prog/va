import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Scene, Raycaster, Vector3, Box3 } from 'three'
import { car } from '../src/vehicle.js'
import { actor } from '../src/actors.js'
const scene = new Scene(),
  v = car(scene),
  driver = actor(scene)
test('Vehicle sits on its tyre contact patches and stays inside the parking bay', () => {
  v.move(2, 27)
  scene.updateMatrixWorld()
  for (const wheel of v.wheels) {
    const b = new Box3().setFromObject(wheel, true)
    assert.ok(Math.abs(b.min.y) < 0.012)
  }
  const b = new Box3().setFromObject(v.root, true)
  assert.ok(b.max.x < 1.26 && b.min.x > -1.26 && b.min.z > -2.37 && b.max.z < 2.32)
})
test('Passenger road sightline crosses the transparent windscreen with no pillar or dashboard', () => {
  const ray = new Raycaster(new Vector3(0.455, 1.35, 0.217), new Vector3(0, 0, -1), 0, 1.68)
  let hit = ray.intersectObject(v.root)
  assert.ok(hit.length && hit.every((h) => h.object.material.transparent))
})
test('Both hands stay on the wheel through a steering cycle, then release on foot', () => {
  driver.root.position.set(-0.469, -0.303, 0.153)
  driver.root.rotation.y = Math.PI
  for (let t = 0; t < 7; t += 0.25) {
    v.move(t, 25)
    driver.animate(t, 0.25, 0, true)
    scene.updateMatrixWorld()
    for (let [, , hand] of driver.arms) {
      let p = hand.localToWorld(new Vector3(0, -0.093, 0))
      v.wheel.worldToLocal(p)
      assert.ok(
        Math.abs(p.z) < 0.06 && Math.abs(Math.hypot(p.x, p.y) - 0.191) < 0.048,
        p.toArray().join(','),
      )
      assert.ok(hand.children[1].visible && !hand.children[0].visible)
    }
  }
  driver.animate(8, 0.1, 1, false)
  for (let [, , hand] of driver.arms)
    assert.ok(!hand.children[1].visible && hand.children[0].visible)
})
