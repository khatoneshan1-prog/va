export function validCheckpoint(s) {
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
