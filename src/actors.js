import {box as b,orb as o,group,rod,ring,tube as c,freeze,rand,iron,gold,glass,black,lit,red,pi,patch,uniforms} from './mesh.js'
import {cameraModel} from './furniture.js'
const skin=0xb47c5a, hair=0x211c1b, canvas=[0xfff0d7,12],denim=[0xefe9e4,13],
silk=[0xfff6ea,14],linen=[0xe8dbc4,15],bone=[0xe8decf,0],lining=[0x574f48,5]
const turn=2*pi
// Cross sections are height, half-width, depth, then the forward and lateral offsets.
function tailor(parent,m,profile,fold=.0,N=16){
 return patch(parent,m,N,profile.length-1,(u,v,i,j)=>{
 let [y,w,d,z=0,x=0]=profile[j],angle=turn*(u-.5)
 let crease=1+fold*(Math.sin(angle*5+v*1.7)+.46*Math.cos(angle*3-v*6))
 return [x+w*Math.sin(angle)*crease,y,z+d*Math.cos(angle)*crease]
 })
}
function headModel(head,dead){
 // Project the portrait onto a sculpt with separate eye wells, cheekbones, lips and nasal bridge.
 const skull=[[0,.025,.096,.014],[.044,.05,.058,.056],[.12,.071,.04,.074],[.23,.081,.017,.101],[.31,.087,.009,.106],[.39,.092,.002,.111],[.49,.098,0,.115],[.55,.098,0,.11],[.61,.098,0,.112],[.677,.099,0,.12],[.78,.099,0,.118],[.89,.093,0,.111],[1,.082,0,.092]]
 const hill=(x,y)=>Math.exp(-x*x-y*y)
 patch(head,[0xfff9f5,dead?11:10],44,36,(u,v)=>{
 let j=0
 while(skull[j+1][0]<v)j++
 let f=(v-skull[j][0])/(skull[j+1][0]-skull[j][0])
 let [,w,z,d]=skull[j].map((n,k)=>n+(skull[j+1][k]-n)*f)
 let a=(u-.5)*pi,k=Math.sin(a),s=Math.abs(k),h=dead?.25:.263
 let nose=(dead?.022:.025)*hill(k*7.7,(v-.397)*7.5)+.011*hill(k*13,(v-.55)*5)
 let ridge=.012*hill((s-.55)*4,(v-.48)*6)
 let sockets=.009*hill((s-.434)*6,(v-(dead?.7:.605))*16)
 return [w*k,v*h-.084,z+d*Math.cos(a)+nose+ridge-sockets+(dead?.002:.005)*hill(k*4,(v-.245)*21),.5+w*k*(dead?4.92:4.03),v]
 })
 // A second shell closes the skull behind the temples, including behind the ears.
 for(let section of [0,1])patch(head,dead||section?hair:0x8c5c46,22,section?skull.length-6:5,(u,v,i,j)=>{
 if(section)j+=5
 let [q,w,z,d]=skull[j],a=(u+.5)*pi
 return [Math.sin(a)*w,q*(dead?.25:.263)-.084,z+Math.cos(a)*d]
 })
 for(let i of [-1,1]){
 let ear=group(head,i*.096,.034,-.003)
 o(ear,0,0,0,.016,.034,.023,dead?bone:skin)
 o(ear,i*.01,.002,0,.007,.022,.013,dead?hair:0x805241)
 }
 let crown=group(head)
 o(crown,0,.123,-.004,.103,.096,.117,hair,18)
 if(dead){
 o(crown,0,.135,.002,.107,.079,.119,0x191514,19)
 }
 patch(crown,hair,32,12,(u,v)=>{
 let a=turn*u,front=Math.cos(a),end=1.95-front*.81
 let k=v*end
 return [.106*Math.sin(k)*Math.sin(a),.068+.151*Math.cos(k),-.011+.131*Math.sin(k)*Math.cos(a)]
 })
 for(let j=0;j<(dead?121:144);j++){
 let a=j*2.399963,cy=Math.cos(a),sx=Math.sin(a),s=Math.sign(sx)
 let length=dead?.34+rand()*.41:.11+rand()*.076
 let spread=dead?.12+rand()*.08:.115
 let root=rand()*.03,colour=[0x191515,0x211c1b,0x312925,0x171415][j%4]
 let width=dead?.0018+rand()*.009:.005+rand()*.012
 patch(crown,colour,3,dead?11:6,(u,v)=>{
 let k=(u-.5)*width*(1-v*.85),sweep=v*(dead?1.52:1.58-cy*.55)
 let curl=.006*Math.cos(17*v+a)
 if(dead){
 let t=Math.sin(Math.min(1,v*3)*1.57),f=cy>.42
 return [sx*(.092+v*.031)*t+s*(f?.062:.012)*t+curl+k,.216-root-v*length,.124*cy*t-.025+v*(f?.14:-.079)+k*.62+.013*Math.sin(v*17-a)]
 }
 let h=.069+(.155+root*.44)*Math.cos(sweep)
 return [(spread+curl)*Math.sin(sweep)*sx+.028*(1-v)+k,h-.014*v+curl,.132*Math.sin(sweep)*cy+.037*(1-v)+k*.5]
 })
 }
 if(dead){
 // Crooked strips left from the photographic blindfold.
 for(let i=0;i<4;i++)patch(head,linen,24,2,(u,v)=>{
 let a=(u-.5)*turn
 let radius=1-.075*i
 return [.109*Math.sin(a)*radius,.122+.014*i+.027*v+.011*Math.sin(a+i*.73),.135*Math.cos(a)*(1-.03*i)-.003]
 })
 }
 return freeze(crown)
}
function hand(p,i,dead,len){
 let material=dead?bone:skin
 let palm=group(p,0,-len,0)
 tailor(palm,material,[[-.093,.017,.037,.006],[-.074,.023,.048],[-.034,.024,.044],[.015,.026,.032]])
 for(let j=0;j<4;j++){
 let z=(1.5-j)*.021,h=(dead?1.93:1)*[.075,.088,.08,.063][j]
 let a=[0,-.077,z],mid=[-i*.009,-.077-h*.53,z*1.17],nail=[-i*.028,-.076-h*.93,z*1.25]
 rod(palm,a,mid,.011,material,.009)
 o(palm,...mid,.0097,.011,.01,material,6)
 rod(palm,mid,nail,.009,material,.006)
 if(dead)rod(palm,nail,[-i*.052,-.083-h,z],.007,0x2d221b,.001)
 }
 rod(palm,[0,-.018,.031],[-i*.018,-.054,.064],.015,material,.012)
 rod(palm,[-i*.018,-.054,.064],[-i*.035,-.086,.059],.012,material,.008)
 return freeze(palm)
}
export function actor(scene,monster=false){
 let root=group(scene),body=group(root,0,.91),head=group(body,0,.685,.018)
 let garment=monster?silk:canvas,legs=[],arms=[]
 let shape=monster?[[0,.145,.116],[.09,.139,.101],[.21,.112,.086],[.34,.147,.108],[.42,.161,.118],[.493,.19,.087],[.534,.134,.078],[.553,.069,.061]]:
 [[-.028,.185,.126],[.013,.191,.14],[.06,.185,.131],[.116,.177,.132],[.204,.17,.117],[.31,.19,.138],[.403,.213,.141],[.467,.218,.125],[.493,.195,.112],[.538,.112,.085],[.55,.07,.07]]
 tailor(body,garment,shape,.034,26)
 tailor(body,monster?bone:skin,[[.491,.081,.076],[.562,.063,.065],[.647,.06,.062,.015],[.68,.071,.065,.016]])
 let hairpiece=headModel(head,monster)
 let skirt
 if(monster){
 skirt=group(body)
 patch(skirt,silk,72,15,(u,v,i)=>{
 let a=turn*u,fold=1+.088*Math.sin(a*13+2*v)+.06*Math.sin(7*a-3*v)
 let y=.122-(1.024-.097*Math.sin(a*8)-.066*Math.cos(a*17))*v
 return [Math.sin(a)*(.137+.172*v)*fold,y,Math.cos(a)*(.102+.194*v)*fold-.095*v*v]
 })
 for(let i=0;i<19;i++){
 let a=turn*i/19
 patch(skirt,i%5?silk:linen,2,7,(u,v)=>{
 let s=a+.16*(u-.5)*(1-v*.77),r=.22+.144*v+.033*Math.sin(a+v*6)
 return [Math.sin(s)*r,-.258-v*(.522+.16*Math.cos(a*7)),Math.cos(s)*r-.107*v]
 })
 }
 freeze(skirt)
 for(let i=0;i<5;i++)c(body,0,.532+i*.015,0,.069,.023,linen,.085,18)
 for(let i of [-1,1])rod(body,[0,.396,.124],[i*.076,.54,.04],.007,gold)
 o(body,0,.392,.126,.024,.038,.009,gold)
 o(body,0,.392,.137,.018,.028,.007,0x221318)
 }else{
 tailor(body,denim,[[.492,.133,.095],[.522,.116,.111],[.567,.104,.091],[.591,.092,.081]])
 for(let i of [-1,1]){
 let lapel=group(body,.079*i,.422,.126)
 lapel.rotation.z=-i*.414
 b(lapel,0,0,0,.059,.236,.023,canvas,.009)
 b(body,i*.106,.322,.127,.133,.101,.027,canvas,.013)
 b(body,i*.106,.366,.15,.138,.049,.015,canvas,.006)
 o(body,i*.106,.359,.161,.007,.007,.003,gold)
 rod(body,[i*.094,.551,.042],[i*.103,.225,.204],.009,black)
 rod(body,[i*.151,.144,.085],[i*.076,.071,.139],.009,lining)
 }
 for(let j=0;j<6;j++)o(body,.003,.075+j*.059,.137,.009,.009,.006,iron)
 b(body,0,.21,.128,.018,.41,.018,lining)
 }
 let camera=monster?null:cameraModel(body,0,.211,.187)
 if(camera)freeze(camera)
 for(let i of [-1,1]){
 let arm=group(body,i*(monster?.172:.202),.465,0),len=monster?.386:.305,fore=group(arm,0,-len,0)
 tailor(arm,garment,[[-len-.03,.041,.045],[-len,.065,.071],[-len+.048,.057,.061],[-len*.6,.066,.072],[-.05,.081,.086],[.002,.073,.079],[.044,.053,.061],[.055,.019,.027]],.04)
 let palm=hand(fore,i,monster,len)
 tailor(fore,monster?linen:canvas,[[-len,.034,.039],[-len+.022,.045,.045],[-len+.078,.049,.057],[-len*.49,.062,.065],[-.04,.063,.069],[.018,.059,.06],[.044,.034,.037]],.043)
 c(fore,0,-len+.025,0,.048,.045,monster?silk:denim,.042)
 arms.push([arm,fore,palm,i])
 let thigh=group(root,i*.093,.925,0),shin=group(thigh,0,-.432,0)
 tailor(thigh,monster?silk:denim,[[-.477,.051,.056],[-.423,.066,.078],[-.36,.063,.07],[-.18,.084,.093],[-.044,.098,.119],[.049,.083,.101]],.028)
 tailor(shin,monster?bone:denim,[[-.425,.045,.046],[-.381,.057,.058],[-.343,.05,.052],[-.24,.058,.061,-.012],[-.116,.068,.071,-.014],[.023,.061,.071]],.033)
 let boot=group(shin,0,-.408,.015)
 tailor(boot,black,[[-.065,.063,.142,.037],[-.036,.068,.139,.04],[.003,.061,.11,.027],[.045,.055,.067],[.083,.062,.061]])
 b(boot,0,-.069,.043,.125,.032,.277,lining,.014)
 for(let j=0;j<3;j++)b(boot,0,.018+j*.014,.1-j*.015,.081,.007,.009,iron)
 legs.push([thigh,shin,boot,i])
 }
 for(let [a,q,h] of [...arms,...legs]){freeze(h);freeze(q);freeze(a)}
 freeze(head);freeze(body)
 if(monster)root.scale.set(1.02,1.215,1.04)
 let stride=0,stress=0,lean=0,glance=0,nextLook=0,phase=0
 let model={root,head,animate,phase:0,behavior:'idle',speaking:false}
 function animate(t,dt,speed,drive=false,fear=0,behavior=model.behavior){
 let ease=1-Math.exp(-dt*9),panic=behavior==='panic',attack=behavior==='attacking'
 let running=speed>3||panic
 stride+=(Math.min(1,speed*.62)-stride)*ease
 stress+=((panic?1:fear)-stress)*ease
 lean+=((attack?1:behavior==='chasing'?.74:behavior==='stalking'?.41:0)-lean)*ease
 if(t>nextLook){glance=(rand()-.5)*(monster?.73:.45+stress*.75);nextLook=t+.44+rand()*2.13}
 phase=model.phase*pi
 let gait=Math.sin(phase)*stride,breathe=Math.sin(t*(monster?1.7:2.28)+stress*Math.sin(6*t)),jit=monster?Math.pow(Math.max(0,Math.sin(t*2.53)),22):0
 body.position.y=.91+breathe*(.005+stress*.004)-.015*stride*Math.abs(Math.sin(phase))
 body.rotation.y=gait*.119+glance*.15+(drive?Math.sin(t*.917)*.016:0)
 body.rotation.x=drive?-.036:.08*stride+stress*.103+(monster?.157+.182*lean:0)
 head.rotation.y+=((drive?-.76*Math.max(0,Math.sin((t-2)*.572)):glance+.092*Math.cos(t*1.28))-head.rotation.y)*ease
 head.rotation.z=monster?.264*Math.sin(t*.795)+.31*jit:.033*breathe+stress*.044*Math.sin(t*5)
 head.rotation.x=(monster?-.095-.18*lean+.24*jit:.044+.08*stress)+.034*Math.sin(t*2.7)
 hairpiece.rotation.z=monster?-.056*gait-.025*breathe:-.012*gait
 if(skirt){skirt.rotation.x=-body.rotation.x+.092*stride;skirt.rotation.y=-body.rotation.y*.87;skirt.rotation.z=gait*.074}
 if(!monster){
 uniforms.nerve.value=stress;uniforms.jaw.value=model.speaking?.52+.43*Math.sin(t*18):stress*.44
 uniforms.blink.value=Math.pow(Math.max(0,Math.cos(1.79*t+.34*Math.cos(2.4*t))),200)
 }else uniforms.alarm.value=attack?Math.min(1,lean*1.87):lean*.5+jit*.28
 for(let [a,q,palm,i] of arms){
 let raised=stress*(i===1?.71:.37)
 a.rotation.z=i*(drive?.044:.137+.026*breathe+.078*stress+lean*.106)
 a.rotation.x=drive?-.98+.048*i*Math.sin(t*.917):gait*i*(running?.75:.51)-(monster?.14+lean*(1.09+i*.28):.094+raised*.51)
 q.rotation.x=drive?-.97-.023*i*Math.sin(t*.917):monster?-.22-.21*Math.sin(t*2+i)-lean*.39:-.31-(running?.82:.13)*stride-raised
 palm.rotation.x=drive?-.58:monster?.21+.264*Math.sin(t*3+i):-.12-.13*stress
 }
 for(let [a,q,boot,i] of legs){
 let swing=Math.max(0,i*Math.cos(phase))*stride
 a.rotation.x=drive?-1.36:-gait*i*(running?.78:.54)-swing*.33
 q.rotation.x=drive?1.44:.057+swing*(running?1.36:.81)
 boot.rotation.x=drive?0:-(a.rotation.x+q.rotation.x)*(.96-.45*swing)
 }
 if(camera){camera.visible=!drive;camera.rotation.z=.093*gait;camera.position.y=.211+.013*stride*Math.sin(phase*2)}
 }
 return model
}
export function car(scene) {
  let root = group(scene),
    inside = group(root),
    outside = group(root)
  let vinyl = [0x404550, 8],
    seat = [0x3e4146, 5],
    paint = [0x52636c, 8, 0, 0.8]
  b(inside, 0, 0.38, 0, 2.14, 0.18, 4.31, vinyl, 0.077)
  b(inside, 0, 1.88, 0.18, 2.128, 0.121, 2.81, vinyl, 0.056)
  b(inside, 0, 0.828, -1.053, 2.089, 0.593, 0.57, vinyl, 0.102)
  b(inside, 0, 1.129, -1.061, 2.072, 0.083, 0.54, black, 0.039)
  b(inside, 0, 0.682, 0, 0.351, 0.433, 1.83, vinyl, 0.064)
  c(inside, 0, 0.998, -0.429, 0.019, 0.29, iron)
  o(inside, 0, 1.141, -0.429, 0.047, 0.066, 0.056, black)
  for (let i of [-1, 1]) {
    let x = i * 0.519
    b(inside, x, 0.698, 0.224, 0.71, 0.24, 0.87, seat, 0.11)
    b(inside, x, 1.112, 0.551, 0.72, 0.932, 0.193, seat, 0.083).rotation.x = 0.132
    b(inside, x, 1.589, 0.617, 0.459, 0.299, 0.174, vinyl, 0.068)
    b(inside, i * 1.033, 0.789, 0.032, 0.126, 0.673, 2.99, vinyl, 0.051)
    b(inside, i * 0.95, 0.909, 0.063, 0.151, 0.093, 0.88, black, 0.041)
    b(inside, i * 1.012, 1.433, 0.67, 0.092, 0.848, 0.163, black)
    rod(inside, [i * 1.01, 1.109, -1.344], [i * 0.962, 1.86, -0.946], 0.064, vinyl)
    rod(inside, [i * 1.01, 1.109, 1.57], [i * 0.96, 1.86, 1.388], 0.087, vinyl)
    b(inside, i * 1.148, 1.165, -0.77, 0.25, 0.135, 0.11, glass, 0.042)
    b(outside, i * 1.064, 0.854, -0.15, 0.019, 0.046, 0.26, iron)
    for (let j of [-1, 1]) {
      let q = c(outside, i * 0.947, 0.44, j * 1.421, 0.441, 0.272, black, 0.441, 20)
      q.rotation.z = pi / 2
      c(outside, i * 1.095, 0.44, j * 1.421, 0.272, 0.044, iron, 0.272, 16).rotation.z = pi / 2
    }
    b(outside, i * 0.723, 0.824, -2.262, 0.505, 0.188, 0.052, lit, 0.025)
    b(outside, i * 0.723, 0.814, 2.201, 0.51, 0.187, 0.041, red)
  }
  b(outside, 0, 0.711, -1.804, 2.12, 0.642, 0.94, paint, 0.134)
  b(outside, 0, 0.71, 1.803, 2.12, 0.642, 0.834, paint, 0.134)
  b(outside, 0, 0.91, 1.375, 2.02, 0.315, 0.38, seat, 0.057)
  b(inside, 0, 1.674, -0.895, 0.424, 0.158, 0.046, black, 0.022)
  b(inside, 0, 1.673, -0.868, 0.396, 0.127, 0.019, glass, 0.009)
  c(inside, 0, 1.805, -0.91, 0.013, 0.129, iron)
  for (let i of [-1, 1]) {
    let x = -0.521 + 0.13 * i
    c(inside, x, 1.076, -0.734, 0.119, 0.052, black, 0.119, 20).rotation.x = pi / 2
    ring(inside, x, 1.076, -0.699, 0.101, 0.005, [0x98d8e6, -1, 0.87])
    rod(inside, [x, 1.076, -0.688], [x + 0.053, 1.144, -0.687], 0.005, red)
    for (let j = 0; j < 12; j++)
      b(
        inside,
        x + 0.084 * Math.sin((j * pi) / 6),
        1.076 + 0.084 * Math.cos((j * pi) / 6),
        -0.692,
        0.006,
        0.012,
        0.007,
        lit,
      )
  }
  b(inside, 0, 0.925, -0.733, 0.348, 0.331, 0.089, black, 0.014)
  b(inside, 0, 0.969, -0.68, 0.301, 0.157, 0.021, [0x436470, 8, 0.95])
  for (let i = -3; i <= 3; i++)
    c(inside, i * 0.044, 0.841, -0.668, 0.017, 0.041, i === 0 ? red : iron).rotation.x = pi / 2
  for (let j = 0; j < 5; j++) b(inside, 0.555, 1.039 + j * 0.019, -0.739, 0.614, 0.012, 0.115, black)
  let wheel = group(root, -0.515, 1.133, -0.473)
  wheel.rotation.x = -0.37
  ring(wheel, 0, 0, 0, 0.269, 0.029, black)
  o(wheel, 0, 0, 0, 0.103, 0.071, 0.061, vinyl)
  for (let i = 0; i < 3; i++)
    rod(wheel, [0, 0, 0], [0.263 * Math.sin(i * 2.094), -0.263 * Math.cos(i * 2.094), 0], 0.024, iron)
  freeze(inside)
  freeze(outside)
  freeze(wheel)
  return { root, wheel }
}
