import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Scene } from 'three'
import { villa } from '../src/world.js'
import {restoreDoor} from '../src/doors.js'
import { dist } from '../src/navigation.js'
const w = villa(new Scene()),
  nav = w.layout
const at = (x, y, z) => ({ x, y, z })
function follow(p, end) {
  let path = nav.path(p, end)
  for (let next of path)
    for (let i = 0; i < 180; i++) {
      let len = Math.hypot(next.x - p.x, next.z - p.z)
      if (len < 0.024) break
      nav.move(p, (next.x - p.x) * Math.min(1, 0.08 / len), (next.z - p.z) * Math.min(1, 0.08 / len))
    }
  assert.ok(
    dist(p, end) < 0.54,
    JSON.stringify({ p, end, last: path.at(-1), hit: !!nav.hit(end.x, end.z, end.y) }),
  )
}
test('Closed gate, walls, locked door and furniture stop movement', () => {
  let p = at(0, 0, 24)
  nav.move(p, 0, -8)
  assert.ok(p.z > 21)
  assert.ok(nav.hit(7.84, 5.31, 0))
  assert.ok(nav.hit(3.4, 2, 0))
  assert.ok(nav.hit(0, 5.2, -3.6, 0.23, true))
})
test('Interactable route from the gate to both bases, through all floors and back to the car', () => {
  let p = at(0, 0, 24.27)
  for (let d of nav.doors) {
    restoreDoor(d,true)
    d.locked = false
  }
  let route = [
    [0, 0, 10],
    [0, 0, 6],
    [7.45, 0, -3.6],
    [2.5, -3.6, -7.2],
    [-7.8, 0, 6.83],
    [5, 0, 4.27],
    [-1.75, 0, -4.32],
    [0.55, 0, 7.44],
    [-6, 3.6, 4.01],
    [1.75, 3.6, 4.22],
    [0, 7.2, -6.14],
    [0, -3.6, 3.68],
    [0, -3.6, 6.78],
    [-7.82, 0, 6.73],
    [0, 0, 24.3],
  ]
  for (let v of route) follow(p, at(...v))
})
import { hunter, position } from '../src/ai.js'
import { Group } from 'three'
import { dict, chapter } from '../src/text.js'
function cast() {
  for (let d of nav.doors) {
    restoreDoor(d,true)
    d.locked = false
  }
  for (let name of ['friend', 'foe']) w[name] = { root: new Group(), animate() {} }
  return hunter(w)
}
test('Companion can follow a player down and back up the basement staircase', () => {
  let h = cast(),
    f = w.friend
  position(f, 1.3, 0, 6.7)
  for (let goal of [at(2.5, -3.6, -7.2), at(-7.8, 0, 6.9)]) {
    for (let i = 0; i < 960 && dist(f.root.position, goal) > 2.25; i++)
      h.friend(0.035, i * 0.035, goal, 4, false)
    assert.ok(dist(f.root.position, goal) < 2.35, JSON.stringify(f.root.position))
  }
})
test('Witness hears noise, loses sight across a wall and remembers a witnessed hiding attempt', () => {
  let h = cast(),
    p = at(0, 0, 7)
  h.reset(7)
  h.hear(p, 22)
  h.tick(0.02, 0, p, false, false, false, 7, () => {})
  assert.equal(h.state, 'investigating')
  position(w.foe, 0, 0, 4)
  h.tick(4.1, 4.12, p, false, true, false, 7, () => {})
  assert.equal(h.state, 'chasing')
  h.tick(2.2, 6.32, at(-6, 0, 8), false, false, false, 7, () => {})
  assert.equal(h.state, 'lost')
  position(w.foe, 0, 0, 6.3)
  h.hide(p, false, true)
  let attacked = false
  h.tick(0.03, 6.35, p, false, false, true, 7, () => (attacked = true))
  assert.equal(attacked, true)
})
test('All chapter goals and journal text have Persian and English entries', () => {
  for (let n = 0; n < 14; n++) {
    assert.ok(dict['obj' + n])
    assert.ok(dict['ch' + chapter(n)])
  }
  for (let [key, pair] of Object.entries(dict)) {
    assert.equal(pair.length, 2, key)
    assert.match(pair[1], /[\u0600-\u06ff]/, key)
  }
})
test('An unseen player can escape by hiding. The final chase crosses the front door and gate', () => {
  let h = cast(),
    p = at(0, 0, 23.59),
    attacks = 0
  h.reset(7)
  h.hide(p, true, false)
  h.tick(4.01, 4, p, true, false, true, 7, () => attacks++)
  assert.equal(attacks, 0)
  h.final()
  for (let n = 0; n < 380 && !attacks; n++)
    h.tick(0.035, n * 0.035, p, false, true, false, 13, () => attacks++)
  assert.equal(attacks, 1, JSON.stringify(w.foe.root.position))
})
