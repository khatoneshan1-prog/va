import * as T from 'three'
import { uniforms as u, textures, rand, clearGeometryCache } from './mesh.js'
import { villa } from './world.js'
import { car, actor } from './actors.js'
import { $, prefs } from './ui.js'

export async function renderWorld(progress) {
  let renderer = new T.WebGLRenderer({
    canvas: $('view'),
    antialias: false,
    powerPreference: 'high-performance',
    alpha: false,
  })
  let scene = new T.Scene(),
    camera = new T.PerspectiveCamera(67, 1, 0.04, 92)
  scene.background = new T.Color(0x243945)
  let beam = new T.PerspectiveCamera(66, 1, 0.13, 16),
    depth = new T.MeshDepthMaterial({ side: T.DoubleSide })
  let rt = new T.WebGLRenderTarget(512, 512, {
    depthTexture: new T.DepthTexture(512, 512, T.UnsignedShortType),
  })
  u.shadow.value = rt.depthTexture
  await textures((n) => progress(0.1 + n * 0.34))
  let pause = () => new Promise(requestAnimationFrame)
  await pause()
  const sky = new T.Mesh(new T.SphereGeometry(80,48,20),new T.MeshBasicMaterial({
    map:u.sky.value, side:T.BackSide, depthWrite:false, color:0xb8c9dc
  }))
  sky.geometry.scale(-1,1,1)
  sky.material.side = T.FrontSide
  sky.rotation.y = 0.47
  sky.material.map.colorSpace=T.SRGBColorSpace
  sky.renderOrder=-2
  scene.add(sky)
  let world = villa(scene)
  progress(0.63)
  await pause()
  let vehicle = car(scene),
    foe = actor(scene, true),
    friend = actor(scene)
  Object.assign(world, { scene, camera, vehicle, foe, friend })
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
    scale = 1,
    samples = 0,
    total = 0
  world.draw = (t, dt, lamp, record, power, drive) => {
    if (dt > 0 && ++samples > 45) {
      if (total > 1.92) scale = Math.max(0.65, scale - 0.08)
      else if (total < 1.17) scale = Math.min(1, scale + 0.04)
      samples = 0
      total = 0
    }
    total += Math.min(0.1, dt)
    let aspect = innerWidth / innerHeight
    let eye = camera.position
    sky.position.copy(eye)
    sky.visible = eye.z>8 || Math.abs(eye.x)>11
    u.reveal.value += ((record && !drive && eye.z < -2 ? .98 : 0) - u.reveal.value)*Math.min(1,dt*4.8)
    u.grimace.value = 0.78+0.22*Math.sin(t*5.45)
    u.voice.value = (drive || !$('sub').hidden) ? Math.max(0,Math.sin(t*15)*Math.cos(t*7.7)) : 0
    let street = eye.z > 22,
      indoor = eye.z < 8.5 && Math.abs(eye.x) < 11.35
    for (let m of chunks) {
      let bounds = m.geometry.boundingBox
      let tooHigh = indoor && bounds.min.y > eye.y + 5.25
      let tooLow = bounds.max.y < Math.min(-0.2, eye.y - 5.3)
      let farStreet = bounds.min.z > 28 && (!street || bounds.min.z > eye.z + 63)
      let farVilla = eye.z > 41 && bounds.max.z < 8.5
      m.visible = !(tooHigh || tooLow || farStreet || farVilla)
    }
    let ratio =
      Math.min(devicePixelRatio, [768, 1152, 1584][prefs.quality] / Math.max(innerWidth, innerHeight)) *
      scale
    let W = Math.floor(innerWidth * ratio),
      Y = Math.floor(innerHeight * ratio)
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
    u.power.value = power
    u.beam.value = lamp
    world.lights.visible = power > 0.4
    beam.position.copy(camera.position)
    beam.quaternion.copy(camera.quaternion)
    beam.updateMatrixWorld()
    u.lightMatrix.value.multiplyMatrices(beam.projectionMatrix, beam.matrixWorldInverse)
    u.shade.value = lamp && prefs.quality > 0 ? 1 : 0
    if (u.shade.value) {
      motes.visible = false
      scene.overrideMaterial = depth
      renderer.setRenderTarget(rt)
      renderer.render(scene, beam)
      renderer.setRenderTarget(null)
      scene.overrideMaterial = null
      motes.visible = !drive
    }
    renderer.render(scene, camera)
  }
  progress(0.93)
  await pause()
  return world
}
