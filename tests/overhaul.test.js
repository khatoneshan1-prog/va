import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Scene, Group, Vector3 } from 'three'
import { villa } from '../src/world.js'
import { hunter, position } from '../src/ai.js'
import { dist } from '../src/navigation.js'
import { doorHit, reachDoor, setDoor, tickDoor, doorAim, restoreDoor } from '../src/doors.js'
import { surfaceAt, gait, stride } from '../src/surfaces.js'
import { uniforms } from '../src/mesh.js'
import { haunting } from '../src/haunting.js'
const w = villa(new Scene()),
  nav = w.layout,
  doors = nav.doors
const pos = (x, y, z) => ({ x, y, z })
function reset() {
  for (let n of ['friend', 'foe', 'echo']) w[n] = { root: new Group(), animate() {} }
  for (let d of doors) {
    restoreDoor(d, false)
    d.locked = ['attic', 'vault'].includes(d.id)
  }
  let h = hunter(w)
  h.reset(0)
  return h
}
test('Both gate leaves and all room hinges agree with the collision geometry', () => {
  reset()
  for (let d of doors) {
    let x = d.x + Math.sin(d.a),
      z = d.z + Math.cos(d.a)
    assert.ok(reachDoor(d, pos(x, d.block.l * 3.6, z)))
    assert.ok(!reachDoor(d, pos(x, d.block.l * 3.6 + 3.6, z)))
    assert.ok(!reachDoor(d, pos(d.x + 2 * Math.sin(d.a), d.block.l * 3.6, d.z + 2 * Math.cos(d.a))))
    assert.equal(doorHit(d, d.x, d.z, 0.01), true)
    if (d.locked) {
      assert.equal(setDoor(d, true, { x, z }), false)
      assert.equal(d.motion, null)
      d.locked = false
    }
    setDoor(d, true, { x, z })
    for (let i = 0; i < 60; i++) {
      tickDoor(d, 0.026, [])
      for (let leaf of [d.leaf, d.twin].filter(Boolean)) {
        let m = leaf.localToWorld(new Vector3(0.82 * d.w * (d.twin ? 0.5 : 1), 1.205, 0))
        assert.ok(doorHit(d, m.x, m.z, 0.001), d.id)
        if (leaf === d.leaf) assert.ok(dist(doorAim(d, 0.82), m) < 0.00001)
      }
    }
    assert.ok(!d.motion && !doorHit(d, d.x, d.z, 0.235))
  }
})
test('An obstruction suspends an opening leaf and reverses a closing slam', () => {
  reset()
  let d = doors[0],
    person = pos(0, 0, 8),
    s = []
  setDoor(d, true, pos(0, 0, 10), 'slow', (k) => s.push(k))
  tickDoor(d, 4, [person])
  assert.ok(d.motion && d.angle > 0 && d.angle < 1 && !doorHit(d, 0, 8, 0.235))
  tickDoor(d, 4, [])
  assert.equal(d.motion, null)
  setDoor(d, false, null, 'slam', (k) => s.push(k))
  tickDoor(d, 0.4, [person])
  assert.ok(d.open && !doorHit(d, 0, 8, 0.235))
  tickDoor(d, 1.2, [])
  setDoor(d, false, null, 'slam', (k) => s.push(k))
  tickDoor(d, 0.4, [])
  assert.deepEqual(s, ['creep', 'hinge', 'hinge', 'hinge', 'slam'])
})
test('Arman negotiates shut gates and doors, a kitchen and a staircase without crossing solid surfaces', () => {
  let h = reset(),
    f = w.friend
  position(f, 1.5, 0, 23)
  for (let target of [
    pos(0, 0, 6.4),
    pos(7.45, 0, -3.69),
    pos(2.5, -3.6, -7.2),
    pos(-7.8, 0, 6.9),
    pos(-6, 3.6, 4.14),
  ]) {
    for (let i = 0; i < 830 && dist(target, f.root.position) > 2.18; i++) {
      let p = f.root.position
      for (let d of doors) tickDoor(d, 0.03, [p])
      h.friend(0.03, i * 0.03, target, 4, false)
      assert.ok(!nav.hit(p.x, p.z, p.y, 0.229), JSON.stringify(p))
    }
    assert.ok(dist(target, f.root.position) < 2.26, JSON.stringify([target, f.root.position]))
  }
})
test('A chase can cross a closed room door, with no attack through the door', () => {
  let h = reset(),
    player = pos(0, 3.6, 5.5),
    attack = false
  h.reset(7)
  position(w.foe, -6, 3.6, 5.5, Math.PI / 2)
  h.hear(player, 10)
  for (let i = 0; i < 460 && !attack; i++) {
    let p = w.foe.root.position
    for (let d of doors) tickDoor(d, 0.025, [p])
    h.tick(0.025, 0.025 * i, player, false, true, false, 7, () => (attack = true))
    assert.ok(!nav.hit(p.x, p.z, p.y, 0.22))
  }
  assert.ok(attack && doors[11].open, JSON.stringify([w.foe.root.position, h.state]))
})
test('Six finishes and distance-based contact timing at 30, 60 and 120 Hz', () => {
  assert.deepEqual(
    [
      [0, 0, 12],
      [0, 0, 14],
      [2.5, 0, 13],
      [4, 0, 13],
      [0, 0, 22],
      [0, 0, 5],
    ].map((p) => surfaceAt(pos(...p))),
    ['stone', 'wet', 'soil', 'grass', 'gravel', 'wood'],
  )
  for (let speed of [1.38, 2.79, 4.3, 5.39])
    for (let freq of [30, 60, 120]) {
      let actor = {},
        n = 0
      for (let i = 0; i < freq * 5; i++) n += Number(gait(actor, speed / freq, speed))
      assert.equal(n, Math.round((speed * 5) / stride(speed)))
      assert.equal(gait(actor, 0, speed), false)
    }
})
test('Mirror is gaze-triggered, silence ends, hiding attracts steps and a chase cancels the decoy', () => {
  reset()
  let a = haunting(w),
    p = { ...pos(-7.72, 0, -0.8), yaw: 0 }
  for (let i = 0; i < 15; i++) a.tick(0.07, i * 0.07, p, 4, false, false, 0, 'dormant')
  assert.equal(a.active, 'mirror')
  assert.equal(w.inGlass, false)
  for (let i = 15; i < 25; i++) a.tick(0.07, i * 0.07, p, 4, false, false, 0, 'dormant')
  assert.equal(w.inGlass, true)
  assert.equal(w.echo.root.visible, false)
  a.reset()
  a.trigger('silence', p)
  assert.ok(a.tick(0.1, 0, p, 7, false, false, 0, 'searching').hush)
  assert.ok(!a.tick(2.9, 3, p, 7, false, false, 0, 'searching').hush)
  a.reset()
  for (let i = 0; i < 44; i++) a.tick(0.09, i * 0.09, p, 8, false, true, 0, 'searching')
  assert.equal(a.active, 'steps')
  a.reset()
  p = { ...pos(0.08, 0, 3.62), yaw: Math.PI }
  a.trigger('rush', p)
  assert.ok(w.echo.root.visible)
  a.tick(0.02, 0, p, 8, false, false, 1, 'chasing')
  assert.ok(!w.echo.root.visible && !a.active)
})
import { read, validSave } from '../src/ui.js'
test('Broken or incomplete checkpoints recover the previous valid V5 format save', () => {
  let good = {
    stage: 7,
    base: 'salon',
    notes: ['portrait'],
    items: [],
    position: { x: 0, y: 0, z: 6.49, yaw: 0, pitch: 0 },
    doors: [true, false],
  }
  let data = { 'villa5.game': '{', 'villa5.backup': JSON.stringify(good) }
  const old = Object.getOwnPropertyDescriptor(globalThis, 'localStorage')
  try {
    Object.defineProperty(globalThis, 'localStorage', {
      configurable: true,
      value: { getItem: (k) => data[k] },
    })
    assert.ok(validSave(good))
    assert.ok(!validSave({ ...good, stage: 14 }))
    assert.deepEqual(read('game'), good)
    data['villa5.game'] = JSON.stringify({ ...good, position: null })
    assert.deepEqual(read('game'), good)
    data['villa5.game'] = JSON.stringify({ ...good, stage: 10 })
    assert.equal(read('game').stage, 10)
  } finally {
    if (old) Object.defineProperty(globalThis, 'localStorage', old)
    else delete globalThis.localStorage
  }
})
test('The hunter can select a new patrol midway up a flight, even with no random detours', () => {
  const h = reset()
  h.reset(7)
  position(w.foe, -1.35, 1.8, 0)
  const random = Math.random
  try {
    Math.random = () => 0.95
    h.tick(4.01, 4.01, pos(0, 0, 8), true, false, true, 7, () => assert.fail('attack'))
    assert.equal(h.state, 'patrolling')
    assert.ok(w.foe.path.length)
  } finally {
    Math.random = random
  }
})
test('The fifth chime hangs unanswered until a sixth, displaced note. A chase interrupts the box', () => {
  reset()
  let a = haunting(w),
    p = { ...pos(7.79, 3.6, 6.35), yaw: Math.PI }
  const tick = (n, s = 'searching') => {
    for (let i = 0; i < n; i++) a.tick(0.05, i * 0.05, p, 7, false, false, 0, s)
  }
  assert.ok(a.wind())
  assert.ok(!a.wind())
  tick(70)
  assert.equal(a.musicNote, 5)
  tick(21)
  assert.equal(a.musicNote, 6)
  tick(49)
  assert.ok(a.wind())
  tick(3)
  tick(1, 'chasing')
  tick(100, 'chasing')
  assert.equal(a.musicNote, 1)
})
test('Stage changes clear earlier cues. The sealed hall goes quiet before any figure can appear', () => {
  reset()
  const a = haunting(w),
    p = { ...pos(0.12, 0, 6.4), yaw: 0 }
  for (let n of [4, 5, 6, 7]) a.tick(0.01, 0, p, n, false, false, 0, 'observing')
  for (let i = 0; i < 32; i++) a.tick(0.1, i * 0.1, p, 7, false, false, 0, 'observing')
  assert.equal(a.active, 'silence')
  assert.ok(!w.echo.root.visible)
})
test('The family picture turns only after being observed, and resets with the chapter', () => {
  reset()
  const a = haunting(w),
    p = { ...pos(-5.51, 3.6, 4.4), yaw: 0 }
  const frame = w.ornaments[0]
  const tick = () => a.tick(0.04, 1, p, 7, false, false, 0, 'observing')
  tick()
  assert.ok(frame.seen)
  assert.equal(frame.mesh.rotation.y, frame.initial)
  p.yaw = Math.PI
  tick()
  assert.equal(frame.mesh.rotation.y, frame.initial + Math.PI)
  a.reset()
  assert.equal(frame.mesh.rotation.y, frame.initial)
})
test('The false rush advances with its own gait and vanishes on turning away', () => {
  reset()
  const a = haunting(w),
    p = { ...pos(0, 0, 3.62), yaw: Math.PI }
  a.trigger('rush', p)
  const d = dist(w.echo.root.position, p)
  for (let i = 0; i < 22; i++) a.tick(0.05, i * 0.05, p, 8, false, false, 0, 'searching')
  assert.ok(d > dist(w.echo.root.position, p) && w.echo.phase > 0)
  p.yaw = 0
  a.tick(0.02, 1.14, p, 8, false, false, 0, 'searching')
  assert.equal(a.active, null)
  assert.ok(!w.echo.root.visible)
})
test('Sustained eye contact halts a distant hunter until the player turns away', () => {
  const h = reset(),
    p = { ...pos(0, 3.6, 6), yaw: 0 }
  h.reset(7)
  position(w.foe, 0, 3.6, -0.6)
  h.tick(4.01, 4, p, false, true, false, 7, () => {})
  assert.equal(h.state, 'watching')
  const start = w.foe.root.position.clone()
  h.tick(0.1, 4.1, p, false, true, false, 7, () => {})
  assert.deepEqual(w.foe.root.position, start)
  p.yaw = Math.PI
  h.tick(0.09, 4.19, p, false, true, false, 7, () => {})
  assert.equal(h.state, 'stalking')
  h.final()
  h.tick(0.09, 4.3, p, false, true, false, 13, () => {})
  assert.equal(h.state, 'chasing')
})
test('The negative only moves between exposures and clears on a pursuit', () => {
  reset()
  const a = haunting(w),
    p = { ...pos(0, 0, 3.44), yaw: Math.PI }
  const tick = (film, state = 'searching') => a.tick(0.04, 1, p, 8, film, false, 0, state)
  a.trigger('negative', p)
  tick(true)
  assert.equal(a.active, 'negative')
  const q = w.echo.root.position,
    d = dist(p, q)
  assert.ok(w.echo.root.visible)
  tick(true)
  assert.equal(dist(p, q), d)
  tick(false)
  assert.ok(!w.echo.root.visible && dist(p, q) < d)
  tick(true)
  assert.ok(w.echo.root.visible)
  tick(true, 'chasing')
  assert.ok(!w.echo.root.visible && !a.active)
})

