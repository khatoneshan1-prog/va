import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Scene, Raycaster, Vector3, Box3 } from 'three'
import { villa } from '../src/world.js'
import { flights, H, run, elevation } from '../src/navigation.js'
import { panelDistance, restoreDoor, doorAim } from '../src/doors.js'
const w = villa(new Scene())
w.scene.updateMatrixWorld(true)
const up = new Vector3(0, 1, 0)
const origin = (x, y, z) => new Vector3(x, y, z)
function roof(x, y, z) {
  const ray = new Raycaster(origin(x, y + 0.21, z), up, 0, 10.8)
  return ray.intersectObjects(w.shell.children)[0]?.point.y - y
}
test('Continuous shell over all floors, independent of decorative batch culling', () => {
  for (let l = -1; l <= 2; l++)
    for (let x = -11; x <= 11; x += 0.49)
      for (let z = -8.65; z <= 8.65; z += 0.42) {
        if (w.layout.hit(x, z, l * H, 0.02)) continue
        let h = roof(x, l * H, z)
        assert.ok(h > 2.18 && h <= 7.21, JSON.stringify({ l, x, z, h }))
      }
})
test('All twenty rises have full standing clearance and the attic has a clear level landing', () => {
  for (let { x, l } of flights)
    for (let j = 0; j <= 40; j++) {
      let z = run * (1 - j / 20),
        y = elevation(x, z, l * H)
      for (let dx of [-0.47, 0, 0.47]) {
        assert.ok(roof(x + dx, y, z) > 2.17, [x, y, z])
        const hit = new Raycaster(origin(x + dx, y + 0.22, z), up, 0, 2.0).intersectObjects(
          w.geo.children,
        )[0]
        assert.ok(!hit, JSON.stringify({ x, y, z, at: hit?.point }))
      }
    }
  const d = w.layout.doors.find((d) => d.id === 'attic')
  assert.ok(d.z - run >= d.w)
})
test('Frames have backing walls, physical bounds and no overlap with passage openings', () => {
  for (const f of w.frames) {
    const u = Math.sin(f.a),
      v = Math.cos(f.a)
    for (const s of [-1, 0, 1]) {
      let pos = origin(f.x + s * f.width * 0.48 * v, f.y, f.z - s * f.width * 0.48 * u)
      let hit = new Raycaster(pos, origin(-u, 0, -v), 0, 0.14).intersectObjects(w.shell.children)
      assert.ok(hit.length, JSON.stringify(pos))
      assert.ok(w.layout.hit(pos.x, pos.z, f.block.l * H, 0.03))
    }
  }
  for (const z of [-3, 2]) {
    const ray = new Raycaster(origin(9.27, 0.56, z + 1), origin(0, 0, -1), 0, 2)
    assert.equal(ray.intersectObjects(w.geo.children).length, 0)
  }
})
test('A reticle through an open doorway cannot select the absent panel', () => {
  for (let d of w.layout.doors) {
    let n = origin(Math.sin(d.a), 0, Math.cos(d.a))
    let p = origin(d.x, d.y, d.z).addScaledVector(n, 0.64)
    restoreDoor(d, false)
    assert.ok(Number.isFinite(panelDistance(d, p, n.clone().negate())))
    restoreDoor(d, true)
    assert.equal(panelDistance(d, p, n.clone().negate()), Infinity)
    const t = doorAim(d, 0.45)
    assert.ok(Number.isFinite(panelDistance(d, p, origin(t.x, t.y, t.z).sub(p).normalize())))
  }
})
test('Swept doors do not pass through furniture or framed pictures on either permitted swing', () => {
  for (const d of w.layout.doors) {
    const before = d.angle
    for (const sign of d.fixedSign ? [d.fixedSign] : [-1, 1]) {
      for (let i = 0; i < 33; i++) {
        d.angle = (sign * i * Math.PI * 0.506) / 32
        for (const twin of d.twin ? [true, false] : [false]) {
          for (let j = 0; j <= 32; j++) {
            const { x, z } = doorAim(d, j / 32, twin)
            const b = w.layout.walls.find(
              (b) =>
                b.l === d.block.l &&
                ['low', 'tall', 'frame'].includes(b.kind) &&
                x > b.minX - 0.053 &&
                x < b.maxX + 0.053 &&
                z > b.minZ - 0.053 &&
                z < b.maxZ + 0.053,
            )
            assert.ok(!b, JSON.stringify({ name: d.id, hinge: [d.x, d.z], x, z, b }))
          }
        }
      }
    }
    d.angle = before
  }
})

