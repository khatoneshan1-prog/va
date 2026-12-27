import { stride } from './surfaces.js'
import { doorAim, restoreDoor, setDoor, tickDoor } from './doors.js'
import { recordStart, sample, keepTape, playback } from './recording.js'
import { V, pi } from './mesh.js'
import { dist, floorOf } from './navigation.js'
import { hunter, position } from './ai.js'
import { renderWorld } from './render.js'
import { prefs, read, save, tr, translate, home, dialog, note, page, rain, $, settings } from './ui.js'
import { audioStart, audioSettings, mix, sound, foot, silence } from './audio.js'
import { controls } from './input.js'
import { chapter } from './text.js'
let world,
  ai,
  p,
  state,
  mode = 'menu',
  time = 0,
  sceneTime = 0,
  last = 0,
  eye = 1.6
let run = false,
  duck = false,
  torch = true,
  film = false,
  stamina = 1,
  exhausted = false,
  hidden = null,
  current = null,
  capture = 0
let line = '',
  until = 0,
  message = '',
  expires = 0,
  elapsed = 0,
  walking = 0,
  step = 0,
  spook = 0,
  whisper = 0
let cover=0, shelter=null, beamPower=1
let loading = false,
  started = false
const playing = () => mode === 'play'
const show = (id, on) => ($(id).hidden = !on)
function change(next) {
  mode = next
  input.reset()
  if (['menu', 'panel', 'loading'].includes(next)) mix(0, next, p, 0, false, false)
  if (next !== 'panel') sceneTime = 0
  for (let k of ['hud', 'menu', 'loading', 'finder', 'skip', 'sub', 'blind', 'overlay']) show(k, false)
  show('hud', playing())
  show('loading', mode === 'loading')
  show('skip', ['intro', 'ending', 'parting'].includes(mode))
  if (mode === 'menu') {
    home()
    $('view').style.filter = ''
    $('vignette').style.background = ''
  }
  if (playing()) {
    $('hud').classList.toggle('capturing',film)
    show('blind', !!hidden)
    updateHUD()
  }
}
function resume() {
  change('play')
  audioStart()
}
function notify(k, duration = 2.7) {
  message = k
  expires = time + duration
}
function say(k, duration = 4.2) {
  line = k
  until = time + duration
}
function subtitle(k) {
  show('sub', !!k && prefs.subtitles)
  if (k && $('sub').textContent !== tr(k)) {
    const label=tr(k), boundary=label.indexOf(' — ')
    if(boundary<1) $('sub').textContent=label
    else {
      const by=document.createElement('strong')
      by.textContent=label.slice(0,boundary)
      $('sub').replaceChildren(by,label.slice(boundary))
    }
  }
}
function menu() {
  change('menu')
}
function openSettings(back, onlyLang = false) {
  settings(back, onlyLang, () => {
    audioSettings()
    if (p) updateHUD()
  })
}
function credits(end = false) {
  dialog(end ? 'end' : 'credits', (end ? note('after') : '') + note('credit') + note('with'), [
    ['menu', menu],
  ])
}
function pause() {
  if (!playing()) return
  if (!hidden && state.stage !== 13 && ai.state !== 'chasing') checkpoint()
  if (film) {
    keepTape()
    recordStart()
  }
  change('panel')
  let panel = () =>
    dialog('pause', note('obj' + state.stage), [
      ['resume', resume],
      ['bag', journal],
      ['help', () => dialog('help', note('guide') + note('keys'), [['back', panel]])],
      ['settings', () => openSettings(panel)],
      ['retry', () => start(true)],
      ['menu', menu],
    ])
  panel()
}
function journal() {
  if (film) {
    keepTape()
    recordStart()
  }
  change('panel')
  let items = state.items.map(tr).join(' · ')
  dialog(
    'bag',
    note('obj' + state.stage) + '<p>' + tr('inventory') + ' • ' + (items || tr('empty')) + '</p>',
    [
      ...state.notes.map((k) => [k, () => inspect(k, journal)]),
      ...(read('tape')?.length ? [['tape', () => playback(journal)]] : []),
      ['resume', resume],
    ],
  )
}
function inspect(k, back = resume) {
  change('panel')
  dialog(k, page(k), [['close', back]])
}
function checkpoint() {
  state.position = { ...p }
  state.chapter = chapter(state.stage)
  state.swings = world.layout.doors.map(d=>d.sign)
  state.doors = world.layout.doors.map((d) => !!d.open)
  if (!save('game', state)) notify('nosave')
}
function progress(n) {
  if (state.stage!==n) { message=''; line='' }
  state.stage = n
  spook = 0
  capture = 0
  if (n === 5) {
    sound('knock', { x: 0, y: 3.6, z: 5 })
    say('chat3')
  }
  if (n === 6) {
    world.foe.root.visible = false
    silence(2.4)
    say('panic')
    sound('hiss', world.friend.root.position)
  }
  if (n === 7) {
    ai.reset(7)
    say('alone', 5)
  }
  if (n === 13) {
    setDoor(world.layout.doors.find((d) => d.id === 'gate'),true,null,true)
    say('vow')
    ai.final()
    sound('ghost', world.foe.root.position)
  }
  for (let d of world.layout.doors) {
    if (d.id === 'entry') {
      d.locked = n >= 7 && n < 13
      if (n === 7 || n === 13) setDoor(d,n === 13,{x:0,z:6},true)
    }
    if (d.id === 'attic') d.locked = n < 9
    if (d.id === 'vault') d.locked = n < 11
  }
  checkpoint()
  updateHUD()
}
function reset(saved) {
  if (!saved) save('tape', null)
  recordStart()
  state = saved || {
    stage: 0,
    items: [],
    notes: [],
    base: null,
    position: { x: 0, y: 0, z: 24.27, yaw: 0, pitch: 0.16 },
  }
  p = { ...state.position }
  eye = 1.62
  run = duck = film = exhausted = false
  torch = true
  stamina = 1
  capture = elapsed = walking = step = spook = 0
  message = line = ''
  hidden = current = shelter = null
  cover=0
  beamPower=1
  whisper = 12
  for (let [i, d] of world.layout.doors.entries()) {
    restoreDoor(d,state.doors?.[i] ?? d.defaultOpen,state.swings?.[i])
    d.locked = false
  }
  for (let a of world.items)
    if (a.slide || a.cupboard) {
      if (a.slide) a.slide.position.z = 0
      a.out = false
    }
  position(world.friend, 1.71, 0, 23, pi)
  if (saved && saved.stage > 1 && saved.stage <= 6) position(world.friend, 1.45, 0, 7.26, pi)
  position(world.vehicle, -1.88, 0, 25.61)
  world.vehicle.root.rotation.y = 0
  ai.reset(state.stage)
  progress(state.stage)
  world.friend.root.visible = state.stage < 7
  updateObjects(0.5)
  if (!saved) notify(matchMedia('(pointer:coarse)').matches ? 'tip' : 'tipPC', 6)
  resume()
}
async function start(continuing = false) {
  if (loading) return
  loading = true
  change('loading')
  $('progress').value = 0
  $('issue').textContent = ''
  try {
    let audio = audioStart()
    if (!world) {
      world = await renderWorld((v) => ($('progress').value = v))
      let { layout } = world
      for (let d of layout.doors) d.defaultOpen = d.open
      layout.add(0, -1.88, 25.61, 2.18, 4.52, 'tall')
      ai = hunter(world)
    }
    await audio
    $('progress').value = 1
    if (continuing && read('game')) reset(read('game'))
    else {
      p = { x: 0, y: 0, z: 120, yaw: 0, pitch: 0 }
      world.marks.visible = false
      world.foe.root.visible = false
      world.friend.root.visible = true
      change('intro')
    }
    started = true
    last = performance.now()
  } catch (err) {
    console.error(err)
    $('issue').textContent = tr('loadfail')
    let b = document.createElement('button')
    b.textContent = tr('back')
    b.onclick = menu
    $('issue').append(b)
  } finally {
    loading = false
  }
}
function endGame() {
  change('panel')
  credits(true)
}
function depart() {
  world.friend.root.visible = false
  world.vehicle.root.position.set(-1.88, 0, 25.61)
  p.x = 0
  p.z = 6.49
  p.y = 0
  p.yaw = 0
  p.pitch = 0
  film = false
  run = false
  progress(7)
  resume()
}
function parting() {
  film = false
  duck = false
  change('parting')
}
function die() {
  change('attack')
  sound('ghost', world.foe.root.position)
}
function keypad() {
  change('panel')
  let code = ''
  function panel() {
    let val = '<h2 dir="ltr">' + (code || '— — —') + '</h2>'
    dialog(
      'dial',
      val,
      [...'1234567890']
        .map((n) => [
          n,
          () => {
            code += n
            if (code.length < 3) {
              panel()
              return
            }
            if (code === '417') {
              let d = world.items.find((k) => k.id === 'vault')
              d.locked=false
              setDoor(d,true,p)
              sound('metal', d)
              progress(11)
            } else {
              notify('wrong')
              ai.hear(p, 10)
              sound('knock', p)
            }
            resume()
          },
        ])
        .concat([['back', resume]]),
    )
  }
  panel()
}
function use() {
  if (!playing()) return
  if (hidden) {
    hidden = null
    show('blind', false)
    return
  }
  let a = current
  if (!a) return
  if (a.hide) {
    if (film) keepTape()
    ai.hide(p, duck, torch)
    hidden = a
    shelter = { x:a.x + Math.sin(a.yaw)*.075 - p.x, z:a.z - Math.cos(a.yaw)*.075 - p.z }
    film = run = false
    $('blind').className = a.hide
    p.yaw = a.yaw
    p.pitch = 0
    show('blind', true)
    return
  }
  let { id } = a,
    n = state.stage
  if (id === 'friend') {
    if (n === 6 && p.z > 5.3 && floorOf(p) === 0) parting()
    else say(n === 6 ? 'panic' : 'chat' + (n < 2 ? 0 : n < 4 ? 1 : n === 4 ? 2 : 3))
    return
  }
  ai.hear(p, 7)
  if (id === 'entry' && n === 6) {
    parting()
    return
  }
  if (a.leaf) {
    if (id === 'entry' && a.locked) {
      notify('sealed')
      return
    }
    if (id === 'attic' && n === 8) {
      a.locked=false
      setDoor(a,true,p)
      progress(9)
    } else if (id === 'vault' && n === 10) {
      keypad()
      return
    } else if (a.locked) {
      sound('latch',a)
      notify('locked')
      return
    } else {
      if (
        a.open &&
        [p, world.friend.root.position, world.foe.root.position].some(
          (q) =>
            Math.abs(a.y - q.y - 1.35) < 0.5 &&
            Math.abs(q.x - a.x) < (a.a ? 0.4 : a.w / 2 + 0.24) &&
            Math.abs(q.z - a.z) < (a.a ? a.w / 2 + 0.24 : 0.4),
        )
      )
        return
      setDoor(a,!a.open,p,!!run)
    }
    sound(id==='gate'||id==='vault'?'metal':a.open?'door':'slam', a)
    if (id === 'gate' && n === 0) {
      progress(1)
      say('chat0')
    }
    if (id === 'entry' && n === 1) {
      progress(2)
      say('chat1')
    }
    return
  }
  sound('click', a)
  if (id === 'cabinet') {
    a.out = !a.out
    sound('door', a)
    if (a.out && !state.notes.includes('rule')) {
      state.notes.push('rule')
      checkpoint()
      inspect('rule')
    }
  } else if (id === 'drawer') {
    a.out = !a.out
    if (a.item === 'fuse' && n === 2) {
      if (!state.items.includes('fuse')) state.items.push('fuse')
      progress(3)
      notify('fuse')
    } else if (a.item === 'key' && n === 7) {
      state.items.push('key')
      state.notes.push('letter')
      progress(8)
      inspect('letter')
    } else if (a.item === 'key' && n >= 8) inspect('letter')
  } else if (id === 'breaker') {
    if (n === 3) {
      state.items = state.items.filter((k) => k !== 'fuse')
      progress(4)
      sound('static')
      say('chat2')
    } else notify(n < 3 ? 'needFuse' : 'on')
  } else if (id === 'salon' || id === 'dining') {
    if (n === 4) {
      state.base = id
      progress(5)
    } else if (n === 12 && id === state.base) {
      progress(13)
      film = false
    } else notify(n < 4 ? 'needPower' : state.base || 'ready')
  } else if (id === 'tv') {
    sound('static', a)
    say('static')
    spook = 2
  } else if (id === 'press') {
    if (!state.notes.includes(id)) {
      state.notes.push(id)
      checkpoint()
    }
    inspect(id)
  } else if (id === 'portrait' || id === 'plate') {
    if (state.notes.includes(id)) inspect(id)
    else if (id === 'portrait' && n < 5) {
      change('panel')
      dialog('portrait', note('still'), [['back', resume]])
    } else {
      if (!film) recordStart()
      film = true
      notify('recordhint')
    }
  } else if (id === 'reel' && n >= 11) {
    if (n === 11) {
      state.notes.push(id)
      state.items.push(id)
      progress(12)
    }
    inspect(id)
  }
}
function findTarget() {
  let { camera, items, friend, layout } = world,
    dir = camera.getWorldDirection(V()),
    pos = camera.position
  let best = null,
    score = 0
  function check(a, point=a) {
    let v = V(point.x, point.y, point.z).sub(pos),
      d = v.length()
    if (d > a.range || d < 0.04) return
    let dot = dir.dot(v.normalize())
    let factor = dot - d * 0.038
    if (dot < (a.leaf ? (d < 0.93 ? 0.22 : 0.74) : a.hide ? 0.8 : 0.83) || factor <= score) return
    if (!layout.see(p, { x: point.x, y: p.y, z: point.z }, a.block)) return
    best = a
    score = factor
  }
  for (let a of items) {
    if (a.open && a.leaf && Math.hypot(p.x - a.x, p.z - a.z) < 0.55) continue
    if (a.id === 'vault' && state.stage < 10 && p.z > 5) continue
    if (a.leaf && a.angle > .14) {
      check(a,doorAim(a))
      if (a.twin) check(a,doorAim(a,1))
    } else check(a)
  }
  if (friend.root.visible) {
    let f = friend.root.position
    check({ id: 'friend', x: f.x, y: f.y + 1.36, z: f.z, range: 3.2 })
  }
  current = best
}
function prompt() {
  let a = current
  if (hidden) return tr('leave')
  if (!a) return ''
  let { stage: n } = state
  if (a.id === 'friend' || (n === 6 && a.id === 'entry')) return tr('talk')
  if (a.leaf) return a.open ? tr('shut') : tr('open') + ' · ' + tr(a.id)
  if (a.cupboard && a.out) return tr('shut')
  if (a.slide && a.out) return tr('push')
  if (a.rig) return tr(n === 12 && state.base === a.id ? 'splice' : n >= 5 ? state.base : 'setup')
  if (a.id === 'breaker' && n >= 4) return tr('on')
  return tr(a.id)
}
function updateObjects(dt) {
  let { stage: n } = state
  for (let a of world.items) {
    if (a.leaf) {
      tickDoor(a,dt,[p,world.friend.root.visible && world.friend.root.position,
        world.foe.root.visible && world.foe.root.position])
    }
    if (a.cupboard)
      a.cupboard.rotation.y += ((a.out ? -2.94 : 0) - a.cupboard.rotation.y) * Math.min(1, dt * 6)
    if (a.slide) a.slide.position.z += ((a.out ? 0.42 : 0) - a.slide.position.z) * Math.min(1, dt * 9)
    if (a.rig) a.rig.visible = a.id === state.base
  }
  world.switch.rotation.x += ((n >= 4 ? -0.76 : 0.76) - world.switch.rotation.x) * Math.min(1, dt * 7)
  world.screen.visible = spook > 1.1
  if (world.screen.visible) {
    spook -= dt
    world.screen.scale.y = 0.74 + Math.random() * 0.23
  }
  world.marks.visible = film && n >= 9
  for(const spool of world.spools||[]) spool.rotation.z+=dt*(n>=11 && n<12?2.36:0)
}
let lastObjective = ''
function updateHUD() {
  if (!state) return
  let n = state.stage
  let label = tr('ch' + chapter(n))
  if (label !== $('chapter').textContent) $('chapter').textContent = label
  let task = tr('obj' + n) + (n === 12 ? ' · ' + tr(state.base) : '')
  if (task !== lastObjective) {
    $('task').textContent = task
    lastObjective = task
  }
  for (let [id, on] of [
    ['record', film],
    ['lamp', torch],
    ['sprint', run],
    ['crouch', duck],
  ])
    $(id).classList.toggle('on', on)
}
function record(dt) {
  show('finder', film)
  $('hud').classList.toggle('capturing',film)
  if (!film) {
    capture = 0
    return
  }
  elapsed += dt
  $('rec').textContent = '● ' + tr('recording')
  $('counter').textContent = new Date(elapsed * 1000).toISOString().slice(11, 19)
  let id = current?.id
  if ((id === 'portrait' && state.stage === 5) || (id === 'plate' && state.stage === 9)) {
    capture += dt
    $('prompt').textContent = tr('recording') + ' ' + Math.min(100, Math.floor(capture * 64)) + '%'
    if (capture > 1.56) {
      state.notes.push(id)
      progress(state.stage + 1)
      keepTape()
      film = false
      inspect(id)
    }
  } else capture = 0
}
function play(dt) {
  let { camera, layout, friend, foe } = world,
    n = state.stage
  let [s, f, shift] = input.read(dt)
  let len = Math.max(1, Math.hypot(f, s)),
    moving = !hidden && Math.hypot(f, s) > 0.13
  let sprint = (run || shift) && !duck && !exhausted && moving
  if (sprint) {
    stamina -= dt * 0.148
    if (stamina <= 0) {
      exhausted = true
      run = false
      updateHUD()
    }
  } else {
    stamina = Math.min(1, stamina + dt * 0.116)
    if (stamina > 0.34) exhausted = false
  }
  $('stamina').style.opacity = stamina >= 1 ? 0 : 1
  $('stamina').firstElementChild.style.width = Math.max(0, stamina * 100) + '%'
  let speed = moving ? (sprint ? 5.39 : duck ? 1.38 : 2.79) : 0
  let cy = Math.cos(p.yaw),
    sy = Math.sin(p.yaw)
  if (speed) {
    const x=p.x,z=p.z
    layout.move(p, ((sy * f + cy * s) * dt * speed) / len, ((-cy * f + sy * s) * dt * speed) / len)
    const distance=Math.hypot(p.x-x,p.z-z)
    speed=distance/Math.max(.0001,dt)
    walking += distance
    step -= distance
    if (distance>.0001 && step <= 0) {
      step += stride(speed,duck)
      foot(p,'player',sprint,duck)
      ai.hear(p, duck ? 1.6 : sprint ? 12 : 4.7)
    }
  }
  eye += ((hidden?.hide === 'bed' ? 0.25 : duck ? 0.97 : 1.605) - eye) * Math.min(1, dt * 11)
  camera.position.set(p.x, p.y + eye + Math.sin(walking * 5) * (prefs.gentle?0:0.021), p.z)
  camera.rotation.set(p.pitch, -p.yaw, prefs.gentle ? 0 : Math.sin(walking * 2.5) * 0.006, 'YXZ')
  cover+=((hidden?1:0)-cover)*(prefs.gentle?1:1-Math.exp(-14*dt))
  if (shelter && cover>.001) {
    camera.position.x += shelter.x*cover
    camera.position.z += shelter.z*cover
  }
  if (n === 13 && p.z > 23.54) {
    change('ending')
    return
  }
  updateObjects(dt)
  if (n < 7) ai.friend(dt, time, p, n, false)
  if (n === 5) {
    let active = film && Math.hypot(p.x + 1.75, p.z + 3) < 4
    foe.root.visible = false
    if (active && capture === 0 && current?.id==='portrait') sound('hiss',current)
    if (spook === 0 && p.z < 4) {
      spook = 1
      sound('knock', { x: 0, y: 3.6, z: -5 })
    }
  } else if (n >= 7) ai.tick(dt, time, p, duck, torch, !!hidden, n, die)
  if (!playing()) return
  if (n >= 5) {
    whisper -= dt
    if (whisper <= 0) {
      whisper = 16 + Math.random() * 18
      sound('hiss', { x: p.x - 2, y: p.y, z: p.z + 2 })
      let far = layout.doors.find(
        (d) =>
          d.id === 'door' &&
          d.open &&
          Math.abs(d.y - p.y - 1.35) < 0.4 &&
          dist(p, d) > 3 &&
          dist(p, d) < 7 &&
          dist(friend.root.position, d) > 2 &&
          dist(foe.root.position, d) > 2,
      )
      if (far) {
        setDoor(far,false,null,true)
        sound('slam', far)
      }
    }
  }
  findTarget()
  $('prompt').textContent = prompt()
  $('notice').textContent = expires > time ? tr(message) : ''
  subtitle(time < until ? line : '')
  record(dt)
  updateHUD()
  let threat = ai.state === 'chasing' || ai.state === 'attacking'
  let interference =
    film &&
    ((foe.root.visible && dist(p, foe.root.position) < 6) || (world.marks.visible && floorOf(p) === 2))
  $('view').style.filter = film
    ? 'saturate(.25) contrast(1.27) brightness(' +
      (interference && !prefs.gentle ? 1.3 + Math.sin(time * 41) * 0.32 : 1.25) +
      ')'
    : ''
  $('vignette').style.background = threat
    ? 'radial-gradient(transparent 46%,rgba(112,8,2,' + (0.34 + 0.1 * Math.sin(time * 9)) + '))'
    : ''
  let power =
    n < 4
      ? 0
      : !prefs.gentle && n >= 5 && Math.sin(time * 1.58) > 0.84
        ? Math.sin(time * 31) > 0.06
          ? 0.6
          : 0
        : n >= 7
          ? 0.26
          : 0.81
  beamPower+=((hidden?0:torch?1:film?.61:0)-beamPower)*(1-Math.exp(-18*dt))
  world.draw(time, dt, beamPower, film, power, false)
  if (film) sample(dt)
  mix(dt, mode, p, speed, threat, n > 6, !!hidden)
}
function drive(dt, ending) {
  let t = sceneTime,
    { camera, vehicle, friend, foe } = world,
    duration = ending ? 14 : 27
  let z = ending ? 25 + t * 5 : 25 + 95 * Math.pow(1 - t / duration, 1.326)
  if (t >= duration) {
    if (ending) endGame()
    else reset()
    return
  }
  let yaw = ending ? pi : 0
  p.z = z
  p.x = -1.85 + Math.sin(z * 0.09) * 0.15
  p.yaw = yaw
  let car = vehicle.root
  car.position.set(p.x, 0, z)
  car.rotation.y = yaw
  vehicle.wheel.rotation.z = 0.057 * Math.sin(t * 0.917)
  let sign = ending ? -1 : 1
  position(friend, p.x - 0.52 * sign, -0.129, z + 0.083 * sign, yaw + pi)
  friend.animate(t, dt, 0, true)
  camera.position.set(p.x + 0.49 * sign, 1.48 + Math.sin(t * 8) * 0.005, z + 0.229 * sign)
  let left = ending
    ? 0.66 * Math.max(0, Math.sin(t * 0.642))
    : 0.12 + 1.18 * Math.max(0, Math.sin((t - 2) * 0.563)) * Math.min(1, (27 - t) / 6)
  camera.rotation.set(
    -0.164 + 0.036 * Math.cos(t * 0.591) + (ending ? 0 : 0.32 * Math.max(0, (t - 21) / 6)),
    yaw + left,
    0.012 * Math.cos(t * 0.83),
    'YXZ',
  )
  if (ending && t > 10) {
    if (!foe.root.visible) sound('hiss')
    position(foe, p.x + 0.032, -0.446, z - 1.189, 0)
    foe.animate(t, dt, 0)
    let glimpse = Math.min(1, (t - 10) * 0.9)
    camera.position.x += 0.487 * glimpse
    camera.rotation.y = pi + 0.25 + (pi - 0.25) * glimpse
    camera.rotation.x = 0.136 * glimpse
  } else foe.root.visible = false
  show('finder', !ending || t > 7)
  $('rec').textContent = '● ' + tr('recording')
  $('counter').textContent = new Date((ending ? 180000 : 0) + t * 1000).toISOString().slice(11, 19)
  subtitle(
    (ending ? 'out' : 'intro') + (ending ? Math.min(3, Math.floor(t / 3.5)) : Math.floor(t / 4.5)),
  )
  $('view').style.filter = 'brightness(' + Math.min(1, t * 1.8, (duration - t) * 1.46) + ')'
  world.draw(time, dt, 0.09, false, 0, true)
  mix(dt, mode, p, 0, false, false)
}
function frame(now) {
  requestAnimationFrame(frame)
  let dt = Math.min(0.09, (now - last) / 1000 || 0.016)
  last = now
  if (!started || ['menu', 'loading', 'panel'].includes(mode)) return
  time += dt
  sceneTime += dt
  if (playing()) {
    play(dt)
    return
  }
  if (mode === 'intro' || mode === 'ending') {
    drive(dt, mode === 'ending')
    return
  }
  let { camera, friend, foe } = world
  if (mode === 'parting') {
    subtitle('go' + Math.min(2, Math.floor(sceneTime / 3.4)))
    if (sceneTime > 10.2) {
      depart()
      return
    }
    if (sceneTime > 5.5) {
      setDoor(world.layout.doors.find((d) => d.id === 'entry'),true,{x:0,z:6})
      ai.friend(dt, time, p, 6, true)
    } else friend.animate(time, dt, 0, false, 0.81)
    updateObjects(dt)
    let f = friend.root.position
    camera.position.set(0, 1.54, 5.08)
    camera.lookAt(f.x, f.y + 1.53, f.z)
    world.draw(time, dt, 0.52, false, 0.51, false)
    mix(dt, mode, p, 0, false, false)
  }
  if (mode === 'attack') {
    if (sceneTime > 1.45) {
      change('panel')
      dialog('dead', note('advice'), [
        ['retry', () => start(true)],
        ['menu', menu],
      ])
      return
    }
    let m = foe.root.position
    foe.root.rotation.y = Math.atan2(p.x - m.x, p.z - m.z)
    foe.animate(time, dt, 0, false, 1)
    // Move along the head's forward axis, even if the player was crouching or hiding.
    const q=foe.head.getWorldQuaternion(world.camera.quaternion.clone())
    const face=foe.head.localToWorld(V(0,.058,.103))
    const offset=V(0,.012,Math.max(.246,.93-sceneTime*1.49)).applyQuaternion(q)
    camera.position.copy(face).add(offset)
    camera.lookAt(face)
    if(!prefs.gentle) camera.rotateZ(Math.sin(time * 27) * 0.038)
    world.draw(time, dt, 0.26, false, 0, false)
  }
}
let input = controls(
  {
    pause,
    bag: journal,
    use,
    lamp() {
      torch = !torch
      sound('click')
    },
    record() {
      if (!hidden) {
        if (film) keepTape()
        else recordStart()
        film = !film
        sound('static')
        capture = 0
      }
    },
    crouch() {
      duck = !duck
      run = false
    },
    sprint() {
      run = !run
      duck = false
    },
  },
  playing,
  (a, b) => {
    p.yaw += a
    p.pitch = Math.max(-1.25, Math.min(1.23, p.pitch + b))
    if (hidden) p.yaw = hidden.yaw + Math.max(-0.99, Math.min(0.99, p.yaw - hidden.yaw))
  },
)
$('new').onclick = () =>
  read('game')
    ? dialog('new', note('confirm'), [
        ['restart', () => start()],
        ['back', menu],
      ])
    : start()
$('continue').onclick = () => start(true)
$('settings').onclick = () => openSettings(menu)
$('language').onclick = () => openSettings(menu, true)
$('credits').onclick = () => credits()
$('audio').onclick = () => {
  prefs.mute = !prefs.mute
  save('prefs', prefs)
  translate()
  audioSettings()
}
$('full').onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen()
    else await document.documentElement.requestFullscreen()
  } catch {}
}
if (!document.documentElement.requestFullscreen) show('full', false)
$('skip').onclick = () => {
  if (mode === 'intro') reset()
  else if (mode === 'parting') depart()
  else if (mode === 'ending') endGame()
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden && playing()) pause()
})
window.addEventListener('blur', () => input.reset())
translate()
home()
rain()
requestAnimationFrame(frame)
if (
  'serviceWorker' in navigator &&
  location.protocol !== 'file:' &&
  location.hostname !== 'appassets.androidplatform.net'
)
  navigator.serviceWorker.register('./sw.js').catch(console.warn)
if (location.hostname === 'appassets.androidplatform.net') $('version').classList.add('ready')
else if ('serviceWorker' in navigator)
  navigator.serviceWorker.ready.then(() => {
    $('version').classList.add('ready')
    $('version').title = tr('offline')
  })