test('A visitor at the wardrobe yields to pursuit or leaving and never moves the hunter', () => {
  reset()
  const a = haunting(w),
    hide = w.items.find((o) => o.hide === 'wardrobe' && o.block.l === 1 && o.x < 0)
  const p = { ...pos(-5.46, 3.6, 7), yaw: hide.yaw },
    real = w.foe.root.position.clone()
  const advance = (inside, ai = 'searching') => a.tick(0.04, 1, p, 8, false, inside, 0, ai)
  advance(hide)
  a.trigger('visitor', p, hide)
  for (let i = 0; i < 75; i++) advance(hide)
  assert.equal(a.active, 'visitor')
  assert.ok(w.echo.root.visible)
  assert.ok(!nav.hit(w.echo.root.position.x, w.echo.root.position.z, 3.6, 0.38))
  assert.ok(advance(hide).aperture > 1.4)
  assert.deepEqual(w.foe.root.position, real)
  assert.equal(advance(null).aperture, 1)
  assert.ok(!w.echo.root.visible && !a.active)
  a.trigger('visitor', p, hide)
  advance(hide, 'chasing')
  assert.ok(!a.active && !w.echo.root.visible)
})

test('The projection requires looking, waits out pursuit and changes only once', () => {
  reset()
  const movie = w.projector
  movie.reset()
  w.camera = { position: new Vector3(1.08, -2.05, 7.55) }
  const p = { ...pos(1.08, -3.6, 7.55), yaw: 0.57, pitch: 0 }
  const advance = (dt, busy = false, record = false, stage = 11) =>
    movie.update(dt, 11, p, stage, false, busy, record)
  p.yaw = Math.PI
  assert.ok(!advance(2))
  p.yaw = 0.57
  assert.ok(!advance(0.6))
  p.yaw = Math.PI
  assert.ok(!advance(0.3, true))
  assert.ok(advance(0.3))
  assert.ok(!advance(0.3))
  p.yaw = 2.1
  movie.swivel(0.5, p)
  assert.equal(w.chair.rotation.y, -1.05)
  p.yaw = -1.04
  movie.swivel(0.5, p)
  assert.equal(w.chair.rotation.y, -2.315)
  movie.reset()
  assert.ok(!movie.changed && !w.print.visible)
  assert.equal(w.chair.rotation.y, -1.05)
  p.yaw = 0.57
  assert.ok(advance(1.4, false, true))
  advance(0.1, false, true, 12)
  assert.ok(!w.print.visible)
})

