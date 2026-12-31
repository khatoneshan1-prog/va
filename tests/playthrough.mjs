import { build } from 'esbuild'
import { readFileSync } from 'node:fs'
// Only the test bundle has direct access to camera placement and simulation time.
await build({
  stdin: {
    contents:
      "import {audioReport} from './audio.js';import {uniforms} from './mesh.js'\n" +
      readFileSync('src/main.js', 'utf8') +
      '\n;\n' +
      readFileSync('tests/walk.js', 'utf8') +
      `
seedOverride=1982;window.qa={
 restart(){reset()}, restore(){reset(read("game"))},
 get data(){return state}, get options(){return prefs}, get lit(){return torch}, get targetObject(){return current},
 run(seed,d=0){seedOverride=seed;difficulty=d;reset()}, get puzzle(){return solution(scenario)},
 save(){checkpoint()},get playing(){return playing()},
 get lighting(){return uniforms},get world(){return world},get player(){return p},get target(){return current?.id},get clock(){return sceneTime},get ai(){return ai},
 set auto(v){prefs.autoTalk=v},
 set captions(v){prefs.subtitles=v},
 stageSet(n){state.base="salon";progress(n)},
 get stage(){return state.stage},get mode(){return mode},
 simulate(d){
   // The road and fade run on a clock independent of dialogue. A chapter
   // seek should advance both. Manual-hold tests use stepScene for elapsed time.
   if(mode==='ending') sceneMotion=d
   sceneTime=d
   frame(last+16)
 },
 // Step game time and the actor rigs together. Draw the last frame at full quality.
 stepScene(n,hz=30){
   const draw=world.draw
   try{
     world.draw=()=>{}
     for(let i=1;i<n;i++)frame(last+1000/hz)
   } finally {world.draw=draw}
   frame(last+1000/hz)
 },
 aim(id,x,y,z,variant){
 let a=world.items.filter(a=>a.id===id&&(!variant||a.item===variant)).sort((a,b)=>Math.hypot(a.x-x,a.z-z)-Math.hypot(b.x-x,b.z-z))[0]
 if(!a)throw Error(id)
 if(world.layout.hit(x,z,y))throw Error('obstruction at '+[x,y,z])
 Object.assign(p,{x,y,z,pitch:Math.atan2(a.y-y-1.6,Math.hypot(a.x-x,a.z-z)),yaw:Math.atan2(a.x-x,z-a.z)})
 eye=1.6;play(.01)
 if(current!==a&&!(id==='entry'&&current?.id==='friend'))throw Error(id+' not targeted, got '+current?.id+' '+$('prompt').textContent)
 },
 use,play,
 get audio(){return audioReport()},
 get shelter(){return hidden?.hide},
 hideAt(index){
   const h=world.items.filter(a=>a.hide)[index]
   const y=h.block.l*3.6
   for(const lateral of [0,.49,-.49,.77,-.77])for(let d=1.26;d>.32;d-=.09){
     const x=h.x+Math.sin(h.yaw)*d+Math.cos(h.yaw)*lateral,z=h.z-Math.cos(h.yaw)*d+Math.sin(h.yaw)*lateral
     if(world.layout.hit(x,z,y,.238)||!world.layout.see({x,y,z},{x:h.x,y,z:h.z},h.block))continue
     try{this.aim(h.id,x,y,z)}catch(e){continue}
     if(current===h){use();return true}
   }
   return false
 },
 finishHide(){entering=hidden?1:0;torchLevel=hidden?0:1;play(.016)},
 languages(index){prefs.lang=index;translate();play(.016)},
 trigger(name){haunt.trigger(name,p,hidden);play(.014)},
 settle(){for(let i=0;i<60;i++)updateObjects(.035);time+=6.4;until=expires=0;subtitleQueue=[];play(.01)},
 get camera(){return world.camera.position.toArray()},
 get cue(){return haunt.active},
 get handle(){return world.handle.visible},
 get curtain(){return world.print.visible},
 get chimes(){return haunt.musicNote},
 get pane(){return world.litWindow.visible},
 advanceCue(seconds){
   for(let i=0;i<Math.round(seconds*40);i++){
     time+=.025
     haunt.tick(.025,time,p,state.stage,film,hidden,0,ai.state,prefs.gentle,torch)
   }
   play(.016)
 },
 get inGlass(){return world.inGlass},
 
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
