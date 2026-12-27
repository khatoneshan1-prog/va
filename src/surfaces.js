// Wet areas match the puddles placed by details.js.
export const puddles = [[.1,14.4,1.08,.72],[-1.12,18.3,.81,.58],[2.43,12.76,.81,.4]]
export function surface(p) {
  if (p.y < -.1) return 'stone'
  const x = Math.abs(p.x)
  if (p.z > 21) return 'gravel'
  if (p.z > 9) {
    if (puddles.some(([a,b,w,h])=>((p.x-a)/w)**2+((p.z-b)/h)**2<=1)) return 'water'
    if (x > 3.65) return 'grass'
    if (x > 2.13) return 'soil'
    return 'gravel'
  }
  if (x > 3.4 && p.z > -3 && p.z < 2 && p.y < 6) return 'stone'
  return 'boards'
}
export function stride(speed,crouching){
  return crouching ? .63 : speed > 3.7 ? 1.36 : .91
}
