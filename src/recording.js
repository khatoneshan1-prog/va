import { $, read, save, tr, dialog } from './ui.js'
const image = document.createElement('canvas'),
  ctx = image.getContext('2d', { alpha: false })
image.width = 320
image.height = 180
let frames = [],
  delay = 0,
  playing = 0
export function recordStart() {
  frames = []
  delay = 0
}
export function sample(dt) {
  delay -= dt
  if (delay > 0) return
  delay = 0.33
  let screen = $('view')
  let aspect = screen.width / screen.height
  let h = Math.min(screen.height, (screen.width * 9) / 16),
    w = Math.min(screen.width, (h * 16) / 9)
  ctx.drawImage(screen, (screen.width - w) / 2, (screen.height - h) / 2, w, h, 0, 0, 320, 180)
  frames.push(image.toDataURL('image/jpeg', 0.63))
  if (frames.length > 45) frames.shift()
}
export function keepTape() {
  if (frames.length > 0) {
    save('tape', frames)
    frames = []
  }
}
export function playback(back) {
  let tape = read('tape')
  if (!tape?.length) return back()
  let i = 0
  function exit() {
    clearInterval(playing)
    back()
  }
  dialog('tape', '<figure id="replay"><img alt=""><time></time></figure>', [['back', exit]])
  let img = $('replay').firstChild,
    timer = $('replay').lastChild
  function tick() {
    img.src = tape[i]
    timer.textContent = '▶  ' + (i / 3).toFixed(1) + ' s'
    i = (i + 1) % tape.length
  }
  tick()
  playing = setInterval(tick, 333)
}
