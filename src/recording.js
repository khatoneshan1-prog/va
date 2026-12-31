import { $, read, save, tr, dialog } from './ui.js'
import { recording, clipFrames, fps } from './clip.js'

const image = document.createElement('canvas')
image.width = 320
image.height = 180
const ctx = image.getContext('2d', { alpha: false })
const clip = recording()
let playing,
  temporary = false,
  memory = []
export function tapePolicy(nightmare) {
  temporary = nightmare
  memory = []
}
function getTape() {
  return temporary ? memory : read('tape')
}

export function recordStart() {
  clip.reset()
}

export const latestFrame = () => clip.latest

export function hasTape() {
  return clipFrames(getTape()).length > 0
}

function capture(interference, monitor) {
  const screen = $('view')
  if (!ctx || !screen.width || !screen.height) return
  const h = Math.min(screen.height, (screen.width * 9) / 16)
  const w = (h * 16) / 9
  // CSS viewfinder effects are not part of the WebGL drawing buffer.
  if ('filter' in ctx) ctx.filter = 'saturate(.32) contrast(1.12) brightness(1.08)'
  ctx.drawImage(screen, (screen.width - w) / 2, (screen.height - h) / 2, w, h, 0, 0, 320, 180)
  if ('filter' in ctx) ctx.filter = 'none'
  if (interference) {
    // A tracking tear along the margins leaves the centre of each clue readable.
    const y = 158 + Math.floor(Math.random() * 15)
    ctx.drawImage(image, 0, y, 315, 3, 5, y, 315, 3)
    ctx.fillStyle = '#d9e3d864'
    ctx.fillRect(0, y + 3, 320, 1)
    ctx.fillStyle = '#07060450'
    ctx.fillRect(0, 7, 320, 1)
  }
  monitor(image)
  return image.toDataURL('image/jpeg', 0.72)
}

export function sample(dt, interference, monitor) {
  clip.sample(dt, () => capture(interference, monitor))
}

export function keepTape() {
  return clip.flush((frames) => (temporary ? ((memory = frames), true) : save('tape', frames)))
}

export function playback(back) {
  clearInterval(playing)
  const tape = clipFrames(getTape())
  if (!tape.length) return back()
  let i = 0
  const persian = document.documentElement.lang === 'fa'
  const pauseLabel = persian ? 'مکث' : 'Pause'
  const playLabel = persian ? 'پخش' : 'Play'
  function exit() {
    clearInterval(playing)
    back()
  }
  dialog(
    'tape',
    '<figure id="replay"><img alt=""><time dir="ltr"></time></figure>' +
      '<input type="range" min="0" max="' +
      (tape.length - 1) +
      '" value="0" dir="ltr" ' +
      'style="display:block;width:min(99%,calc(var(--vh) * 80));margin:0 auto 8px;accent-color:var(--ember);touch-action:none">',
    [
      ['back', exit],
      ['pause', toggle],
    ],
  )
  const img = $('replay').firstChild
  const timer = $('replay').lastChild
  const slider = $('panel').querySelector('input')
  const pause = $('panel').querySelector('button:last-of-type')
  img.alt = tr('tape')
  slider.setAttribute('aria-label', tr('tape'))
  function show() {
    img.src = tape[i]
    slider.value = String(i)
    timer.textContent =
      (playing ? '▶  ' : 'Ⅱ  ') +
      (i / fps).toFixed(1) +
      ' / ' +
      (tape.length / fps).toFixed(1) +
      (persian ? ' ثانیه' : ' s')
  }
  function stop() {
    clearInterval(playing)
    playing = null
    pause.textContent = playLabel
  }
  function toggle() {
    if (playing) stop()
    else {
      playing = setInterval(() => {
        if (!img.isConnected) return stop()
        if (document.hidden) return
        i = (i + 1) % tape.length
        show()
      }, 1000 / fps)
      pause.textContent = pauseLabel
    }
    show()
  }
  slider.onpointerdown = () => {
    stop()
    show()
  }
  slider.oninput = () => {
    stop()
    i = Number(slider.value)
    show()
  }
  playing = null
  toggle()
}
