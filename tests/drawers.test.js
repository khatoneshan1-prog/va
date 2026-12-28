import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Group } from 'three'
import { Layout } from '../src/navigation.js'
import { mountDrawer, moveDrawer, canTake } from '../src/drawers.js'

for (const [item, stage, sign] of [
  ['key', 7, 1],
  ['fuse', 2, -1],
]) {
  test(item + ' cannot be collected before opening, or after restoration', () => {
    const layout = new Layout(),
      a = mountDrawer(layout, 0, 0, 0, sign > 0 ? 0 : Math.PI, new Group(), item)
    a.out = true
    assert.ok(!canTake(a, stage))
    const body = { x: 0, y: 0, z: sign * 0.737 }
    moveDrawer(a, stage, 1, [body])
    assert.ok(!layout.hit(body.x, body.z, 0) && a.stopped && !canTake(a, stage))
    body.z = sign * 1.3
    moveDrawer(a, stage, 1, [body])
    assert.ok(a.pickup.visible && canTake(a, stage))
    assert.ok(layout.hit(0, sign * 0.96, 0))
    layout.move(body, 0, -sign)
    assert.ok(sign * body.z > 1.08)
    moveDrawer(a, stage + 1, 0.1, [])
    assert.ok(!canTake(a, stage + 1) && !a.pickup.visible)
    a.out = false
    moveDrawer(a, stage + 1, 1, [])
    assert.ok(!layout.hit(0, sign * 0.96, 0))
  })
}
