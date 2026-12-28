export function validCheckpoint(s) {
  if (!s || !Number.isInteger(s.stage) || s.stage < 0 || s.stage > 13) return false
  if (s.stage >= 5 && !['salon', 'dining'].includes(s.base)) return false
  const p = s.position
  if (!p || ![p.x, p.y, p.z, p.yaw, p.pitch].every(Number.isFinite)) return false
  if (Math.abs(p.x) > 14.71 || p.z > 28.01 || p.z < -11.01 || p.y < -3.61 || p.y > 7.21) return false
  if (!Array.isArray(s.items) || !Array.isArray(s.notes)) return false
  if (!s.notes.every((k) => ['letter', 'press', 'rule', 'portrait', 'plate', 'reel'].includes(k)))
    return false
  if (!s.items.every((k) => ['key', 'fuse', 'reel'].includes(k))) return false
  return (
    (!s.doors || (Array.isArray(s.doors) && s.doors.every((v) => typeof v === 'boolean'))) &&
    (!s.swings || (Array.isArray(s.swings) && s.swings.every((v) => v === -1 || v === 1)))
  )
}
