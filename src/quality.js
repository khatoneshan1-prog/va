// Nominal heights preserve the selected aspect ratio even on ultrawide phones.
export function resolution(w, h, dpr, prefs, scale, limit) {
  const requested = prefs.resolution || [0, 1, 2, 3][prefs.quality]
  const ceiling = [660, 1080, 1440, Infinity][requested]
  const native = Math.min(dpr, limit / Math.max(w, h))
  const r = Math.min(native, ceiling / Math.min(w, h)) * (prefs.adaptive ? scale : 1)
  return [Math.max(1, Math.floor(w * r)), Math.max(1, Math.floor(h * r))]
}
export function frameBudget() {
  let scale = 1,
    elapsed = 0,
    frames = 0,
    good = 0,
    last = ''
  return (dt, q) => {
    const key = q.quality * 10 + q.resolution
    if (!q.adaptive || key !== last) {
      scale = 1
      frames = good = elapsed = 0
      last = key
    }
    if (q.adaptive && dt > 0) {
      // A single long stall has limited weight. Repeated slow frames still count.
      elapsed += Math.min(dt, 0.12)
      frames++
      if (elapsed >= 2 && frames >= 20) {
        let ms = (1000 * elapsed) / frames
        good = ms < 17.5 ? good + 1 : 0
        if (ms > 22) scale = Math.max(0.6, scale - (ms > 32 ? 0.14 : 0.06))
        if (good >= 2) {
          scale = Math.min(1, scale + 0.05)
          good = 0
        }
        frames = elapsed = 0
      }
    }
    return scale
  }
}
