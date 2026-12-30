import { isFrame } from './clip.js'
import { validCheckpoint as validSave } from './checkpoint.js'
export { validSave }
import { dict, chapter } from './text.js'
export const $ = (id) => document.getElementById(id)
const shapes = {
  phone: 'M7 2h10v20H7ZM10 18h4M10 5h4',
  fuse: 'M4 8h16v8H4ZM2 12h2M20 12h2M7 8v8M17 8v8',
  key: 'M10 14a5 5 0 1 1-7-7 5 5 0 0 1 7 7ZM10 14l9 8 3-3M16 19l3-3',
  reel: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 6v3m0 6v3M6 12h3m6 0h3',
  locket: 'M5 2l7 8 7-8M18 15a6 6 0 1 1-12 0 6 6 0 0 1 12 0',
  battery: 'M3 8h16v9H3ZM20 11h2v3h-2M7 12h7m-3-3v6',
  play: 'M6 3.5 20 12 6 20.5Z',
  continue: 'M3 11a9 9 0 1 1 2.4 7M3 4v7h7M12 7v5l3 2',
  settings:
    'M9 3l.7-1h4.6l.8 2.8 2 .9 2.7-.8 2.3 4-2 2v2.2l2 2-2.3 4-2.7-.8-2 .9-.8 2.8H9.7L9 19.2l-2-.9-2.7.8-2.3-4 2-2v-2.2l-2-2 2.3-4 2.7.8 2-.9ZM15.6 12a3.6 3.6 0 1 1-7.2 0 3.6 3.6 0 1 1 7.2 0',
  language: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2c-6 4-6 16 0 20 6-4 6-16 0-20',
  credits: 'M3 5h18v14H3ZM3 9h18M3 15h18M8 5v4m0 6v4M16 5v4m0 6v4',
  sound: 'M3 9h4l5-4v14l-5-4H3ZM16 8q4 4 0 8M19 5q7 7 0 14',
  mute: 'M3 9h4l5-4v14l-5-4H3ZM16 9l6 6m0-6-6 6',
  full: 'M4 10V4h6M14 4h6v6M20 14v6h-6M10 20H4v-6',
  phones: 'M3 16v-4a9 9 0 0 1 18 0v4M3 13h4v8H5q-2 0-2-2ZM21 13h-4v8h2q2 0 2-2Z',
  bag: 'M9 5V2h6v3M5 10q0-5 5-5h4q5 0 5 5v11H5ZM5 13h14M9 13v3',
  pause: 'M7 5h2v14H7ZM15 5h2v14h-2Z',
  sprint: 'M18 4a2 2 0 1 1-4 0 2 2 0 1 1 4 0M5 11l3-4h5l3 5h5M13 7l-4 7-5 6H2M10 14l6 2-1 6',
  crouch: 'M17 5a2 2 0 1 1-4 0 2 2 0 1 1 4 0M13 9l-5 5 8 1 2 6M12 10l5 2 4-2M8 14l-3 5h6',
  lamp: 'M6 4h12v5l-3 4v8H9v-8L6 9ZM6 8h12M12 14v2',
  record: 'M2 6h13v12H2ZM15 10l7-4v12l-7-4Z',
  use: 'M7 12V6a1.5 1.5 0 0 1 3 0v5-8a1.5 1.5 0 0 1 3 0v8-6a1.5 1.5 0 0 1 3 0v6-3a1.5 1.5 0 0 1 3 0v7q0 7-6 7H9L2 12q0-3 3-1l2 2Z',
}
export const icon = (name) =>
  '<svg aria-hidden="true" viewBox="0 0 24 24" fill="' +
  (name === 'play' ? 'currentColor' : 'none') +
  '" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="' +
  shapes[name] +
  '"/></svg>'
