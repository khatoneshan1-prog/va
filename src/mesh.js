import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js'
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
  burst: { value: 0 },
  latent: { value: 0 },
  rooms: { value: new Float32Array(36).fill(1) },
  ambient: { value: 1 },
  texel: { value: 1 / 512 },
  witness: { value: null },
  fabric: { value: null },
  props: { value: null },
  sky: { value: null },
  nerve: { value: 0 },
  jaw: { value: 0 },
  alarm: { value: 0 },
  blink: { value: 0 },
  lightning: { value: 0 },
  relief: { value: null },
  roomAO: { value: null },
  heading: { value: 1 },
  atlas: { value: null },
  kitLight: { value: 0 },
  sina: { value: null },
  face: { value: null },
  photo: { value: null },
  press: { value: null },
  proof: { value: null },
  chair: { value: null },
  occupied: { value: null },
  departure: { value: null },
  vacant: { value: null },
  return: { value: null },
  vehicle: { value: V() },
  contactA: { value: V(0, -50, 0) },
  contactB: { value: V(0, -50, 0) },
  time: { value: 0 },
  beam: { value: 1 },
  mist: { value: 0 },
  attic: { value: 0 },
  emitter: { value: V() },
  eyeInBeam: { value: new T.Vector4() },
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
 #include <skinning_pars_vertex>
 attribute vec3 pigment;attribute vec3 surface;
 varying vec3 P,N,C,S;varying vec2 U;varying vec4 L;
 uniform mat4 lightMatrix;
 uniform float nerve,jaw,alarm,blink;
 void main(){
 vec3 local=position;
 if(surface.x< -1.5||(surface.x>9.5&&surface.x<11.5)){
   float center=uv.x-.5;
   if(surface.x>9.5&&surface.x<10.5){
    float brow=exp(-pow(abs(uv.y-.688)*18.,2.))*exp(-pow(abs(abs(center)-.155)*9.,2.));
    local.y+=brow*(.009*nerve+.002);
    local.y+=exp(-pow(abs(uv.y-.614)*27.,2.))*exp(-pow(abs(abs(center)-.159)*10.,2.))*nerve*.0038;
    local.y-=jaw*.009*(1.-smoothstep(.15,.26,uv.y))*exp(-center*center*38.);
   }else{
    local.y-=alarm*.065*(1.-smoothstep(.175,.29,uv.y))*exp(-center*center*19.);
    local.z+=alarm*.011*exp(-center*center*36.);
   }
 }
 vec3 transformed=local;
 vec3 objectNormal=normal;
 #include <skinbase_vertex>
 #include <skinnormal_vertex>
 #include <skinning_vertex>
 #ifdef USE_INSTANCING
   transformed=(instanceMatrix*vec4(transformed,1.)).xyz;
   mat3 axes=mat3(instanceMatrix);
   objectNormal=axes*(objectNormal/vec3(dot(axes[0],axes[0]),dot(axes[1],axes[1]),dot(axes[2],axes[2])));
 #endif
 vec4 w=modelMatrix*vec4(transformed,1.);
 // normalMatrix accounts for non-uniform scale. Rotate back to world
 // space for the torch, moon and the virtual eye in the bathroom.
 P=w.xyz;N=(vec4(normalMatrix*objectNormal,0.)*viewMatrix).xyz;C=pigment;S=surface;U=uv;L=lightMatrix*w;
 gl_Position=projectionMatrix*viewMatrix*w;
 }`,
  fragmentShader: `
 uniform sampler2D relief,roomAO,sky,atlas,face,sina,photo,shadow,witness,fabric,props;
 uniform float rooms[36],ambient,latent,kitLight,burst;
 uniform float heading,lightning,blink,alarm;
 uniform vec3 contactA,contactB,vehicle,emitter;
 uniform vec4 eyeInBeam;
 uniform float mist,attic,texel;
 float contact(vec3 v){
   return (1.-smoothstep(.0,.13,abs(v.y)))*(1.-smoothstep(.03,.6,length(v.xz*vec2(.93,1.15))));
 }
 vec2 quarter(vec2 uv,float i){
  return .5*(vec2(mod(i,2.),1.-floor(i*.5))+.014+.972*clamp(uv,0.,1.));
 }
 uniform float beam,power,shade,time,drive;
 varying vec3 P,N,C,S;varying vec2 U;varying vec4 L;
 // Reconstruct tangent-space normals from room UVs without a tangent buffer.
 vec3 detail(vec3 N,vec2 slopes) {
   vec3 x=dFdx(P), y=dFdy(P);
   vec2 u=dFdx(U), v=dFdy(U);
   vec3 a=cross(y,N),b=cross(N,x);
   vec3 T=a*u.x+b*v.x,B=a*u.y+b*v.y;
   float m=inversesqrt(max(1.e-14,max(dot(T,T),dot(B,B))));
   return normalize(N+(T*slopes.x+B*slopes.y)*m);
 }
 // Cook-Torrance, GGX with Schlick Fresnel and Smith masking.
 vec3 highlight(vec3 n,vec3 v,vec3 l,vec3 f0,float roughness){
   vec3 h=normalize(l+v+vec3(.00001));
   float a=roughness*roughness, aa=a*a;
   float nl=max(dot(n,l),0.), nv=max(dot(n,v),.001), nh=max(dot(n,h),0.);
   float d=1.+nh*nh*(aa-1.);
   float D=aa/(3.14159*d*d);
   float k=.125*(roughness+1.)*(roughness+1.);
   float G=.25/(mix(nl,1.,k)*mix(nv,1.,k));
   vec3 F=mix(f0,vec3(1.),pow(clamp(1.-dot(v,h),0.,1.),5.));
   return nl*F*min(8.,D*G);
 }
 float occ(vec2 p,float d){return step(d,texture2D(shadow,p).x);}
 void main(){
 vec3 n=normalize(N)*(gl_FrontFacing?1.:-1.);
 vec3 base=C;
 float metal=S.x<9.?S.z:0.;
 float rough=.82-metal*.61;
 if(S.x>-.5){
 if(S.x>15.5){base*=texture2D(props,quarter(U,floor(S.x+.5)-16.)).rgb;}
 else if(S.x>11.5){base*=texture2D(fabric,quarter(U,floor(S.x+.5)-12.)).rgb;}
 else if(S.x>10.5){
  vec3 skin=texture2D(witness,U).rgb;
  float eyes=1.-smoothstep(.016,.052,length(vec2(abs(U.x-.5)-.225,(U.y-.704)*1.86)));
  base*=skin*(1.-eyes*.69);
 }
 else if(S.x>9.5){
 vec2 uv=U;
 float lid=(1.-smoothstep(.018,.056,abs(uv.y-.604)))*(1.-smoothstep(.01,.107,abs(abs(uv.x-.5)-.168)));
 uv.y+=lid*blink*.07;
 vec3 skin = S.x>10.15 ? texture2D(sina,clamp((uv-vec2(.5,.604))*vec2(1.32,1.27)+vec2(.5,.714),.012,.988)).rgb : texture2D(face,clamp(uv,.012,.988)).rgb;
 vec2 grain=vec2(.746+.051*sin(U.x*15.),.426+.058*cos(U.y*11.));
 vec3 neck=texture2D(face,grain).rgb;
 neck=mix(vec3(.629,.414,.32),neck,.49);
 neck*=.58+.42*smoothstep(-.1,.48,U.y);
 base*=mix(skin,neck,clamp(S.z,0.,1.));
 base=mix(base,vec3(.11,.082,.07),smoothstep(.942,1.04,U.y));
 }else if(S.x>8.5){
   base*=texture2D(photo,U).rgb;
   if(latent>0. && abs(P.z+2.99)<.04 && P.y>0. && P.y<3. && abs(P.x+1.35)<.68){
     vec2 st=(U-vec2(.51,.52))*vec2(4.8,3.8)/(1.+.95*latent);
     st.x+=sin(time*2.7)*.077-.18*latent;
     float mask=(1.-smoothstep(.19,.52,length(st*vec2(1.09,.77))))*latent;
     vec3 facePrint=texture2D(witness,clamp(st+.5,.01,.99)).rgb;
     base=mix(base,facePrint*vec3(.69,.77,.75),mask);
   }
 }
 else{
 vec2 offset=vec2(mod(floor(S.x+.5),3.),2.-floor((S.x+.5)/3.));
 vec2 uv=(offset+.013+.974*fract(U))/3.;
 vec3 tex=texture2DGradEXT(atlas,uv,dFdx(U)*.325,dFdy(U)*.325).rgb;
 base*=tex;
 vec3 map=textureGrad(relief,uv,dFdx(U)*.325,dFdy(U)*.325).rgb;
 rough=max(.2,map.b-.23*metal);
 n=detail(n,(map.rg*2.-1.)*1.35);
 }}
 vec3 v=cameraPosition-P;
 float dist=length(v);v/=max(.001,dist);
 // A separate viewmodel pass is lit in eye space. Cool sky fill,
 // spill from the display and a warm edge from the torch.
 if(kitLight>.5){
   float key=max(0.,dot(n,normalize(vec3(.43,.86,.52))));
   float rim=pow(1.-max(0.,dot(n,v)),3.);
   vec3 tint=mix(vec3(.36,.26,.22),vec3(.80,.91,1.),n.y*.5+.5);
   vec3 grip=base*(tint*.36+vec3(.29,.24,.21)*key)+rim*vec3(.068,.081,.11);
   gl_FragColor=vec4(grip,1.);
   return;
 }
 bool outside=P.z>9.15||abs(P.x)>11.5||P.y>10.9;
 float floorY=3.6*floor((P.y+.12)/3.6);
 float level=P.y-floorY;
 vec3 moon=normalize(vec3(-.43,.68,.56));
 float ao=1.;
 float nearWindow=min(abs(8.9-abs(P.z)),abs(11.25-abs(P.x)));
 float rim=1.-smoothstep(.0,3.8,nearWindow);
 if(!outside){
   // Old tide lines are anchored to the room, independent of the wall UV seams.
   if(S.x>-.5 && S.x<1.5 && abs(n.y)<.5) {
     float across=P.x+P.z;
     float leak=.5+.24*sin(2.6*across+floorY)+.16*sin(7.*across+.3*level)+.10*sin(33.*across);
     float stain=smoothstep(.22,.91,leak)*smoothstep(3.14-1.6*leak,3.38,level);
     stain+=.64*(1.-smoothstep(.15,.43+leak,level));
     base*=mix(vec3(1.),vec3(.64,.61,.49),stain);
     rough=mix(rough,.47,stain);
   }
   float room=clamp(floorY/3.6+1.,0.,3.);
   vec2 origin=vec2(mod(room,2.),floor(room*.5));
   vec3 local=texture2D(roomAO,.5*(origin+clamp(.5+(P.xz+.115*n.xz)/24.,.002,.998))).rgb;
   float feet=1.-smoothstep(.01,.83,level);
   ao=(1.-.41*feet*(1.-abs(n.y)))*(1.-.31*smoothstep(2.85,3.44,level));
   ao*=mix(1.,local.r,.32+.54*abs(n.y));
   ao*=mix(1.,local.g,feet)*mix(1.,local.b,1.-smoothstep(.09,2.38,level));
 }
 vec3 light=(outside?vec3(.066,.099,.149):vec3(.041,.062,.088))*(.87+.34*n.y)*ao;
 if(outside)light+=vec3(.155,.239,.36)*max(0.,dot(n,moon));
 else if(P.y>=0.&&P.y<7.2)light+=vec3(.046,.108,.205)*rim*ao;
 vec3 bulb=vec3(abs(P.x)<3.4?0.:sign(P.x)*7.4,floorY+2.55,P.z>2.?5.5:(P.z< -3.?-6.:-.5));
 bool inLab=P.y>3.59 && P.y<7.16 && P.x>3.49 && P.z<1.91 && P.z> -2.91;
 float circuit=floorY<-.5?(P.z>5.18?7.:4.):floorY>7.?31.:(floorY/3.6+1.)*9.+(P.z>2.?6.:P.z< -3.?0.:3.)+(P.x< -3.4?0.:P.x>3.4?2.:1.);
 float supply=outside?1.:rooms[int(clamp(circuit+.5,0.,35.))]*power;
 if(!outside)light*=ambient*(.65+.35*min(1.,supply*2.));
 float watts=inLab?supply*.13:supply;
 if(!outside){
   if(abs(P.x)<3.4&&P.z<=2.&&P.z>=-3.)watts*=.14;
   if(P.y<0.&&abs(P.x)>3.4)watts*=.17;
 }else{
   bulb=vec3(sign(P.x)*1.59,2.55,9.65);
   watts=.93;
   if(P.z>18.)bulb=vec3(sign(P.x)*3.65,5.48,36.5+17.*floor((P.z-28.)/17.));
   vec3 offset=P-vehicle;
   float forward=-offset.z*heading-2.28;
   if(forward>.0&&forward<17.){
     float x=abs(offset.x)-.56;
     float y=offset.y-.67+.055*forward;
     float spread=1.-smoothstep(.27,.58,length(vec2(x,y*1.42))/(.65+forward));
     light+=vec3(1.,.819,.556)*spread*3.3/(1.+forward*forward*.13);
   }
   if(P.y<.18&&P.z>21.&&n.y>.65){
    float wet=smoothstep(.22,.62,texture2D(atlas,vec2(.35,.68)+.29*fract(P.xz*vec2(.069,2./34.))).r);
    rough=mix(rough*.66,.23,wet);
    vec3 reflected=reflect(-normalize(v),normalize(mix(vec3(0.,1.,0.),n,.23)));
    if(reflected.y>.002) {
      vec3 road=P+reflected*((5.48-P.y)/reflected.y);
      float lamp=length(vec2(abs(road.x)-3.65, (mod(road.z-28.,17.)-8.5)*.24));
      light+=vec3(.98,.61,.29)*(.13+.8*wet)*exp(-1.85*lamp);
    }
   }
 }
 if(drive>.5&&dist<2.8){watts=.37+.29*sin(P.z*.36959914);bulb=cameraPosition+vec3(-.72,.69,-.61);}
 if(attic>.5&&P.z>9.6&&P.z<11.2){
   vec3 edge=P-vec3(6.,8.49,10.54);
   light+=vec3(2.42,.98,.249)*exp(-dot(edge,edge)*.924);
 }
 vec3 delta=bulb-P;
 vec3 l=normalize(delta+vec3(.0001));
 vec3 warm=vec3(1.,.564,.256)*watts*5.18/(1.+dot(delta,delta)*.64);
 light+=warm*(.134+.91*max(0.,dot(n,l)))*(.42+.58*ao);
 if(inLab){
   vec3 safe=P-vec3(6.98,5.51,1.61);
   light+=vec3(1.81,.043,.012)*min(1.,supply*5.)/(1.+dot(safe,safe)*2.65);
 }
 vec3 q=L.xyz/max(.0001,L.w)*.5+.5;
 float r=length(q.xy-.5);
 float cone=(1.-smoothstep(.15,.49,r))*(.7+.3*(1.-smoothstep(.05,.18,r)))*step(.0,L.w);
 float visibility=1.;
 if(shade>.5&&cone>.001&&q.z<1.){
 float z=q.z-.00052-.00049*(1.-abs(dot(v,n)));
 vec2 a=vec2(texel*.78);
 visibility=.18+.205*(occ(q.xy-a,z)+occ(q.xy+a,z)+occ(q.xy+vec2(a.x,-a.y),z)+occ(q.xy+vec2(-a.x,a.y),z));}
 vec3 toLamp=emitter-P;
 vec3 lampDir=toLamp/max(.0001,length(toLamp));
 float flash=beam*visibility*cone*3.23/(1.+dot(toLamp,toLamp)*.086);
 flash*=.62+.38*smoothstep(.22,1.45,dist);
 if(S.x>9.5&&S.x<11.5)flash*=.51;
 if(S.x>8.5&&S.x<9.5)flash*=.43;
 light+=vec3(.43,.64,.91)*lightning*(outside?1.:.42*rim);
 vec3 beamLight=vec3(.96,.866,.69)*flash;
 light+=beamLight*(.15+.92*max(.0,dot(n,lampDir)));
 if(burst>0.)light+=burst*vec3(.92,1.05,1.21)*(.26+max(0.,dot(n,normalize(v+vec3(.33,.47,.1)))))*(1.-smoothstep(.51,1.7,dist));
 vec3 albedo=base*base;
 vec3 f0=mix(vec3(.035),albedo,metal);
 vec3 spec=vec3(0.);
 if(watts>0.)spec=highlight(n,v,l,f0,rough)*warm;
 if(flash>.001)spec+=highlight(n,v,lampDir,f0,max(.38,rough))*beamLight*.39;
 if(outside)spec+=highlight(n,v,moon,f0,rough)*.34;
 if(!outside && (metal>.12 || rough<.46)){
   vec3 R=reflect(-v,n);
   float window=pow(max(0.,dot(R,normalize(vec3(sign(P.x),.23,.16)))),12.);
   float rimF=pow(1.-clamp(dot(n,v),0.,1.),4.);
   spec+=(vec3(.13,.21,.32)*(.05+.6*window)*ao+warm*pow(max(0.,dot(R,l)),10.))*(.16+.84*rimF)*(.33+.67*metal);
 }
 if(outside && rough<.57){
   vec3 R=reflect(-v,n);
   vec3 skyLight=texture2D(sky,vec2(.5+atan(R.z,R.x)*.159,.55+.359*R.y),rough*5.).rgb;
   vec3 facing=mix(f0,vec3(.8),pow(1.-clamp(dot(n,v),0.,1.),4.));
   spec+=(skyLight*skyLight+.036)*facing*(1.-rough)*1.85;
 }
 float emissive=S.y<0.?-S.y*supply:S.y;
 vec3 linear=albedo*(light*(1.-.53*metal)+vec3(emissive*emissive))+spec;
 vec3 rgb=sqrt(max(linear,vec3(0.)));
 if(outside&&P.y<.14){
  vec2 car=abs(P.xz-vehicle.xz);
  rgb*=.34+.66*smoothstep(-.24,.49,max(car.x-.9,car.y-2.12));
 }
 if(n.y>.72 && drive<.5)rgb*=1.-.53*max(contact(P-contactA),contact(P-contactB));
 rgb=rgb/(1.+max(vec3(0.),rgb-.62)*.81);
 rgb*=vec3(.97,1.,1.03);
 rgb=mix(rgb,rgb*rgb*(3.-2.*rgb),.14);
 float fog=1.-exp(-dist*(outside?.025:.009));
 fog+=outside?.14*exp(-abs(P.y-.64)*1.3)*smoothstep(1.,10.,dist):0.;
 if(drive>.5)fog=mix(fog,1.,smoothstep(64.,102.,cameraPosition.z)*smoothstep(21.,41.,dist));
 vec3 haze=mix(rgb,vec3(.078,.132,.178),fog);
 // Integrate light scattering only between the eye and the first visible
 // surface. Interpolate homogeneous coordinates before the perspective divide.
 // Screen-space jitter keeps the four depth taps from forming hard slices.
 if(mist>.5 && shade>.5 && dist>.43 && L.w>.0) {
   float reach=min(10.,dist);
   float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
   float sum=0.;
   for(int i=0;i<4;i++){
     float along=.25*reach*(float(i)+jitter);
     vec4 h=mix(eyeInBeam,L,along/dist);
     vec3 s=.5+.5*h.xyz/max(.001,h.w);
     float shape=1.-smoothstep(.06,.48,length(s.xy-.5));
     if(shape>.001 && s.z>0.)sum+=shape*occ(s.xy,s.z-.0004)/(1.+.118*along*along);
   }
   haze+=vec3(.0119,.01085,.0098)*beam*sum*reach*.25;
 }
 gl_FragColor=vec4(haze,1.);
 }`.replace('texture2DGradEXT', 'textureGrad'),
})
export async function textures(progress) {
  let loader = new T.TextureLoader(),
    i = 0
  const names = [
    'atlas',
    'photo',
    'face',
    'sina',
    'witness',
    'fabric',
    'props',
    'sky',
    'relief',
    'press',
    'proof',
    'chair',
    'occupied',
    'departure',
    'vacant',
    'return',
  ]
  await Promise.all(
    names.map(async (name) => {
      let tex = await loader.loadAsync('assets/' + name + '.webp')
      tex.anisotropy = ['atlas', 'relief'].includes(name) ? 1 : 2
      uniforms[name].value = tex
      progress(++i / names.length)
    }),
  )
}
const cache = new Map()
function geometry(key, fn, m, repeat) {
  let [color, t = -1, g = 0, r = 0] = Array.isArray(m) ? m : [m]
  let id = key + '|' + [color, t, g, r, repeat]
  if (cache.has(id)) return cache.get(id)
  let a = fn()
  // Keep the source topology through batching. RoundedBoxGeometry expands
  // its corners, so weld only exact matches (UV and normal seams stay split).
  if (!a.index) a = mergeVertices(a, 1e-6)
  let count = a.attributes.position.count
  let c = new Float32Array(count * 3),
    s = new Float32Array(count * 3),
    uv = a.attributes.uv
  let rgb = [color >> 16, (color >> 8) & 255, color & 255].map((n) => n / 255)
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
  a.setAttribute('pigment', new T.BufferAttribute(c, 3))
  a.setAttribute('surface', new T.BufferAttribute(s, 3))
  if (cache.size < 1600) cache.set(id, a)
  return a
}
function add(parent, x, y, z, geo) {
  let mesh = new T.Mesh(geo, mat)
  mesh.position.set(x, y, z)
  parent?.add(mesh)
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
    geometry(
      'o' + [w, h, d, n],
      () => new T.SphereGeometry(1, n, Math.ceil(n * 0.7)).scale(w, h, d),
      m,
    ),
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
export function freeze(root, chunk = 0, deformable = false) {
  root.updateWorldMatrix(true, true)
  let inv = root.matrixWorld.clone().invert(),
    batches = new Map(),
    used = []
  root.traverse((o) => {
    if (o.material !== mat || o.userData.baked) return
    const M = new T.Matrix4().multiplyMatrices(inv, o.matrixWorld)
    const shape = o.geometry.clone().applyMatrix4(M)
    let key = 'all'
    if (chunk) {
      // Parametric patches can be metres away from their object's origin.
      // Batch actual shapes, keeping room contents apart from the exterior.
      shape.computeBoundingBox()
      const box = shape.boundingBox,
        p = box.getCenter(V())
      const floor = Math.floor((p.y + 0.15) / 3.6)
      const wing = Math.abs(p.x) < 3.4 ? 0 : Math.sign(p.x)
      if (o.userData.fixture !== undefined) key = 'fixture,' + o.userData.fixture
      else if (chunk === 6 && Math.abs(p.x) < 11.34 && Math.abs(p.z) < 8.9) {
        const border =
          // Jambs and cornices that cross a portal or deck must not keep
          // an entire hidden room in the visible set.
          (wing < 0 && box.max.x >= -3.4) ||
          (wing > 0 && box.min.x <= 3.4) ||
          box.max.y > (floor + 1) * 3.6 - 0.065 ||
          box.min.y < floor * 3.6 - 0.126 ||
          box.min.x < -11.33 ||
          box.max.x > 11.33 ||
          box.min.z < -9 ||
          box.max.z > 8.86 ||
          box.max.y - box.min.y > 3.5 ||
          box.max.z - box.min.z > 7.5
        key = border
          ? 'trim,' + floor + ',' + wing
          : ['room', floor, wing, p.z > 2 ? 1 : p.z < -3 ? -1 : 0].join()
      } else key = [Math.floor(p.x / chunk), floor, Math.floor(p.z / chunk)].join()
    }
    if (!batches.has(key)) batches.set(key, [])
    batches.get(key).push(shape)
    used.push(o)
  })
  used.forEach((o) => o.removeFromParent())
  if (chunk) root.clear()
  for (let batch of batches.values()) {
    let mesh = add(root, 0, 0, 0, mergeGeometries(batch))
    // Static batches no longer need float RGB and XYZ normals on the GPU.
    for (let key of ['normal', 'pigment']) {
      let a = mesh.geometry.attributes[key]
      const signed = key === 'normal'
      // computeVertexNormals accumulates unnormalized cross products in
      // this attribute. Cloth triangles are smaller than one signed byte
      // step, so packing them before deformation erases their lighting.
      if (signed && deformable) {
        a.setUsage(T.DynamicDrawUsage)
        mesh.geometry.attributes.position.setUsage(T.DynamicDrawUsage)
        continue
      }
      let values = signed ? new Int8Array(a.array.length) : new Uint8Array(a.array.length)
      for (let j = 0; j < values.length; j++)
        values[j] = Math.round(a.array[j] * (signed ? 127 : 255))
      mesh.geometry.setAttribute(key, new T.BufferAttribute(values, 3, true))
    }
    // Texture coordinates and the three low-range material controls fit
    // binary16. Leave all positions and skeleton data at their original precision.
    for (const key of ['uv', 'surface']) {
      const a = mesh.geometry.attributes[key]
      const packed = new T.Float16BufferAttribute(a.array.length, a.itemSize)
      for (let j = 0; j < a.array.length; j++) packed.array[j] = T.DataUtils.toHalfFloat(a.array[j])
      mesh.geometry.setAttribute(key, packed)
    }
    mesh.geometry.computeBoundingSphere()
    mesh.userData.baked = true
  }
  return root
}
export function clearGeometryCache() {
  cache.clear()
}

let customId = 0
// Parametric patches support continuous profiles, ragged hems and hand-authored UVs.
export function patch(parent, material, cols, rows, point) {
  let positions = [],
    uv = [],
    indices = []
  for (let j = 0; j <= rows; j++)
    for (let i = 0; i <= cols; i++) {
      let u = i / cols,
        v = j / rows
      let [x, y, z, s = u, t = v] = point(u, v, i, j)
      positions.push(x, y, z)
      uv.push(s, t)
      if (i && j) {
        let k = j * (cols + 1) + i
        indices.push(k - cols - 2, k - cols - 1, k, k - cols - 2, k, k - 1)
      }
    }
  let g = new T.BufferGeometry()
  g.setIndex(indices)
  g.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  g.computeVertexNormals()
  return add(
    parent,
    0,
    0,
    0,
    geometry('patch' + customId++, () => g, material),
  )
}
