import {
  armanFace,
  tailor,
  box as b,
  orb as o,
  group,
  rod,
  ring,
  tube as c,
  freeze,
  rand,
  wood,
  oak,
  cream,
  white,
  iron,
  gold,
  glass,
  black,
  cloth,
  lit,
  red,
  pi,
} from './mesh.js'
import { cameraModel } from './furniture.js'
const skin = 0xbc8567,
  hair = 0x251d1b,
  jacket = [0x99a9b5, 13, 0.06],
  jeans = [0x414655, 5],
  shroud = [0xdad7d0, 13, 0.05],
  bone = [0xeedbc9, 0]
export function actor(scene, monster = false) {
  let root = group(scene),
    body = group(root, 0, 0.91, 0),
    head = group(body, 0, 0.663, 0.028)
  let fabric = monster ? shroud : jacket,
    derm = monster ? bone : skin
  let arms = [],
    legs = []
  // The body and each articulated segment have separate local origins.
  tailor(body, [
    [-0.035,0.164,0.133], [0.017,0.185,0.143], [0.085,0.178,0.142], [0.16,0.169,0.13],
    [0.21,0.174,0.136], [0.29,0.188,0.14], [0.39,0.221,0.149], [0.46,0.242,0.134],
    [0.50,0.236,0.122], [0.536,0.171,0.111], [0.56,0.096,0.084], [0.55,0.045,0.054]
  ],fabric,0.021)
  c(body, 0, 0.595, 0, 0.067, 0.207, monster?[0x806254,13]:derm, 0.074, 16)
  if (monster) {
    tailor(body, [
      [-0.844,0.308,0.26,-0.072],[-0.65,0.296,0.238,-0.043],
      [-0.41,0.244,0.198,-0.022],[-0.232,0.218,0.181],
      [-0.081,0.201,0.149],[0.064,0.179,0.141],[0.12,0.164,0.131]
    ],shroud,0.054,0.048)
    armanFace(head, true)
    o(head, 0, 0.061, -0.035, 0.096, 0.128, 0.104, hair, 20)
    o(head, 0, 0.169, -0.01, 0.102, 0.056, 0.114, hair, 20)
    for (let i=0;i<42;i++){
      const a=0.81 + i*4.68/41
      const x=Math.sin(a), z=Math.cos(a)
      const length=0.28+rand()*0.43
      let start=[x*0.06,0.202+rand()*.007,z*0.053]
      for(let j=1;j<=6;j++){
        const end=[x*(j===1?.101:.103+j*.009)+.014*Math.sin(j+i),
          j===1?.152:.153-(j-1)*length/5,z*.122-.011*j+Math.sin(j*.55+i)*.023]
        rod(head,start,end,.019-j*.0023,i%4?0x171113:0x30292b,j===6?.001:.017-j*.0021,5)
        start=end
      }
    }
    for (let j of [-1,1]) {
      rod(body,[j*.113,.545,.112],[0,.333,.167],.0037,gold)
      for(let i=0;i<4;i++) {
        const strip=ring(head,0,.159+i*.008,.012,.102,.008,[0xb19c85,13])
        strip.rotation.x=pi/2
        strip.rotation.y=j*.079
      }
    }
    ring(body,0,.306,.17,.027,.005,gold)
    o(body,0,.306,.17,.023,.027,.005,0x331113)
  } else {
    armanFace(head)
    o(head, 0, 0.054, -0.02, 0.094, 0.111, 0.088, skin, 16)
    o(head, 0, 0.102, -0.043, 0.101, 0.121, 0.092, hair, 18)
    o(head, 0, 0.177, 0.005, 0.107, 0.058, 0.116, hair, 22)
    for (let i of [-1, 1]) {
      o(head, 0.094 * i, 0.034, -0.002, 0.013, 0.031, 0.02, skin)
      o(head, 0.094 * i, 0.108, -0.002, 0.012, 0.048, 0.045, hair)
    }
    for(let i=0;i<59;i++){
      let a=i*2.39,x=Math.cos(a),z=Math.sin(a)
      const mid=[x*.081,.216+rand()*.021,z*.081]
      const tint=i%5?hair:0x382823
      rod(head,[x*.056-.03,.204,z*.054],mid,.016,tint,.018)
      rod(head,mid,[.103*x+.012,.125+z*.043+rand()*.032,z*.122],.018,tint,.002)
    }
    for(let side of [-1,1]){
      const ear=.098*side
      o(head,ear,.035,.015,.009,.023,.009,0x86513d)
      for(let j=0;j<3;j++)
        b(body,side*.12,.32-j*.025,.122,.089,.009,.015,0x5c5b56,.003).rotation.z=side*.09
    }
    o(body, 0, 0.503, -0.103, 0.214, 0.142, 0.124, [0x494950, 5])
    ring(body, 0, 0.554, 0, 0.123, 0.043, jacket).rotation.x = pi / 2
    b(body, 0, 0.278, 0.145, 0.013, 0.471, 0.012, iron)
    for (let i of [-1, 1]) {
      rod(body, [i * 0.172, 0.55, 0.096], [i * 0.075, 0.272, 0.18], 0.012, black)
      b(body, i * 0.089, 0.174, 0.122, 0.102, 0.042, 0.025, jacket).rotation.z = -i * 0.49
    }
  }
  for (let i of [-1, 1]) {
    let arm = group(body, i * 0.207, 0.464, 0),
      len = monster ? 0.48 : 0.31,
      fore = group(arm, 0, -len, 0)
    o(arm, 0, -len * 0.44, 0, 0.081, len * 0.68, 0.089, fabric)
    o(fore, 0, -len * 0.41, 0, 0.063, len * 0.609, 0.069, monster ? derm : fabric)
    c(fore, 0, -len * 0.889, 0, 0.062, 0.057, monster ? iron : jeans, 0.047)
    o(fore, 0, -len - 0.043, 0, 0.041, 0.086, 0.049, derm)
    for (let j=0;j<5;j++) {
      const thumb = j===0, start=[0,-len-(thumb?.036:.094),(j-2.4)*.018]
      const bend=[i*(thumb?-.035:-.005),start[1]-(thumb?.035:monster?.094:.037),start[2]*(monster?1.69:1.04)]
      const end=[bend[0]-i*(monster?.048:.017),bend[1]-(monster?.116:.027)*(1-.11*Math.abs(j-2)),bend[2]*(monster?1.31:1)]
      rod(fore,start,bend,.011,derm,.009)
      rod(fore,bend,end,.009,derm,monster?.004:.008)
      if(monster)rod(fore,end,[end[0]-i*.021,end[1]-.041,end[2]],.005,black,.0004)
    }
    arms.push([arm, fore, i])
    let thigh = group(root, i * 0.106, 0.925, 0),
      shin = group(thigh, 0, -0.436, 0)
    o(thigh, 0, -0.206, 0, 0.098, 0.283, 0.113, monster ? shroud : jeans)
    o(shin, 0, -0.191, 0, 0.072, 0.261, 0.079, monster ? bone : jeans)
    o(shin, 0, -0.417, 0.049, 0.081, 0.069, 0.151, black)
    b(shin, 0, -0.465, 0.052, 0.154, 0.043, 0.298, iron, 0.019)
    legs.push([thigh, shin, i])
  }
  let camera = monster ? null : cameraModel(body, 0, 0.29, 0.198)
  if (camera) freeze(camera)
  for (let [a, q] of arms.concat(legs)) {
    freeze(q)
    freeze(a)
  }
  freeze(head)
  freeze(body)
  if (monster) root.scale.set(0.93, 1.21, 0.91)
  let step = 0
  function animate(t, dt, speed, drive = false, fear = 0) {
    step += dt * speed * pi / (speed > 3 ? 1.18 : 0.86)
    let k = Math.min(1, speed * 0.54),
      stride = Math.sin(step) * k
    body.position.y = 0.91 + Math.sin(t * 2.14) * 0.007 + Math.abs(stride) * 0.047
    body.rotation.y = stride * 0.097
    body.rotation.x = drive ? -0.058 : 0.066 * k + fear * (monster ? .22 : .092)
    body.scale.z = 1 + .021 * Math.sin(t * (fear > .6 ? 6.8 : 2.64))
    head.rotation.y = drive ? -0.98 * Math.max(0, Math.sin((t - 3.32) * 0.88)) : 0.185 * Math.sin(t * 1.37)
    head.rotation.z = monster
      ? 0.16 * Math.sin(t * 1.64) + (fear>.85?.055:.018) * Math.sin(t * 12)
      : 0.034 * Math.cos(t * 2)
    head.rotation.x = (monster ? 0.263 : 0.071) + 0.042 * Math.sin(t * 3.1)
    for (let [a, q, i] of arms) {
      a.rotation.z = i * (drive ? 0.06 : 0.174 + 0.041 * Math.sin(t * 2.53))
      a.rotation.x = drive ? -0.88 : stride * i * 0.6 - (monster ? 0.27 + fear * 1.36 : 0.14)
      q.rotation.x = drive ? -0.965 : -(monster ? 0.27 : 0.4 + 0.53 * k)
    }
    for (let [a, q, i] of legs) {
      a.rotation.x = drive ? -1.31 : -stride * i * 0.61 - 0.106 * k
      q.rotation.x = drive ? 1.28 : 0.105 + Math.max(0, i * Math.cos(step)) * 0.961 * k
    }
    if (camera) camera.visible = !drive
  }
  return { root, head, animate }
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
