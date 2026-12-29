import { ShaderMaterial } from 'three'
import { group, patch, rod, box, ring, tube, oak, iron, black, gold, pi, uniforms } from './mesh.js'

// The foyer from a vantage where no camera was installed. Three game-rendered
// stills are small enough to avoid a second scene render in the lounge.
export function receiver(world, cabinet) {
  const panel = group(cabinet, 0.531, 1.19, 0.38)
  box(panel, 0, 0, 0, 0.232, 0.92, 0.072, oak, 0.024)
  for (const s of [-1, 1]) {
    const y = s * 0.306
    ring(panel, 0, y, 0.047, 0.083, 0.008, gold)
    tube(panel, 0, y, 0.082, 0.068, 0.081, iron, 0.072, 16).rotation.x = pi / 2
    box(panel, 0, y, 0.128, 0.021, 0.101, 0.026, black, 0.009).rotation.z = s * 0.64
    for (let i = 0; i < 9; i++) {
      const a = i * 0.598 - 2.37
      box(
        panel,
        Math.sin(a) * 0.098,
        y + Math.cos(a) * 0.098,
        0.041,
        0.005,
        0.014,
        0.006,
        gold,
      ).rotation.z = -a
    }
  }
  for (let i = -6; i <= 6; i++) box(panel, 0, i * 0.029, 0.038, 0.171, 0.014, 0.01, black, 0.004)
  for (const x of [-0.54, 0.56]) {
    box(cabinet, x, 0.66, 0, 0.158, 0.044, 0.64, oak)
    rod(cabinet, [0, 1.71, 0], [x, 2.34, 0], 0.011, iron, 0.006)
  }
  // Trailing cut lead and two exposed copper strands.
  const path = [
    [-0.54, 1.04, -0.31],
    [-0.748, 0.877, -0.29],
    [-0.805, 0.695, -0.194],
    [-0.856, 0.666, 0.208],
    [-0.894, 0.63, 0.36],
    [-0.921, 0.419, 0.429],
    [-0.916, 0.295, 0.418],
  ]
  for (let j = 1; j < path.length; j++) rod(cabinet, path[j - 1], path[j], 0.014, black)
  for (const s of [-1, 1]) {
    rod(
      cabinet,
      path[path.length - 1],
      [-0.915 + s * 0.02, 0.25, 0.414],
      0.006,
      s === 1 ? 0x753120 : 0x313431,
    )
    rod(
      cabinet,
      [-0.915 + s * 0.02, 0.25, 0.414],
      [-0.914 + s * 0.034, 0.221, 0.425],
      0.003,
      0xcd9254,
    )
  }
  const screen = group(world.scene, -4.747, 1.19, 3.497)
  const glass = patch(screen, black, 32, 24, (u, v) => {
    const x = 2 * u - 1,
      y = 2 * v - 1
    return [
      0.466 * x * (1 - 0.04 * y * y),
      0.357 * y * (1 - 0.064 * x * x),
      0.038 * (1 - 0.51 * x * x - 0.48 * y * y),
      u,
      v,
    ]
  })
  const params = {
    signal: { value: null },
    clock: { value: 0 },
    calm: { value: 0 },
    fade: { value: 0 },
  }
  glass.material = new ShaderMaterial({
    uniforms: params,
    vertexShader: `
    varying vec2 st;
    void main(){st=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `
    varying vec2 st;
    uniform sampler2D signal;
    uniform float clock,calm,fade;
    float noise(vec2 p){
      vec3 n=fract(vec3(p.xyx)*.1031);
      n+=dot(n,n.yzx+33.33);
      return fract((n.x+n.y)*n.z);
    }
    void main(){
      vec2 xy=st-.5;
      vec2 sampleAt=.5+xy*(.945+.12*dot(xy,xy));
      float frame=floor(clock*21.)*(1.-calm);
      float y=floor(st.y*176.);
      float band=1.-smoothstep(.0,.053,abs(fract(st.y+frame*.023)-.5));
      float grain=noise(floor(st*vec2(309.,201.))+frame);
      sampleAt.x+=(noise(vec2(y,frame))-.5)*(.005+band*.051)*(1.-calm);
      vec3 src=texture2D(signal,clamp(sampleAt,.001,.999)).rgb;
      float image=pow(dot(src,vec3(.29,.57,.14)),.79);
      float snow=mix(.064,.142,band)*(grain-.5);
      float scan=1.-.142*cos(st.y*553.)*(1.-smoothstep(.003,.012,fwidth(st.y)));
      float border=1.-.94*dot(xy,xy);
      vec3 phosphor=vec3(.704,.947,.895)*((image*1.41+snow+.072)*scan*border);
      gl_FragColor=vec4(phosphor*fade+vec3(.021,.034,.037),1.);
    }`,
  })
  let elapsed = 0,
    exposed = false,
    revealed = false,
    seen = false
  function stop() {
    screen.visible = false
    elapsed = 0
    exposed = revealed = false
  }
  stop()
  const play = (stage) => {
    if (screen.visible || stage === 13) return false
    exposed = stage >= 7 && !seen
    params.signal.value = exposed ? uniforms.departure.value : uniforms.vacant.value
    params.fade.value = 0
    screen.visible = true
    return true
  }
  function tick(dt, watch, recording, interrupted, gentle) {
    if (!screen.visible) return
    if (interrupted) {
      stop()
      return
    }
    elapsed += dt
    params.clock.value = elapsed
    params.calm.value = gentle ? 1 : 0
    const end = exposed ? 6.6 : 3.58
    params.fade.value = Math.min(1, elapsed * 3.5, Math.max(0, (end - elapsed) * 3))
    if (elapsed >= end) {
      stop()
      return 'off'
    }
    if (exposed && elapsed > 2.16 && !revealed) {
      params.signal.value = uniforms.vacant.value
      if (watch && (recording || elapsed > 4.45)) {
        params.signal.value = uniforms.return.value
        revealed = seen = true
        return 'reveal'
      }
    }
  }
  return {
    play,
    tick,
    stop,
    reset() {
      stop()
      seen = false
    },
    get active() {
      return screen.visible
    },
    get changed() {
      return revealed
    },
  }
}
