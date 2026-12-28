import * as T from 'three'
import { group, box, rod, V, iron, uniforms } from './mesh.js'

const grain = `
float hash(vec2 p){
 vec3 q=fract(vec3(p.xyx)*.1031);
 q+=dot(q,q.yzx+33.33);
 return fract((q.x+q.y)*q.z);
}
`
const vertexShader = `
varying vec2 film;
void main(){
 film=uv;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}
`

// A shallow, skewed frustum between the real lamp and the four screen corners.
// Sample the density on depth-tested slices. A wall or door in front of the
// beam occludes it, and walking into it only leaves the slices ahead visible.
function lightVolume(screen, lens, params) {
  const g = new T.BufferGeometry()
  const pts = [],
    coords = [],
    index = []
  const source = lens.clone().sub(screen.position)
  for (let k = 0; k < 14; k++) {
    const t = (k + 0.5) / 14
    const center = source.clone().multiplyScalar(1 - t)
    const start = pts.length / 3
    for (const [u, v] of [
      [0, 0],
      [1, 0],
      [1, 1],
      [0, 1],
    ]) {
      pts.push(
        center.x + (u - 0.5) * (0.143 + 1.91 * t),
        center.y + (v - 0.5) * (0.143 + 1.608 * t),
        center.z + 0.023,
      )
      coords.push(u, v, t)
    }
    index.push(start, start + 1, start + 2, start, start + 2, start + 3)
  }
  g.setAttribute('position', new T.Float32BufferAttribute(pts, 3))
  g.setAttribute('beamCoord', new T.Float32BufferAttribute(coords, 3))
  g.setIndex(index)
  const volume = new T.Mesh(
    g,
    new T.ShaderMaterial({
      uniforms: params,
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
      forceSinglePass: true,
      blending: T.AdditiveBlending,
      vertexShader: `
    attribute vec3 beamCoord;
    varying vec3 ray;
    void main(){
      ray=beamCoord;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,
      fragmentShader: `
    varying vec3 ray;
    uniform float pulse,clock;
    uniform sampler2D emptyFrame;
    ${grain}
    void main(){
      float edge=1.-smoothstep(.32,.52,max(abs(ray.x-.5),abs(ray.y-.5)));
      float scattering=.29+texture2D(emptyFrame,ray.xy,2.).r;
      float speck=hash(floor(ray.xy*213.+vec2(ray.z*70.+clock*1.34,clock*2.54)));
      float strength=(.076+step(.9988,speck)*.28)*edge/(.45+ray.z*1.95);
      gl_FragColor=vec4(vec3(1.,.83,.56)*scattering*pulse,strength);
    }`,
    }),
  )
  screen.add(volume)
  return volume
}

export function projector(world) {
  const { scene, geo } = world
  const screen = group(scene, 2.42, -1.92, 5.372)
  box(geo, 2.42, -1.92, 5.352, 2.16, 1.84, 0.044, [0x968b74, 0])
  for (const y of [-2.854, -0.986]) rod(geo, [1.29, y, 5.373], [3.55, y, 5.373], 0.036, iron)
  for (const x of [1.42, 3.42]) rod(geo, [x, -0.985, 5.376], [x, -0.18, 5.376], 0.008, iron)
  const lamp = world.lens
  const params = {
    emptyFrame: uniforms.chair,
    afterFrame: uniforms.occupied,
    pulse: { value: 1 },
    clock: { value: 0 },
    seen: { value: 0 },
    gentle: { value: 0 },
    shadow: { value: new T.Vector2(-10, -10) },
  }
  const film = new T.Mesh(
    new T.PlaneGeometry(2.04, 1.734),
    new T.ShaderMaterial({
      vertexShader,
      uniforms: params,
      fragmentShader: `
    uniform sampler2D emptyFrame,afterFrame;
    uniform float pulse,clock,seen,gentle;
    uniform vec2 shadow;
    varying vec2 film;
    ${grain}
    void main(){
      float frame=floor(clock*16.);
      float flutter=hash(vec2(frame,.5))-.5;
      vec2 uv=film+vec2(flutter*.0035,.005*sin(frame*3.3))*(1.-gentle);
      float vignette=1.-smoothstep(.23,.7,length(uv-.5))*.86;
      float edge=1.-smoothstep(.475,.504,max(abs(uv.x-.5),abs(uv.y-.5)));
      vec3 rgb=mix(texture2D(emptyFrame,uv).rgb,texture2D(afterFrame,uv).rgb,seen);
      float y=dot(rgb,vec3(.29,.59,.12));
      float dust=hash(floor(uv*vec2(407.,362.))+frame*1.73);
      float scratch=1.-smoothstep(.0003,.002,abs(uv.x-.19-flutter*.009-.005*uv.y));
      float silver=clamp(.04+y*2.32+.103*(dust-.5)+.067*scratch,0.,1.);
      float head=length((uv-shadow)*vec2(1.,.82));
      float body=length((uv-shadow+vec2(0.,.57))*vec2(.57,.22));
      float silhouette=smoothstep(.101,.17,min(head,body));
      vec3 color=vec3(1.,.896,.727)*pulse*silver*vignette*edge;
      gl_FragColor=vec4(vec3(.045,.037,.03)+color*mix(.19,1.,silhouette),1.);
    }`,
    }),
  )
  film.position.z = 0.009
  screen.add(film)
  const shaft = lightVolume(screen, lamp, params)
  const bulb = group(screen)
  bulb.position.copy(lamp).sub(screen.position)
  const orb = new T.Mesh(
    new T.SphereGeometry(0.082, 16, 10),
    new T.MeshBasicMaterial({ color: 0xffe8b9 }),
  )
  bulb.add(orb)
  world.print = screen
  world.projectionShaft = shaft
  screen.visible = false
  let watched = 0,
    turned = false,
    changed = false
  function reset() {
    watched = 0
    turned = changed = false
    params.seen.value = 0
    world.chair.rotation.y = -1.05
    screen.visible = false
  }
  function update(dt, t, player, stage, gentle, busy, record) {
    screen.visible = stage === 11
    if (!screen.visible) return false
    params.gentle.value = Number(!!gentle)
    params.clock.value = t
    params.pulse.value = gentle
      ? 1.11
      : 1.09 + 0.03 * Math.sin(t * 17.3) + 0.039 * Math.sin(t * 27.11)
    const direction = V(Math.sin(player.yaw), 0, -Math.cos(player.yaw))
    const view = screen.position.clone().sub(player)
    view.y = 0
    const alignment = direction.dot(view.normalize())
    const inside = player.y < -3.4 && player.z > 5.42 && player.z < 8.87 && Math.abs(player.x) < 5
    const u = (player.z - lamp.z) / (screen.position.z - lamp.z)
    params.shadow.value.set(-10, -10)
    if (inside && u > 0.12 && u < 1) {
      const x = lamp.x + (screen.position.x - lamp.x) * u
      const y = lamp.y + (screen.position.y - lamp.y) * u
      params.shadow.value.set(
        0.5 + (player.x - x) / (2.04 * u),
        0.5 + (world.camera.position.y - y) / (1.73 * u),
      )
    }
    if (
      !inside ||
      busy ||
      changed ||
      !world.layout.see(player, { ...screen.position, y: player.y })
    )
      return false
    if (alignment > 0.91 && Math.abs(player.pitch) < 0.59) watched += dt
    if (watched > 0.52 && alignment < -0.33) turned = true
    // Once the audience looks away, the chair turns toward the exit. The
    // frame can also be found by studying the screen through the viewfinder.
    if (turned || (record && watched > 1.32)) {
      changed = true
      params.seen.value = 1
      return true
    }
    return false
  }
  function swivel(dt, player) {
    if (!changed) return
    const chair = world.chair
    const dx = player.x - chair.position.x,
      dz = player.z - chair.position.z
    const dot = dz * Math.cos(player.yaw) - dx * Math.sin(player.yaw)
    if (dot < -0.23 * Math.hypot(dx, dz))
      chair.rotation.y = Math.max(-2.315, chair.rotation.y - dt * 4.7)
  }
  world.projector = {
    reset,
    update,
    swivel,
    get changed() {
      return changed
    },
  }
}
