// Fixed memory. Nothing is written to storage or sent off the device.
// Count full intervals, excluding suspended time and pauses. The input
// sample ends when a frame starts drawing, before GPU and display latency.
function samples(capacity) {
  const values = new Float32Array(capacity)
  let index = 0,
    length = 0
  return {
    add(value) {
      values[index] = value
      index = (index + 1) % capacity
      length = Math.min(capacity, length + 1)
    },
    read() {
      if (!length) return null
      const sorted = values.slice(0, length).sort()
      return {
        count: length,
        median: sorted[Math.ceil(length / 2) - 1],
        p95: sorted[Math.ceil(0.95 * length) - 1],
        max: sorted[length - 1],
      }
    },
    clear() {
      index = length = 0
    },
  }
}

export function playMeter() {
  const frames = samples(600),
    inputs = samples(240)
  let pending = null,
    seconds = 0,
    stalls = 0,
    count = 0
  return {
    input(stamp) {
      // Keep the earliest unprocessed touch when several events share a frame.
      if (Number.isFinite(stamp) && stamp > 0) pending = Math.min(pending ?? stamp, stamp)
    },
    interrupt() {
      pending = null
    },
    frame(now, dt) {
      if (dt > 0 && Number.isFinite(dt)) {
        frames.add(dt * 1000)
        seconds += dt
        count++
        if (dt >= 0.1) stalls++
      }
      if (pending !== null && now >= pending) inputs.add(now - pending)
      pending = null
    },
    clear() {
      inputs.clear()
      frames.clear()
      seconds = count = stalls = 0
      pending = null
    },
    summary() {
      if (!count) return null
      return {
        seconds,
        stalls,
        count,
        fps: count / seconds,
        frames: frames.read(),
        inputs: inputs.read(),
      }
    },
  }
}

export function timingReport(snapshot, profile, tr) {
  if (!snapshot || !profile) return ''
  const { seconds, fps, frames, inputs, stalls } = snapshot
  const lines = [
    [
      tr('session'),
      seconds.toFixed(1) +
        ' s  ·  ' +
        fps.toFixed(1) +
        ' FPS  ·  ' +
        profile.width +
        ' × ' +
        profile.height,
    ],
    [
      tr('intervals') + ' (' + frames.count + ')',
      frames.median.toFixed(1) + ' / ' + frames.p95.toFixed(1) + ' ms',
    ],
    [tr('stalls'), String(stalls)],
  ]
  if (inputs)
    lines.push([tr('inputLag') + ' (' + inputs.count + ')', inputs.p95.toFixed(1) + ' ms'])
  return (
    '<details class="timings"><summary>' +
    tr('results') +
    '</summary>' +
    lines
      .map(
        ([label, value]) =>
          '<div><span>' + label + '</span><bdi dir="ltr">' + value + '</bdi></div>',
      )
      .join('') +
    '<small>' +
    tr('timingHelp') +
    '</small></details>'
  )
}
