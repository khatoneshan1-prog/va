import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
export const V = (...a) => new T.Vector3(...a),
  pi = Math.PI
export const group = (parent, x = 0, y = 0, z = 0) => {
  let o = new T.Group()
  parent?.add(o)
  o.position.set(x, y, z)
  return o
}
let seed = 78
export const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647
export const wood = [0xd6ac8a, 2],
  oak = [0x93644e, 2],
  black = 0x18181a,
  iron = [0xa1a4a4, 8, 0, 0.7],
  gold = [0xb18a54, -1, 0, 0.6],
  cream = [0xfff0d7, 0],
  white = 0xe6d9c0,
  lit = [0xffd690, -1, 1.6],
  red = [0xff240d, -1, 1.8],
  cloth = [0x745d54, 5],
  glass = [0x586e7b, 5, 0.25, 0.9]
export const uniforms = {
  legacy: { value: null },
  sky: { value: null },
  grimace: { value: 0 },
  reveal: { value: 0 },
  voice: { value: 0 },
  atlas: { value: null },
  face: { value: null },
  photo: { value: null },
  time: { value: 0 },
  beam: { value: 1 },
  power: { value: 0 },
  shadow: { value: null },
  lightMatrix: { value: new T.Matrix4() },
  shade: { value: 0 },
  drive: { value: 0 },
}
export const mat = new T.ShaderMaterial({
  uniforms,
  side: T.DoubleSide,
  vertexShader: `
 attribute vec3 pigment;attribute vec3 surface;
 varying vec3 P,N,C,S;varying vec2 U;varying vec4 L;
 uniform mat4 lightMatrix;
 void main(){
 vec4 w=modelMatrix*vec4(position,1.);
 P=w.xyz;N=mat3(modelMatrix)*normal;C=pigment;S=surface;U=uv;L=lightMatrix*w;
 gl_Position=projectionMatrix*viewMatrix*w;
 }`,
  fragmentShader: `
 uniform sampler2D atlas,face,photo,shadow,legacy;
 uniform float grimace,reveal,voice;
 uniform float beam,power,shade,time,drive;
 varying vec3 P,N,C,S;varying vec2 U;varying vec4 L;
 float occ(vec2 p,float d){return step(d,texture2D(shadow,p).x);}
 void main(){
 vec3 n=normalize(N)*(gl_FrontFacing?1.:-1.);
 vec3 base=C;
 float rough=.85;
 if(S.x>-.5){
 if(S.x>10.5){
   float cell = floor(S.x-10.5);
   vec2 st = clamp(U,0.,1.);
   if(cell<.5) {
     float lips = exp(-48.*pow(abs(st.x-.5),2.));
     st.y+=lips*(1.-grimace)*.115*sin(clamp((st.y-.04)*6.,0.,3.14159)*2.);
   }
   vec2 tile = vec2(mod(cell,2.),1.-floor(cell*.5));
   base*=texture2D(legacy,(tile+.009+.982*st)*.5).rgb;
 } else if(S.x>9.5){
   vec2 uv=U;
   uv.y+=voice*.025*exp(-52.*pow(abs(uv.x-.5),2.)-80.*pow(abs(uv.y-.245),2.));
   float blink = smoothstep(.972,.999,cos(time*1.41))*exp(-300.*pow(abs(uv.y-.56),2.));
   uv.y+=blink*.061;
   base*=texture2D(face,uv).rgb;
 } else if(S.x>8.5) {
   vec3 portrait=texture2D(photo,U).rgb;
   vec2 uv=(vec2(0.,1.)+.01+.98*clamp(U,0.,1.))*.5;
   vec3 haunting=texture2D(legacy,uv).rgb;
   base*=mix(portrait,haunting,reveal*smoothstep(0.,.16,min(min(U.x,1.-U.x),min(U.y,1.-U.y))));
 }
 else{
 vec2 offset=vec2(mod(floor(S.x+.5),3.),2.-floor((S.x+.5)/3.));
 vec2 uv=(offset+.013+.974*fract(U))/3.;
 vec3 tex=texture2DGradEXT(atlas,uv,dFdx(U)*.325,dFdy(U)*.325).rgb;
 base*=tex;
 rough=tex.g;
 vec3 bump=dFdx(tex.g)*normalize(dFdx(P)+vec3(.000001))+dFdy(tex.g)*normalize(dFdy(P)+vec3(.000001));
 n=normalize(n-bump*.58);
 }}
 vec3 v=cameraPosition-P;
 float dist=length(v);v/=max(.001,dist);
 bool outside=P.z>9.15||abs(P.x)>11.5||P.y>10.9;
 float floorY=3.6*floor((P.y+.12)/3.6);
 float level=P.y-floorY;
 vec3 moon=normalize(vec3(-.43,.68,.56));
 float ao=.60+.40*smoothstep(.0,.52,abs(level))+.18*abs(n.y);
 vec3 light=vec3(.34,.405,.48)*(.91+.25*n.y)*ao;
 if(outside)light+=vec3(.33,.46,.59)*max(0.,dot(n,moon));
 float nearWindow=min(abs(8.9-abs(P.z)),abs(11.25-abs(P.x)));
 if(!outside&&P.y>=0.)light+=vec3(.13,.22,.33)*max(0.,1.-nearWindow*.35);
 vec3 bulb=vec3(abs(P.x)<3.4?0.:sign(P.x)*7.4,floorY+2.7,P.z>2.?5.5:(P.z< -3.?-6.:-.5));
 float watts=power;
 if(outside){
 bulb=vec3(sign(P.x)*2.4,2.4,9.65);
 watts=1.;
 if(P.z>18.)bulb=vec3(sign(P.x)*3.9,4.7,25.+floor((P.z-15.)/20.)*20.);
 }
 if(drive>.5&&dist<2.8){watts=.55+.47*sin(P.z*.315);bulb=cameraPosition+vec3(-1.,1.,-.6);}
 vec3 delta=bulb-P;
 light+=vec3(1.,.72,.44)*(.09+watts)*(.28+max(0.,dot(n,normalize(delta))))*3.1/(1.+dot(delta,delta)*.34);
 vec3 q=L.xyz/max(.0001,L.w)*.5+.5;
 float r=length(q.xy-.5);
 float cone=(1.-smoothstep(.15,.49,r))*(.7+.3*(1.-smoothstep(.05,.18,r)))*step(.0,L.w);
 float visibility=1.;
 if(shade>.5&&cone>.001&&q.z<1.){
 float z=q.z-.0008-.00035*(1.-abs(dot(v,n)));
 vec2 a=vec2(.0009,.0009);
 visibility=.18+.205*(occ(q.xy-a,z)+occ(q.xy+a,z)+occ(q.xy+vec2(a.x,-a.y),z)+occ(q.xy+vec2(-a.x,a.y),z));}
 float flash=beam*visibility*cone*3.35/(1.+dist*dist*.085);
 light+=vec3(1.,.93,.78)*flash*(.38+.66*abs(dot(n,v)));
 float spec=pow(max(0.,dot(reflect(-v,n),v)),14.)*flash*.09+pow(max(0.,dot(reflect(-v,n),moon)),12.)*.19;
 vec3 rgb=base*(light+vec3(S.y))+spec*(.19+S.z)*(.5+rough);
 rgb=rgb/(1.+max(vec3(0.),rgb-.70)*.71);
 float fog=1.-exp(-dist*(outside?.028:.014));
 gl_FragColor=vec4(mix(rgb,vec3(.115,.177,.22),fog),1.);
 }`.replace('texture2DGradEXT', 'textureGrad'),
})
export async function textures(progress) {
  const layers = ['atlas', 'photo', 'face', 'legacy', 'sky']
  let loader = new T.TextureLoader(),
    i = 0
  await Promise.all(
    layers.map(async (name) => {
      let tex = await loader.loadAsync('assets/' + name + (['legacy', 'sky'].includes(name) ? '.png' : '.webp'))
      tex.anisotropy = 2
      uniforms[name].value = tex
      progress(++i / layers.length)
    }),
  )
}
const cache = new Map()
function geometry(key, fn, m, repeat) {
  let [color, t = -1, g = 0, r = 0] = Array.isArray(m) ? m : [m]
  let id = key + '|' + [color, t, g, r, repeat]
  if (cache.has(id)) return cache.get(id)
  let a = fn()
  if (a.index) a = a.toNonIndexed()
  let count = a.attributes.position.count
  let c = new Uint8Array(count * 3),
    s = new Float32Array(count * 3),
    uv = a.attributes.uv
  let rgb = [color >> 16, (color >> 8) & 255, color & 255]
  for (let i = 0; i < count; i++) {
    c.set(rgb, i * 3)
    s.set([t, g, r], i * 3)
    if (repeat) {
      let n = a.attributes.normal
      let W = repeat[Math.abs(n.getX(i)) > 0.7 ? 2 : 0],
        H = repeat[Math.abs(n.getY(i)) > 0.7 ? 2 : 1]
      uv.setXY(i, uv.getX(i) * W, uv.getY(i) * H)
    }
  }
  a.setAttribute('pigment', new T.BufferAttribute(c, 3, true))
  a.setAttribute('surface', new T.BufferAttribute(s, 3))
  if (cache.size < 1600) cache.set(id, a)
  return a
}
function add(parent, x, y, z, geo) {
  let mesh = new T.Mesh(geo, mat)
  mesh.position.set(x, y, z)
  parent.add(mesh)
  return mesh
}
export function box(p, x, y, z, w, h, d, m, round = 0, tile = 0) {
  let repeat = tile ? [w / tile, h / tile, d / tile] : null
  return add(
    p,
    x,
    y,
    z,
    geometry(
      'b' + [w, h, d, round],
      () => (round ? new RoundedBoxGeometry(w, h, d, 1, round) : new T.BoxGeometry(w, h, d)),
      m,
      repeat,
    ),
  )
}
export function orb(p, x, y, z, w, h, d, m, n = 10) {
  return add(
    p,
    x,
    y,
    z,
    geometry('o' + [w, h, d, n], () => new T.SphereGeometry(1, n, Math.ceil(n * 0.7)).scale(w, h, d), m),
  )
}
export function tube(p, x, y, z, r, h, m, b = r, n = 10) {
  return add(
    p,
    x,
    y,
    z,
    geometry('t' + [r, h, b, n], () => new T.CylinderGeometry(r, b, h, n), m),
  )
}
export function rod(p, a, b, r, m, end = r, n = 7) {
  let v = V(...a),
    u = V(...b),
    o = tube(p, ...v.clone().lerp(u, 0.5).toArray(), end, u.distanceTo(v), m, r, n)
  o.quaternion.setFromUnitVectors(V(0, 1, 0), u.sub(v).normalize())
  return o
}
export function ring(p, x, y, z, r, t, m) {
  return add(
    p,
    x,
    y,
    z,
    geometry('r' + [r, t], () => new T.TorusGeometry(r, t, 6, 24), m),
  )
}
export function freeze(root, chunk = 0) {
  root.updateWorldMatrix(true, true)
  let inv = root.matrixWorld.clone().invert(),
    batches = new Map(),
    used = []
  root.traverse((o) => {
    if (o.material !== mat || o.userData.baked) return
    let M = new T.Matrix4().multiplyMatrices(inv, o.matrixWorld),
      pos = V().setFromMatrixPosition(M)
    let key = chunk
      ? [Math.floor(pos.x / chunk), Math.floor((pos.y + 0.15) / 3.6), Math.floor(pos.z / chunk)].join()
      : 'all'
    if (!batches.has(key)) batches.set(key, [])
    batches.get(key).push(o.geometry.clone().applyMatrix4(M))
    used.push(o)
  })
  used.forEach((o) => o.removeFromParent())
  if (chunk) root.clear()
  for (let batch of batches.values()) {
    let mesh = add(root, 0, 0, 0, mergeGeometries(batch))
    mesh.geometry.computeBoundingSphere()
    mesh.userData.baked = true
  }
  return root
}
export function clearGeometryCache() {
  cache.clear()
}