import { phonograph } from '../src/music-room.js'
test('Wind-up record draws the hunter to a reachable point and cannot interrupt a pursuit', () => {
  const ai = reset(),
    player = { ...pos(-6, 3.6, 5), yaw: 0 }
  ai.reset(8, player)
  let starts = 0,
    ends = 0
  const record = phonograph(w, () => {
    starts++
    return () => ends++
  })
  const q = w.turntable.disc.position
  assert.ok(!nav.hit(q.x, q.z + 0.83, 3.6))
  assert.ok(record.start())
  assert.ok(!record.start())
  record.tick(0.08, ai)
  ai.tick(0.08, 0, player, false, false, false, 8, () => {})
  assert.equal(ai.state, 'investigating')
  assert.ok(w.turntable.disc.rotation.y < 0)
  ai.final()
  record.tick(2.7, ai)
  ai.tick(0.03, 2.81, player, false, false, false, 13, () => {})
  assert.equal(ai.state, 'chasing')
  record.tick(11, ai)
  assert.equal(record.playing, false)
  assert.equal(starts, 1)
  assert.equal(ends, 1)
})
test('The cut television lead shows the exit once. A recording brings the answer forward. Pursuit interrupts it.', () => {
  reset()
  const a = haunting(w),
    p = { ...pos(-4.75, 0, 4.9), yaw: 0 }
  const tick = (dt, film = false, state = 'observing') => a.tick(dt, 0, p, 7, film, false, 0, state)
  tick(0.02)
  const empty = uniforms.vacant.value
  uniforms.departure.value = { name: 'departure' }
  assert.ok(a.tune(7, 'observing'))
  assert.equal(uniforms.vacant.value, empty)
  uniforms.departure.value = null
  assert.ok(!a.tune(7, 'observing'))
  tick(2.4)
  assert.equal(w.receiver.changed, false)
  p.yaw = Math.PI
  assert.ok(!tick(0.01, true).answer)
  p.yaw = 0
  assert.ok(tick(0.01, true).answer && w.receiver.changed)
  assert.ok(!tick(0.03, true).answer)
  tick(0.05, false, 'chasing')
  assert.ok(!w.receiver.active)
  assert.ok(!a.tune(7, 'chasing') && !a.tune(13, 'observing'))
  assert.ok(a.tune(7, 'observing'))
  assert.ok(!tick(2.34, true).answer)
  tick(1.45)
  assert.ok(!w.receiver.active)
  a.reset()
  assert.ok(a.tune(7, 'observing'))
  assert.ok(tick(4.8).answer)
})
test('The darkroom needs darkness and proximity, yields to pursuit and restores the wardrobe', () => {
  reset()
  const a = haunting(w),
    t = w.tray
  const p = pos(7, 3.6, 0.184)
  const press = w.items.find((o) => o.hide === 'wardrobe' && o.x === 6.2)
  const old = press.openGap
  let gap = 0
  press.openGap = (v) => {
    gap = v
    old(v)
  }
  const tick = (dt, torch = false, state = 'observing', hide = null) =>
    a.tick(dt, 0, p, 7, false, hide, 0, state, false, torch)
  try {
    assert.equal(w.layout.hit(7, 1.3, 3.6), t.item.block)
    assert.ok(!w.layout.hit(p.x, p.z, p.y))
    assert.ok(!w.layout.hit(6.2, -1.02, 3.6))
    assert.ok(w.layout.see(p, { x: 6.2, y: 3.6, z: -1.9 }, press.block))
    assert.ok(t.start())
    assert.ok(!t.start())
    tick(3.6, true)
    assert.equal(t.amount, 0)
    tick(1.6)
    assert.equal(t.amount, 0.5)
    tick(0.01, false, 'chasing')
    assert.ok(!t.active && !t.complete && !t.amount)
    assert.ok(t.start())
    p.z = 3.1
    tick(0.09)
    assert.ok(!t.active)
    p.z = 0.184
    assert.ok(t.start())
    assert.ok(tick(3.21).printed)
    assert.ok(!tick(1.8).printed)
    assert.ok(gap > 0.35 && gap < 0.42)
    tick(0.01, false, 'observing', press)
    assert.equal(gap, 0)
    assert.ok(t.complete && !t.active && !t.start())
    a.reset()
    assert.ok(!t.complete && t.start())
    assert.ok(tick(3.33).printed)
    tick(1.94)
    tick(0.02, false, 'attacking')
    assert.ok(!t.active && !gap)
  } finally {
    press.openGap = old
    a.reset()
  }
})

