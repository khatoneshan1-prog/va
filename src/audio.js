import { prefs } from './ui.js'
import { surfaceAt } from './surfaces.js'
// Start offsets in seconds. Clips are cut slightly before the heel transient.
const feet = {
  tiles: [0.61, 1.67, 2.77, 3.8, 4.87, 5.84],
  wood: [0.986, 2.695, 4.963],
  stone: [0.154, 2.127, 3.151, 4.32],
  soil: [0.21, 0.927, 1.7, 2.59, 3.52, 4.39, 5.37],
  grass: [0.16, 0.77, 1.52, 2.28, 3.11, 4.46, 5.28],
  wet: [0.65, 1.49, 2.34, 3.31, 4.17, 5.07],
  gravel: [0.245, 1.21, 2.15, 3.095, 4.13, 5.115],
}
export const library = [
  ...Object.keys(feet),
  'hinge',
  'iron',
  'house',
  'breath',
  'ghost',
  'night',
  'pulse',
  'membrane',
  'rattle',
  'fear',
  'rift',
  'motor7',
  'lockjaw',
  'current',
  'knuckles',
  'latch',
  'whisper',
  'timber',
  'shroud',
  'wiper',
  'pulse7',
  'projector7',
  'sliding7',
  'throat7',
  'bureau7',
  'filmtear7',
  'shellac7',
  'tray7',
  'porcelain8',
  'fracture8',
  'widow8',
  'wail8','sob','shriek','oak','scrape','laugh',
]
let ctx,
  master,
  music,
  fx,
  exterior,
  filter,
  reverb,
  wind,
  motor,
  ambient,
  rain,
  breath,
  hunt,
  chase,
  scoreBus,
  ready
let score = 0,
  lastSweep = -1,
  heart = 0,
  buffers = {},
  previous = {},
  heard = 0
