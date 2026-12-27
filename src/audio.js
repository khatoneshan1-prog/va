import { prefs } from './ui.js'
let ctx, master, music, fx, wind, motor, ambient, noise, breath
let buffers = {},
  ready,
  beat = 0,
  bar = 0,
  score = 0,
  heart = 0
function gain(to, value = 0) {
  let g = ctx.createGain()
  g.gain.value = value
  g.connect(to)
  return g
}
export function audioSettings() {
  if (!ctx) return
  master.gain.value = prefs.mute ? 0 : prefs.volume / 100
  music.gain.value = prefs.music / 100
  fx.gain.value = prefs.fx / 100
}
function start(node, to) {
  node.connect(to)
  node.start()
  return node
}
function noiseSource(hz, to) {
  let src = ctx.createBufferSource(),
    filter = ctx.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.value = hz
  src.buffer = noise
  src.loop = true
  src.connect(filter)
  filter.connect(to)
  return src
}
export function audioStart() {
  try {
    if (ctx) {
      ctx.resume()
      return ready
    }
    ctx = new AudioContext()
    ctx.resume()
    master = gain(ctx.destination)
    music = gain(master)
    fx = gain(master)
    audioSettings()
    noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate)
    let d = noise.getChannelData(0)
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
    wind = gain(fx)
    ambient = gain(fx)
    breath = gain(fx)
    start(noiseSource(850, wind), gain(fx, 0))
    motor = gain(fx)
    for (let freq of [47, 94.7, 140.4, 190]) {
      let o = ctx.createOscillator()
      o.type = 'triangle'
      o.frequency.value = freq
      start(o, gain(motor, 40 / freq))
    }
    ready = Promise.all(
      ['house', 'breath', 'ghost'].map(async (name) => {
        let b = (buffers[name] = await ctx.decodeAudioData(
          await (await fetch('assets/sound/' + name + '.mp3')).arrayBuffer(),
        ))
        if (name !== 'ghost') {
          let src = ctx.createBufferSource()
          src.buffer = b
          src.loop = true
          start(src, name === 'house' ? ambient : breath)
        }
      }),
    ).catch(() => {})
    return ready
  } catch {}
}
function pan(pos) {
  if (!pos || !ctx.createPanner) return fx
  let p = ctx.createPanner()
  p.panningModel = 'equalpower'
  p.refDistance = 2
  p.rolloffFactor = 0.67
  p.setPosition(pos.x, pos.y + 1, pos.z)
  p.connect(fx)
  return p
}
function pulse(hz, end, len, vol, to, delay = 0, noiseHz = 0) {
  let t = ctx.currentTime + delay,
    g = gain(to)
  let src = noiseHz ? noiseSource(noiseHz, g) : ctx.createOscillator()
  if (!noiseHz) {
    src.type = 'triangle'
    src.frequency.setValueAtTime(hz, t)
    src.frequency.exponentialRampToValueAtTime(end, t + len)
    src.connect(g)
  }
  g.gain.setValueAtTime(0, t)
  g.gain.linearRampToValueAtTime(vol, t + 0.013)
  g.gain.exponentialRampToValueAtTime(0.0001, t + len)
  src.start(t)
  src.stop(t + len + 0.01)
}
export function sound(k, pos) {
  if (!ctx) return
  let to = pan(pos),
    r = Math.random()
  if (k === 'ghost' || k === 'hiss') {
    if (!buffers.ghost) return
    let src = ctx.createBufferSource()
    src.buffer = buffers.ghost
    src.connect(gain(to, 0.72))
    src.start(0, k === 'ghost' ? 3.2 : 0, k === 'ghost' ? 4.7 : 3.1)
  } else if (k === 'step' || k === 'heavy' || k === 'stone') {
    pulse(k === 'heavy' ? 85 : 121, 34, 0.22, k === 'heavy' ? 0.47 : 0.19, to)
    pulse(0, 0, 0.24, 0.22, to, 0.023, k === 'stone' ? 2630 : 740 + r * 380)
    if (r < 0.19 && k === 'step') pulse(223, 167, 0.285, 0.041, to, 0.051)
  } else if (k === 'knock') {
    for (let j of [0, 0.37, 0.73]) {
      pulse(187, 46, 0.31, 0.59, to, j)
      pulse(0, 0, 0.23, 0.47, to, j, 1230)
    }
  } else if (k === 'door') {
    pulse(131, 44, 0.39, 0.33, to, 0.31)
    pulse(0, 0, 0.59, 0.22, to, 0.13, 620)
    for (let i = 0; i < 7; i++) pulse(270 + r * 47 - i * 7, 131, 0.21, 0.059, to, i * 0.061)
  } else pulse(0, 0, k === 'static' ? 0.77 : 0.167, k === 'static' ? 0.36 : 0.28, to, 0, 3200)
}
export function mix(dt, mode, p, speed, threat, enemy) {
  if (!ctx) return
  let on = ['intro', 'ending', 'play', 'parting'].includes(mode),
    drive = mode === 'intro' || mode === 'ending'
  if (p) {
    ctx.listener.setPosition(p.x, p.y + 1.5, p.z)
    ctx.listener.setOrientation(Math.sin(p.yaw), 0, -Math.cos(p.yaw), 0, 1, 0)
  }
  let fade = (g, v) => g.gain.setTargetAtTime(v, ctx.currentTime, 0.18)
  fade(wind, drive ? 0.14 : on ? 0.032 : 0)
  fade(motor, drive ? 0.082 : 0)
  fade(ambient, on && !drive && !threat ? 1.13 : 0)
  fade(breath, on ? (speed > 3.7 ? 0.51 : threat ? 0.37 : 0) : 0)
  if (!on) return
  beat -= dt
  score -= dt
  heart -= dt
  if (threat) {
    if (beat <= 0) {
      beat = 0.183
      bar++
      let hz = [55, 58.27, 65.41, 58.27, 55, 49, 46.25, 41.2][bar % 8]
      pulse(hz, hz * 0.92, 0.29, 0.26, music)
      pulse(hz * 3, hz * 2.99, 0.18, 0.098, music)
      if (bar % 4 === 0) pulse(0, 0, 0.52, 0.33, music, 0, 470)
    }
    if (heart <= 0) {
      heart = 0.63
      pulse(93, 39, 0.2, 0.39, fx)
      pulse(78, 36, 0.19, 0.26, fx, 0.161)
    }
  } else if (score <= 0 && (drive || mode === 'parting' || enemy)) {
    score = 3.1 + Math.random() * 2.2
    let hz = [146.83, 155.56, 110, 73.42][bar++ % 4]
    for (let r of [1, 1.008, 1.5, 0.5]) pulse(hz * r, hz * r * 0.995, 6, 0.053, music)
  }
}
