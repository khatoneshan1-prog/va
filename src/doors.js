// The same two endpoints drive rendering, collision, picking and visibility.
// All coordinates are in metres. The panel rotates around its left edge.
export function setDoor(d, open, who, fast = false) {
  if (open && d.locked) return false
  if (open && d.angle < 0.02) {
    const side = who && ((who.x-d.x)*Math.sin(d.a)+(who.z-d.z)*Math.cos(d.a))
    d.sign = d.id === 'attic' ? 1 : d.id === 'vault' ? -1 : side < 0 ? -1 : 1
  }
  d.open = open
  d.fast = fast
  return true
}

function orient(d) {
  d.leaf.rotation.y = d.sign*d.angle
  if (d.twin) d.twin.rotation.y = -d.leaf.rotation.y
}

const turn = Math.PI / 2
export function restoreDoor(d, open, sign) {
  d.open = open
  d.sign = sign === -1 ? -1 : sign === 1 ? 1 : d.id === 'vault' ? -1 : 1
  d.angle = open ? turn : 0
  d.fast = false
  orient(d)
}

function segment(d, side, angle, t) {
  const x = side*d.w/2
  const length = -side*t*d.w/(d.twin ? 2 : 1)
  const a = d.a-side*d.sign*angle
  return {x:d.x+x*Math.cos(d.a)+length*Math.cos(a),
    z:d.z-x*Math.sin(d.a)-length*Math.sin(a)}
}

export function doorAim(d, side = -1) {
  return {...segment(d,side,d.angle,0.73), y:d.y}
}

const single = [-1], double = [-1,1]
export function doorHit(d,x,z,radius,angle=d.angle) {
  if (Math.abs(d.x-x)>d.w+radius || Math.abs(d.z-z)>d.w+radius) return false
  const reach=radius+.062
  for (const side of d.twin?double:single) {
    const a=segment(d,side,angle,0),b=segment(d,side,angle,1)
    const vx=b.x-a.x,vz=b.z-a.z
    const t=Math.max(0,Math.min(1,((x-a.x)*vx+(z-a.z)*vz)/(vx*vx+vz*vz)))
    if ((x-a.x-t*vx)**2+(z-a.z-t*vz)**2<reach*reach) return true
  }
  return false
}

export function tickDoor(d,dt,bodies) {
  const target=d.open ? turn : 0
  if (d.angle === target) return
  const length=d.fast?.26:d.twin?1.39:d.open?.79:.65
  const delta=Math.sign(target-d.angle)*Math.min(Math.abs(target-d.angle),dt*turn/length)
  const steps=Math.max(1,Math.ceil(Math.abs(delta)*d.w/.054))
  for(let i=0;i<steps;i++){
    const next=i===steps-1 && Math.abs(target-d.angle)<=Math.abs(delta/steps)+1e-8
      ? target : d.angle+delta/steps
    if(bodies.some(p=>p && Math.abs(d.y-1.35-p.y)<1.72 && doorHit(d,p.x,p.z,.232,next))) {
      if(!d.open){d.open=true;d.fast=false}
      break
    }
    d.angle=next
  }
  orient(d)
}
