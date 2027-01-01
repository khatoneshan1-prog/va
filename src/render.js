import { drawReflection } from './mirror.js'
import { reflection } from './direction.js'
import { shut, visibility } from './visibility.js'
import { equipment } from './broadcast.js'
import { playMeter } from './performance.js'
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
    depth = new T.MeshDepthMaterial({ side: T.DoubleSide, colorWrite: false })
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
  world.self = actor(scene, false, true)
  world.self.root.visible = false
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
  // Shade the sky only in pixels left uncovered by opaque geometry.
  sky.renderOrder = 10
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
  const cull = visibility(world)
  let filtering = 0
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
  world.meter = playMeter()
  const intervals = new Float32Array(120)
  let cursor = 0,
    filled = 0
  world.resetTiming = () => {
    world.meter.interrupt()
    prev = frames = cursor = filled = 0
    stamp = performance.now()
    $('stats').textContent = ''
  }
  const mirrorFrustum = new T.Frustum(),
    projection = new T.Matrix4()
  const previousEye = new T.Vector3(0, 99, 0),
    previousTurn = new T.Quaternion()
  let shadowStamp = -10,
    lastSize = 0
  // The cheap opaque structure can reject hidden fragments before the
  // detailed room batches run their lighting and material shaders.
  for (const m of world.shell.children) m.renderOrder = -2
  for (const door of world.layout.doors) {
    door.leaf.parent.traverse((m) => {
      if (m.isMesh) m.renderOrder = -1
    })
  }
  const entry = world.layout.doors.find((d) => d.id === 'entry')
  const staticMeshes = [...world.shell.children, ...world.geo.children]
  for (const m of staticMeshes) {
    m.updateMatrix()
    m.matrixAutoUpdate = false
  }
  const carParts = vehicle.root.children

  world.draw = (t, dt, lamp, record, power, drive, capture) => {
    const now = performance.now(),
      delay = prev ? (now - prev) / 1000 : 0
    prev = now
    if (prefs.stats && world.monitorPlay) world.meter.frame(now, delay)
    const scale = budget(delay, prefs)
    const width = Math.round(window.visualViewport?.width || innerWidth),
      height = Math.round(window.visualViewport?.height || innerHeight)
    if (!width || !height) return
    let aspect = width / height
    const [W, Y] = resolution(width, height, devicePixelRatio, prefs, scale, limit)
    const requested = Math.min(renderer.capabilities.getMaxAnisotropy() || 1, 1 << prefs.quality)
    if (filtering !== requested) {
      filtering = requested
      for (const { value } of [u.atlas, u.relief]) {
        value.anisotropy = requested
        value.needsUpdate = true
      }
    }
    // Step down the depth buffer only after sustained missed frames.
    // Keep the user's maximum for fixed rendering and stable frame rates.
    const shadowTier = Math.max(1, prefs.quality - (scale < 0.8 ? 1 : 0) - (scale < 0.67 ? 1 : 0))
    const shadow = Math.min(limit, prefs.quality ? 2 ** (9 + shadowTier) : 256)
    if (rt.width !== shadow) {
      rt.setSize(shadow, shadow)
      u.texel.value = 1 / shadow
    }
    if ($('stats').hidden === prefs.stats) $('stats').hidden = !prefs.stats
    if (prefs.stats && delay > 0) {
      intervals[cursor] = delay * 1000
      cursor = (cursor + 1) % intervals.length
      filled = Math.min(filled + 1, intervals.length)
    }
    frames++
    if (now - stamp > 1000) {
      if (prefs.stats && filled) {
        const p95 = intervals.slice(0, filled).sort()[Math.ceil(0.95 * filled) - 1]
        $('stats').textContent =
          W +
          ' × ' +
          Y +
          '   ' +
          ((frames * 1000) / (now - stamp)).toFixed(1) +
          ' FPS   P95 ' +
          p95.toFixed(1) +
          ' ms'
      }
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
    world.shell.visible = eye.z < 64
    const carVisible =
      drive || outdoors || (!shut(entry) && Math.abs(eye.x) < 3.8 && eye.y > 0 && eye.y < 2.8)
    for (const part of carParts) part.visible = carVisible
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
    u.roomAO.value.userData.refresh(t)
    u.ambient.value = drive ? 1 : (world.rules?.dark ?? 1) * (world.blackout ? 0.52 : 1)
    u.power.value = power
    u.beam.value = lamp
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
    let glass
    for (const m of world.mirrors) m.visible = false
    if (!drive && world.player && eye.z > -2.712 && eye.z < 2.16 && eye.x < -3.43) {
      camera.updateMatrixWorld()
      mirrorFrustum.setFromProjectionMatrix(
        projection.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse),
      )
      glass = world.mirrors.find(
        (m) =>
          Math.abs(m.position.y - eye.y) < 2.06 &&
          m.position.distanceToSquared(eye) < 29.16 &&
          mirrorFrustum.intersectsObject(m),
      )
      if (glass) reflection(world, t, dt)
    }
    const refresh =
      lastSize !== shadow ||
      eye.distanceToSquared(previousEye) > 0.000025 ||
      previousTurn.angleTo(camera.quaternion) > 0.002 ||
      t - shadowStamp > (world.threat || world.striking ? 0.015 : 0.065) ||
      t < shadowStamp
    renderer.info.autoReset = false
    renderer.info.reset()
    if (u.shade.value && refresh) {
      previousEye.copy(eye)
      previousTurn.copy(camera.quaternion)
      shadowStamp = t
      lastSize = shadow
      sky.visible = rain.visible = false
      motes.visible = false
      world.projectionShaft.visible = false
      scene.overrideMaterial = depth
      renderer.setRenderTarget(rt)
      cull(beam)
      renderer.render(scene, beam)
      renderer.setRenderTarget(null)
      scene.overrideMaterial = null
      world.projectionShaft.visible = true
      sky.visible = outdoors || (eye.z > 2 && Math.abs(eye.x) < 3.47)
      rain.visible = outdoors && !drive && prefs.quality > 0
      motes.visible = !drive
    }
    world.profile.depthCalls = renderer.info.render.calls
    renderer.info.reset()
    if (glass) {
      drawReflection(world, glass, renderer, cull, prefs.quality)
      world.profile.mirrorCalls = renderer.info.render.calls
      world.profile.mirrorTriangles = renderer.info.render.triangles
    }
    cull(camera)
    renderer.render(scene, camera)
    world.profile.calls = renderer.info.render.calls
    world.profile.triangles = renderer.info.render.triangles
    capture?.()
    u.kitLight.value = 1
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
    world.profile.totalCalls = world.profile.depthCalls + renderer.info.render.calls
    world.profile.textures = renderer.info.memory.textures
    u.kitLight.value = 0
  }
  progress(0.93)
  await pause()
  // Compile the shared surface programs under the loading screen. The
  // browser can schedule parallel shader compilation when available.
  await renderer.compileAsync(scene, camera)
  return world
}