let rand = (a, b) => a + Math.random() * (b - a)
export const audioReport = () => ({ decoded: Object.keys(buffers), state: ctx?.state, heard })
function gain(out, v = 0) {
  let a = ctx.createGain()
  a.gain.value = v
  a.connect(out)
  return a
}
function fade(node, v, t = 0.16) {
  if (node._target === v) return
  node._target = v
  node.gain.setTargetAtTime(v, ctx.currentTime, t)
}
export function audioSettings() {
  if (!ctx) return
  fade(master, prefs.mute ? 0 : prefs.volume / 100, 0.025)
  fade(music, prefs.music / 100, 0.035)
  fade(fx, prefs.fx / 100, 0.035)
}
function loop(name, to) {
  let src = ctx.createBufferSource()
  src.buffer = buffers[name]
  src.loop = true
  src.connect(to)
  src.start()
}
export function audioStart() {
  try {
    if (ctx) {
      ctx.resume()
      return ready
    }
    ctx = new (window.AudioContext || window.webkitAudioContext)()
    ctx.resume()
    const recover = () => {
      if (!document.hidden && ['interrupted', 'suspended'].includes(ctx.state))
        ctx.resume().catch(() => {})
    }
    document.addEventListener('visibilitychange', recover)
    window.addEventListener('pointerdown', recover, { passive: true })
    window.addEventListener('pageshow', recover)
    let limiter = ctx.createDynamicsCompressor()
    limiter.threshold.value = -10
    limiter.ratio.value = 7
    limiter.connect(ctx.destination)
    master = gain(limiter)
    music = gain(master)
    fx = gain(master)
    audioSettings()
    filter = ctx.createBiquadFilter()
    filter.frequency.value = 18000
    filter.connect(fx)
    exterior = gain(filter, 1)
    // Stereo room impulse with sparse early reflections and an exponentially damped tail.
    let conv = ctx.createConvolver(),
      ir = ctx.createBuffer(2, Math.floor(ctx.sampleRate * 1.72), ctx.sampleRate)
    for (let channel = 0; channel < 2; channel++) {
      let d = ir.getChannelData(channel)
      for (let i = 0; i < d.length; i++) {
        let t = i / ctx.sampleRate
        d[i] = t < 0.025 ? 0 : rand(-1, 1) * 0.12 * Math.exp(-4.4 * t)
      }
      for (let t of [0.027, 0.046, 0.073, 0.102])
        d[Math.floor((t + channel * 0.003) * ctx.sampleRate)] = 0.8
    }
    conv.buffer = ir
    exterior.connect(conv)
    reverb = gain(filter, 0.19)
    conv.connect(reverb)
    ambient = gain(exterior)
    rain = gain(exterior)
    breath = gain(fx)
    hunt = gain(music)
    chase = gain(music)
    scoreBus = gain(music, 1)
    wind = gain(exterior)
    motor = gain(exterior)
    let hiss = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate),
      data = hiss.getChannelData(0)
    for (let i = 0; i < data.length; i++) data[i] = rand(-1, 1)
    buffers.noise = hiss
    let low = ctx.createBiquadFilter()
    low.frequency.value = 860
    low.connect(wind)
    loop('noise', low)
    ready = Promise.all(
      library.map(async (name) => {
        try {
          let response = await fetch('assets/sound/' + name + '.mp3')
          if (!response.ok) throw Error('Missing audio')
          let b = (buffers[name] = await ctx.decodeAudioData(await response.arrayBuffer()))
          // Avoid clicks at the loop point even when the stream is decoded with padding.
          if (['house', 'breath', 'night', 'pulse', 'lockjaw', 'motor7'].includes(name)) {
            for (let c = 0; c < b.numberOfChannels; c++) {
              let d = b.getChannelData(c),
                len = Math.floor(0.11 * b.sampleRate)
              for (let i = 0; i < len; i++) {
                d[i] *= i / len
                d[d.length - 1 - i] *= i / len
              }
            }
            loop(
              name,
              { house: ambient, night: rain, breath, pulse: hunt, lockjaw: chase, motor7: motor }[
                name
              ],
            )
          }
        } catch (e) {
          console.warn('Audio unavailable', name, e)
        }
      }),
    )
    return ready
  } catch (e) {
    console.warn('Web Audio unavailable', e)
  }
}
let listener, plan
export function audioLayout(layout) {
  plan = layout
}
export function murmur(k, voice) {
  if (!ctx) return
  const fear =
    /^go|^proof|^free|^out|panic|alone|vow|steps|Whisper|portrait|bird|counts|Film|pressReply|chairReply|musicSecond|paperPromise/.test(
      k,
    )
  const eerie = voice === 'The Witness' || voice === 'شاهد'
  const arman = voice === 'Arman' || voice === 'آرمان'
  let channel = gain(fx, 1)
  let shade = ctx.createBiquadFilter()
  shade.type = 'lowpass'
  shade.frequency.value = eerie ? 2800 : fear ? 1700 : 870
  shade.connect(channel)
  let speed = (arman ? 0.79 : 1.04) * rand(0.91, 1.08)
  if (eerie) {
    const offset = k === 'birdReply' ? 0.28 : k === 'atticWhisper' ? 6.64 : 6.84
    clip('whisper', shade, 0.54, offset, k === 'out3' ? 2.35 : 1.64, k === 'out3' ? 0.74 : 0.89)
    if (k === 'out3') clip('whisper', shade, 0.23, 0.42, 1.84, 0.87, 0.19)
  } else if (fear) {
    clip('fear', shade, 0.36, arman ? 1.87 : 0.93, 1.29, speed)
    if (arman && /^go/.test(k)) clip('throat7', shade, 0.14, 4.89, 1.13, 0.91, 0.68)
  } else if (arman && /^(intro1|intro3|chat.|fuseReply|gateEnd|paperAnswer|secondCamera)$/.test(k))
    clip('throat7', shade, 0.22, k === 'intro1' ? 1.04 : 4.19, 1.13, rand(0.91, 1.03))
  else clip('breath', shade, 0.14, rand(0.3, 4), 1.24, speed)
  return () => fade(channel, 0, 0.03)
}
function spatial(pos) {
  if (!pos || !ctx.createPanner) return exterior
  let p = ctx.createPanner()
  p.panningModel = 'equalpower'
  p.refDistance = 1.65
  p.rolloffFactor = 0.88
  p.setPosition(pos.x, pos.y + (pos.ear || 0), pos.z)
  const same = listener && Math.abs(listener.y - pos.y) < 2.9
  if (
    listener &&
    plan &&
    Math.hypot(listener.x - pos.x, listener.z - pos.z) > 2.05 &&
    (!same || !plan.see(listener, { x: pos.x, y: listener.y, z: pos.z }, pos.block))
  ) {
    let wall = ctx.createBiquadFilter()
    wall.frequency.value = same ? 970 : 540
    p.connect(wall)
    wall.connect(gain(exterior, same ? 0.56 : 0.35))
  } else p.connect(exterior)
  return p
}
function clip(name, to, volume, start = 0, len = 99, rate = 1, delay = 0) {
  let b = buffers[name]
  if (!b || b.duration <= start) return
  let src = ctx.createBufferSource(),
    g = gain(to)
  let t = ctx.currentTime + delay,
    d = Math.min(len, b.duration - start) / rate
  src.buffer = b
  src.playbackRate.value = rate
  g.gain.setValueAtTime(0, t)
  g.gain.linearRampToValueAtTime(volume, t + 0.008)
  g.gain.setValueAtTime(volume, t + d * 0.72)
  g.gain.linearRampToValueAtTime(0, t + d)
  src.connect(g)
  src.onended = () => {
    src.disconnect()
    g.disconnect()
  }
  src.start(t, start, Math.min(len, b.duration - start))
  heard++
  return src
}
// Re-evaluate walls during playback as the player leaves the room. A
// one-shot panner with obstruction fixed at the needle drop would stay clear.
let gramophone
export function spinRecord(pos) {
  if (!ctx) return
  const channel = gain(exterior, 1),
    muffle = ctx.createBiquadFilter(),
    p = ctx.createPanner()
  muffle.frequency.value = 7200
  muffle.connect(channel)
  p.panningModel = 'equalpower'
  p.refDistance = 2.7
  p.rolloffFactor = 0.64
  p.setPosition(pos.x, pos.y, pos.z)
  p.connect(muffle)
  const src = clip('shellac7', p, 0.88)
  gramophone = { pos, channel, muffle, src }
  return () => {
    fade(channel, 0, 0.036)
    src?.stop(ctx.currentTime + 0.18)
    if (gramophone?.channel === channel) gramophone = null
  }
}

