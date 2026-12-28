import {box as b,orb as o,group,rod,ring,tube as c,freeze,wood,oak,cream,white,iron,gold,glass,black,pi,patch} from './mesh.js'

// Physical props tied to the Nouri family's last screening.
export function relics(w) {
  const {scene,geo,layout}=w
  const brass=[0xca9f65,8,.08,.54], porcelain=[0xe6d6b7,0,0,.8]
  // The hands stick at the time the stream ends. The pendulum keeps swinging.
  const clock=group(geo,2.38,1.97,8.74)
  clock.rotation.y=pi
  b(clock,0,-.214,0,.66,1.57,.156,oak,.037)
  b(clock,0,-.566,.08,.483,.744,.042,black,.018)
  for(let i of [-1,1]){
    c(clock,.315*i,-.308,.094,.035,1.26,wood)
    for(let y of [-.93,.281])c(clock,.315*i,y,.094,.051,.056,brass)
    rod(clock,[i*.13,-.31,.121],[i*.13,-.8,.121],.008,brass)
  }
  for(const [y,width] of [[-1.024,.81],[.43,.72],[.53,.81]]) b(clock,0,y,.048,width,.09,.19,wood,.019)
  c(clock,0,.095,.105,.319,.07,porcelain,.319,32).rotation.x=pi/2
  ring(clock,0,.095,.15,.317,.023,brass)
  for(let j=0;j<12;j++){
    const a=pi*j/6
    b(clock,.253*Math.sin(a),.095+.253*Math.cos(a),.146,.014,.052,.009,black).rotation.z=-a
  }
  rod(clock,[0,.095,.159],[.008,.245,.159],.016,black,.008)
  o(clock,0,.095,.183,.027,.027,.018,brass)
  let hand=group(scene,2.38,2.065,8.574)
  b(hand,0,.111,0,.017,.24,.013,black)
  let weight=group(scene,2.38,1.712,8.59)
  rod(weight,[0,0,0],[0,-.451,0],.014,gold)
  c(weight,0,-.473,0,.116,.061,brass,.116,18).rotation.x=pi/2
  ring(weight,0,-.473,-.031,.076,.008,oak)
  w.clock={hand:freeze(hand),weight:freeze(weight)}
  // The house still has four place settings, but only two cups contain tea.
  for(let side of [-1,1]) for(let row of [-1,1]){
    const q=group(geo,7.84+side*.48,.875,5.31+row*.69)
    q.rotation.y=-side*pi/2
    ring(q,0,0,0,.171,.006,gold).rotation.x=pi/2
    for(let j of [-1,1]){
      b(q,j*.245,-.019,0,.021,.014,.241,iron,.006)
      if(j===1)b(q,.24,-.016,-.126,.034,.014,.135,iron,.005)
      else for(let k=-1;k<=1;k++)b(q,-.245+k*.012,-.015,-.134,.006,.008,.088,iron)
    }
    const cup=group(q,.206,-.024,-.251)
    c(cup,0,.058,0,.071,.112,porcelain,.05,12)
    c(cup,0,.114,0,.063,.002,row===1?0x2d1e18:oak)
    ring(cup,0,.116,0,.069,.004,brass).rotation.x=pi/2
    ring(cup,.074,.061,0,.035,.01,porcelain)
    for(let k=0;k<4;k++) o(q,.111*Math.cos(1.7*k),.003,.094*Math.sin(k*2),.012,.006,.009,oak,5)
  }
  // An old bellows camera and a stack of portrait prints in Davoud's study.
  const bellows=group(geo,-7.97,.855,-6.84)
  bellows.rotation.y=.29
  b(bellows,0,.157,0,.39,.311,.078,wood,.013)
  for(let i=0;i<8;i++){
    const r=.301-.012*i
    b(bellows,0,.155,.037+i*.028,r,r*.79,.04,i%2?black:[0x673932,14],.01)
  }
  for(let i of [-1,1])rod(bellows,[.179*i,.027,0],[.179*i,.027,.319],.012,brass)
  c(bellows,0,.158,.285,.087,.139,brass,.093,18).rotation.x=pi/2
  c(bellows,0,.158,.359,.067,.017,black).rotation.x=pi/2
  o(bellows,0,.158,.369,.05,.05,.013,glass)
  for(let j=0;j<3;j++){
    const q=group(geo,-7.25+j*.084,.852+j*.005,-6.95)
    q.rotation.y=-.3+j*.24
    b(q,0,0,0,.197,.003,.258,white)
    b(q,0,.002,0,.173,.002,.212,[0xdbcdbb,j===2?9:18])
  }
  // Mina's twin room. A wind-up music box with a brass bird and a portrait under the lid.
  const stand=group(geo,7.79,3.6,7.64)
  const block=layout.add(1,7.79,7.64,.98,.69,'low')
  stand.rotation.y=pi
  for(let i of [-1,1])for(let j of [-1,1])c(stand,.389*i,.36,.25*j,.036,.72,wood,.058)
  b(stand,0,.715,0,.98,.093,.69,oak,.014)
  b(stand,0,.84,0,.614,.171,.43,wood,.022)
  b(stand,0,.929,0,.58,.02,.398,brass)
  b(stand,0,.943,0,.494,.018,.319,[0x632828,14])
  b(stand,0,1.133,-.242,.608,.406,.051,wood,.009).rotation.x=-.19
  b(stand,0,1.133,-.212,.507,.334,.021,[0xffeed9,9]).rotation.x=-.19
  b(stand,0,.839,.225,.073,.069,.025,brass,.008)
  const bird=group(scene,7.79,4.567,7.64)
  c(bird,0,.025,0,.079,.047,brass)
  for(let j of [-1,1]){
    rod(bird,[.033*j,.038,0],[.038*j,.123,0],.008,brass)
    o(bird,j*.056,.158,-.013,.028,.053,.099,gold).rotation.x=.29
    o(bird,j*.041,.244,.092,.008,.01,.012,black)
  }
  o(bird,0,.145,0,.067,.076,.101,porcelain)
  o(bird,0,.236,.077,.053,.054,.056,porcelain)
  rod(bird,[0,.227,.11],[0,.211,.185],.027,brass,.002)
  for(let j=-1;j<2;j++)rod(bird,[0,.14,-.066],[j*.05,.217,-.159],.023,brass,.01)
  w.bird=freeze(bird)
  w.add('bird',7.79,4.72,7.64,{block})
  // Old coats, loose sleeves and pegs above a pair of shoes in the upstairs hall.
  const pegs=group(geo,-3.18,3.6,-3.65)
  pegs.rotation.y=pi/2
  b(pegs,0,2.21,0,1.36,.138,.117,oak,.02)
  for(let i of [-1,0,1])rod(pegs,[i*.51,2.18,0],[i*.51,2.26,.153],.02,brass)
  for(let i of [-1,0]){
    const x=i*.51, mat=i?[0x62544b,13]:[0xad9879,12]
    patch(pegs,mat,24,11,(u,v)=>{
      const a=u*pi*2,f=.9+.1*Math.cos(a*7),r=.246-.052*v-.142*Math.pow(v,12)
      return [x+Math.sin(a)*r*f,.71+v*1.52+.046*(1-v)*Math.sin(5*a),.158+r*.42*Math.cos(a)*f]
    })
    for(let j of [-1,1])rod(pegs,[x+j*.127,2.046,.147],[x+j*.215,1.321,.205],.072,mat,.058)
    o(pegs,x,.08,.26,.095,.07,.186,[0x554544,12]).rotation.y=i*.33
  }
  // The empty chair in the newspaper clipping, surrounded by the projectionist's film.
  const chair=group(geo,2.13,-3.6,6.99)
  chair.rotation.y=-1.05
  layout.add(-1,2.13,6.99,.86,.86,'low')
  b(chair,0,.528,0,.658,.109,.613,[0x8c4c48,14],.042)
  for(let i of [-1,1]){
    for(let j of [-1,1])rod(chair,[.29*i,0,j*.252],[.259*i,.493,j*.22],.033,wood,.048)
    rod(chair,[.272*i,.506,-.244],[.291*i,1.362,-.398],.043,wood)
    o(chair,.291*i,1.389,-.398,.064,.071,.064,brass)
  }
  for(let i=-2;i<=2;i++)rod(chair,[i*.09,.53,-.253],[i*.09,1.241,-.38],.019,oak)
  b(chair,0,1.244,-.38,.6,.158,.061,wood,.023)
  for(let j=0;j<46;j++){
    const t=j*.196,x=1.98+Math.cos(t)*(.26+.066*t),z=6.9+Math.sin(t)*(.26+.066*t)
    b(geo,x,-3.579+.001*Math.sin(t*2),z,.154,.007,.039,black).rotation.y=-t-pi/2
  }
  // A contact print glows on the wall as long as the reel runs.
  const print=group(scene,-2.36,-1.92,5.37)
  b(geo,-2.36,-1.92,5.355,2.13,1.82,.044,[0x968b74,0])
  b(print,0,0,.013,2.01,1.71,.017,[0xeed4b5,9,.73])
  w.print=freeze(print)
  w.print.visible=false
}
