import { $, read, save, tr, dialog } from './ui.js'
import { recording, clipFrames, fps } from './clip.js'

const image = document.createElement('canvas')
image.width = 320
image.height = 180
const ctx = image.getContext('2d', { alpha: false })
const clip = recording()
let playing

export function recordStart() {
  clip.reset()
}

export function hasTape() {
  return clipFrames(read('tape')).length > 0
}

function capture() {
  const screen = $('view')
  if (!ctx || !screen.width || !screen.height) return
  const h = Math.min(screen.height, (screen.width * 9) / 16)
  const w = (h * 16) / 9
  ctx.drawImage(screen, (screen.width - w) / 2, (screen.height - h) / 2, w, h, 0, 0, 320, 180)
  return image.toDataURL('image/jpeg', 0.63)
}

export function sample(dt) {
  clip.sample(dt, capture)
}

export function keepTape() {
  return clip.flush((frames) => save('tape', frames))
}

export function playback(back) {
  clearInterval(playing)
  const tape = clipFrames(read('tape'))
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
