import { Frustum, Matrix4 } from 'three'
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

export function occluded(eye, b) {
  // The villa facade is solid except for the entrance. Leave porch,
  // shutters, and anything that straddles the wall in the draw list.
  const inside = b.min.x > -11.33 && b.max.x < 11.33 && b.min.z > -9 && b.max.z < 8.86
  const viewerInside = Math.abs(eye.x) < 11.32 && eye.z < 8.86 && eye.z > -9
  if ((eye.z > 9.16 && inside && b.max.y < 10.55) || (viewerInside && b.min.z > 9.16)) {
    if (misses(eye, b, 'z', 9, 'x', -1, 1) || misses(eye, b, 'z', 9, 'y', 0, 2.57)) return true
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
  // one of the three doors on that side. Never assume a door is shut.
  const level = Math.floor(eye.y / H)
  if ((level !== 0 && level !== 1) || b.min.y < level * H || b.max.y > (level + 1) * H) return false
  for (const wall of [-3.4, 3.4]) {
    if (!((eye.x < wall && b.min.x > wall) || (eye.x > wall && b.max.x < wall))) continue
    if (
      misses(eye, b, 'x', wall, 'y', level * H, level * H + 2.57) ||
      [-6, -0.5, 5.5].every((z) => misses(eye, b, 'x', wall, 'z', z - 0.81, z + 0.81))
    )
      return true
  }
  return false
}

export function visibility(world) {
  const chunks = [...world.geo.children, ...world.shell.children].filter((m) => m.isMesh)
  for (const m of chunks) m.geometry.computeBoundingBox()
  const structure = new Set(world.shell.children)
  const view = new Frustum(),
    matrix = new Matrix4()
  return function cull(camera, mirror = false) {
    camera.updateMatrixWorld()
    view.setFromProjectionMatrix(
      matrix.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse),
    )
    const eye = camera.position,
      indoor = eye.z < 8.5 && Math.abs(eye.x) < 11.35
    for (const m of chunks) {
      const b = m.geometry.boundingBox
      // A room above a stair is visible up to two storeys away. Structural
      // slabs must terminate those rays even when detail batches are culled.
      if (structure.has(m)) {
        m.visible = mirror || view.intersectsBox(b)
        continue
      }
      m.visible =
        (mirror || view.intersectsBox(b)) &&
        !(indoor && b.min.y > eye.y + 7.25) &&
        !(b.max.y < (indoor ? eye.y - 7.25 : Math.min(-0.2, eye.y - 7.25))) &&
        !(b.min.z > 28 && b.min.z > eye.z + 63) &&
        !(eye.z > 41 && b.max.z < 8.5) &&
        (mirror || !occluded(eye, b))
    }
  }
}