import { resetPower, flip, survival, circuit } from '../src/power.js'
import { settingsForRun } from '../src/runs.js'
test('All switches control their own room and all three modes recover from a breaker trip', () => {
  for (const [difficulty, rules] of settingsForRun.entries()) {
    w.rules = rules
    const s = { stage: 7, difficulty, elapsed: 0, cut: [], cells: 1, charge: 1 }
    const ai = reset(),
      p = pos(0, 0, 7)
    resetPower(w, s)
    const switches = w.items.filter((a) => a.lever)
    assert.equal(new Set(switches.map((a) => a.circuit)).size, 21)
    for (const { circuit: i } of switches) {
      flip(w, s, i)
      assert.equal(uniforms.rooms.value[i], 0)
      assert.equal(
        uniforms.rooms.value.reduce((sum, n) => sum + n),
        35,
      )
      flip(w, s, i)
    }
    w.grid.cut = 0.1
    w.grid.trip = 4
    const tick = (dt) => survival(w, s, p, dt, true, false, ai, () => {})
    tick(0.2)
    assert.equal(s.cut[0], circuit(p))
    assert.equal(w.grid.warn, true)
    tick(4)
    assert.ok(s.outage && w.blackout)
    s.outage = false
    s.cut = []
    resetPower(w, s)
    assert.ok(!w.blackout)
    if (difficulty === 2) {
      assert.ok(tick(164))
      assert.equal(s.cells, 0)
      assert.equal(tick(165), false)
    } else assert.equal(s.charge, 1)
  }
})
test('Loose props fall once, emit a single impact and restore without another sound', () => {
  const s = {},
    heard = []
  w.loose.reset(s)
  let noises = 0
  const tick = (p, speed, dt) =>
    w.loose.tick(s, dt, p, speed, { hear: (at, r) => heard.push(r) }, () => noises++)
  for (const piece of w.loose.pieces) {
    const p = { ...piece, y: piece.block.l * 3.6 }
    tick(p, 1, 0.05)
    assert.ok(!piece.falling)
    for (let i = 0; i < 75; i++) tick(p, 5.3, 0.03)
    assert.ok(piece.asleep)
    assert.equal(piece.mesh.position.y, piece.rest)
  }
  assert.equal(noises, w.loose.pieces.length)
  assert.equal(heard.length, noises)
  assert.ok(heard.includes(22) && heard.includes(17))
  w.loose.reset(s)
  assert.ok(w.loose.pieces.every((p) => p.asleep))
})