// Cross sections describe the jaw, cheeks, brow and forehead in metres.
export function armanFace(parent, witness = false) {
  const profile = [
    [0, 0.019, 0.082, 0.022],
    [0.044, 0.049, 0.066, 0.049],
    [0.12, 0.071, 0.04, 0.074],
    [0.23, 0.081, 0.017, 0.101],
    [0.31, 0.087, 0.009, 0.106],
    [0.39, 0.092, 0.002, 0.111],
    [0.49, 0.098, 0, 0.115],
    [0.55, 0.098, 0, 0.11],
    [0.61, 0.098, 0, 0.112],
    [0.677, 0.099, 0, 0.12],
    [0.78, 0.099, 0, 0.118],
    [0.89, 0.093, 0, 0.111],
    [1, 0.082, 0, 0.092],
  ]
  let pos = [],
    uv = [],
    indices = [],
    n = 48
  for (let [j, [v, r, z, d]] of profile.entries()) {
    for (let i = 0; i <= n; i++) {
      let a = (i / n - 0.5) * pi,
        u = Math.sin(a)
      let nose = (witness ? 0.021 : 0.032) * Math.exp(-u * u * 61 - Math.pow((v - (witness ? 0.53 : 0.393)) / 0.144, 2))
      let cheeks = 0.013 * Math.exp(-Math.pow((Math.abs(u) - 0.56) * 4, 2) - Math.pow((v - 0.48) * 6, 2))
      pos.push(u * r, -0.083 + v * 0.266, z + d * Math.cos(a) + nose + cheeks)
      uv.push(0.5 + (u * 0.396 * r) / 0.098, v)
      if (j && i) {
        let k = j * (n + 1) + i
        indices.push(k - n - 2, k - n - 1, k, k - n - 2, k, k - 1)
      }
    }
  }
  let g = new T.BufferGeometry()
  g.setIndex(indices)
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  g.computeVertexNormals()
  add(
    parent,
    0,
    0,
    0,
    geometry(witness ? 'witness' : 'arman', () => g, witness ? [0xfcefee, 11, 0.2] : [0xfff9f6, 10]),
  )
}

