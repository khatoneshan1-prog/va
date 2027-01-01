import { timingReport } from './performance.js'
import { farewell, hold, strike } from './direction.js'
import { flip, resetPower, survival } from './power.js'
import { outcomes } from './runs.js'
import { icon } from './ui.js'
import { uniforms as lights } from './mesh.js'
let usingPhone = false,
  sceneMotion = 0,
  lastCue = '',
  lineOrigin
import { curtains, sway } from './cloth.js'
import { generate, solution, settingsForRun, safeName, itemAt } from './runs.js'
import { contents } from './drawers.js'
import { tapePolicy } from './recording.js'
import { address } from './ui.js'
let newName = '',
  difficulty = 0,
  scenario,
  seedOverride
const nightmare = () => difficulty === 2
const objective = () =>
  tr(
    difficulty === 2
      ? 'ch' + chapter(state.stage)
      : difficulty
        ? 'hard' + state.stage
        : 'obj' + state.stage,
  )
import { backSeat } from './vehicle.js'
import { phonograph } from './music-room.js'
import { moveDrawer, canTake, available } from './drawers.js'
import { subtitles, sceneStep, scenes } from './dialogue.js'
import { audioLayout, spinRecord } from './audio.js'
import { setDoor, tickDoor, restoreDoor, reachDoor, panelDistance, doorHit } from './doors.js'
import { gait } from './surfaces.js'
import { haunting } from './haunting.js'
let haunt,
  entering = 0,
  shelter,
  exitAngle = 0,
  torchLevel = 1,
  subtitleQueue = [],
  grip = { phase: 0 }
import { recordStart, sample, keepTape, latestFrame, playback, hasTape } from './recording.js'
import { V, pi } from './mesh.js'
import { dist, floorOf, elevation } from './navigation.js'
import { hunter, position } from './ai.js'
import { renderWorld } from './render.js'
import {
  prefs,
  read,
  save,
  tr,
  translate,
  home,
  dialog,
  note,
  page,
  rain,
  $,
  settings,
} from './ui.js'
import { audioStart, audioSettings, mix, sound, footstep } from './audio.js'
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
  hallKnock = false
let allowed = 0
const manual = () => prefs.subtitles && !prefs.autoTalk
const talk = subtitles(() => {
  if (scenes[mode]) {
    let [count, duration] = scenes[mode]
    const visible = Math.floor(sceneTime / duration)
    if (visible >= allowed && allowed < count) allowed++
  } else if (playing()) {
    until = 0
    line = ''
    talk.clear()
  }
}, clearExchange)
function clearExchange() {
  subtitleQueue = []
  until = 0
  line = ''
  talk.clear()
}
let loading = false,
  started = false
