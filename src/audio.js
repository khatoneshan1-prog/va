import { prefs } from './ui.js'
import { surface } from './surfaces.js'
let wet, room, outside, muffle, rain, veil, pulseBus, cool = 0, calls = 0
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
    const limiter = ctx.createDynamicsCompressor()
    limiter.threshold.value=-12
    limiter.ratio.value=5
    limiter.connect(ctx.destination)
    master = gain(limiter)
    music = gain(master)
    fx = gain(master)
    pulseBus=gain(music)
    veil=gain(music)
    audioSettings()
    noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate)
    let d = noise.getChannelData(0)
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
    wind = gain(fx)
    muffle = ctx.createBiquadFilter()
    muffle.type='lowpass'
    muffle.frequency.value=18000
    muffle.connect(fx)
    room = gain(muffle,1)
    const ir=ctx.createBuffer(2, Math.floor(ctx.sampleRate*1.6), ctx.sampleRate)
    for (let channel=0;channel<2;channel++){
      const channelData=ir.getChannelData(channel)
      for (let i=0;i<channelData.length;i++){
        const s=i/ctx.sampleRate
        channelData[i]=s<.018 ? 0 : (2*Math.random()-1)*Math.exp(-4.4*s)
      }
    }
    const reflection=ctx.createConvolver()
    reflection.buffer=ir
    room.connect(reflection)
    wet=gain(muffle)
    reflection.connect(wet)
    ambient = gain(muffle)
    rain = gain(muffle)
    const storm=noiseSource(7800,rain)
    storm.start()
    outside=gain(muffle)
    const rumble=noiseSource(168,outside)
    rumble.start()
    breath = gain(fx)
    noiseSource(670, wind).start()
    motor = gain(fx)
    for (let freq of [47, 94.7, 140.4, 190]) {
      let o = ctx.createOscillator()
      o.type = 'triangle'
      o.frequency.value = freq
      start(o, gain(motor, 40 / freq))
    }
    ready = Promise.allSettled(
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
    )
    return ready
  } catch {}
}
function pan(pos) {
  if (!pos || !ctx.createPanner) return room
  let p = ctx.createPanner()
  p.panningModel = 'equalpower'
  p.refDistance = 2
  p.rolloffFactor = 0.67
  p.setPosition(pos.x, pos.y + 1, pos.z)
  p.connect(room)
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
  if (noiseHz) src.start(t, Math.random()*1.7)
  else src.start(t)
  src.stop(t + len + 0.01)
}
export function audioReport(){
  return {state:ctx?.state, decoded:Object.keys(buffers), calls}
}

// Layer the heel, contact texture and release. Distance determines the cadence.
export function foot(p, who='player', running=false, crouch=false){
  if (!ctx) return
  calls++
  const material=surface(p), r=Math.random(), pitch=.89+Math.random()*.22
  const to=gain(pan(who==='player'?null:p),
    (.78+r*.34)*(who==='hunter'?1.31:who==='friend'?.53:1)*(crouch?.21:running?1.13:.77))
  pulse((who==='hunter'?78:126)*pitch,36,.17,.22,to)
  const click=(delay,hz,len,v)=>pulse(0,0,len,v,to,delay,hz*pitch)
  if(material==='boards'){
    pulse(195*pitch,93,.19,.085,to,.016)
    click(.01,1740,.142,.19)
    if(r>.49) pulse(318*pitch,197*pitch,.34,.039,to,.09)
  } else if(material==='stone'){
    click(.005,5600,.071,.21)
    pulse(630*pitch,380,.069,.042,to,.015)
    click(.09,2400,.085,.16)
  } else if(material==='water'){
    click(.009,2400,.35,.32)
    for(let i=0;i<5;i++)pulse(330+Math.random()*800,1650+Math.random()*880,.071,.033,to,.037+i*.029)
  } else if(material==='gravel'){
    for(let i=0;i<11;i++)click(Math.random()*.138,1800+Math.random()*4900,.022+r*.031,.106)
    click(.021,1280,.19,.16)
  } else if(material==='grass'){
    click(.012,4500,.31,.149)
    click(.129,7140,.162,.061)
    click(.062,1440,.28,.134)
  } else {
    click(.013,1240,.18,.214)
    click(.074,2480,.17,.105)
  }
}

export function silence(seconds) { cool=seconds }