import { Raycaster } from 'three'
import { curtains } from '../src/cloth.js'
test('Fragile objects have physical supports, reachable edges and floor contact', () => {
  reset()
  w.scene.updateMatrixWorld(true)
  for (const t of w.loose.pieces.filter((t) => t.shards)) {
    const top = (x, z) =>
      new Raycaster(new Vector3(x, t.y + 0.31, z), new Vector3(0, -1, 0), 0, 1.7).intersectObjects([
        w.geo,
        w.shell,
        ...w.bodies.map(b=>b.root),
      ])[0].point.y
    assert.ok(Math.abs(top(t.x, t.z) - t.y) < 0.001, [t.x, t.z, t.y])
    const x = t.x + 0.39 * Math.sin(t.a),
      z = t.z + 0.39 * Math.cos(t.a)
    assert.ok(
      !w.layout.hit(x + 0.14 * Math.sin(t.a), z + 0.14 * Math.cos(t.a), t.block.l * 3.6, 0.24),
      [t.x, t.z],
    )
    assert.ok(Math.abs(top(x, z) + 0.007 - t.rest) < 0.002, [x, z, top(x, z), t.rest])
  }
})
test('Curtain rods stay fixed, free hems respond to brushes, sealed rooms settle', () => {
  const panel = w.drapes.find((d) => !d.wind)
  const pos = panel.mesh.geometry.attributes.position.array
  const away = { x: 100, y: 0, z: 100 }
  for (let i = 0; i < 60; i++) curtains([panel], away, i * 0.02, 0.02)
  assert.deepEqual(pos, panel.rest)
  for (let i = 0; i < 22; i++) curtains([panel], panel, i * 0.02, 0.02)
  assert.deepEqual(pos.slice(0, 63), panel.rest.slice(0, 63))
  assert.ok(pos.at(-1) - panel.rest.at(-1) > 0.25)
  for (let i = 0; i < 300; i++) curtains([panel], away, i * 0.02, 0.02)
  assert.deepEqual(pos, panel.rest)
})

