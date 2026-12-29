export const settingsForRun = [
  { vision: 1, hearing: 1, pursuit: 1, trip: 134, cut: 63, dark: 0.95, inspect: 1 },
  { vision: 1.24, hearing: 1.42, pursuit: 1.12, trip: 87, cut: 41, dark: 0.67, inspect: 1.5 },
  { vision: 1.51, hearing: 1.85, pursuit: 1.22, trip: 59, cut: 27, dark: 0.43, inspect: 2.1 },
]
export function generate(seed, difficulty = 0) {
  let n = seed >>> 0
  const next = () => {
    n = (Math.imul(n, 1664525) + 1013904223) >>> 0
    return n / 4294967296
  }
  const index = (length) => Math.floor(next() * length)
  const fuse = index(6),
    key = 6 + index(9)
  const pattern = Array.from({ length: 3 }, () => 1 + index(7))
  const inverse = index(2) === 1
  const pool = Array.from({ length: 15 }, (_, j) => j).filter((j) => j !== fuse && j !== key)
  const pick = () => pool.splice(index(pool.length), 1)[0]
  return {
    seed,
    difficulty,
    fuse,
    key,
    pattern,
    inverse,
    batteries: [pick(), pick(), pick(), pick(), pick()],
    receipt: pick(),
    locket: pick(),
    photograph: pick(),
    variant: index(3),
  }
}
export function solution(r) {
  let values = r.pattern.slice()
  if (r.difficulty && r.inverse) values.reverse()
  if (r.difficulty === 2) values = values.map((n) => 9 - n)
  return values.join('')
}
export function safeName(s) {
  return Array.from(
    String(s || '')
      .replace(/[^\p{L}\p{M}\p{N}\u200c '’-]/gu, '')
      .trim(),
  )
    .slice(0, 22)
    .join('')
}
export function itemAt(r, i) {
  if (i === r.fuse) return 'fuse'
  if (i === r.key) return 'key'
  if (i === r.locket) return 'locket'
  if (i === r.receipt) return 'receipt'
  if (i === r.photograph) return 'photograph'
  if (r.difficulty === 2 && r.batteries.includes(i)) return 'battery'
}

// A second exposure can identify Rana. Reconstructing the audio and
// reversing the loop is a separate choice, requiring physical evidence.
export function outcomes(s) {
  const paths = [1]
  if (s.notes.includes('proofNote') && s.notes.includes('press')) paths.push(2)
  if (s.notes.includes('recordNote') && s.items.includes('locket') && s.notes.includes('receipt'))
    paths.push(3)
  return paths
}
