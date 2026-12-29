// The journal holds the most recent 15 seconds of the in-game camera.
// Keep the V5 array-of-JPEGs format so older recordings still play.
export const fps = 3
const capacity = 15 * fps
export function recording() {
  let frames = []
  let delay = null
  return {
    get latest() {
      return frames[frames.length - 1]
    },
    reset() {
      frames = []
      delay = null
    },
    sample(dt, capture) {
      delay = delay === null ? 0 : delay - dt
      if (delay > 1e-8) return
      // Carry the fractional frame forward instead of rounding every interval up.
      // Never encode a burst of duplicate frames after a long pause.
      delay = delay <= -1 / fps ? 1 / fps : delay + 1 / fps
      const frame = capture()
      if (!frame) return
      if (frames.length === capacity) frames.shift()
      frames.push(frame)
    },
    flush(save) {
      if (!frames.length) return 0
      // When storage is tight, try successively shorter clips of the latest evidence.
      // Each write replaces the old clip atomically. Never erase it to free space.
      let count = frames.length
      while (count > 0) {
        if (save(frames.slice(-count))) {
          frames = []
          return count
        }
        count = Math.floor(count / 2)
      }
      return 0
    },
  }
}

export function isFrame(frame) {
  return (
    typeof frame === 'string' &&
    frame.length < 512 * 1024 &&
    /^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/]+={0,2}$/.test(frame)
  )
}

export function clipFrames(tape) {
  return Array.isArray(tape) ? tape.slice(-capacity).filter(isFrame) : []
}
