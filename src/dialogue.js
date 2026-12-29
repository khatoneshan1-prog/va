import { $, prefs, tr } from './ui.js'
import { murmur } from './audio.js'

// Fade whole words in logical reading order. Keeping every word in the line
// from the start preserves Persian joining forms and the final line breaks.
export function subtitles(onNext, skipExchange) {
  const label = $('sub'),
    speaker = $('speaker'),
    words = $('speech'),
    hint = $('nextLine')
  let line = '',
    since = 0,
    duration = 0,
    stop,
    done = false,
    elapsed = 0,
    spans = []
  function hintText() {
    if (prefs.autoTalk) return ''
    return tr(!done ? 'reveal' : $('hud').hidden ? 'nextLine' : 'nextExchange')
  }
  function reveal(value) {
    done = value >= 1
    for (const { node, start, end } of spans) {
      // Short overlapping attacks give consonants and long words time to land.
      const progress = Math.max(0, Math.min(1, (value - start) / (end - start)))
      const opacity = String(progress * progress * (3 - 2 * progress))
      if (node.style.opacity !== opacity) node.style.opacity = opacity
    }
    words.dataset.ready = String(done)
    hint.textContent = hintText()
  }
  function advance() {
    if (label.hidden || !line) return
    if (!done) {
      reveal(1)
      return
    }
    onNext()
  }
  let held,
    ignoreTap = false
  label.onpointerdown = (e) => {
    ignoreTap = false
    clearTimeout(held)
    if ($('hud').hidden || !e.isPrimary) return
    label.setPointerCapture(e.pointerId)
    held = setTimeout(() => {
      if (label.hidden || $('hud').hidden) return
      ignoreTap = true
      skipExchange()
    }, 620)
  }
  label.onpointerup = label.onpointercancel = label.onlostpointercapture = () => clearTimeout(held)
  label.oncontextmenu = (e) => e.preventDefault()
  label.onclick = (e) => {
    if (!ignoreTap || e.detail === 0) advance()
  }

  window.addEventListener(
    'keydown',
    (e) => {
      if (label.hidden || !['Enter', 'Space'].includes(e.code)) return
      if (e.target?.closest?.('input,select')) return
      e.stopImmediatePropagation()
      e.preventDefault()
      if (!e.repeat) advance()
    },
    true,
  )
  return {
    get speakingAsArman() {
      return this.talking && (speaker.textContent === 'Arman' || speaker.textContent === 'آرمان')
    },
    get talking() {
      return !!line && elapsed < (duration || 1.15) + 0.36
    },
    clear() {
      clearTimeout(held)
      stop?.()
      stop = null
      line = ''
      label.hidden = true
    },
    show(k) {
      // Text should be readable in roughly a second even if a slow GPU
      // has forced the simulation to clamp its timestep.
      const clock = performance.now() * 0.001
      if (!k) {
        if (line) this.clear()
        return
      }
      const id = k + ':' + prefs.lang
      if (id !== line) {
        stop?.()
        line = id
        since = clock
        const [name, phrase] = tr(k).split(' — ')
        speaker.textContent = phrase ? name : ''
        const text = phrase || name
        words.replaceChildren()
        spans = []
        for (const part of text.matchAll(/\s+|\S+/gu)) {
          const word = part[0]
          if (!word.trim()) {
            words.append(word)
            continue
          }
          const node = document.createElement('span')
          node.textContent = word
          words.append(node)
          spans.push({
            node,
            start: part.index / text.length,
            end: (part.index + word.length) / text.length,
          })
        }
        label.setAttribute('aria-label', tr(k) + ' · ' + tr('nextLine'))
        duration = prefs.gentle ? 0 : Math.min(1.6, words.textContent.length * 0.023)
        stop = murmur(k, name)
        done = false
      }
      elapsed = clock - since
      // The captions switch affects presentation only. The voice and face
      // keep their own cue even when the player wants an unobstructed view.
      label.hidden = !prefs.subtitles
      if (label.hidden) return
      if (!done) reveal(duration ? Math.min(1, elapsed / duration) : 1)
      else hint.textContent = hintText()
    },
  }
}
export const scenes = { intro: [6, 4.5], ending: [4, 3.5], parting: [3, 3.4] }
export function sceneStep(mode, t, dt, allowed, manual) {
  if (!manual || !scenes[mode]) return t + dt
  const [count, length] = scenes[mode]
  const boundary = (allowed + 1) * length
  if (allowed >= count) {
    // A quick tap can finish the text before the door has even opened.
    // Give Arman time to cross the threshold, or the camera time to turn.
    // The explicit Skip button still takes effect immediately.
    const settle = mode === 'parting' ? 1.85 : mode === 'ending' ? 1.6 : 0
    const moving = t < (count - 1) * length + settle
    return Math.min(t + dt * (moving ? 1 : 6), length * count + 0.01)
  }
  if (t < allowed * length) return Math.min(allowed * length, t + dt * 6)
  // Hold before the exit fade so the last subtitle is always readable.
  return Math.min(t + dt, boundary - (allowed === count - 1 ? 0.89 : 0.02))
}
