import {prefs} from './ui.js'
import {surfaceAt} from './surfaces.js'
// Start offsets in seconds. Clips are cut slightly before the heel transient.
const feet={
 wood:[.986,2.695,4.963],stone:[.154,2.127,3.151,4.32],
 soil:[.21,.927,1.7,2.59,3.52,4.39,5.37],grass:[.16,.77,1.52,2.28,3.11,4.46,5.28],
 wet:[.65,1.49,2.34,3.31,4.17,5.07],gravel:[.245,1.21,2.15,3.095,4.13,5.115]
}
export const library=[...Object.keys(feet),'hinge','iron','house','breath','ghost','night','pulse','membrane','rattle']
let ctx,master,music,fx,exterior,filter,reverb,wind,motor,ambient,rain,breath,hunt,scoreBus,ready
let score=0,heart=0,buffers={},previous={},heard=0
let rand=(a,b)=>a+Math.random()*(b-a)
export const audioReport=()=>({decoded:Object.keys(buffers),state:ctx?.state,heard})
function gain(out,v=0){let a=ctx.createGain();a.gain.value=v;a.connect(out);return a}
function fade(node,v,t=.16){node.gain.setTargetAtTime(v,ctx.currentTime,t)}
export function audioSettings(){
 if(!ctx)return
 fade(master,prefs.mute?0:prefs.volume/100,.025)
 fade(music,prefs.music/100,.035);fade(fx,prefs.fx/100,.035)
}
function loop(name,to){
 let src=ctx.createBufferSource();src.buffer=buffers[name];src.loop=true
 src.connect(to);src.start()
}
export function audioStart(){
 try{
 if(ctx){ctx.resume();return ready}
 ctx=new (window.AudioContext||window.webkitAudioContext)()
 ctx.resume()
 let limiter=ctx.createDynamicsCompressor()
 limiter.threshold.value=-10;limiter.ratio.value=7;limiter.connect(ctx.destination)
 master=gain(limiter);music=gain(master);fx=gain(master);audioSettings()
 filter=ctx.createBiquadFilter();filter.frequency.value=18000;filter.connect(fx)
 exterior=gain(filter,1)
 // Stereo room impulse with sparse early reflections and an exponentially damped tail.
 let conv=ctx.createConvolver(),ir=ctx.createBuffer(2,Math.floor(ctx.sampleRate*1.72),ctx.sampleRate)
 for(let channel=0;channel<2;channel++){
 let d=ir.getChannelData(channel)
 for(let i=0;i<d.length;i++){
 let t=i/ctx.sampleRate
 d[i]=t<.025?0:rand(-1,1)*.12*Math.exp(-4.4*t)
 }
 for(let t of [.027,.046,.073,.102])d[Math.floor((t+channel*.003)*ctx.sampleRate)]=.8
 }
 conv.buffer=ir;exterior.connect(conv);reverb=gain(filter,.19);conv.connect(reverb)
 ambient=gain(exterior);rain=gain(exterior);breath=gain(fx);hunt=gain(music);scoreBus=gain(music,1)
 wind=gain(exterior);motor=gain(exterior)
 let hiss=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate),data=hiss.getChannelData(0)
 for(let i=0;i<data.length;i++)data[i]=rand(-1,1)
 buffers.noise=hiss
 let low=ctx.createBiquadFilter();low.frequency.value=860;low.connect(wind);loop('noise',low)
 for(let hz of [41,82.4,124.1,164]){
 let osc=ctx.createOscillator();osc.frequency.value=hz;osc.type='triangle';osc.connect(gain(motor,40/hz));osc.start()
 }
 ready=Promise.all(library.map(async name=>{
 try{
 let response=await fetch('assets/sound/' + name + '.mp3')
 if(!response.ok)throw Error('Missing audio')
 let b=buffers[name]=await ctx.decodeAudioData(await response.arrayBuffer())
 // Avoid clicks at the loop point even when the stream is decoded with padding.
 if(['house','breath','night','pulse'].includes(name)){
 for(let c=0;c<b.numberOfChannels;c++){
 let d=b.getChannelData(c),len=Math.floor(.11*b.sampleRate)
 for(let i=0;i<len;i++){d[i]*=i/len;d[d.length-1-i]*=i/len}
 }
 loop(name,{house:ambient,night:rain,breath,pulse:hunt}[name])
 }
 }catch(e){console.warn('Audio unavailable',name,e)}
 }))
 return ready
 }catch(e){console.warn('Web Audio unavailable',e)}
}
function spatial(pos){
 if(!pos||!ctx.createPanner)return exterior
 let p=ctx.createPanner()
 p.panningModel='equalpower';p.refDistance=1.65;p.rolloffFactor=.88
 p.setPosition(pos.x,pos.y+(pos.ear||0),pos.z);p.connect(exterior)
 return p
}
function clip(name,to,volume,start=0,len=99,rate=1,delay=0){
 let b=buffers[name];if(!b||b.duration<=start)return
 let src=ctx.createBufferSource(),g=gain(to)
 let t=ctx.currentTime+delay,d=Math.min(len,b.duration-start)/rate
 src.buffer=b;src.playbackRate.value=rate
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(volume,t+.008)
 g.gain.setValueAtTime(volume,t+d*.72);g.gain.linearRampToValueAtTime(0,t+d)
 src.connect(g);src.onended=()=>{src.disconnect();g.disconnect()}
 src.start(t,start,Math.min(len,b.duration-start));heard++
}
function impact(to,hz,vol,len,delay=0){
 let o=ctx.createOscillator(),t=ctx.currentTime+delay,g=gain(to)
 o.frequency.setValueAtTime(hz,t);o.frequency.exponentialRampToValueAtTime(hz*.31,t+len)
 g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+.008)
 g.gain.exponentialRampToValueAtTime(.0001,t+len);o.connect(g);o.start(t);o.stop(t+len)
}
export function footstep(pos,who='player',speed=2.7){
 if(!ctx)return
 let k=surfaceAt(pos),offset=feet[k],key=k+who
 let i=previous[key]===undefined?Math.floor(Math.random()*offset.length):(previous[key]+1+Math.floor(Math.random()*(offset.length-1)))%offset.length
 previous[key]=i
 let to=spatial(pos),rate=rand(.89,1.09)*(who==='foe'?.69:who==='friend'?.92:1)
 let level=(speed>3?1.13:speed<1.6?.38:.82)*rand(.84,1.12)
 clip(k,to,level*{wood:.48,grass:2.1,stone:2.6,gravel:.73,wet:1,soil:6.3}[k],offset[i],k==='wood'?.96:.56,rate)
 impact(to,who==='foe'?78:rand(106,141),level*(who==='foe'?.44:.077),.146)
 if(k==='wood'&&Math.random()<.34)clip('wood',to,.62,5.26,1.27,rand(.65,1.11),.097)
}
// The little brass bird plays a five-note phrase. The sixth note comes from behind the listener.
export function chime(pos,note){
 if(!ctx)return
 const to=spatial(pos),hz=[659.25,783.99,987.77,880,783.99,622.25][note]
 for(const [multiple,amplitude,decay] of [[1,.093,1.52],[2.012,.037,.82],[4.13,.016,.42]]){
   const o=ctx.createOscillator(),t=ctx.currentTime,g=gain(to)
   o.frequency.value=hz*multiple
   g.gain.setValueAtTime(.0001,t)
   g.gain.linearRampToValueAtTime(amplitude,t+.004)
   g.gain.exponentialRampToValueAtTime(.0001,t+decay)
   o.connect(g);o.onended=()=>{o.disconnect();g.disconnect()}
   o.start(t);o.stop(t+decay)
 }
}
export function sound(k,pos){
 if(!ctx)return
 let to=spatial(pos),r=rand(.82,1.13)
 switch(k){
 case 'projector':
 for(let j=0;j<4;j++){
   impact(to,188,.053,.051,j*.108)
   clip('hinge',to,.074,.42,.089,1.6,j*.108)
 }
 break
 case 'hiss':clip('ghost',to,.84,0,3.3,r);break
 case 'ghost':clip('ghost',to,.79,3.2,4.2,r);break
 case 'snarl':clip('rattle',to,1.07,.11,3.83,r);break
 case 'scream':clip('rattle',to,1.15,4.27,4,r);break
 case 'inhale':clip('breath',to,.82,rand(.12,3),2.1,.71);break
 case 'knock':for(let delay of [0,.31,.93]){clip('wood',to,.75,.99,.49,.79,delay);impact(to,134,.32,.26,delay)}break
 case 'door':case 'hinge':case 'creep':
 if(k!=='creep')clip('hinge',to,.75,.24,.68,r)
 clip('wood',to,1.2,5.22,1.46,k==='creep'?.45:r,.135)
 clip('iron',to,.39,.2,1.03,k==='creep'?.43:.77,.08);break
 case 'iron':clip('iron',to,.78,1.45,.95,r);clip('iron',to,.61,.19,1.1,.69,.19);break
 case 'locked':clip('iron',to,.54,1.62,.65,r);impact(to,166,.18,.11);break
 case 'latch':case 'slam':{
 let metal=['vault','gate'].includes(pos?.id)
 clip(metal?'iron':'hinge',to,k==='slam'?1:.45,metal?4.38:5.42,1.85,r)
 impact(to,117,k==='slam'?.44:.18,.42,.1);break}
 case 'static':clip('noise',to,.078,0,.32);break
 default:clip('hinge',to,.31,.427,.25,1.4)
 }
}
export function mix(dt,mode,p,speed,threat,enemy,{hidden=false,hush=false,stress=0}={}){
 if(!ctx)return
 let on=['intro','ending','play','parting','attack'].includes(mode),drive=mode==='intro'||mode==='ending'
 if(p){
 ctx.listener.setPosition(p.x,p.y+1.5,p.z)
 ctx.listener.setOrientation(Math.sin(p.yaw),0,-Math.cos(p.yaw),0,1,0)
 }
 let active=on&&!hush, outside=drive||p?.z>9
 fade(exterior,active?1:0,.085)
 fade(reverb,outside?.034:p?.y<0?.58:.26)
 filter.frequency.setTargetAtTime(hidden?620:drive?2800:17400,ctx.currentTime,.12)
 fade(wind,drive?.14:outside?.054:.014)
 fade(rain,drive?.68:outside?1.62:.125)
 fade(motor,drive?.088:0)
 fade(ambient,!drive&&!threat?1.3:0)
 fade(breath,active?(hidden?.31:speed>3.7?.54:threat?.52:stress*.15):0)
 fade(hunt,active&&threat?.47:0,.38)
 fade(scoreBus,active&&!threat?.39:0,.24)
 if(!active)return
 score-=dt;heart-=dt
 if((threat||hidden||stress>.63)&&heart<=0){
 heart=threat?.49:hidden?.92:.73
 impact(fx,99,.29,.198);impact(fx,71,.18,.166,.175)
 }
 if(!threat&&score<=0){
 let rate=drive?1:rand(.79,1.13)
 score=19/rate+rand(7,enemy?14:28)
 clip('membrane',scoreBus,drive?.54:1,0,19,rate)
 }
}
