import { doorHit } from './doors.js'
export const H = 3.6
export const stairHalf = 0.81,
  run = 2.8
export const flights = [
  { x: 1.35, l: -1 },
  { x: -1.35, l: 0 },
  { x: 1.35, l: 1 },
]
export const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z, (a.y ?? 0) - (b.y ?? 0))
export const floorOf = (p) => Math.round(p.y / H)
export function elevation(x, z, y) {
  for (let f of flights) {
    if (Math.abs(x - f.x) > stairHalf || Math.abs(y - (f.l + 0.5) * H) > 1.9) continue
    if (Math.abs(z) <= 2.8) return (f.l + (2.8 - z) / 5.6) * H
  }
  return Math.round(y / H) * H
}
export class Layout {
  revision = 0
  buckets = new Map()
  walls = []
  doors = []
  add(l, x, z, w, d, kind = 'wall') {
    let b = { minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2, kind, l }
    this.walls.push(b)
    this.index(b)
    return b
  }
  relocate(b, minX, maxX, minZ, maxZ) {
    const dirty =
      Math.floor(b.minX - 0.6) !== Math.floor(minX - 0.6) ||
      Math.floor(b.minZ - 0.6) !== Math.floor(minZ - 0.6) ||
      Math.floor(b.maxX + 0.6) !== Math.floor(maxX + 0.6) ||
      Math.floor(b.maxZ + 0.6) !== Math.floor(maxZ + 0.6)
    if (b.dynamic) this.revision++
    if (dirty) this.index(b, true)
    Object.assign(b, { minX, maxX, minZ, maxZ })
    if (dirty) this.index(b)
  }
  index(b, remove = false) {
    const l = b.l
    for (let i = Math.floor(b.minX - 0.6); i <= Math.floor(b.maxX + 0.6); i++)
      for (let j = Math.floor(b.minZ - 0.6); j <= Math.floor(b.maxZ + 0.6); j++) {
        let key = l * 10000 + (i + 40) * 100 + j
        if (!this.buckets.has(key)) this.buckets.set(key, [])
        const list = this.buckets.get(key)
        if (remove) list.splice(list.indexOf(b), 1)
        else list.push(b)
      }
    return b
  }
  hit(x, z, y, r = 0.235, ai = false, vision = false) {
    if (Math.abs(x) > 14.7 || z > 28 || z < -11) return true
    if (this.indexed !== this.doors.length) {
      this.byLevel = new Map()
      for (const door of this.doors) {
        const l = door.block.l
        if (!this.byLevel.has(l)) this.byLevel.set(l, [])
        this.byLevel.get(l).push(door)
      }
      this.indexed = this.doors.length
    }
    for (let d of this.byLevel.get(Math.round(y / H)) || []) {
      if (
        Math.round(y / H) !== d.block.l ||
        Math.abs(x - d.x) > d.w + 0.6 ||
        Math.abs(z - d.z) > d.w + 0.6
      )
        continue
      if (ai && !d.locked) {
        if (!d.motion && Math.abs(d.angle) > 1.44 && doorHit(d, x, z, r)) return d.block
        continue
      }
      if (doorHit(d, x, z, r)) return d.block
    }
    let list = this.buckets.get(
      Math.round(y / H) * 10000 + (Math.floor(x) + 40) * 100 + Math.floor(z),
    )
    if (!list) return false
    for (let b of list) {
      if (b.door || (vision && b.kind === 'low')) continue
      if (x > b.minX - r && x < b.maxX + r && z > b.minZ - r && z < b.maxZ + r) return b
    }
    return false
  }
  see(a, b, skip, siblings) {
    let len = dist(a, b)
    if (Math.abs(a.y - b.y) > 2.2) return false
    for (let i = 0.08; i < len - 0.09; i += 0.09) {
      let t = i / len
      let h = this.hit(
        a.x + (b.x - a.x) * t,
        a.z + (b.z - a.z) * t,
        a.y + (b.y - a.y) * t,
        0.02,
        false,
        true,
      )
      if (h && h !== skip && !siblings?.includes(h)) return false
    }
    return true
  }
  move(p, dx, dz) {
    let steps = Math.ceil(Math.hypot(dx, dz) / 0.055)
    for (let s = 0; s < steps; s++) {
      for (let k of ['x', 'z']) {
        let n = p[k] + (k === 'x' ? dx : dz) / steps
        let x = k === 'x' ? n : p.x,
          z = k === 'z' ? n : p.z,
          y = elevation(x, z, p.y)
        if (Math.abs(y - p.y) < 0.22 && !this.hit(x, z, y)) {
          p[k] = n
          p.y = y
        }
      }
    }
  }
  // Each flight has exactly two usable ends. Route across floors via these landings.
  path(a, b) {
    let l = floorOf(a),
      goal = floorOf(b),
      start = a,
      points = []
    for (let f of flights)
      if (
        Math.abs(a.x - f.x) < stairHalf &&
        Math.abs(a.z) < 2.8 &&
        a.y > f.l * H &&
        a.y < (f.l + 1) * H
      ) {
        let up = b.y > a.y
        l = f.l + (up ? 1 : 0)
        start = { x: f.x, z: up ? -3.6 : 3.6, y: l * H }
        points.push(start)
      }
    while (l !== goal) {
      let up = goal > l,
        f = flights.find((k) => k.l === (up ? l : l - 1))
      if (!f) return points
      let end = { x: f.x, z: up ? 3.6 : -3.6, y: l * H }
      // A periodic replan from the lip of the stairs must not send a walker
      // backwards to the grid point it has just crossed.
      let aligned = Math.abs(start.x - f.x) < 0.54 && Math.abs(start.z - end.z) < 0.83
      let part = aligned ? [] : this.flat(start, end, l)
      if (!aligned && !part.length && dist(start, end) > 0.53) return points
      if (!aligned) points.push(...part, end)
      l += up ? 1 : -1
      start = { x: f.x, z: -end.z, y: l * H }
      points.push(start)
    }
    return points.concat(this.flat(start, b, l))
  }
  flat(a, b, l) {
    let grid = 0.4,
      y = l * H
    let node = (x, z, g, prev) => ({
      i: x,
      j: z,
      x: x * grid,
      z: z * grid,
      y,
      g,
      prev,
      f: g + Math.hypot(x - b.x / grid, z - b.z / grid),
    })
    let start = node(Math.round(a.x / grid), Math.round(a.z / grid), 0, null)
    let open = [start],
      best = start,
      seen = new Map(),
      costs = new Map(),
      passable = new Map()
    // The occupancy of a cell can change between calls as doors swing.
    const valid = (i, j) => {
      const key = i * 200 + j
      if (!passable.has(key))
        passable.set(
          key,
          !this.hit(i * grid, j * grid, y, 0.25, true) &&
            Math.abs(elevation(i * grid, j * grid, y) - y) < 0.12,
        )
      return passable.get(key)
    }
    for (let it = 0; open.length && it < 3400; it++) {
      let min = 0
      for (let i = 1; i < open.length; i++) if (open[i].f < open[min].f) min = i
      let n = open[min]
      open[min] = open[open.length - 1]
      open.pop()
      let id = n.i * 200 + n.j
      if (seen.has(id)) continue
      seen.set(id, n.g)
      if (n.f - n.g < best.f - best.g) best = n
      if (best.f - best.g < 0.85) break
      for (let dx = -1; dx <= 1; dx++)
        for (let dz = -1; dz <= 1; dz++) {
          let i = n.i + dx,
            j = n.j + dz
          const key = i * 200 + j,
            cost = n.g + (dx && dz ? Math.SQRT2 : 1)
          if (
            !seen.has(key) &&
            cost < (costs.get(key) ?? Infinity) &&
            valid(i, j) &&
            (!dx || !dz || (valid(i, n.j) && valid(n.i, j)))
          ) {
            costs.set(key, cost)
            open.push(node(i, j, cost, n))
          }
        }
    }
    let result = []
    while (best && best.prev) {
      result.unshift({ x: best.x, z: best.z, y })
      best = best.prev
    }
    return result
  }
}
