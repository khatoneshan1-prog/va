// A late-seventies saloon. All distances in metres, nose at -Z. The side
// sheets and deck lids share the same stations so the arches can be open.
import * as T from 'three'
import {
  group,
  box as b,
  orb as o,
  rod,
  tube as c,
  ring,
  patch,
  freeze,
  pi,
  uniforms,
} from './mesh.js'
const paint = [0x354e53, -1, 0, 0.54],
  trim = [0xc0c1b6, -1, 0, 0.88],
  rubber = 0x141519,
  liner = 0x242529,
  grain = [0x9b8270, 13],
  hide = [0x62584f, 13],
  burl = [0xa06d49, 2, 0, 0.22],
  dial = [0xf2bc73, -1, 0.86],
  steel = [0x555d64, -1, 0, 0.8],
  red = [0x991913, -1, 0.33, 0.2],
  amber = [0xec8121, -1, 0.51]
const sin = Math.sin,
  cos = Math.cos,
  abs = Math.abs
const arc = (u) => u * pi * 2
const axle = 1.374
function rim(p, x, y, z, r, h, m) {
  c(p, x, y, z, r, h, m, r, 32).rotation.x = pi / 2
}
function tyre(p, sign, z) {
  const t = group(p, sign * 0.828, 0.345, z)
  t.rotation.y = (sign * pi) / 2
  const profile = [
    [-0.12, 0.189],
    [-0.125, 0.246],
    [-0.107, 0.306],
    [-0.081, 0.339],
    [-0.055, 0.34],
    [-0.048, 0.332],
    [-0.043, 0.34],
    [-0.002, 0.34],
    [0.004, 0.331],
    [0.01, 0.34],
    [0.049, 0.34],
    [0.055, 0.331],
    [0.061, 0.34],
    [0.083, 0.338],
    [0.103, 0.315],
    [0.114, 0.291],
    [0.122, 0.245],
    [0.113, 0.202],
    [0.086, 0.19],
  ]
  patch(t, rubber, 40, profile.length - 1, (u, v, i, j) => {
    let [d, r] = profile[j]
    return [r * cos(arc(u)), r * sin(arc(u)), d]
  })
  for (let r of [0.22, 0.295]) ring(t, 0, 0, 0.115, r, 0.003, 0x353639)
  rim(t, 0, 0, 0, 0.208, 0.188, liner)
  ring(t, 0, 0, 0.11, 0.197, 0.012, trim)
  ring(t, 0, 0, 0.105, 0.177, 0.008, steel)
  rim(t, 0, 0, 0.099, 0.098, 0.039, steel)
  for (let i = 0; i < 13; i++) {
    const a = (i / 13) * 2 * pi
    let spoke = group(t)
    spoke.rotation.z = a
    patch(spoke, trim, 5, 4, (u, v) => [
      (u - 0.5) * (0.042 + 0.006 * v),
      0.072 + 0.119 * v,
      0.111 + 0.01 * sin(pi * u) + 0.004 * sin(v * pi),
    ])
  }
  for (let i = 0; i < 5; i++)
    c(
      t,
      0.063 * sin(i * 1.257),
      0.063 * cos(i * 1.257),
      0.126,
      0.013,
      0.022,
      trim,
      0.013,
      6,
    ).rotation.x = pi / 2
  o(t, 0, 0, 0.128, 0.045, 0.045, 0.017, trim)
  return freeze(t)
}

