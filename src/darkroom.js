import { ShaderMaterial } from 'three'
import {
  group,
  patch,
  box,
  rod,
  orb,
  tube,
  ring,
  pi,
  iron,
  oak,
  gold,
  black,
  uniforms,
} from './mesh.js'

// A negative enlarger, safelight, developer and rinse trays. Everything that
// reaches into the room is inside the bench footprint.
export function darkroom(world, bench) {
  const enamel = [0xe4dbc9, 0, 0, 0.12],
    rubber = 0x262227
  // A blackout cloth below the existing curtain rail. The worn left
  // edge stops short of the frame, leaving a narrow sliver of moonlight.
  patch(world.geo, [0x534038, 15], 44, 20, (u, v) => {
    const fold = Math.sin(38 * u + 1.6 * v) + 0.25 * Math.sin(74 * u + 5 * v)
    return [
      10.953 + 0.047 * fold,
      4.445 + 2.275 * v + 0.027 * (1 - v) * fold,
      -0.55 + (u - 0.5) * 1.627 + 0.116 * (1 - u) * (1 - v),
      u * 2,
      v,
    ]
  })
  const stand = group(bench, -0.961, 0.875, 0)
  box(stand, 0, 0.034, 0, 0.688, 0.064, 0.686, oak, 0.016)
  rod(stand, [0, 0.04, -0.29], [0, 1.31, -0.29], 0.034, iron)
  rod(stand, [0, 0.77, -0.29], [0, 0.77, 0.041], 0.032, iron)
  box(stand, 0, 0.742, -0.29, 0.138, 0.198, 0.105, rubber, 0.02)
  rod(stand, [-0.12, 0.745, -0.29], [0.12, 0.745, -0.29], 0.018, gold)
  for (const sign of [-1, 1])
    tube(stand, sign * 0.109, 0.745, -0.29, 0.063, 0.029, rubber, 0.063, 14).rotation.z = pi / 2
  tube(stand, 0, 0.861, 0.035, 0.18, 0.291, rubber, 0.18, 22)
  orb(stand, 0, 1, 0.035, 0.18, 0.143, 0.18, iron, 18)
  tube(stand, 0, 1.15, 0.035, 0.058, 0.071, rubber, 0.052, 16)
  box(stand, 0, 0.688, 0.035, 0.416, 0.045, 0.434, iron, 0.012)
  for (let j = 0; j < 8; j++)
    tube(
      stand,
      0,
      0.652 - 0.023 * j,
      0.035,
      0.156 - j * 0.008,
      0.028,
      rubber,
      0.133 - j * 0.008,
      14,
    )
  tube(stand, 0, 0.442, 0.035, 0.077, 0.072, iron, 0.065, 18)
  ring(stand, 0, 0.407, 0.035, 0.052, 0.009, gold).rotation.x = pi / 2
  box(stand, 0, 0.089, 0.018, 0.528, 0.046, 0.428, iron, 0.012)
  box(stand, 0, 0.114, 0.018, 0.474, 0.008, 0.37, black)
  const cord = (t) => [
    0,
    1.172 + 0.126 * Math.sin(t * 4.4) - 0.95 * t * t,
    0.035 - 0.406 * Math.sin(t * 1.72),
  ]
  for (let j = 0; j < 12; j++) rod(stand, cord(j / 12), cord((j + 1) / 12), 0.009, rubber, 0.009, 5)
  for (const x of [-0.192, 0.589]) {
    const tray = group(bench, x, 0.885, 0.061)
    box(tray, 0, 0.015, 0, 0.704, 0.03, 0.576, enamel, 0.014)
    for (const i of [-1, 1]) {
      box(tray, 0, 0.057, i * 0.278, 0.703, 0.087, 0.021, enamel, 0.009)
      box(tray, i * 0.342, 0.057, 0, 0.021, 0.087, 0.548, enamel, 0.009)
    }
    box(
      tray,
      0,
      0.047,
      0,
      0.669,
      0.034,
      0.539,
      x > 0 ? [0x76644b, 5, 0, 0.56] : [0x45535b, 5, 0, 0.63],
    )
  }
  for (const k of [-1, 1]) {
    rod(bench, [-0.414 + k * 0.027, 0.957, 0.127], [-0.378 + k * 0.008, 1.014, 0.413], 0.009, iron)
    rod(bench, [-0.378 + k * 0.008, 1.014, 0.413], [-0.374, 1.018, 0.441], 0.009, rubber)
  }
  for (let i = 0; i < 3; i++) {
    const x = 1.1 + 0.178 * (i % 2),
      z = i === 2 ? 0.143 : -0.093
    tube(bench, x, 1.014, z, 0.079, 0.26, [0x673c1e, 8, 0, 0.42], 0.078, 16)
    tube(bench, x, 1.171, z, 0.032, 0.06, [0x523220, 8], 0.079, 16)
    tube(bench, x, 1.219, z, 0.038, 0.057, rubber)
    tube(bench, x, 1.041, z, 0.081, 0.101, i === 1 ? [0x946041, 0] : enamel, 0.081, 16)
  }
  const lamp = group(bench, 0.61, 1.984, -0.251)
  rod(lamp, [0, 0.113, -0.305], [0, 0.113, 0.044], 0.024, iron)
  tube(lamp, 0, 0.08, 0, 0.097, 0.103, rubber, 0.152, 18)
  tube(lamp, 0, -0.045, 0, 0.119, 0.157, [0xff2605, -1, -2.36], 0.105, 18)
  tube(lamp, 0, -0.134, 0, 0.124, 0.026, iron, 0.124, 18)
  for (let i = 0; i < 8; i++) {
    const a = (pi * i) / 4
    rod(
      lamp,
      [0.121 * Math.sin(a), 0.04, 0.121 * Math.cos(a)],
      [0.108 * Math.sin(a), -0.14, 0.108 * Math.cos(a)],
      0.006,
      black,
      0.006,
      5,
    )
  }
  // Two sagging lines are tied to the brass hooks above the bench.
  for (const h of [1.48, 2.25]) {
    const y = (x) => h + 0.125 * x * x
    for (const sign of [-1, 1]) {
      const x = 0.07 + sign * 1.19
      rod(bench, [x, y(1), -0.55], [x, y(1), -0.359], 0.014, gold)
      orb(bench, x, y(1), -0.359, 0.028, 0.028, 0.028, gold)
    }
    for (let i = -5; i < 5; i++) {
      const point = (j) => [0.07 + 0.238 * j, y(j * 0.2), -0.371]
      rod(bench, point(i), point(i + 1), 0.006, black, 0.006, 4)
    }
    for (let i = -3; i <= 3; i++) {
      if ((h < 2 && i < 0) || (h > 2 && i === 2)) continue
      const x = 0.07 + 0.318 * i
      const slip = group(bench, x, y((x - 0.07) / 1.19), -0.37)
      slip.rotation.z = 0.073 * Math.sin(6 * x + h)
      box(slip, 0, -0.144, 0, 0.241, 0.296, 0.009, enamel)
      box(slip, 0, -0.139, 0.006, 0.219, 0.254, 0.006, [0xd2c3ad, i === 1 ? 9 : 19])
      box(slip, 0, 0, 0.013, 0.028, 0.092, 0.03, oak)
    }
  }
  const x = bench.position.x - 0.589,
    z = bench.position.z - 0.061,
    y = bench.position.y + 0.954
  const sheet = patch(world.scene, black, 14, 9, (u, v) => [
    x - (u - 0.5) * 0.566,
    y + 0.012 * Math.pow(2 * u - 1, 4),
    z + (v - 0.5) * 0.446,
    u,
    v,
  ])
  sheet.visible = false
  const amount = { value: 0 }
  sheet.material = new ShaderMaterial({
    uniforms: {
      amount,
      empty: uniforms.press,
      visitor: uniforms.proof,
      light: uniforms.beam,
      power: uniforms.power,
    },
    vertexShader: `varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `
    varying vec2 st;
    uniform sampler2D empty,visitor;
    uniform float amount,light,power;
    void main(){
      vec2 uv=1.074*(st-.5)+.5;
      float edge=step(.5,max(abs(uv.x-.5),abs(uv.y-.5)));
      float stain=.13*sin(uv.y*8.+uv.x*3.)+.09*cos(uv.x*14.+uv.y*7.);
      float exposed=smoothstep(.04,.87,amount+stain*amount);
      float changed=smoothstep(.72,1.0,amount);
      vec3 ink=mix(texture2D(empty,uv).rgb,texture2D(visitor,uv).rgb,changed);
      float silver=mix(.92,clamp(dot(ink,vec3(.39,.5,.11))*1.41,.016,1.),exposed*(1.-edge));
      vec3 lamp=vec3(.25,.25,.3)+vec3(.58,.095,.044)*min(1.,power*5.)+vec3(.38,.47,.45)*light;
      gl_FragColor=vec4(lamp*silver,1.);
    }`,
  })
  const press = world.items.find((a) => a.hide === 'wardrobe' && a.x === 6.2)
  const item = world.add('develop', x, y, z, { block: bench.userData.collider, range: 1.88 })
  let active = false,
    complete = false,
    gap = 0
  function close() {
    if (gap) press.openGap(0)
    gap = 0
    active = false
    amount.value = complete ? 1 : 0
  }
  world.tray = {
    item,
    sheet,
    get active() {
      return active
    },
    get complete() {
      return complete
    },
    get amount() {
      return amount.value
    },
    reset(developed=false) {
      complete = developed
      close()
    },
    start() {
      if (active || complete) return false
      active = true
      return true
    },
    tick(dt, dark, interrupted) {
      if (!active) return
      if (interrupted) {
        close()
        return
      }
      if (complete) {
        gap += dt
        if (gap >= 3.7) close()
        else press.openGap(0.42 * Math.min(1, gap / 1.94, (3.7 - gap) / 0.41))
      } else if (dark) {
        amount.value = Math.min(1, amount.value + dt / 3.2)
        if (amount.value === 1) {
          complete = true
          gap = 0.001
          return press
        }
      }
    },
  }
}
