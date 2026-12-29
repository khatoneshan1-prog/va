import { equipment } from './broadcast.js'
import { resolution, frameBudget } from './quality.js'
import { bakeOcclusion } from './occlusion.js'
import * as T from 'three'
import { uniforms as u, textures, rand, clearGeometryCache } from './mesh.js'
import { villa } from './world.js'
import { car } from './vehicle.js'
import { actor } from './actors.js'
import { $, prefs } from './ui.js'

export async function renderWorld(progress) {
  let renderer = new T.WebGLRenderer({
    canvas: $('view'),
    antialias: true,
    powerPreference: 'high-performance',
    alpha: false,
  })
  let scene = new T.Scene(),
    camera = new T.PerspectiveCamera(67, 1, 0.04, 92)
  scene.background = new T.Color(0x243945)
  let beam = new T.PerspectiveCamera(66, 1, 0.13, 16),
    depth = new T.MeshDepthMaterial({ side: T.DoubleSide })
  const gl = renderer.getContext(),
    limit = Math.min(
      renderer.capabilities.maxTextureSize,
      gl.getParameter(gl.MAX_RENDERBUFFER_SIZE),
    )
  const msaa = gl.getContextAttributes()?.antialias
  let rt = new T.WebGLRenderTarget(512, 512, {
    depthTexture: new T.DepthTexture(512, 512, T.UnsignedIntType),
  })
  u.shadow.value = rt.depthTexture
  await textures((n) => progress(0.1 + n * 0.34))
  let pause = () => new Promise(requestAnimationFrame)
  await pause()
  let world = villa(scene)
  world.kit = equipment()
  u.roomAO.value = bakeOcclusion(world.layout)
  progress(0.63)
  await pause()
  let vehicle = car(scene),
    foe = actor(scene, true),
    friend = actor(scene),
    echo = actor(scene, true)
  echo.root.visible = false
  Object.assign(world, { scene, camera, vehicle, foe, friend, echo })
  let sky = new T.Mesh(
    new T.SphereGeometry(76, 38, 19),
    new T.ShaderMaterial({
      uniforms: { cloud: u.sky, lightning: u.lightning },
      side: T.BackSide,
      depthWrite: false,
      vertexShader:
        'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:
        'uniform sampler2D cloud; uniform float lightning; varying vec2 v;void main(){gl_FragColor=vec4(texture2D(cloud,v).rgb*(.84+lightning),1.);}',
    }),
  )
  sky.rotation.y = Math.PI / 2 + 0.52
  sky.renderOrder = -2
  scene.add(sky)
  let rainGeo = new T.BufferGeometry(),
    lines = []
  for (let i = 0; i < 1150; i++) {
    let x = rand() * 32 - 16,
      y = rand() * 13,
      z = rand() * 17 + 9.4
    lines.push(x, y, z, x + 0.04, y - 0.3, z + 0.012)
  }
  rainGeo.setAttribute('position', new T.Float32BufferAttribute(lines, 3))
  let rain = new T.LineSegments(
    rainGeo,
    new T.LineBasicMaterial({
      transparent: true,
      opacity: 0.175,
      color: 0xaaccef,
      depthWrite: false,
    }),
  )
  scene.add(rain)

  clearGeometryCache()
  // The exterior and interior share a scene. Skip enclosed floors and distant street blocks.
  let chunks = world.geo.children.filter((o) => o.isMesh)
  for (let m of chunks) m.geometry.computeBoundingBox()
  let points = new T.BufferGeometry(),
    dust = new Float32Array(1260)
  for (let i = 0; i < dust.length; i++) dust[i] = rand() * 12 - 6
  points.setAttribute('position', new T.BufferAttribute(dust, 3))
  let motes = new T.Points(
    points,
    new T.PointsMaterial({
      size: 0.019,
      color: 0xdfd5c4,
      opacity: 0.39,
      transparent: true,
      depthWrite: false,
    }),
  )
  scene.add(motes)
  let w = 0,
    h = 0,
    frames = 0,
    stamp = performance.now(),
    prev = 0
  const budget = frameBudget()
  world.draw = (t, dt, lamp, record, power, drive) => {
    const now = performance.now(),
      delay = prev ? (now - prev) / 1000 : 0
    prev = now
    const scale = budget(delay, prefs)
    const width = Math.round(window.visualViewport?.width || innerWidth),
      height = Math.round(window.visualViewport?.height || innerHeight)
    if (!width || !height) return
    let aspect = width / height
    const shadow = Math.min(limit, [256, 1024, 2048, 4096][prefs.quality])
    if (rt.width !== shadow) {
      rt.setSize(shadow, shadow)
      u.texel.value = 1 / shadow
    }
    $('stats').hidden = !prefs.stats
    frames++
    if (now - stamp > 1000) {
      if (prefs.stats)
        $('stats').textContent =
          w + ' × ' + h + '   ' + Math.round((frames * 1000) / (now - stamp)) + ' FPS'
      frames = 0
      stamp = now
    }
    let eye = camera.position
    u.vehicle.value.copy(vehicle.root.position)
    u.heading.value = Math.cos(vehicle.root.rotation.y)
    u.attic.value = world.litWindow.visible && drive ? 1 : 0
    if (prefs.gentle) u.lightning.value = 0
    let outdoors = eye.z > 8.3
    sky.position.copy(eye)
    sky.visible = outdoors || (eye.z > 2 && Math.abs(eye.x) < 3.47)
    rain.visible = outdoors && !drive && prefs.quality > 0
    rain.position.y = -((t * 8) % 5)
    let street = eye.z > 8.3 || (eye.z > 2 && Math.abs(eye.x) < 3.47),
      indoor = eye.z < 8.5 && Math.abs(eye.x) < 11.35
    world.shell.visible = eye.z < 64
    for (let m of chunks) {
      let bounds = m.geometry.boundingBox
      let tooHigh = indoor && bounds.min.y > eye.y + 5.25
      let tooLow = bounds.max.y < (indoor ? eye.y - 5.3 : Math.min(-0.2, eye.y - 5.3))
      let behindFacade = indoor && bounds.min.z > 11.94 && Math.abs(eye.x) > 3.4
      let belowStreet = outdoors && bounds.max.y < -0.23
      let farStreet = bounds.min.z > 28 && (!street || bounds.min.z > eye.z + 63)
      let farVilla = eye.z > 41 && bounds.max.z < 8.5
      m.visible = !(tooHigh || tooLow || farStreet || farVilla || belowStreet || behindFacade)
    }
    for (let root of [friend.root, foe.root, echo.root]) {
      if (!root.visible && root !== echo.root) continue
      // Only show a character in its room or along a visible passage.
      let q = root.position
      for (let piece of root.children) piece.visible = drive || Math.abs(q.y + 1.5 - eye.y) < 4.5
    }
    for (let [actor, uniform] of [
      [friend, u.contactA],
      [foe, u.contactB],
    ]) {
      if (actor.root.visible) uniform.value.copy(actor.root.position)
      else uniform.value.y = -50
    }
    const [W, Y] = resolution(width, height, devicePixelRatio, prefs, scale, limit)
    world.profile = { width: W, height: Y, scale, shadow: prefs.quality ? shadow : 0, msaa, delay }
    if (w !== W || h !== Y) {
      w = W
      h = Y
      renderer.setSize(w, h, false)
    }
    camera.aspect = aspect
    camera.fov = drive ? 72 : record ? 54 : 69
    camera.updateProjectionMatrix()
    motes.visible = !drive
    motes.position.copy(camera.position)
    motes.rotation.y = t * 0.032
    motes.position.y += Math.sin(t * 0.51) * 0.37
    u.drive.value = drive ? 1 : 0
    u.time.value = t
    u.ambient.value = drive ? 1 : (world.rules?.dark ?? 1) * (world.blackout ? 0.52 : 1)
    u.power.value = power
    u.beam.value = lamp
    world.lights.visible = power > 0.4
    beam.position.copy(camera.position)
    beam.quaternion.copy(camera.quaternion)
    // Off-axis handheld light. A light fixed at the pupil occludes its own
    // shadows. Keep the emitter within the player's wall clearance and
    // converge the beam on the reticle at about four metres.
    if (!drive) {
      beam.translateX(0.178)
      beam.translateY(-0.139)
      beam.rotateY(0.044)
      beam.rotateX(0.035)
    }
    beam.updateMatrixWorld()
    u.emitter.value.copy(beam.position)
    u.mist.value = prefs.quality >= 2 && !drive ? 1 : 0
    u.lightMatrix.value.multiplyMatrices(beam.projectionMatrix, beam.matrixWorldInverse)
    u.eyeInBeam.value.set(eye.x, eye.y, eye.z, 1).applyMatrix4(u.lightMatrix.value)
    motes.material.opacity = 0.085 + 0.21 * lamp + 0.074 * power
    u.shade.value = lamp > 0.12 && prefs.quality > 0 ? 1 : 0
    for (let mirror of world.mirrors)
      mirror.visible =
        mirror.position.distanceTo(eye) < 5.4 && Math.abs(mirror.position.y - eye.y) < 2.06
    if (u.shade.value) {
      sky.visible = rain.visible = false
      for (let mirror of world.mirrors) mirror.visible = false
      motes.visible = false
      world.projectionShaft.visible = false
      scene.overrideMaterial = depth
      renderer.setRenderTarget(rt)
      renderer.render(scene, beam)
      renderer.setRenderTarget(null)
      scene.overrideMaterial = null
      world.projectionShaft.visible = true
      sky.visible = outdoors || (eye.z > 2 && Math.abs(eye.x) < 3.47)
      rain.visible = outdoors && !drive && prefs.quality > 0
      for (let mirror of world.mirrors)
        mirror.visible =
          mirror.position.distanceTo(eye) < 5.4 && Math.abs(mirror.position.y - eye.y) < 2.06
      motes.visible = !drive
    }
    renderer.render(scene, camera)
    world.profile.calls = renderer.info.render.calls
    world.profile.triangles = renderer.info.render.triangles
    world.kit.draw(
      renderer,
      aspect,
      t,
      dt,
      world.holding,
      world.speed || 0,
      world.stage ?? 0,
      world.threat,
    )
  }
  progress(0.93)
  await pause()
  return world
}
