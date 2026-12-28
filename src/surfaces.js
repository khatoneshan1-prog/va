// Floor finish, stride and terrain are shared by the sound engine and animation.
export function surfaceAt({ x, y, z }) {
  if (y < -0.1) return 'stone'
  if (z >= 21) return z > 23.1 && z < 24.1 ? 'wet' : 'gravel'
  if (z > 9) {
    if (Math.abs(x) > 2.12) return Math.abs(x) < 3.3 ? 'soil' : 'grass'
    return (z > 13.4 && z < 14.9) || (z > 18.6 && z < 19.7) ? 'wet' : 'stone'
  }
  if (Math.abs(x) > 3.4 && z > -3 && z < 2 && y < 6.9) return z < -0.6 && x < 0 ? 'wet' : 'tiles'
  if (x > 3.4 && z <= -3 && Math.abs(y) < 0.1) return 'tiles'
  return 'wood'
}
export function stride(speed) {
  return speed > 3.1 ? 1.27 : speed < 1.6 ? 0.66 : 0.875
}
export function gait(model, travel, speed) {
  let before = model.phase || 0
  model.phase = before + travel / stride(speed)
  return Math.floor(model.phase + 0.5) > Math.floor(before + 0.5)
}