export function read(k) {
  const keys = k === 'game' ? ['game', 'backup', 'previous'] : [k]
  for (const key of keys) {
    try {
      const v = JSON.parse(localStorage.getItem('villa5.' + key))
      if (['game', 'backup', 'previous'].includes(key) && !validSave(v)) continue
      return v
    } catch {
      /* Missing storage or damaged JSON. Try the earlier checkpoint. */
    }
  }
  return null
}
export function save(k, v) {
  try {
    localStorage.setItem('villa5.' + k, JSON.stringify(v))
    return true
  } catch {
    return false
  }
}
const defaults = {
  lang: navigator.language.startsWith('fa') ? 1 : 0,
  volume: 75,
  music: 56,
  fx: 85,
  quality: 1,
  resolution: 0,
  adaptive: true,
  stats: false,
  sensitivity: 50,
  padSize: 44,
  opacity: 72,
  subtitles: true,
  autoTalk: false,
  gentle: globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false,
  mute: false,
}
// Storage survives many releases. Ignore unrecognised keys and invalid slider values.
export const prefs = { ...defaults }
const stored = read('prefs')
for (const [key, value] of Object.entries(defaults)) {
  const v = stored?.[key]
  if (typeof value === 'boolean' && typeof v === 'boolean') prefs[key] = v
  const max = key === 'lang' ? 1 : ['quality', 'resolution'].includes(key) ? 3 : 100
  if (typeof value === 'number' && Number.isInteger(v) && v >= 0 && v <= max) prefs[key] = v
}
let player = ''
export function address(name) {
  player = name
}
export const tr = (k) =>
  (dict[k]?.[prefs.lang] ?? k).replaceAll('{name}', '\u2068' + player + '\u2069')
