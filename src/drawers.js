import { box, group, ring, rod, tube, freeze, gold, oak, pi } from './mesh.js'

const travel = 0.44
const brass = [0xe8b55d, -1, 0.24, 0.58]
const ivory = [0xf8eaca, -1, 0.18, 0.24]

// Model the loose contents separately from the runners. They leave the scene at
// pickup, including after restoring a save where the fuse is already installed.
export function contents(slide, item) {
  const object = group(slide, 0, 0.776, 0.16)
  object.rotation.y = item === 'key' ? -0.27 : 0.23
  if (item === 'key') {
    const letter = group(object)
    letter.rotation.y = 0.29
    box(letter, 0, 0.003, 0, 0.309, 0.006, 0.198, [0xffebb6, 0])
    for (let i = 0; i < 6; i++) {
      const w = 0.176 + Math.sin(i * 3.8) * 0.048
      box(letter, 0.111 - w / 2, 0.0063, -0.052 + i * 0.017, w, 0.0005, 0.003, 0x66422c)
    }
    tube(letter, 0.121, 0.011, 0.055, 0.021, 0.01, [0x982c1b, -1, 0.16], 0.022, 14)
    const bow = group(object, 0.063, 0.017, 0)
    for (const dz of [-0.018, 0.018]) {
      ring(bow, 0, 0, dz, 0.031, 0.007, brass).rotation.x = pi / 2
    }
    ring(bow, 0.032, 0, 0, 0.023, 0.007, brass).rotation.x = pi / 2
    for (const x of [-0.037, -0.05, -0.146]) rod(bow, [x, 0, 0], [x - 0.009, 0, 0], 0.013, brass)
    rod(bow, [-0.173, 0, 0], [-0.021, 0, 0], 0.009, brass)
    for (let j = 0; j < 3; j++)
      box(bow, -0.166 + 0.015 * j, 0, 0.017, 0.01, 0.013, j === 1 ? 0.024 : 0.042, brass)
  } else if (item === 'battery') {
    for (let j of [-1, 1]) {
      const z = j * 0.038
      rod(object, [-0.09, 0.033, z], [0.09, 0.033, z], 0.032, [0x342f22, -1, 0, 0.46])
      rod(object, [0.04, 0.033, z], [0.08, 0.033, z], 0.033, brass)
      rod(object, [0.09, 0.033, z], [0.099, 0.033, z], 0.012, ivory)
    }
  } else if (item === 'locket') {
    tube(object, 0, 0.021, 0, 0.073, 0.028, brass, 0.073, 20)
    ring(object, 0, 0.041, 0, 0.05, 0.009, ivory).rotation.x = pi / 2
    ring(object, 0.088, 0.022, 0, 0.023, 0.008, brass).rotation.x = pi / 2
  } else if (item === 'receipt' || item === 'photograph') {
    box(object, 0, 0.008, 0, 0.25, 0.012, 0.235, ivory)
    box(object, 0, 0.017, 0, 0.223, 0.202, 0.003, [
      0xe6c6a9,
      item === 'receipt' ? 0 : 9,
    ]).rotation.x = -pi / 2
  } else if (item === 'fuse') {
    const barrel = (x, w, r, m) =>
      rod(object, [x - w / 2, 0.036, 0], [x + w / 2, 0.036, 0], r, m, r, 18)
    barrel(0, 0.188, 0.029, ivory)
    for (let i = -3; i <= 3; i++) barrel(0.017 * i, 0.011, 0.032, ivory)
    for (const end of [-1, 1]) {
      barrel(end * 0.085, 0.042, 0.036, brass)
      barrel(end * 0.068, 0.003, 0.037, oak)
      barrel(end * 0.11, 0.011, 0.019, gold)
    }
    rod(object, [-0.085, 0.064, 0.016], [0.085, 0.064, 0.016], 0.002, [0xc26f38, -1, 0.04, 0.4])
  }
  return freeze(object)
}

export function mountDrawer(layout, level, x, z, angle, slide, item) {
  const direction = Math.cos(angle)
  // Index the entire swept bounds once, then narrow the collider with the slide.
  const block = layout.add(level, x, z + (direction * travel) / 2, 1.68, 0.82 + travel, 'low')
  const edge = direction > 0 ? 'maxZ' : 'minZ'
  const face = z + direction * 0.41
  const pickup = item ? contents(slide, item) : null
  if (pickup) pickup.visible = false
  block[edge] = face
  return { item, slide, block, face, direction, edge, pickup }
}

export function available(a, stage) {
  if (a.taken) return false
  if (['battery', 'locket', 'receipt', 'photograph'].includes(a.item)) return true
  return (a.item === 'key' && stage === 7) || (a.item === 'fuse' && stage === 2)
}
export function canTake(a, stage) {
  return a.out && a.slide.position.z >= 0.25 && available(a, stage)
}
export function moveDrawer(a, stage, dt, bodies) {
  const { block, face, direction, slide, pickup } = a
  if (!a.out && !slide.position.z && !pickup?.visible && !a.stopped) return
  let limit = a.out ? travel : 0
  for (const body of bodies) {
    if (
      Math.abs(body.y - block.l * 3.6) > 0.35 ||
      body.x < block.minX - 0.24 ||
      body.x > block.maxX + 0.24
    )
      continue
    const gap = (body.z - face) * direction
    if (gap >= 0) limit = Math.min(limit, Math.max(0, gap - 0.24))
  }
  const step = slide.position.z + (limit - slide.position.z) * Math.min(1, dt * 10)
  const d = (slide.position.z = Math.abs(limit - step) < 0.0001 ? limit : step)
  block[a.edge] = face + direction * d
  a.stopped = a.out && limit < 0.25
  if (pickup) pickup.visible = available(a, stage) && d > 0.01
}