function glazing() {
  // Rain bead highlights, swept clear in two fan-shaped zones by the wipers.
  return new T.ShaderMaterial({
    transparent: true,
    side: T.DoubleSide,
    depthWrite: false,
    uniforms: {
      cloud: uniforms.sky,
      clock: uniforms.time,
      sweep: { value: 0 },
      drive: uniforms.drive,
    },
    vertexShader: `varying vec3 P,N; varying vec2 U;
 void main(){vec4 w=modelMatrix*vec4(position,1.);P=w.xyz;N=mat3(modelMatrix)*normal;U=uv;
 gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader: `varying vec3 P,N;varying vec2 U;
 uniform sampler2D cloud;uniform float clock,sweep,drive;
 float hash(vec2 p){return fract(sin(dot(mod(p,80.),vec2(71.3,103.1)))*4398.34);}
 void main(){
 vec3 v=normalize(cameraPosition-P),n=normalize(N);
 float f=pow(1.-abs(dot(v,n)),3.);
 vec3 r=reflect(-v,n);
 vec3 c=texture2D(cloud,vec2(.5+atan(r.z,r.x)*.159,.46+.32*r.y)).rgb;
 vec2 p=U*vec2(91.,36.);
 float seed=hash(floor(p));
 p=fract(p)-.5+.33*vec2(sin(seed*52.),cos(seed*12.));
 p.y*=.62;
 float drop=(1.-smoothstep(.045,.15,length(p)))*step(.76,seed);
 float fresh=.55+.45*sin(seed*16.+clock*2.);
 for(int i=0;i<2;i++){
  vec2 q=vec2(U.x*1.765-.142-.778*float(i),U.y*.84);
  float a=atan(q.y,q.x);
  if(a<1.46&&a>.03&&length(q)<.75&&length(q)>.12)fresh*=1.-.94*drive*exp(-abs(sweep-a)*1.74);
 }
 float water=fresh*drop;
 gl_FragColor=vec4(c*.61+vec3(.035,.059,.069)+water*(.14+smoothstep(-.05,.05,p.y)) ,(.27+f*.43)*mix(1.,.34,drive)+water*.63);
 }`,
  })
}
function skin(p, glass, doors) {
  const width = (z) => 0.948 - 0.022 * ((z * z) / 4) - 0.116 * Math.pow(abs(z) / 2.155, 12)
  const belt = (z) => 0.954 + 0.017 * z - 0.082 * Math.pow(abs(z) / 2.155, 6)
  const sill = (z) => 0.231 + Math.max(0, abs(z) - 1.75) * 0.118
  const point = (i, z, v) => {
    const y = sill(z) + (belt(z) - sill(z)) * v
    return [i * (width(z) + 0.032 * sin(pi * v) - 0.054 * (1 - v) ** 6 - 0.022 * v ** 8), y, z]
  }
  for (const i of [-1, 1]) {
    const door = doors[i === 1 ? 1 : 0].panel
    const front = (z) => (z >= -0.946 && z < 0.156 ? door : p)
    const lip = (z) => {
      const d = Math.min(abs(z - axle), abs(z + axle))
      return d > 0.403 ? sill(z) : 0.35 + 0.391 * Math.sqrt(Math.max(0, 1 - (d / 0.403) ** 2))
    }
    for (const [a, d] of [
      [-2.155, -axle - 0.404],
      [-axle - 0.404, -axle + 0.404],
      [-axle + 0.404, -0.946],
      [-0.946, 0.156],
      [0.156, axle - 0.404],
      [axle - 0.404, axle + 0.404],
      [axle + 0.404, 2.155],
    ]) {
      patch(front(a), paint, d - a < 0.1 ? 2 : 24, 14, (u, v) => {
        let z = a + (d - a) * u
        const min = (lip(z) - sill(z)) / (belt(z) - sill(z))
        return point(i, z, min + v * (1 - min))
      })
    }
    for (const z of [-axle, axle]) {
      patch(p, liner, 25, 1, (u, v) => [
        i * (0.933 - 0.34 * v),
        0.35 + 0.394 * sin(u * pi),
        z + 0.402 * cos(u * pi),
      ])
      patch(p, steel, 28, 5, (u, v) => {
        const r = 0.406 + 0.021 * v,
          q = z + r * cos(u * pi)
        return [i * (width(q) + 0.028 + 0.01 * sin(pi * v)), 0.345 + r * sin(u * pi), q]
      })
    }
    for (const level of [0.74, 0.95]) {
      for (const [a, d] of [
        [-2.135, -0.946],
        [-0.946, 0.156],
        [0.156, 2.135],
      ])
        patch(front(a), level > 0.8 ? trim : rubber, 24, 2, (u, v) => {
          let z = a + (d - a) * u
          let q = point(i, z, level + v * 0.026)
          q[0] += i * (0.006 + 0.004 * sin(pi * v))
          return q
        })
    }
    for (const z of [-0.946, 0.156, 1.193]) {
      patch(p, rubber, 1, 16, (u, v) => {
        let depth = z + u * 0.009 + (z > 1 ? 0.134 * (v - 1) : 0.034 * sin(v * pi))
        const y = lip(depth) + v * (belt(depth) - lip(depth))
        const q = point(i, depth, (y - sill(depth)) / (belt(depth) - sill(depth)))
        q[0] += i * 0.002
        return q
      })
    }
    for (const z of [-0.039, 0.935]) {
      o(front(z), i * 0.955, 0.841, z, 0.014, 0.032, 0.118, rubber)
      rod(front(z), [0.987 * i, 0.842, z - 0.092], [0.987 * i, 0.842, z + 0.092], 0.014, trim)
      for (let j of [-1, 1])
        rod(
          front(z),
          [0.985 * i, 0.842, z + j * 0.084],
          [0.922 * i, 0.842, z + j * 0.084],
          0.015,
          trim,
        )
    }
    rod(door, [i * 0.893, 0.935, -0.804], [i * 1.036, 1.036, -0.748], 0.027, steel)
    const mirror = group(door, i * 1.095, 1.046, -0.749)
    mirror.rotation.y = -i * 0.29
    o(mirror, 0, 0, 0, 0.136, 0.083, 0.073, paint, 18)
    o(mirror, 0, 0, 0.044, 0.126, 0.071, 0.037, trim, 18)
    o(mirror, 0, 0, 0.055, 0.113, 0.064, 0.03, [0x85a4ba, -1, 0.13, 0.86], 18)
    // Two side panes, B post, tapered sail and rear quarter vents.
    const side = (u, v) => [
      i * (0.904 - 0.165 * v + 0.015 * sin(pi * v)),
      0.938 + v * 0.615 + 0.027 * u,
      -1.074 + 0.606 * v + u * (2.61 - 1.144 * v),
    ]
    for (const [a, d, parent] of [
      [0.024, 0.491, door],
      [0.491, 1, p],
    ]) {
      const pane = patch(parent, 0, 12, 5, (u, v) => side(a + (d - a) * u, v))
      pane.material = glass
      for (let v of [0, 1]) rod(parent, side(a, v), side(d, v), 0.025, trim)
    }
    for (let u of [0.029, 0.483]) rod(door, side(u, 0), side(u, 1), 0.018, steel)
    for (let [a, d] of [
      [0, 0.029],
      [0.486, 0.526],
      [0.864, 0.877],
      [0.934, 0.999],
    ]) {
      patch(p, paint, 5, 8, (u, v) => {
        const q = side(a + u * (d - a), v)
        q[0] += 0.019 * i
        return q
      })
      for (const at of [a, d]) rod(p, side(at, 0), side(at, 1), 0.018, trim)
    }
  }
  // Crown each panel and roll the last few centimetres into the wings.
  for (const s of [-1, 1]) {
    const edge = s < 0 ? 1.06 : 1.524
    const deck = (u, v) => {
      let a = 2 * u - 1,
        z = s * (edge + (2.155 - edge) * v)
      return [
        a * (width(z) - 0.022),
        belt(z) +
          0.061 * (1 - a ** 6) +
          0.012 * sin(pi * v) +
          0.017 * Math.exp(-((abs(a) - 0.74) ** 2) * 260),
        z,
      ]
    }
    patch(p, paint, 52, 16, deck)
    for (let j of [0.105, 0.895]) {
      patch(p, rubber, 1, 12, (u, v) => {
        let q = deck(j + u * 0.003, v)
        q[1] += 0.002
        return q
      })
    }
    patch(p, paint, 52, 9, (u, v) => {
      const [x, h, z] = deck(u, 1)
      return [x * (1 + 0.024 * sin(pi * v)), 0.267 + (h - 0.267) * v, z + s * 0.038 * sin(pi * v)]
    })
    // Wraparound bumpers with rubber inserts.
    for (let [r, h, m] of [
      [0.091, 0.403, trim],
      [0.097, 0.403, rubber],
    ]) {
      patch(p, m, 40, 8, (u, v) => {
        const x = (u - 0.5) * 1.868,
          k = abs(x / 0.934)
        return [
          x,
          h + (v - 0.5) * (m === trim ? 0.142 : 0.062),
          s * (2.153 + r - 0.207 * k ** 14 - 0.027 * (2 * v - 1) ** 2),
        ]
      })
    }
    for (let i of [-1, 1]) {
      b(p, i * 0.916, 0.409, s * 1.944, 0.074, 0.141, 0.32, trim, 0.034)
      b(p, i * 0.943, 0.409, s * 1.944, 0.037, 0.06, 0.33, rubber, 0.015)
    }
    // Bent glass, perimeter gasket and rake-matched posts.
    const screen = (u, v) => {
      let a = 2 * u - 1
      return [
        a * (0.884 - 0.151 * v),
        (s < 0 ? 0.984 : 1.032) + v * (s < 0 ? 0.572 : 0.55) + 0.016 * (1 - a * a),
        s * (edge - (s < 0 ? 0.594 : 0.525) * v + 0.043 * (1 - a * a)),
      ]
    }
    let panel = patch(p, 0, 22, 6, screen)
    panel.material = glass
    for (let i of [0, 1]) {
      rod(p, screen(i, 0), screen(i, 1), s < 0 ? 0.047 : 0.079, paint)
      patch(p, rubber, 24, 1, (u, v) => {
        let q = screen(u, abs(i - v * 0.034))
        q[2] += s * 0.004
        return q
      })
    }
  }
  patch(p, paint, 24, 20, (u, v) => {
    let x = u * 2 - 1,
      z = v * 2 - 1
    return [
      0.762 * x,
      1.56 + 0.079 * (1 - x ** 6) + 0.034 * (1 - z ** 4) + 0.019 * z,
      0.265 + 0.77 * z,
    ]
  })
  b(p, 0, 0.25, 0, 1.483, 0.078, 4.14, liner, 0.023)
}
function fittings(p) {
  b(p, 0, 0.681, -2.203, 1.612, 0.354, 0.07, trim, 0.034)
  b(p, 0, 0.681, -2.223, 1.576, 0.32, 0.073, rubber, 0.028)
  for (let j = 0; j < 12; j++) b(p, 0, 0.553 + j * 0.023, -2.264, 0.69, 0.006, 0.02, steel)
  for (let i of [-1, 1]) {
    for (let x of [0.491, 0.728]) {
      let r = x < 0.6 ? 0.101 : 0.117
      rim(p, i * x, 0.69, -2.238, r + 0.014, 0.102, liner)
      ring(p, i * x, 0.69, -2.291, r, 0.012, trim)
      o(p, i * x, 0.69, -2.28, r, r, 0.04, [0xbfc6bf, -1, 0.49, 0.28], 20)
      o(p, i * x, 0.69, -2.318, r * 0.47, r * 0.47, 0.019, [0xffd69f, -1, 1.64], 16)
      for (let j = -4; j <= 4; j++) {
        const s = j * 0.02,
          h = Math.sqrt(r * r - s * s)
        rod(
          p,
          [i * x + s, 0.69 - h, -2.311],
          [i * x + s, 0.69 + h, -2.311],
          0.0025,
          [0xffedc9, -1, 0.36],
        )
      }
    }
    b(p, i * 0.697, 0.49, -2.232, 0.196, 0.041, 0.045, amber, 0.013)
    b(p, i * 0.551, 0.698, 2.184, 0.533, 0.192, 0.053, trim, 0.02)
    for (let j = 0; j < 3; j++)
      b(p, i * (0.384 + 0.165 * j), 0.698, 2.205, 0.161, 0.163, 0.034, j === 2 ? amber : red, 0.014)
    for (let j = 0; j < 6; j++) b(p, i * 0.551, 0.634 + j * 0.026, 2.222, 0.49, 0.005, 0.007, liner)
  }
  o(p, 0, 0.693, -2.28, 0.074, 0.074, 0.016, trim)
  o(p, 0, 0.693, -2.29, 0.061, 0.061, 0.013, paint)
  rod(p, [-0.042, 0.69, -2.307], [0, 0.65, -2.307], 0.007, trim)
  rod(p, [0.042, 0.69, -2.307], [0, 0.65, -2.307], 0.007, trim)
  for (const i of [-1, 1]) {
    const h = i < 0 ? 0.42 : 0.698,
      z = i < 0 ? -2.258 : 2.205
    b(p, 0, h, z, 0.48, 0.136, 0.021, rubber, 0.01)
    b(p, 0, h, z + 0.011 * i, 0.454, 0.11, 0.015, [0xbba983, -1, 0.09], 0.007)
    const digits = [63, 7, 0, 91, 63, 63, 7]
    for (let j = 0; j < 7; j++) {
      const x = i * (j - 3) * 0.056
      for (let k = 0; k < 7; k++) {
        if (!(digits[j] & (1 << k))) continue
        const [a, d] = [
          [0, 2],
          [1, 1],
          [1, -1],
          [0, -2],
          [-1, -1],
          [-1, 1],
          [0, 0],
        ][k]
        b(
          p,
          x + i * 0.018 * a,
          h + 0.019 * d,
          z + 0.021 * i,
          a ? 0.006 : 0.035,
          a ? 0.036 : 0.007,
          0.004,
          rubber,
        )
      }
    }
  }
}
function cabin(p, doors) {
  b(p, 0, 0.303, 0, 1.72, 0.068, 2.93, liner, 0.03)
  b(p, 0, 0.785, -0.878, 1.737, 0.41, 0.42, rubber, 0.08)
  b(p, 0, 0.94, -0.871, 1.742, 0.098, 0.47, liner, 0.045)
  b(p, 0, 0.81, -0.656, 1.677, 0.203, 0.076, burl, 0.026)
  b(p, 0, 0.922, -0.644, 1.61, 0.011, 0.035, trim)
  b(p, 0.427, 0.79, -0.608, 0.493, 0.148, 0.019, liner, 0.009)
  b(p, 0.435, 0.832, -0.587, 0.087, 0.017, 0.023, trim)
  b(p, 0, 0.455, 0.014, 0.351, 0.246, 1.62, liner, 0.064)
  c(p, 0, 0.657, -0.282, 0.015, 0.248, steel)
  o(p, 0, 0.792, -0.282, 0.047, 0.051, 0.041, burl)
  o(p, 0, 0.575, -0.282, 0.088, 0.074, 0.103, rubber)
  b(p, 0, 0.763, -0.603, 0.312, 0.206, 0.103, rubber, 0.023)
  b(p, 0, 0.806, -0.546, 0.197, 0.052, 0.026, liner)
  for (let j = 0; j < 19; j++)
    b(p, 0.009 * j - 0.086, 0.808, -0.531, 0.002, j % 3 ? 0.012 : 0.029, 0.003, dial)
  for (let i = -2; i < 3; i++) b(p, i * 0.04, 0.718, -0.536, 0.032, 0.022, 0.03, steel, 0.004)
  b(p, -0.47, 0.954, -0.697, 0.546, 0.253, 0.251, rubber, 0.069)
  for (let i of [-1, 1]) {
    let x = -0.47 + 0.117 * i
    rim(p, x, 0.966, -0.565, 0.111, 0.049, liner)
    ring(p, x, 0.966, -0.535, 0.1, 0.005, trim)
    for (let j = 0; j < 29; j++) {
      const a = 2.24 * (j / 14 - 1)
      rod(
        p,
        [x + 0.087 * sin(a), 0.966 + 0.087 * cos(a), -0.535],
        [x + (j % 4 ? 0.081 : 0.069) * sin(a), 0.966 + (j % 4 ? 0.081 : 0.069) * cos(a), -0.535],
        0.002,
        dial,
      )
    }
    rod(p, [x, 0.966, -0.529], [x - 0.048, 0.966 + 0.055 * i, -0.529], 0.004, [0xea4925, -1, 1.25])
    o(p, x, 0.966, -0.522, 0.012, 0.012, 0.007, steel)
    rim(p, i * 0.128, 0.8, -0.539, 0.022, 0.027, trim)
    for (let j = 0; j < 5; j++)
      b(p, i * 0.76, 0.772 + j * 0.019, -0.603, 0.124, 0.013, 0.046, liner)
    const door = doors[i === 1 ? 1 : 0].panel
    for (const [a, d, parent] of [
      [-0.946, 0.156, door],
      [0.156, 1.445, p],
    ]) {
      b(parent, 0.89 * i, 0.642, (d + a) * 0.5, 0.081, 0.641, d - a, liner, 0.036)
      b(parent, 0.843 * i, 0.809, (d + a) * 0.5, 0.036, 0.093, d - a, burl, 0.016)
    }
    b(door, 0.81 * i, 0.65, -0.26, 0.129, 0.072, 0.69, rubber, 0.035)
    b(door, 0.815 * i, 0.83, -0.208, 0.067, 0.028, 0.138, trim, 0.012)
    rod(p, [i * 0.835, 0.86, 0.206], [i * 0.685, 1.562, 0.271], 0.046, rubber)
    const chair = group(p, i * 0.463, 0.461, 0.11)
    b(chair, 0, 0, 0, 0.616, 0.196, 0.673, hide, 0.087)
    const back = group(chair, 0, 0.409, 0.281)
    back.rotation.x = 0.175
    b(back, 0, 0, 0, 0.592, 0.735, 0.159, grain, 0.074)
    for (let k of [-1, 1]) {
      o(back, k * 0.248, 0.004, -0.046, 0.072, 0.354, 0.078, hide, 14)
      o(chair, k * 0.266, 0.061, 0, 0.063, 0.078, 0.31, hide, 14)
      c(back, k * 0.109, 0.407, 0, 0.012, 0.178, trim)
    }
    for (let k = -3; k <= 3; k++) {
      b(back, k * 0.053, -0.01, -0.081, 0.051, 0.56, 0.037, hide, 0.017)
      b(chair, k * 0.053, 0.097, -0.037, 0.051, 0.038, 0.482, grain, 0.016)
    }
    b(back, 0, 0.535, 0, 0.374, 0.223, 0.149, hide, 0.067)
  }
  b(p, 0, 0.51, 1.024, 1.69, 0.211, 0.641, grain, 0.084)
  b(p, 0, 0.857, 1.321, 1.66, 0.745, 0.228, hide, 0.094).rotation.x = 0.17
  b(p, 0, 1.465, -0.427, 0.358, 0.114, 0.037, rubber, 0.018)
  b(p, 0, 1.465, -0.404, 0.333, 0.092, 0.012, [0x658495, -1, 0.17, 0.89], 0.005)
  c(p, 0, 1.556, -0.426, 0.008, 0.127, steel)
}
export function car(scene) {
  const root = group(scene),
    glass = glazing(),
    shell = group(root)
  const doors = [-1, 1].map((side) => {
    const hinge = group(root, 0.92 * side, 0, -0.946)
    return { hinge, side, panel: group(hinge, -0.92 * side, 0, 0.946) }
  })
  function openDoors(amount, only = 0) {
    for (const { hinge, side } of doors)
      hinge.rotation.y = only && only !== side ? 0 : 1.147 * side * amount
  }
  skin(shell, glass, doors)
  fittings(shell)
  cabin(shell, doors)
  doors.forEach((d) => freeze(d.hinge))
  freeze(shell)
  let wheels = [],
    wipers = []
  for (let i of [-1, 1]) for (let z of [-axle, axle]) wheels.push(tyre(root, i, z))
  const wheel = group(root, -0.469, 0.999, -0.46)
  wheel.rotation.x = -0.38
  ring(wheel, 0, 0, 0, 0.191, 0.018, rubber)
  ring(wheel, 0, 0, 0, 0.193, 0.003, trim)
  for (let i of [-1, 1]) rod(wheel, [0, 0, -0.038], [i * 0.188, 0.014, 0], 0.028, liner, 0.021)
  rod(wheel, [0, 0, -0.024], [0, -0.189, 0], 0.017, steel)
  o(wheel, 0, 0, -0.006, 0.082, 0.062, 0.047, liner, 16)
  ring(wheel, 0, 0, 0.041, 0.025, 0.003, trim)
  freeze(wheel)
  for (let i of [-0.74, 0.038]) {
    let arm = group(root, i, 0.99, -1.128)
    arm.rotation.x = 0.8
    const blade = group(arm)
    rod(blade, [0, 0, 0], [0.44, 0.029, 0], 0.007, steel)
    rod(blade, [0.14, 0.029, 0], [0.741, 0.029, 0], 0.012, rubber)
    wipers.push(freeze(blade))
  }
  function move(t, z, weather = t) {
    const sweep = 0.076 + 1.23 * Math.pow(0.5 - 0.5 * cos(weather * 3.4), 1.37)
    for (const blade of wipers) blade.rotation.z = sweep
    glass.uniforms.sweep.value = sweep
    for (const [j, tire] of wheels.entries()) tire.rotation.z = ((j < 2 ? 1 : -1) * z) / 0.34
    wheel.rotation.z = 0.057 * sin(t * 0.917)
    return Math.floor((weather * 3.4) / pi)
  }
  move(0, 0)
  return { root, wheel, wheels, wipers, move, glass, doors, openDoors }
}

// The car faces back down the road during the final shot.
export function backSeat(foe, x, z, t, dt) {
  foe.root.visible = true
  foe.root.position.set(x - 0.029, -0.377, z - 1.111)
  foe.root.rotation.set(0, 0, 0)
  foe.phase = 0
  foe.animate(t, dt, 0, false, 0, 'passenger')
}