test('Passenger can see the attic lamp throughout the last glance before it goes dark', () => {
  const centre = w.litWindow.position
  for (const t of [19.25, 20, 20.75, 21.5, 22.1, 22.48]) {
    const z = 25 + 95 * (1 - t / 27) ** 1.326
    const p = origin(-1.395 + Math.sin(z * 0.09) * 0.15, 1.2, z - 0.093)
    const ray = new Raycaster(p, centre.clone().sub(p).normalize(), 0, p.distanceTo(centre))
    assert.ok(ray.intersectObject(w.litWindow).length)
    const hit = ray.intersectObjects([w.shell, w.geo, ...w.layout.doors.map((d) => d.leaf)])
    // The thin glazing bars stand just in front of the light.
    assert.ok(!hit.length || hit[0].point.distanceTo(centre) < 0.15)
  }
})
test('Hall lights are above head height and bathroom fixtures have physical bounds', () => {
  for (const y of [0, H]) {
    assert.ok(w.layout.hit(-5.08, 1.63, y, 0.02))
    assert.ok(w.layout.hit(-7.23, 1.79, y, 0.02))
    for (const x of [-0.59, 0, 0.59]) {
      const hits = new Raycaster(origin(x, y + 0.11, 5.5), up, 0, 3.44).intersectObjects(
        w.geo.children,
      )
      assert.ok(hits.some((h) => h.point.y <= y + 2.84))
      assert.ok(hits.every((h) => h.point.y > y + 2.18))
    }
  }
})
test('Every point of the moving pantry door and handle stays within the cabinet footprint', () => {
  const a = w.items.find((o) => o.cupboard)
  const box = new Box3()
  for (const open of [true, false]) {
    a.out = open
    for (let i = 0; i < 50; i++) {
      a.movePanel(1 / 30)
      box.setFromObject(a.cupboard, true)
      for (const axis of ['X', 'Z']) {
        assert.ok(box.min[axis.toLowerCase()] >= a.block['min' + axis])
        assert.ok(box.max[axis.toLowerCase()] <= a.block['max' + axis])
      }
    }
    assert.equal(box.getCenter(new Vector3()).x < a.x, open)
    assert.ok(!w.layout.hit(7.51, 0.2, 0))
  }
})
test('The kitchen drain is below the counter, clear of the sill and worktop', () => {
  const sink = new Raycaster(origin(8, 1.49, -8.283), new Vector3(0, -1, 0), 0, 0.79)
  const hits = sink.intersectObjects(w.geo.children)
  assert.ok(hits.length)
  assert.ok(hits[0].point.y < 0.83 && hits[0].point.y > 0.79)
  assert.ok(w.layout.hit(11.18, -6.475, 0, 0.01))
  assert.ok(!w.layout.hit(8, -7.13, 0))
})
test('Both tripod footprints sit on their cases and clear the table edges', () => {
  const rigs = w.items.filter((a) => a.rig)
  assert.equal(rigs.length, 2)
  for (const { rig, block } of rigs) {
    const { min, max } = new Box3().setFromObject(rig, true)
    assert.ok(min.y >= 1.118 && min.y < 1.122)
    assert.ok(min.x > block.minX && max.x < block.maxX)
    assert.ok(min.z > block.minZ && max.z < block.maxZ)
  }
})
test('No hidden wall caps coplanar with boards at the kitchen approach or attic', () => {
  const down = new Vector3(0, -1, 0)
  for (const [x, y, z] of [
    [0.415, 0, 5.185],
    [6.852, 0, 5.155],
    [3.395, 7.2, 3.83],
    [6.31, 7.2, -2.985],
    [7.81, 7.2, 2.053],
    [3.37, 7.2, 5.531],
  ]) {
    const hits = new Raycaster(origin(x, y + 0.04, z), down, 0, 0.063).intersectObjects(
      w.shell.children,
    )
    assert.equal(hits.length, 1, JSON.stringify([x, y, z]))
    assert.ok(Math.abs(hits[0].point.y - y) < 0.00001)
  }
})

