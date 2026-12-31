import { CircleGeometry, Mesh, PerspectiveCamera, ShaderMaterial, WebGLRenderTarget } from 'three'

// Both bathroom mirrors hang parallel to the back wall. Looking through
// their physical bounds from the reflected eye gives an asymmetric frustum.
// Its near plane is the silvering, so nothing behind the wall can leak in.
// The only pixels we shade are the surface of the mirror, at any look angle.
const radius = 0.476
const halfHeight = radius * 1.27
export function mirrorView(camera, centre, eye) {
  const d = eye.z - centre.z
  if (d <= 0.005) return false
  camera.position.set(eye.x, eye.y, centre.z - d)
  camera.rotation.set(0, Math.PI, 0)
  camera.near = d
  camera.far = 39
  const x = eye.x - centre.x
  const y = centre.y - eye.y
  camera.projectionMatrix.makePerspective(
    x - radius,
    x + radius,
    y + halfHeight,
    y - halfHeight,
    d,
    camera.far,
  )
  camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
  camera.updateMatrixWorld()
  return true
}

export function lookingGlass(x, y, z) {
  const camera = new PerspectiveCamera()
  const target = new WebGLRenderTarget(240, 304)
  const glass = new Mesh(
    new CircleGeometry(radius, 56),
    new ShaderMaterial({
      uniforms: { image: { value: target.texture } },
      vertexShader: `
        varying vec2 pane;
        void main(){
          pane=vec2(1.-uv.x,uv.y);
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,
      fragmentShader: `
        varying vec2 pane;
        uniform sampler2D image;
        float speck(vec2 cell){
          vec3 a=fract(vec3(cell.xyx)*vec3(.1031,.1030,.0973));
          a+=dot(a,a.yzx+33.33);
          return fract((a.x+a.y)*a.z);
        }
        void main(){
          vec3 reflected=texture2D(image,pane).rgb;
          vec2 uv=pane*2.-1.;
          float edge=smoothstep(.76,1.,dot(uv,uv));
          float fleck=speck(floor(pane*vec2(343.,431.)));
          float stain=edge*smoothstep(.35,1.,fleck+.18*sin(76.*uv.x));
          vec3 silver=reflected*vec3(.91,.982,.973)+vec3(.039,.052,.054);
          gl_FragColor=vec4(mix(silver,vec3(.142,.116,.079),.68*stain),1.);
        }`,
    }),
  )
  glass.position.set(x, y, z)
  glass.scale.y = 1.27
  glass.visible = false
  glass.camera = camera
  glass.target = target
  return glass
}

export function drawReflection(world, glass, renderer, cull, tier) {
  if (!mirrorView(glass.camera, glass.position, world.camera.position)) return
  const width = [240, 352, 480, 640][tier]
  glass.target.setSize(width, Math.round(width * 1.27))
  const body = world.self.root
  const echo = world.echo.root
  const before = body.visible
  const wasEcho = echo.visible
  const output = renderer.getRenderTarget()
  try {
    body.visible = true
    echo.visible = world.inGlass === true
    cull(glass.camera, glass.position)
    renderer.setRenderTarget(glass.target)
    renderer.render(world.scene, glass.camera)
  } finally {
    renderer.setRenderTarget(output)
    body.visible = before
    echo.visible = wasEcho
  }
  glass.visible = true
}