test('A direct beam briefly slows pursuit, then resistance and close attacks win', () => {
  for (const rules of settingsForRun) {
    const ai = reset(),
      p = { ...pos(0, 0, 7.8), yaw: 0, pitch: 0 }
    w.rules = rules
    w.blackout = false
    ai.reset(7, p)
    ai.tick(4.05, 4.05, p, false, false, false, 7, () => {})
    position(w.foe, 0, 0, 4)
    const m = w.foe.root.position
    let attack = false
    function approach(seconds) {
      const z = m.z
      for (let j = 0; j < seconds * 60; j++)
        ai.tick(1 / 60, j / 60, p, false, true, false, 7, () => {
          attack = true
        })
      return (m.z - z) / seconds
    }
    const fast = approach(0.4)
    approach(0.1)
    const slowed = approach(0.44)
    assert.ok(fast > 2.95 && slowed > 0 && slowed < fast * 0.25, [fast, slowed])
    approach(2.7)
    assert.ok(attack)
  }
})
test('Nightmare light gives away an unwitnessed hiding place', () => {
  for (const [difficulty, rules] of settingsForRun.entries()) {
    const ai = reset(),
      p = { ...pos(0, 0, 7.8), yaw: 0 }
    w.rules = rules
    ai.reset(7, p)
    position(w.foe, 0, 0, 5.5, Math.PI)
    ai.hide(p, false, false)
    ai.tick(0.05, 0, p, false, true, true, 7, () => {})
    assert.equal(ai.state === 'chasing', difficulty === 2)
  }
})
test('After a long unseen patrol a displacement stays behind the player and outside walls', () => {
  const ai = reset(),
    p = { ...pos(0, 0, 1.5), yaw: Math.PI }
  w.rules = settingsForRun[0]
  ai.reset(7, p)
  ai.tick(4.1, 4.1, p, false, false, false, 7, () => {})
  assert.equal(ai.state, 'patrolling')
  position(w.foe, 0, -3.6, -7.2)
  const m = w.foe.root.position
  assert.ok(!nav.see(p, m))
  // Keep the patrol out of sight in the cellar until the displacement
  // window opens. Examine the actual arrival before any further movement.
  for (let i = 0; i < 1200 && m.y < 0; i++) {
    position(w.foe, 0, -3.6, -7.2)
    ai.tick(0.05, 4.1 + i * 0.05, p, false, false, false, 7, () => {})
  }
  assert.equal(ai.state, 'observing')
  // The library is behind a closed door at this heading.
  assert.ok(m.y === 0 && m.z < p.z && !nav.see(p, m) && dist(m, p) > 5.5, JSON.stringify(m))
  assert.ok(!nav.hit(m.x, m.z, m.y, 0.52))
})