// Elliptic sections with a consistent seam along the spine.
export function tailor(parent, sections, material, folds = 0, fray = 0) {
  const count = 32
  const p = [], uv = [], indices = []
  sections.forEach(([height, radius, depth, offset = 0], j) => {
    for (let i = 0; i <= count; i++) {
      const u = i / count, a = (u - 0.5) * 2 * pi
      const drape = 1 + folds * (Math.cos(a * 11 + height) + Math.sin(a * 6 - height))
      const hem = j === 0 ? fray * (Math.cos(7*a) - Math.sin(12*a)) : 0
      p.push(Math.sin(a)*radius*drape, height + hem, offset + depth*Math.cos(a)*drape)
      uv.push(u,(height-sections[0][0])/(sections[sections.length-1][0]-sections[0][0]))
      if (j && i) {
        const k = j * (count + 1) + i
        indices.push(k-count-2, k-count-1, k, k-count-2, k, k-1)
      }
    }
  })
  const g = new T.BufferGeometry()
  g.setIndex(indices)
  g.setAttribute('position', new T.Float32BufferAttribute(p,3))
  g.setAttribute('uv', new T.Float32BufferAttribute(uv,2))
  g.computeVertexNormals()
  return add(parent,0,0,0,geometry('tailor' + [sections,folds,fray],()=>g,material))
}
