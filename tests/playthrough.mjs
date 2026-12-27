import { build } from 'esbuild'
import { readFileSync } from 'node:fs'
// Only the test bundle has direct access to camera placement and simulation time.
await build({
  stdin: {
    contents:
      readFileSync('src/main.js', 'utf8') +
      `
import { audioReport } from './audio.js'
window.qa={
 audioReport,
 get stage(){return state.stage},get mode(){return mode},
 simulate(d){sceneTime=d;frame(performance.now()+16)},
 aim(id,x,y,z,variant){
 let a=world.items.filter(a=>a.id===id&&(!variant||a.item===variant)).sort((a,b)=>Math.hypot(a.x-x,a.z-z)-Math.hypot(b.x-x,b.z-z))[0]
 if(!a)throw Error(id)
 if(world.layout.hit(x,z,y))throw Error('obstruction at '+[x,y,z])
 Object.assign(p,{x,y,z,pitch:Math.atan2(a.y-y-1.6,Math.hypot(a.x-x,a.z-z)),yaw:Math.atan2(a.x-x,z-a.z)})
 eye=1.6;play(.01)
 if(current!==a&&!(id==='entry'&&current?.id==='friend'))throw Error(id+' not targeted, got '+current?.id+' '+$('prompt').textContent)
 },
 use,play,
 film(){film=true;for(let i=0;i<18;i++)record(.09)},
 get hunter(){return ai.state},
 sight(){position(world.foe,p.x,p.y,p.z+.59,Math.PI);ai.tick(5,time,p,false,true,false,state.stage,die)},
 moveEnd(){p.x=0;p.z=24;p.y=0;play(.01)},
 pose(x,y,z,yaw,pitch){Object.assign(p,{x,y,z,yaw,pitch});eye=1.6;play(.012)},
 get objects(){return world.items.map(({x,y,z,id})=>[id,x,y,z])}
}
`,
    resolveDir: 'src',
    loader: 'js',
  },
  bundle: true,
  outfile: '../scratch/qa.js',
  target: 'safari15',
})