test('A reflection rises over one shoulder, turns, then leaves only mist. Pursuit clears it.',()=>{
  for (const y of [0,3.6]) for (const side of [-1,1]) for (const gentle of [true,false]){
    reset()
    const h=haunting(w), p={x:-7.72-side*.14,y,z:-1.64,yaw:0,pitch:.1}
    let t=0
    const step=(frames,ai='idle')=>{
      let result
      for(let j=0;j<frames;j++)result=h.tick(1/30,t+=1/30,p,4,false,false,0,ai,gentle)
      return result
    }
    assert.equal(step(34).hush,true)
    assert.equal(h.active,'mirror')
    assert.ok(!w.inGlass)
    step(40)
    assert.ok(w.inGlass && !w.echo.root.visible)
    const start=w.echo.root.position.clone()
    assert.ok((start.x-p.x)*side>.375 && Math.abs(start.y-y)<.11)
    assert.ok(w.glassBreath>.85)
    p.x-=side*.09
    step(36)
    assert.ok(w.echo.root.position.z<start.z-.18 && w.inGlass)
    step(16)
    assert.ok(!w.inGlass && w.glassBreath>0)
    step(24)
    assert.equal(w.glassBreath,0)
    h.reset()
    step(68)
    assert.ok(w.inGlass)
    step(1,'chasing')
    assert.ok(!w.inGlass && !w.echo.root.visible && !w.glassBreath)
    h.reset()
    step(68)
    assert.ok(w.inGlass)
    p.yaw=Math.PI
    step(1)
    assert.ok(!w.inGlass && !w.glassBreath)
  }
})

