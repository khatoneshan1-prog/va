// Three lists follow the stable construction order of the villa. Older
// checkpoints omit the room and start with the original furniture poses.
function validRoom(r) {
  const list = (a, n, ok) => Array.isArray(a) && a.length === n && a.every(ok)
  const tuple = (a, n) => list(a, n, (v) => Number.isFinite(v) && Math.abs(v) <= 16)
  const bit = (v) => v === 0 || v === 1
  const motion = (a) => tuple(a, 11) && Math.abs(Math.hypot(...a.slice(7)) - 1) < 0.001
  return (
    !!r &&
    (r.hauntedCup === undefined ||
      (Number.isInteger(r.hauntedCup) && r.hauntedCup >= 12 && r.hauntedCup < 19)) &&
    list(
      r.bodies,
      11,
      (a) =>
        tuple(a, 13) &&
        Math.abs(a[2]) <= 0.22 &&
        a[3] >= 0 &&
        a[3] <= Math.PI / 2 &&
        Math.hypot(a[4], a[5]) <= 1.001 &&
        a[6] >= 0 &&
        bit(a[10]) &&
        a[11] >= 0 &&
        a[11] <= 0.72 &&
        bit(a[12]),
    ) &&
    list(r.dishes, 15, (a) => a === null || tuple(a, 2) || (motion(a) && bit(a[6]))) &&
    list(r.pieces, 19, (a) => tuple(a, 2) || (motion(a) && a[2] >= 0 && a[2] <= 0.39 && a[3] >= 0))
  )
}
export function validCheckpoint(s) {
  if (s?.room !== undefined && !validRoom(s.room)) return false
  const feed = s?.broadcast
  if (
    feed !== undefined &&
    (!feed ||
      !Number.isFinite(feed.clock) ||
      feed.clock < 0 ||
      feed.clock > 1e9 ||
      ![feed.audience, feed.goal].every((v) => Number.isFinite(v) && v >= 0 && v < 1e9) ||
      typeof feed.unread !== 'boolean' ||
      !Array.isArray(feed.queue) ||
      feed.queue.length > 3 ||
      !feed.queue.every(
        (m) =>
          m &&
          typeof m.name === 'string' &&
          m.name.length <= 24 &&
          typeof m.key === 'string' &&
          /^(?:aside(?:[0-9]|1[0-9]|2[0-7])|live(?:[0-9]|1[0-3]|Noise|Cup|Hunt|Crash|Trip|Whisper|Glass|Box|Still|Slats))$/.test(
            m.key,
          ),
      ))
  )
    return false
  if (!s || !Number.isInteger(s.stage) || s.stage < 0 || s.stage > 13) return false
  if (s.stage >= 5 && !['salon', 'dining'].includes(s.base)) return false
  if (s.difficulty !== undefined && ![0, 1].includes(s.difficulty)) return false
  if (s.seed !== undefined && !Number.isInteger(s.seed)) return false
  if (s.looted && (!Array.isArray(s.looted) || !s.looted.every(Number.isInteger))) return false
  if (s.name !== undefined && typeof s.name !== 'string') return false
  if (s.outcome !== undefined && ![1, 2, 3].includes(s.outcome)) return false
  if (s.outage !== undefined && typeof s.outage !== 'boolean') return false
  if (s.elapsed !== undefined && !(Number.isFinite(s.elapsed) && s.elapsed >= 0)) return false
  for (const [key, limit] of [
    ['cut', 36],
    ['fallen', 256],
    ['looted', 15],
  ]) {
    const xs = s[key]
    if (
      xs !== undefined &&
      (!Array.isArray(xs) ||
        xs.length > limit ||
        xs.some((i) => !Number.isInteger(i) || i < 0 || i >= limit))
    )
      return false
  }
  const p = s.position
  if (!p || ![p.x, p.y, p.z, p.yaw, p.pitch].every(Number.isFinite)) return false
  if (Math.abs(p.x) > 14.71 || p.z > 28.01 || p.z < -11.01 || p.y < -3.61 || p.y > 7.21)
    return false
  if (!Array.isArray(s.items) || !Array.isArray(s.notes)) return false
  if (
    !s.notes.every((k) =>
      [
        'letter',
        'press',
        'rule',
        'portrait',
        'plate',
        'reel',
        'receipt',
        'photograph',
        'locket',
        'proofNote',
        'recordNote',
      ].includes(k),
    )
  )
    return false
  if (
    !s.items.every((k) =>
      [
        'key',
        'fuse',
        'reel',
        'locket',
        'receipt',
        'photograph',
        'proofNote',
        'recordNote',
      ].includes(k),
    )
  )
    return false
  return (
    (!s.doors || (Array.isArray(s.doors) && s.doors.every((v) => typeof v === 'boolean'))) &&
    (!s.swings || (Array.isArray(s.swings) && s.swings.every((v) => v === -1 || v === 1)))
  )
}
