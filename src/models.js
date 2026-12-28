import * as T from 'three'
import { mat, group, orb, rod, patch, freeze, rand, pi } from './mesh.js'
import human from './models/human.js'
import chairs from './models/chair.js'
import sofas from './models/settee.js'

const cache = new Map()
function read(part) {
  if (cache.has(part)) return cache.get(part)
  const [, count, uv, encoded] = part
  const bytes = Uint8Array.from(atob(encoded), (c) => c.charCodeAt(0))
  let k = 0
  const vector = (n, signed, scale) => {
    const raw = new DataView(bytes.buffer, k),
      out = new Float32Array(count * n)
    for (let i = 0; i < out.length; i++)
      out[i] = (signed ? raw.getInt8(i) : raw.getInt16(i * 2, true)) / scale
    k += out.length * (signed ? 1 : 2)
    return new T.BufferAttribute(out, n)
  }
  const g = new T.BufferGeometry()
  g.setAttribute('position', vector(3, false, 10000))
  g.setAttribute(
    'uv',
    uv ? vector(2, false, 4096) : new T.BufferAttribute(new Float32Array(count * 2), 2),
  )
  if (uv) g.setAttribute('normal', vector(3, true, 127))
  g.setIndex(new T.BufferAttribute(new Uint16Array(bytes.slice(k).buffer), 1))
  if (!uv) g.computeVertexNormals()
  cache.set(part, g)
  return g
}
function paint(g, color, index = -1, metal = 0) {
  const n = g.attributes.position.count
  const rgb = new Float32Array(n * 3),
    s = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) {
    rgb.set([(color >> 16) / 255, ((color >> 8) & 255) / 255, (color & 255) / 255], 3 * i)
    s.set([index, 0, metal], 3 * i)
  }
  g.setAttribute('pigment', new T.BufferAttribute(rgb, 3))
  g.setAttribute('surface', new T.BufferAttribute(s, 3))
  return g
}
export function upholstery(parent, sofa = false) {
  for (const part of sofa ? sofas : chairs) {
    const metal = /metal|feet/.test(part[0])
    const fabric = part[0].includes('fabric')
    let g = read(part).clone()
    if (!sofa) {
      const p = g.attributes.position
      for (let i = 0; i < p.count; i++) {
        const y = p.getY(i),
          z = p.getZ(i)
        p.setY(i, y + Math.max(0, y - 0.48) * 1.32 * T.MathUtils.smoothstep(-z, 0.035, 0.149))
      }
    }
    paint(
      g,
      metal ? 0xa58055 : fabric ? (sofa ? 0x658383 : 0xbd7662) : 0x8e6040,
      metal ? -1 : fabric ? 14 : 2,
      metal ? 0.83 : 0.09,
    )
    parent.add(new T.Mesh(g, mat))
  }
}
export function makeBone(parent, x = 0, y = 0, z = 0) {
  const b = new T.Bone()
  b.position.set(x, y, z)
  parent.add(b)
  return b
}
export function fingers(p, sign, len) {
  const palm = makeBone(p, 0, -len, 0)
  // The palm, thumb and the four knuckles each have different turning radii.
  // Cache both poses rather than reskinning every finger during a drive.
  const variants = [0, 1].map((grip) => {
    const g = paint(read(human[1]).clone(), 0xa77559, -1, 0.12)
    const pos = g.attributes.position
    for (let j = 0; j < pos.count; j++) {
      let x = pos.getX(j),
        y = pos.getY(j),
        z = pos.getZ(j)
      const thumb = T.MathUtils.smoothstep(z, 0.041, 0.063)
      const hinge = -0.087 + Math.max(0, -z) * 0.25
      const d = Math.max(0, hinge - y)
      const theta = Math.min(1.46, d * (grip ? 18 : 3.3)) * (1 - thumb)
      pos.setXYZ(
        j,
        x * Math.cos(theta) - d * Math.sin(theta) + thumb * 0.021 * grip,
        y + d * (1 - Math.cos(theta)) - x * Math.sin(theta),
        z * (1 - thumb * 0.38 * grip),
      )
    }
    g.computeVertexNormals()
    const pose = group(palm)
    pose.add(new T.Mesh(g, mat))
    pose.visible = !grip
    return freeze(pose)
  })
  palm.userData.grip = (on) => {
    variants[0].visible = !on
    variants[1].visible = on
  }
  palm.scale.x = sign
  return palm
}
export function likeness(body, head) {
  // Skin weights make the upper neck rotate with the skull and leave the
  // clavicle edge rooted inside the collar. The shader deforms brows and jaw.
  const g = paint(read(human[0]).clone(), 0xfff3e8, 10)
  const { position: p, uv, surface } = g.attributes
  const weight = new Float32Array(p.count * 4),
    bone = new Uint16Array(p.count * 4)
  for (let j = 0; j < p.count; j++) {
    let x = p.getX(j),
      y = p.getY(j),
      z = p.getZ(j)
    const f = T.MathUtils.smoothstep(y + 0.55 * (z - 0.035), -0.135, -0.045)
    weight.set([1 - f, f, 0, 0], 4 * j)
    bone.set([0, 1, 0, 0], 4 * j)
    const v = 0.604 + (y - 0.0407) * 5.5
    uv.setXY(j, 0.5 + x * 5.58, v)
    const blend =
      T.MathUtils.smoothstep(z, 0.028, 0.067) *
      T.MathUtils.smoothstep(y, -0.097, -0.069) *
      (1 - 0.91 * T.MathUtils.smoothstep(Math.abs(x), 0.065, 0.081))
    surface.setZ(j, 1 - blend)
  }
  g.translate(head.position.x, head.position.y, head.position.z)
  g.setAttribute('skinWeight', new T.BufferAttribute(weight, 4))
  g.setAttribute('skinIndex', new T.BufferAttribute(bone, 4))
  const mesh = new T.SkinnedMesh(g, mat)
  mesh.userData.baked = true
  mesh.frustumCulled = false
  body.parent.add(mesh)
  body.parent.updateMatrixWorld(true)
  const skeleton = new T.Skeleton([body, head])
  // Vertex positions are in the spine's bind space.
  g.translate(0, body.position.y, 0)
  mesh.bind(skeleton)
  const eyes = []
  for (let i of [-1, 1]) {
    let eye = group(head, i * 0.0309, 0.0402, 0.0871)
    orb(eye, 0, 0, 0, 0.0134, 0.0108, 0.0136, 0x8c8175, 18)
    orb(eye, 0, 0, 0.0122, 0.0058, 0.0059, 0.0021, 0x362620, 16)
    orb(eye, 0, 0, 0.0141, 0.0032, 0.0033, 0.0009, 0x100d0b)
    orb(eye, -0.0017, 0.002, 0.0149, 0.001, 0.001, 0.00055, [0xbbc5c6, -1, 0.36])
    eyes.push(freeze(eye))
  }
  const hair = group(head)
  const tau = pi * 2
  function wave(a, v, d) {
    let k = v * (1.58 - 0.785 * Math.cos(a) + 0.074 * Math.sin(5 * a) + 0.05 * Math.cos(8 * a)),
      f = Math.sin(k)
    return [
      (d + 0.09) * Math.sin(a) * f - 0.006 * (1 - v),
      0.048 + (0.109 + d) * Math.cos(k),
      0.003 + (0.108 + d) * Math.cos(a) * f,
    ]
  }
  patch(hair, 0x191515, 48, 18, (u, v) => wave(tau * u, v, 0.002))
  for (let i = 0; i < 165; i++) {
    const a = tau * rand(),
      width = 0.09 + 0.26 * rand(),
      reach = 0.91 + rand() * 0.21,
      bend = rand() * 0.15 + 0.31
    patch(hair, [0x26211f, 0x181414, 0x2a211d, 0x211c1a][i % 4], 3, 9, (u, v) => {
      let ang = a + (u - 0.5) * width * (1 - v * v) + bend * (1 - v) + 0.036 * Math.sin(v * 9 + i)
      let t = 0.2 + 0.8 * v
      return wave(
        ang,
        t * reach,
        0.001 + 0.012 * Math.sin(pi * v) * Math.sin(pi * u) + 0.002 * Math.cos(i),
      )
    })
  }
  for (const i of [-1, 1]) {
    for (let j = 0; j < 12; j++) {
      let z = 0.022 + j * 0.002
      rod(
        hair,
        [i * 0.074, 0.084, z],
        [i * (0.069 + rand() * 0.005), 0.015 + rand() * 0.019, z + 0.005],
        0.004,
        0x281e19,
        0.001,
      )
    }
  }
  freeze(hair)
  hair.userData.eyes = eyes
  return hair
}