function impact(to, hz, vol, len, delay = 0) {
  let o = ctx.createOscillator(),
    t = ctx.currentTime + delay,
    g = gain(to)
  o.frequency.setValueAtTime(hz, t)
  o.frequency.exponentialRampToValueAtTime(hz * 0.31, t + len)
  g.gain.setValueAtTime(0.0001, t)
  g.gain.linearRampToValueAtTime(vol, t + 0.008)
  g.gain.exponentialRampToValueAtTime(0.0001, t + len)
  o.connect(g)
  o.start(t)
  o.stop(t + len)
}
export function footstep(pos, who = 'player', speed = 2.7) {
  if (!ctx) return
  let k = surfaceAt(pos),
    offset = feet[k],
    key = k + who
  let i =
    previous[key] === undefined
      ? Math.floor(Math.random() * offset.length)
      : (previous[key] + 1 + Math.floor(Math.random() * (offset.length - 1))) % offset.length
  previous[key] = i
  let to = spatial(pos),
    rate = rand(0.89, 1.09) * (who === 'foe' ? 0.69 : who === 'friend' ? 0.92 : 1)
  let level = (speed > 3 ? 1.13 : speed < 1.6 ? 0.38 : 0.82) * rand(0.84, 1.12)
  clip(
    k,
    to,
    level * { tiles: 0.78, wood: 0.48, grass: 2.1, stone: 2.6, gravel: 0.73, wet: 1, soil: 6.3 }[k],
    offset[i],
    k === 'wood' ? 0.96 : 0.56,
    rate,
  )
  impact(to, who === 'foe' ? 78 : rand(106, 141), level * (who === 'foe' ? 0.44 : 0.077), 0.146)
  if (who === 'foe' && speed > 0) {
    const drag = [0.19, 1.58, 2.52, 3.98][i % 4]
    clip('shroud', to, level * (speed > 3 ? 0.23 : 0.49), drag, 0.93, rand(0.71, 1.02), 0.08)
  }
  if (k === 'wood' && Math.random() < 0.54)
    clip('timber', to, 0.48, Math.random() < 0.55 ? 0.74 : 6.62, 1.08, rand(0.61, 1.03), 0.048)
}
// The little brass bird plays a five-note phrase. The sixth note comes from behind the listener.
export function chime(pos, note) {
  if (!ctx) return
  const to = spatial(pos),
    hz = [659.25, 783.99, 987.77, 880, 783.99, 622.25][note]
  for (const [multiple, amplitude, decay] of [
    [1, 0.093, 1.52],
    [2.012, 0.037, 0.82],
    [4.13, 0.016, 0.42],
  ]) {
    const o = ctx.createOscillator(),
      t = ctx.currentTime,
      g = gain(to)
    o.frequency.value = hz * multiple
    g.gain.setValueAtTime(0.0001, t)
    g.gain.linearRampToValueAtTime(amplitude, t + 0.004)
    g.gain.exponentialRampToValueAtTime(0.0001, t + decay)
    o.connect(g)
    o.onended = () => {
      o.disconnect()
      g.disconnect()
    }
    o.start(t)
    o.stop(t + decay)
  }
}
export function sound(k, pos) {
  if (!ctx) return
  let to = k === 'sweep' ? exterior : spatial(pos),
    r = rand(0.82, 1.13)
  switch (k) {
    case 'expose':
      clip('tray7', to, 0.71, 0.22, 0.59, 0.9)
      clip('tray7', to, 1.69, 0.99, 2.83, 0.91, 0.38)
      break
    case 'shutter':
      clip('tray7', to, 1.15, 5.28, 0.97, 0.92)
      clip('sliding7', to, 0.39, 1.08, 1.16, 0.71, 0.28)
      break
    case 'pullDrawer':
      clip('bureau7', to, 0.37, 0.18, 0.958, 1.39 * r)
      break
    case 'pushDrawer':
      clip('bureau7', to, 0.35, 3.29, 1.07, 1.36 * r)
      break
    case 'collect':
      clip('filmtear7', to, 0.49, pos.item === 'key' ? 0.598 : 2.064, 0.39, 1.21)
      if (pos.item === 'key') clip('shroud', to, 0.21, 1.34, 0.44, 1.57)
      break
    case 'draw':
      clip('sliding7', to, 0.48, 1.08, 0.93, 1.48)
      break
    case 'drawBack':
      clip('sliding7', to, 0.45, 4.48, 1.13, 1.56)
      break
    case 'crawl':
      clip('timber', to, 0.53, 1.15, 0.88, r)
      clip('shroud', to, 0.59, 1.53, 0.97, r)
      break
    case 'glass':
      clip('fracture8', to, 0.8, 0.68, 2.72, r)
      break
    case 'ceramic':
      clip('porcelain8', to, 0.76, 0.35, 2.7, r)
      break
    case 'chair':
      clip('scrape',to,.62,0,1.4,rand(.76,1.08))
      break
    case 'laugh':
      clip('laugh', to, 0.53, 0, 2.7, rand(0.9, 1.02))
      break
    case 'sob':
      clip('sob',to,.68,0,4.98,rand(.87,1.01))
      break
    case 'strike':
      clip('shriek',to,.58,0,1.87,.82*r)
      clip('filmtear7',to,.48,2.68,.85,.87,.04)
      impact(to,81,.32,.43,.017)
      break
    case 'scrape':
      clip('sliding7', to, 0.48, 2.73, 1.36, 0.71)
      break
    case 'startProjector':
      clip('projector7', to, 0.75, 0.66, 2.58)
      break
    case 'filmBreak':
      clip('filmtear7', to, 0.82, 2.635, 2.59, 0.82)
      break
    case 'projector':
      clip('projector7', to, 0.75, 3.35, 2.58)
      break
    case 'sweep':
      clip('wiper', to, 0.25, pos?.backward ? 1.06 : 0.06, 0.87, 1.04)
      break
    case 'fogGlass':
      clip('breath', to, 0.71, 0.58, 1.32, 0.81)
      break
    case 'atEar':
      clip('whisper', to, 0.65, 6.79, 1.09, 0.87)
      clip('shroud', to, 0.34, 1.58, 0.58, 0.89)
      break
    case 'rattle':
      impact(to, 1840 * r, 0.034, 0.21)
      impact(to, 2772 * r, 0.018, 0.14)
      impact(to, 1820 * r, 0.02, 0.25, 0.086)
      break
    case 'skid':
      clip('scrape', to, 0.28, 0.24, 0.47, 1.32)
      break
    case 'tapGlass':
      // Knuckle, glass resonance and the faint return of the first tap.
      clip('knuckles', to, 0.59, 0.185, 0.26, 1.18)
      impact(to, 914, 0.051, 0.34)
      impact(to, 1455, 0.024, 0.26)
      impact(to, 914, 0.021, 0.22, 0.193)
      break
    case 'hiss':
      clip('whisper', to, 0.76, Math.random() < 0.5 ? 0.24 : 6.79, 2.8, r)
      break
    case 'ghost':
      clip('widow8', to, 0.81, 2.4, 3.8, r * 0.87)
      clip('ghost', to, 0.26, 3.2, 4.2, r)
      break
    case 'snarl':
      clip('rattle', to, 1.07, 0.11, 3.83, r)
      break
    case 'scream':
      clip('shriek',to,.44,.04,1.86,r*.7)
      clip('wail8', to, 0.52, 0.13, 1.3, 0.8 * r)
      clip('rift', to, 0.4, 4.83, 2, r)
      break
    case 'inhale':
      clip('breath', to, 0.82, rand(0.12, 3), 2.1, 0.71)
      break
    case 'knock':
      clip('knuckles', to, 1.13, 0.185, 1.61, r)
      clip('knuckles', to, 0.76, 4.64, 1.31, r * 0.91, rand(1.94, 3.3))
      break
    case 'door':
    case 'hinge':
    case 'creep':
      if (k !== 'creep') clip('latch', to, 0.48, 0.26, 0.49, r)
      clip('oak',to,.67,0,.86,k==='creep'?.57:rand(.75,1.13))
      clip('hinge', to, 0.51, rand(.14,.37), k==='creep'?2.15:1.13, k==='creep'?.65:r, 0.17)
      clip('wood', to, 1.2, 5.22, 1.46, k === 'creep' ? 0.45 : r, 0.135)
      clip('iron', to, 0.39, 0.2, 1.03, k === 'creep' ? 0.43 : 0.77, 0.08)
      break
    case 'iron':
      clip('iron', to, 0.78, 1.45, 0.95, r)
      clip('iron', to, 0.61, 0.19, 1.1, 0.69, 0.19)
      break
    case 'locked':
      clip('latch', to, 0.9, 0.8, 0.59, r)
      impact(to, 166, 0.18, 0.11)
      break
    case 'latch':
    case 'slam': {
      clip(
        'latch',
        to,
        k === 'slam' ? 1 : 0.48,
        k === 'slam' ? 4.43 : 3.43,
        k === 'slam' ? 1.54 : 0.45,
        r,
      )
      clip('oak',to,k==='slam'?.83:.4,1.03,.93,rand(.65,1.09))
      let metal = ['vault', 'gate'].includes(pos?.id)
      clip(metal ? 'iron' : 'hinge', to, k === 'slam' ? 1 : 0.45, metal ? 4.38 : 5.42, 1.85, r)
      impact(to, 117, k === 'slam' ? 0.44 : 0.18, 0.42, 0.1)
      break
    }
    case 'currentFail':
      clip('current', to, 0.37, 0.45, 2.1, 0.69)
      clip('latch', to, 0.36, 0.33, 0.31, 1.05, 1.74)
      break
    case 'breaker':
      clip('current', to, 0.94, 0.13, 2.9, 1)
      break
    case 'tune':
      clip('latch', to, 0.51, 0.25, 0.31, 1.13)
      clip('current', to, 0.32, 0.35, 2.67, 0.86)
      clip('noise', to, 0.082, 0, 0.54, 0.77, 0.168)
      break
    case 'click':
      clip('latch', to, 0.42, 0.25, 0.234, 1.21 * r)
      break
    case 'static':
      clip('noise', to, 0.078, 0, 0.32)
      break
    default:
      clip('hinge', to, 0.31, 0.427, 0.25, 1.4)
  }
}
export function mix(
  dt,
  mode,
  p,
  speed,
  threat,
  enemy,
  { hidden = false, hush = false, stress = 0, sweep = -1, whisper = false } = {},
) {
  if (!ctx) return
  let on = ['intro', 'ending', 'play', 'parting', 'attack'].includes(mode),
    drive = mode === 'intro' || mode === 'ending'
  if (p) {
    listener = p
    ctx.listener.setPosition(p.x, p.y + 1.5, p.z)
    ctx.listener.setOrientation(Math.sin(p.yaw), 0, -Math.cos(p.yaw), 0, 1, 0)
  }
  let active = on,
    outside = drive || p?.z > 9
  // Pull the road and wipers away together as the last voice reaches the
  // passenger. Its two takes have separate onsets and bypass this bus.
  fade(exterior, active ? (hush ? 0.22 : whisper ? 0.15 : 1) : 0, 0.085)
  fade(reverb, outside ? 0.034 : p?.y < 0 ? 0.58 : 0.26)
  filter.frequency.setTargetAtTime(hidden ? 620 : drive ? 2800 : 17400, ctx.currentTime, 0.12)
  fade(wind, drive ? 0.14 : outside ? 0.054 : 0.014)
  fade(rain, drive ? 0.68 : outside ? 1.62 : 0.125)
  fade(motor, drive ? 0.74 : 0)
  fade(ambient, !drive && !threat ? 1.3 : 0)
  fade(breath, active ? (hidden ? 0.31 : speed > 3.7 ? 0.54 : threat ? 0.52 : stress * 0.15) : 0)
  fade(hunt, active && threat ? 0.23 : 0, 0.38)
  fade(chase, active && threat ? 0.48 : 0, 0.51)
  if (gramophone && p) {
    const { pos, channel, muffle, src } = gramophone
    const below = Math.abs(p.y - 3.6) > 1.36
    const clear = !below && plan?.see(p, { x: pos.x, y: p.y, z: pos.z })
    muffle.frequency.setTargetAtTime(clear ? 7200 : below ? 485 : 1020, ctx.currentTime, 0.095)
    fade(channel, clear ? 1 : below ? 0.28 : 0.51)
    if (src) src.playbackRate.setTargetAtTime(on ? 1 : 0, ctx.currentTime, 0.019)
  }
  fade(scoreBus, active && !hush && !threat && !whisper ? (gramophone ? 0.045 : 0.39) : 0, 0.24)
  if (drive && active && sweep >= 0 && sweep !== lastSweep) sound('sweep', { backward: sweep % 2 })
  lastSweep = drive ? sweep : -1
  if (!active) return
  score -= dt
  heart -= dt
  if ((threat || hidden || stress > 0.63) && heart <= 0) {
    heart = threat ? 0.49 : hidden ? 0.92 : 0.73
    const beat = [0.94, 2.43, 3.56, 4.12, 5.19, 6.31]
    clip(
      'pulse7',
      fx,
      threat ? 0.61 : 0.38,
      beat[Math.floor(Math.random() * beat.length)],
      0.48,
      threat ? 1.1 : hidden ? 0.78 : 0.93,
    )
  }
  if (!threat && !whisper && score <= 0) {
    let rate = drive ? 1 : rand(0.79, 1.13)
    score = 19 / rate + rand(7, enemy ? 14 : 28)
    clip('membrane', scoreBus, drive ? 0.54 : 1, 0, 19, rate)
  }
}
