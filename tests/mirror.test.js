import test from 'node:test'
import assert from 'node:assert/strict'
import { Box3, Vector3, PerspectiveCamera, Scene, Group } from 'three'
import { drawReflection, mirrorView, lookingGlass } from '../src/mirror.js'
import { exitBlocked } from '../src/visibility.js'

test('Mirror projection tracks a standing or crouching player even at an oblique angle', () => {
  const virtual = new PerspectiveCamera()
  const pane = new Vector3(-7.72, 1.88, -2.712)
  for (const x of [-10.8, -8.3, -7.72, -4.1])
    for (const y of [0.96, 1.62]) {
      const eye = new Vector3(x, y, -1.45)
      assert.ok(mirrorView(virtual, pane, eye))
      for (const u of [-1, 0, 1])
        for (const v of [-1, 0, 1]) {
          const surface = pane.clone().add(new Vector3(u * 0.476, v * 0.476 * 1.27, 0))
          const q = surface.clone().project(virtual)
          assert.ok(
            Math.abs(q.x + u) < 1e-6 && Math.abs(q.y - v) < 1e-6 && Math.abs(q.z + 1) < 1e-6,
          )
          const behind = surface.clone().lerp(virtual.position, 0.25).project(virtual)
          assert.ok(behind.z < -1)
          const forward = surface.clone().lerp(virtual.position, -1).project(virtual)
          assert.ok(Math.abs(forward.x - q.x) < 1e-6 && Math.abs(forward.y - q.y) < 1e-6)
        }
    }
  assert.equal(mirrorView(virtual, pane, pane), false)
})

test('A mirror-only visitor shares the reflection with the player and never leaks into the main pass', () => {
  const glass = lookingGlass(-7.72, 1.88, -2.712)
  const camera = new PerspectiveCamera()
  camera.position.set(-7.5, 1.6, -1.2)
  const body = new Group(),
    echo = new Group()
  body.visible = echo.visible = false
  const scene = new Scene()
  scene.add(body, echo, glass)
  const world = { camera, scene, self: { root: body }, echo: { root: echo }, inGlass: true }
  const output = {}
  let target = output,
    renders = 0
  const renderer = {
    getRenderTarget: () => target,
    setRenderTarget: (t) => (target = t),
    render: (s, eye) => {
      assert.equal(scene, s)
      assert.equal(eye, glass.camera)
      assert.equal(target, glass.target)
      assert.ok(!glass.visible && body.visible)
      assert.equal(echo.visible, world.inGlass)
      renders++
    },
  }
  for (const tier of [0, 1, 2, 3]) {
    glass.visible = false
    world.inGlass = tier % 2 === 0
    drawReflection(
      world,
      glass,
      renderer,
      (view, origin) => {
        assert.equal(origin, glass.position)
        assert.equal(view, glass.camera)
      },
      tier,
    )
    assert.ok(!body.visible && !echo.visible && glass.visible)
    assert.equal(target, output)
  }
  assert.equal(renders, 4)
})

test('Walls of the occupied wing occlude other floors and rooms until a valid exit is visible', () => {
  const box = (x, y, z) =>
    new Box3(new Vector3(x - 0.1, y - 0.1, z - 0.1), new Vector3(x + 0.1, y + 0.1, z + 0.1))
  const doors = [-6, -0.5, 5.5].map((z) => ({ z, w: 1.08, open: z !== -0.5, angle: 0 }))
  const portals = new Map([
    [-3.4, doors],
    [3.4, doors],
    [13.4, doors],
  ])
  const eye = new Vector3(-7, 1.62, -0.5)
  assert.ok(exitBlocked(eye, box(-8, 1, 6), portals))
  assert.ok(exitBlocked(eye, box(-8, 5, -0.5), portals))
  assert.ok(!exitBlocked(eye, box(-4, 1, -1.5), portals))
  assert.ok(exitBlocked(eye, box(1, 1, -0.5), portals))
  doors[1].motion = { t: 0.1 }
  assert.ok(!exitBlocked(eye, box(1, 1, -0.5), portals))
  assert.ok(exitBlocked(eye, box(1, 1, 7.2), portals))
  const kitchen = new Vector3(7, 1.62, -6)
  assert.ok(!exitBlocked(kitchen, box(8, 1, 4), portals))
  kitchen.y += 3.6
  assert.ok(exitBlocked(kitchen, box(8, 5, 4), portals))
  // Virtual eye is behind the bathroom wall. Use the actual pane as the room of origin.
  assert.ok(
    !exitBlocked(
      new Vector3(-7, 1.62, -5.7),
      box(-7, 1, 1),
      portals,
      new Vector3(-7, 1.88, -2.712),
    ),
  )
})