import { validCheckpoint } from '../src/checkpoint.js'

test('A watched glass rattles and breaks once, drawing the hunter to its landing after a reload', () => {
  for (const hz of [24, 30, 60]) {
    reset()
    const p = { x: 5.57, y: 0, z: -6.14, yaw: Math.PI / 2, pitch: -0.37 }
    const s = { stage: 7, base: 'salon', position: p, items: [], notes: [] }
    w.loose.reset(s)
    w.dynamics.reset()
    const h = haunting(w), q = w.loose.pieces[12]
    const heard = [], replies = []
    const ai = { hear: (at, r) => heard.push([at, r]) }
    let time = 0
    function step(seconds, state = 'observing', hidden = false, speed = 0) {
      let result
      for (let i = 0; i < Math.round(hz * seconds); i++) {
        w.loose.tick(s, 1 / hz, p, 0, ai, (line) => replies.push(line))
        result = h.tick(1 / hz, time += 1 / hz, p, 7, false, hidden, speed, state)
      }
      return result
    }
    assert.ok(!nav.hit(p.x, p.z, p.y))
    assert.ok(step(0.94).hush)
    assert.equal(h.active, 'rattle')
    assert.ok(Math.abs(q.mesh.rotation.z) > 0.00001)
    p.yaw = 0
    step(0.1)
    assert.equal(q.mesh.rotation.z, 0)
    p.yaw = Math.PI / 2
    for (const interrupt of [['chasing'], ['idle', true], ['idle', false, 1.8]]) {
      step(0.78)
      step(0.1, ...interrupt)
      assert.ok(!q.falling && !w.loose.marked && !h.active)
    }
    step(1.95)
    assert.ok(q.falling && q.mesh.position.x < q.x && q.mesh.position.y < q.y)
    assert.equal(heard.length, 0)
    const room = { ...w.dynamics.capture(), pieces: w.loose.capture(), hauntedCup: w.loose.hauntedCup }
    assert.equal(room.hauntedCup, 12)
    assert.ok(validCheckpoint({ ...s, room }))
    for (const bad of [0, 11, 12.5, 19, '12', null]) {
      assert.ok(!validCheckpoint({ ...s, room: { ...room, hauntedCup: bad } }))
    }
    w.loose.reset(JSON.parse(JSON.stringify({ ...s, room })))
    h.reset()
    step(0.72)
    assert.ok(q.asleep && q.shards.visible && !q.mesh.visible)
    assert.deepEqual(heard, [[{ x: q.shards.position.x, y: q.block.l * 3.6, z: q.shards.position.z }, 22]])
    assert.deepEqual(replies, ['liveCup'])
    assert.deepEqual(s.fallen, [12])
    w.loose.reset({ ...s, room: { ...room, pieces: w.loose.capture() } })
    h.reset()
    Object.assign(p, { x: -10.38, z: -6.61 })
    step(2.6)
    assert.equal(w.loose.marked, q)
    assert.equal(heard.length, 1)
    assert.ok(q.shards.visible && !w.loose.pieces[13].falling)
  }
  w.loose.reset({})
})

test('Glass stays put through a wall, from another floor or outside the view', () => {
  reset()
  const p = { x: 5.57, y: 0, z: -6.14, yaw: Math.PI / 2, pitch: -0.37 }
  for (const change of [{ pitch: 0.4 }, { y: 3.6 }, { yaw: 0 }, { wall: true }]) {
    w.loose.reset({})
    const h = haunting(w)
    const sight = nav.see
    try {
      if (change.wall) nav.see = () => false
      for (let i = 0; i < 75; i++) h.tick(1 / 30, i / 30, { ...p, ...change }, 7, false, false, 0, 'idle')
      assert.equal(h.active, null)
      assert.equal(w.loose.marked, null)
    } finally {
      nav.see = sight
    }
  }
})
