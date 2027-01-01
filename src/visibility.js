import { Box3, Frustum, Matrix4, Vector3 } from 'three'
import { flights, H, stairHalf, run } from './navigation.js'

// Project an entire box onto an opening. A convex projection entirely
// outside one edge cannot intersect the hole. Keep ambiguous boxes.
function misses(eye, b, depth, cut, axis, low, high) {
  const scale = cut - eye[depth]
  const near = scale / (b.min[depth] - eye[depth])
  const far = scale / (b.max[depth] - eye[depth])
  const l = b.min[axis] - eye[axis],
    r = b.max[axis] - eye[axis]
  return (
    eye[axis] + Math.max(near * r, far * r) < low - 0.06 ||
    eye[axis] + Math.min(near * l, far * l) > high + 0.06
  )
}

// A viewer inside a wing must see through its own exit before the
// destination's doors can matter. The east ground-floor rooms connect
// internally, so keep all three exits there. The reflected eye starts
// behind a wall. Classify that view by the pane and project from the eye.
export function exitBlocked(eye, b, portals, origin = eye) {
  const room = Math.floor(origin.y / H)
  if (
    room < 0 ||
    room > 1 ||
    Math.abs(origin.x) < 3.53 ||
    Math.abs(origin.x) > 11.29 ||
    Math.abs(origin.z) > 8.86
  )
    return false
  const east = origin.x > 0
  const wall = east ? 3.4 : -3.4
  const back = origin.z < -3.1
  const front = origin.z > 2.1
  const middle = origin.z > -2.9 && origin.z < 1.9
  if (!back && !front && !middle) return false
  const single = !east || room === 1
  if (east ? b.min.x > wall : b.max.x < wall) {
    // The wings have solid floors, no stair opening and no rear exit.
    if (b.max.y < room * H - 0.1 || b.min.y > (room + 1) * H - 0.12) return true
    if (!single) return false
    return (
      (back && b.min.z > -2.95) ||
      (front && b.max.z < 1.95) ||
      (middle && (b.min.z > 2.05 || b.max.z < -3.05))
    )
  }
  if (east ? b.max.x >= wall : b.min.x <= wall) return false
  if (misses(eye, b, 'x', wall, 'y', room * H, room * H + 2.2)) return true
  const doors = portals.get(wall + room * 10)
  if (doors?.length !== 3) return false
  for (const d of doors) {
    if (single && (back ? d.z > -3 : front ? d.z < 2 : d.z < -3 || d.z > 2)) continue
    if (shut(d)) continue
    if (!misses(eye, b, 'x', wall, 'z', d.z - d.w / 2, d.z + d.w / 2)) return false
  }
  return true
}

// The target state changes before the leaf moves. A blocked or reversed
// swing can leave a visible gap even when the target is closed.
export const shut = (door) => !!door && !door.open && !door.motion && Math.abs(door.angle) < 0.0001

export function occluded(eye, b, portals, entry) {
  // The villa facade is solid except for the entrance. Leave porch,
  // shutters, and anything that straddles the wall in the draw list.
  const inside = b.min.x > -11.39 && b.max.x < 11.39 && b.min.z > -9 && b.max.z < 8.99
  const viewerInside =
    Math.abs(eye.x) < 11.32 && eye.z < 8.86 && eye.z > -9 && eye.y > -3.64 && eye.y < 10.6
  if ((eye.z > 9.16 && inside && b.max.y < 10.76) || (viewerInside && b.min.z > 9.16)) {
    if (shut(entry)) return true
    if (misses(eye, b, 'z', 9, 'x', -0.76, 0.76) || misses(eye, b, 'z', 9, 'y', 0, 2.42))
      return true
  }
  if (!inside || !viewerInside) return false
  for (const f of flights) {
    const y = H * (f.l + 1) - 0.08
    if ((eye.y < y && b.min.y > y) || (eye.y > y && b.max.y < y)) {
      if (
        misses(eye, b, 'y', y, 'x', f.x - stairHalf, f.x + stairHalf) ||
        misses(eye, b, 'y', y, 'z', -run, run)
      )
        return true
    }
  }
  // All access between the hall and the two wings passes through
  // one of the three doors on that side. A moving leaf always counts as open.
  // Include objects sunk a few centimetres into the floor finish.
  // Only the hall contains stairs. To see into a wing on another
  // floor a ray must still cross that wing's own door at the sill height.
  const level = Math.floor((b.min.y + 0.13) / H)
  if (
    (level !== 0 && level !== 1) ||
    b.min.y < level * H - 0.13 ||
    b.max.y > (level + 1) * H - 0.06
  )
    return false
  for (const wall of [-3.4, 3.4]) {
    // Only use this test on the destination wing. A viewer in the
    // opposite wing can see through two different passages.
    if (wall < 0 ? b.max.x >= wall : b.min.x <= wall) continue
    if (!((eye.x < wall && b.min.x > wall) || (eye.x > wall && b.max.x < wall))) continue
    const doors = portals?.get(wall + level * 10)
    if (misses(eye, b, 'x', wall, 'y', level * H, level * H + 2.2)) return true
    if (doors?.length === 3) {
      if (
        doors.every(
          (d) =>
            // The west rooms and upstairs east rooms have no internal
            // connecting doors. A neighbouring open leaf cannot reveal them.
            ((wall < 0 || level === 1) &&
              ((b.max.z < -3 && d.z > -3) ||
                (b.min.z > 2 && d.z < 2) ||
                (b.min.z > -3 && b.max.z < 2 && (d.z < -3 || d.z > 2)))) ||
            shut(d) ||
            misses(eye, b, 'x', wall, 'z', d.z - d.w * 0.5, d.z + d.w * 0.5),
        )
      )
        return true
    } else if ([-6, -0.5, 5.5].every((z) => misses(eye, b, 'x', wall, 'z', z - 0.57, z + 0.57)))
      return true
  }
  return false
}