export function translate() {
  document.documentElement.style.setProperty('--pad', 0.79 + prefs.padSize * 0.0048)
  document.documentElement.style.setProperty('--density', 0.31 + prefs.opacity * 0.0069)
  document.documentElement.lang = prefs.lang ? 'fa' : 'en'
  for (let el of document.querySelectorAll('[data-icon],[data-t]')) {
    let { icon: name, t } = el.dataset
    el.innerHTML =
      (name ? icon(name === 'sound' && prefs.mute ? 'mute' : name) : '') + (t ? tr(t) : '')
    if (name) el.setAttribute('aria-label', tr(t || name))
  }
  $('logo').innerHTML = prefs.lang ? 'ویلای<br>متروکه' : 'Abandoned<span>Villa</span>'
  for (let id of ['panel', 'task', 'sub', 'notice', 'prompt', 'chapter', 'phones', 'rec'])
    $(id).dir = prefs.lang ? 'rtl' : 'ltr'
}
export function home() {
  $('menu').hidden = false
  $('continue').disabled = !read('game')
  let select = (el) => {
    for (let node of $('options').children) node.classList.toggle('selected', el === node)
  }
  let def = $('continue').disabled ? $('new') : $('continue')
  select(def)
  for (let node of $('options').children)
    node.onmouseenter = node.onfocus = () => {
      if (!node.disabled) select(node)
    }
  $('options').onmouseleave = () => select(def)
}
export function dialog(title, content, buttons) {
  $('overlay').hidden = false
  let p = $('panel')
  p.dataset.screen = title
  p.classList.remove('epilogue')
  p.innerHTML = '<h2>' + tr(title) + '</h2>' + content
  for (let [k, fn] of buttons) {
    let button = document.createElement('button')
    button.textContent = tr(k)
    button.onclick = fn
    if (k === buttons[0][0]) button.className = 'main'
    p.append(button)
  }
  p.scrollTop = 0
}
export function settings(back, onlyLang, change) {
  function apply() {
    save('prefs', prefs)
    translate()
    change()
  }
  if (onlyLang) {
    dialog('language', '', [
      [
        'English',
        () => {
          prefs.lang = 0
          apply()
          back()
        },
      ],
      [
        'فارسی',
        () => {
          prefs.lang = 1
          apply()
          back()
        },
      ],
      ['back', back],
    ])
    return
  }
  let html = ''
  for (let key of [
    'quality',
    'sensitivity',
    'volume',
    'music',
    'fx',
    'language',
    'subtitles',
    'autoTalk',
    'gentle',
    'resolution',
    'adaptive',
    'stats',
    'padSize',
    'opacity',
  ]) {
    let select =
      key === 'language'
        ? ['English', 'فارسی']
        : key === 'quality'
          ? ['low', 'medium', 'high', 'ultra']
          : key === 'resolution'
            ? ['preset', '1080p', '1440p', 'native']
            : null
    let value = key === 'language' ? prefs.lang : prefs[key]
    html +=
      '<label>' +
      tr(key) +
      (select
        ? '<select>' +
          select
            .map(
              (v, i) =>
                '<option value="' +
                i +
                '" ' +
                (i === value ? 'selected' : '') +
                '>' +
                tr(v) +
                '</option>',
            )
            .join('') +
          '</select>'
        : typeof value === 'boolean'
          ? '<input type="checkbox" ' + (value ? 'checked' : '') + '>'
          : '<input type="range" min="0" max="100" value="' + value + '">') +
      '</label>'
  }
  dialog('settings', html, [['back', back]])
  Array.from($('panel').querySelectorAll('input,select')).forEach((el, i) => {
    let key = [
      'quality',
      'sensitivity',
      'volume',
      'music',
      'fx',
      'lang',
      'subtitles',
      'autoTalk',
      'gentle',
      'resolution',
      'adaptive',
      'stats',
      'padSize',
      'opacity',
    ][i]
    el.oninput = () => {
      prefs[key] = el.type === 'checkbox' ? el.checked : Number(el.value)
      apply()
      if (key === 'lang') settings(back, false, change)
    }
  })
}
export const note = (k) => '<p>' + tr(k) + '</p>'
export function page(k, frame, run) {
  const print = '<img class="print" src="assets/photo.webp" alt="">'
  const tally =
    '<span class="tally" dir="ltr">' + run.pattern.map((n) => '⁄'.repeat(n)).join('　') + '</span>'
  const text =
    note(k + 'Text') +
    (['plate', 'letter'].includes(k)
      ? note(run.difficulty && run.inverse ? 'fromRight' : 'fromLeft') +
        (run.difficulty === 2 ? note('complement') : '')
      : '')
  if (k !== 'portrait' && k !== 'plate') return text
  if (!isFrame(frame)) return (k === 'portrait' ? print : tally) + text
  const still = '<img class="still" src="' + frame + '" alt="' + tr(k) + '">'
  if (k === 'portrait') return '<div class="prints">' + print + still + '</div>' + text
  return (
    still +
    text +
    '<details class="marks"><summary>' +
    tr('transcribe') +
    '</summary>' +
    tally +
    '</details>'
  )
}
export function rain() {
  let canvas = $('rain'),
    ctx = canvas.getContext('2d'),
    r = Math.random
  let drops = Array.from({ length: 226 }, () => [r(), r(), 0.12 + r() * 0.88])
  let last = 0
  function frame(t) {
    requestAnimationFrame(frame)
    if ($('menu').hidden || t - last < 32) return
    let dt = Math.min(0.1, (t - last) * 0.001)
    last = t
    let w = innerWidth,
      h = innerHeight
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w
      canvas.height = h
    }
    ctx.clearRect(0, 0, w, h)
    ctx.strokeStyle = '#c8e3f56a'
    ctx.lineWidth = 0.85
    ctx.beginPath()
    for (let p of drops) {
      let x = p[0] * w,
        y = p[1] * h
      ctx.moveTo(x, y)
      ctx.lineTo(x - p[2] * 3, y + p[2] * 17)
      p[0] = (p[0] + 1 - dt * p[2] * 0.115) % 1
      p[1] = (p[1] + dt * p[2] * 1.3) % 1
    }
    ctx.stroke()
  }
  requestAnimationFrame(frame)
}
