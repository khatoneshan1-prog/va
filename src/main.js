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
const show = (id, on) => ($(id).hidden = !on)
function change(next) {
  talk.clear()
  allowed = 0
  mode = next
  input.reset()
  if (['menu', 'panel', 'loading'].includes(next)) mix(0, next, p, 0, false, false)
  if (next !== 'panel') sceneTime = 0
  for (let k of ['hud', 'menu', 'loading', 'finder', 'skip', 'sub', 'blind', 'overlay'])
    show(k, false)
  show('hud', playing())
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
  dialog(end ? 'end' : 'credits', (end ? note('after') : '') + note('credit'), [['menu', menu]])
}
function pause() {
  if (!playing()) return
  if (!shelter && state.stage !== 13 && ai.state !== 'chasing') checkpoint()
  if (film) {
    keepTape()
    recordStart()
  }
  change('panel')
  let panel = () =>
    dialog('pause', '<p>' + objective() + '</p>', [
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
  let items = state.items.map(tr).join(' · ')
  dialog(
    'bag',
    '<p>' +
      objective() +
      '</p>' +
      '<p>' +
      tr('inventory') +
      ' • ' +
      (items || tr('empty')) +
      '</p>',
    [
      ...state.notes.map((k) => [k, () => inspect(k, journal)]),
      ...(hasTape() ? [['tape', () => playback(journal)]] : []),
      ['resume', resume],
    ],
  )
}
function inspect(k, back = resume) {
  change('panel')
  dialog(k, page(k, state.stills?.[k], scenario), [['close', back]])
}
function checkpoint() {
  if (nightmare()) return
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
function progress(n) {
  clearExchange()
  expires = 0
  state.stage = n
  world.handle.visible = n < 7 || n === 13
  world.tray.sheet.visible = n >= 7
  if (n === 3) exchange('fuseFound', 'fuseReply')
  if (n === 8) exchange('letterReply')
  if (n === 9) {
    exchange('atticWhisper')
    sound('hiss', p)
  }
  if (n === 10) exchange('counts')
  if (n === 12) exchange('lastFilm')
  hallKnock = false
  capture = 0
  if (n === 5) {
    sound('knock', { x: 0, y: 3.6, z: 5 })
    exchange('chat3', 'portraitReply', 'portraitEnd')
  }
  if (n === 6) {
    world.foe.root.visible = false
    say('panic')
    sound('hiss', world.friend.root.position)
  }
  if (n === 7) {
    ai.reset(7, p)
    exchange('alone', 'aloneReply')
  }
  if (n === 13) {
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
  checkpoint()
  updateHUD()
}
function reset(saved) {
  if (saved) {
    difficulty = saved.difficulty ?? 0
    newName = safeName(saved.name) || tr('visitorName')
  }
  address(newName)
  tapePolicy(nightmare())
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
  for (const [i, a] of world.items.filter((a) => a.slide).entries()) {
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
  progress(state.stage)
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
  clearExchange()
  film = false
  duck = false
  let f = world.friend
  position(f, 1.21, 0, 7.47, pi)
  f.root.rotation.y = Math.atan2(0.77 - f.root.position.x, 6.42 - f.root.position.z)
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
      exchange('musicFirst', 'musicSecond')
    }
    return
  }
  // Working the latch slowly while crouched carries less than a slam.
  ai.hear(p, duck && (a.leaf || a.slide) ? 3.4 : 7)
  if (id === 'entry' && n === 6) {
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
    if (n === 3) {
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
      progress(13)
      film = false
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
    if (d > a.range || d < 0.04) return
    let dot = dir.dot(v.normalize())
    let factor =
      dot -
      d * 0.023 +
      (a.slide && a.out && available(a, state.stage) ? 0.086 : 0) +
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
      (!a.leaf && d * Math.sqrt(Math.max(0, 1 - dot * dot)) > radius) ||
      factor <= score
    )
      return
    if (!layout.see(p, { x: target.x, y: p.y, z: target.z }, a.block)) return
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
  if (a.id === 'breaker' && n >= 4) return tr('on')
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
    ((n >= 4 ? -0.76 : 0.76) - world.switch.rotation.x) * Math.min(1, dt * 7)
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
function record(dt) {
  show('finder', film)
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
    const gap = 0.68 * smooth(entering / 0.36) - 0.44 * smooth((entering - 0.74) / 0.26)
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
  updateObjects(dt)
  if (time >= until && subtitleQueue.length) say(...subtitleQueue.shift())
  subtitle(time < until ? line : '')
  friend.speaking = talk.speakingAsArman
  world.recordPlayer.tick(dt, ai)
  if (n < 7) ai.friend(dt, time, p, n, false)
  if (n === 5) {
    let active = film && floorOf(p) === 0 && p.z < -3 && Math.hypot(p.x + 1.35, p.z + 3) < 4
    foe.root.visible = active
    if (active) {
      let turn = Math.min(1, capture / 1.26)
      position(foe, -1.35, -0.25, -3.12 - 0.12 * turn, pi - 0.42 * (1 - turn))
      foe.animate(time, dt, 0, false, 0.68, 'stalking')
    }
    if (!hallKnock && p.z < 4) {
      hallKnock = true
      sound('knock', { x: 0, y: 3.6, z: -5 })
    }
  } else if (n >= 7) ai.tick(dt, time, p, duck, torch, !!hidden, n, die)
  if (!playing()) return
  let dread = haunt.tick(dt, time, p, n, film, hidden, speed, ai.state, prefs.gentle, torch)
  if (dread.printed) say('pressReply')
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
  $('notice').textContent = expires > time ? tr(message) : ''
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
  if (hidden?.openGap && entering === 1) hidden.openGap(0.24 * (dread.aperture ?? 1))
  let power = (n < 4 ? 0 : n >= 7 ? 0.29 : 0.81) * dread.lamps
  torchLevel += ((hidden ? 0 : torch ? 1 : film ? 0.55 : 0) - torchLevel) * Math.min(1, dt * 16)
  world.draw(time, dt, torchLevel * dread.beam, film, power, false)
  if (film) sample(dt, interference && !prefs.gentle)
  mix(dt, mode, p, speed, threat, n > 6, { ...dread, hidden: !!hidden })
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
  world.litWindow.visible = !ending && t < 22.5
  let yaw = ending ? pi : 0
  p.z = z
  p.x = -1.85 + Math.sin(z * 0.09) * 0.15
  p.yaw = yaw
  let car = vehicle.root
  car.position.set(p.x, 0, z)
  car.rotation.y = yaw
  const sweep = vehicle.move(time, z, time)
  let sign = ending ? -1 : 1
  position(friend, p.x - 0.469 * sign, -0.303, z + 0.153 * sign, yaw + pi)
  subtitle(
    (ending ? 'out' : 'intro') + (ending ? Math.min(3, Math.floor(t / 3.5)) : Math.floor(t / 4.5)),
  )
  friend.speaking = talk.speakingAsArman
  friend.animate(time, dt, 0, true, ending ? 0.84 : 0.19, 'driving')
  camera.position.set(p.x + 0.455 * sign, 1.35 + Math.sin(t * 8) * 0.005, z + 0.217 * sign)
  let left = ending
    ? 0.66 * Math.max(0, Math.sin(t * 0.642))
    : 0.12 + 0.88 * Math.max(0, Math.sin((t - 2) * 0.563)) * Math.min(1, (27 - t) / 8)
  const glance = ending ? 0 : Math.min(1, Math.max(0, (t - 18.7) / 2.8))
  const tilt = glance * glance * (3 - 2 * glance)
  // Look past the headliner at the second floor before Arman points it out.
  camera.position.y -= 0.151 * tilt
  camera.position.z -= 0.31 * tilt
  camera.rotation.set(
    (-0.164 + 0.036 * Math.cos(t * 0.591)) * (1 - tilt) + tilt * 0.244,
    yaw + left * (1 - tilt) - tilt * 0.29,
    0.012 * Math.cos(t * 0.83),
    'YXZ',
  )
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
  $('counter').textContent = new Date((ending ? 180000 : 0) + t * 1000).toISOString().slice(11, 19)
  $('view').style.filter = 'brightness(' + Math.min(1, t * 1.8, (duration - t) * 1.46) + ')'
  world.draw(time, dt, 0.09, false, 0, true)
  mix(dt, mode, p, 0, false, false, { sweep, whisper: ending && t >= reveal })
}
function frame(now) {
  fitScreen()
  requestAnimationFrame(frame)
  let dt = Math.max(0.001, Math.min(0.09, (now - last) / 1000 || 0.016))
  last = now
  if (document.hidden || portrait || !started || ['menu', 'loading', 'panel'].includes(mode)) return
  time += dt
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
  if (mode === 'parting') {
    subtitle('go' + Math.min(2, Math.floor(sceneTime / 3.4)))
    friend.speaking = talk.speakingAsArman
    if (sceneTime >= 10.2) {
      depart()
      return
    }
    if (sceneTime > 5.5 && (!manual() || allowed >= 2)) {
      setDoor(
        world.layout.doors.find((d) => d.id === 'entry'),
        true,
        { x: 0, z: 7 },
        'hand',
        sound,
      )
      ai.friend(dt, time, p, 6, true)
    } else friend.animate(time, dt, 0, false, 0.81)
    updateObjects(dt)
    let f = friend.root.position
    let t = sceneTime,
      cut = Math.max(0, Math.min(1, (t - 5.3) / 1.8))
    camera.position.set(
      0.61 + Math.sin(0.36 * t) * 0.28 - 0.83 * cut,
      1.579 + 0.014 * Math.sin(t * 2.7),
      6.34 + Math.min(t, 5) * 0.055 - cut * 0.54,
    )
    camera.lookAt(f.x, f.y + 1.52 - 0.29 * cut, f.z)
    $('view').style.filter = 'brightness(' + Math.max(0, Math.min(1, t * 3, (10.2 - t) * 1.5)) + ')'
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
    if (hidden) {
      const bed = hidden.hide !== 'wardrobe',
        arc = bed ? 0.89 : 0.32
      p.yaw = hidden.yaw + Math.max(-arc, Math.min(arc, p.yaw - hidden.yaw))
      p.pitch = Math.max(bed ? -0.22 : -0.62, Math.min(bed ? 0.29 : 0.61, p.pitch))
    }
  },
)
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
  input.value = newName
  input.placeholder = tr('visitorName')
  input.onkeydown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      $('begin').click()
    }
  }
  $('panel').querySelector('button').id = 'begin'
  $('difficulty').onchange = () => {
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
  if (mode === 'intro') reset()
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
