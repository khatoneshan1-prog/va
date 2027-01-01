import { BufferGeometry, Float32BufferAttribute, Mesh, DynamicDrawUsage } from 'three'
import { mat } from './mesh.js'

// A burst stays in a single draw call. Each fragment has its own mass, launch
// and friction. Bake the landing positions for sleeping and restored objects.
export function fragments(scene, kind, seed) {
  const glass = kind === 'glass'
  const positions = [],
    colors = [],
    materials = [],
    uv = [],
    indices = [],
    pieces = []
  let state = 1301 + seed * 613
  const rand = () => (state = (state * 16807) % 2147483647) / 2147483647
  const count = glass ? 17 : 13
  for (let i = 0; i < count; i++) {
    const start = positions.length
    const radius = (glass ? 0.016 : 0.021) + rand() * 0.024
    const width = radius * (0.32 + rand() * 0.49)
    const thickness = (glass ? 0.003 : 0.005) * (1 + rand() * 0.6)
    const angle = 2.4 * i + rand() * 0.33
    const dx = Math.cos(angle),
      dz = Math.sin(angle)
    const mass = radius * width * thickness * 2300
    const drag = glass ? 0.37 : 0.57
    const speed = (0.46 + rand() * 0.78) / (1 + 29 * mass)
    const lift = (glass ? 0.49 : 0.33) + rand() * 0.94
    const bounce = glass ? 0.31 : 0.22
    const flight = (2 * lift) / 9.81
    const contact = flight * (1 + bounce)
    const slide = (speed * 0.41) / (9.81 * drag)
    const range = speed * flight + speed * 0.56 * flight * bounce + 0.205 * speed * slide
    const distance = Math.min(range, 0.31)
    const a = angle + rand() * 3
    const shape = [
      [-radius, -width],
      [radius, -width * rand()],
      [radius * (rand() - 0.5), width],
    ]
    for (const [x, z] of shape) {
      const px = x * Math.cos(a) - z * Math.sin(a) + distance * dx
      const pz = x * Math.sin(a) + z * Math.cos(a) + distance * dz
      for (let j = 0; j < 2; j++) {
        positions.push(px, j * thickness * (0.65 + 0.7 * rand()), pz)
        const shade = 0.68 + 0.32 * rand()
        if (glass) colors.push(0.52 * shade, 0.71 * shade, 0.77 * shade)
        else colors.push(shade, 0.89 * shade, 0.68 * shade)
        materials.push(-1, glass ? 0.13 : 0, glass ? 0.68 : 0.06)
        uv.push(x, z)
      }
    }
    const offset = start / 3
    for (const k of [0, 2, 4, 1, 5, 3, 0, 1, 2, 1, 3, 2, 2, 3, 4, 3, 5, 4, 4, 5, 0, 5, 1, 0])
      indices.push(offset + k)
    pieces.push({ start, dx, dz, lift, bounce, speed, flight, contact, slide, distance, range })
  }
  const geo = new BufferGeometry()
  const vertices = new Float32BufferAttribute(positions, 3).setUsage(DynamicDrawUsage)
  geo.setAttribute('position', vertices)
  geo.setAttribute('pigment', new Float32BufferAttribute(colors, 3))
  geo.setAttribute('surface', new Float32BufferAttribute(materials, 3))
  geo.setAttribute('uv', new Float32BufferAttribute(uv, 2))
  geo.setIndex(indices)
  geo.computeVertexNormals()
  geo.computeBoundingSphere()
  geo.boundingSphere.radius += 0.16
  const mesh = new Mesh(geo, mat)
  scene.add(mesh)
  const rest = vertices.array.slice()
  let elapsed = Infinity
  function settle(visible = false) {
    mesh.visible = visible
    if (!Number.isFinite(elapsed)) return
    elapsed = Infinity
    vertices.array.set(rest)
    vertices.needsUpdate = true
  }
  function advance(dt) {
    if (!Number.isFinite(elapsed)) return
    elapsed += dt
    let moving = false
    for (const s of pieces) {
      const { start, flight, contact, speed, slide, distance, range, bounce } = s
      const t = Math.min(elapsed, flight)
      const second = Math.max(0, Math.min(elapsed, contact) - flight)
      const skid = Math.min(slide, Math.max(0, elapsed - contact))
      const gone = (t + 0.56 * second + 0.41 * skid * (1 - (0.5 * skid) / slide)) * speed
      const x = distance * (Math.min(1, gone / range) - 1)
      const y = Math.max(0, t * (s.lift - 4.905 * t) + second * (bounce * s.lift - 4.905 * second))
      if (elapsed < contact + slide) moving = true
      for (let k = start; k < start + 18; k += 3) {
        vertices.array[k] = rest[k] + s.dx * x
        vertices.array[k + 1] = rest[k + 1] + y
        vertices.array[k + 2] = rest[k + 2] + s.dz * x
      }
    }
    vertices.needsUpdate = true
    if (!moving) settle(true)
  }
  function burst() {
    mesh.visible = true
    elapsed = 0
    advance(0)
  }
  mesh.visible = false
  mesh.userData = { advance, settle, burst }
  return mesh
}
