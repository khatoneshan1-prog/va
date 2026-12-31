import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Scene, PerspectiveCamera, Raycaster, Vector3, Box3 } from 'three'
import { car, backSeat } from '../src/vehicle.js'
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
    for (const [, , boot] of driver.legs) {
      const sole = new Box3().setFromObject(boot, true).min.y
      assert.ok(sole > 0.337 && sole < 0.38, 'Driver footwell ' + sole)
    }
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

test('The passenger stays inside the car from first glimpse to the final fade', () => {
  const interior = new Scene(),
    carMesh = car(interior).root,
    passenger = actor(interior, true)
  carMesh.rotation.y = Math.PI
  carMesh.updateMatrixWorld(true)
  const vertical = new Raycaster(new Vector3(), new Vector3(0, -1, 0), 0, 0.5)
  passenger.animate(9, 0.25, 4, false, 1, 'chasing')
  for (let t = 10.5; t <= 14; t += 0.125) {
    backSeat(passenger, 0, 0, t, 0.125)
    passenger.root.updateMatrixWorld(true)
    const box = new Box3().setFromObject(passenger.root, true)
    assert.ok(box.min.y > 0.337 && box.max.y < 1.66, 'Floor to roof at ' + t)
    assert.ok(box.min.z > -1.34 && box.max.z < 0 && box.min.x > -0.8 && box.max.x < 0.8)
    for (const [, , foot] of passenger.legs) {
      const b = new Box3().setFromObject(foot, true)
      assert.ok(b.min.y > 0.58 && b.min.y < 0.63, 'Rear bench at ' + t)
    }
    const high = new Vector3(0, -Infinity, 0),
      p = new Vector3()
    passenger.head.traverse((o) => {
      if (!o.isMesh) return
      const attr = o.geometry.attributes.position
      for (let j = 0; j < attr.count; j++) {
        p.fromBufferAttribute(attr, j).applyMatrix4(o.matrixWorld)
        if (p.y > high.y) high.copy(p)
      }
    })
    vertical.ray.origin.set(high.x, 2, high.z)
    const roof = vertical.intersectObject(carMesh)[0]
    assert.ok(roof && roof.point.y > high.y + 0.02, 'Headliner at ' + t)
  }
  passenger.animate(15, 0.2, 3, false, 1, 'chasing')
  assert.ok(passenger.legs.every(([hip]) => hip.rotation.z === 0))
  assert.ok(passenger.arms.every(([, , palm]) => palm.rotation.y === 0))
})

test('Both front doors uncover the cabin and close again without moving their hinges', () => {
  const vehicle = car(new Scene())
  const ray = new Raycaster(new Vector3(0.52, 0.78, -0.33), new Vector3(1, 0, 0), 0, 0.59)
  for (const open of [false, true, false]) {
    vehicle.openDoors(open ? 1 : 0)
    vehicle.root.updateMatrixWorld(true)
    assert.equal(!!ray.intersectObject(vehicle.root).length, !open)
    assert.equal(vehicle.doors[0].hinge.rotation.y, -vehicle.doors[1].hinge.rotation.y)
  }
})

import { farewell } from '../src/direction.js'
test('Arman catches the outer latch and draws the door shut from inside the cabin', () => {
  const scene = new Scene(),
    camera = new PerspectiveCamera(),
    friend = actor(scene),
    vehicle = car(scene)
  vehicle.root.position.set(-1.88, 0, 25.61)
  for (let i = 0; i < 253; i++) {
    const t = i / 30
    farewell({ friend, vehicle, camera }, 1 / 30, t + 7, t)
    if ((t < 4.8 || t > 5.1) && (t < 7.1 || t > 7.8)) continue
    const point = vehicle.doors[0].hinge.localToWorld(
      t > 6 ? new Vector3(0.105, 0.83, 0.738) : new Vector3(-0.067, 0.842, 0.907),
    )
    const palm = friend.arms[1][2].localToWorld(new Vector3(0, -0.081, 0))
    assert.ok(palm.distanceTo(point) < 0.035, String([t, palm.distanceTo(point)]))
    assert.equal(vehicle.doors[1].hinge.rotation.y, 0)
  }
})