export function sound(k, pos) {
  if (!ctx) return
  calls++
  let to = pan(pos),
    r = Math.random()
  if (k === 'ghost' || k === 'hiss') {
    if (!buffers.ghost) return
    let src = ctx.createBufferSource()
    src.buffer = buffers.ghost
    src.playbackRate.value=.83+r*.23
    src.connect(gain(to, k==='ghost'?.75:.49))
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
  } else if(k==='latch'||k==='slam'||k==='metal'){
    for (const t of [0,.086,.164]) {
      pulse(473+r*193,240,.094,.064,to,t)
      pulse(0,0,.079,.19,to,t,3210)
    }
    if(k==='metal') {
      for(let j=0;j<12;j++)pulse((413+j*6)*(1+.09*r),293+j*3,.32,.039,to,.142+j*.08)
      pulse(112,38,.68,.28,to,1)
    }
    if(k==='slam') {
      pulse(0,0,.43,.69,to,.24,986)
      pulse(123,36,.53,.49,to,.23)
    }
  } else if (k === 'door') {
    pulse(131, 44, 0.39, 0.33, to, 0.31)
    pulse(0, 0, 0.59, 0.22, to, 0.13, 620)
    for (let i = 0; i < 7; i++) pulse(270 + r * 47 - i * 7, 131, 0.21, 0.059, to, i * 0.061)
  } else pulse(0, 0, k === 'static' ? 0.77 : 0.167, k === 'static' ? 0.36 : 0.28, to, 0, 3200)
}
export function mix(dt, mode, p, speed, threat, enemy, hidden=false) {
  if (!ctx) return
  let on = ['intro', 'ending', 'play', 'parting'].includes(mode),
    drive = mode === 'intro' || mode === 'ending'
  if (p) {
    ctx.listener.setPosition(p.x, p.y + 1.5, p.z)
    ctx.listener.setOrientation(Math.sin(p.yaw), 0, -Math.cos(p.yaw), 0, 1, 0)
  }
  let fade = (g, v) => g.gain.setTargetAtTime(v, ctx.currentTime, 0.18)
  const outdoors=p && p.z>9
  cool=Math.max(0,cool-dt)
  const quiet=cool>0 && !threat
  muffle.frequency.setTargetAtTime(hidden?780:17400,ctx.currentTime,.11)
  fade(wet, outdoors?.035:p?.y < -1?.47:.19)
  fade(wind, !on||quiet?0:drive?.105:.029)
  fade(outside,!on||quiet?0:outdoors?.27:.041)
  fade(rain,!on||quiet?0:drive?.039:outdoors?.073:.009)
  fade(veil,on && !quiet && !threat ? .94:0)
  fade(pulseBus,threat && on ? .96:0)
  fade(motor, drive ? 0.082 : 0)
  fade(ambient, on && !drive && !threat && !quiet ? .92 : 0)
  fade(breath, on ? (speed > 3.7 ? .48 : hidden ? .34 : threat ? .33 : 0) : 0)
  if (!on || quiet) return
  beat -= dt
  score -= dt
  heart -= dt
  if (threat || hidden) {
    if (threat && beat <= 0) {
      beat = 0.183
      bar++
      let hz = [55, 58.27, 65.41, 58.27, 55, 49, 46.25, 41.2][bar % 8]
      pulse(hz, hz * 0.92, 0.29, 0.26, pulseBus)
      pulse(hz * 3, hz * 2.99, 0.18, 0.098, pulseBus)
      if (bar % 4 === 0) pulse(0, 0, 0.52, 0.33, pulseBus, 0, 470)
    }
    if (heart <= 0) {
      heart = threat ? .55 : .83
      pulse(93, 39, 0.2, 0.39, fx)
      pulse(78, 36, 0.19, 0.26, fx, 0.161)
    }
  } else if (score <= 0 && (drive || mode === 'parting' || enemy)) {
    score = 3.1 + Math.random() * 2.2
    let hz = [146.83, 155.56, 110, 73.42][bar++ % 4]
    if(bar%3===0)for(let [n,d] of [[293.66,0],[261.63,.65],[220,1.72]]){
      pulse(n,n*.993,3.8,.047,veil,d)
      pulse(n*2.013,n*2,1.77,.013,veil,d)
    }
    for (let r of [1, 1.008, 1.5, 0.5]) pulse(hz * r, hz * r * 0.995, 6, 0.048, veil)
  }
}