let portrait = false
const playing = () => mode === 'play' && !portrait
function show(id, on) {
  const el = $(id)
  if (el.hidden === !!on) el.hidden = !on
}
function change(next) {
  talk.clear()
  allowed = 0
  if (world) {
    world.holding = null
    world.monitorPlay = next === 'play'
    lights.burst.value = 0
    lights.latent.value = 0
    if (next === 'intro' || next === 'ending') sceneMotion = 0
  }
  mode = next
  world?.resetTiming?.()
  input.reset()
  if (['menu', 'panel', 'loading'].includes(next)) mix(0, next, p, 0, false, false)
  if (next !== 'panel') sceneTime = 0
  for (let k of ['hud', 'menu', 'loading', 'finder', 'skip', 'sub', 'blind', 'overlay'])
    show(k, false)
  show('hud', mode === 'play')
  show('loading', mode === 'loading')
  show('skip', ['intro', 'ending', 'parting'].includes(mode))
  if (mode === 'menu') {
    $('stats').hidden = true
    home()
    $('view').style.filter = ''
    $('vignette').style.background = ''
  }
  if (playing()) {
    $('view').style.filter = ''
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
  if (manual() && line && until > time) {
    if (line !== k && !subtitleQueue.some(([id]) => id === k)) subtitleQueue.push([k, duration])
    return
  }
  lineOrigin = p && { ...p }
  line = k
  until = manual() ? Infinity : time + duration
}
function exchange(...keys) {
  if (!manual()) subtitleQueue = []
  if (manual() && until > time && (line === keys[0] || subtitleQueue.some(([k]) => keys[0] === k)))
    return
  say(keys[0], 3.9)
  for (const k of keys.slice(1)) subtitleQueue.push([k, k === 'portraitReply' ? 1.65 : 3.75])
}
function subtitle(k) {
  talk.show(k)
}
function menu() {
  change('menu')
}
function openSettings(back, onlyLang = false) {
  settings(back, onlyLang, () => {
    audioSettings()
    if (p && state) updateHUD()
    if (line && until > time) until = manual() ? Infinity : time + 4.2
  })
}
function credits(end = false) {
  const suffix = end && state.outcome > 1 ? state.outcome : ''
  dialog(end ? 'end' + suffix : 'credits', (end ? note('after' + suffix) : '') + note('credit'), [
    ['menu', menu],
  ])
  $('panel').classList.toggle('epilogue', end)
}
function pause() {
  if (!playing()) return
  if (!shelter && state.stage !== 13 && ai.state !== 'chasing') checkpoint()
  if (film) {
    keepTape()
    recordStart()
  }
  change('panel')
  const sample = world.meter.summary()
  const report = () => prefs.stats ? timingReport(sample, world.profile, tr) : ''
  let panel = () =>
    dialog('pause', '<p>' + objective() + '</p>' + report(), [
      ['resume', resume],
      ['bag', journal],
      ['help', () => dialog('help', note('guide') + note('keys'), [['back', panel]])],
      ['settings', () => openSettings(panel)],
      ...(nightmare() ? [] : [['retry', () => start(true)]]),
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
  let items = ['lamp', 'record', 'phone', ...(nightmare() ? ['battery'] : []), ...state.items]
    .map(
      (key) =>
        '<div>' +
        icon(['receipt', 'photograph'].includes(key) ? 'credits' : key) +
        '<span>' +
        tr(key) +
        (key === 'battery' ? ' × ' + state.cells : '') +
        '</span></div>',
    )
    .join('')
  dialog('bag', '<p>' + objective() + '</p>' + '<div class="supplies">' + items + '</div>', [
    ...state.notes.map((k) => [k, () => inspect(k, journal)]),
    ...(hasTape() ? [['tape', () => playback(journal)]] : []),
    ['resume', resume],
  ])
}
function inspect(k, back = resume) {
  change('panel')
  dialog(k, page(k, state.stills?.[k], scenario), [['close', back]])
}
function checkpoint() {
  if (nightmare()) return
  state.room = {
    ...world.dynamics.capture(),
    pieces: world.loose.capture(),
    hauntedCup: world.loose.hauntedCup,
  }
  state.broadcast = world.kit.snapshot()
  state.position = { ...p }
  state.chapter = chapter(state.stage)
  state.swings = world.layout.doors.map((d) => d.sign)
  state.doors = world.layout.doors.map((d) => !!d.open)
  const previous = read('game')
  if (previous && previous.stage !== state.stage) save('backup', previous)
  // When storage is scarce, prefer a resumable checkpoint to a photograph.
  if (!save('game', state) && !(state.stills && save('game', { ...state, stills: undefined })))
    notify('nosave')
}
function progress(n, restoring = false) {
  clearExchange()
  expires = 0
  state.stage = n
  world.stage = n
  if (!restoring && (n || !world.kit.clock)) world.kit.chat('live' + n)
  if (n !== 5) lights.latent.value = 0
  world.handle.visible = n < 7 || n === 13
  world.tray.sheet.visible = n >= 7
  if (!restoring && n === 3) exchange('fuseFound', 'fuseReply')
  if (!restoring && n === 8) exchange('letterReply')
  if (!restoring && n === 9) {
    exchange('atticWhisper')
    sound('hiss', p)
  }
  if (!restoring && n === 10) exchange('counts')
  if (!restoring && n === 12) exchange('lastFilm')
  hallKnock = restoring && !!state.hallKnock
  capture = 0
  if (n === 5 && !restoring) {
    const piece = world.loose.pieces.find((q) => q.shards && q.block.l === 1 && !q.asleep)
    if (piece) piece.falling = true
    sound('sob', piece?.mesh.position ?? { x: 0, y: 3.6, z: 5 })
    exchange('chat3', 'portraitReply', 'portraitEnd')
  }
  if (n === 6) {
    world.foe.root.visible = false
    if (!restoring) {
      exchange('denial', 'panic')
      sound('hiss', world.friend.root.position)
    }
  }
  if (n === 7 && !restoring) {
    ai.reset(7, p)
    exchange('alone', 'aloneReply')
  }
  if (n === 13 && !restoring) {
    setDoor(
      world.layout.doors.find((d) => d.id === 'gate'),
      true,
      null,
      'slam',
      sound,
    )
    say('vow')
    ai.final()
    sound('ghost', world.foe.root.position)
  }
  for (let d of world.layout.doors) {
    if (d.id === 'entry') {
      d.locked = n >= 7 && n < 13
      if (n === 7 || n === 13) setDoor(d, n === 13, null, 'slam', sound)
    }
    if (d.id === 'attic') d.locked = n < 9
    if (d.id === 'vault') d.locked = n < 11
  }
  if (!restoring) checkpoint()
  updateHUD()
}
function reset(saved, arriving = false) {
  if (saved) {
    difficulty = saved.difficulty ?? 0
    newName = safeName(saved.name) || tr('visitorName')
  }
  address(newName)
  tapePolicy(nightmare())
  world.vehicle.openDoors(0)
  world.endShot = -1
  world.self.root.visible = false
  world.friend.camera.position.set(0, 0.211, 0.187)
  world.friend.camera.rotation.set(0, 0, 0)
  world.echo.root.visible = false
  world.boarded = false
  world.noiseUntil = 0
  world.tripped = world.threat = false
  if (!saved && !nightmare()) {
    save('tape', null)
    save('backup', null)
    save('previous', null)
    save('game', null)
  }
  clearExchange()
  recordStart()
  torchLevel = 1
  world.litWindow.visible = false
  state = saved || {
    name: newName,
    difficulty,
    seed: seedOverride ?? (Math.random() * 4294967296) >>> 0,
    stage: 0,
    items: [],
    notes: [],
    base: null,
    position: { x: 0, y: 0, z: 24.27, yaw: 0, pitch: 0.16 },
  }
  state.seed ??= 1982
  scenario = generate(state.seed, difficulty)
  world.rules = settingsForRun[difficulty]
  state.looted ??= []
  state.charge ??= 1
  state.cells ??= 0
  state.elapsed ??= 0
  state.cut ??= []
  resetPower(world, state)
  world.loose.reset(state)
  world.dynamics.reset(state.room)
  world.striking = false
  if (!arriving) world.kit.reset(state.broadcast)
  usingPhone = false
  lastCue = ''
  world.variant = scenario.variant
  for (const [i, a] of world.items.filter((a) => a.slide).entries()) {
    // Loot is baked separately from its drawer. Dispose its merged buffer on reroll.
    a.pickup?.traverse((m) => {
      if (m.userData.baked) m.geometry.dispose()
    })
    a.pickup?.removeFromParent()
    a.item = itemAt(scenario, i)
    a.slot = i
    a.taken = state.looted.includes(i)
    a.pickup = a.item ? contents(a.slide, a.item) : null
  }
  world.marks.children.forEach((g, i) => {
    const count = scenario.pattern[Math.floor(i / 7)]
    g.visible = i % 7 < count
    g.position.x = (7 - count) * 0.0275
  })
  p = { ...state.position }
  eye = 1.62
  run = duck = film = exhausted = false
  torch = true
  stamina = 1
  capture = elapsed = 0
  hallKnock = false
  message = line = ''
  shelter?.openGap?.(0)
  hidden = current = shelter = null
  entering = 0
  subtitleQueue = []
  grip.phase = 0
  world.recordPlayer.reset()
  haunt.reset()
  world.tray.reset(state.notes.includes('proofNote'))
  for (let [i, d] of world.layout.doors.entries()) {
    restoreDoor(d, state.doors?.[i] ?? d.defaultOpen, state.swings?.[i])
    d.locked = false
  }
  for (let a of world.items)
    if (a.slide || a.movePanel) {
      a.out = false
      if (a.movePanel) a.movePanel(4, [])
      if (a.slide) moveDrawer(a, state.stage, 1, [])
    }
  position(world.friend, 1.71, 0, 23, pi)
  if (saved && saved.stage > 1 && saved.stage <= 6) position(world.friend, 1.45, 0, 7.26, pi)
  position(world.vehicle, -1.88, 0, 25.61)
  world.vehicle.root.rotation.y = 0
  ai.reset(state.stage, p)
  progress(state.stage, !!saved)
  world.friend.root.visible = state.stage < 7
  for (let d of world.layout.doors) {
    if (doorHit(d, p.x, p.z, 0.235) && Math.abs(d.y - 1.35 - p.y) < 0.65) {
      if (d.open) restoreDoor(d, true, -d.sign)
      if (doorHit(d, p.x, p.z, 0.235)) restoreDoor(d, false)
    }
  }
  // A legacy save can be inside an area now occupied by an open leaf.
  // Search for a nearby standing point on the same landing.
  if (world.layout.hit(p.x, p.z, p.y)) {
    outer: for (let r = 0.12; r < 2; r += 0.12)
      for (let k = 0; k < 24; k++) {
        let x = p.x + r * Math.sin((k * pi) / 12),
          z = p.z + r * Math.cos((k * pi) / 12)
        if (!world.layout.hit(x, z, p.y) && Math.abs(elevation(x, z, p.y) - p.y) < 0.17) {
          p.x = x
          p.z = z
          break outer
        }
      }
  }
  updateObjects(0.5)
  // Refresh a damaged primary save only after the fallback has been
  // applied and any door or legacy position conflicts have been resolved.
  if (saved) checkpoint()
  if (!saved) notify(matchMedia('(pointer:coarse)').matches ? 'tip' : 'tipPC', 6)
  resume()
}
async function start(continuing = false) {
  if (!continuing) address(newName)
  screen.orientation?.lock?.('landscape')?.catch(() => {})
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
      layout.add(0, -1.88, 25.61, 2.04, 4.61, 'tall')
      audioLayout(layout)
      world.recordPlayer = phonograph(world, spinRecord)
      ai = hunter(world)
      haunt = haunting(world)
    }
    await audio
    world.meter.clear()
    $('progress').value = 1
    if (continuing && read('game')) reset(read('game'))
    else {
      p = { x: 0, y: 0, z: 120, yaw: 0, pitch: 0 }
      world.marks.visible = false
      world.recordPlayer.reset()
      haunt.reset()
      world.friend.startle = 0
      world.foe.root.visible = false
      world.friend.root.visible = true
      world.kit.reset()
      world.vehicle.openDoors(0)
      world.road = { z: 120, speed: 5.2, offset: 0 }
      world.kit.chat('live0')
      world.stage = 0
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
  world.vehicle.openDoors(0)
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
  clearExchange()
  film = false
  duck = false
  let f = world.friend
  position(f, 0, 0, 18.84, pi - 0.24)
  setDoor(
    world.layout.doors.find((a) => a.id === 'gate'),
    true,
    { x: 0, z: 22 },
    'hand',
    sound,
  )
  world.vehicle.root.position.set(-1.88, 0, 25.61)
  world.vehicle.root.rotation.y = 0
  sceneMotion = 0
  f.behavior = 'afraid'
  world.echo.root.visible = false
  change('parting')
}
function die() {
  world.echo.root.visible = false
  world.inGlass = false
  change('attack')
  sound('scream', world.foe.root.position)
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
            if (code === solution(scenario)) {
              let d = world.items.find((k) => k.id === 'vault')
              d.locked = false
              setDoor(d, true, p, 'hand', sound)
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
  if (!shelter) findTarget()
  if (hidden) {
    hidden = null
    exitAngle = p.yaw
    sound(shelter.openGap ? 'drawBack' : 'crawl', shelter)
    return
  }
  if (shelter) return
  let a = current
  if (!a) return
  if (a.hide) {
    if (film) keepTape()
    current = null
    if (!nightmare()) torch = false
    ai.hide(p, duck, torch)
    hidden = shelter = a
    entering = 0
    exitAngle = p.yaw
    sound(a.openGap ? 'draw' : 'crawl', a)
    film = run = false
    $('blind').className = a.hide
    p.yaw = a.yaw
    p.pitch = 0
    show('blind', true)
    return
  }
  let { id } = a,
    n = state.stage
  if (a.lever) {
    if (n < 4 || state.outage) {
      notify('needPower')
      return
    }
    flip(world, state, a.circuit)
    sound('click', a)
    ai.hear(p, 4)
    return
  }
  if (id === 'friend') {
    if (n === 6 && p.z > 5.3 && floorOf(p) === 0) parting()
    else if (n === 6) exchange('panic')
    else if (state.notes.includes('press') && !state.discussedNews) {
      state.discussedNews = true
      exchange('paperAsk', 'paperAnswer', 'paperPromise')
    } else if (n === 3) exchange('fuseReply')
    else if (n === 4) exchange('secondCamera', 'frameAnswer')
    else if (n === 5) exchange('portraitEnd')
    else exchange(n < 2 ? 'chat0' : 'chat1')
    return
  }
  if (id === 'develop') {
    if (world.tray.complete) {
      say('pressStill')
    } else if (n === 13) {
      notify('unsafe')
    } else if (n < 7) {
      say('noPaper')
    } else if (ai.state === 'chasing' || ai.state === 'attacking') {
      notify('unsafe')
    } else if (world.tray.start()) {
      sound('expose', a)
      ai.hear(p, 3.8)
    }
    return
  }
  if (id === 'gramophone') {
    if (world.recordPlayer.start() && n >= 7 && !state.heardRecord) {
      state.heardRecord = true
      if (!state.notes.includes('recordNote')) state.notes.push('recordNote')
      checkpoint()
      exchange('musicFirst', 'musicSecond')
    }
    return
  }
  // Working the latch slowly while crouched carries less than a slam.
  ai.hear(p, duck && (a.leaf || a.slide) ? 3.4 : 7)
  if ((id === 'entry' || id === 'gate') && n === 6) {
    parting()
    return
  }
  if (a.leaf) {
    if (!reachDoor(a, p)) return
    if (id === 'entry' && a.locked) {
      sound('locked', a)
      notify('sealed')
      return
    }
    if (id === 'attic' && n === 8) {
      a.locked = false
      setDoor(a, true, p, 'hand', sound)
      progress(9)
    } else if (id === 'vault' && n === 10) {
      keypad()
      return
    } else if (a.locked) {
      sound('locked', a)
      notify(a.id === 'vault' ? 'needCode' : 'locked')
      return
    } else {
      if (a.motion && !a.motion.blocked) return
      if (a.motion?.blocked) {
        setDoor(a, false, p, 'hand', sound)
        return
      }
      if (a.open && doorHit(a, p.x, p.z, 0.26, 0)) {
        notify('stepBack')
        return
      }
      setDoor(a, !a.open, p, 'hand', sound)
    }
    if (id === 'gate' && n === 0) {
      progress(1)
      exchange('chat0', 'gateReply', 'gateEnd')
    }
    if (id === 'entry' && n === 1) {
      progress(2)
      say('chat1')
    }
    return
  }
  if (!a.slide && !a.cupboard && !['gramophone', 'tv', 'breaker', 'reel'].includes(a.id))
    sound('click', a)
  if (a.track) {
    a.out = !a.out
    if (a.out && !a.fridge)
      for (const other of world.items)
        if (other !== a && other.track?.parent === a.track.parent) other.out = false
    sound(a.fridge ? 'iron' : a.out ? 'draw' : 'drawBack', a)
  } else if (id === 'cabinet') {
    a.out = !a.out
    sound(a.out ? 'draw' : 'drawBack', a)
    if (a.out && !state.notes.includes('rule')) {
      state.notes.push('rule')
      checkpoint()
      inspect('rule')
    }
  } else if (id === 'drawer') {
    if (!canTake(a, n)) {
      if (a.out && available(a, n)) {
        if (a.stopped) notify('drawerSpace')
        return
      }
      a.out = !a.out
      if (a.out)
        for (const other of world.items)
          if (other !== a && other.slide?.parent === a.slide.parent) other.out = false
      sound(a.out ? 'pullDrawer' : 'pushDrawer', a)
      return
    }
    a.pickup.visible = false
    sound('collect', a)
    a.taken = true
    state.looted.push(a.slot)
    if (a.item === 'battery') {
      if (state.charge < 0.01) {
        state.charge = 1
        torch = true
      } else state.cells++
      notify('battery')
      return
    }
    state.items.push(a.item)
    if (!['key', 'fuse'].includes(a.item)) {
      state.notes.push(a.item)
      checkpoint()
      inspect(a.item)
      return
    }
    if (a.item === 'fuse') {
      progress(3)
      notify('fuse')
    } else {
      state.notes.push('letter')
      progress(8)
      inspect('letter')
    }
  } else if (id === 'breaker') {
    if (state.outage) {
      state.outage = false
      state.cut = []
      resetPower(world, state)
      sound('breaker', a)
      notify('on')
      checkpoint()
    } else if (n === 3) {
      state.items = state.items.filter((k) => k !== 'fuse')
      progress(4)
      sound('breaker', a)
      exchange('chat2', 'stepsReply', 'stepsEnd')
    } else notify(n < 3 ? 'needFuse' : 'on')
  } else if (id === 'salon' || id === 'dining') {
    if (n === 4) {
      state.base = id
      progress(5)
    } else if (n === 12 && id === state.base) {
      const paths = outcomes(state)
      function finish(path) {
        state.outcome = path
        film = false
        progress(13)
        resume()
      }
      if (paths.length === 1) finish(1)
      else {
        change('panel')
        dialog('finish', note('decide'), [
          ...paths.map((path) => ['route' + path, () => finish(path)]),
          ['back', resume],
        ])
      }
    } else notify(n < 4 ? 'needPower' : id === state.base ? 'ready' : state.base)
  } else if (id === 'bird') {
    if (!haunt.wind()) return
    exchange('birdSong', 'birdReply')
  } else if (id === 'tv') {
    if (world.receiver.active) {
      world.receiver.stop()
      sound('click', a)
    } else if (haunt.tune(n, ai.state)) {
      sound('tune', a)
      if (n < 7 && !state.sawHall) {
        state.sawHall = true
        say('static')
      }
      if (n >= 7 && !state.sawExit) {
        state.sawExit = true
        say('tvDoor')
      }
    } else sound('click', a)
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
      sound('latch', a)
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
  function check(a, target = a) {
    if (!a.leaf && !a.block && Math.abs(a.y - pos.y) > 2.35) return
    if (a.leaf && !reachDoor(a, p)) return
    if (a.block && a.block.l !== floorOf(p)) return
    if (
      a.hide &&
      ((p.x - a.x) * Math.sin(a.yaw) - (p.z - a.z) * Math.cos(a.yaw) < 0.055 ||
        Math.abs(p.y - a.block.l * 3.6) > 0.29)
    )
      return
    let v = V(target.x, target.y, target.z).sub(pos),
      d = v.length()
    const subject =
      (a.id === 'portrait' && state.stage === 5 && p.z < -3) ||
      (a.id === 'plate' && state.stage === 9 && p.z > -7.65)
    if (d > (subject ? 7.4 : a.range) || d < 0.04) return
    if (subject && floorOf(p) !== (a.id === 'portrait' ? 0 : 2)) return
    let dot = dir.dot(v.normalize())
    let factor =
      dot -
      d * (a.slide ? 0.002 : 0.023) +
      (film && subject ? 0.32 : 0) +
      (a.slide && a.out && available(a, state.stage) ? 0.035 : 0) +
      (a.track && a.out ? 0.026 : 0) +
      (a.leaf && !a.open ? 0.065 : 0) -
      (a.leaf && a.open ? 0.082 : 0)
    const radius = a.hide
      ? 0.91
      : a.track
        ? 0.59
        : a.slide
          ? 0.285
          : a.id === 'friend'
            ? 0.31
            : a.rig
              ? 0.44
              : a.id === 'portrait'
                ? 0.65
                : 0.335
    if (
      dot <= 0 ||
      (!a.leaf &&
        d * Math.sqrt(Math.max(0, 1 - dot * dot)) >
          (subject ? Math.max(0.45, d * 0.18) : radius)) ||
      factor <= score
    )
      return
    if (!layout.see(p, { x: target.x, y: p.y, z: target.z }, a.block, a.obstructions)) return
    best = a
    score = factor
  }
  for (let a of items) {
    if (a.leaf) {
      if (a.id === 'vault' && state.stage < 10 && p.z > 5) continue
      if (
        a.id === 'entry' &&
        state.stage === 6 &&
        p.z < 9 &&
        p.z > 6.8 &&
        Math.abs(p.x) < 1.22 &&
        dir.z > 0.94
      ) {
        // The meeting point at the threshold is a story trigger, not a close action.
        check(a)
        continue
      }
      if (!reachDoor(a, p)) continue
      const t = panelDistance(a, pos, dir)
      if (Number.isFinite(t)) check(a, pos.clone().addScaledVector(dir, t))
      continue
    }
    if (a.rig && a.rig.visible) {
      // Once set up the lens is at eye level, high above the case latch.
      check(a, { x: a.rig.position.x, y: a.rig.position.y + 0.48, z: a.rig.position.z + 0.16 })
    }
    if (a.id === 'tv' && p.z <= a.z) continue
    if (a.track) {
      if ((p.x - a.x) * Math.sin(a.angle) + (p.z - a.z) * Math.cos(a.angle) < -0.09) continue
      const centre = a.track.localToWorld(V(a.fridge ? -a.width / 2 : 0, 0, 0.048))
      check(a, centre)
      if (a.out) check(a)
      continue
    }
    if (a.cupboard) {
      if (p.z >= a.z) continue
      check(a)
      check(a, { x: a.x - a.cupboard.position.x - 0.232, y: a.y, z: a.z })
      continue
    }
    if (a.slide) {
      if ((p.z - a.face) * a.direction < 0.04) continue
      const z = a.z + a.direction * a.slide.position.z
      // Keep the moving grip and visible contents within the interaction area.
      const x = Math.min(
        a.x + 0.68,
        Math.max(a.x - 0.68, pos.x + dir.x * ((z - pos.z) / (dir.z || 0.0001))),
      )
      check(a, { x, y: a.y, z })
      if (a.out) check(a)
      if (a.out) check(a, { x: a.x, y: a.y - 0.048, z: z - 0.3 * a.direction })
      continue
    }
    check(a)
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
  if (shelter) return ''
  if (!a) return ''
  let { stage: n } = state
  if (a.id === 'friend' || (n === 6 && a.id === 'entry')) return tr('talk')
  if (a.leaf && a.id === 'attic' && n === 8) return tr('unlock') + ' · ' + tr('attic')
  if (a.leaf && a.id === 'vault' && n === 10) return tr('enterCode')
  if (a.leaf && a.motion?.blocked) return tr('shut')
  if (a.leaf && a.motion) return tr('movingDoor')
  if (a.leaf && a.locked) return tr('padlock') + ' · ' + tr(a.id)
  if (a.leaf) return a.open ? tr('shut') : tr('open') + ' · ' + tr(a.id)
  if (a.id === 'develop') {
    if (world.tray.active) return world.tray.complete || !torch ? '' : tr('dimLamp')
    if (world.tray.complete || n < 7 || n === 13) return tr('lookTray')
  }
  if (a.id === 'tv' && world.receiver.active) return tr('tvOff')
  if (a.id === 'gramophone' && world.recordPlayer.playing) return tr('spinning')
  if (a.fridge && a.stalled) return tr('stepBack')
  if (a.track && a.out) return tr('shutCabinet')
  if (a.cupboard && a.out) return tr('shutCabinet')
  if (a.slide && a.out) {
    if (canTake(a, n))
      return tr(a.item === 'key' ? 'takeKey' : a.item === 'fuse' ? 'takeFuse' : a.item)
    if (available(a, n)) return a.stopped ? tr('drawerSpace') : ''
    return tr('push')
  }
  if (a.rig) {
    if (n < 5) return tr('setup')
    if (state.base !== a.id) return tr('otherBase') + ' · ' + tr(state.base)
    return tr(n === 12 ? 'splice' : 'ready')
  }
  if (a.id === 'breaker' && n >= 4) return tr(state.outage ? 'resetBreaker' : 'on')
  if (a.lever) return tr(state.cut.includes(a.circuit) ? 'switchOn' : 'switchOff')
  return tr(a.id)
}
function updateObjects(dt) {
  let { stage: n } = state
  const bodies = mode === 'parting' ? [] : [p]
  for (let m of [world.friend, world.foe]) if (m.root.visible) bodies.push(m.root.position)
  world.clock.hand.rotation.z = n < 7 ? 0 : 0.314
  world.clock.weight.rotation.z = n < 7 ? 0.255 * Math.sin(time * 3.14) : 0

  if (n === 11)
    for (let [i, spool] of world.spools.entries()) spool.rotation.z += dt * (i ? 0.7 : 0.89)
  for (let a of world.items) {
    if (a.leaf) {
      tickDoor(a, dt, bodies)
    }
    if (a.movePanel) a.movePanel(dt, bodies)
    if (a.slide) moveDrawer(a, n, dt, bodies)
    if (a.rig) a.rig.visible = a.id === state.base
  }
  world.switch.rotation.x +=
    ((n >= 4 && !state.outage ? -0.76 : 0.76) - world.switch.rotation.x) * Math.min(1, dt * 7)
  world.marks.visible = film && n >= 9
}
let lastObjective = ''
function updateHUD() {
  if (!state) return
  let n = state.stage
  let label = tr('ch' + chapter(n))
  if (label !== $('chapter').textContent) $('chapter').textContent = label
  let task = objective()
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
function updateCounter(seconds) {
  const total = Math.floor(seconds)
  if (total === displayedSecond) return
  displayedSecond = total
  $('counter').textContent = [Math.floor(total / 3600), Math.floor(total / 60) % 60, total % 60]
    .map((n) => String(n).padStart(2, '0'))
    .join(':')
}
let displayedSecond = -1
function record(dt) {
  show('finder', film)
  if (!film) {
    capture = 0
    return
  }
  elapsed += dt
  $('rec').textContent = '● ' + tr('recording')
  updateCounter(elapsed)
  let id = current?.id
  if ((id === 'portrait' && state.stage === 5) || (id === 'plate' && state.stage === 9)) {
    capture += dt
    $('rec').textContent =
      '● ' + tr('recording') + ' ' + Math.min(100, Math.floor(capture * 64)) + '%'
    $('prompt').textContent = ''
    if (capture > 1.56) {
      state.notes.push(id)
      const frame = latestFrame()
      if (frame) state.stills = { ...state.stills, [id]: frame }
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
  entering = Math.min(1, Math.max(0, entering + dt * (hidden ? 1.78 : -2.03)))
  if (!entering && !hidden && shelter) {
    shelter.openGap?.(0)
    shelter = null
    show('blind', false)
  }
  $('blind').style.opacity = entering
  let len = Math.max(1, Math.hypot(f, s)),
    moving = !shelter && Math.hypot(f, s) > 0.13
  let sprint = (run || shift) && !duck && !exhausted && moving
  let speed = moving ? (sprint ? 5.39 : duck ? 1.38 : 2.79) : 0
  let cy = Math.cos(p.yaw),
    sy = Math.sin(p.yaw)
  world.dynamics.tick(
    dt,
    p,
    ((sy * f + cy * s) * speed) / len,
    ((-cy * f + sy * s) * speed) / len,
    ai,
    impactNoise,
  )
  if (speed) {
    let before = { ...p }
    layout.move(p, ((sy * f + cy * s) * dt * speed) / len, ((-cy * f + sy * s) * dt * speed) / len)
    let traveled = dist(p, before)
    speed = traveled / Math.max(0.001, dt)
    if (gait(grip, traveled, speed)) {
      footstep(p, 'player', speed)
      ai.hear(p, duck ? 1.6 : sprint ? 12 : 4.7)
    }
  }
  if (sprint && speed > 0.15) {
    stamina = Math.max(0, stamina - dt * 0.148 * Math.min(1, speed / 5.39))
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
  let u = entering * entering * (3 - 2 * entering)
  eye += ((duck ? 0.97 : 1.605) - eye) * Math.min(1, dt * 11)
  const bob = Math.cos(grip.phase * 2 * pi) * Math.min(1, speed * 0.55) * (prefs.gentle ? 0.25 : 1)
  camera.position.set(p.x, p.y + eye + 0.019 * bob, p.z)
  let yaw = p.yaw
  if (shelter) {
    let h = shelter
    const a = h.yaw,
      bed = h.hide !== 'wardrobe'
    const smooth = (x) => {
      x = Math.max(0, Math.min(1, x))
      return x * x * (3 - 2 * x)
    }
    const forward = smooth((entering - 0.48) / 0.36)
    const align = smooth((entering - 0.08) / 0.4)
    const depth = bed ? 0.39 : 0.43
    // Get down to the floor before sliding underneath the bed. Settle
    // behind the join between both doors before drawing them almost shut.
    const edge = 0.169 - (0.169 + depth) * forward
    camera.position.x += (h.x + Math.sin(a) * edge - p.x) * align
    camera.position.z += (h.z - Math.cos(a) * edge - p.z) * align
    camera.position.y +=
      (p.y + (bed ? 0.211 : 1.474) - camera.position.y) * smooth(entering / (bed ? 0.34 : 0.67))
    const gap = 0.68 * smooth(entering / 0.36) - 0.583 * smooth((entering - 0.74) / 0.26)
    h.openGap?.(gap)
    if (hidden)
      yaw = exitAngle + Math.atan2(Math.sin(p.yaw - exitAngle), Math.cos(p.yaw - exitAngle)) * u
  }
  camera.rotation.set(p.pitch, -yaw, 0.007 * bob + 0.016 * Math.sin(u * pi), 'YXZ')
  if (n === 13 && p.z > 23.54 && Math.hypot(p.x + 1.88, p.z - 25.61) < 2.85) {
    clearExchange()
    $('vignette').style.background = ''
    change('ending')
    return
  }
  torch = survival(world, state, p, dt, torch, hidden, ai, notify)
  world.loose.tick(state, dt, p, moving ? (sprint ? 5.39 : speed) : 0, ai, impactNoise)
  function impactNoise(reaction = 'liveNoise') {
    world.kit.chat(reaction)
    $('noise').textContent = tr('heard')
    $('noise').hidden = false
    world.noiseUntil = time + 2.35
  }
  if (world.striking || !(time < world.noiseUntil)) $('noise').hidden = true
  show('charge', nightmare())
  if (nightmare()) $('charge').textContent = Math.ceil(100 * state.charge) + '%  +' + state.cells
  curtains(world.drapes, p, time, dt)
  sway(world, p, time, dt, haunt.active || world.striking)
  updateObjects(dt)
  if (line && lineOrigin && (dist(p, lineOrigin) > 9 || floorOf(p) !== floorOf(lineOrigin)))
    clearExchange()
  if (time >= until && subtitleQueue.length) say(...subtitleQueue.shift())
  subtitle(time < until ? line : '')
  friend.speaking = talk.speakingAsArman
  world.recordPlayer.tick(dt, ai)
  if (n < 7) ai.friend(dt, time, p, n, false)
  if (n === 5) {
    foe.root.visible = false
    const focused = film && current?.id === 'portrait'
    lights.latent.value = focused ? Math.min(1, Math.max(0, (capture - 0.19) * 1.24)) : 0
    if (focused && capture === 0)
      sound(
        'shutter',
        world.items.find((a) => a.id === 'portrait'),
      )
    if (focused && capture < 1.16 && capture + dt >= 1.16) {
      sound('inhale', { x: p.x + 0.3, y: p.y + 1.51, z: p.z - 0.15 })
      friend.startle = 1.44
    }
    if (focused && capture >= 0.82 && capture < 1.018 && !prefs.gentle) torchLevel *= 0.48
    if (focused && capture >= 1.018 && capture < 1.443) {
      if (!world.striking) {
        clearExchange()
        sound('strike', p)
        world.kit.chat('liveCrash')
        world.striking = true
      }
      strike(world, Math.min(1, (capture - 1.018) * 4.8), time, dt, prefs.gentle)
    } else world.striking = false
    if (!hallKnock && p.z < 4) {
      state.hallKnock = hallKnock = true
      const door = world.layout.doors.find((a) => a.id === 'entry')
      if (door.open) setDoor(door, false, null, 'slam', sound)
      else sound('knock', door)
    }
  } else if (n >= 7) ai.tick(dt, time, p, duck, torch, !!hidden, n, die)
  if (!playing()) return
  let dread = haunt.tick(dt, time, p, n, film, hidden, speed, ai.state, prefs.gentle, torch)
  lights.burst.value = n === 5 && world.striking ? (prefs.gentle ? 0.35 : 1.5) : 0
  if (n === 5 && world.striking && !prefs.gentle) {
    dread.lamps *= 0.14
    dread.beam = 0.39 + 0.45 * Math.pow(Math.cos(36 * time), 2)
  }
  if (dread.reaction) world.kit.chat(dread.reaction)
  if (dread.printed) say('pressReply')
  if (world.tray.complete && !state.notes.includes('proofNote')) {
    state.notes.push('proofNote')
    checkpoint()
  }
  if (dread.answer) say('tvAnswer')
  const busy = ai.state === 'chasing' || ai.state === 'attacking' || !!hidden || !!haunt.active
  if (world.projector.update(dt, time, p, n, prefs.gentle, busy, film)) {
    sound('filmBreak', world.spools[0].position)
    sound('scrape', world.chair.position)
    if (time >= until && !subtitleQueue.length) say('chairReply')
  }
  if (n === 11) world.projector.swivel(dt, p)
  if (prefs.gentle) {
    dread.lamps = Math.max(0.82, dread.lamps)
    dread.beam = 1
  }
  if (!shelter) findTarget()
  let hint = prompt()
  if ($('prompt').textContent !== hint) $('prompt').textContent = hint
  const notice = expires > time ? tr(message) : ''
  if ($('notice').textContent !== notice) $('notice').textContent = notice
  record(dt)
  updateHUD()
  let threat = ai.state === 'chasing' || ai.state === 'attacking'
  let interference =
    film &&
    ((haunt.active === 'negative' && world.echo.root.visible) ||
      (foe.root.visible && dist(p, foe.root.position) < 6) ||
      (world.marks.visible && floorOf(p) === 2))
  $('view').style.filter = film
    ? 'saturate(.32) contrast(1.12) brightness(' +
      (interference && !prefs.gentle ? 1.055 + Math.sin(time * 19) * 0.113 : 1.08) +
      ')'
    : ''
  $('vignette').style.background = threat
    ? 'radial-gradient(transparent 46%,rgba(112,8,2,' + (0.34 + 0.1 * Math.sin(time * 9)) + '))'
    : ''
  if (hidden?.openGap && entering === 1) hidden.openGap(0.097 * (dread.aperture ?? 1))
  let power = (n < 4 || state.outage ? 0 : n >= 7 ? 0.48 : 0.81) * dread.lamps
  torchLevel +=
    ((hidden && !nightmare() ? 0 : torch ? 1 : film ? 0.12 : 0) - torchLevel) * Math.min(1, dt * 16)
  if (haunt.active !== lastCue) {
    lastCue = haunt.active
    if (['whisper', 'breath', 'knock'].includes(lastCue)) {
      world.kit.chat('liveWhisper')
    }
  }
  if (threat && !world.threat) {
    world.kit.chat('liveHunt')
    clearExchange()
  }
  if (state.outage && !world.tripped) {
    world.kit.chat('liveTrip')
  }
  world.tripped = state.outage
  world.threat = threat
  world.speed = speed
  world.player = p
  world.duck = duck
  world.holding = shelter ? null : film ? 'record' : usingPhone ? 'live' : torch ? 'light' : null
  $('phone').classList.toggle('on', world.holding === 'live')
  world.draw(
    time,
    dt,
    torchLevel * dread.beam,
    film,
    power,
    false,
    film ? () => sample(dt, interference && !prefs.gentle, world.kit.monitor) : null,
  )
  mix(dt, mode, p, speed, threat, n > 6, { ...dread, hidden: !!hidden })
}
function drive(dt, ending) {
  let t = sceneTime,
    { camera, vehicle, friend, foe } = world,
    duration = ending ? 14 : 27
  sceneMotion += dt
  const road = world.road
  if (!ending) {
    const cruising = manual() && allowed < 6
    if (manual()) {
      const distance = road.z - 25.61
      const desired = Math.min(cruising ? 6.9 : 9.8, Math.sqrt(Math.max(0, distance * 3.6)))
      road.speed += Math.max(-2.4 * dt, Math.min(dt * 1.52, desired - road.speed))
      road.z = Math.max(25.61, road.z - road.speed * dt)
      if (cruising && road.z < 105) {
        road.z += 34
        road.offset += 34
      }
      if (t > duration - 1.13 && road.z > 25.63) sceneTime = t = duration - 1.13
    } else {
      road.z = 25.61 + 94.39 * Math.pow(Math.max(0, 1 - t / duration), 1.326)
    }
    world.signals[0].visible = false
    world.signals[1].visible = true
  }
  let z = ending ? 25.61 + 78 * (1 - Math.exp(-Math.max(0, sceneMotion - 1.76) * 0.07)) : road.z
  if (t >= duration) {
    if (ending) endGame()
    else {
      road.exit = 0
      road.beat = -1
      sound('latch')
      change('alight')
      show('skip', true)
    }
    return
  }
  if (ending && state.outcome > 1) {
    const evidence = state.outcome === 2
    const shot = Math.min(3, Math.floor(t / 3.5))
    subtitle((evidence ? 'proof' : 'free') + shot)
    friend.root.visible = false
    foe.root.visible = false
    world.vehicle.root.position.set(-1.88, 0, 25.61)
    world.holding = shot === 0 ? 'live' : null
    if (evidence) {
      if (shot < 2) {
        camera.position.set(1.46 - 0.18 * t, -1.92, 6.11 + 0.063 * t)
        camera.lookAt(0, -2.16, 8.29)
        world.spools[0].rotation.z += dt * 2
      } else {
        camera.position.set(-1.41, 1.42 + 0.02 * Math.sin(time), 25.5)
        camera.lookAt(-0.98, 1.23, 26.86)
        if (shot === 3) camera.rotation.z += 0.044 * Math.cos(time)
      }
    } else {
      camera.position.set(0.66 - 0.04 * t, 1.63, 19.5 + 0.23 * t)
      camera.lookAt(0.2, shot > 1 ? 4.7 : 1.55, 9.12)
      if (t > 3.5 && t < 9.5) {
        foe.root.visible = true
        foe.root.position.set(0, 0, 10 + (t - 3.5) * 0.81)
        foe.root.rotation.y = 0
        foe.phase += dt
        foe.animate(time, dt, 0.81, false, 0, 'observing')
      }
    }
    if (shot !== world.endShot) {
      world.endShot = shot
      sound(
        evidence
          ? ['startProjector', 'shutter', 'knock', 'filmBreak'][shot]
          : ['latch', 'hinge', 'inhale', 'click'][shot],
      )
    }
    $('view').style.filter = 'brightness(' + Math.min(1, t * 1.8, (duration - t) * 1.46) + ')'
    world.draw(time, dt, evidence ? 0.59 : 0.16, false, evidence ? 0.2 : 0.81, false)
    mix(
      dt,
      'play',
      {
        x: camera.position.x,
        y: camera.position.y - 1.5,
        z: camera.position.z,
        yaw: -camera.rotation.y,
      },
      0,
      false,
      false,
    )
    return
  }
  world.holding = !ending && t < 3.6 ? 'live' : null
  world.litWindow.visible = !ending && (manual() ? road.z > 31.8 : t < 22.5)
  let yaw = ending ? pi : 0
  p.z = z
  p.x = -1.85 + Math.sin(((z - 25.61) * pi) / 17) * 0.084
  p.yaw = yaw
  let car = vehicle.root
  car.position.set(p.x, 0, z)
  car.rotation.y = yaw
  const sweep = vehicle.move(time, ending ? z : z - road.offset, time)
  let sign = ending ? -1 : 1
  position(friend, p.x - 0.469 * sign, -0.303, z + 0.153 * sign, yaw + pi)
  subtitle(
    ending
      ? 'out' + Math.min(3, Math.floor(t / 3.5))
      : manual() && allowed >= 6
        ? ''
        : 'intro' + Math.floor(t / 4.5),
  )
  friend.speaking = talk.speakingAsArman
  friend.animate(time, dt, 0, true, ending ? 0.84 : 0.19, 'driving')
  camera.position.set(
    p.x + 0.455 * sign,
    1.35 + Math.sin(sceneMotion * 8) * 0.005,
    z + 0.217 * sign,
  )
  let left = ending
    ? 0.66 * Math.max(0, Math.sin(t * 0.642))
    : 0.12 + 0.88 * Math.max(0, Math.sin((sceneMotion - 2) * 0.563)) * Math.min(1, (27 - t) / 8)
  const glance = ending ? 0 : Math.min(1, Math.max(0, (39 - z) / 8))
  const tilt = glance * glance * (3 - 2 * glance)
  // Look past the headliner at the second floor before Arman points it out.
  camera.position.y -= 0.151 * tilt
  camera.position.z -= 0.31 * tilt
  camera.rotation.set(
    (-0.164 + 0.036 * Math.cos(sceneMotion * 0.591)) * (1 - tilt) + tilt * 0.244,
    yaw + left * (1 - tilt) - tilt * 0.29,
    0.012 * Math.cos(sceneMotion * 0.83),
    'YXZ',
  )
  if (ending) {
    // Reverse the boarding movement before the return drive.
    const u = Math.min(1, t / 1.76),
      s = u * u * (3 - 2 * u)
    const open = Math.min(1, u * 5, Math.max(0, (1 - u) * 3.4))
    vehicle.openDoors(open * open * (3 - 2 * open))
    camera.position.x -= 1.17 * (1 - s)
    camera.position.z += 0.42 * Math.sin(s * pi)
    camera.position.y += 0.23 * (1 - s) - 0.29 * Math.sin(s * pi)
    camera.rotation.y += 1.38 * (1 - s)
    camera.rotation.z -= 0.09 * Math.sin(s * pi)
    if (t > 1.61 && !world.boarded) {
      world.boarded = true
      sound('latch')
    }
  }
  // The third line can be held indefinitely. Turn only once the last line begins.
  const reveal = (scenes.ending[0] - 1) * scenes.ending[1]
  if (ending && t >= reveal) {
    backSeat(foe, p.x, z, t, dt)
    const turn = Math.min(1, (t - reveal) * 0.9),
      glimpse = turn * turn * (3 - 2 * turn)
    camera.position.x += 0.455 * glimpse
    camera.position.y -= 0.123 * glimpse
    camera.position.z += 0.232 * glimpse
    camera.rotation.y += (2 * pi - camera.rotation.y) * glimpse
    camera.rotation.x += (-0.089 - camera.rotation.x) * glimpse
  } else foe.root.visible = false
  show('finder', !ending || t > 7)
  $('rec').textContent = '● ' + tr('recording')
  updateCounter(world.kit.clock)
  $('view').style.filter =
    'brightness(' + Math.min(1, sceneMotion * 1.8, (duration - t) * 1.46) + ')'
  world.draw(time, dt, 0.09, false, 0, true)
  mix(dt, mode, p, 0, false, false, { sweep, whisper: ending && t >= reveal })
}
// An exchange recorded from the two actual lenses. The final pan follows
// Arman's wrist back to the gate when the knocks interrupt his take.
function reportAtGate(t, dt) {
  const {
    camera: c,
    friend: f,
    self: m,
    echo,
    g = world.layout.doors.find((d) => d.id === 'gate'),
  } = world
  const shot = t < 4.15 ? 0 : t < 7.7 ? 1 : t < 8.65 ? 2 : t < 9.96 ? 3 : 4
  if (t >= 11.52) {
    f.camera.position.set(0, 0.211, 0.187)
    f.camera.rotation.set(0, 0, 0)
    echo.root.visible = false
    reset(undefined, true)
    return
  }
  if (shot !== world.road.beat) {
    world.road.beat = shot
    if (!shot) restoreDoor(g, false)
    if (shot === 1) world.kit.chat('aside4')
    if (shot === 2) {
      sound('knock', g)
      world.kit.chat('liveCrash')
    }
    if (shot === 3) setDoor(g, true, { x: 0, z: 23 }, 'hand', sound)
    if (shot === 4) setDoor(g, false, null, 'slam', sound)
  }
  tickDoor(g, dt, [])
  subtitle(shot === 0 ? 'hello' : shot === 1 ? 'challenge' : shot >= 3 ? 'who' : '')
  show('finder', true)
  updateCounter(world.kit.clock)
  const pan = Math.max(0, Math.min(1, (t - 7.7) / 1.09))
  const turn = pan * pan * (3 - 2 * pan)
  for (const actor of [f, m]) {
    const isMe = actor === m
    actor.speaking = isMe ? talk.talking && !talk.speakingAsArman : talk.speakingAsArman
    actor.root.position.set(isMe ? 0.24 : 1.43, 0, isMe ? 22.16 : 23.38)
    actor.root.rotation.y = isMe ? 0.773 + turn * 1.96 : pi + 0.773 - 0.29 * turn
    actor.animate(time, dt, 0, false, shot >= 2 ? 0.97 : 0.08)
    actor.head.rotation.y = -actor.body.rotation.y + 0.038 * Math.sin(t * 3)
    hold(actor, 'record', time, 0.045)
    actor.root.visible = isMe ? shot !== 0 && shot !== 1 : shot === 1 || shot === 2
  }
  const rig = shot === 0 ? f : m
  if (shot === 0) m.root.visible = true
  if (shot >= 2) m.root.visible = false
  rig.camera.localToWorld(c.position.set(0, 0.034, 0.158))
  const subject = shot === 0 ? m : f,
    q = subject.root.position
  if (shot >= 2) {
    c.position.set(1.43 - turn * 0.93, 1.55 + 0.012 * Math.cos(t * 5), 23.38)
    f.root.visible = false
    m.root.visible = turn < 0.83
  }
  const aim = shot >= 2 ? m.root.position : q
  c.lookAt(
    aim.x * (1 - turn),
    1.51 + 0.013 * Math.sin(time * 3.35),
    aim.z * (1 - turn) + turn * 13.1,
  )
  c.rotation.z = 0.019 * Math.sin(t * 2.36) + Math.sin(turn * pi) * 0.069
  echo.root.visible = shot === 3 && t > 9.24 && t < 9.83
  if (echo.root.visible) {
    echo.root.position.set(-1.94 + 6.9 * (t - 9.24), 0, 13.76)
    echo.root.rotation.y = pi * 0.47
    echo.phase += dt * 6
    echo.animate(time, dt, 4.5, false, 0, 'stalking')
  }
  $('view').style.filter = 'brightness(' + Math.min(1, t * 3.6, (11.52 - t) * 2.9) + ')'
  world.draw(time, dt, 0.58, true, 0, false)
  mix(dt, 'play', { x: c.position.x, y: 0, z: c.position.z, yaw: -c.rotation.y }, 0, false, false)
}
function frame(now) {
  fitScreen()
  requestAnimationFrame(frame)
  // The driving spline and alighting rig can follow elapsed time without
  // tunnelling. Collision, pursuit and door movement keep a bounded step.
  const cinematic = mode === 'intro' || mode === 'alight'
  const dt = Math.max(0.001, Math.min(cinematic ? 0.45 : 0.09, (now - last) / 1000 || 0.016))
  last = now
  if (document.hidden || portrait || !started || ['menu', 'loading', 'panel'].includes(mode)) return
  time += dt
  world.kit.tick(dt, world.holding, world.stage)
  sceneTime = sceneStep(mode, sceneTime, dt, allowed, manual())
  if (playing()) {
    play(dt)
    return
  }
  if (mode === 'intro' || mode === 'ending') {
    drive(dt, mode === 'ending')
    return
  }
  let { camera, friend, foe } = world
  if (mode === 'alight') {
    const t = sceneTime
    const smooth = (x) => {
      x = Math.max(0, Math.min(1, x))
      return x * x * (3 - 2 * x)
    }
    if (t >= 3.65) {
      reportAtGate(t - 3.65, dt)
      return
    }
    const open = smooth(t / 0.79) - smooth((t - 2.09) / 0.64)
    const rise = smooth((t - 1.11) / 0.93),
      step = smooth((t - 0.68) / 1.21),
      walk = smooth((t - 2.1) / 1.55)
    // Keep the eye below the headliner until the passenger clears the door frame.
    world.vehicle.openDoors(open)
    world.vehicle.root.position.set(-1.88, 0, 25.61)
    world.vehicle.move(time, 25.61, time)
    camera.position.set(
      -1.425 + step * 1.35 + walk * 0.075,
      1.33 - 0.22 * Math.sin(step * pi) + rise * 0.28,
      25.62 - 0.48 * Math.sin(step * pi) - walk * 1.35,
    )
    camera.rotation.set(
      -0.31 * (1 - walk) + 0.16 * walk,
      -1.29 * (1 - smooth((t - 1.3) / 1.3)),
      0.08 * Math.sin(step * pi),
      'YXZ',
    )
    position(
      friend,
      -2.349 - step * 1.15,
      -0.303 * (1 - rise),
      25.61 - 0.36 * Math.sin(step * pi) - walk * 2.7,
      pi + 1.23 * Math.sin(step * pi),
    )
    friend.animate(time, dt, walk ? 2.45 : 0, step < 0.64, 0.15)
    if (t >= 2.55 && !world.road.exit) {
      sound('slam')
      world.road.exit = 1
    }
    $('view').style.filter = 'brightness(' + Math.min(1, t * 3.1, (3.65 - t) * 3.2) + ')'
    world.draw(time, dt, 0, false, 0, false)
    mix(
      dt,
      'play',
      { x: camera.position.x, y: 0, z: camera.position.z, yaw: -camera.rotation.y },
      0,
      false,
      false,
    )
    return
  }
  if (mode === 'parting') {
    subtitle(sceneTime >= 10.2 ? '' : 'go' + Math.min(2, Math.floor(sceneTime / 3.4)))
    friend.speaking = talk.speakingAsArman
    if (sceneTime >= 6.8 && (!manual() || allowed >= 2)) sceneMotion += dt
    if (sceneTime >= 10.2 && sceneMotion >= 8.59) {
      depart()
      return
    }

    updateObjects(dt)
    farewell(world, dt, time, sceneMotion)
    const f = friend.root.position
    const fade = manual() && allowed < 3 ? 1 : Math.min(1, (8.59 - sceneMotion) * 2)
    $('view').style.filter = 'brightness(' + Math.max(0, Math.min(1, sceneTime * 3, fade)) + ')'
    world.draw(time, dt, 0.29, false, 0.45, false)
    let eye = camera.position
    mix(
      dt,
      mode,
      { x: eye.x, y: eye.y - 1.5, z: eye.z, yaw: Math.atan2(f.x - eye.x, eye.z - f.z) },
      0,
      false,
      false,
    )
  }
  if (mode === 'attack') {
    if (sceneTime > 1.45) {
      change('panel')
      dialog('dead', note('advice'), [
        nightmare() ? ['restart', () => start()] : ['retry', () => start(true)],
        ['menu', menu],
      ])
      return
    }
    let m = foe.root.position
    foe.root.rotation.y = Math.atan2(p.x - m.x, p.z - m.z)
    foe.animate(time, dt, 0, false, 1, 'attacking')
    let face = foe.head.localToWorld(V(0, 0.045, 0.02)),
      angle = foe.root.rotation.y
    let d = V(Math.sin(angle), -0.09, Math.cos(angle))
    camera.position.copy(face).addScaledVector(d, 0.373 + 0.46 * Math.exp(-sceneTime * 6))
    camera.lookAt(face)
    if (!prefs.gentle) camera.rotateZ(Math.sin(time * 47) * 0.025)
    $('view').style.filter = 'brightness(' + Math.min(1, (1.45 - sceneTime) * 3) + ')'
    mix(dt, mode, p, 0, true, true)
    world.draw(time, dt, 0.73, false, 0, false)
  }
}
let input = controls(
  {
    pause,
    bag: journal,
    phone() {
      if (!hidden && !film) {
        usingPhone = !usingPhone
        sound('click')
      }
    },
    use,
    lamp() {
      if (hidden && !nightmare()) return
      if (nightmare() && state.charge <= 0) {
        notify('emptyCell')
        return
      }
      torch = !torch
      sound('click')
    },
    record() {
      if (!hidden) {
        if (film) keepTape()
        else {
          recordStart()
          elapsed = 0
        }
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
    if (hidden) {
      const bed = hidden.hide !== 'wardrobe',
        arc = bed ? 0.89 : 0.32
      p.yaw = hidden.yaw + Math.max(-arc, Math.min(arc, p.yaw - hidden.yaw))
      p.pitch = Math.max(bed ? -0.22 : -0.62, Math.min(bed ? 0.29 : 0.61, p.pitch))
    }
  },
)
// Event timestamps and performance.now share a time origin in modern browsers.
// Ignore hovering, menu input, and release events that reset the current scene.
function timeInput(event) {
  if (!prefs.stats || !playing() || (event.type === 'pointermove' && !event.buttons && !document.pointerLockElement)) return
  world.meter.input(event.timeStamp)
}
for (const kind of ['pointerdown', 'pointermove', 'keydown'])
  window.addEventListener(kind, timeInput, { passive: true, capture: true })

function setup() {
  dialog(
    'new',
    '<div class="setup"><label>' +
      tr('yourName') +
      '<input autocomplete="off" dir="auto" maxlength="22" id="alias"></label><label>' +
      tr('difficulty') +
      '<select id="difficulty">' +
      ['normal', 'hard', 'nightmare']
        .map((k, i) => '<option value="' + i + '">' + tr(k) + '</option>')
        .join('') +
      '</select></label><p id="rules"></p></div>',
    [
      [
        'begin',
        () => {
          difficulty = Number($('difficulty').value)
          newName = safeName($('alias').value) || tr('visitorName')
          address(newName)
          start()
        },
      ],
      ['back', menu],
    ],
  )
  const input = $('alias')
  const picker = $('difficulty')
  const modes = document.createElement('div')
  modes.className = 'levels'
  picker.parentElement.after(modes)
  for (const option of picker.options) {
    const choice = document.createElement('button')
    choice.type = 'button'
    choice.textContent = option.textContent
    choice.onclick = () => {
      picker.value = option.value
      picker.onchange()
    }
    modes.append(choice)
  }
  input.value = newName
  input.placeholder = tr('visitorName')
  input.onkeydown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      $('begin').click()
    }
  }
  $('panel').querySelector(':scope > button').id = 'begin'
  $('difficulty').onchange = () => {
    Array.from(modes.children).forEach((button, index) =>
      button.setAttribute('aria-pressed', String(index === picker.selectedIndex)),
    )
    $('rules').textContent =
      tr('rules' + $('difficulty').value) +
      (read('game') && $('difficulty').value !== '2' ? ' ' + tr('confirm') : '')
  }
  $('difficulty').onchange()
}
$('new').onclick = setup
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
    else {
      await document.documentElement.requestFullscreen()
      await screen.orientation?.lock?.('landscape')
    }
  } catch {}
}
if (!document.documentElement.requestFullscreen) show('full', false)
$('skip').onclick = () => {
  if (mode === 'intro' || mode === 'alight') reset(undefined, true)
  else if (mode === 'parting') depart()
  else if (mode === 'ending') endGame()
}
// Mobile WebKit can update the visual viewport before it invalidates fixed
// percentage sizes and orientation rules. Keep HUD and canvas on the same frame.
let viewportWidth = 0,
  viewportHeight = 0
function fitScreen() {
  const vv = window.visualViewport
  const w = Math.round(vv?.width || innerWidth),
    h = Math.round(vv?.height || innerHeight)
  if (!w || !h || (w === viewportWidth && h === viewportHeight)) return
  viewportWidth = w
  viewportHeight = h
  input.reset()
  const root = document.documentElement
  root.style.setProperty('--screen-width', w + 'px')
  root.style.setProperty('--screen-height', h + 'px')
  root.style.setProperty('--vw', w * 0.01 + 'px')
  root.style.setProperty('--vh', h * 0.01 + 'px')
  if (portrait !== w < h) {
    portrait = w < h
    world?.resetTiming?.()
    if (portrait) mix(0, 'panel', p, 0, false, false)
    if (!portrait && started) audioStart()
    last = performance.now()
  }
  root.classList.toggle('portrait', portrait)
  root.classList.toggle('compact', w > h && h <= 500)
}
fitScreen()
window.addEventListener('resize', fitScreen)
window.visualViewport?.addEventListener('resize', fitScreen)
document.addEventListener('visibilitychange', () => {
  world?.resetTiming?.()
  if (document.hidden && playing()) pause()
})
window.addEventListener('blur', () => input.reset())
translate()
home()
rain()
requestAnimationFrame(frame)
if (
  'serviceWorker' in navigator &&
  !document.getElementById('licenses') &&
  location.protocol !== 'file:' &&
  location.hostname !== 'appassets.androidplatform.net'
)
  navigator.serviceWorker.register('./sw.js').catch(console.warn)
if (
  location.hostname === 'appassets.androidplatform.net' ||
  location.protocol === 'file:' ||
  document.getElementById('licenses')
)
  $('version').classList.add('ready')
else if ('serviceWorker' in navigator)
  navigator.serviceWorker.ready.then(() => {
    $('version').classList.add('ready')
    $('version').title = tr('offline')
  })