export function visibility(world) {
  const chunks = [...world.geo.children, ...world.shell.children].filter((m) => m.isMesh)
  for (const m of chunks) m.geometry.computeBoundingBox()
  const structure = new Set(world.shell.children)
  const entry = world.layout.doors.find((d) => d.id === 'entry')
  const portals = new Map()
  const mounts = new Map()
  // Cache the complete travel of fixed rails. Only change visibility at the
  // mount so a hidden pickup cannot reappear when the frustum changes.
  function fixture(node, margin = 0) {
    if (!node || mounts.has(node)) return
    const box = new Box3().setFromObject(node)
    if (!box.isEmpty()) mounts.set(node, box.expandByScalar(margin))
  }
  for (const d of world.layout.doors) {
    if (d.a && d.id === 'door') {
      const k = d.x + d.block.l * 10
      if (!portals.has(k)) portals.set(k, [])
      portals.get(k).push(d)
    }
    if (d.id === 'gate') continue
    const centre = new Vector3(d.x, d.block.l * H + d.h / 2, d.z)
    const extent = d.w + 0.18
    mounts.set(
      d.leaf.parent,
      new Box3().setFromCenterAndSize(
        centre,
        new Vector3(
          2 * (d.a ? extent : d.w * 0.56 + 0.14),
          d.h + 0.08,
          2 * (d.a ? d.w * 0.56 + 0.14 : extent),
        ),
      ),
    )
  }
  for (const a of world.items) {
    if (a.slide) fixture(a.slide.parent, 0.46)
    if (a.lever) fixture(a.lever, 0.035)
    if (a.inset) fixture(a.inset, 0.44)
    if (a.track) fixture(a.track.parent, a.fridge ? a.width + 0.15 : 0.04)
  }
  for (const panel of world.fabrics) {
    const range = panel.range.clone()
    range.expandByVector(new Vector3(0.19, 0.2, 0.56))
    mounts.set(panel.root, range)
  }
  for (const d of world.drapes) {
    const box = new Box3().setFromObject(d.mesh.parent)
    box.expandByVector(new Vector3(0.18, 0.03, 0.18))
    const away = new Vector3(0, 0.25, 1.1).applyQuaternion(d.mesh.parent.quaternion)
    box.union(box.clone().translate(away))
    mounts.set(d.mesh.parent, box)
  }
  for (const f of world.frames) {
    const box = new Box3().setFromObject(f.mesh).expandByScalar(0.035)
    box.min.y = f.block.l * H - 0.03
    mounts.set(f.mesh, box)
  }
  const moving = new Box3()
  let pane
  const hidden = (eye, b) =>
    exitBlocked(eye, b, portals, pane) || (!pane && occluded(eye, b, portals, entry))
  const visible = (eye, b) => view.intersectsBox(b) && !hidden(eye, b)
  const view = new Frustum(),
    matrix = new Matrix4()
  return function cull(camera, surface) {
    pane = surface
    camera.updateMatrixWorld()
    view.setFromProjectionMatrix(
      matrix.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse),
    )
    const eye = camera.position,
      indoor = eye.z < 8.5 && Math.abs(eye.x) < 11.35
    for (const { rail, near, far, box } of world.rails) {
      rail.visible = visible(eye, box)
      if (rail.visible) rail.geometry = box.distanceToPoint(eye) > 6.4 ? far : near
    }
    for (const [root, b] of mounts) root.visible = visible(eye, b)
    for (const { root, collider: b, level } of world.bodies) {
      moving.min.set(b.minX - 0.15, level * H - 0.04, b.minZ - 0.15)
      moving.max.set(b.maxX + 0.15, level * H + 1.74, b.maxZ + 0.15)
      root.visible = visible(eye, moving)
    }
    for (const m of chunks) {
      const b = m.geometry.boundingBox
      // A room above a stair is visible up to two storeys away. Structural
      // slabs must terminate those rays even when detail batches are culled.
      if (structure.has(m)) {
        m.visible = view.intersectsBox(b)
        continue
      }
      m.visible =
        view.intersectsBox(b) &&
        !(indoor && b.min.y > eye.y + 7.25) &&
        !(b.max.y < (indoor ? eye.y - 7.25 : Math.min(-0.2, eye.y - 7.25))) &&
        !(b.min.z > 28 && b.min.z > eye.z + 63) &&
        !(eye.z > 41 && b.max.z < 8.5) &&
        !hidden(eye, b)
    }
  }
}
