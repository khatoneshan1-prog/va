import * as T from 'three'
import { mat, group, orb, patch, freeze, rand, pi } from './mesh.js'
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
export function likeness(body, head, creator = false) {
  // Skin weights make the upper neck rotate with the skull and leave the
  // clavicle edge rooted inside the collar. The shader deforms brows and jaw.
  const g = paint(read(human[0]).clone(), 0xfff3e8, creator ? 10.3 : 10)
  const { position: p, uv, surface, pigment } = g.attributes
  const weight = new Float32Array(p.count * 4),
    bone = new Uint16Array(p.count * 4)
  for (let j = 0; j < p.count; j++) {
    let x = p.getX(j),
      y = p.getY(j),
      z = p.getZ(j)
    if (creator)
      p.setXYZ(
        j,
        x * (1 + 0.084 * Math.max(0, 1 - Math.abs(y + 0.04) * 16)),
        y * 1.035,
        z * (1 + 0.065 * Math.exp(-x * x * 3000)),
      )
    const f = T.MathUtils.smoothstep(y + 0.55 * (z - 0.035), -0.135, -0.045)
    weight.set([1 - f, f, 0, 0], 4 * j)
    bone.set([0, 1, 0, 0], 4 * j)
    const v = 0.604 + (y - 0.0407) * 5.5
    uv.setXY(j, 0.5 + x * 5.58, v)
    // Fade the frontal projection into the cheek before it can stretch
    // around the jaw. Shade the pinna and the hair roots in bind space.
    const smooth = T.MathUtils.smoothstep
    const blend =
      smooth(z, 0.011, 0.069) *
      smooth(y, -0.086, -0.049) *
      (1 - smooth(Math.abs(x), 0.059, 0.078)) *
      smooth(z + Math.min(0, y + 0.004) * 0.54, 0.024, 0.069)
    surface.setZ(j, 1 - blend)
    const ear =
      smooth(Math.abs(x), 0.0755, 0.082) *
      smooth(y, -0.018, 0.001) *
      (1 - smooth(y, 0.043, 0.055)) *
      (1 - smooth(Math.abs(z), 0.012, 0.022))
    const concha = ear * (1 - smooth(Math.abs(x), 0.079, 0.089))
    const roots = smooth(y, 0.011, 0.061) * (1 - smooth(z, 0.022, 0.062)) * (1 - ear)
    const beard =
      smooth(z, 0.004, 0.044) * smooth(y, -0.094, -0.054) * (1 - smooth(y, -0.012, 0.025))
    const sideburn =
      smooth(y, 0.003, 0.036) * smooth(z, 0.009, 0.023) * (1 - smooth(z, 0.027, 0.054))
    const warmth = 1 - 0.66 * roots - 0.29 * concha - 0.23 * beard * (1 - blend) - 0.19 * sideburn
    pigment.setXYZ(j, warmth * (1 + ear * 0.07), warmth * 0.957, warmth * 0.91)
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
    for (let j = 0; j < 16; j++) {
      let a = (j * pi) / 8
      orb(
        eye,
        Math.cos(a) * 0.0046,
        Math.sin(a) * 0.0046,
        0.0141,
        0.00052,
        0.00047,
        0.00031,
        [0x765540, -1, 0.12],
        5,
      )
    }
    eyes.push(freeze(eye))
  }
  const hair = group(head)
  const tau = pi * 2
  function wave(a, v, d) {
    // Cut an arc around the helix, then grow down behind the ear to the nape.
    const side = Math.cos(a)
    const rim =
      1.48 -
      0.65 * side +
      0.44 * (1 - T.MathUtils.smoothstep(side, -0.58, -0.12)) +
      0.036 * Math.sin(5 * a) +
      0.043 * Math.cos(8 * a)
    let k = v * rim,
      f = Math.sin(k)
    return [
      (d + 0.088 - 0.008 * v * v) * Math.sin(a) * f - 0.006 * (1 - v),
      0.048 + (0.109 + d) * Math.cos(k),
      0.004 + (0.111 + d) * Math.cos(a) * f,
    ]
  }
  patch(hair, 0x191515, 48, 18, (u, v) => wave(tau * u, v, 0.002))
  for (let i = 0; i < 165; i++) {
    const a = tau * rand(),
      width = 0.09 + 0.26 * rand(),
      reach = 0.939 + rand() * 0.117,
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
    // Taper short swept locks from the crown into the temple. The lower
    // edge lies against the cheek, just ahead of the ear.
    for (let j = 0; j < 24; j++) {
      const t = j / 23
      const length = 0.094 + rand() * 0.012 - 0.022 * Math.abs(t - 0.45) - 0.035 * t * t
      const pigment = [0x281e19, 0x211c1a, 0x161414, 0x201818][j % 4]
      patch(hair, pigment, 2, 7, (u, v) => {
        let z =
          0.011 +
          0.038 * t +
          0.008 * (u - 0.5) * (1 - v * v) +
          0.004 * Math.sin(6.7 * v + t) +
          0.003 * v
        let y = 0.107 - v * length
        let x =
          0.0767 -
          (z - 0.021) * 0.196 +
          0.005 * Math.sin(pi * v) -
          0.0049 * v * v +
          0.0013 * Math.sin(pi * u)
        return [i * x, y, z]
      })
    }
  }
  freeze(hair)
  hair.userData.eyes = eyes
  return hair
}