import { actor } from '../src/actors.js'
test("The Witness's crown clears the attic floor and all three flights during a hunt", () => {
  const stalker = actor(new Scene(), true)
  let height = 0
  // Use the animated meshes including the torn veil and trailing strips.
  // Cover different breathing phases and transitions into and out of a chase.
  for (const behavior of ['observing', 'stalking', 'watching', 'chasing', 'attacking']) {
    for (let frame = 0; frame < 48; frame++) {
      const speed = behavior === 'chasing' ? 4.6 : behavior === 'stalking' ? 1.8 : 0
      stalker.phase += speed / 24
      stalker.animate(frame / 12, 1 / 12, speed, false, 0, behavior)
      stalker.root.updateMatrixWorld(true)
      height = Math.max(height, new Box3().setFromObject(stalker.head, true).max.y)
    }
  }
  assert.ok(height > 1.9 && height < 3.4, 'Crown at ' + height)
  for (const flight of flights) {
    for (let i = 0; i <= 40; i++) {
      const z = run * (1 - i / 20),
        y = elevation(flight.x, z, flight.l * H)
      for (const offset of [-0.39, 0, 0.39]) {
        assert.ok(
          roof(flight.x + offset, y, z) > height,
          JSON.stringify({ height, flight, z, offset }),
        )
      }
    }
  }
})

import { visibility } from '../src/visibility.js'
import { PerspectiveCamera } from 'three'

test('The active drawing pass retains a ceiling above every stairwell even from a crouch', () => {
  const camera = new PerspectiveCamera(69, 2.2, 0.04, 92)
  const cull = visibility(w)
  for (const {x, l} of flights) {
    for (const height of [.96, 1.605]) for (const dx of [-.38, 0, .38]) {
      camera.position.set(x+dx, l*H+height, 3.12)
      camera.lookAt(x, (l+2)*H, -.45)
      cull(camera)
      const ray = new Raycaster(camera.position, camera.getWorldDirection(new Vector3()))
      const first=ray.intersectObjects(w.shell.children.filter(m=>m.visible))[0]
      assert.ok(first && first.point.y > (l+1)*H && first.point.y < (l+2)*H, [l,dx,height,first?.point.y])
    }
  }
})
test('Picture surrounds stand clear of tall furniture and wardrobe cornices',()=>{
  for(const {block:f} of w.frames)for(const b of w.layout.walls){
    if(b.kind !== 'tall' || f.l!==b.l) continue
    assert.ok(Math.max(f.minX-b.maxX,b.minX-f.maxX,f.minZ-b.maxZ,b.minZ-f.maxZ)>.065,JSON.stringify({f,b}))
  }
})

test('All stair spindles retain their world bounds with the lower detail profile',()=>{
  const cull=visibility(w)
  const camera=new PerspectiveCamera(75,1.5,0.04,92)
  assert.equal(w.rails.length,6)
  assert.equal(w.rails.reduce((sum,q)=>sum+q.rail.count,0),453)
  const q=w.rails[2]
  assert.equal(q.rail.count,70)
  const entry = w.layout.doors.find((d) => d.id === 'entry')
  const before = [entry.open, entry.sign]
  const look = (x, z) => {
    camera.position.set(x, 1.62, z)
    camera.lookAt(-1.35, 2, 0)
    cull(camera)
    return q.rail.visible
  }
  try {
    restoreDoor(entry, true)
    // The old distant eye at x = -1.35 is behind the solid left jamb.
    // Move onto the centreline to inspect the distant geometry itself.
    assert.equal(look(-1.35, 16), false)
    for (const [x, z, expected] of [[-1.35, 8.75, q.near], [0, 16, q.far]]) {
      assert.equal(look(x, z), true)
      assert.equal(q.rail.geometry, expected)
      q.rail.computeBoundingBox()
      assert.ok(q.box.containsBox(q.rail.boundingBox))
    }
    restoreDoor(entry, false)
    assert.equal(look(0, 16), false)
    assert.equal(look(-1.35, 8.75), true)
    assert.equal(q.rail.geometry, q.near)
  } finally {
    restoreDoor(entry, ...before)
  }
  assert.ok(q.far.index.count*5<q.near.index.count)
})
