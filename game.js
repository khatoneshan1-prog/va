(()=>{var Cl=Math.PI*.506,$i=(i,e,t)=>(e-i.x)*Math.sin(i.a)+(t-i.z)*Math.cos(i.a),ls=(i,e,t)=>(e-i.x)*Math.cos(i.a)-(t-i.z)*Math.sin(i.a);function si(i,e,t,n,r=i.angle){let s=ls(i,e,t)+i.w*.5,o=$i(i,e,t);i.id==="gate"&&(s=Math.min(s,i.w-s));let a=Math.cos(r),l=Math.sin(r),c=i.id==="gate"?i.w*.5:i.w,h=s*a-o*l,u=s*l+o*a,f=Math.max(-h,0,h-c);return f*f+u*u<(n+.078)**2}function Il(i,e){let t=Math.abs(ls(i,e.x,e.z)),n=Math.abs($i(i,e.x,e.z));return Math.abs(e.y-i.block.l*3.6)<.7&&(Math.hypot(Math.max(0,t-i.w*.5),n)<1.9||si(i,e.x,e.z,1.53))}function Rl(i,e){i.angle=e,i.leaf.rotation.y=e,i.twin&&(i.twin.rotation.y=-e)}function Tr(i,e,t=0){i.sign=t||i.defaultSign,i.open=e,i.motion=null,Rl(i,e?i.sign*Cl:0)}function mn(i,e,t,n="hand",r=()=>{}){if(e&&i.locked)return r("locked",i),!1;if(e===i.open)return!1;if(e&&Math.abs(i.angle)<.05){let l=t&&$i(i,t.x,t.z);i.sign=l?Math.sign(l):i.defaultSign,i.id==="attic"&&(i.sign=1)}i.open=e;let s=i.id==="gate"||i.id==="vault"?"iron":"hinge",o=n==="slow"?3.55:n==="slam"?.36:s==="iron"?1.36:.94,a=e?i.sign*Cl:0;return i.motion={from:i.angle,to:a,t:0,duration:Math.max(.26,o*Math.abs(a-i.angle)/Cl),style:n,emit:r},r(n==="slow"?"creep":s,i),!0}function Bh(i,e,t){let n=i.motion;if(!n)return;n.blocked=!1;let{from:r,to:s,style:o,duration:a,emit:l}=n,c=Math.min(1,n.t+e/a),h=o==="slam"?c*c:c*c*(3-2*c),u=r+(s-r)*h,f=Math.max(1,Math.ceil(Math.abs(u-i.angle)*i.w/.045)),p=(u-i.angle)/f;for(let g=0;g<f;g++){let x=i.angle+p;for(let d of t)if(!(!d||Math.abs(d.y-i.block.l*3.6)>.82)&&si(i,d.x,d.z,.235,x)){i.open?n.blocked=!0:mn(i,!0,null,"hand",l);return}Rl(i,x)}n.t=c,c===1&&(i.motion=null,Rl(i,s),i.open||l(o==="slam"?"slam":"latch",i))}function ho(i,e=.84,t=!1){let n=i.id==="gate"?i.w/2:i.w,r=-i.w*.5+n*e*Math.cos(i.angle),s=-n*e*Math.sin(i.angle);return t&&(r=-r),{x:i.x+r*Math.cos(i.a)+s*Math.sin(i.a),z:i.z-r*Math.sin(i.a)+s*Math.cos(i.a),y:i.y-.145}}function zh({x:i,y:e,z:t}){return e<-.1?"stone":t>=21?t>23.1&&t<24.1?"wet":"gravel":t>9?Math.abs(i)>2.12?Math.abs(i)<3.3?"soil":"grass":t>13.4&&t<14.9||t>18.6&&t<19.7?"wet":"stone":Math.abs(i)>3.4&&t>-3&&t<2&&e<6.9?t<-.6&&i<0?"wet":"stone":"wood"}function wd(i){return i>3.1?1.27:i<1.6?.66:.875}function Ar(i,e,t){let n=i.phase||0;return i.phase=n+e/wd(t),Math.floor(i.phase+.5)>Math.floor(n+.5)}var ht=3.6,Er=[{x:1.75,l:-1},{x:-1.75,l:0},{x:1.75,l:1}],Rt=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z,(i.y??0)-(e.y??0)),gn=i=>Math.round(i.y/ht);function uo(i,e,t){for(let n of Er)if(!(Math.abs(i-n.x)>.91||Math.abs(t-(n.l+.5)*ht)>1.9)&&Math.abs(e)<=2.8)return(n.l+(2.8-e)/5.6)*ht;return Math.round(t/ht)*ht}var fo=class{buckets=new Map;walls=[];doors=[];add(e,t,n,r,s,o="wall"){let a={minX:t-r/2,maxX:t+r/2,minZ:n-s/2,maxZ:n+s/2,kind:o,l:e};this.walls.push(a);for(let l=Math.floor(a.minX-.6);l<=Math.floor(a.maxX+.6);l++)for(let c=Math.floor(a.minZ-.6);c<=Math.floor(a.maxZ+.6);c++){let h=e*1e4+(l+40)*100+c;this.buckets.has(h)||this.buckets.set(h,[]),this.buckets.get(h).push(a)}return a}hit(e,t,n,r=.235,s=!1,o=!1){if(Math.abs(e)>14.7||t>28||t<-11)return!0;for(let l of this.doors)if(!(Math.round(n/ht)!==l.block.l||Math.abs(e-l.x)>l.w+.6||Math.abs(t-l.z)>l.w+.6)){if(s&&!l.locked){if(!l.motion&&Math.abs(l.angle)>1.44&&si(l,e,t,r))return l.block;continue}if(si(l,e,t,r))return l.block}let a=this.buckets.get(Math.round(n/ht)*1e4+(Math.floor(e)+40)*100+Math.floor(t));if(!a)return!1;for(let l of a)if(!(l.door||o&&l.kind==="low")&&e>l.minX-r&&e<l.maxX+r&&t>l.minZ-r&&t<l.maxZ+r)return l;return!1}see(e,t,n){let r=Rt(e,t);if(Math.abs(e.y-t.y)>2.2)return!1;for(let s=.08;s<r-.09;s+=.09){let o=s/r,a=this.hit(e.x+(t.x-e.x)*o,e.z+(t.z-e.z)*o,e.y+(t.y-e.y)*o,.02,!1,!0);if(a&&a!==n)return!1}return!0}move(e,t,n){let r=Math.ceil(Math.hypot(t,n)/.055);for(let s=0;s<r;s++)for(let o of["x","z"]){let a=e[o]+(o==="x"?t:n)/r,l=o==="x"?a:e.x,c=o==="z"?a:e.z,h=uo(l,c,e.y);Math.abs(h-e.y)<.22&&!this.hit(l,c,h)&&(e[o]=a,e.y=h)}}path(e,t){let n=gn(e),r=gn(t),s=e,o=[];for(let a of Er)if(Math.abs(e.x-a.x)<.91&&Math.abs(e.z)<2.8&&e.y>a.l*ht&&e.y<(a.l+1)*ht){let l=t.y>e.y;n=a.l+(l?1:0),s={x:a.x,z:l?-3.6:3.6,y:n*ht},o.push(s)}for(;n!==r;){let a=r>n,l=Er.find(f=>f.l===(a?n:n-1));if(!l)return o;let c={x:l.x,z:a?3.6:-3.6,y:n*ht},h=Math.abs(s.x-l.x)<.54&&Math.abs(s.z-c.z)<.83,u=h?[]:this.flat(s,c,n);if(!h&&!u.length&&Rt(s,c)>.53)return o;h||o.push(...u,c),n+=a?1:-1,s={x:l.x,z:-c.z,y:n*ht},o.push(s)}return o.concat(this.flat(s,t,n))}flat(e,t,n){let r=.4,s=n*ht,o=(p,g,x,d)=>({i:p,j:g,x:p*r,z:g*r,y:s,g:x,prev:d,f:x+Math.hypot(p-t.x/r,g-t.z/r)}),a=o(Math.round(e.x/r),Math.round(e.z/r),0,null),l=[a],c=a,h=new Map,u=(p,g)=>!this.hit(p*r,g*r,s,.25,!0)&&Math.abs(uo(p*r,g*r,s)-s)<.12;for(let p=0;l.length&&p<3400;p++){let g=0;for(let m=1;m<l.length;m++)l[m].f<l[g].f&&(g=m);let x=l[g];l[g]=l.at(-1),l.pop();let d=x.i*200+x.j;if(!h.has(d)){if(h.set(d,x.g),x.f-x.g<c.f-c.g&&(c=x),c.f-c.g<.85)break;for(let m=-1;m<=1;m++)for(let S=-1;S<=1;S++){let T=x.i+m,y=x.j+S;!h.has(T*200+y)&&u(T,y)&&(!m||!S||u(T,x.j)&&u(x.i,y))&&l.push(o(T,y,x.g+Math.hypot(m,S),x))}}}let f=[];for(;c&&c.prev;)f.unshift({x:c.x,z:c.z,y:s}),c=c.prev;return f}};/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var cu=0,lc=1,hu=2;var cc=1,uu=2,Jn=3,fi=0,Jt=1,un=2,xi=0,ir=1,hc=2,uc=3,fc=4,fu=5,Ui=100,du=101,pu=102,mu=103,gu=104,xu=200,_u=201,yu=202,vu=203,Oo=204,Bo=205,Mu=206,bu=207,Su=208,wu=209,Tu=210,Au=211,Eu=212,Cu=213,Ru=214,ca=0,ha=1,ua=2,rr=3,fa=4,da=5,pa=6,ma=7,dc=0,Iu=1,Pu=2,_i=0,Lu=1,Du=2,Uu=3,Nu=4,Fu=5,Ou=6,Bu=7;var pc=300,hr=301,ur=302,ga=303,xa=304,Fs=306,zo=1e3,Di=1001,ko=1002,En=1003,zu=1004;var Os=1005;var Vn=1006,_a=1007;var zi=1008;var $n=1009,mc=1010,gc=1011,ki=1012,ya=1013,Vi=1014,Kn=1015,Hi=1016,va=1017,Ma=1018,fr=1020,xc=35902,_c=1021,yc=1022,Rn=1023,vc=1024,Mc=1025,nr=1026,sr=1027,bc=1028,ba=1029,Sc=1030,Sa=1031;var wa=1033,Bs=33776,zs=33777,ks=33778,Vs=33779,Ta=35840,Aa=35841,Ea=35842,Ca=35843,Ra=36196,Ia=37492,Pa=37496,La=37808,Da=37809,Ua=37810,Na=37811,Fa=37812,Oa=37813,Ba=37814,za=37815,ka=37816,Va=37817,Ha=37818,Ga=37819,Wa=37820,Xa=37821,Hs=36492,qa=36494,Ya=36495,wc=36283,Za=36284,Ja=36285,$a=36286;var ms=2300,Vo=2301,Fo=2302,ec=2400,tc=2401,nc=2402;var ku=3200,Vu=3201;var Hu=0,Gu=1,yi="",yn="srgb",or="srgb-linear",gs="linear",yt="srgb";var tr=7680;var ic=519,Wu=512,Xu=513,qu=514,Tc=515,Yu=516,Zu=517,Ju=518,$u=519,rc=35044;var Ac="300 es",qn=2e3,xs=2001,di=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Pl=Math.PI/180,Ho=180/Math.PI;function Gs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(jt[i&255]+jt[i>>8&255]+jt[i>>16&255]+jt[i>>24&255]+"-"+jt[e&255]+jt[e>>8&255]+"-"+jt[e>>16&15|64]+jt[e>>24&255]+"-"+jt[t&63|128]+jt[t>>8&255]+"-"+jt[t>>16&255]+jt[t>>24&255]+jt[n&255]+jt[n>>8&255]+jt[n>>16&255]+jt[n>>24&255]).toLowerCase()}function nt(i,e,t){return Math.max(e,Math.min(t,i))}function Td(i,e){return(i%e+e)%e}function Ll(i,e,t){return(1-t)*i+t*e}function cs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function an(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var mt=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ze=class i{constructor(e,t,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],g=n[8],x=r[0],d=r[3],m=r[6],S=r[1],T=r[4],y=r[7],E=r[2],C=r[5],R=r[8];return s[0]=o*x+a*S+l*E,s[3]=o*d+a*T+l*C,s[6]=o*m+a*y+l*R,s[1]=c*x+h*S+u*E,s[4]=c*d+h*T+u*C,s[7]=c*m+h*y+u*R,s[2]=f*x+p*S+g*E,s[5]=f*d+p*T+g*C,s[8]=f*m+p*y+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*s*h+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*s,p=c*s-o*l,g=t*u+n*f+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(r*c-h*n)*x,e[2]=(a*n-r*o)*x,e[3]=f*x,e[4]=(h*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=p*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Dl.makeScale(e,t)),this}rotate(e){return this.premultiply(Dl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Dl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Dl=new Ze;function Ec(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Vr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ku(){let i=Vr("canvas");return i.style.display="block",i}var kh={};function dr(i){i in kh||(kh[i]=!0,console.warn(i))}function ju(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Qu(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function ef(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Vh=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hh=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ad(){let i={enabled:!0,workingColorSpace:or,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===yt&&(r.r=ui(r.r),r.g=ui(r.g),r.b=ui(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===yt&&(r.r=kr(r.r),r.g=kr(r.g),r.b=kr(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===yi?gs:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[or]:{primaries:e,whitePoint:n,transfer:gs,toXYZ:Vh,fromXYZ:Hh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:yn},outputColorSpaceConfig:{drawingBufferColorSpace:yn}},[yn]:{primaries:e,whitePoint:n,transfer:yt,toXYZ:Vh,fromXYZ:Hh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:yn}}}),i}var ut=Ad();function ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function kr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Cr,Go=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Cr===void 0&&(Cr=Vr("canvas")),Cr.width=e.width,Cr.height=e.height;let n=Cr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Cr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Vr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ui(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ui(t[n]/255)*255):t[n]=ui(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ed=0,_s=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=Gs(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ul(r[o].image)):s.push(Ul(r[o]))}else s=Ul(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Ul(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Go.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Cd=0,ln=class i extends di{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Di,r=Di,s=Vn,o=zi,a=Rn,l=$n,c=i.DEFAULT_ANISOTROPY,h=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=Gs(),this.name="",this.source=new _s(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==pc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zo:e.x=e.x-Math.floor(e.x);break;case Di:e.x=e.x<0?0:1;break;case ko:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zo:e.y=e.y-Math.floor(e.y);break;case Di:e.y=e.y<0?0:1;break;case ko:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=pc;ln.DEFAULT_ANISOTROPY=1;var Tt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],g=l[9],x=l[2],d=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-d)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+d)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,y=(p+1)/2,E=(m+1)/2,C=(h+f)/4,R=(u+x)/4,M=(g+d)/4;return T>y&&T>E?T<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(T),r=C/n,s=R/n):y>E?y<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),n=C/r,s=M/r):E<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),n=R/s,r=M/s),this.set(n,r,s,t),this}let S=Math.sqrt((d-g)*(d-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(d-g)/S,this.y=(u-x)/S,this.z=(f-h)/S,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wo=class extends di{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new ln(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let t=Object.assign({},e.texture.image);return this.texture.source=new _s(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},cn=class extends Wo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ys=class extends ln{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=En,this.minFilter=En,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xo=class extends ln{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=En,this.minFilter=En,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pi=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3],f=s[o+0],p=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==f||c!==p||h!==g){let d=1-a,m=l*f+c*p+h*g+u*x,S=m>=0?1:-1,T=1-m*m;if(T>Number.EPSILON){let E=Math.sqrt(T),C=Math.atan2(E,m*S);d=Math.sin(d*C)/E,a=Math.sin(a*C)/E}let y=a*S;if(l=l*d+f*y,c=c*d+p*y,h=h*d+g*y,u=u*d+x*y,d===1-a){let E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=s[o],f=s[o+1],p=s[o+2],g=s[o+3];return e[t]=a*g+h*u+l*p-c*f,e[t+1]=l*g+h*f+c*u-a*p,e[t+2]=c*g+h*p+a*f-l*u,e[t+3]=h*g-a*u-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(r/2),u=a(s/2),f=l(n/2),p=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"YZX":this._x=f*h*u+c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u-f*p*g;break;case"XZY":this._x=f*h*u-c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-r*a,this._w=o*h-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=r*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),h=2*(a*t-s*r),u=2*(s*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=r+l*u+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Nl.copy(this).projectOnVector(e),this.sub(Nl)}reflect(e){return this.sub(Nl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Nl=new k,Gh=new pi,Ni=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Bn):Bn.fromBufferAttribute(s,o),Bn.applyMatrix4(e.matrixWorld),this.expandByPoint(Bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),po.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),po.copy(n.boundingBox)),po.applyMatrix4(e.matrixWorld),this.union(po)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Bn),Bn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(hs),mo.subVectors(this.max,hs),Rr.subVectors(e.a,hs),Ir.subVectors(e.b,hs),Pr.subVectors(e.c,hs),Ai.subVectors(Ir,Rr),Ei.subVectors(Pr,Ir),Ki.subVectors(Rr,Pr);let t=[0,-Ai.z,Ai.y,0,-Ei.z,Ei.y,0,-Ki.z,Ki.y,Ai.z,0,-Ai.x,Ei.z,0,-Ei.x,Ki.z,0,-Ki.x,-Ai.y,Ai.x,0,-Ei.y,Ei.x,0,-Ki.y,Ki.x,0];return!Fl(t,Rr,Ir,Pr,mo)||(t=[1,0,0,0,1,0,0,0,1],!Fl(t,Rr,Ir,Pr,mo))?!1:(go.crossVectors(Ai,Ei),t=[go.x,go.y,go.z],Fl(t,Rr,Ir,Pr,mo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},oi=[new k,new k,new k,new k,new k,new k,new k,new k],Bn=new k,po=new Ni,Rr=new k,Ir=new k,Pr=new k,Ai=new k,Ei=new k,Ki=new k,hs=new k,mo=new k,go=new k,ji=new k;function Fl(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){ji.fromArray(i,s);let a=r.x*Math.abs(ji.x)+r.y*Math.abs(ji.y)+r.z*Math.abs(ji.z),l=e.dot(ji),c=t.dot(ji),h=n.dot(ji);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Rd=new Ni,us=new k,Ol=new k,Fi=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Rd.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;us.subVectors(e,this.center);let t=us.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(us,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ol.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(us.copy(e.center).add(Ol)),this.expandByPoint(us.copy(e.center).sub(Ol))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ai=new k,Bl=new k,xo=new k,Ci=new k,zl=new k,_o=new k,kl=new k,Hr=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ai.copy(this.origin).addScaledVector(this.direction,t),ai.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Bl.copy(e).add(t).multiplyScalar(.5),xo.copy(t).sub(e).normalize(),Ci.copy(this.origin).sub(Bl);let s=e.distanceTo(t)*.5,o=-this.direction.dot(xo),a=Ci.dot(this.direction),l=-Ci.dot(xo),c=Ci.lengthSq(),h=Math.abs(1-o*o),u,f,p,g;if(h>0)if(u=o*l-a,f=o*a-l,g=s*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,p=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=s,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+c):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+f*(f+2*l)+c);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Bl).addScaledVector(xo,f),p}intersectSphere(e,t){ai.subVectors(e.center,this.origin);let n=ai.dot(this.direction),r=ai.dot(ai)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),h>=0?(s=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ai)!==null}intersectTriangle(e,t,n,r,s){zl.subVectors(t,e),_o.subVectors(n,e),kl.crossVectors(zl,_o);let o=this.direction.dot(kl),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ci.subVectors(this.origin,e);let l=a*this.direction.dot(_o.crossVectors(Ci,_o));if(l<0)return null;let c=a*this.direction.dot(zl.cross(Ci));if(c<0||l+c>o)return null;let h=-a*Ci.dot(kl);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mt=class i{constructor(e,t,n,r,s,o,a,l,c,h,u,f,p,g,x,d){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,h,u,f,p,g,x,d)}set(e,t,n,r,s,o,a,l,c,h,u,f,p,g,x,d){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=p,m[7]=g,m[11]=x,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Lr.setFromMatrixColumn(e,0).length(),s=1/Lr.setFromMatrixColumn(e,1).length(),o=1/Lr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let f=o*h,p=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,p=l*u,g=c*h,x=c*u;t[0]=f+x*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-g,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,p=l*u,g=c*h,x=c*u;t[0]=f-x*a,t[4]=-o*u,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,p=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=g*c-p,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-f*u,t[8]=g*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*u+g,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=o*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Id,e,Pd)}lookAt(e,t,n){let r=this.elements;return xn.subVectors(e,t),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Ri.crossVectors(n,xn),Ri.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Ri.crossVectors(n,xn)),Ri.normalize(),yo.crossVectors(xn,Ri),r[0]=Ri.x,r[4]=yo.x,r[8]=xn.x,r[1]=Ri.y,r[5]=yo.y,r[9]=xn.y,r[2]=Ri.z,r[6]=yo.z,r[10]=xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],g=n[2],x=n[6],d=n[10],m=n[14],S=n[3],T=n[7],y=n[11],E=n[15],C=r[0],R=r[4],M=r[8],v=r[12],_=r[1],A=r[5],L=r[9],U=r[13],P=r[2],V=r[6],F=r[10],W=r[14],H=r[3],te=r[7],ae=r[11],ye=r[15];return s[0]=o*C+a*_+l*P+c*H,s[4]=o*R+a*A+l*V+c*te,s[8]=o*M+a*L+l*F+c*ae,s[12]=o*v+a*U+l*W+c*ye,s[1]=h*C+u*_+f*P+p*H,s[5]=h*R+u*A+f*V+p*te,s[9]=h*M+u*L+f*F+p*ae,s[13]=h*v+u*U+f*W+p*ye,s[2]=g*C+x*_+d*P+m*H,s[6]=g*R+x*A+d*V+m*te,s[10]=g*M+x*L+d*F+m*ae,s[14]=g*v+x*U+d*W+m*ye,s[3]=S*C+T*_+y*P+E*H,s[7]=S*R+T*A+y*V+E*te,s[11]=S*M+T*L+y*F+E*ae,s[15]=S*v+T*U+y*W+E*ye,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],p=e[14],g=e[3],x=e[7],d=e[11],m=e[15];return g*(+s*l*u-r*c*u-s*a*f+n*c*f+r*a*p-n*l*p)+x*(+t*l*p-t*c*f+s*o*f-r*o*p+r*c*h-s*l*h)+d*(+t*c*u-t*a*p-s*o*u+n*o*p+s*a*h-n*c*h)+m*(-r*a*h-t*l*u+t*a*f+r*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],p=e[11],g=e[12],x=e[13],d=e[14],m=e[15],S=u*d*c-x*f*c+x*l*p-a*d*p-u*l*m+a*f*m,T=g*f*c-h*d*c-g*l*p+o*d*p+h*l*m-o*f*m,y=h*x*c-g*u*c+g*a*p-o*x*p-h*a*m+o*u*m,E=g*u*l-h*x*l-g*a*f+o*x*f+h*a*d-o*u*d,C=t*S+n*T+r*y+s*E;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/C;return e[0]=S*R,e[1]=(x*f*s-u*d*s-x*r*p+n*d*p+u*r*m-n*f*m)*R,e[2]=(a*d*s-x*l*s+x*r*c-n*d*c-a*r*m+n*l*m)*R,e[3]=(u*l*s-a*f*s-u*r*c+n*f*c+a*r*p-n*l*p)*R,e[4]=T*R,e[5]=(h*d*s-g*f*s+g*r*p-t*d*p-h*r*m+t*f*m)*R,e[6]=(g*l*s-o*d*s-g*r*c+t*d*c+o*r*m-t*l*m)*R,e[7]=(o*f*s-h*l*s+h*r*c-t*f*c-o*r*p+t*l*p)*R,e[8]=y*R,e[9]=(g*u*s-h*x*s-g*n*p+t*x*p+h*n*m-t*u*m)*R,e[10]=(o*x*s-g*a*s+g*n*c-t*x*c-o*n*m+t*a*m)*R,e[11]=(h*a*s-o*u*s-h*n*c+t*u*c+o*n*p-t*a*p)*R,e[12]=E*R,e[13]=(h*x*r-g*u*r+g*n*f-t*x*f-h*n*d+t*u*d)*R,e[14]=(g*a*r-o*x*r-g*n*l+t*x*l+o*n*d-t*a*d)*R,e[15]=(o*u*r-h*a*r+h*n*l-t*u*l-o*n*f+t*a*f)*R,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+n,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,u=a+a,f=s*c,p=s*h,g=s*u,x=o*h,d=o*u,m=a*u,S=l*c,T=l*h,y=l*u,E=n.x,C=n.y,R=n.z;return r[0]=(1-(x+m))*E,r[1]=(p+y)*E,r[2]=(g-T)*E,r[3]=0,r[4]=(p-y)*C,r[5]=(1-(f+m))*C,r[6]=(d+S)*C,r[7]=0,r[8]=(g+T)*R,r[9]=(d-S)*R,r[10]=(1-(f+x))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Lr.set(r[0],r[1],r[2]).length(),o=Lr.set(r[4],r[5],r[6]).length(),a=Lr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],zn.copy(this);let c=1/s,h=1/o,u=1/a;return zn.elements[0]*=c,zn.elements[1]*=c,zn.elements[2]*=c,zn.elements[4]*=h,zn.elements[5]*=h,zn.elements[6]*=h,zn.elements[8]*=u,zn.elements[9]*=u,zn.elements[10]*=u,t.setFromRotationMatrix(zn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=qn){let l=this.elements,c=2*s/(t-e),h=2*s/(n-r),u=(t+e)/(t-e),f=(n+r)/(n-r),p,g;if(a===qn)p=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===xs)p=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=qn){let l=this.elements,c=1/(t-e),h=1/(n-r),u=1/(o-s),f=(t+e)*c,p=(n+r)*h,g,x;if(a===qn)g=(o+s)*u,x=-2*u;else if(a===xs)g=s*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Lr=new k,zn=new Mt,Id=new k(0,0,0),Pd=new k(1,1,1),Ri=new k,yo=new k,xn=new k,Wh=new Mt,Xh=new pi,Yn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],u=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(nt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Wh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xh.setFromEuler(this),this.setFromQuaternion(Xh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yn.DEFAULT_ORDER="XYZ";var vs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ld=0,qh=new k,Dr=new pi,li=new Mt,vo=new k,fs=new k,Dd=new k,Ud=new pi,Yh=new k(1,0,0),Zh=new k(0,1,0),Jh=new k(0,0,1),$h={type:"added"},Nd={type:"removed"},Ur={type:"childadded",child:null},Vl={type:"childremoved",child:null},hn=class i extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=Gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new Yn,n=new pi,r=new k(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Mt},normalMatrix:{value:new Ze}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Dr.setFromAxisAngle(e,t),this.quaternion.multiply(Dr),this}rotateOnWorldAxis(e,t){return Dr.setFromAxisAngle(e,t),this.quaternion.premultiply(Dr),this}rotateX(e){return this.rotateOnAxis(Yh,e)}rotateY(e){return this.rotateOnAxis(Zh,e)}rotateZ(e){return this.rotateOnAxis(Jh,e)}translateOnAxis(e,t){return qh.copy(e).applyQuaternion(this.quaternion),this.position.add(qh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Yh,e)}translateY(e){return this.translateOnAxis(Zh,e)}translateZ(e){return this.translateOnAxis(Jh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?vo.copy(e):vo.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(fs,vo,this.up):li.lookAt(vo,fs,this.up),this.quaternion.setFromRotationMatrix(li),r&&(li.extractRotation(r.matrixWorld),Dr.setFromRotationMatrix(li),this.quaternion.premultiply(Dr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($h),Ur.child=e,this.dispatchEvent(Ur),Ur.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Nd),Vl.child=e,this.dispatchEvent(Vl),Vl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),li.multiply(e.parent.matrixWorld)),e.applyMatrix4(li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($h),Ur.child=e,this.dispatchEvent(Ur),Ur.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,e,Dd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,Ud,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};hn.DEFAULT_UP=new k(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var kn=new k,ci=new k,Hl=new k,hi=new k,Nr=new k,Fr=new k,Kh=new k,Gl=new k,Wl=new k,Xl=new k,ql=new Tt,Yl=new Tt,Zl=new Tt,Li=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),kn.subVectors(e,t),r.cross(kn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){kn.subVectors(r,t),ci.subVectors(n,t),Hl.subVectors(e,t);let o=kn.dot(kn),a=kn.dot(ci),l=kn.dot(Hl),c=ci.dot(ci),h=ci.dot(Hl),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,p=(c*l-a*h)*f,g=(o*h-a*l)*f;return s.set(1-p-g,g,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,hi.x),l.addScaledVector(o,hi.y),l.addScaledVector(a,hi.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return ql.setScalar(0),Yl.setScalar(0),Zl.setScalar(0),ql.fromBufferAttribute(e,t),Yl.fromBufferAttribute(e,n),Zl.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(ql,s.x),o.addScaledVector(Yl,s.y),o.addScaledVector(Zl,s.z),o}static isFrontFacing(e,t,n,r){return kn.subVectors(n,t),ci.subVectors(e,t),kn.cross(ci).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return kn.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),kn.cross(ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;Nr.subVectors(r,n),Fr.subVectors(s,n),Gl.subVectors(e,n);let l=Nr.dot(Gl),c=Fr.dot(Gl);if(l<=0&&c<=0)return t.copy(n);Wl.subVectors(e,r);let h=Nr.dot(Wl),u=Fr.dot(Wl);if(h>=0&&u<=h)return t.copy(r);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Nr,o);Xl.subVectors(e,s);let p=Nr.dot(Xl),g=Fr.dot(Xl);if(g>=0&&p<=g)return t.copy(s);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Fr,a);let d=h*g-p*u;if(d<=0&&u-h>=0&&p-g>=0)return Kh.subVectors(s,r),a=(u-h)/(u-h+(p-g)),t.copy(r).addScaledVector(Kh,a);let m=1/(d+x+f);return o=x*m,a=f*m,t.copy(n).addScaledVector(Nr,o).addScaledVector(Fr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},tf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},Mo={h:0,s:0,l:0};function Jl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=ut.workingColorSpace){if(e=Td(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Jl(o,s,e+1/3),this.g=Jl(o,s,e),this.b=Jl(o,s,e-1/3)}return ut.toWorkingColorSpace(this,r),this}setStyle(e,t=yn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yn){let n=tf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ui(e.r),this.g=ui(e.g),this.b=ui(e.b),this}copyLinearToSRGB(e){return this.r=kr(e.r),this.g=kr(e.g),this.b=kr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yn){return ut.fromWorkingColorSpace(Qt.copy(this),e),Math.round(nt(Qt.r*255,0,255))*65536+Math.round(nt(Qt.g*255,0,255))*256+Math.round(nt(Qt.b*255,0,255))}getHexString(e=yn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.fromWorkingColorSpace(Qt.copy(this),t);let n=Qt.r,r=Qt.g,s=Qt.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ut.workingColorSpace){return ut.fromWorkingColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=yn){ut.fromWorkingColorSpace(Qt.copy(this),e);let t=Qt.r,n=Qt.g,r=Qt.b;return e!==yn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Ii),this.setHSL(Ii.h+e,Ii.s+t,Ii.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ii),e.getHSL(Mo);let n=Ll(Ii.h,Mo.h,t),r=Ll(Ii.s,Mo.s,t),s=Ll(Ii.l,Mo.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qt=new je;je.NAMES=tf;var Fd=0,mi=class extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=Gs(),this.name="",this.type="Material",this.blending=ir,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oo,this.blendDst=Bo,this.blendEquation=Ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ic,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tr,this.stencilZFail=tr,this.stencilZPass=tr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ir&&(n.blending=this.blending),this.side!==fi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Oo&&(n.blendSrc=this.blendSrc),this.blendDst!==Bo&&(n.blendDst=this.blendDst),this.blendEquation!==Ui&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==rr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ic&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==tr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==tr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==tr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ms=class extends mi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Bt=new k,bo=new mt,Nt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=rc,this.updateRanges=[],this.gpuType=Kn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)bo.fromBufferAttribute(this,t),bo.applyMatrix3(e),this.setXY(t,bo.x,bo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=cs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=an(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=cs(t,this.array)),t}setX(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=cs(t,this.array)),t}setY(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=cs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=cs(t,this.array)),t}setW(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),n=an(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),n=an(n,this.array),r=an(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),n=an(n,this.array),r=an(r,this.array),s=an(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==rc&&(e.usage=this.usage),e}};var bs=class extends Nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ss=class extends Nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var gt=class extends Nt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Od=0,Tn=new Mt,$l=new hn,Or=new k,_n=new Ni,ds=new Ni,Xt=new k,Ft=class i extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=Gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ec(e)?Ss:bs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ze().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Tn.makeRotationFromQuaternion(e),this.applyMatrix4(Tn),this}rotateX(e){return Tn.makeRotationX(e),this.applyMatrix4(Tn),this}rotateY(e){return Tn.makeRotationY(e),this.applyMatrix4(Tn),this}rotateZ(e){return Tn.makeRotationZ(e),this.applyMatrix4(Tn),this}translate(e,t,n){return Tn.makeTranslation(e,t,n),this.applyMatrix4(Tn),this}scale(e,t,n){return Tn.makeScale(e,t,n),this.applyMatrix4(Tn),this}lookAt(e){return $l.lookAt(e),$l.updateMatrix(),this.applyMatrix4($l.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Or).negate(),this.translate(Or.x,Or.y,Or.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new gt(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];_n.setFromBufferAttribute(s),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(_n.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];ds.setFromBufferAttribute(a),this.morphTargetsRelative?(Xt.addVectors(_n.min,ds.min),_n.expandByPoint(Xt),Xt.addVectors(_n.max,ds.max),_n.expandByPoint(Xt)):(_n.expandByPoint(ds.min),_n.expandByPoint(ds.max))}_n.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Xt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Xt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Xt.fromBufferAttribute(a,c),l&&(Or.fromBufferAttribute(e,c),Xt.add(Or)),r=Math.max(r,n.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Nt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let M=0;M<n.count;M++)a[M]=new k,l[M]=new k;let c=new k,h=new k,u=new k,f=new mt,p=new mt,g=new mt,x=new k,d=new k;function m(M,v,_){c.fromBufferAttribute(n,M),h.fromBufferAttribute(n,v),u.fromBufferAttribute(n,_),f.fromBufferAttribute(s,M),p.fromBufferAttribute(s,v),g.fromBufferAttribute(s,_),h.sub(c),u.sub(c),p.sub(f),g.sub(f);let A=1/(p.x*g.y-g.x*p.y);isFinite(A)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(A),d.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(A),a[M].add(x),a[v].add(x),a[_].add(x),l[M].add(d),l[v].add(d),l[_].add(d))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let M=0,v=S.length;M<v;++M){let _=S[M],A=_.start,L=_.count;for(let U=A,P=A+L;U<P;U+=3)m(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let T=new k,y=new k,E=new k,C=new k;function R(M){E.fromBufferAttribute(r,M),C.copy(E);let v=a[M];T.copy(v),T.sub(E.multiplyScalar(E.dot(v))).normalize(),y.crossVectors(C,v);let A=y.dot(l[M])<0?-1:1;o.setXYZW(M,T.x,T.y,T.z,A)}for(let M=0,v=S.length;M<v;++M){let _=S[M],A=_.start,L=_.count;for(let U=A,P=A+L;U<P;U+=3)R(e.getX(U+0)),R(e.getX(U+1)),R(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let r=new k,s=new k,o=new k,a=new k,l=new k,c=new k,h=new k,u=new k;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),x=e.getX(f+1),d=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,d),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,d),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),p=0,g=0;for(let x=0,d=l.length;x<d;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*h;for(let m=0;m<h;m++)f[g++]=c[p++]}return new Nt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=e(f,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},jh=new Mt,Qi=new Hr,So=new Fi,Qh=new k,wo=new k,To=new k,Ao=new k,Kl=new k,Eo=new k,eu=new k,Co=new k,qt=class extends hn{constructor(e=new Ft,t=new Ms){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Eo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(Kl.fromBufferAttribute(u,e),o?Eo.addScaledVector(Kl,h):Eo.addScaledVector(Kl.sub(t),h))}t.add(Eo)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),So.copy(n.boundingSphere),So.applyMatrix4(s),Qi.copy(e.ray).recast(e.near),!(So.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(So,Qh)===null||Qi.origin.distanceToSquared(Qh)>(e.far-e.near)**2))&&(jh.copy(s).invert(),Qi.copy(e.ray).applyMatrix4(jh),!(n.boundingBox!==null&&Qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Qi)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let d=f[g],m=o[d.materialIndex],S=Math.max(d.start,p.start),T=Math.min(a.count,Math.min(d.start+d.count,p.start+p.count));for(let y=S,E=T;y<E;y+=3){let C=a.getX(y),R=a.getX(y+1),M=a.getX(y+2);r=Ro(this,m,e,n,c,h,u,C,R,M),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=d.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let d=g,m=x;d<m;d+=3){let S=a.getX(d),T=a.getX(d+1),y=a.getX(d+2);r=Ro(this,o,e,n,c,h,u,S,T,y),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let d=f[g],m=o[d.materialIndex],S=Math.max(d.start,p.start),T=Math.min(l.count,Math.min(d.start+d.count,p.start+p.count));for(let y=S,E=T;y<E;y+=3){let C=y,R=y+1,M=y+2;r=Ro(this,m,e,n,c,h,u,C,R,M),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=d.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let d=g,m=x;d<m;d+=3){let S=d,T=d+1,y=d+2;r=Ro(this,o,e,n,c,h,u,S,T,y),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}};function Bd(i,e,t,n,r,s,o,a){let l;if(e.side===Jt?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===fi,a),l===null)return null;Co.copy(a),Co.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Co);return c<t.near||c>t.far?null:{distance:c,point:Co.clone(),object:i}}function Ro(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,wo),i.getVertexPosition(l,To),i.getVertexPosition(c,Ao);let h=Bd(i,e,t,n,wo,To,Ao,eu);if(h){let u=new k;Li.getBarycoord(eu,wo,To,Ao,u),r&&(h.uv=Li.getInterpolatedAttribute(r,a,l,c,u,new mt)),s&&(h.uv1=Li.getInterpolatedAttribute(s,a,l,c,u,new mt)),o&&(h.normal=Li.getInterpolatedAttribute(o,a,l,c,u,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new k,materialIndex:0};Li.getNormal(wo,To,Ao,f.normal),h.face=f,h.barycoord=u}return h}var Zn=class i extends Ft{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,p=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(u,2));function g(x,d,m,S,T,y,E,C,R,M,v){let _=y/R,A=E/M,L=y/2,U=E/2,P=C/2,V=R+1,F=M+1,W=0,H=0,te=new k;for(let ae=0;ae<F;ae++){let ye=ae*A-U;for(let Be=0;Be<V;Be++){let it=Be*_-L;te[x]=it*S,te[d]=ye*T,te[m]=P,c.push(te.x,te.y,te.z),te[x]=0,te[d]=0,te[m]=C>0?1:-1,h.push(te.x,te.y,te.z),u.push(Be/R),u.push(1-ae/M),W+=1}}for(let ae=0;ae<M;ae++)for(let ye=0;ye<R;ye++){let Be=f+ye+V*ae,it=f+ye+V*(ae+1),Y=f+(ye+1)+V*(ae+1),ne=f+(ye+1)+V*ae;l.push(Be,it,ne),l.push(it,Y,ne),H+=6}a.addGroup(p,H,v),p+=H,f+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function pr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function en(i){let e={};for(let t=0;t<i.length;t++){let n=pr(i[t]);for(let r in n)e[r]=n[r]}return e}function zd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Cc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var Ka={clone:pr,merge:en},kd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zt=class extends mi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kd,this.fragmentShader=Vd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pr(e.uniforms),this.uniformsGroups=zd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ws=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mt,this.projectionMatrix=new Mt,this.projectionMatrixInverse=new Mt,this.coordinateSystem=qn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Pi=new k,tu=new mt,nu=new mt,zt=class extends ws{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ho*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Pl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ho*2*Math.atan(Math.tan(Pl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z)}getViewSize(e,t){return this.getViewBounds(e,tu,nu),t.subVectors(nu,tu)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Pl*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Br=-90,zr=1,qo=class extends hn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new zt(Br,zr,e,t);r.layers=this.layers,this.add(r);let s=new zt(Br,zr,e,t);s.layers=this.layers,this.add(s);let o=new zt(Br,zr,e,t);o.layers=this.layers,this.add(o);let a=new zt(Br,zr,e,t);a.layers=this.layers,this.add(a);let l=new zt(Br,zr,e,t);l.layers=this.layers,this.add(l);let c=new zt(Br,zr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===qn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===xs)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ts=class extends ln{constructor(e,t,n,r,s,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:hr,super(e,t,n,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Yo=class extends cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ts(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Vn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Zn(5,5,5),s=new Zt({name:"CubemapFromEquirect",uniforms:pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jt,blending:xi});s.uniforms.tEquirect.value=t;let o=new qt(r,s),a=t.minFilter;return t.minFilter===zi&&(t.minFilter=Vn),new qo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}};var As=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var jl=new k,Hd=new k,Gd=new Ze,An=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=jl.subVectors(n,t).cross(Hd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(jl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Gd.getNormalMatrix(e),r=this.coplanarPoint(jl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},er=new Fi,Io=new k,Es=class{constructor(e=new An,t=new An,n=new An,r=new An,s=new An,o=new An){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=qn){let n=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],h=r[5],u=r[6],f=r[7],p=r[8],g=r[9],x=r[10],d=r[11],m=r[12],S=r[13],T=r[14],y=r[15];if(n[0].setComponents(l-s,f-c,d-p,y-m).normalize(),n[1].setComponents(l+s,f+c,d+p,y+m).normalize(),n[2].setComponents(l+o,f+h,d+g,y+S).normalize(),n[3].setComponents(l-o,f-h,d-g,y-S).normalize(),n[4].setComponents(l-a,f-u,d-x,y-T).normalize(),t===qn)n[5].setComponents(l+a,f+u,d+x,y+T).normalize();else if(t===xs)n[5].setComponents(a,u,x,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),er.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),er.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(er)}intersectsSprite(e){return er.center.set(0,0,0),er.radius=.7071067811865476,er.applyMatrix4(e.matrixWorld),this.intersectsSphere(er)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Io.x=r.normal.x>0?e.max.x:e.min.x,Io.y=r.normal.y>0?e.max.y:e.min.y,Io.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Io)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Gr=class extends mi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Zo=new k,Jo=new k,iu=new Mt,ps=new Hr,Po=new Fi,Ql=new k,ru=new k,$o=class extends hn{constructor(e=new Ft,t=new Gr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Zo.fromBufferAttribute(t,r-1),Jo.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Zo.distanceTo(Jo);e.setAttribute("lineDistance",new gt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Po.copy(n.boundingSphere),Po.applyMatrix4(r),Po.radius+=s,e.ray.intersectsSphere(Po)===!1)return;iu.copy(r).invert(),ps.copy(e.ray).applyMatrix4(iu);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=p,d=g-1;x<d;x+=c){let m=h.getX(x),S=h.getX(x+1),T=Lo(this,e,ps,l,m,S);T&&t.push(T)}if(this.isLineLoop){let x=h.getX(g-1),d=h.getX(p),m=Lo(this,e,ps,l,x,d);m&&t.push(m)}}else{let p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=p,d=g-1;x<d;x+=c){let m=Lo(this,e,ps,l,x,x+1);m&&t.push(m)}if(this.isLineLoop){let x=Lo(this,e,ps,l,g-1,p);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Lo(i,e,t,n,r,s){let o=i.geometry.attributes.position;if(Zo.fromBufferAttribute(o,r),Jo.fromBufferAttribute(o,s),t.distanceSqToSegment(Zo,Jo,Ql,ru)>n)return;Ql.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ql);if(!(l<e.near||l>e.far))return{distance:l,point:ru.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}var su=new k,ou=new k,Cs=class extends $o{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)su.fromBufferAttribute(t,r),ou.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+su.distanceTo(ou);e.setAttribute("lineDistance",new gt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Wr=class extends mi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},au=new Mt,sc=new Hr,Do=new Fi,Uo=new k,Rs=class extends hn{constructor(e=new Ft,t=new Wr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Do.copy(n.boundingSphere),Do.applyMatrix4(r),Do.radius+=s,e.ray.intersectsSphere(Do)===!1)return;au.copy(r).invert(),sc.copy(e.ray).applyMatrix4(au);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=f,x=p;g<x;g++){let d=c.getX(g);Uo.fromBufferAttribute(u,d),lu(Uo,d,l,r,e,t,this)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=f,x=p;g<x;g++)Uo.fromBufferAttribute(u,g),lu(Uo,g,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function lu(i,e,t,n,r,s,o){let a=sc.distanceSqToPoint(i);if(a<t){let l=new k;sc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var gi=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}};var ar=class extends ln{constructor(e,t,n,r,s,o,a,l,c,h=nr){if(h!==nr&&h!==sr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===nr&&(n=Vi),n===void 0&&h===sr&&(n=fr),super(null,r,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:En,this.minFilter=l!==void 0?l:En,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var Is=class i extends Ft{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new k,h=new mt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let p=n+u/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new gt(o,3)),this.setAttribute("normal",new gt(a,3)),this.setAttribute("uv",new gt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ps=class i extends Ft{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],f=[],p=[],g=0,x=[],d=n/2,m=0;S(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new gt(u,3)),this.setAttribute("normal",new gt(f,3)),this.setAttribute("uv",new gt(p,2));function S(){let y=new k,E=new k,C=0,R=(t-e)/n;for(let M=0;M<=s;M++){let v=[],_=M/s,A=_*(t-e)+e;for(let L=0;L<=r;L++){let U=L/r,P=U*l+a,V=Math.sin(P),F=Math.cos(P);E.x=A*V,E.y=-_*n+d,E.z=A*F,u.push(E.x,E.y,E.z),y.set(V,R,F).normalize(),f.push(y.x,y.y,y.z),p.push(U,1-_),v.push(g++)}x.push(v)}for(let M=0;M<r;M++)for(let v=0;v<s;v++){let _=x[v][M],A=x[v+1][M],L=x[v+1][M+1],U=x[v][M+1];(e>0||v!==0)&&(h.push(_,A,U),C+=3),(t>0||v!==s-1)&&(h.push(A,L,U),C+=3)}c.addGroup(m,C,0),m+=C}function T(y){let E=g,C=new mt,R=new k,M=0,v=y===!0?e:t,_=y===!0?1:-1;for(let L=1;L<=r;L++)u.push(0,d*_,0),f.push(0,_,0),p.push(.5,.5),g++;let A=g;for(let L=0;L<=r;L++){let P=L/r*l+a,V=Math.cos(P),F=Math.sin(P);R.x=v*F,R.y=d*_,R.z=v*V,u.push(R.x,R.y,R.z),f.push(0,_,0),C.x=V*.5+.5,C.y=F*.5*_+.5,p.push(C.x,C.y),g++}for(let L=0;L<r;L++){let U=E+L,P=A+L;y===!0?h.push(P,P+1,U):h.push(P+1,P,U),M+=3}c.addGroup(m,M,y===!0?1:2),m+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ls=class i extends Ft{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,h=l+1,u=e/a,f=t/l,p=[],g=[],x=[],d=[];for(let m=0;m<h;m++){let S=m*f-o;for(let T=0;T<c;T++){let y=T*u-s;g.push(y,-S,0),x.push(0,0,1),d.push(T/a),d.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<a;S++){let T=S+c*m,y=S+c*(m+1),E=S+1+c*(m+1),C=S+1+c*m;p.push(T,y,C),p.push(y,E,C)}this.setIndex(p),this.setAttribute("position",new gt(g,3)),this.setAttribute("normal",new gt(x,3)),this.setAttribute("uv",new gt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var lr=class i extends Ft{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new k,f=new k,p=[],g=[],x=[],d=[];for(let m=0;m<=n;m++){let S=[],T=m/n,y=0;m===0&&o===0?y=.5/t:m===n&&l===Math.PI&&(y=-.5/t);for(let E=0;E<=t;E++){let C=E/t;u.x=-e*Math.cos(r+C*s)*Math.sin(o+T*a),u.y=e*Math.cos(o+T*a),u.z=e*Math.sin(r+C*s)*Math.sin(o+T*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),d.push(C+y,1-T),S.push(c++)}h.push(S)}for(let m=0;m<n;m++)for(let S=0;S<t;S++){let T=h[m][S+1],y=h[m][S],E=h[m+1][S],C=h[m+1][S+1];(m!==0||o>0)&&p.push(T,y,C),(m!==n-1||l<Math.PI)&&p.push(y,E,C)}this.setIndex(p),this.setAttribute("position",new gt(g,3)),this.setAttribute("normal",new gt(x,3)),this.setAttribute("uv",new gt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ds=class i extends Ft{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],l=[],c=[],h=new k,u=new k,f=new k;for(let p=0;p<=n;p++)for(let g=0;g<=r;g++){let x=g/r*s,d=p/n*Math.PI*2;u.x=(e+t*Math.cos(d))*Math.cos(x),u.y=(e+t*Math.cos(d))*Math.sin(x),u.z=t*Math.sin(d),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/r),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=r;g++){let x=(r+1)*p+g-1,d=(r+1)*(p-1)+g-1,m=(r+1)*(p-1)+g,S=(r+1)*p+g;o.push(x,d,S),o.push(d,m,S)}this.setIndex(o),this.setAttribute("position",new gt(a,3)),this.setAttribute("normal",new gt(l,3)),this.setAttribute("uv",new gt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Xr=class extends mi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ku,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ko=class extends mi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function No(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Wd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var cr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];e:{t:{let o;n:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break t}o=t.length;break n}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},jo=class extends cr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ec,endingEnd:ec}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case tc:s=e,a=2*t-n;break;case nc:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case tc:o=e,l=2*n-t;break;case nc:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(r-t),x=g*g,d=x*g,m=-f*d+2*f*x-f*g,S=(1+f)*d+(-1.5-2*f)*x+(-.5+f)*g+1,T=(-1-p)*d+(1.5+p)*x+.5*g,y=p*d-p*x;for(let E=0;E!==a;++E)s[E]=m*o[h+E]+S*o[c+E]+T*o[l+E]+y*o[u+E];return s}},Qo=class extends cr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(r-t),u=1-h;for(let f=0;f!==a;++f)s[f]=o[c+f]*u+o[l+f]*h;return s}},ea=class extends cr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Cn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=No(t,this.TimeBufferType),this.values=No(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:No(e.times,Array),values:No(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ea(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new jo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ms:t=this.InterpolantFactoryMethodDiscrete;break;case Vo:t=this.InterpolantFactoryMethodLinear;break;case Fo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ms;case this.InterpolantFactoryMethodLinear:return Vo;case this.InterpolantFactoryMethodSmooth:return Fo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&Wd(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Fo,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(r)l=!0;else{let u=a*n,f=u-n,p=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[f+g]||x!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let p=0;p!==n;++p)t[f+p]=t[u+p]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=Vo;var Oi=class extends Cn{constructor(e,t,n){super(e,t,n)}};Oi.prototype.ValueTypeName="bool";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=ms;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var ta=class extends Cn{};ta.prototype.ValueTypeName="color";var na=class extends Cn{};na.prototype.ValueTypeName="number";var ia=class extends cr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let h=c+a;c!==h;c+=4)pi.slerpFlat(s,0,o,c-a,o,c,l);return s}},Us=class extends Cn{InterpolantFactoryMethodLinear(e){return new ia(this.times,this.values,this.getValueSize(),e)}};Us.prototype.ValueTypeName="quaternion";Us.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends Cn{constructor(e,t,n){super(e,t,n)}};Bi.prototype.ValueTypeName="string";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=ms;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var ra=class extends Cn{};ra.prototype.ValueTypeName="vector";var oc={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},sa=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},nf=new sa,qr=class{constructor(e){this.manager=e!==void 0?e:nf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};qr.DEFAULT_MATERIAL_NAME="__DEFAULT";var oa=class extends qr{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=oc.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;let a=Vr("img");function l(){h(),oc.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(u){h(),r&&r(u),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}};var Ns=class extends qr{constructor(e){super(e)}load(e,t,n,r){let s=new ln,o=new oa(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}};var aa=class extends ws{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var la=class extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var Rc="\\[\\]\\.:\\/",Xd=new RegExp("["+Rc+"]","g"),Ic="[^"+Rc+"]",qd="[^"+Rc.replace("\\.","")+"]",Yd=/((?:WC+[\/:])*)/.source.replace("WC",Ic),Zd=/(WCOD+)?/.source.replace("WCOD",qd),Jd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ic),$d=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ic),Kd=new RegExp("^"+Yd+Zd+Jd+$d+"$"),jd=["material","materials","bones","map"],ac=class{constructor(e,t,n){let r=n||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Xd,"")}static parseTrackName(e){let t=Kd.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);jd.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=ac;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var r1=new Float32Array(1);function Pc(i,e,t,n){let r=Qd(n);switch(t){case _c:return i*e;case vc:return i*e;case Mc:return i*e*2;case bc:return i*e/r.components*r.byteLength;case ba:return i*e/r.components*r.byteLength;case Sc:return i*e*2/r.components*r.byteLength;case Sa:return i*e*2/r.components*r.byteLength;case yc:return i*e*3/r.components*r.byteLength;case Rn:return i*e*4/r.components*r.byteLength;case wa:return i*e*4/r.components*r.byteLength;case Bs:case zs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ks:case Vs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Aa:case Ca:return Math.max(i,16)*Math.max(e,8)/4;case Ta:case Ea:return Math.max(i,8)*Math.max(e,8)/2;case Ra:case Ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case La:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Da:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ua:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Na:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Fa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Oa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ba:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case za:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ka:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Va:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ha:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ga:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Wa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Xa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Hs:case qa:case Ya:return Math.ceil(i/4)*Math.ceil(e/4)*16;case wc:case Za:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ja:case $a:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Qd(i){switch(i){case $n:case mc:return{byteLength:1,components:1};case ki:case gc:case Hi:return{byteLength:2,components:1};case va:case Ma:return{byteLength:2,components:4};case Vi:case ya:case Kn:return{byteLength:4,components:1};case xc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="172");/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ef(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function ap(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){let g=u[f],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){let x=u[p];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var lp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,hp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,up=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,mp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,xp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_p=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Mp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,wp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ap=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ep=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Cp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Rp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ip=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Pp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Lp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Dp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Up=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Np=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Op=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bp="gl_FragColor = linearToOutputTexel( gl_FragColor );",zp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Vp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Hp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Gp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Xp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,$p=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,e0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,t0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,n0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,i0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,r0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,s0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,o0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,a0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,l0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,c0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,h0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,u0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,p0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,m0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,g0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,x0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,y0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,v0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,M0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,b0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,w0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,A0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,E0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,I0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,P0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,L0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,D0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,U0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,N0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,F0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,O0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,B0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,z0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,k0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,V0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,H0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,G0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,W0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,X0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,q0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Y0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Z0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,J0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,K0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,j0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Q0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,em=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,tm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,nm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,om=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,am=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,pm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,mm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,gm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_m=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ym=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,vm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Mm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,bm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Am=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Em=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Cm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Rm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Im=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Pm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Lm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Um=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Nm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Fm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Om=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Bm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,zm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,km=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ke={alphahash_fragment:lp,alphahash_pars_fragment:cp,alphamap_fragment:hp,alphamap_pars_fragment:up,alphatest_fragment:fp,alphatest_pars_fragment:dp,aomap_fragment:pp,aomap_pars_fragment:mp,batching_pars_vertex:gp,batching_vertex:xp,begin_vertex:_p,beginnormal_vertex:yp,bsdfs:vp,iridescence_fragment:Mp,bumpmap_pars_fragment:bp,clipping_planes_fragment:Sp,clipping_planes_pars_fragment:wp,clipping_planes_pars_vertex:Tp,clipping_planes_vertex:Ap,color_fragment:Ep,color_pars_fragment:Cp,color_pars_vertex:Rp,color_vertex:Ip,common:Pp,cube_uv_reflection_fragment:Lp,defaultnormal_vertex:Dp,displacementmap_pars_vertex:Up,displacementmap_vertex:Np,emissivemap_fragment:Fp,emissivemap_pars_fragment:Op,colorspace_fragment:Bp,colorspace_pars_fragment:zp,envmap_fragment:kp,envmap_common_pars_fragment:Vp,envmap_pars_fragment:Hp,envmap_pars_vertex:Gp,envmap_physical_pars_fragment:e0,envmap_vertex:Wp,fog_vertex:Xp,fog_pars_vertex:qp,fog_fragment:Yp,fog_pars_fragment:Zp,gradientmap_pars_fragment:Jp,lightmap_pars_fragment:$p,lights_lambert_fragment:Kp,lights_lambert_pars_fragment:jp,lights_pars_begin:Qp,lights_toon_fragment:t0,lights_toon_pars_fragment:n0,lights_phong_fragment:i0,lights_phong_pars_fragment:r0,lights_physical_fragment:s0,lights_physical_pars_fragment:o0,lights_fragment_begin:a0,lights_fragment_maps:l0,lights_fragment_end:c0,logdepthbuf_fragment:h0,logdepthbuf_pars_fragment:u0,logdepthbuf_pars_vertex:f0,logdepthbuf_vertex:d0,map_fragment:p0,map_pars_fragment:m0,map_particle_fragment:g0,map_particle_pars_fragment:x0,metalnessmap_fragment:_0,metalnessmap_pars_fragment:y0,morphinstance_vertex:v0,morphcolor_vertex:M0,morphnormal_vertex:b0,morphtarget_pars_vertex:S0,morphtarget_vertex:w0,normal_fragment_begin:T0,normal_fragment_maps:A0,normal_pars_fragment:E0,normal_pars_vertex:C0,normal_vertex:R0,normalmap_pars_fragment:I0,clearcoat_normal_fragment_begin:P0,clearcoat_normal_fragment_maps:L0,clearcoat_pars_fragment:D0,iridescence_pars_fragment:U0,opaque_fragment:N0,packing:F0,premultiplied_alpha_fragment:O0,project_vertex:B0,dithering_fragment:z0,dithering_pars_fragment:k0,roughnessmap_fragment:V0,roughnessmap_pars_fragment:H0,shadowmap_pars_fragment:G0,shadowmap_pars_vertex:W0,shadowmap_vertex:X0,shadowmask_pars_fragment:q0,skinbase_vertex:Y0,skinning_pars_vertex:Z0,skinning_vertex:J0,skinnormal_vertex:$0,specularmap_fragment:K0,specularmap_pars_fragment:j0,tonemapping_fragment:Q0,tonemapping_pars_fragment:em,transmission_fragment:tm,transmission_pars_fragment:nm,uv_pars_fragment:im,uv_pars_vertex:rm,uv_vertex:sm,worldpos_vertex:om,background_vert:am,background_frag:lm,backgroundCube_vert:cm,backgroundCube_frag:hm,cube_vert:um,cube_frag:fm,depth_vert:dm,depth_frag:pm,distanceRGBA_vert:mm,distanceRGBA_frag:gm,equirect_vert:xm,equirect_frag:_m,linedashed_vert:ym,linedashed_frag:vm,meshbasic_vert:Mm,meshbasic_frag:bm,meshlambert_vert:Sm,meshlambert_frag:wm,meshmatcap_vert:Tm,meshmatcap_frag:Am,meshnormal_vert:Em,meshnormal_frag:Cm,meshphong_vert:Rm,meshphong_frag:Im,meshphysical_vert:Pm,meshphysical_frag:Lm,meshtoon_vert:Dm,meshtoon_frag:Um,points_vert:Nm,points_frag:Fm,shadow_vert:Om,shadow_frag:Bm,sprite_vert:zm,sprite_frag:km},ue={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},jn={basic:{uniforms:en([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:en([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new je(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:en([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:en([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:en([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new je(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:en([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:en([ue.points,ue.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:en([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:en([ue.common,ue.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:en([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:en([ue.sprite,ue.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:en([ue.common,ue.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:en([ue.lights,ue.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};jn.physical={uniforms:en([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var ja={r:0,b:0,g:0},mr=new Yn,Vm=new Mt;function Hm(i,e,t,n,r,s,o){let a=new je(0),l=s===!0?0:1,c,h,u=null,f=0,p=null;function g(T){let y=T.isScene===!0?T.background:null;return y&&y.isTexture&&(y=(T.backgroundBlurriness>0?t:e).get(y)),y}function x(T){let y=!1,E=g(T);E===null?m(a,l):E&&E.isColor&&(m(E,1),y=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function d(T,y){let E=g(y);E&&(E.isCubeTexture||E.mapping===Fs)?(h===void 0&&(h=new qt(new Zn(1,1,1),new Zt({name:"BackgroundCubeMaterial",uniforms:pr(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,R,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),mr.copy(y.backgroundRotation),mr.x*=-1,mr.y*=-1,mr.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(mr.y*=-1,mr.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Vm.makeRotationFromEuler(mr)),h.material.toneMapped=ut.getTransfer(E.colorSpace)!==yt,(u!==E||f!==E.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=E,f=E.version,p=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new qt(new Ls(2,2),new Zt({name:"BackgroundMaterial",uniforms:pr(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ut.getTransfer(E.colorSpace)!==yt,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||f!==E.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=E,f=E.version,p=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function m(T,y){T.getRGB(ja,Cc(i)),n.buffers.color.setClear(ja.r,ja.g,ja.b,y,o)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(T,y=1){a.set(T),l=y,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,m(a,l)},render:x,addToRenderList:d,dispose:S}}function Gm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,o=!1;function a(_,A,L,U,P){let V=!1,F=u(U,L,A);s!==F&&(s=F,c(s.object)),V=p(_,U,L,P),V&&g(_,U,L,P),P!==null&&e.update(P,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,y(_,A,L,U),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function u(_,A,L){let U=L.wireframe===!0,P=n[_.id];P===void 0&&(P={},n[_.id]=P);let V=P[A.id];V===void 0&&(V={},P[A.id]=V);let F=V[U];return F===void 0&&(F=f(l()),V[U]=F),F}function f(_){let A=[],L=[],U=[];for(let P=0;P<t;P++)A[P]=0,L[P]=0,U[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:L,attributeDivisors:U,object:_,attributes:{},index:null}}function p(_,A,L,U){let P=s.attributes,V=A.attributes,F=0,W=L.getAttributes();for(let H in W)if(W[H].location>=0){let ae=P[H],ye=V[H];if(ye===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(ye=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(ye=_.instanceColor)),ae===void 0||ae.attribute!==ye||ye&&ae.data!==ye.data)return!0;F++}return s.attributesNum!==F||s.index!==U}function g(_,A,L,U){let P={},V=A.attributes,F=0,W=L.getAttributes();for(let H in W)if(W[H].location>=0){let ae=V[H];ae===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(ae=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(ae=_.instanceColor));let ye={};ye.attribute=ae,ae&&ae.data&&(ye.data=ae.data),P[H]=ye,F++}s.attributes=P,s.attributesNum=F,s.index=U}function x(){let _=s.newAttributes;for(let A=0,L=_.length;A<L;A++)_[A]=0}function d(_){m(_,0)}function m(_,A){let L=s.newAttributes,U=s.enabledAttributes,P=s.attributeDivisors;L[_]=1,U[_]===0&&(i.enableVertexAttribArray(_),U[_]=1),P[_]!==A&&(i.vertexAttribDivisor(_,A),P[_]=A)}function S(){let _=s.newAttributes,A=s.enabledAttributes;for(let L=0,U=A.length;L<U;L++)A[L]!==_[L]&&(i.disableVertexAttribArray(L),A[L]=0)}function T(_,A,L,U,P,V,F){F===!0?i.vertexAttribIPointer(_,A,L,P,V):i.vertexAttribPointer(_,A,L,U,P,V)}function y(_,A,L,U){x();let P=U.attributes,V=L.getAttributes(),F=A.defaultAttributeValues;for(let W in V){let H=V[W];if(H.location>=0){let te=P[W];if(te===void 0&&(W==="instanceMatrix"&&_.instanceMatrix&&(te=_.instanceMatrix),W==="instanceColor"&&_.instanceColor&&(te=_.instanceColor)),te!==void 0){let ae=te.normalized,ye=te.itemSize,Be=e.get(te);if(Be===void 0)continue;let it=Be.buffer,Y=Be.type,ne=Be.bytesPerElement,ve=Y===i.INT||Y===i.UNSIGNED_INT||te.gpuType===ya;if(te.isInterleavedBufferAttribute){let ce=te.data,ie=ce.stride,Se=te.offset;if(ce.isInstancedInterleavedBuffer){for(let ke=0;ke<H.locationSize;ke++)m(H.location+ke,ce.meshPerAttribute);_.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let ke=0;ke<H.locationSize;ke++)d(H.location+ke);i.bindBuffer(i.ARRAY_BUFFER,it);for(let ke=0;ke<H.locationSize;ke++)T(H.location+ke,ye/H.locationSize,Y,ae,ie*ne,(Se+ye/H.locationSize*ke)*ne,ve)}else{if(te.isInstancedBufferAttribute){for(let ce=0;ce<H.locationSize;ce++)m(H.location+ce,te.meshPerAttribute);_.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ce=0;ce<H.locationSize;ce++)d(H.location+ce);i.bindBuffer(i.ARRAY_BUFFER,it);for(let ce=0;ce<H.locationSize;ce++)T(H.location+ce,ye/H.locationSize,Y,ae,ye*ne,ye/H.locationSize*ce*ne,ve)}}else if(F!==void 0){let ae=F[W];if(ae!==void 0)switch(ae.length){case 2:i.vertexAttrib2fv(H.location,ae);break;case 3:i.vertexAttrib3fv(H.location,ae);break;case 4:i.vertexAttrib4fv(H.location,ae);break;default:i.vertexAttrib1fv(H.location,ae)}}}}S()}function E(){M();for(let _ in n){let A=n[_];for(let L in A){let U=A[L];for(let P in U)h(U[P].object),delete U[P];delete A[L]}delete n[_]}}function C(_){if(n[_.id]===void 0)return;let A=n[_.id];for(let L in A){let U=A[L];for(let P in U)h(U[P].object),delete U[P];delete A[L]}delete n[_.id]}function R(_){for(let A in n){let L=n[A];if(L[_.id]===void 0)continue;let U=L[_.id];for(let P in U)h(U[P].object),delete U[P];delete L[_.id]}}function M(){v(),o=!0,s!==r&&(s=r,c(s.object))}function v(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:M,resetDefaultState:v,dispose:E,releaseStatesOfGeometry:C,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:d,disableUnusedAttributes:S}}function Wm(i,e,t){let n;function r(c){n=c}function s(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,n,1)}function l(c,h,u,f){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Xm(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(R){return!(R!==Rn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let M=R===Hi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==$n&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Kn&&!M)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:S,maxVaryings:T,maxFragmentUniforms:y,vertexTextures:E,maxSamples:C}}function qm(i){let e=this,t=null,n=0,r=!1,s=!1,o=new An,a=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||r;return r=f,n=u.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,x=u.clipIntersection,d=u.clipShadows,m=i.get(u);if(!r||g===null||g.length===0||s&&!d)s?h(null):c();else{let S=s?0:n,T=S*4,y=m.clippingState||null;l.value=y,y=h(g,f,T,p);for(let E=0;E!==T;++E)y[E]=t[E];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,p,g){let x=u!==null?u.length:0,d=null;if(x!==0){if(d=l.value,g!==!0||d===null){let m=p+x*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(d===null||d.length<m)&&(d=new Float32Array(m));for(let T=0,y=p;T!==x;++T,y+=4)o.copy(u[T]).applyMatrix4(S,a),o.normal.toArray(d,y),d[y+3]=o.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,d}}function Ym(i){let e=new WeakMap;function t(o,a){return a===ga?o.mapping=hr:a===xa&&(o.mapping=ur),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ga||a===xa)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Yo(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Zr=4,rf=[.125,.215,.35,.446,.526,.582],_r=20,Lc=new aa,sf=new je,Dc=null,Uc=0,Nc=0,Fc=!1,xr=(1+Math.sqrt(5))/2,Yr=1/xr,of=[new k(-xr,Yr,0),new k(xr,Yr,0),new k(-Yr,0,xr),new k(Yr,0,xr),new k(0,xr,-Yr),new k(0,xr,Yr),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],tl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){Dc=this._renderer.getRenderTarget(),Uc=this._renderer.getActiveCubeFace(),Nc=this._renderer.getActiveMipmapLevel(),Fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Dc,Uc,Nc),this._renderer.xr.enabled=Fc,e.scissorTest=!1,Qa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===hr||e.mapping===ur?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Dc=this._renderer.getRenderTarget(),Uc=this._renderer.getActiveCubeFace(),Nc=this._renderer.getActiveMipmapLevel(),Fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Vn,minFilter:Vn,generateMipmaps:!1,type:Hi,format:Rn,colorSpace:or,depthBuffer:!1},r=af(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=af(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Zm(s)),this._blurMaterial=Jm(s,e,t)}return r}_compileMaterial(e){let t=new qt(this._lodPlanes[0],e);this._renderer.compile(t,Lc)}_sceneToCubeUV(e,t,n,r){let a=new zt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(sf),h.toneMapping=_i,h.autoClear=!1;let p=new Ms({name:"PMREM.Background",side:Jt,depthWrite:!1,depthTest:!1}),g=new qt(new Zn,p),x=!1,d=e.background;d?d.isColor&&(p.color.copy(d),e.background=null,x=!0):(p.color.copy(sf),x=!0);for(let m=0;m<6;m++){let S=m%3;S===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):S===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let T=this._cubeSize;Qa(r,S*T,m>2?T:0,T,T),h.setRenderTarget(r),x&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=d}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===hr||e.mapping===ur;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=cf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lf());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new qt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;Qa(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Lc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=of[(r-s-1)%of.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new qt(this._lodPlanes[r],c),f=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*_r-1),x=s/g,d=isFinite(s)?1+Math.floor(h*x):_r;d>_r&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${_r}`);let m=[],S=0;for(let R=0;R<_r;++R){let M=R/x,v=Math.exp(-M*M/2);m.push(v),R===0?S+=v:R<d&&(S+=2*v)}for(let R=0;R<m.length;R++)m[R]=m[R]/S;f.envMap.value=e.texture,f.samples.value=d,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:T}=this;f.dTheta.value=g,f.mipInt.value=T-n;let y=this._sizeLods[r],E=3*y*(r>T-Zr?r-T+Zr:0),C=4*(this._cubeSize-y);Qa(t,E,C,3*y,2*y),l.setRenderTarget(t),l.render(u,Lc)}};function Zm(i){let e=[],t=[],n=[],r=i,s=i-Zr+1+rf.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>i-Zr?l=rf[o-i+Zr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,d=2,m=1,S=new Float32Array(x*g*p),T=new Float32Array(d*g*p),y=new Float32Array(m*g*p);for(let C=0;C<p;C++){let R=C%3*2/3-1,M=C>2?0:-1,v=[R,M,0,R+2/3,M,0,R+2/3,M+1,0,R,M,0,R+2/3,M+1,0,R,M+1,0];S.set(v,x*g*C),T.set(f,d*g*C);let _=[C,C,C,C,C,C];y.set(_,m*g*C)}let E=new Ft;E.setAttribute("position",new Nt(S,x)),E.setAttribute("uv",new Nt(T,d)),E.setAttribute("faceIndex",new Nt(y,m)),e.push(E),r>Zr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function af(i,e,t){let n=new cn(i,e,t);return n.texture.mapping=Fs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qa(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Jm(i,e,t){let n=new Float32Array(_r),r=new k(0,1,0);return new Zt({name:"SphericalGaussianBlur",defines:{n:_r,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:qc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:xi,depthTest:!1,depthWrite:!1})}function lf(){return new Zt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:xi,depthTest:!1,depthWrite:!1})}function cf(){return new Zt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xi,depthTest:!1,depthWrite:!1})}function qc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function $m(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===ga||l===xa,h=l===hr||l===ur;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new tl(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&r(p)?(t===null&&(t=new tl(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Km(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&dr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function jm(i,e,t,n){let r={},s=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete r[f.id];let p=s.get(f);p&&(e.remove(p),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let p in f)e.update(f[p],i.ARRAY_BUFFER)}function c(u){let f=[],p=u.index,g=u.attributes.position,x=0;if(p!==null){let S=p.array;x=p.version;for(let T=0,y=S.length;T<y;T+=3){let E=S[T+0],C=S[T+1],R=S[T+2];f.push(E,C,C,R,R,E)}}else if(g!==void 0){let S=g.array;x=g.version;for(let T=0,y=S.length/3-1;T<y;T+=3){let E=T+0,C=T+1,R=T+2;f.push(E,C,C,R,R,E)}}else return;let d=new(Ec(f)?Ss:bs)(f,1);d.version=x;let m=s.get(u);m&&e.remove(m),s.set(u,d)}function h(u){let f=s.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Qm(i,e,t){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,p){i.drawElements(n,p,s,f*o),t.update(p,n,1)}function c(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,s,f*o,g),t.update(p,n,g))}function h(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,f,0,g);let d=0;for(let m=0;m<g;m++)d+=p[m];t.update(d,n,1)}function u(f,p,g,x){if(g===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<f.length;m++)c(f[m]/o,p[m],x[m]);else{d.multiDrawElementsInstancedWEBGL(n,p,0,s,f,0,x,0,g);let m=0;for(let S=0;S<g;S++)m+=p[S]*x[S];t.update(m,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function eg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function tg(i,e,t){let n=new WeakMap,r=new Tt;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let v=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",v)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],T=0;p===!0&&(T=1),g===!0&&(T=2),x===!0&&(T=3);let y=a.attributes.position.count*T,E=1;y>e.maxTextureSize&&(E=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let C=new Float32Array(y*E*4*u),R=new ys(C,y,E,u);R.type=Kn,R.needsUpdate=!0;let M=T*4;for(let _=0;_<u;_++){let A=d[_],L=m[_],U=S[_],P=y*E*4*_;for(let V=0;V<A.count;V++){let F=V*M;p===!0&&(r.fromBufferAttribute(A,V),C[P+F+0]=r.x,C[P+F+1]=r.y,C[P+F+2]=r.z,C[P+F+3]=0),g===!0&&(r.fromBufferAttribute(L,V),C[P+F+4]=r.x,C[P+F+5]=r.y,C[P+F+6]=r.z,C[P+F+7]=0),x===!0&&(r.fromBufferAttribute(U,V),C[P+F+8]=r.x,C[P+F+9]=r.y,C[P+F+10]=r.z,C[P+F+11]=U.itemSize===4?r.w:1)}}f={count:u,texture:R,size:new mt(y,E)},n.set(a,f),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function ng(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return u}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var Cf=new ln,hf=new ar(1,1),Rf=new ys,If=new Xo,Pf=new Ts,uf=[],ff=[],df=new Float32Array(16),pf=new Float32Array(9),mf=new Float32Array(4);function $r(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=uf[r];if(s===void 0&&(s=new Float32Array(r),uf[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Vt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function il(i,e){let t=ff[e];t===void 0&&(t=new Int32Array(e),ff[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ig(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2fv(this.addr,e),Vt(t,e)}}function sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;i.uniform3fv(this.addr,e),Vt(t,e)}}function og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4fv(this.addr,e),Vt(t,e)}}function ag(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(kt(t,n))return;mf.set(n),i.uniformMatrix2fv(this.addr,!1,mf),Vt(t,n)}}function lg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(kt(t,n))return;pf.set(n),i.uniformMatrix3fv(this.addr,!1,pf),Vt(t,n)}}function cg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(kt(t,n))return;df.set(n),i.uniformMatrix4fv(this.addr,!1,df),Vt(t,n)}}function hg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ug(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2iv(this.addr,e),Vt(t,e)}}function fg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3iv(this.addr,e),Vt(t,e)}}function dg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4iv(this.addr,e),Vt(t,e)}}function pg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2uiv(this.addr,e),Vt(t,e)}}function gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3uiv(this.addr,e),Vt(t,e)}}function xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4uiv(this.addr,e),Vt(t,e)}}function _g(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(hf.compareFunction=Tc,s=hf):s=Cf,t.setTexture2D(e||s,r)}function yg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||If,r)}function vg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Pf,r)}function Mg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Rf,r)}function bg(i){switch(i){case 5126:return ig;case 35664:return rg;case 35665:return sg;case 35666:return og;case 35674:return ag;case 35675:return lg;case 35676:return cg;case 5124:case 35670:return hg;case 35667:case 35671:return ug;case 35668:case 35672:return fg;case 35669:case 35673:return dg;case 5125:return pg;case 36294:return mg;case 36295:return gg;case 36296:return xg;case 35678:case 36198:case 36298:case 36306:case 35682:return _g;case 35679:case 36299:case 36307:return yg;case 35680:case 36300:case 36308:case 36293:return vg;case 36289:case 36303:case 36311:case 36292:return Mg}}function Sg(i,e){i.uniform1fv(this.addr,e)}function wg(i,e){let t=$r(e,this.size,2);i.uniform2fv(this.addr,t)}function Tg(i,e){let t=$r(e,this.size,3);i.uniform3fv(this.addr,t)}function Ag(i,e){let t=$r(e,this.size,4);i.uniform4fv(this.addr,t)}function Eg(i,e){let t=$r(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Cg(i,e){let t=$r(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Rg(i,e){let t=$r(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ig(i,e){i.uniform1iv(this.addr,e)}function Pg(i,e){i.uniform2iv(this.addr,e)}function Lg(i,e){i.uniform3iv(this.addr,e)}function Dg(i,e){i.uniform4iv(this.addr,e)}function Ug(i,e){i.uniform1uiv(this.addr,e)}function Ng(i,e){i.uniform2uiv(this.addr,e)}function Fg(i,e){i.uniform3uiv(this.addr,e)}function Og(i,e){i.uniform4uiv(this.addr,e)}function Bg(i,e,t){let n=this.cache,r=e.length,s=il(t,r);kt(n,s)||(i.uniform1iv(this.addr,s),Vt(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Cf,s[o])}function zg(i,e,t){let n=this.cache,r=e.length,s=il(t,r);kt(n,s)||(i.uniform1iv(this.addr,s),Vt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||If,s[o])}function kg(i,e,t){let n=this.cache,r=e.length,s=il(t,r);kt(n,s)||(i.uniform1iv(this.addr,s),Vt(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Pf,s[o])}function Vg(i,e,t){let n=this.cache,r=e.length,s=il(t,r);kt(n,s)||(i.uniform1iv(this.addr,s),Vt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Rf,s[o])}function Hg(i){switch(i){case 5126:return Sg;case 35664:return wg;case 35665:return Tg;case 35666:return Ag;case 35674:return Eg;case 35675:return Cg;case 35676:return Rg;case 5124:case 35670:return Ig;case 35667:case 35671:return Pg;case 35668:case 35672:return Lg;case 35669:case 35673:return Dg;case 5125:return Ug;case 36294:return Ng;case 36295:return Fg;case 36296:return Og;case 35678:case 36198:case 36298:case 36306:case 35682:return Bg;case 35679:case 36299:case 36307:return zg;case 35680:case 36300:case 36308:case 36293:return kg;case 36289:case 36303:case 36311:case 36292:return Vg}}var Bc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=bg(t.type)}},zc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Hg(t.type)}},kc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},Oc=/(\w+)(\])?(\[|\.)?/g;function gf(i,e){i.seq.push(e),i.map[e.id]=e}function Gg(i,e,t){let n=i.name,r=n.length;for(Oc.lastIndex=0;;){let s=Oc.exec(n),o=Oc.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){gf(t,c===void 0?new Bc(a,i,e):new zc(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new kc(a),gf(t,u)),t=u}}}var Jr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Gg(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function xf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Wg=37297,Xg=0;function qg(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var _f=new Ze;function Yg(i){ut._getMatrix(_f,ut.workingColorSpace,i);let e=`mat3( ${_f.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(i)){case gs:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function yf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+qg(i.getShaderSource(e),o)}else return r}function Zg(i,e){let t=Yg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Jg(i,e){let t;switch(e){case Lu:t="Linear";break;case Du:t="Reinhard";break;case Uu:t="Cineon";break;case Nu:t="ACESFilmic";break;case Ou:t="AgX";break;case Bu:t="Neutral";break;case Fu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var el=new k;function $g(){ut.getLuminanceCoefficients(el);let i=el.x.toFixed(4),e=el.y.toFixed(4),t=el.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Kg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ws).join(`
`)}function jg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Qg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ws(i){return i!==""}function vf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Mf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ex=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vc(i){return i.replace(ex,nx)}var tx=new Map;function nx(i,e){let t=Ke[e];if(t===void 0){let n=tx.get(e);if(n!==void 0)t=Ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Vc(t)}var ix=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bf(i){return i.replace(ix,rx)}function rx(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Sf(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function sx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===cc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===uu?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Jn&&(e="SHADOWMAP_TYPE_VSM"),e}function ox(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case hr:case ur:e="ENVMAP_TYPE_CUBE";break;case Fs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ax(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ur&&(e="ENVMAP_MODE_REFRACTION"),e}function lx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case dc:e="ENVMAP_BLENDING_MULTIPLY";break;case Iu:e="ENVMAP_BLENDING_MIX";break;case Pu:e="ENVMAP_BLENDING_ADD";break}return e}function cx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function hx(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=sx(t),c=ox(t),h=ax(t),u=lx(t),f=cx(t),p=Kg(t),g=jg(s),x=r.createProgram(),d,m,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ws).join(`
`),d.length>0&&(d+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ws).join(`
`),m.length>0&&(m+=`
`)):(d=[Sf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ws).join(`
`),m=[Sf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_i?"#define TONE_MAPPING":"",t.toneMapping!==_i?Ke.tonemapping_pars_fragment:"",t.toneMapping!==_i?Jg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,Zg("linearToOutputTexel",t.outputColorSpace),$g(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ws).join(`
`)),o=Vc(o),o=vf(o,t),o=Mf(o,t),a=Vc(a),a=vf(a,t),a=Mf(a,t),o=bf(o),a=bf(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,d=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,m=["#define varying in",t.glslVersion===Ac?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ac?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let T=S+d+o,y=S+m+a,E=xf(r,r.VERTEX_SHADER,T),C=xf(r,r.FRAGMENT_SHADER,y);r.attachShader(x,E),r.attachShader(x,C),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function R(A){if(i.debug.checkShaderErrors){let L=r.getProgramInfoLog(x).trim(),U=r.getShaderInfoLog(E).trim(),P=r.getShaderInfoLog(C).trim(),V=!0,F=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,E,C);else{let W=yf(r,E,"vertex"),H=yf(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+L+`
`+W+`
`+H)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(U===""||P==="")&&(F=!1);F&&(A.diagnostics={runnable:V,programLog:L,vertexShader:{log:U,prefix:d},fragmentShader:{log:P,prefix:m}})}r.deleteShader(E),r.deleteShader(C),M=new Jr(r,x),v=Qg(r,x)}let M;this.getUniforms=function(){return M===void 0&&R(this),M};let v;this.getAttributes=function(){return v===void 0&&R(this),v};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(x,Wg)),_},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Xg++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=C,this}var ux=0,Hc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Gc(e),t.set(e,n)),n}},Gc=class{constructor(e){this.id=ux++,this.code=e,this.usedTimes=0}};function fx(i,e,t,n,r,s,o){let a=new vs,l=new Hc,c=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures,p=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return c.add(v),v===0?"uv":`uv${v}`}function d(v,_,A,L,U){let P=L.fog,V=U.geometry,F=v.isMeshStandardMaterial?L.environment:null,W=(v.isMeshStandardMaterial?t:e).get(v.envMap||F),H=W&&W.mapping===Fs?W.image.height:null,te=g[v.type];v.precision!==null&&(p=r.getMaxPrecision(v.precision),p!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",p,"instead."));let ae=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ye=ae!==void 0?ae.length:0,Be=0;V.morphAttributes.position!==void 0&&(Be=1),V.morphAttributes.normal!==void 0&&(Be=2),V.morphAttributes.color!==void 0&&(Be=3);let it,Y,ne,ve;if(te){let _t=jn[te];it=_t.vertexShader,Y=_t.fragmentShader}else it=v.vertexShader,Y=v.fragmentShader,l.update(v),ne=l.getVertexShaderID(v),ve=l.getFragmentShaderID(v);let ce=i.getRenderTarget(),ie=i.state.buffers.depth.getReversed(),Se=U.isInstancedMesh===!0,ke=U.isBatchedMesh===!0,vt=!!v.map,tt=!!v.matcap,Ut=!!W,N=!!v.aoMap,bn=!!v.lightMap,rt=!!v.bumpMap,st=!!v.normalMap,Pe=!!v.displacementMap,St=!!v.emissiveMap,Ie=!!v.metalnessMap,I=!!v.roughnessMap,b=v.anisotropy>0,G=v.clearcoat>0,K=v.dispersion>0,ee=v.iridescence>0,J=v.sheen>0,Re=v.transmission>0,me=b&&!!v.anisotropyMap,be=G&&!!v.clearcoatMap,lt=G&&!!v.clearcoatNormalMap,oe=G&&!!v.clearcoatRoughnessMap,we=ee&&!!v.iridescenceMap,Ne=ee&&!!v.iridescenceThicknessMap,Ve=J&&!!v.sheenColorMap,Te=J&&!!v.sheenRoughnessMap,ot=!!v.specularMap,$e=!!v.specularColorMap,bt=!!v.specularIntensityMap,O=Re&&!!v.transmissionMap,fe=Re&&!!v.thicknessMap,Z=!!v.gradientMap,j=!!v.alphaMap,xe=v.alphaTest>0,ge=!!v.alphaHash,Je=!!v.extensions,Lt=_i;v.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(Lt=i.toneMapping);let Kt={shaderID:te,shaderType:v.type,shaderName:v.name,vertexShader:it,fragmentShader:Y,defines:v.defines,customVertexShaderID:ne,customFragmentShaderID:ve,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:p,batching:ke,batchingColor:ke&&U._colorsTexture!==null,instancing:Se,instancingColor:Se&&U.instanceColor!==null,instancingMorph:Se&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ce===null?i.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:or,alphaToCoverage:!!v.alphaToCoverage,map:vt,matcap:tt,envMap:Ut,envMapMode:Ut&&W.mapping,envMapCubeUVHeight:H,aoMap:N,lightMap:bn,bumpMap:rt,normalMap:st,displacementMap:f&&Pe,emissiveMap:St,normalMapObjectSpace:st&&v.normalMapType===Gu,normalMapTangentSpace:st&&v.normalMapType===Hu,metalnessMap:Ie,roughnessMap:I,anisotropy:b,anisotropyMap:me,clearcoat:G,clearcoatMap:be,clearcoatNormalMap:lt,clearcoatRoughnessMap:oe,dispersion:K,iridescence:ee,iridescenceMap:we,iridescenceThicknessMap:Ne,sheen:J,sheenColorMap:Ve,sheenRoughnessMap:Te,specularMap:ot,specularColorMap:$e,specularIntensityMap:bt,transmission:Re,transmissionMap:O,thicknessMap:fe,gradientMap:Z,opaque:v.transparent===!1&&v.blending===ir&&v.alphaToCoverage===!1,alphaMap:j,alphaTest:xe,alphaHash:ge,combine:v.combine,mapUv:vt&&x(v.map.channel),aoMapUv:N&&x(v.aoMap.channel),lightMapUv:bn&&x(v.lightMap.channel),bumpMapUv:rt&&x(v.bumpMap.channel),normalMapUv:st&&x(v.normalMap.channel),displacementMapUv:Pe&&x(v.displacementMap.channel),emissiveMapUv:St&&x(v.emissiveMap.channel),metalnessMapUv:Ie&&x(v.metalnessMap.channel),roughnessMapUv:I&&x(v.roughnessMap.channel),anisotropyMapUv:me&&x(v.anisotropyMap.channel),clearcoatMapUv:be&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:lt&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:Ne&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ve&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:Te&&x(v.sheenRoughnessMap.channel),specularMapUv:ot&&x(v.specularMap.channel),specularColorMapUv:$e&&x(v.specularColorMap.channel),specularIntensityMapUv:bt&&x(v.specularIntensityMap.channel),transmissionMapUv:O&&x(v.transmissionMap.channel),thicknessMapUv:fe&&x(v.thicknessMap.channel),alphaMapUv:j&&x(v.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(st||b),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!V.attributes.uv&&(vt||j),fog:!!P,useFog:v.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ie,skinning:U.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:Be,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Lt,decodeVideoTexture:vt&&v.map.isVideoTexture===!0&&ut.getTransfer(v.map.colorSpace)===yt,decodeVideoTextureEmissive:St&&v.emissiveMap.isVideoTexture===!0&&ut.getTransfer(v.emissiveMap.colorSpace)===yt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===un,flipSided:v.side===Jt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Je&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&v.extensions.multiDraw===!0||ke)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Kt.vertexUv1s=c.has(1),Kt.vertexUv2s=c.has(2),Kt.vertexUv3s=c.has(3),c.clear(),Kt}function m(v){let _=[];if(v.shaderID?_.push(v.shaderID):(_.push(v.customVertexShaderID),_.push(v.customFragmentShaderID)),v.defines!==void 0)for(let A in v.defines)_.push(A),_.push(v.defines[A]);return v.isRawShaderMaterial===!1&&(S(_,v),T(_,v),_.push(i.outputColorSpace)),_.push(v.customProgramCacheKey),_.join()}function S(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapCubeUVHeight),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.morphAttributeCount),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbes),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)}function T(v,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),v.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),v.push(a.mask)}function y(v){let _=g[v.type],A;if(_){let L=jn[_];A=Ka.clone(L.uniforms)}else A=v.uniforms;return A}function E(v,_){let A;for(let L=0,U=h.length;L<U;L++){let P=h[L];if(P.cacheKey===_){A=P,++A.usedTimes;break}}return A===void 0&&(A=new hx(i,_,v,s),h.push(A)),A}function C(v){if(--v.usedTimes===0){let _=h.indexOf(v);h[_]=h[h.length-1],h.pop(),v.destroy()}}function R(v){l.remove(v)}function M(){l.dispose()}return{getParameters:d,getProgramCacheKey:m,getUniforms:y,acquireProgram:E,releaseProgram:C,releaseShaderCache:R,programs:h,dispose:M}}function dx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function px(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function wf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Tf(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(u,f,p,g,x,d){let m=i[e];return m===void 0?(m={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:d},i[e]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=p,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=x,m.group=d),e++,m}function a(u,f,p,g,x,d){let m=o(u,f,p,g,x,d);p.transmission>0?n.push(m):p.transparent===!0?r.push(m):t.push(m)}function l(u,f,p,g,x,d){let m=o(u,f,p,g,x,d);p.transmission>0?n.unshift(m):p.transparent===!0?r.unshift(m):t.unshift(m)}function c(u,f){t.length>1&&t.sort(u||px),n.length>1&&n.sort(f||wf),r.length>1&&r.sort(f||wf)}function h(){for(let u=e,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function mx(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new Tf,i.set(n,[o])):r>=s.length?(o=new Tf,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function gx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new je};break;case"SpotLight":t={position:new k,direction:new k,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function xx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var _x=0;function yx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function vx(i){let e=new gx,t=xx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let r=new k,s=new Mt,o=new Mt;function a(c){let h=0,u=0,f=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let p=0,g=0,x=0,d=0,m=0,S=0,T=0,y=0,E=0,C=0,R=0;c.sort(yx);for(let v=0,_=c.length;v<_;v++){let A=c[v],L=A.color,U=A.intensity,P=A.distance,V=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=L.r*U,u+=L.g*U,f+=L.b*U;else if(A.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(A.sh.coefficients[F],U);R++}else if(A.isDirectionalLight){let F=e.get(A);if(F.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let W=A.shadow,H=t.get(A);H.shadowIntensity=W.intensity,H.shadowBias=W.bias,H.shadowNormalBias=W.normalBias,H.shadowRadius=W.radius,H.shadowMapSize=W.mapSize,n.directionalShadow[p]=H,n.directionalShadowMap[p]=V,n.directionalShadowMatrix[p]=A.shadow.matrix,S++}n.directional[p]=F,p++}else if(A.isSpotLight){let F=e.get(A);F.position.setFromMatrixPosition(A.matrixWorld),F.color.copy(L).multiplyScalar(U),F.distance=P,F.coneCos=Math.cos(A.angle),F.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),F.decay=A.decay,n.spot[x]=F;let W=A.shadow;if(A.map&&(n.spotLightMap[E]=A.map,E++,W.updateMatrices(A),A.castShadow&&C++),n.spotLightMatrix[x]=W.matrix,A.castShadow){let H=t.get(A);H.shadowIntensity=W.intensity,H.shadowBias=W.bias,H.shadowNormalBias=W.normalBias,H.shadowRadius=W.radius,H.shadowMapSize=W.mapSize,n.spotShadow[x]=H,n.spotShadowMap[x]=V,y++}x++}else if(A.isRectAreaLight){let F=e.get(A);F.color.copy(L).multiplyScalar(U),F.halfWidth.set(A.width*.5,0,0),F.halfHeight.set(0,A.height*.5,0),n.rectArea[d]=F,d++}else if(A.isPointLight){let F=e.get(A);if(F.color.copy(A.color).multiplyScalar(A.intensity),F.distance=A.distance,F.decay=A.decay,A.castShadow){let W=A.shadow,H=t.get(A);H.shadowIntensity=W.intensity,H.shadowBias=W.bias,H.shadowNormalBias=W.normalBias,H.shadowRadius=W.radius,H.shadowMapSize=W.mapSize,H.shadowCameraNear=W.camera.near,H.shadowCameraFar=W.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=A.shadow.matrix,T++}n.point[g]=F,g++}else if(A.isHemisphereLight){let F=e.get(A);F.skyColor.copy(A.color).multiplyScalar(U),F.groundColor.copy(A.groundColor).multiplyScalar(U),n.hemi[m]=F,m++}}d>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ue.LTC_FLOAT_1,n.rectAreaLTC2=ue.LTC_FLOAT_2):(n.rectAreaLTC1=ue.LTC_HALF_1,n.rectAreaLTC2=ue.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let M=n.hash;(M.directionalLength!==p||M.pointLength!==g||M.spotLength!==x||M.rectAreaLength!==d||M.hemiLength!==m||M.numDirectionalShadows!==S||M.numPointShadows!==T||M.numSpotShadows!==y||M.numSpotMaps!==E||M.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=d,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=y+E-C,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=R,M.directionalLength=p,M.pointLength=g,M.spotLength=x,M.rectAreaLength=d,M.hemiLength=m,M.numDirectionalShadows=S,M.numPointShadows=T,M.numSpotShadows=y,M.numSpotMaps=E,M.numLightProbes=R,n.version=_x++)}function l(c,h){let u=0,f=0,p=0,g=0,x=0,d=h.matrixWorldInverse;for(let m=0,S=c.length;m<S;m++){let T=c[m];if(T.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(d),u++}else if(T.isSpotLight){let y=n.spot[p];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(d),y.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(d),p++}else if(T.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(d),o.identity(),s.copy(T.matrixWorld),s.premultiply(d),o.extractRotation(s),y.halfWidth.set(T.width*.5,0,0),y.halfHeight.set(0,T.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(T.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(d),f++}else if(T.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(T.matrixWorld),y.direction.transformDirection(d),x++}}}return{setup:a,setupView:l,state:n}}function Af(i){let e=new vx(i),t=[],n=[];function r(h){c.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Mx(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Af(i),e.set(r,[a])):s>=o.length?(a=new Af(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var bx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function wx(i,e,t){let n=new Es,r=new mt,s=new mt,o=new Tt,a=new Xr({depthPacking:Vu}),l=new Ko,c={},h=t.maxTextureSize,u={[fi]:Jt,[Jt]:fi,[un]:un},f=new Zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:bx,fragmentShader:Sx}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ft;g.setAttribute("position",new Nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new qt(g,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cc;let m=this.type;this.render=function(C,R,M){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||C.length===0)return;let v=i.getRenderTarget(),_=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),L=i.state;L.setBlending(xi),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let U=m!==Jn&&this.type===Jn,P=m===Jn&&this.type!==Jn;for(let V=0,F=C.length;V<F;V++){let W=C[V],H=W.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);let te=H.getFrameExtents();if(r.multiply(te),s.copy(H.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/te.x),r.x=s.x*te.x,H.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/te.y),r.y=s.y*te.y,H.mapSize.y=s.y)),H.map===null||U===!0||P===!0){let ye=this.type!==Jn?{minFilter:En,magFilter:En}:{};H.map!==null&&H.map.dispose(),H.map=new cn(r.x,r.y,ye),H.map.texture.name=W.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let ae=H.getViewportCount();for(let ye=0;ye<ae;ye++){let Be=H.getViewport(ye);o.set(s.x*Be.x,s.y*Be.y,s.x*Be.z,s.y*Be.w),L.viewport(o),H.updateMatrices(W,ye),n=H.getFrustum(),y(R,M,H.camera,W,this.type)}H.isPointLightShadow!==!0&&this.type===Jn&&S(H,M),H.needsUpdate=!1}m=this.type,d.needsUpdate=!1,i.setRenderTarget(v,_,A)};function S(C,R){let M=e.update(x);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new cn(r.x,r.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(R,null,M,f,x,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(R,null,M,p,x,null)}function T(C,R,M,v){let _=null,A=M.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(A!==void 0)_=A;else if(_=M.isPointLight===!0?l:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let L=_.uuid,U=R.uuid,P=c[L];P===void 0&&(P={},c[L]=P);let V=P[U];V===void 0&&(V=_.clone(),P[U]=V,R.addEventListener("dispose",E)),_=V}if(_.visible=R.visible,_.wireframe=R.wireframe,v===Jn?_.side=R.shadowSide!==null?R.shadowSide:R.side:_.side=R.shadowSide!==null?R.shadowSide:u[R.side],_.alphaMap=R.alphaMap,_.alphaTest=R.alphaTest,_.map=R.map,_.clipShadows=R.clipShadows,_.clippingPlanes=R.clippingPlanes,_.clipIntersection=R.clipIntersection,_.displacementMap=R.displacementMap,_.displacementScale=R.displacementScale,_.displacementBias=R.displacementBias,_.wireframeLinewidth=R.wireframeLinewidth,_.linewidth=R.linewidth,M.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let L=i.properties.get(_);L.light=M}return _}function y(C,R,M,v,_){if(C.visible===!1)return;if(C.layers.test(R.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&_===Jn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,C.matrixWorld);let U=e.update(C),P=C.material;if(Array.isArray(P)){let V=U.groups;for(let F=0,W=V.length;F<W;F++){let H=V[F],te=P[H.materialIndex];if(te&&te.visible){let ae=T(C,te,v,_);C.onBeforeShadow(i,C,R,M,U,ae,H),i.renderBufferDirect(M,null,U,ae,C,H),C.onAfterShadow(i,C,R,M,U,ae,H)}}}else if(P.visible){let V=T(C,P,v,_);C.onBeforeShadow(i,C,R,M,U,V,null),i.renderBufferDirect(M,null,U,V,C,null),C.onAfterShadow(i,C,R,M,U,V,null)}}let L=C.children;for(let U=0,P=L.length;U<P;U++)y(L[U],R,M,v,_)}function E(C){C.target.removeEventListener("dispose",E);for(let M in c){let v=c[M],_=C.target.uuid;_ in v&&(v[_].dispose(),delete v[_])}}}var Tx={[ca]:ha,[ua]:pa,[fa]:ma,[rr]:da,[ha]:ca,[pa]:ua,[ma]:fa,[da]:rr};function Ax(i,e){function t(){let O=!1,fe=new Tt,Z=null,j=new Tt(0,0,0,0);return{setMask:function(xe){Z!==xe&&!O&&(i.colorMask(xe,xe,xe,xe),Z=xe)},setLocked:function(xe){O=xe},setClear:function(xe,ge,Je,Lt,Kt){Kt===!0&&(xe*=Lt,ge*=Lt,Je*=Lt),fe.set(xe,ge,Je,Lt),j.equals(fe)===!1&&(i.clearColor(xe,ge,Je,Lt),j.copy(fe))},reset:function(){O=!1,Z=null,j.set(-1,0,0,0)}}}function n(){let O=!1,fe=!1,Z=null,j=null,xe=null;return{setReversed:function(ge){if(fe!==ge){let Je=e.get("EXT_clip_control");fe?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT);let Lt=xe;xe=null,this.setClear(Lt)}fe=ge},getReversed:function(){return fe},setTest:function(ge){ge?ce(i.DEPTH_TEST):ie(i.DEPTH_TEST)},setMask:function(ge){Z!==ge&&!O&&(i.depthMask(ge),Z=ge)},setFunc:function(ge){if(fe&&(ge=Tx[ge]),j!==ge){switch(ge){case ca:i.depthFunc(i.NEVER);break;case ha:i.depthFunc(i.ALWAYS);break;case ua:i.depthFunc(i.LESS);break;case rr:i.depthFunc(i.LEQUAL);break;case fa:i.depthFunc(i.EQUAL);break;case da:i.depthFunc(i.GEQUAL);break;case pa:i.depthFunc(i.GREATER);break;case ma:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}j=ge}},setLocked:function(ge){O=ge},setClear:function(ge){xe!==ge&&(fe&&(ge=1-ge),i.clearDepth(ge),xe=ge)},reset:function(){O=!1,Z=null,j=null,xe=null,fe=!1}}}function r(){let O=!1,fe=null,Z=null,j=null,xe=null,ge=null,Je=null,Lt=null,Kt=null;return{setTest:function(_t){O||(_t?ce(i.STENCIL_TEST):ie(i.STENCIL_TEST))},setMask:function(_t){fe!==_t&&!O&&(i.stencilMask(_t),fe=_t)},setFunc:function(_t,Fn,ri){(Z!==_t||j!==Fn||xe!==ri)&&(i.stencilFunc(_t,Fn,ri),Z=_t,j=Fn,xe=ri)},setOp:function(_t,Fn,ri){(ge!==_t||Je!==Fn||Lt!==ri)&&(i.stencilOp(_t,Fn,ri),ge=_t,Je=Fn,Lt=ri)},setLocked:function(_t){O=_t},setClear:function(_t){Kt!==_t&&(i.clearStencil(_t),Kt=_t)},reset:function(){O=!1,fe=null,Z=null,j=null,xe=null,ge=null,Je=null,Lt=null,Kt=null}}}let s=new t,o=new n,a=new r,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,p=[],g=null,x=!1,d=null,m=null,S=null,T=null,y=null,E=null,C=null,R=new je(0,0,0),M=0,v=!1,_=null,A=null,L=null,U=null,P=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,W=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(H)[1]),F=W>=1):H.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),F=W>=2);let te=null,ae={},ye=i.getParameter(i.SCISSOR_BOX),Be=i.getParameter(i.VIEWPORT),it=new Tt().fromArray(ye),Y=new Tt().fromArray(Be);function ne(O,fe,Z,j){let xe=new Uint8Array(4),ge=i.createTexture();i.bindTexture(O,ge),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Je=0;Je<Z;Je++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(fe,0,i.RGBA,1,1,j,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(fe+Je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return ge}let ve={};ve[i.TEXTURE_2D]=ne(i.TEXTURE_2D,i.TEXTURE_2D,1),ve[i.TEXTURE_CUBE_MAP]=ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[i.TEXTURE_2D_ARRAY]=ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ve[i.TEXTURE_3D]=ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ce(i.DEPTH_TEST),o.setFunc(rr),rt(!1),st(lc),ce(i.CULL_FACE),N(xi);function ce(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function ie(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function Se(O,fe){return u[O]!==fe?(i.bindFramebuffer(O,fe),u[O]=fe,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=fe),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=fe),!0):!1}function ke(O,fe){let Z=p,j=!1;if(O){Z=f.get(fe),Z===void 0&&(Z=[],f.set(fe,Z));let xe=O.textures;if(Z.length!==xe.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let ge=0,Je=xe.length;ge<Je;ge++)Z[ge]=i.COLOR_ATTACHMENT0+ge;Z.length=xe.length,j=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,j=!0);j&&i.drawBuffers(Z)}function vt(O){return g!==O?(i.useProgram(O),g=O,!0):!1}let tt={[Ui]:i.FUNC_ADD,[du]:i.FUNC_SUBTRACT,[pu]:i.FUNC_REVERSE_SUBTRACT};tt[mu]=i.MIN,tt[gu]=i.MAX;let Ut={[xu]:i.ZERO,[_u]:i.ONE,[yu]:i.SRC_COLOR,[Oo]:i.SRC_ALPHA,[Tu]:i.SRC_ALPHA_SATURATE,[Su]:i.DST_COLOR,[Mu]:i.DST_ALPHA,[vu]:i.ONE_MINUS_SRC_COLOR,[Bo]:i.ONE_MINUS_SRC_ALPHA,[wu]:i.ONE_MINUS_DST_COLOR,[bu]:i.ONE_MINUS_DST_ALPHA,[Au]:i.CONSTANT_COLOR,[Eu]:i.ONE_MINUS_CONSTANT_COLOR,[Cu]:i.CONSTANT_ALPHA,[Ru]:i.ONE_MINUS_CONSTANT_ALPHA};function N(O,fe,Z,j,xe,ge,Je,Lt,Kt,_t){if(O===xi){x===!0&&(ie(i.BLEND),x=!1);return}if(x===!1&&(ce(i.BLEND),x=!0),O!==fu){if(O!==d||_t!==v){if((m!==Ui||y!==Ui)&&(i.blendEquation(i.FUNC_ADD),m=Ui,y=Ui),_t)switch(O){case ir:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hc:i.blendFunc(i.ONE,i.ONE);break;case uc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case ir:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case uc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}S=null,T=null,E=null,C=null,R.set(0,0,0),M=0,d=O,v=_t}return}xe=xe||fe,ge=ge||Z,Je=Je||j,(fe!==m||xe!==y)&&(i.blendEquationSeparate(tt[fe],tt[xe]),m=fe,y=xe),(Z!==S||j!==T||ge!==E||Je!==C)&&(i.blendFuncSeparate(Ut[Z],Ut[j],Ut[ge],Ut[Je]),S=Z,T=j,E=ge,C=Je),(Lt.equals(R)===!1||Kt!==M)&&(i.blendColor(Lt.r,Lt.g,Lt.b,Kt),R.copy(Lt),M=Kt),d=O,v=!1}function bn(O,fe){O.side===un?ie(i.CULL_FACE):ce(i.CULL_FACE);let Z=O.side===Jt;fe&&(Z=!Z),rt(Z),O.blending===ir&&O.transparent===!1?N(xi):N(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),s.setMask(O.colorWrite);let j=O.stencilWrite;a.setTest(j),j&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),St(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function rt(O){_!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),_=O)}function st(O){O!==cu?(ce(i.CULL_FACE),O!==A&&(O===lc?i.cullFace(i.BACK):O===hu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ie(i.CULL_FACE),A=O}function Pe(O){O!==L&&(F&&i.lineWidth(O),L=O)}function St(O,fe,Z){O?(ce(i.POLYGON_OFFSET_FILL),(U!==fe||P!==Z)&&(i.polygonOffset(fe,Z),U=fe,P=Z)):ie(i.POLYGON_OFFSET_FILL)}function Ie(O){O?ce(i.SCISSOR_TEST):ie(i.SCISSOR_TEST)}function I(O){O===void 0&&(O=i.TEXTURE0+V-1),te!==O&&(i.activeTexture(O),te=O)}function b(O,fe,Z){Z===void 0&&(te===null?Z=i.TEXTURE0+V-1:Z=te);let j=ae[Z];j===void 0&&(j={type:void 0,texture:void 0},ae[Z]=j),(j.type!==O||j.texture!==fe)&&(te!==Z&&(i.activeTexture(Z),te=Z),i.bindTexture(O,fe||ve[O]),j.type=O,j.texture=fe)}function G(){let O=ae[te];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function K(){try{i.compressedTexImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ee(){try{i.compressedTexImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function J(){try{i.texSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Re(){try{i.texSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function me(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function be(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function lt(){try{i.texStorage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function oe(){try{i.texStorage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function we(){try{i.texImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ne(){try{i.texImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ve(O){it.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),it.copy(O))}function Te(O){Y.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),Y.copy(O))}function ot(O,fe){let Z=c.get(fe);Z===void 0&&(Z=new WeakMap,c.set(fe,Z));let j=Z.get(O);j===void 0&&(j=i.getUniformBlockIndex(fe,O.name),Z.set(O,j))}function $e(O,fe){let j=c.get(fe).get(O);l.get(fe)!==j&&(i.uniformBlockBinding(fe,j,O.__bindingPointIndex),l.set(fe,j))}function bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},te=null,ae={},u={},f=new WeakMap,p=[],g=null,x=!1,d=null,m=null,S=null,T=null,y=null,E=null,C=null,R=new je(0,0,0),M=0,v=!1,_=null,A=null,L=null,U=null,P=null,it.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ce,disable:ie,bindFramebuffer:Se,drawBuffers:ke,useProgram:vt,setBlending:N,setMaterial:bn,setFlipSided:rt,setCullFace:st,setLineWidth:Pe,setPolygonOffset:St,setScissorTest:Ie,activeTexture:I,bindTexture:b,unbindTexture:G,compressedTexImage2D:K,compressedTexImage3D:ee,texImage2D:we,texImage3D:Ne,updateUBOMapping:ot,uniformBlockBinding:$e,texStorage2D:lt,texStorage3D:oe,texSubImage2D:J,texSubImage3D:Re,compressedTexSubImage2D:me,compressedTexSubImage3D:be,scissor:Ve,viewport:Te,reset:bt}}function Ex(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new mt,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,b){return p?new OffscreenCanvas(I,b):Vr("canvas")}function x(I,b,G){let K=1,ee=Ie(I);if((ee.width>G||ee.height>G)&&(K=G/Math.max(ee.width,ee.height)),K<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let J=Math.floor(K*ee.width),Re=Math.floor(K*ee.height);u===void 0&&(u=g(J,Re));let me=b?g(J,Re):u;return me.width=J,me.height=Re,me.getContext("2d").drawImage(I,0,0,J,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+J+"x"+Re+")."),me}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),I;return I}function d(I){return I.generateMipmaps}function m(I){i.generateMipmap(I)}function S(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(I,b,G,K,ee=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let J=b;if(b===i.RED&&(G===i.FLOAT&&(J=i.R32F),G===i.HALF_FLOAT&&(J=i.R16F),G===i.UNSIGNED_BYTE&&(J=i.R8)),b===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.R8UI),G===i.UNSIGNED_SHORT&&(J=i.R16UI),G===i.UNSIGNED_INT&&(J=i.R32UI),G===i.BYTE&&(J=i.R8I),G===i.SHORT&&(J=i.R16I),G===i.INT&&(J=i.R32I)),b===i.RG&&(G===i.FLOAT&&(J=i.RG32F),G===i.HALF_FLOAT&&(J=i.RG16F),G===i.UNSIGNED_BYTE&&(J=i.RG8)),b===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RG8UI),G===i.UNSIGNED_SHORT&&(J=i.RG16UI),G===i.UNSIGNED_INT&&(J=i.RG32UI),G===i.BYTE&&(J=i.RG8I),G===i.SHORT&&(J=i.RG16I),G===i.INT&&(J=i.RG32I)),b===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RGB8UI),G===i.UNSIGNED_SHORT&&(J=i.RGB16UI),G===i.UNSIGNED_INT&&(J=i.RGB32UI),G===i.BYTE&&(J=i.RGB8I),G===i.SHORT&&(J=i.RGB16I),G===i.INT&&(J=i.RGB32I)),b===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),G===i.UNSIGNED_INT&&(J=i.RGBA32UI),G===i.BYTE&&(J=i.RGBA8I),G===i.SHORT&&(J=i.RGBA16I),G===i.INT&&(J=i.RGBA32I)),b===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),b===i.RGBA){let Re=ee?gs:ut.getTransfer(K);G===i.FLOAT&&(J=i.RGBA32F),G===i.HALF_FLOAT&&(J=i.RGBA16F),G===i.UNSIGNED_BYTE&&(J=Re===yt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function y(I,b){let G;return I?b===null||b===Vi||b===fr?G=i.DEPTH24_STENCIL8:b===Kn?G=i.DEPTH32F_STENCIL8:b===ki&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Vi||b===fr?G=i.DEPTH_COMPONENT24:b===Kn?G=i.DEPTH_COMPONENT32F:b===ki&&(G=i.DEPTH_COMPONENT16),G}function E(I,b){return d(I)===!0||I.isFramebufferTexture&&I.minFilter!==En&&I.minFilter!==Vn?Math.log2(Math.max(b.width,b.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?b.mipmaps.length:1}function C(I){let b=I.target;b.removeEventListener("dispose",C),M(b),b.isVideoTexture&&h.delete(b)}function R(I){let b=I.target;b.removeEventListener("dispose",R),_(b)}function M(I){let b=n.get(I);if(b.__webglInit===void 0)return;let G=I.source,K=f.get(G);if(K){let ee=K[b.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&v(I),Object.keys(K).length===0&&f.delete(G)}n.remove(I)}function v(I){let b=n.get(I);i.deleteTexture(b.__webglTexture);let G=I.source,K=f.get(G);delete K[b.__cacheKey],o.memory.textures--}function _(I){let b=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(b.__webglFramebuffer[K]))for(let ee=0;ee<b.__webglFramebuffer[K].length;ee++)i.deleteFramebuffer(b.__webglFramebuffer[K][ee]);else i.deleteFramebuffer(b.__webglFramebuffer[K]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[K])}else{if(Array.isArray(b.__webglFramebuffer))for(let K=0;K<b.__webglFramebuffer.length;K++)i.deleteFramebuffer(b.__webglFramebuffer[K]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let K=0;K<b.__webglColorRenderbuffer.length;K++)b.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[K]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let G=I.textures;for(let K=0,ee=G.length;K<ee;K++){let J=n.get(G[K]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(G[K])}n.remove(I)}let A=0;function L(){A=0}function U(){let I=A;return I>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+r.maxTextures),A+=1,I}function P(I){let b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function V(I,b){let G=n.get(I);if(I.isVideoTexture&&Pe(I),I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){let K=I.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(G,I,b);return}}t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+b)}function F(I,b){let G=n.get(I);if(I.version>0&&G.__version!==I.version){Y(G,I,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+b)}function W(I,b){let G=n.get(I);if(I.version>0&&G.__version!==I.version){Y(G,I,b);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+b)}function H(I,b){let G=n.get(I);if(I.version>0&&G.__version!==I.version){ne(G,I,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+b)}let te={[zo]:i.REPEAT,[Di]:i.CLAMP_TO_EDGE,[ko]:i.MIRRORED_REPEAT},ae={[En]:i.NEAREST,[zu]:i.NEAREST_MIPMAP_NEAREST,[Os]:i.NEAREST_MIPMAP_LINEAR,[Vn]:i.LINEAR,[_a]:i.LINEAR_MIPMAP_NEAREST,[zi]:i.LINEAR_MIPMAP_LINEAR},ye={[Wu]:i.NEVER,[$u]:i.ALWAYS,[Xu]:i.LESS,[Tc]:i.LEQUAL,[qu]:i.EQUAL,[Ju]:i.GEQUAL,[Yu]:i.GREATER,[Zu]:i.NOTEQUAL};function Be(I,b){if(b.type===Kn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Vn||b.magFilter===_a||b.magFilter===Os||b.magFilter===zi||b.minFilter===Vn||b.minFilter===_a||b.minFilter===Os||b.minFilter===zi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,te[b.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,te[b.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,te[b.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,ae[b.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,ae[b.minFilter]),b.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,ye[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===En||b.minFilter!==Os&&b.minFilter!==zi||b.type===Kn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function it(I,b){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,b.addEventListener("dispose",C));let K=b.source,ee=f.get(K);ee===void 0&&(ee={},f.set(K,ee));let J=P(b);if(J!==I.__cacheKey){ee[J]===void 0&&(ee[J]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),ee[J].usedTimes++;let Re=ee[I.__cacheKey];Re!==void 0&&(ee[I.__cacheKey].usedTimes--,Re.usedTimes===0&&v(b)),I.__cacheKey=J,I.__webglTexture=ee[J].texture}return G}function Y(I,b,G){let K=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(K=i.TEXTURE_3D);let ee=it(I,b),J=b.source;t.bindTexture(K,I.__webglTexture,i.TEXTURE0+G);let Re=n.get(J);if(J.version!==Re.__version||ee===!0){t.activeTexture(i.TEXTURE0+G);let me=ut.getPrimaries(ut.workingColorSpace),be=b.colorSpace===yi?null:ut.getPrimaries(b.colorSpace),lt=b.colorSpace===yi||me===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let oe=x(b.image,!1,r.maxTextureSize);oe=St(b,oe);let we=s.convert(b.format,b.colorSpace),Ne=s.convert(b.type),Ve=T(b.internalFormat,we,Ne,b.colorSpace,b.isVideoTexture);Be(K,b);let Te,ot=b.mipmaps,$e=b.isVideoTexture!==!0,bt=Re.__version===void 0||ee===!0,O=J.dataReady,fe=E(b,oe);if(b.isDepthTexture)Ve=y(b.format===sr,b.type),bt&&($e?t.texStorage2D(i.TEXTURE_2D,1,Ve,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,Ve,oe.width,oe.height,0,we,Ne,null));else if(b.isDataTexture)if(ot.length>0){$e&&bt&&t.texStorage2D(i.TEXTURE_2D,fe,Ve,ot[0].width,ot[0].height);for(let Z=0,j=ot.length;Z<j;Z++)Te=ot[Z],$e?O&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,Te.width,Te.height,we,Ne,Te.data):t.texImage2D(i.TEXTURE_2D,Z,Ve,Te.width,Te.height,0,we,Ne,Te.data);b.generateMipmaps=!1}else $e?(bt&&t.texStorage2D(i.TEXTURE_2D,fe,Ve,oe.width,oe.height),O&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,oe.width,oe.height,we,Ne,oe.data)):t.texImage2D(i.TEXTURE_2D,0,Ve,oe.width,oe.height,0,we,Ne,oe.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){$e&&bt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,fe,Ve,ot[0].width,ot[0].height,oe.depth);for(let Z=0,j=ot.length;Z<j;Z++)if(Te=ot[Z],b.format!==Rn)if(we!==null)if($e){if(O)if(b.layerUpdates.size>0){let xe=Pc(Te.width,Te.height,b.format,b.type);for(let ge of b.layerUpdates){let Je=Te.data.subarray(ge*xe/Te.data.BYTES_PER_ELEMENT,(ge+1)*xe/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,ge,Te.width,Te.height,1,we,Je)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,Te.width,Te.height,oe.depth,we,Te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Z,Ve,Te.width,Te.height,oe.depth,0,Te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $e?O&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,Te.width,Te.height,oe.depth,we,Ne,Te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Z,Ve,Te.width,Te.height,oe.depth,0,we,Ne,Te.data)}else{$e&&bt&&t.texStorage2D(i.TEXTURE_2D,fe,Ve,ot[0].width,ot[0].height);for(let Z=0,j=ot.length;Z<j;Z++)Te=ot[Z],b.format!==Rn?we!==null?$e?O&&t.compressedTexSubImage2D(i.TEXTURE_2D,Z,0,0,Te.width,Te.height,we,Te.data):t.compressedTexImage2D(i.TEXTURE_2D,Z,Ve,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$e?O&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,Te.width,Te.height,we,Ne,Te.data):t.texImage2D(i.TEXTURE_2D,Z,Ve,Te.width,Te.height,0,we,Ne,Te.data)}else if(b.isDataArrayTexture)if($e){if(bt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,fe,Ve,oe.width,oe.height,oe.depth),O)if(b.layerUpdates.size>0){let Z=Pc(oe.width,oe.height,b.format,b.type);for(let j of b.layerUpdates){let xe=oe.data.subarray(j*Z/oe.data.BYTES_PER_ELEMENT,(j+1)*Z/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,oe.width,oe.height,1,we,Ne,xe)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,we,Ne,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ve,oe.width,oe.height,oe.depth,0,we,Ne,oe.data);else if(b.isData3DTexture)$e?(bt&&t.texStorage3D(i.TEXTURE_3D,fe,Ve,oe.width,oe.height,oe.depth),O&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,we,Ne,oe.data)):t.texImage3D(i.TEXTURE_3D,0,Ve,oe.width,oe.height,oe.depth,0,we,Ne,oe.data);else if(b.isFramebufferTexture){if(bt)if($e)t.texStorage2D(i.TEXTURE_2D,fe,Ve,oe.width,oe.height);else{let Z=oe.width,j=oe.height;for(let xe=0;xe<fe;xe++)t.texImage2D(i.TEXTURE_2D,xe,Ve,Z,j,0,we,Ne,null),Z>>=1,j>>=1}}else if(ot.length>0){if($e&&bt){let Z=Ie(ot[0]);t.texStorage2D(i.TEXTURE_2D,fe,Ve,Z.width,Z.height)}for(let Z=0,j=ot.length;Z<j;Z++)Te=ot[Z],$e?O&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,we,Ne,Te):t.texImage2D(i.TEXTURE_2D,Z,Ve,we,Ne,Te);b.generateMipmaps=!1}else if($e){if(bt){let Z=Ie(oe);t.texStorage2D(i.TEXTURE_2D,fe,Ve,Z.width,Z.height)}O&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,we,Ne,oe)}else t.texImage2D(i.TEXTURE_2D,0,Ve,we,Ne,oe);d(b)&&m(K),Re.__version=J.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function ne(I,b,G){if(b.image.length!==6)return;let K=it(I,b),ee=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+G);let J=n.get(ee);if(ee.version!==J.__version||K===!0){t.activeTexture(i.TEXTURE0+G);let Re=ut.getPrimaries(ut.workingColorSpace),me=b.colorSpace===yi?null:ut.getPrimaries(b.colorSpace),be=b.colorSpace===yi||Re===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let lt=b.isCompressedTexture||b.image[0].isCompressedTexture,oe=b.image[0]&&b.image[0].isDataTexture,we=[];for(let j=0;j<6;j++)!lt&&!oe?we[j]=x(b.image[j],!0,r.maxCubemapSize):we[j]=oe?b.image[j].image:b.image[j],we[j]=St(b,we[j]);let Ne=we[0],Ve=s.convert(b.format,b.colorSpace),Te=s.convert(b.type),ot=T(b.internalFormat,Ve,Te,b.colorSpace),$e=b.isVideoTexture!==!0,bt=J.__version===void 0||K===!0,O=ee.dataReady,fe=E(b,Ne);Be(i.TEXTURE_CUBE_MAP,b);let Z;if(lt){$e&&bt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,fe,ot,Ne.width,Ne.height);for(let j=0;j<6;j++){Z=we[j].mipmaps;for(let xe=0;xe<Z.length;xe++){let ge=Z[xe];b.format!==Rn?Ve!==null?$e?O&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,xe,0,0,ge.width,ge.height,Ve,ge.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,xe,ot,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,xe,0,0,ge.width,ge.height,Ve,Te,ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,xe,ot,ge.width,ge.height,0,Ve,Te,ge.data)}}}else{if(Z=b.mipmaps,$e&&bt){Z.length>0&&fe++;let j=Ie(we[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,fe,ot,j.width,j.height)}for(let j=0;j<6;j++)if(oe){$e?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,we[j].width,we[j].height,Ve,Te,we[j].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,ot,we[j].width,we[j].height,0,Ve,Te,we[j].data);for(let xe=0;xe<Z.length;xe++){let Je=Z[xe].image[j].image;$e?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,xe+1,0,0,Je.width,Je.height,Ve,Te,Je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,xe+1,ot,Je.width,Je.height,0,Ve,Te,Je.data)}}else{$e?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Ve,Te,we[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,ot,Ve,Te,we[j]);for(let xe=0;xe<Z.length;xe++){let ge=Z[xe];$e?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,xe+1,0,0,Ve,Te,ge.image[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,xe+1,ot,Ve,Te,ge.image[j])}}}d(b)&&m(i.TEXTURE_CUBE_MAP),J.__version=ee.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function ve(I,b,G,K,ee,J){let Re=s.convert(G.format,G.colorSpace),me=s.convert(G.type),be=T(G.internalFormat,Re,me,G.colorSpace),lt=n.get(b),oe=n.get(G);if(oe.__renderTarget=b,!lt.__hasExternalTextures){let we=Math.max(1,b.width>>J),Ne=Math.max(1,b.height>>J);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,J,be,we,Ne,b.depth,0,Re,me,null):t.texImage2D(ee,J,be,we,Ne,0,Re,me,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),st(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,ee,oe.__webglTexture,0,rt(b)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,ee,oe.__webglTexture,J),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(I,b,G){if(i.bindRenderbuffer(i.RENDERBUFFER,I),b.depthBuffer){let K=b.depthTexture,ee=K&&K.isDepthTexture?K.type:null,J=y(b.stencilBuffer,ee),Re=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=rt(b);st(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me,J,b.width,b.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,me,J,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,J,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Re,i.RENDERBUFFER,I)}else{let K=b.textures;for(let ee=0;ee<K.length;ee++){let J=K[ee],Re=s.convert(J.format,J.colorSpace),me=s.convert(J.type),be=T(J.internalFormat,Re,me,J.colorSpace),lt=rt(b);G&&st(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,be,b.width,b.height):st(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt,be,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,be,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ie(I,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(b.depthTexture);K.__renderTarget=b,(!K.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),V(b.depthTexture,0);let ee=K.__webglTexture,J=rt(b);if(b.depthTexture.format===nr)st(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0);else if(b.depthTexture.format===sr)st(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function Se(I){let b=n.get(I),G=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){let K=I.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),K){let ee=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,K.removeEventListener("dispose",ee)};K.addEventListener("dispose",ee),b.__depthDisposeCallback=ee}b.__boundDepthTexture=K}if(I.depthTexture&&!b.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");ie(b.__webglFramebuffer,I)}else if(G){b.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[K]),b.__webglDepthbuffer[K]===void 0)b.__webglDepthbuffer[K]=i.createRenderbuffer(),ce(b.__webglDepthbuffer[K],I,!1);else{let ee=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=b.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,J)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ce(b.__webglDepthbuffer,I,!1);else{let K=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,ee)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ke(I,b,G){let K=n.get(I);b!==void 0&&ve(K.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Se(I)}function vt(I){let b=I.texture,G=n.get(I),K=n.get(b);I.addEventListener("dispose",R);let ee=I.textures,J=I.isWebGLCubeRenderTarget===!0,Re=ee.length>1;if(Re||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=b.version,o.memory.textures++),J){G.__webglFramebuffer=[];for(let me=0;me<6;me++)if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer[me]=[];for(let be=0;be<b.mipmaps.length;be++)G.__webglFramebuffer[me][be]=i.createFramebuffer()}else G.__webglFramebuffer[me]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer=[];for(let me=0;me<b.mipmaps.length;me++)G.__webglFramebuffer[me]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Re)for(let me=0,be=ee.length;me<be;me++){let lt=n.get(ee[me]);lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&st(I)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let me=0;me<ee.length;me++){let be=ee[me];G.__webglColorRenderbuffer[me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[me]);let lt=s.convert(be.format,be.colorSpace),oe=s.convert(be.type),we=T(be.internalFormat,lt,oe,be.colorSpace,I.isXRRenderTarget===!0),Ne=rt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,we,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,G.__webglColorRenderbuffer[me])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),ce(G.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),Be(i.TEXTURE_CUBE_MAP,b);for(let me=0;me<6;me++)if(b.mipmaps&&b.mipmaps.length>0)for(let be=0;be<b.mipmaps.length;be++)ve(G.__webglFramebuffer[me][be],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,be);else ve(G.__webglFramebuffer[me],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);d(b)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let me=0,be=ee.length;me<be;me++){let lt=ee[me],oe=n.get(lt);t.bindTexture(i.TEXTURE_2D,oe.__webglTexture),Be(i.TEXTURE_2D,lt),ve(G.__webglFramebuffer,I,lt,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,0),d(lt)&&m(i.TEXTURE_2D)}t.unbindTexture()}else{let me=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(me=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,K.__webglTexture),Be(me,b),b.mipmaps&&b.mipmaps.length>0)for(let be=0;be<b.mipmaps.length;be++)ve(G.__webglFramebuffer[be],I,b,i.COLOR_ATTACHMENT0,me,be);else ve(G.__webglFramebuffer,I,b,i.COLOR_ATTACHMENT0,me,0);d(b)&&m(me),t.unbindTexture()}I.depthBuffer&&Se(I)}function tt(I){let b=I.textures;for(let G=0,K=b.length;G<K;G++){let ee=b[G];if(d(ee)){let J=S(I),Re=n.get(ee).__webglTexture;t.bindTexture(J,Re),m(J),t.unbindTexture()}}}let Ut=[],N=[];function bn(I){if(I.samples>0){if(st(I)===!1){let b=I.textures,G=I.width,K=I.height,ee=i.COLOR_BUFFER_BIT,J=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=n.get(I),me=b.length>1;if(me)for(let be=0;be<b.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let be=0;be<b.length;be++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),me){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Re.__webglColorRenderbuffer[be]);let lt=n.get(b[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,lt,0)}i.blitFramebuffer(0,0,G,K,0,0,G,K,ee,i.NEAREST),l===!0&&(Ut.length=0,N.length=0,Ut.push(i.COLOR_ATTACHMENT0+be),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Ut.push(J),N.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ut))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),me)for(let be=0;be<b.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,Re.__webglColorRenderbuffer[be]);let lt=n.get(b[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,lt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let b=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function rt(I){return Math.min(r.maxSamples,I.samples)}function st(I){let b=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Pe(I){let b=o.render.frame;h.get(I)!==b&&(h.set(I,b),I.update())}function St(I,b){let G=I.colorSpace,K=I.format,ee=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==or&&G!==yi&&(ut.getTransfer(G)===yt?(K!==Rn||ee!==$n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),b}function Ie(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=L,this.setTexture2D=V,this.setTexture2DArray=F,this.setTexture3D=W,this.setTextureCube=H,this.rebindTextures=ke,this.setupRenderTarget=vt,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=bn,this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=st}function Cx(i,e){function t(n,r=yi){let s,o=ut.getTransfer(r);if(n===$n)return i.UNSIGNED_BYTE;if(n===va)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ma)return i.UNSIGNED_SHORT_5_5_5_1;if(n===xc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===mc)return i.BYTE;if(n===gc)return i.SHORT;if(n===ki)return i.UNSIGNED_SHORT;if(n===ya)return i.INT;if(n===Vi)return i.UNSIGNED_INT;if(n===Kn)return i.FLOAT;if(n===Hi)return i.HALF_FLOAT;if(n===_c)return i.ALPHA;if(n===yc)return i.RGB;if(n===Rn)return i.RGBA;if(n===vc)return i.LUMINANCE;if(n===Mc)return i.LUMINANCE_ALPHA;if(n===nr)return i.DEPTH_COMPONENT;if(n===sr)return i.DEPTH_STENCIL;if(n===bc)return i.RED;if(n===ba)return i.RED_INTEGER;if(n===Sc)return i.RG;if(n===Sa)return i.RG_INTEGER;if(n===wa)return i.RGBA_INTEGER;if(n===Bs||n===zs||n===ks||n===Vs)if(o===yt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Bs)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ks)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Vs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Bs)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ks)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Vs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ta||n===Aa||n===Ea||n===Ca)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ta)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Aa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ea)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ca)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ra||n===Ia||n===Pa)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ra||n===Ia)return o===yt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Pa)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===La||n===Da||n===Ua||n===Na||n===Fa||n===Oa||n===Ba||n===za||n===ka||n===Va||n===Ha||n===Ga||n===Wa||n===Xa)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===La)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Da)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ua)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Na)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fa)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Oa)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ba)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===za)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ka)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Va)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ha)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ga)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wa)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xa)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Hs||n===qa||n===Ya)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Hs)return o===yt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===qa)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ya)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wc||n===Za||n===Ja||n===$a)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Hs)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Za)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ja)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$a)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Rx={type:"move"},Xs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let d=t.getJointPose(x,n),m=this._getHandJoint(c,x);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Rx)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new gi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ix=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Px=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Wc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new ln,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Zt({vertexShader:Ix,fragmentShader:Px,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new qt(new Ls(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xc=class extends di{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,g=null,x=new Wc,d=t.getContextAttributes(),m=null,S=null,T=[],y=[],E=new mt,C=null,R=new zt;R.viewport=new Tt;let M=new zt;M.viewport=new Tt;let v=[R,M],_=new la,A=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ne=T[Y];return ne===void 0&&(ne=new Xs,T[Y]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(Y){let ne=T[Y];return ne===void 0&&(ne=new Xs,T[Y]=ne),ne.getGripSpace()},this.getHand=function(Y){let ne=T[Y];return ne===void 0&&(ne=new Xs,T[Y]=ne),ne.getHandSpace()};function U(Y){let ne=y.indexOf(Y.inputSource);if(ne===-1)return;let ve=T[ne];ve!==void 0&&(ve.update(Y.inputSource,Y.frame,c||o),ve.dispatchEvent({type:Y.type,data:Y.inputSource}))}function P(){r.removeEventListener("select",U),r.removeEventListener("selectstart",U),r.removeEventListener("selectend",U),r.removeEventListener("squeeze",U),r.removeEventListener("squeezestart",U),r.removeEventListener("squeezeend",U),r.removeEventListener("end",P),r.removeEventListener("inputsourceschange",V);for(let Y=0;Y<T.length;Y++){let ne=y[Y];ne!==null&&(y[Y]=null,T[Y].disconnect(ne))}A=null,L=null,x.reset(),e.setRenderTarget(m),p=null,f=null,u=null,r=null,S=null,it.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(m=e.getRenderTarget(),r.addEventListener("select",U),r.addEventListener("selectstart",U),r.addEventListener("selectend",U),r.addEventListener("squeeze",U),r.addEventListener("squeezestart",U),r.addEventListener("squeezeend",U),r.addEventListener("end",P),r.addEventListener("inputsourceschange",V),d.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(E),r.enabledFeatures!==void 0&&r.enabledFeatures.includes("layers")){let ve=null,ce=null,ie=null;d.depth&&(ie=d.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=d.stencil?sr:nr,ce=d.stencil?fr:Vi);let Se={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:s};u=new XRWebGLBinding(r,t),f=u.createProjectionLayer(Se),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new cn(f.textureWidth,f.textureHeight,{format:Rn,type:$n,depthTexture:new ar(f.textureWidth,f.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:d.stencil,colorSpace:e.outputColorSpace,samples:d.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}else{let ve={antialias:d.antialias,alpha:!0,depth:d.depth,stencil:d.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ve),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new cn(p.framebufferWidth,p.framebufferHeight,{format:Rn,type:$n,colorSpace:e.outputColorSpace,stencilBuffer:d.stencil})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),it.setContext(r),it.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function V(Y){for(let ne=0;ne<Y.removed.length;ne++){let ve=Y.removed[ne],ce=y.indexOf(ve);ce>=0&&(y[ce]=null,T[ce].disconnect(ve))}for(let ne=0;ne<Y.added.length;ne++){let ve=Y.added[ne],ce=y.indexOf(ve);if(ce===-1){for(let Se=0;Se<T.length;Se++)if(Se>=y.length){y.push(ve),ce=Se;break}else if(y[Se]===null){y[Se]=ve,ce=Se;break}if(ce===-1)break}let ie=T[ce];ie&&ie.connect(ve)}}let F=new k,W=new k;function H(Y,ne,ve){F.setFromMatrixPosition(ne.matrixWorld),W.setFromMatrixPosition(ve.matrixWorld);let ce=F.distanceTo(W),ie=ne.projectionMatrix.elements,Se=ve.projectionMatrix.elements,ke=ie[14]/(ie[10]-1),vt=ie[14]/(ie[10]+1),tt=(ie[9]+1)/ie[5],Ut=(ie[9]-1)/ie[5],N=(ie[8]-1)/ie[0],bn=(Se[8]+1)/Se[0],rt=ke*N,st=ke*bn,Pe=ce/(-N+bn),St=Pe*-N;if(ne.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(St),Y.translateZ(Pe),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),ie[10]===-1)Y.projectionMatrix.copy(ne.projectionMatrix),Y.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{let Ie=ke+Pe,I=vt+Pe,b=rt-St,G=st+(ce-St),K=tt*vt/I*Ie,ee=Ut*vt/I*Ie;Y.projectionMatrix.makePerspective(b,G,K,ee,Ie,I),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function te(Y,ne){ne===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ne.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let ne=Y.near,ve=Y.far;x.texture!==null&&(x.depthNear>0&&(ne=x.depthNear),x.depthFar>0&&(ve=x.depthFar)),_.near=M.near=R.near=ne,_.far=M.far=R.far=ve,(A!==_.near||L!==_.far)&&(r.updateRenderState({depthNear:_.near,depthFar:_.far}),A=_.near,L=_.far),R.layers.mask=Y.layers.mask|2,M.layers.mask=Y.layers.mask|4,_.layers.mask=R.layers.mask|M.layers.mask;let ce=Y.parent,ie=_.cameras;te(_,ce);for(let Se=0;Se<ie.length;Se++)te(ie[Se],ce);ie.length===2?H(_,R,M):_.projectionMatrix.copy(R.projectionMatrix),ae(Y,_,ce)};function ae(Y,ne,ve){ve===null?Y.matrix.copy(ne.matrixWorld):(Y.matrix.copy(ve.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ne.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ne.projectionMatrix),Y.projectionMatrixInverse.copy(ne.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ho*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let ye=null;function Be(Y,ne){if(h=ne.getViewerPose(c||o),g=ne,h!==null){let ve=h.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let ce=!1;ve.length!==_.cameras.length&&(_.cameras.length=0,ce=!0);for(let Se=0;Se<ve.length;Se++){let ke=ve[Se],vt=null;if(p!==null)vt=p.getViewport(ke);else{let Ut=u.getViewSubImage(f,ke);vt=Ut.viewport,Se===0&&(e.setRenderTargetTextures(S,Ut.colorTexture,f.ignoreDepthValues?void 0:Ut.depthStencilTexture),e.setRenderTarget(S))}let tt=v[Se];tt===void 0&&(tt=new zt,tt.layers.enable(Se),tt.viewport=new Tt,v[Se]=tt),tt.matrix.fromArray(ke.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(ke.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(vt.x,vt.y,vt.width,vt.height),Se===0&&(_.matrix.copy(tt.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),ce===!0&&_.cameras.push(tt)}let ie=r.enabledFeatures;if(ie&&ie.includes("depth-sensing")){let Se=u.getDepthInformation(ve[0]);Se&&Se.isValid&&Se.texture&&x.init(e,Se,r.renderState)}}for(let ve=0;ve<T.length;ve++){let ce=y[ve],ie=T[ve];ce!==null&&ie!==void 0&&ie.update(ce,ne,c||o)}ye&&ye(Y,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),g=null}let it=new Ef;it.setAnimationLoop(Be),this.setAnimationLoop=function(Y){ye=Y},this.dispose=function(){}}},gr=new Yn,Lx=new Mt;function Dx(i,e){function t(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function n(d,m){m.color.getRGB(d.fogColor.value,Cc(i)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function r(d,m,S,T,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(d,m):m.isMeshToonMaterial?(s(d,m),u(d,m)):m.isMeshPhongMaterial?(s(d,m),h(d,m)):m.isMeshStandardMaterial?(s(d,m),f(d,m),m.isMeshPhysicalMaterial&&p(d,m,y)):m.isMeshMatcapMaterial?(s(d,m),g(d,m)):m.isMeshDepthMaterial?s(d,m):m.isMeshDistanceMaterial?(s(d,m),x(d,m)):m.isMeshNormalMaterial?s(d,m):m.isLineBasicMaterial?(o(d,m),m.isLineDashedMaterial&&a(d,m)):m.isPointsMaterial?l(d,m,S,T):m.isSpriteMaterial?c(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,t(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,t(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===Jt&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,t(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===Jt&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,t(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,t(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);let S=e.get(m),T=S.envMap,y=S.envMapRotation;T&&(d.envMap.value=T,gr.copy(y),gr.x*=-1,gr.y*=-1,gr.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(gr.y*=-1,gr.z*=-1),d.envMapRotation.value.setFromMatrix4(Lx.makeRotationFromEuler(gr)),d.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,d.aoMapTransform))}function o(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,t(m.map,d.mapTransform))}function a(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function l(d,m,S,T){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*S,d.scale.value=T*.5,m.map&&(d.map.value=m.map,t(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function c(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,t(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function h(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function u(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function f(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function p(d,m,S){d.ior.value=m.ior,m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Jt&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=S.texture,d.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,m){m.matcap&&(d.matcap.value=m.matcap)}function x(d,m){let S=e.get(m).light;d.referencePosition.value.setFromMatrixPosition(S.matrixWorld),d.nearDistance.value=S.shadow.camera.near,d.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Ux(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,T){let y=T.program;n.uniformBlockBinding(S,y)}function c(S,T){let y=r[S.id];y===void 0&&(g(S),y=h(S),r[S.id]=y,S.addEventListener("dispose",d));let E=T.program;n.updateUBOMapping(S,E);let C=e.render.frame;s[S.id]!==C&&(f(S),s[S.id]=C)}function h(S){let T=u();S.__bindingPointIndex=T;let y=i.createBuffer(),E=S.__size,C=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,E,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,y),y}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){let T=r[S.id],y=S.uniforms,E=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let C=0,R=y.length;C<R;C++){let M=Array.isArray(y[C])?y[C]:[y[C]];for(let v=0,_=M.length;v<_;v++){let A=M[v];if(p(A,C,v,E)===!0){let L=A.__offset,U=Array.isArray(A.value)?A.value:[A.value],P=0;for(let V=0;V<U.length;V++){let F=U[V],W=x(F);typeof F=="number"||typeof F=="boolean"?(A.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,L+P,A.__data)):F.isMatrix3?(A.__data[0]=F.elements[0],A.__data[1]=F.elements[1],A.__data[2]=F.elements[2],A.__data[3]=0,A.__data[4]=F.elements[3],A.__data[5]=F.elements[4],A.__data[6]=F.elements[5],A.__data[7]=0,A.__data[8]=F.elements[6],A.__data[9]=F.elements[7],A.__data[10]=F.elements[8],A.__data[11]=0):(F.toArray(A.__data,P),P+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(S,T,y,E){let C=S.value,R=T+"_"+y;if(E[R]===void 0)return typeof C=="number"||typeof C=="boolean"?E[R]=C:E[R]=C.clone(),!0;{let M=E[R];if(typeof C=="number"||typeof C=="boolean"){if(M!==C)return E[R]=C,!0}else if(M.equals(C)===!1)return M.copy(C),!0}return!1}function g(S){let T=S.uniforms,y=0,E=16;for(let R=0,M=T.length;R<M;R++){let v=Array.isArray(T[R])?T[R]:[T[R]];for(let _=0,A=v.length;_<A;_++){let L=v[_],U=Array.isArray(L.value)?L.value:[L.value];for(let P=0,V=U.length;P<V;P++){let F=U[P],W=x(F),H=y%E,te=H%W.boundary,ae=H+te;y+=te,ae!==0&&E-ae<W.storage&&(y+=E-ae),L.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=y,y+=W.storage}}}let C=y%E;return C>0&&(y+=E-C),S.__size=y,S.__cache={},this}function x(S){let T={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(T.boundary=4,T.storage=4):S.isVector2?(T.boundary=8,T.storage=8):S.isVector3||S.isColor?(T.boundary=16,T.storage=12):S.isVector4?(T.boundary=16,T.storage=16):S.isMatrix3?(T.boundary=48,T.storage=48):S.isMatrix4?(T.boundary=64,T.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),T}function d(S){let T=S.target;T.removeEventListener("dispose",d);let y=o.indexOf(T.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(r[T.id]),delete r[T.id],delete s[T.id]}function m(){for(let S in r)i.deleteBuffer(r[S]);o=[],r={},s={}}return{bind:l,update:c,dispose:m}}var nl=class{constructor(e={}){let{canvas:t=Ku(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),x=new Int32Array(4),d=null,m=null,S=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=yn,this.toneMapping=_i,this.toneMappingExposure=1;let y=this,E=!1,C=0,R=0,M=null,v=-1,_=null,A=new Tt,L=new Tt,U=null,P=new je(0),V=0,F=t.width,W=t.height,H=1,te=null,ae=null,ye=new Tt(0,0,F,W),Be=new Tt(0,0,F,W),it=!1,Y=new Es,ne=!1,ve=!1;this.transmissionResolutionScale=1;let ce=new Mt,ie=new Mt,Se=new k,ke=new Tt,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function Ut(){return M===null?H:1}let N=n;function bn(w,B){return t.getContext(w,B)}try{let w={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"172"}`),t.addEventListener("webglcontextlost",j,!1),t.addEventListener("webglcontextrestored",xe,!1),t.addEventListener("webglcontextcreationerror",ge,!1),N===null){let B="webgl2";if(N=bn(B,w),N===null)throw bn(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let rt,st,Pe,St,Ie,I,b,G,K,ee,J,Re,me,be,lt,oe,we,Ne,Ve,Te,ot,$e,bt,O;function fe(){rt=new Km(N),rt.init(),$e=new Cx(N,rt),st=new Xm(N,rt,e,$e),Pe=new Ax(N,rt),st.reverseDepthBuffer&&f&&Pe.buffers.depth.setReversed(!0),St=new eg(N),Ie=new dx,I=new Ex(N,rt,Pe,Ie,st,$e,St),b=new Ym(y),G=new $m(y),K=new ap(N),bt=new Gm(N,K),ee=new jm(N,K,St,bt),J=new ng(N,ee,K,St),Ve=new tg(N,st,I),oe=new qm(Ie),Re=new fx(y,b,G,rt,st,bt,oe),me=new Dx(y,Ie),be=new mx,lt=new Mx(rt),Ne=new Hm(y,b,G,Pe,J,p,l),we=new wx(y,J,st),O=new Ux(N,St,st,Pe),Te=new Wm(N,rt,St),ot=new Qm(N,rt,St),St.programs=Re.programs,y.capabilities=st,y.extensions=rt,y.properties=Ie,y.renderLists=be,y.shadowMap=we,y.state=Pe,y.info=St}fe();let Z=new Xc(y,N);this.xr=Z,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let w=rt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=rt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(w){w!==void 0&&(H=w,this.setSize(F,W,!1))},this.getSize=function(w){return w.set(F,W)},this.setSize=function(w,B,X=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=w,W=B,t.width=Math.floor(w*H),t.height=Math.floor(B*H),X===!0&&(t.style.width=w+"px",t.style.height=B+"px"),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(F*H,W*H).floor()},this.setDrawingBufferSize=function(w,B,X){F=w,W=B,H=X,t.width=Math.floor(w*X),t.height=Math.floor(B*X),this.setViewport(0,0,w,B)},this.getCurrentViewport=function(w){return w.copy(A)},this.getViewport=function(w){return w.copy(ye)},this.setViewport=function(w,B,X,q){w.isVector4?ye.set(w.x,w.y,w.z,w.w):ye.set(w,B,X,q),Pe.viewport(A.copy(ye).multiplyScalar(H).round())},this.getScissor=function(w){return w.copy(Be)},this.setScissor=function(w,B,X,q){w.isVector4?Be.set(w.x,w.y,w.z,w.w):Be.set(w,B,X,q),Pe.scissor(L.copy(Be).multiplyScalar(H).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(w){Pe.setScissorTest(it=w)},this.setOpaqueSort=function(w){te=w},this.setTransparentSort=function(w){ae=w},this.getClearColor=function(w){return w.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor.apply(Ne,arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha.apply(Ne,arguments)},this.clear=function(w=!0,B=!0,X=!0){let q=0;if(w){let z=!1;if(M!==null){let re=M.texture.format;z=re===wa||re===Sa||re===ba}if(z){let re=M.texture.type,de=re===$n||re===Vi||re===ki||re===fr||re===va||re===Ma,Me=Ne.getClearColor(),Ae=Ne.getClearAlpha(),He=Me.r,Xe=Me.g,De=Me.b;de?(g[0]=He,g[1]=Xe,g[2]=De,g[3]=Ae,N.clearBufferuiv(N.COLOR,0,g)):(x[0]=He,x[1]=Xe,x[2]=De,x[3]=Ae,N.clearBufferiv(N.COLOR,0,x))}else q|=N.COLOR_BUFFER_BIT}B&&(q|=N.DEPTH_BUFFER_BIT),X&&(q|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",j,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Ne.dispose(),be.dispose(),lt.dispose(),Ie.dispose(),b.dispose(),G.dispose(),J.dispose(),bt.dispose(),O.dispose(),Re.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Ph),Z.removeEventListener("sessionend",Lh),Zi.stop()};function j(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function xe(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let w=St.autoReset,B=we.enabled,X=we.autoUpdate,q=we.needsUpdate,z=we.type;fe(),St.autoReset=w,we.enabled=B,we.autoUpdate=X,we.needsUpdate=q,we.type=z}function ge(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Je(w){let B=w.target;B.removeEventListener("dispose",Je),Lt(B)}function Lt(w){Kt(w),Ie.remove(w)}function Kt(w){let B=Ie.get(w).programs;B!==void 0&&(B.forEach(function(X){Re.releaseProgram(X)}),w.isShaderMaterial&&Re.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,X,q,z,re){B===null&&(B=vt);let de=z.isMesh&&z.matrixWorld.determinant()<0,Me=_d(w,B,X,q,z);Pe.setMaterial(q,de);let Ae=X.index,He=1;if(q.wireframe===!0){if(Ae=ee.getWireframeAttribute(X),Ae===void 0)return;He=2}let Xe=X.drawRange,De=X.attributes.position,ct=Xe.start*He,dt=(Xe.start+Xe.count)*He;re!==null&&(ct=Math.max(ct,re.start*He),dt=Math.min(dt,(re.start+re.count)*He)),Ae!==null?(ct=Math.max(ct,0),dt=Math.min(dt,Ae.count)):De!=null&&(ct=Math.max(ct,0),dt=Math.min(dt,De.count));let Ot=dt-ct;if(Ot<0||Ot===1/0)return;bt.setup(z,q,Me,X,Ae);let Dt,ft=Te;if(Ae!==null&&(Dt=K.get(Ae),ft=ot,ft.setIndex(Dt)),z.isMesh)q.wireframe===!0?(Pe.setLineWidth(q.wireframeLinewidth*Ut()),ft.setMode(N.LINES)):ft.setMode(N.TRIANGLES);else if(z.isLine){let Ue=q.linewidth;Ue===void 0&&(Ue=1),Pe.setLineWidth(Ue*Ut()),z.isLineSegments?ft.setMode(N.LINES):z.isLineLoop?ft.setMode(N.LINE_LOOP):ft.setMode(N.LINE_STRIP)}else z.isPoints?ft.setMode(N.POINTS):z.isSprite&&ft.setMode(N.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)ft.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))ft.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ue=z._multiDrawStarts,Yt=z._multiDrawCounts,pt=z._multiDrawCount,On=Ae?K.get(Ae).bytesPerElement:1,wr=Ie.get(q).currentProgram.getUniforms();for(let pn=0;pn<pt;pn++)wr.setValue(N,"_gl_DrawID",pn),ft.render(Ue[pn]/On,Yt[pn])}else if(z.isInstancedMesh)ft.renderInstances(ct,Ot,z.count);else if(X.isInstancedBufferGeometry){let Ue=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Yt=Math.min(X.instanceCount,Ue);ft.renderInstances(ct,Ot,Yt)}else ft.render(ct,Ot)};function _t(w,B,X){w.transparent===!0&&w.side===un&&w.forceSinglePass===!1?(w.side=Jt,w.needsUpdate=!0,co(w,B,X),w.side=fi,w.needsUpdate=!0,co(w,B,X),w.side=un):co(w,B,X)}this.compile=function(w,B,X=null){X===null&&(X=w),m=lt.get(X),m.init(B),T.push(m),X.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(m.pushLight(z),z.castShadow&&m.pushShadow(z))}),w!==X&&w.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(m.pushLight(z),z.castShadow&&m.pushShadow(z))}),m.setupLights();let q=new Set;return w.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let re=z.material;if(re)if(Array.isArray(re))for(let de=0;de<re.length;de++){let Me=re[de];_t(Me,X,z),q.add(Me)}else _t(re,X,z),q.add(re)}),T.pop(),m=null,q},this.compileAsync=function(w,B,X=null){let q=this.compile(w,B,X);return new Promise(z=>{function re(){if(q.forEach(function(de){Ie.get(de).currentProgram.isReady()&&q.delete(de)}),q.size===0){z(w);return}setTimeout(re,10)}rt.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let Fn=null;function ri(w){Fn&&Fn(w)}function Ph(){Zi.stop()}function Lh(){Zi.start()}let Zi=new Ef;Zi.setAnimationLoop(ri),typeof self<"u"&&Zi.setContext(self),this.setAnimationLoop=function(w){Fn=w,Z.setAnimationLoop(w),w===null?Zi.stop():Zi.start()},Z.addEventListener("sessionstart",Ph),Z.addEventListener("sessionend",Lh),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(B),B=Z.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,B,M),m=lt.get(w,T.length),m.init(B),T.push(m),ie.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Y.setFromProjectionMatrix(ie),ve=this.localClippingEnabled,ne=oe.init(this.clippingPlanes,ve),d=be.get(w,S.length),d.init(),S.push(d),Z.enabled===!0&&Z.isPresenting===!0){let re=y.xr.getDepthSensingMesh();re!==null&&Al(re,B,-1/0,y.sortObjects)}Al(w,B,0,y.sortObjects),d.finish(),y.sortObjects===!0&&d.sort(te,ae),tt=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,tt&&Ne.addToRenderList(d,w),this.info.render.frame++,ne===!0&&oe.beginShadows();let X=m.state.shadowsArray;we.render(X,w,B),ne===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=d.opaque,z=d.transmissive;if(m.setupLights(),B.isArrayCamera){let re=B.cameras;if(z.length>0)for(let de=0,Me=re.length;de<Me;de++){let Ae=re[de];Uh(q,z,w,Ae)}tt&&Ne.render(w);for(let de=0,Me=re.length;de<Me;de++){let Ae=re[de];Dh(d,w,Ae,Ae.viewport)}}else z.length>0&&Uh(q,z,w,B),tt&&Ne.render(w),Dh(d,w,B);M!==null&&R===0&&(I.updateMultisampleRenderTarget(M),I.updateRenderTargetMipmap(M)),w.isScene===!0&&w.onAfterRender(y,w,B),bt.resetDefaultState(),v=-1,_=null,T.pop(),T.length>0?(m=T[T.length-1],ne===!0&&oe.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,S.pop(),S.length>0?d=S[S.length-1]:d=null};function Al(w,B,X,q){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)X=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Y.intersectsSprite(w)){q&&ke.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ie);let de=J.update(w),Me=w.material;Me.visible&&d.push(w,de,Me,X,ke.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Y.intersectsObject(w))){let de=J.update(w),Me=w.material;if(q&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ke.copy(w.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),ke.copy(de.boundingSphere.center)),ke.applyMatrix4(w.matrixWorld).applyMatrix4(ie)),Array.isArray(Me)){let Ae=de.groups;for(let He=0,Xe=Ae.length;He<Xe;He++){let De=Ae[He],ct=Me[De.materialIndex];ct&&ct.visible&&d.push(w,de,ct,X,ke.z,De)}}else Me.visible&&d.push(w,de,Me,X,ke.z,null)}}let re=w.children;for(let de=0,Me=re.length;de<Me;de++)Al(re[de],B,X,q)}function Dh(w,B,X,q){let z=w.opaque,re=w.transmissive,de=w.transparent;m.setupLightsView(X),ne===!0&&oe.setGlobalState(y.clippingPlanes,X),q&&Pe.viewport(A.copy(q)),z.length>0&&lo(z,B,X),re.length>0&&lo(re,B,X),de.length>0&&lo(de,B,X),Pe.buffers.depth.setTest(!0),Pe.buffers.depth.setMask(!0),Pe.buffers.color.setMask(!0),Pe.setPolygonOffset(!1)}function Uh(w,B,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[q.id]===void 0&&(m.state.transmissionRenderTarget[q.id]=new cn(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float")?Hi:$n,minFilter:zi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ut.workingColorSpace}));let re=m.state.transmissionRenderTarget[q.id],de=q.viewport||A;re.setSize(de.z*y.transmissionResolutionScale,de.w*y.transmissionResolutionScale);let Me=y.getRenderTarget();y.setRenderTarget(re),y.getClearColor(P),V=y.getClearAlpha(),V<1&&y.setClearColor(16777215,.5),y.clear(),tt&&Ne.render(X);let Ae=y.toneMapping;y.toneMapping=_i;let He=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),m.setupLightsView(q),ne===!0&&oe.setGlobalState(y.clippingPlanes,q),lo(w,X,q),I.updateMultisampleRenderTarget(re),I.updateRenderTargetMipmap(re),rt.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let De=0,ct=B.length;De<ct;De++){let dt=B[De],Ot=dt.object,Dt=dt.geometry,ft=dt.material,Ue=dt.group;if(ft.side===un&&Ot.layers.test(q.layers)){let Yt=ft.side;ft.side=Jt,ft.needsUpdate=!0,Nh(Ot,X,q,Dt,ft,Ue),ft.side=Yt,ft.needsUpdate=!0,Xe=!0}}Xe===!0&&(I.updateMultisampleRenderTarget(re),I.updateRenderTargetMipmap(re))}y.setRenderTarget(Me),y.setClearColor(P,V),He!==void 0&&(q.viewport=He),y.toneMapping=Ae}function lo(w,B,X){let q=B.isScene===!0?B.overrideMaterial:null;for(let z=0,re=w.length;z<re;z++){let de=w[z],Me=de.object,Ae=de.geometry,He=q===null?de.material:q,Xe=de.group;Me.layers.test(X.layers)&&Nh(Me,B,X,Ae,He,Xe)}}function Nh(w,B,X,q,z,re){w.onBeforeRender(y,B,X,q,z,re),w.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),z.onBeforeRender(y,B,X,q,w,re),z.transparent===!0&&z.side===un&&z.forceSinglePass===!1?(z.side=Jt,z.needsUpdate=!0,y.renderBufferDirect(X,B,q,z,w,re),z.side=fi,z.needsUpdate=!0,y.renderBufferDirect(X,B,q,z,w,re),z.side=un):y.renderBufferDirect(X,B,q,z,w,re),w.onAfterRender(y,B,X,q,z,re)}function co(w,B,X){B.isScene!==!0&&(B=vt);let q=Ie.get(w),z=m.state.lights,re=m.state.shadowsArray,de=z.state.version,Me=Re.getParameters(w,z.state,re,B,X),Ae=Re.getProgramCacheKey(Me),He=q.programs;q.environment=w.isMeshStandardMaterial?B.environment:null,q.fog=B.fog,q.envMap=(w.isMeshStandardMaterial?G:b).get(w.envMap||q.environment),q.envMapRotation=q.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,He===void 0&&(w.addEventListener("dispose",Je),He=new Map,q.programs=He);let Xe=He.get(Ae);if(Xe!==void 0){if(q.currentProgram===Xe&&q.lightsStateVersion===de)return Oh(w,Me),Xe}else Me.uniforms=Re.getUniforms(w),w.onBeforeCompile(Me,y),Xe=Re.acquireProgram(Me,Ae),He.set(Ae,Xe),q.uniforms=Me.uniforms;let De=q.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(De.clippingPlanes=oe.uniform),Oh(w,Me),q.needsLights=vd(w),q.lightsStateVersion=de,q.needsLights&&(De.ambientLightColor.value=z.state.ambient,De.lightProbe.value=z.state.probe,De.directionalLights.value=z.state.directional,De.directionalLightShadows.value=z.state.directionalShadow,De.spotLights.value=z.state.spot,De.spotLightShadows.value=z.state.spotShadow,De.rectAreaLights.value=z.state.rectArea,De.ltc_1.value=z.state.rectAreaLTC1,De.ltc_2.value=z.state.rectAreaLTC2,De.pointLights.value=z.state.point,De.pointLightShadows.value=z.state.pointShadow,De.hemisphereLights.value=z.state.hemi,De.directionalShadowMap.value=z.state.directionalShadowMap,De.directionalShadowMatrix.value=z.state.directionalShadowMatrix,De.spotShadowMap.value=z.state.spotShadowMap,De.spotLightMatrix.value=z.state.spotLightMatrix,De.spotLightMap.value=z.state.spotLightMap,De.pointShadowMap.value=z.state.pointShadowMap,De.pointShadowMatrix.value=z.state.pointShadowMatrix),q.currentProgram=Xe,q.uniformsList=null,Xe}function Fh(w){if(w.uniformsList===null){let B=w.currentProgram.getUniforms();w.uniformsList=Jr.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function Oh(w,B){let X=Ie.get(w);X.outputColorSpace=B.outputColorSpace,X.batching=B.batching,X.batchingColor=B.batchingColor,X.instancing=B.instancing,X.instancingColor=B.instancingColor,X.instancingMorph=B.instancingMorph,X.skinning=B.skinning,X.morphTargets=B.morphTargets,X.morphNormals=B.morphNormals,X.morphColors=B.morphColors,X.morphTargetsCount=B.morphTargetsCount,X.numClippingPlanes=B.numClippingPlanes,X.numIntersection=B.numClipIntersection,X.vertexAlphas=B.vertexAlphas,X.vertexTangents=B.vertexTangents,X.toneMapping=B.toneMapping}function _d(w,B,X,q,z){B.isScene!==!0&&(B=vt),I.resetTextureUnits();let re=B.fog,de=q.isMeshStandardMaterial?B.environment:null,Me=M===null?y.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:or,Ae=(q.isMeshStandardMaterial?G:b).get(q.envMap||de),He=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Xe=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),De=!!X.morphAttributes.position,ct=!!X.morphAttributes.normal,dt=!!X.morphAttributes.color,Ot=_i;q.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(Ot=y.toneMapping);let Dt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ft=Dt!==void 0?Dt.length:0,Ue=Ie.get(q),Yt=m.state.lights;if(ne===!0&&(ve===!0||w!==_)){let rn=w===_&&q.id===v;oe.setState(q,w,rn)}let pt=!1;q.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==Yt.state.version||Ue.outputColorSpace!==Me||z.isBatchedMesh&&Ue.batching===!1||!z.isBatchedMesh&&Ue.batching===!0||z.isBatchedMesh&&Ue.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Ue.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Ue.instancing===!1||!z.isInstancedMesh&&Ue.instancing===!0||z.isSkinnedMesh&&Ue.skinning===!1||!z.isSkinnedMesh&&Ue.skinning===!0||z.isInstancedMesh&&Ue.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ue.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ue.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ue.instancingMorph===!1&&z.morphTexture!==null||Ue.envMap!==Ae||q.fog===!0&&Ue.fog!==re||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==oe.numPlanes||Ue.numIntersection!==oe.numIntersection)||Ue.vertexAlphas!==He||Ue.vertexTangents!==Xe||Ue.morphTargets!==De||Ue.morphNormals!==ct||Ue.morphColors!==dt||Ue.toneMapping!==Ot||Ue.morphTargetsCount!==ft)&&(pt=!0):(pt=!0,Ue.__version=q.version);let On=Ue.currentProgram;pt===!0&&(On=co(q,B,z));let wr=!1,pn=!1,as=!1,Ct=On.getUniforms(),Sn=Ue.uniforms;if(Pe.useProgram(On.program)&&(wr=!0,pn=!0,as=!0),q.id!==v&&(v=q.id,pn=!0),wr||_!==w){Pe.buffers.depth.getReversed()?(ce.copy(w.projectionMatrix),Qu(ce),ef(ce),Ct.setValue(N,"projectionMatrix",ce)):Ct.setValue(N,"projectionMatrix",w.projectionMatrix),Ct.setValue(N,"viewMatrix",w.matrixWorldInverse);let on=Ct.map.cameraPosition;on!==void 0&&on.setValue(N,Se.setFromMatrixPosition(w.matrixWorld)),st.logarithmicDepthBuffer&&Ct.setValue(N,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Ct.setValue(N,"isOrthographic",w.isOrthographicCamera===!0),_!==w&&(_=w,pn=!0,as=!0)}if(z.isSkinnedMesh){Ct.setOptional(N,z,"bindMatrix"),Ct.setOptional(N,z,"bindMatrixInverse");let rn=z.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),Ct.setValue(N,"boneTexture",rn.boneTexture,I))}z.isBatchedMesh&&(Ct.setOptional(N,z,"batchingTexture"),Ct.setValue(N,"batchingTexture",z._matricesTexture,I),Ct.setOptional(N,z,"batchingIdTexture"),Ct.setValue(N,"batchingIdTexture",z._indirectTexture,I),Ct.setOptional(N,z,"batchingColorTexture"),z._colorsTexture!==null&&Ct.setValue(N,"batchingColorTexture",z._colorsTexture,I));let wn=X.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&Ve.update(z,X,On),(pn||Ue.receiveShadow!==z.receiveShadow)&&(Ue.receiveShadow=z.receiveShadow,Ct.setValue(N,"receiveShadow",z.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Sn.envMap.value=Ae,Sn.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&B.environment!==null&&(Sn.envMapIntensity.value=B.environmentIntensity),pn&&(Ct.setValue(N,"toneMappingExposure",y.toneMappingExposure),Ue.needsLights&&yd(Sn,as),re&&q.fog===!0&&me.refreshFogUniforms(Sn,re),me.refreshMaterialUniforms(Sn,q,H,W,m.state.transmissionRenderTarget[w.id]),Jr.upload(N,Fh(Ue),Sn,I)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Jr.upload(N,Fh(Ue),Sn,I),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Ct.setValue(N,"center",z.center),Ct.setValue(N,"modelViewMatrix",z.modelViewMatrix),Ct.setValue(N,"normalMatrix",z.normalMatrix),Ct.setValue(N,"modelMatrix",z.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let rn=q.uniformsGroups;for(let on=0,El=rn.length;on<El;on++){let Ji=rn[on];O.update(Ji,On),O.bind(Ji,On)}}return On}function yd(w,B){w.ambientLightColor.needsUpdate=B,w.lightProbe.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function vd(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(w,B,X){Ie.get(w.texture).__webglTexture=B,Ie.get(w.depthTexture).__webglTexture=X;let q=Ie.get(w);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=X===void 0,q.__autoAllocateDepthBuffer||rt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,B){let X=Ie.get(w);X.__webglFramebuffer=B,X.__useDefaultFramebuffer=B===void 0};let Md=N.createFramebuffer();this.setRenderTarget=function(w,B=0,X=0){M=w,C=B,R=X;let q=!0,z=null,re=!1,de=!1;if(w){let Ae=Ie.get(w);if(Ae.__useDefaultFramebuffer!==void 0)Pe.bindFramebuffer(N.FRAMEBUFFER,null),q=!1;else if(Ae.__webglFramebuffer===void 0)I.setupRenderTarget(w);else if(Ae.__hasExternalTextures)I.rebindTextures(w,Ie.get(w.texture).__webglTexture,Ie.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let De=w.depthTexture;if(Ae.__boundDepthTexture!==De){if(De!==null&&Ie.has(De)&&(w.width!==De.image.width||w.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(w)}}let He=w.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(de=!0);let Xe=Ie.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Xe[B])?z=Xe[B][X]:z=Xe[B],re=!0):w.samples>0&&I.useMultisampledRTT(w)===!1?z=Ie.get(w).__webglMultisampledFramebuffer:Array.isArray(Xe)?z=Xe[X]:z=Xe,A.copy(w.viewport),L.copy(w.scissor),U=w.scissorTest}else A.copy(ye).multiplyScalar(H).floor(),L.copy(Be).multiplyScalar(H).floor(),U=it;if(X!==0&&(z=Md),Pe.bindFramebuffer(N.FRAMEBUFFER,z)&&q&&Pe.drawBuffers(w,z),Pe.viewport(A),Pe.scissor(L),Pe.setScissorTest(U),re){let Ae=Ie.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ae.__webglTexture,X)}else if(de){let Ae=Ie.get(w.texture),He=B;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ae.__webglTexture,X,He)}else if(w!==null&&X!==0){let Ae=Ie.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ae.__webglTexture,X)}v=-1},this.readRenderTargetPixels=function(w,B,X,q,z,re,de){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Ie.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&de!==void 0&&(Me=Me[de]),Me){Pe.bindFramebuffer(N.FRAMEBUFFER,Me);try{let Ae=w.texture,He=Ae.format,Xe=Ae.type;if(!st.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!st.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-q&&X>=0&&X<=w.height-z&&N.readPixels(B,X,q,z,$e.convert(He),$e.convert(Xe),re)}finally{let Ae=M!==null?Ie.get(M).__webglFramebuffer:null;Pe.bindFramebuffer(N.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(w,B,X,q,z,re,de){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Ie.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&de!==void 0&&(Me=Me[de]),Me){let Ae=w.texture,He=Ae.format,Xe=Ae.type;if(!st.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!st.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=w.width-q&&X>=0&&X<=w.height-z){Pe.bindFramebuffer(N.FRAMEBUFFER,Me);let De=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,De),N.bufferData(N.PIXEL_PACK_BUFFER,re.byteLength,N.STREAM_READ),N.readPixels(B,X,q,z,$e.convert(He),$e.convert(Xe),0);let ct=M!==null?Ie.get(M).__webglFramebuffer:null;Pe.bindFramebuffer(N.FRAMEBUFFER,ct);let dt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await ju(N,dt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,De),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,re),N.deleteBuffer(De),N.deleteSync(dt),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,B=null,X=0){w.isTexture!==!0&&(dr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,w=arguments[1]);let q=Math.pow(2,-X),z=Math.floor(w.image.width*q),re=Math.floor(w.image.height*q),de=B!==null?B.x:0,Me=B!==null?B.y:0;I.setTexture2D(w,0),N.copyTexSubImage2D(N.TEXTURE_2D,X,0,0,de,Me,z,re),Pe.unbindTexture()};let bd=N.createFramebuffer(),Sd=N.createFramebuffer();this.copyTextureToTexture=function(w,B,X=null,q=null,z=0,re=null){w.isTexture!==!0&&(dr("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,w=arguments[1],B=arguments[2],re=arguments[3]||0,X=null),re===null&&(z!==0?(dr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),re=z,z=0):re=0);let de,Me,Ae,He,Xe,De,ct,dt,Ot,Dt=w.isCompressedTexture?w.mipmaps[re]:w.image;if(X!==null)de=X.max.x-X.min.x,Me=X.max.y-X.min.y,Ae=X.isBox3?X.max.z-X.min.z:1,He=X.min.x,Xe=X.min.y,De=X.isBox3?X.min.z:0;else{let wn=Math.pow(2,-z);de=Math.floor(Dt.width*wn),Me=Math.floor(Dt.height*wn),w.isDataArrayTexture?Ae=Dt.depth:w.isData3DTexture?Ae=Math.floor(Dt.depth*wn):Ae=1,He=0,Xe=0,De=0}q!==null?(ct=q.x,dt=q.y,Ot=q.z):(ct=0,dt=0,Ot=0);let ft=$e.convert(B.format),Ue=$e.convert(B.type),Yt;B.isData3DTexture?(I.setTexture3D(B,0),Yt=N.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(I.setTexture2DArray(B,0),Yt=N.TEXTURE_2D_ARRAY):(I.setTexture2D(B,0),Yt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,B.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,B.unpackAlignment);let pt=N.getParameter(N.UNPACK_ROW_LENGTH),On=N.getParameter(N.UNPACK_IMAGE_HEIGHT),wr=N.getParameter(N.UNPACK_SKIP_PIXELS),pn=N.getParameter(N.UNPACK_SKIP_ROWS),as=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Dt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Dt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,He),N.pixelStorei(N.UNPACK_SKIP_ROWS,Xe),N.pixelStorei(N.UNPACK_SKIP_IMAGES,De);let Ct=w.isDataArrayTexture||w.isData3DTexture,Sn=B.isDataArrayTexture||B.isData3DTexture;if(w.isDepthTexture){let wn=Ie.get(w),rn=Ie.get(B),on=Ie.get(wn.__renderTarget),El=Ie.get(rn.__renderTarget);Pe.bindFramebuffer(N.READ_FRAMEBUFFER,on.__webglFramebuffer),Pe.bindFramebuffer(N.DRAW_FRAMEBUFFER,El.__webglFramebuffer);for(let Ji=0;Ji<Ae;Ji++)Ct&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ie.get(w).__webglTexture,z,De+Ji),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ie.get(B).__webglTexture,re,Ot+Ji)),N.blitFramebuffer(He,Xe,de,Me,ct,dt,de,Me,N.DEPTH_BUFFER_BIT,N.NEAREST);Pe.bindFramebuffer(N.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(z!==0||w.isRenderTargetTexture||Ie.has(w)){let wn=Ie.get(w),rn=Ie.get(B);Pe.bindFramebuffer(N.READ_FRAMEBUFFER,bd),Pe.bindFramebuffer(N.DRAW_FRAMEBUFFER,Sd);for(let on=0;on<Ae;on++)Ct?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,wn.__webglTexture,z,De+on):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,wn.__webglTexture,z),Sn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,rn.__webglTexture,re,Ot+on):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,rn.__webglTexture,re),z!==0?N.blitFramebuffer(He,Xe,de,Me,ct,dt,de,Me,N.COLOR_BUFFER_BIT,N.NEAREST):Sn?N.copyTexSubImage3D(Yt,re,ct,dt,Ot+on,He,Xe,de,Me):N.copyTexSubImage2D(Yt,re,ct,dt,He,Xe,de,Me);Pe.bindFramebuffer(N.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Sn?w.isDataTexture||w.isData3DTexture?N.texSubImage3D(Yt,re,ct,dt,Ot,de,Me,Ae,ft,Ue,Dt.data):B.isCompressedArrayTexture?N.compressedTexSubImage3D(Yt,re,ct,dt,Ot,de,Me,Ae,ft,Dt.data):N.texSubImage3D(Yt,re,ct,dt,Ot,de,Me,Ae,ft,Ue,Dt):w.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,re,ct,dt,de,Me,ft,Ue,Dt.data):w.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,re,ct,dt,Dt.width,Dt.height,ft,Dt.data):N.texSubImage2D(N.TEXTURE_2D,re,ct,dt,de,Me,ft,Ue,Dt);N.pixelStorei(N.UNPACK_ROW_LENGTH,pt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,On),N.pixelStorei(N.UNPACK_SKIP_PIXELS,wr),N.pixelStorei(N.UNPACK_SKIP_ROWS,pn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,as),re===0&&B.generateMipmaps&&N.generateMipmap(Yt),Pe.unbindTexture()},this.copyTextureToTexture3D=function(w,B,X=null,q=null,z=0){return w.isTexture!==!0&&(dr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,q=arguments[1]||null,w=arguments[2],B=arguments[3],z=arguments[4]||0),dr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,B,X,q,z)},this.initRenderTarget=function(w){Ie.get(w).__webglFramebuffer===void 0&&I.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?I.setTextureCube(w,0):w.isData3DTexture?I.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?I.setTexture2DArray(w,0):I.setTexture2D(w,0),Pe.unbindTexture()},this.resetState=function(){C=0,R=0,M=null,Pe.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};var qs=new k;function In(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;qs.copy(e),qs[n]=0,qs.normalize();let c=.5*o/(o+a),h=1-qs.angleTo(i)/l;return Math.sign(qs[t])===1?h*c:a/(o+a)+c+c*(1-h)}var rl=class extends Zn{constructor(e=1,t=1,n=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,t/2,n/2,s),super(1,1,1,r,r,r),r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new k,l=new k,c=new k(e,t,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,p=h.length/6,g=new k,x=.5/r;for(let d=0,m=0;d<h.length;d+=3,m+=2)switch(a.fromArray(h,d),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[d+0]=c.x*Math.sign(a.x)+l.x*s,h[d+1]=c.y*Math.sign(a.y)+l.y*s,h[d+2]=c.z*Math.sign(a.z)+l.z*s,u[d+0]=l.x,u[d+1]=l.y,u[d+2]=l.z,Math.floor(d/p)){case 0:g.set(1,0,0),f[m+0]=In(g,l,"z","y",s,n),f[m+1]=1-In(g,l,"y","z",s,t);break;case 1:g.set(-1,0,0),f[m+0]=1-In(g,l,"z","y",s,n),f[m+1]=1-In(g,l,"y","z",s,t);break;case 2:g.set(0,1,0),f[m+0]=1-In(g,l,"x","z",s,e),f[m+1]=In(g,l,"z","x",s,n);break;case 3:g.set(0,-1,0),f[m+0]=1-In(g,l,"x","z",s,e),f[m+1]=1-In(g,l,"z","x",s,n);break;case 4:g.set(0,0,1),f[m+0]=1-In(g,l,"x","y",s,e),f[m+1]=1-In(g,l,"y","x",s,t);break;case 5:g.set(0,0,-1),f[m+0]=In(g,l,"x","y",s,e),f[m+1]=1-In(g,l,"y","x",s,t);break}}};function Df(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new Ft,c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p])}if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let p=i[f].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in s){let u=Lf(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let p=[];for(let x=0;x<o[h].length;++x)p.push(o[h][x][f]);let g=Lf(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Lf(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let o=new e(s),a=new Nt(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,p=h.count;f<p;f++)for(let g=0;g<t;g++){let x=h.getComponent(f,g);a.setComponent(f+u,g,x)}}else o.set(h.array,l);l+=h.count*t}return r!==void 0&&(a.gpuType=r),a}var Pn=(...i)=>new k(...i),$=Math.PI,_e=(i,e=0,t=0,n=0)=>{let r=new gi;return i?.add(r),r.position.set(e,t,n),r},Uf=78,le=()=>(Uf=Uf*16807%2147483647)/2147483647,Ge=[14068874,2],Fe=[9659470,2],Ye=1579034,pe=[10593444,8,0,.7],qe=[11635284,-1,0,.6],xt=[16773335,0],tn=15129024,vn=[16766608,-1,1.6],Gi=[16720909,-1,1.8],Zs=[7626068,5],Ht=[5795451,5,.25,.9],It={witness:{value:null},fabric:{value:null},props:{value:null},sky:{value:null},nerve:{value:0},jaw:{value:0},alarm:{value:0},blink:{value:0},lightning:{value:0},atlas:{value:null},face:{value:null},photo:{value:null},contactA:{value:Pn(0,-50,0)},contactB:{value:Pn(0,-50,0)},time:{value:0},beam:{value:1},power:{value:0},shadow:{value:null},lightMatrix:{value:new Mt},shade:{value:0},drive:{value:0}},Nf=new Zt({uniforms:It,side:un,vertexShader:`
 attribute vec3 pigment;attribute vec3 surface;
 varying vec3 P,N,C,S;varying vec2 U;varying vec4 L;
 uniform mat4 lightMatrix;
 uniform float nerve,jaw,alarm,blink;
 void main(){
 vec3 local=position;
 if(surface.x>9.5&&surface.x<11.5){
   float center=uv.x-.5;
   if(surface.x<10.5){
    float brow=exp(-pow(abs(uv.y-.688)*18.,2.))*exp(-pow(abs(abs(center)-.155)*9.,2.));
    local.y+=brow*(.009*nerve+.002);
    local.y+=exp(-pow(abs(uv.y-.614)*27.,2.))*exp(-pow(abs(abs(center)-.159)*10.,2.))*nerve*.0038;
    local.y-=jaw*.009*(1.-smoothstep(.15,.26,uv.y))*exp(-center*center*38.);
   }else{
    local.y-=alarm*.065*(1.-smoothstep(.175,.29,uv.y))*exp(-center*center*19.);
    local.z+=alarm*.011*exp(-center*center*36.);
   }
 }
 vec4 w=modelMatrix*vec4(local,1.);
 P=w.xyz;N=mat3(modelMatrix)*normal;C=pigment;S=surface;U=uv;L=lightMatrix*w;
 gl_Position=projectionMatrix*viewMatrix*w;
 }`,fragmentShader:`
 uniform sampler2D atlas,face,photo,shadow,witness,fabric,props;
 uniform float lightning,blink,alarm;
 uniform vec3 contactA,contactB;
 float contact(vec3 v){
   return (1.-smoothstep(.0,.13,abs(v.y)))*(1.-smoothstep(.03,.6,length(v.xz*vec2(.93,1.15))));
 }
 vec2 quarter(vec2 uv,float i){
  return .5*(vec2(mod(i,2.),1.-floor(i*.5))+.014+.972*clamp(uv,0.,1.));
 }
 uniform float beam,power,shade,time,drive;
 varying vec3 P,N,C,S;varying vec2 U;varying vec4 L;
 float occ(vec2 p,float d){return step(d,texture2D(shadow,p).x);}
 void main(){
 vec3 n=normalize(N)*(gl_FrontFacing?1.:-1.);
 vec3 base=C;
 float rough=.85;
 if(S.x>-.5){
 if(S.x>15.5){base*=texture2D(props,quarter(U,floor(S.x+.5)-16.)).rgb;}
 else if(S.x>11.5){base*=texture2D(fabric,quarter(U,floor(S.x+.5)-12.)).rgb;}
 else if(S.x>10.5){
  vec3 skin=texture2D(witness,U).rgb;
  float eyes=1.-smoothstep(.016,.052,length(vec2(abs(U.x-.5)-.225,(U.y-.704)*1.86)));
  base*=skin*(1.+eyes*.42);
 }
 else if(S.x>9.5){
 vec2 uv=U;
 float lid=(1.-smoothstep(.018,.056,abs(uv.y-.604)))*(1.-smoothstep(.01,.107,abs(abs(uv.x-.5)-.168)));
 uv.y+=lid*blink*.07;
 base*=texture2D(face,uv).rgb;
 }else if(S.x>8.5)base*=texture2D(photo,U).rgb;
 else{
 vec2 offset=vec2(mod(floor(S.x+.5),3.),2.-floor((S.x+.5)/3.));
 vec2 uv=(offset+.013+.974*fract(U))/3.;
 vec3 tex=texture2DGradEXT(atlas,uv,dFdx(U)*.325,dFdy(U)*.325).rgb;
 base*=tex;
 rough=tex.g;
 vec3 bump=dFdx(tex.g)*normalize(dFdx(P)+vec3(.000001))+dFdy(tex.g)*normalize(dFdy(P)+vec3(.000001));
 n=normalize(n-bump*.58);
 }}
 vec3 v=cameraPosition-P;
 float dist=length(v);v/=max(.001,dist);
 bool outside=P.z>9.15||abs(P.x)>11.5||P.y>10.9;
 float floorY=3.6*floor((P.y+.12)/3.6);
 float level=P.y-floorY;
 vec3 moon=normalize(vec3(-.43,.68,.56));
 float ao=.60+.40*smoothstep(.0,.52,abs(level))+.18*abs(n.y);
 vec3 light=vec3(.34,.405,.48)*(.91+.25*n.y)*ao;
 if(outside)light+=vec3(.33,.46,.59)*max(0.,dot(n,moon));
 float nearWindow=min(abs(8.9-abs(P.z)),abs(11.25-abs(P.x)));
 if(!outside&&P.y>=0.)light+=vec3(.13,.22,.33)*max(0.,1.-nearWindow*.35);
 vec3 bulb=vec3(abs(P.x)<3.4?0.:sign(P.x)*7.4,floorY+2.7,P.z>2.?5.5:(P.z< -3.?-6.:-.5));
 float watts=power;
 if(outside){
 bulb=vec3(sign(P.x)*2.4,2.4,9.65);
 watts=1.;
 if(P.z>18.)bulb=vec3(sign(P.x)*3.9,4.7,25.+floor((P.z-15.)/20.)*20.);
 }
 if(drive>.5&&dist<2.8){watts=.55+.47*sin(P.z*.315);bulb=cameraPosition+vec3(-1.,1.,-.6);}
 vec3 delta=bulb-P;
 light+=vec3(1.,.72,.44)*(.09+watts)*(.28+max(0.,dot(n,normalize(delta))))*3.1/(1.+dot(delta,delta)*.34);
 vec3 q=L.xyz/max(.0001,L.w)*.5+.5;
 float r=length(q.xy-.5);
 float cone=(1.-smoothstep(.15,.49,r))*(.7+.3*(1.-smoothstep(.05,.18,r)))*step(.0,L.w);
 float visibility=1.;
 if(shade>.5&&cone>.001&&q.z<1.){
 float z=q.z-.0008-.00035*(1.-abs(dot(v,n)));
 vec2 a=vec2(.0009,.0009);
 visibility=.18+.205*(occ(q.xy-a,z)+occ(q.xy+a,z)+occ(q.xy+vec2(a.x,-a.y),z)+occ(q.xy+vec2(-a.x,a.y),z));}
 float flash=beam*visibility*cone*2.35/(1.+dist*dist*.086);
 flash*=.62+.38*smoothstep(.22,1.45,dist);
 if(S.x>9.5&&S.x<11.5)flash*=.66;
 if(S.x>8.5&&S.x<9.5)flash*=.43;
 light+=vec3(.48,.66,.92)*lightning*(outside?1.:.63*max(0.,1.-nearWindow*.28));
 light+=vec3(1.,.93,.78)*flash*(.38+.66*abs(dot(n,v)));
 float spec=pow(max(0.,dot(reflect(-v,n),v)),14.)*flash*.09+pow(max(0.,dot(reflect(-v,n),moon)),12.)*.19;
 vec3 rgb=base*(light+vec3(S.y))+spec*(.19+S.z)*(.5+rough);
 if(n.y>.72 && drive<.5)rgb*=1.-.53*max(contact(P-contactA),contact(P-contactB));
 rgb=rgb/(1.+max(vec3(0.),rgb-.70)*.71);
 rgb*=vec3(.97,1.,1.03);
 rgb=mix(rgb,rgb*rgb*(3.-2.*rgb),.14);
 if(S.x>10.5&&S.x<11.5)rgb+=vec3(.51,.56,.58)*(1.-smoothstep(.019,.046,length(vec2(abs(U.x-.5)-.225,(U.y-.704)*1.91))))*base;
 float fog=1.-exp(-dist*(outside?.025:.009));
 fog+=outside?.14*exp(-abs(P.y-.64)*1.3)*smoothstep(1.,10.,dist):0.;
 gl_FragColor=vec4(mix(rgb,vec3(.123,.193,.236),fog),1.);
 }`.replace("texture2DGradEXT","textureGrad")});async function Ff(i){let e=new Ns,t=0;await Promise.all(["atlas","photo","face","witness","fabric","props","sky"].map(async n=>{let r=await e.loadAsync("assets/"+n+".webp");r.anisotropy=2,It[n].value=r,i(++t/7)}))}var Ys=new Map;function Js(i,e,t,n){let[r,s=-1,o=0,a=0]=Array.isArray(t)?t:[t],l=i+"|"+[r,s,o,a,n];if(Ys.has(l))return Ys.get(l);let c=e();c.index&&(c=c.toNonIndexed());let h=c.attributes.position.count,u=new Float32Array(h*3),f=new Float32Array(h*3),p=c.attributes.uv,g=[r>>16,r>>8&255,r&255].map(x=>x/255);for(let x=0;x<h;x++)if(u.set(g,x*3),f.set([s,o,a],x*3),n){let d=c.attributes.normal,m=n[Math.abs(d.getX(x))>.7?2:0],S=n[Math.abs(d.getY(x))>.7?2:1];p.setXY(x,p.getX(x)*m,p.getY(x)*S)}return c.setAttribute("pigment",new Nt(u,3)),c.setAttribute("surface",new Nt(f,3)),Ys.size<1600&&Ys.set(l,c),c}function Kr(i,e,t,n,r){let s=new qt(r,Nf);return s.position.set(e,t,n),i.add(s),s}function D(i,e,t,n,r,s,o,a,l=0,c=0){let h=c?[r/c,s/c,o/c]:null;return Kr(i,e,t,n,Js("b"+[r,s,o,l],()=>l?new rl(r,s,o,1,l):new Zn(r,s,o),a,h))}function Oe(i,e,t,n,r,s,o,a,l=10){return Kr(i,e,t,n,Js("o"+[r,s,o,l],()=>new lr(1,l,Math.ceil(l*.7)).scale(r,s,o),a))}function se(i,e,t,n,r,s,o,a=r,l=10){return Kr(i,e,t,n,Js("t"+[r,s,a,l],()=>new Ps(r,a,s,l),o))}function Ce(i,e,t,n,r,s=n,o=7){let a=Pn(...e),l=Pn(...t),c=se(i,...a.clone().lerp(l,.5).toArray(),s,l.distanceTo(a),r,n,o);return c.quaternion.setFromUnitVectors(Pn(0,1,0),l.sub(a).normalize()),c}function At(i,e,t,n,r,s,o){return Kr(i,e,t,n,Js("r"+[r,s],()=>new Ds(r,s,6,24),o))}function at(i,e=0){i.updateWorldMatrix(!0,!0);let t=i.matrixWorld.clone().invert(),n=new Map,r=[];i.traverse(s=>{if(s.material!==Nf||s.userData.baked)return;let o=new Mt().multiplyMatrices(t,s.matrixWorld),a=Pn().setFromMatrixPosition(o),l=e?[Math.floor(a.x/e),Math.floor((a.y+.15)/3.6),Math.floor(a.z/e)].join():"all";n.has(l)||n.set(l,[]),n.get(l).push(s.geometry.clone().applyMatrix4(o)),r.push(s)}),r.forEach(s=>s.removeFromParent()),e&&i.clear();for(let s of n.values()){let o=Kr(i,0,0,0,Df(s));for(let a of["normal","pigment"]){let l=o.geometry.attributes[a],c=a==="normal",h=c?new Int8Array(l.array.length):new Uint8Array(l.array.length);for(let u=0;u<h.length;u++)h[u]=Math.round(l.array[u]*(c?127:255));o.geometry.setAttribute(a,new Nt(h,3,!0))}o.geometry.computeBoundingSphere(),o.userData.baked=!0}return i}function Of(){Ys.clear()}var Nx=0;function Hn(i,e,t,n,r){let s=[],o=[],a=[];for(let c=0;c<=n;c++)for(let h=0;h<=t;h++){let u=h/t,f=c/n,[p,g,x,d=u,m=f]=r(u,f,h,c);if(s.push(p,g,x),o.push(d,m),h&&c){let S=c*(t+1)+h;a.push(S-t-2,S-t-1,S,S-t-2,S,S-1)}}let l=new Ft;return l.setIndex(a),l.setAttribute("position",new gt(s,3)),l.setAttribute("uv",new gt(o,2)),l.computeVertexNormals(),Kr(i,0,0,0,Js("patch"+Nx++,()=>l,e))}function Bf(i){if(!i||!Number.isInteger(i.stage)||i.stage<0||i.stage>13||i.stage>=5&&!["salon","dining"].includes(i.base))return!1;let e=i.position;return!e||![e.x,e.y,e.z,e.yaw,e.pitch].every(Number.isFinite)||Math.abs(e.x)>14.71||e.z>28.01||e.z<-11.01||e.y<-3.61||e.y>7.21||!Array.isArray(i.items)||!Array.isArray(i.notes)||!i.notes.every(t=>["letter","press","rule","portrait","plate","reel"].includes(t))||!i.items.every(t=>["key","fuse","reel"].includes(t))?!1:(!i.doors||Array.isArray(i.doors)&&i.doors.every(t=>typeof t=="boolean"))&&(!i.swings||Array.isArray(i.swings)&&i.swings.every(t=>t===-1||t===1))}var Fx=`
padlock|Locked|\u0642\u0641\u0644 \u0627\u0633\u062A
stepBack|Step clear of the door.|\u0627\u0632 \u062C\u0644\u0648\u06CC \u062F\u0631 \u06A9\u0646\u0627\u0631 \u0628\u0631\u0648.
needCode|The lock has three numbers.|\u0642\u0641\u0644 \u0633\u0647 \u0631\u0642\u0645\u06CC \u0627\u0633\u062A.
unlock|Unlock|\u0628\u0627\u0632 \u06A9\u0631\u062F\u0646 \u0642\u0641\u0644
enterCode|Enter code|\u0648\u0627\u0631\u062F \u06A9\u0631\u062F\u0646 \u0631\u0645\u0632
movingDoor|Door in motion|\u062F\u0631 \u062F\u0627\u0631\u062F \u062D\u0631\u06A9\u062A \u0645\u06CC\u200C\u06A9\u0646\u062F
title|Abandoned Villa|\u0648\u06CC\u0644\u0627\u06CC \u0645\u062A\u0631\u0648\u06A9\u0647
tag|Some promises should never be made.|\u0628\u0639\u0636\u06CC \u0642\u0648\u0644\u200C\u0647\u0627 \u0631\u0627 \u0646\u0628\u0627\u06CC\u062F \u062F\u0627\u062F.
new|New Game|\u0628\u0627\u0632\u06CC \u062C\u062F\u06CC\u062F
continue|Continue|\u0627\u062F\u0627\u0645\u0647 \u0628\u0627\u0632\u06CC
settings|Settings|\u062A\u0646\u0638\u06CC\u0645\u0627\u062A
language|Language|\u0632\u0628\u0627\u0646
credits|Credits|\u0633\u0627\u0632\u0646\u062F\u06AF\u0627\u0646
phones|Headphones recommended|\u0628\u0627 \u0647\u062F\u0641\u0648\u0646 \u0628\u0627\u0632\u06CC \u06A9\u0646\u06CC\u062F
sound|Sound|\u0635\u062F\u0627
full|Full screen|\u062A\u0645\u0627\u0645\u200C\u0635\u0641\u062D\u0647
resume|Resume|\u0627\u062F\u0627\u0645\u0647
back|Back|\u0628\u0627\u0632\u06AF\u0634\u062A
close|Close|\u0628\u0633\u062A\u0646
menu|Main menu|\u0645\u0646\u0648\u06CC \u0627\u0635\u0644\u06CC
restart|Start over|\u0634\u0631\u0648\u0639 \u062F\u0648\u0628\u0627\u0631\u0647
confirm|This will replace your last checkpoint.|\u0622\u062E\u0631\u06CC\u0646 \u0630\u062E\u06CC\u0631\u0647\u200C\u0627\u062A \u062C\u0627\u06CC\u06AF\u0632\u06CC\u0646 \u0645\u06CC\u200C\u0634\u0648\u062F.
pause|Paused|\u062A\u0648\u0642\u0641 \u0628\u0627\u0632\u06CC
skip|Skip  \u203A|\u0631\u062F \u06A9\u0631\u062F\u0646
quality|Graphics|\u06A9\u06CC\u0641\u06CC\u062A \u062A\u0635\u0648\u06CC\u0631
low|Low|\u067E\u0627\u06CC\u06CC\u0646
medium|Medium|\u0645\u062A\u0648\u0633\u0637
high|High|\u0628\u0627\u0644\u0627
sensitivity|Look sensitivity|\u062D\u0633\u0627\u0633\u06CC\u062A \u0686\u0631\u062E\u0634 \u062F\u0648\u0631\u0628\u06CC\u0646
volume|Master volume|\u0635\u062F\u0627\u06CC \u06A9\u0644\u06CC
music|Music|\u0645\u0648\u0633\u06CC\u0642\u06CC
fx|Effects|\u062C\u0644\u0648\u0647\u200C\u0647\u0627\u06CC \u0635\u0648\u062A\u06CC
gentle|Reduce flashing and camera shake|\u06A9\u0627\u0647\u0634 \u0633\u0648\u0633\u0648\u06CC \u0646\u0648\u0631 \u0648 \u0644\u0631\u0632\u0634 \u062F\u0648\u0631\u0628\u06CC\u0646
subtitles|Subtitles|\u0632\u06CC\u0631\u0646\u0648\u06CC\u0633
bag|Field journal|\u062F\u0641\u062A\u0631 \u06CC\u0627\u062F\u062F\u0627\u0634\u062A
sprint|Sprint|\u062F\u0648\u06CC\u062F\u0646
crouch|Crouch|\u0646\u0634\u0633\u062A\u0646
lamp|Flashlight|\u0686\u0631\u0627\u063A\u200C\u0642\u0648\u0647
record|Recording camera|\u062F\u0648\u0631\u0628\u06CC\u0646 \u0641\u06CC\u0644\u0645\u200C\u0628\u0631\u062F\u0627\u0631\u06CC
use|Interact|\u062A\u0639\u0627\u0645\u0644
tape|Last recording|\u0622\u062E\u0631\u06CC\u0646 \u0641\u06CC\u0644\u0645 \u0636\u0628\u0637\u200C\u0634\u062F\u0647
inventory|Inventory|\u0648\u0633\u0627\u06CC\u0644
empty|Nothing collected yet.|\u0647\u0646\u0648\u0632 \u0686\u06CC\u0632\u06CC \u0628\u0631\u0646\u062F\u0627\u0634\u062A\u0647\u200C\u0627\u06CC.
retry|Retry checkpoint|\u062A\u0644\u0627\u0634 \u062F\u0648\u0628\u0627\u0631\u0647 \u0627\u0632 \u0622\u062E\u0631\u06CC\u0646 \u0630\u062E\u06CC\u0631\u0647
dead|It kept you|\u06AF\u0631\u0641\u062A\u0627\u0631\u062A \u06A9\u0631\u062F
advice|Break its line of sight before hiding. Crouch and turn off your light to slip away.|\u0642\u0628\u0644 \u0627\u0632 \u067E\u0646\u0647\u0627\u0646 \u0634\u062F\u0646 \u0627\u0632 \u062F\u06CC\u062F\u0634 \u062E\u0627\u0631\u062C \u0634\u0648. \u0628\u0646\u0634\u06CC\u0646 \u0648 \u0686\u0631\u0627\u063A \u0631\u0627 \u062E\u0627\u0645\u0648\u0634 \u06A9\u0646 \u062A\u0627 \u0645\u062A\u0648\u062C\u0647\u062A \u0646\u0634\u0648\u062F.
saved|Checkpoint saved|\u0628\u0627\u0632\u06CC \u0630\u062E\u06CC\u0631\u0647 \u0634\u062F
offline|Ready offline|\u0622\u0645\u0627\u062F\u0647\u0654 \u0628\u0627\u0632\u06CC \u0622\u0641\u0644\u0627\u06CC\u0646
nosave|Local storage unavailable. Keep this tab open.|\u0630\u062E\u06CC\u0631\u0647\u200C\u0633\u0627\u0632\u06CC \u062F\u0631 \u062F\u0633\u062A\u0631\u0633 \u0646\u06CC\u0633\u062A. \u0627\u06CC\u0646 \u0635\u0641\u062D\u0647 \u0631\u0627 \u0628\u0627\u0632 \u0646\u06AF\u0647 \u062F\u0627\u0631.
loadfail|Could not load the game. Check WebGL 2 and the downloaded files.|\u0628\u0627\u0632\u06CC \u0628\u0627\u0631\u06AF\u0630\u0627\u0631\u06CC \u0646\u0634\u062F. \u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u06CC \u0627\u0632 \u0648\u0628\u200C\u062C\u06CC\u200C\u0627\u0644 \u06F2 \u0648 \u0641\u0627\u06CC\u0644\u200C\u0647\u0627\u06CC \u062F\u0627\u0646\u0644\u0648\u062F\u0634\u062F\u0647 \u0631\u0627 \u0628\u0631\u0631\u0633\u06CC \u06A9\u0646.
help|Controls|\u0631\u0627\u0647\u0646\u0645\u0627\u06CC \u0628\u0627\u0632\u06CC
guide|Move with the left stick and drag to look. Aim and tap the hand to interact. Tap sprint or crouch to toggle. Film clues with the camera. Review evidence in the journal. If you\u2019re followed, break line of sight before hiding.|\u0628\u0627 \u0627\u0647\u0631\u0645 \u0633\u0645\u062A \u0686\u067E \u062D\u0631\u06A9\u062A \u06A9\u0646 \u0648 \u0628\u0627 \u06A9\u0634\u06CC\u062F\u0646 \u0627\u0646\u06AF\u0634\u062A \u0627\u0637\u0631\u0627\u0641 \u0631\u0627 \u0628\u0628\u06CC\u0646. \u0646\u0634\u0627\u0646\u0647 \u0631\u0627 \u0631\u0648\u06CC \u0648\u0633\u06CC\u0644\u0647 \u0628\u06AF\u06CC\u0631 \u0648 \u062F\u06A9\u0645\u0647\u0654 \u062F\u0633\u062A \u0631\u0627 \u0628\u0632\u0646. \u0628\u0631\u0627\u06CC \u062F\u0648\u06CC\u062F\u0646 \u06CC\u0627 \u0646\u0634\u0633\u062A\u0646 \u06CC\u06A9 \u0628\u0627\u0631 \u0628\u0632\u0646. \u0627\u0632 \u0633\u0631\u0646\u062E\u200C\u0647\u0627 \u0641\u06CC\u0644\u0645 \u0628\u06AF\u06CC\u0631 \u0648 \u062F\u0631 \u062F\u0641\u062A\u0631\u062A \u0645\u0631\u0648\u0631\u0634\u0627\u0646 \u06A9\u0646. \u0627\u06AF\u0631 \u062A\u0639\u0642\u06CC\u0628\u062A \u06A9\u0631\u062F\u0646\u062F\u060C \u0642\u0628\u0644 \u0627\u0632 \u067E\u0646\u0647\u0627\u0646 \u0634\u062F\u0646 \u0627\u0632 \u062F\u06CC\u062F\u0634\u0627\u0646 \u062E\u0627\u0631\u062C \u0634\u0648.
keys|WASD move \xB7 Drag or arrows look \xB7 E use \xB7 Shift sprint \xB7 C crouch \xB7 F light \xB7 R record \xB7 I journal \xB7 Esc pause|\u062D\u0631\u06A9\u062A WASD \xB7 \u0646\u06AF\u0627\u0647 \u0628\u0627 \u06A9\u0634\u06CC\u062F\u0646 \u06CC\u0627 \u062C\u0647\u062A\u200C\u0647\u0627 \xB7 \u062A\u0639\u0627\u0645\u0644 E \xB7 \u062F\u0648\u06CC\u062F\u0646 Shift \xB7 \u0646\u0634\u0633\u062A\u0646 C \xB7 \u0686\u0631\u0627\u063A F \xB7 \u0636\u0628\u0637 R \xB7 \u06A9\u06CC\u0641 I \xB7 \u062A\u0648\u0642\u0641 Esc
tip|Left stick to move  \xB7  Drag to look  \xB7  Hand to interact|\u0627\u0647\u0631\u0645 \u0686\u067E \u0628\u0631\u0627\u06CC \u062D\u0631\u06A9\u062A \xB7 \u06A9\u0634\u06CC\u062F\u0646 \u0628\u0631\u0627\u06CC \u0646\u06AF\u0627\u0647 \xB7 \u062F\u0633\u062A \u0628\u0631\u0627\u06CC \u062A\u0639\u0627\u0645\u0644
tipPC|WASD to move  \xB7  Drag to look  \xB7  E to interact|\u062D\u0631\u06A9\u062A WASD \xB7 \u06A9\u0634\u06CC\u062F\u0646 \u0628\u0631\u0627\u06CC \u0646\u06AF\u0627\u0647 \xB7 \u062A\u0639\u0627\u0645\u0644 E
credit|A game by 2007 Studio|\u0633\u0627\u062E\u062A\u0647\u0654 \u0627\u0633\u062A\u0648\u062F\u06CC\u0648 \u06F2\u06F0\u06F0\u06F7
with|Built with Three.js \xB7 Sound and art created with OpenAI tools|\u0633\u0627\u062E\u062A\u0647\u200C\u0634\u062F\u0647 \u0628\u0627 Three.js \xB7 \u0635\u062F\u0627 \u0648 \u062A\u0635\u0648\u06CC\u0631 \u0628\u0627 \u0627\u0628\u0632\u0627\u0631\u0647\u0627\u06CC OpenAI
end|The promise is broken|\u0642\u0648\u0644 \u0634\u06A9\u0633\u062A\u0647 \u0634\u062F
after|The stream ended at 00\u223603. A new viewer has joined.|\u067E\u062E\u0634 \u0632\u0646\u062F\u0647 \u0633\u0627\u0639\u062A \u06F0\u06F0\u2236\u06F0\u06F3 \u062A\u0645\u0627\u0645 \u0634\u062F. \u06CC\u06A9 \u0628\u06CC\u0646\u0646\u062F\u0647\u0654 \u062A\u0627\u0632\u0647 \u0648\u0627\u0631\u062F \u0634\u062F.
ch1|I    Arrival|\u06F1    \u0648\u0631\u0648\u062F
ch2|II    Something is wrong|\u06F2    \u06CC\u06A9 \u062C\u0627\u06CC \u06A9\u0627\u0631 \u0645\u06CC\u200C\u0644\u0646\u06AF\u062F
ch3|III    Alone|\u06F3    \u062A\u0646\u0647\u0627
ch4|IV    The villa\u2019s secret|\u06F4    \u0631\u0627\u0632 \u0648\u06CC\u0644\u0627
ch5|V    Midnight|\u06F5    \u0646\u06CC\u0645\u0647\u200C\u0634\u0628
obj0|Open the iron gate.|\u062F\u0631\u0650 \u0622\u0647\u0646\u06CC \u062D\u06CC\u0627\u0637 \u0631\u0627 \u0628\u0627\u0632 \u06A9\u0646.
obj1|Go up the path and open the front door.|\u0645\u0633\u06CC\u0631 \u0633\u0646\u06AF\u06CC \u0631\u0627 \u062F\u0646\u0628\u0627\u0644 \u06A9\u0646 \u0648 \u062F\u0631\u0650 \u0648\u06CC\u0644\u0627 \u0631\u0627 \u0628\u0627\u0632 \u06A9\u0646.
obj2|Find a fuse in the kitchen drawer at the back right.|\u06A9\u0634\u0648\u06CC \u0622\u0634\u067E\u0632\u062E\u0627\u0646\u0647 \u0631\u0627 \u0628\u06AF\u0631\u062F. \u0622\u062E\u0631 \u0631\u0627\u0647\u0631\u0648\u060C \u0633\u0645\u062A \u0631\u0627\u0633\u062A.
obj3|Take the right stairs down. Fit the fuse on the back wall.|\u0627\u0632 \u067E\u0644\u0647\u200C\u0647\u0627\u06CC \u0633\u0645\u062A \u0631\u0627\u0633\u062A \u067E\u0627\u06CC\u06CC\u0646 \u0628\u0631\u0648. \u062C\u0639\u0628\u0647\u200C\u0641\u06CC\u0648\u0632 \u0631\u0648\u06CC \u062F\u06CC\u0648\u0627\u0631 \u067E\u0634\u062A\u06CC \u0627\u0633\u062A.
obj4|Set up the camera in the lounge or dining room.|\u062F\u0648\u0631\u0628\u06CC\u0646 \u0631\u0627 \u062F\u0631 \u067E\u0630\u06CC\u0631\u0627\u06CC\u06CC \u06CC\u0627 \u0646\u0627\u0647\u0627\u0631\u062E\u0648\u0631\u06CC \u06A9\u0627\u0631 \u0628\u06AF\u0630\u0627\u0631.
obj5|Film the family portrait behind the main stairs.|\u0627\u0632 \u0639\u06A9\u0633 \u062E\u0627\u0646\u0648\u0627\u062F\u06AF\u06CC \u067E\u0634\u062A \u0631\u0627\u0647\u200C\u067E\u0644\u0647\u0654 \u0627\u0635\u0644\u06CC \u0641\u06CC\u0644\u0645 \u0628\u06AF\u06CC\u0631.
obj6|Meet Arman at the front door.|\u062F\u0645 \u062F\u0631\u0650 \u0648\u0631\u0648\u062F\u06CC \u067E\u06CC\u0634 \u0622\u0631\u0645\u0627\u0646 \u0628\u0631\u0648.
obj7|Upstairs, search the drawer in the front left bedroom.|\u0628\u0631\u0648 \u0637\u0628\u0642\u0647\u0654 \u0628\u0627\u0644\u0627. \u06A9\u0634\u0648\u06CC \u0627\u062A\u0627\u0642 \u062C\u0644\u0648\u06CC\u06CC \u0633\u0645\u062A \u0686\u067E \u0631\u0627 \u0628\u06AF\u0631\u062F.
obj8|Unlock the attic stairwell on the right, upstairs.|\u0637\u0628\u0642\u0647\u0654 \u0628\u0627\u0644\u0627\u060C \u0633\u0645\u062A \u0631\u0627\u0633\u062A\u060C \u0642\u0641\u0644 \u062F\u0631\u0650 \u0632\u06CC\u0631\u0634\u06CC\u0631\u0648\u0627\u0646\u06CC \u0631\u0627 \u0628\u0627\u0632 \u06A9\u0646.
obj9|Film the black plate at the far end of the attic.|\u0627\u0632 \u0635\u0641\u062D\u0647\u0654 \u0633\u06CC\u0627\u0647 \u062A\u0647 \u0632\u06CC\u0631\u0634\u06CC\u0631\u0648\u0627\u0646\u06CC \u0641\u06CC\u0644\u0645 \u0628\u06AF\u06CC\u0631.
obj10|Enter the three counts opposite the basement fuse box.|\u0633\u0647 \u0639\u062F\u062F \u0631\u0627 \u0631\u0648\u06CC \u0642\u0641\u0644 \u0631\u0648\u0628\u0647\u200C\u0631\u0648\u06CC \u062C\u0639\u0628\u0647\u200C\u0641\u06CC\u0648\u0632 \u0632\u06CC\u0631\u0632\u0645\u06CC\u0646 \u0628\u0632\u0646.
obj11|Check the projector inside the screening room.|\u062F\u0633\u062A\u06AF\u0627\u0647 \u0646\u0645\u0627\u06CC\u0634 \u062F\u0627\u062E\u0644 \u0627\u062A\u0627\u0642 \u0631\u0627 \u0628\u0631\u0631\u0633\u06CC \u06A9\u0646.
obj12|Load the reel at your camera case.|\u062D\u0644\u0642\u0647\u0654 \u0641\u06CC\u0644\u0645 \u0631\u0627 \u06A9\u0646\u0627\u0631 \u06A9\u06CC\u0641 \u062F\u0648\u0631\u0628\u06CC\u0646 \u062C\u0627 \u0628\u0632\u0646.
obj13|Run out the front door. Get to the car!|\u0627\u0632 \u062F\u0631\u0650 \u0627\u0635\u0644\u06CC \u0628\u0632\u0646 \u0628\u06CC\u0631\u0648\u0646. \u062E\u0648\u062F\u062A \u0631\u0627 \u0628\u0647 \u0645\u0627\u0634\u06CC\u0646 \u0628\u0631\u0633\u0627\u0646!
salon|Lounge|\u067E\u0630\u06CC\u0631\u0627\u06CC\u06CC
dining|Dining room|\u0646\u0627\u0647\u0627\u0631\u062E\u0648\u0631\u06CC
open|Open|\u0628\u0627\u0632 \u06A9\u0631\u062F\u0646
shut|Close door|\u0628\u0633\u062A\u0646 \u062F\u0631
gate|Iron gate|\u062F\u0631 \u0622\u0647\u0646\u06CC
entry|Front door|\u062F\u0631 \u0648\u0631\u0648\u062F\u06CC
door|Door|\u062F\u0631
attic|Attic|\u0632\u06CC\u0631\u0634\u06CC\u0631\u0648\u0627\u0646\u06CC
vault|Projection room|\u0627\u062A\u0627\u0642 \u0646\u0645\u0627\u06CC\u0634
locked|The keyhole is shaped like a camera.|\u0633\u0648\u0631\u0627\u062E \u0642\u0641\u0644 \u0634\u0628\u06CC\u0647 \u062F\u0648\u0631\u0628\u06CC\u0646 \u0627\u0633\u062A.
sealed|There is no handle on this side anymore.|\u062F\u0633\u062A\u06AF\u06CC\u0631\u0647\u0654 \u0627\u06CC\u0646 \u0637\u0631\u0641 \u062F\u0631 \u0646\u0627\u067E\u062F\u06CC\u062F \u0634\u062F\u0647.
cabinet|Open cabinet|\u0628\u0627\u0632 \u06A9\u0631\u062F\u0646 \u06A9\u0627\u0628\u06CC\u0646\u062A
rule|A loose page|\u0628\u0631\u06AF \u062C\u062F\u0627\u0634\u062F\u0647
ruleText|Mother kept the wardrobe doors oiled. When the Witness came looking, we put out the lamp and slipped inside. If she saw where we hid, even the strongest lock could not keep her out.|\u0645\u0627\u062F\u0631 \u0647\u0645\u06CC\u0634\u0647 \u0644\u0648\u0644\u0627\u06CC \u062F\u0631 \u06A9\u0645\u062F\u0647\u0627 \u0631\u0627 \u0631\u0648\u063A\u0646 \u0645\u06CC\u200C\u0632\u062F. \u0648\u0642\u062A\u06CC \u0634\u0627\u0647\u062F \u0628\u0647 \u062F\u0646\u0628\u0627\u0644\u0645\u0627\u0646 \u0645\u06CC\u200C\u0622\u0645\u062F \u0686\u0631\u0627\u063A \u0631\u0627 \u062E\u0627\u0645\u0648\u0634 \u0645\u06CC\u200C\u06A9\u0631\u062F\u06CC\u0645 \u0648 \u0622\u0631\u0627\u0645 \u062A\u0648\u06CC \u06A9\u0645\u062F \u0645\u06CC\u200C\u0631\u0641\u062A\u06CC\u0645. \u0627\u06AF\u0631 \u0645\u06CC\u200C\u062F\u06CC\u062F \u06A9\u062C\u0627 \u067E\u0646\u0647\u0627\u0646 \u0634\u062F\u06CC\u0645\u060C \u0645\u062D\u06A9\u0645\u200C\u062A\u0631\u06CC\u0646 \u0642\u0641\u0644 \u0647\u0645 \u0645\u0627\u0646\u0639\u0634 \u0646\u0645\u06CC\u200C\u0634\u062F.
drawer|Open drawer|\u0628\u0627\u0632 \u06A9\u0631\u062F\u0646 \u06A9\u0634\u0648
push|Push drawer in|\u0628\u0633\u062A\u0646 \u06A9\u0634\u0648
wardrobe|Hide in wardrobe|\u067E\u0646\u0647\u0627\u0646 \u0634\u062F\u0646 \u062F\u0627\u062E\u0644 \u06A9\u0645\u062F
bed|Hide under bed|\u067E\u0646\u0647\u0627\u0646 \u0634\u062F\u0646 \u0632\u06CC\u0631 \u062A\u062E\u062A
leave|Leave hiding place|\u0628\u06CC\u0631\u0648\u0646 \u0622\u0645\u062F\u0646
tv|Switch on television|\u0631\u0648\u0634\u0646 \u06A9\u0631\u062F\u0646 \u062A\u0644\u0648\u06CC\u0632\u06CC\u0648\u0646
bird|Wind the music box|\u06A9\u0648\u06A9 \u06A9\u0631\u062F\u0646 \u062C\u0639\u0628\u0647\u0654 \u0645\u0648\u0633\u06CC\u0642\u06CC
birdSong|Me \u2014 I know this tune. Mum used to hum it.|\u0645\u0646 \u2014 \u0627\u06CC\u0646 \u0622\u0647\u0646\u06AF \u0631\u0648 \u0628\u0644\u062F\u0645. \u0645\u0627\u0645\u0627\u0646\u0645 \u0647\u0645\u06CC\u0634\u0647 \u0632\u0645\u0632\u0645\u0647\u200C\u0627\u0634 \u0645\u06CC\u200C\u06A9\u0631\u062F.
birdReply|The Witness \u2014 You missed a note.|\u0634\u0627\u0647\u062F \u2014 \u06CC\u0647 \u0646\u064F\u062A \u0631\u0648 \u062C\u0627 \u0627\u0646\u062F\u0627\u062E\u062A\u06CC.
static|The cable\u2019s cut. Why is it still warm?|\u0633\u06CC\u0645 \u0642\u0637\u0639 \u0634\u062F\u0647. \u067E\u0633 \u0686\u0631\u0627 \u0647\u0646\u0648\u0632 \u06AF\u0631\u0645\u0647\u061F
breaker|Repair breaker|\u062A\u0639\u0645\u06CC\u0631 \u062C\u0639\u0628\u0647\u200C\u0641\u06CC\u0648\u0632
on|The circuit is live.|\u0628\u0631\u0642 \u0648\u0635\u0644 \u0627\u0633\u062A.
setup|Set up camera|\u0622\u0645\u0627\u062F\u0647 \u06A9\u0631\u062F\u0646 \u062F\u0648\u0631\u0628\u06CC\u0646
splice|Thread film and end stream|\u0648\u0635\u0644 \u06A9\u0631\u062F\u0646 \u0641\u06CC\u0644\u0645 \u0648 \u067E\u0627\u06CC\u0627\u0646 \u067E\u062E\u0634
needPower|The sockets are dead. Find the breaker.|\u067E\u0631\u06CC\u0632\u0647\u0627 \u0628\u0631\u0642 \u0646\u062F\u0627\u0631\u0646\u062F. \u062C\u0639\u0628\u0647\u200C\u0641\u06CC\u0648\u0632 \u0631\u0627 \u067E\u06CC\u062F\u0627 \u06A9\u0646.
needFuse|One fuse is missing. Check the kitchen.|\u06CC\u06A9 \u0641\u06CC\u0648\u0632 \u06A9\u0645 \u0627\u0633\u062A. \u0622\u0634\u067E\u0632\u062E\u0627\u0646\u0647 \u0631\u0627 \u0628\u06AF\u0631\u062F.
otherBase|Camera set up in|\u0645\u062D\u0644 \u062F\u0648\u0631\u0628\u06CC\u0646
ready|The backup camera is running.|\u062F\u0648\u0631\u0628\u06CC\u0646 \u062F\u0648\u0645 \u062F\u0631 \u062D\u0627\u0644 \u0636\u0628\u0637 \u0627\u0633\u062A.
talk|Talk to Arman|\u0635\u062D\u0628\u062A \u0628\u0627 \u0622\u0631\u0645\u0627\u0646
portrait|Family portrait|\u0639\u06A9\u0633 \u062E\u0627\u0646\u0648\u0627\u062F\u06AF\u06CC
recording|Recording|\u062F\u0631 \u062D\u0627\u0644 \u0636\u0628\u0637
recordhint|Keep the subject in frame.|\u0642\u0627\u0628 \u062F\u0648\u0631\u0628\u06CC\u0646 \u0631\u0627 \u062B\u0627\u0628\u062A \u0646\u06AF\u0647 \u062F\u0627\u0631.
press|Newspaper clipping|\u0628\u0631\u06CC\u062F\u0647\u0654 \u0631\u0648\u0632\u0646\u0627\u0645\u0647
pressText|October 1927. Photographer Davoud Nouri disappeared during a screening in his home. \u201CHe promised he\u2019d film until sunrise,\u201D said his daughter Mina. Police found the projector still running. In every frame, an empty chair.|\u0645\u0647\u0631 \u06F1\u06F3\u06F0\u06F6. \u062F\u0627\u0648\u0648\u062F \u0646\u0648\u0631\u06CC\u060C \u0639\u06A9\u0627\u0633\u060C \u0647\u0646\u06AF\u0627\u0645 \u0646\u0645\u0627\u06CC\u0634 \u0641\u06CC\u0644\u0645 \u062F\u0631 \u062E\u0627\u0646\u0647\u200C\u0627\u0634 \u0646\u0627\u067E\u062F\u06CC\u062F \u0634\u062F. \u0645\u06CC\u0646\u0627\u060C \u062F\u062E\u062A\u0631\u0634\u060C \u06AF\u0641\u062A \xAB\u0642\u0648\u0644 \u062F\u0627\u062F\u0647 \u0628\u0648\u062F \u062A\u0627 \u0635\u0628\u062D \u0641\u06CC\u0644\u0645 \u0628\u06AF\u06CC\u0631\u062F.\xBB \u0648\u0642\u062A\u06CC \u067E\u0644\u06CC\u0633 \u0631\u0633\u06CC\u062F\u060C \u062F\u0633\u062A\u06AF\u0627\u0647 \u0646\u0645\u0627\u06CC\u0634 \u0647\u0646\u0648\u0632 \u0631\u0648\u0634\u0646 \u0628\u0648\u062F. \u062F\u0631 \u062A\u0645\u0627\u0645 \u0642\u0627\u0628\u200C\u0647\u0627 \u0641\u0642\u0637 \u06CC\u06A9 \u0635\u0646\u062F\u0644\u06CC \u062E\u0627\u0644\u06CC \u062F\u06CC\u062F\u0647 \u0645\u06CC\u200C\u0634\u062F.
portraitText|Davoud and Mina, 1927. Mina wrote on the back, \u201CThere were only two of us.\u201D In the recording a third face turns towards Arman.|\u062F\u0627\u0648\u0648\u062F \u0648 \u0645\u06CC\u0646\u0627\u060C \u06F1\u06F3\u06F0\u06F6. \u0645\u06CC\u0646\u0627 \u067E\u0634\u062A \u0639\u06A9\u0633 \u0646\u0648\u0634\u062A\u0647 \xAB\u0641\u0642\u0637 \u0645\u0627 \u062F\u0648 \u0646\u0641\u0631 \u0628\u0648\u062F\u06CC\u0645.\xBB \u062A\u0648\u06CC \u0641\u06CC\u0644\u0645\u060C \u0635\u0648\u0631\u062A \u0633\u0648\u0645\u06CC \u0628\u0647 \u0637\u0631\u0641 \u0622\u0631\u0645\u0627\u0646 \u0645\u06CC\u200C\u0686\u0631\u062E\u062F.
still|Davoud and Mina, 1927. Is that a shadow between them?|\u062F\u0627\u0648\u0648\u062F \u0648 \u0645\u06CC\u0646\u0627\u060C \u06F1\u06F3\u06F0\u06F6. \u0622\u0646 \u0644\u06A9\u0647\u0654 \u0628\u06CC\u0646\u0634\u0627\u0646 \u0633\u0627\u06CC\u0647 \u0627\u0633\u062A\u061F
fuse|Ceramic fuse|\u0641\u06CC\u0648\u0632 \u0633\u0631\u0627\u0645\u06CC\u06A9\u06CC
key|Attic key|\u06A9\u0644\u06CC\u062F \u0632\u06CC\u0631\u0634\u06CC\u0631\u0648\u0627\u0646\u06CC
letter|Mina\u2019s letter|\u0646\u0627\u0645\u0647\u0654 \u0645\u06CC\u0646\u0627
letterText|Father called her the Witness. Make a promise on camera and she\u2019ll hold you to it. I hid his last reel in the basement. This key opens the attic. Film the black glass there. Count each group of scratches from the left to get the screening room code. \u2014 Mina|\u067E\u062F\u0631 \u0627\u0633\u0645\u0634 \u0631\u0627 \u06AF\u0630\u0627\u0634\u062A\u0647 \u0628\u0648\u062F \xAB\u0634\u0627\u0647\u062F\xBB. \u0627\u06AF\u0631 \u062C\u0644\u0648\u06CC \u062F\u0648\u0631\u0628\u06CC\u0646 \u0642\u0648\u0644\u06CC \u0628\u062F\u0647\u06CC\u060C \u0646\u0645\u06CC\u200C\u06AF\u0630\u0627\u0631\u062F \u0632\u06CC\u0631\u0634 \u0628\u0632\u0646\u06CC. \u0622\u062E\u0631\u06CC\u0646 \u0641\u06CC\u0644\u0645 \u067E\u062F\u0631 \u0631\u0627 \u062F\u0631 \u0632\u06CC\u0631\u0632\u0645\u06CC\u0646 \u067E\u0646\u0647\u0627\u0646 \u06A9\u0631\u062F\u0645. \u0627\u06CC\u0646 \u06A9\u0644\u06CC\u062F\u0650 \u0632\u06CC\u0631\u0634\u06CC\u0631\u0648\u0627\u0646\u06CC \u0627\u0633\u062A. \u0627\u0632 \u0634\u06CC\u0634\u0647\u0654 \u0633\u06CC\u0627\u0647 \u0622\u0646\u062C\u0627 \u0641\u06CC\u0644\u0645 \u0628\u06AF\u06CC\u0631. \u062E\u0637\u200C\u0647\u0627\u06CC \u0647\u0631 \u062F\u0633\u062A\u0647 \u0631\u0627 \u0627\u0632 \u0686\u067E \u0628\u0647 \u0631\u0627\u0633\u062A \u0628\u0634\u0645\u0627\u0631 \u062A\u0627 \u0631\u0645\u0632 \u0627\u062A\u0627\u0642 \u0646\u0645\u0627\u06CC\u0634 \u0631\u0627 \u067E\u06CC\u062F\u0627 \u06A9\u0646\u06CC. \u2014 \u0645\u06CC\u0646\u0627
plate|Glass negative|\u0646\u06AF\u0627\u062A\u06CC\u0648 \u0634\u06CC\u0634\u0647\u200C\u0627\u06CC
plateText|Still frame from the attic. Count the scratches in each group, from left to right.|\u06CC\u06A9 \u0642\u0627\u0628 \u0627\u0632 \u0641\u06CC\u0644\u0645 \u0632\u06CC\u0631\u0634\u06CC\u0631\u0648\u0627\u0646\u06CC. \u062E\u0637\u200C\u0647\u0627\u06CC \u0647\u0631 \u062F\u0633\u062A\u0647 \u0631\u0627 \u0627\u0632 \u0686\u067E \u0628\u0647 \u0631\u0627\u0633\u062A \u0628\u0634\u0645\u0627\u0631.
reel|The last reel|\u0622\u062E\u0631\u06CC\u0646 \u062D\u0644\u0642\u0647\u0654 \u0641\u06CC\u0644\u0645
reelText|Mina, in the last frame. \u201CFather kept his word. So she kept him. Run this film through the camera you made your promise to. Look into the lens and take it back. The moment the door opens, run.\u201D|\u0645\u06CC\u0646\u0627\u060C \u062F\u0631 \u0622\u062E\u0631\u06CC\u0646 \u0642\u0627\u0628. \xAB\u067E\u062F\u0631 \u0633\u0631 \u0642\u0648\u0644\u0634 \u0645\u0627\u0646\u062F. \u0634\u0627\u0647\u062F \u0647\u0645 \u0627\u0648 \u0631\u0627 \u067E\u06CC\u0634 \u062E\u0648\u062F\u0634 \u0646\u06AF\u0647 \u062F\u0627\u0634\u062A. \u0627\u06CC\u0646 \u0641\u06CC\u0644\u0645 \u0631\u0627 \u0628\u0627 \u0647\u0645\u0627\u0646 \u062F\u0648\u0631\u0628\u06CC\u0646\u06CC \u067E\u062E\u0634 \u06A9\u0646 \u06A9\u0647 \u062C\u0644\u0648\u06CC\u0634 \u0642\u0648\u0644 \u062F\u0627\u062F\u06CC. \u062A\u0648\u06CC \u0644\u0646\u0632 \u0646\u06AF\u0627\u0647 \u06A9\u0646 \u0648 \u0642\u0648\u0644\u062A \u0631\u0627 \u067E\u0633 \u0628\u06AF\u06CC\u0631. \u062A\u0627 \u062F\u0631 \u0628\u0627\u0632 \u0634\u062F\u060C \u0641\u0631\u0627\u0631 \u06A9\u0646.\xBB
wrong|The latch did not move.|\u0632\u0628\u0627\u0646\u0647 \u062A\u06A9\u0627\u0646 \u0646\u062E\u0648\u0631\u062F.
dial|Enter three digits|\u0633\u0647 \u0631\u0642\u0645 \u0648\u0627\u0631\u062F \u06A9\u0646
ghost|The Witness|\u0634\u0627\u0647\u062F
intro0|Me \u2014 We\u2019re live. One more turn and you\u2019ll see the villa.|\u0645\u0646 \u2014 \u0628\u0686\u0647\u200C\u0647\u0627\u060C \u0644\u0627\u06CC\u0648 \u0634\u0631\u0648\u0639 \u0634\u062F. \u0627\u06CC\u0646 \u067E\u06CC\u0686 \u0631\u0648 \u0631\u062F \u06A9\u0646\u06CC\u0645 \u0648\u06CC\u0644\u0627 \u0631\u0648 \u0645\u06CC\u200C\u0628\u06CC\u0646\u06CC\u0646.
intro1|Arman \u2014 Tell me that bit about twenty-four hours was a joke.|\u0622\u0631\u0645\u0627\u0646 \u2014 \u0628\u06AF\u0648 \u0627\u0648\u0646 \u0628\u06CC\u0633\u062A\u200C\u0648\u0686\u0647\u0627\u0631 \u0633\u0627\u0639\u062A \u0631\u0648 \u0634\u0648\u062E\u06CC \u06A9\u0631\u062F\u06CC.
intro2|Me \u2014 Remember our first stream? Just you, me and your mum watching.|\u0645\u0646 \u2014 \u0627\u0648\u0644\u06CC\u0646 \u0644\u0627\u06CC\u0648\u0645\u0648\u0646 \u06CC\u0627\u062F\u062A\u0647\u061F \u0641\u0642\u0637 \u0645\u0646 \u0648 \u062A\u0648 \u0628\u0648\u062F\u06CC\u0645 \u0648 \u0645\u0627\u0645\u0627\u0646\u062A \u06A9\u0647 \u0646\u06AF\u0627\u0645\u0648\u0646 \u0645\u06CC\u200C\u06A9\u0631\u062F.
intro3|Arman \u2014 She still watches. She made me promise to bring you home.|\u0622\u0631\u0645\u0627\u0646 \u2014 \u0647\u0646\u0648\u0632\u0645 \u0645\u06CC\u200C\u0628\u06CC\u0646\u0647. \u0627\u0632\u0645 \u0642\u0648\u0644 \u06AF\u0631\u0641\u062A\u0647 \u0633\u0627\u0644\u0645 \u0628\u0631\u062A \u06AF\u0631\u062F\u0648\u0646\u0645.
intro4|Me \u2014 A full day inside. No stepping out till tomorrow night. I promise.|\u0645\u0646 \u2014 \u06CC\u0647 \u0634\u0628\u0627\u0646\u0647\u200C\u0631\u0648\u0632 \u0627\u0648\u0646 \u062A\u0648 \u0645\u06CC\u200C\u0645\u0648\u0646\u0645. \u062A\u0627 \u0641\u0631\u062F\u0627 \u0634\u0628 \u0628\u06CC\u0631\u0648\u0646 \u0646\u0645\u06CC\u0627\u0645. \u0642\u0648\u0644 \u0645\u06CC\u200C\u062F\u0645.
intro5|Arman \u2014 There. Top window. Did you see that light go out?|\u0622\u0631\u0645\u0627\u0646 \u2014 \u0627\u0648\u0646\u062C\u0627 \u0631\u0648. \u067E\u0646\u062C\u0631\u0647\u0654 \u0628\u0627\u0644\u0627\u06CC\u06CC. \u062F\u06CC\u062F\u06CC \u0686\u0631\u0627\u063A\u0634 \u062E\u0627\u0645\u0648\u0634 \u0634\u062F\u061F
chat0|Arman \u2014 Leave the gate open, will you?|\u0622\u0631\u0645\u0627\u0646 \u2014 \u062F\u0631 \u0631\u0648 \u0628\u0627\u0632 \u0628\u0630\u0627\u0631\u060C \u0628\u0627\u0634\u0647\u061F
gateReply|Me \u2014 You can still wait in the car.|\u0645\u0646 \u2014 \u0647\u0646\u0648\u0632\u0645 \u0645\u06CC\u200C\u062A\u0648\u0646\u06CC \u062A\u0648 \u0645\u0627\u0634\u06CC\u0646 \u0628\u0645\u0648\u0646\u06CC.
gateEnd|Arman \u2014 And let you film in portrait again? Give it here.|\u0622\u0631\u0645\u0627\u0646 \u2014 \u06A9\u0647 \u0628\u0627\u0632 \u0639\u0645\u0648\u062F\u06CC \u0641\u06CC\u0644\u0645 \u0628\u06AF\u06CC\u0631\u06CC\u061F \u0628\u062F\u0647 \u0645\u0646.
chat1|Arman \u2014 No power. Check the kitchen for a spare fuse.|\u0622\u0631\u0645\u0627\u0646 \u2014 \u0628\u0631\u0642 \u0646\u062F\u0627\u0631\u06CC\u0645. \u0628\u0628\u06CC\u0646 \u062A\u0648 \u0622\u0634\u067E\u0632\u062E\u0648\u0646\u0647 \u0641\u06CC\u0648\u0632 \u06CC\u062F\u06A9\u06CC \u0647\u0633\u062A\u061F
fuseFound|Me \u2014 Got one. Where\u2019s the box?|\u0645\u0646 \u2014 \u067E\u06CC\u062F\u0627 \u06A9\u0631\u062F\u0645. \u062C\u0639\u0628\u0647\u200C\u0641\u06CC\u0648\u0632 \u06A9\u062C\u0627\u0633\u062A\u061F
fuseReply|Arman \u2014 The basement. I\u2019ll come down with you.|\u0622\u0631\u0645\u0627\u0646 \u2014 \u0632\u06CC\u0631\u0632\u0645\u06CC\u0646\u0647. \u0645\u0646\u0645 \u0628\u0627\u0647\u0627\u062A \u0645\u06CC\u0627\u0645.
chat2|Arman \u2014 Hold still. Listen to the floor above us.|\u0622\u0631\u0645\u0627\u0646 \u2014 \u0648\u0627\u06CC\u0633\u0627. \u06AF\u0648\u0634 \u06A9\u0646 \u0628\u0628\u06CC\u0646 \u0627\u0632 \u0628\u0627\u0644\u0627 \u0686\u06CC \u0645\u06CC\u0627\u062F.
stepsReply|Me \u2014 We stopped walking. It didn\u2019t.|\u0645\u0646 \u2014 \u0645\u0627 \u06A9\u0647 \u0648\u0627\u06CC\u0633\u0627\u062F\u06CC\u0645. \u0627\u0648\u0646 \u0647\u0646\u0648\u0632 \u062F\u0627\u0631\u0647 \u0631\u0627\u0647 \u0645\u06CC\u200C\u0631\u0647.
stepsEnd|Arman \u2014 Let\u2019s get the second camera up.|\u0622\u0631\u0645\u0627\u0646 \u2014 \u0628\u06CC\u0627 \u062F\u0648\u0631\u0628\u06CC\u0646 \u062F\u0648\u0645 \u0631\u0648 \u0631\u0627\u0647 \u0628\u0646\u062F\u0627\u0632\u06CC\u0645.
chat3|Arman \u2014 Face detection just picked up three people.|\u0622\u0631\u0645\u0627\u0646 \u2014 \u062F\u0648\u0631\u0628\u06CC\u0646 \u0633\u0647 \u062A\u0627 \u0635\u0648\u0631\u062A \u062A\u0634\u062E\u06CC\u0635 \u062F\u0627\u062F\u0647.
portraitReply|Me \u2014 Where?|\u0645\u0646 \u2014 \u06A9\u062C\u0627\u061F
portraitEnd|Arman \u2014 In that photo behind the stairs. Zoom in.|\u0622\u0631\u0645\u0627\u0646 \u2014 \u062A\u0648\u06CC \u0627\u0648\u0646 \u0639\u06A9\u0633 \u067E\u0634\u062A \u067E\u0644\u0647\u200C\u0647\u0627. \u0627\u0632 \u0646\u0632\u062F\u06CC\u06A9 \u0628\u06AF\u06CC\u0631.
panic|Arman \u2014 She turned to look at me. Meet me at the door. Now.|\u0622\u0631\u0645\u0627\u0646 \u2014 \u0628\u0631\u06AF\u0634\u062A \u0646\u06AF\u0627\u0645 \u06A9\u0631\u062F. \u0628\u06CC\u0627 \u062F\u0645 \u062F\u0631. \u0647\u0645\u06CC\u0646 \u0627\u0644\u0627\u0646.
go0|Arman \u2014 She used my mum\u2019s voice. She said to leave you here.|\u0622\u0631\u0645\u0627\u0646 \u2014 \u0628\u0627 \u0635\u062F\u0627\u06CC \u0645\u0627\u0645\u0627\u0646\u0645 \u06AF\u0641\u062A \u0628\u0630\u0627\u0631\u0645 \u0627\u06CC\u0646\u062C\u0627 \u0628\u0645\u0648\u0646\u06CC.
go1|Me \u2014 Arman, I promised everyone. Just give me a minute.|\u0645\u0646 \u2014 \u0622\u0631\u0645\u0627\u0646\u060C \u0628\u0647 \u0647\u0645\u0647 \u0642\u0648\u0644 \u062F\u0627\u062F\u0645. \u0641\u0642\u0637 \u06CC\u0647 \u062F\u0642\u06CC\u0642\u0647 \u0628\u0647\u0645 \u0648\u0642\u062A \u0628\u062F\u0647.
go2|Arman \u2014 I made a promise too. I\u2019ll keep the engine running.|\u0622\u0631\u0645\u0627\u0646 \u2014 \u0645\u0646\u0645 \u0642\u0648\u0644 \u062F\u0627\u062F\u0645. \u0645\u0627\u0634\u06CC\u0646 \u0631\u0648 \u0631\u0648\u0634\u0646 \u0646\u06AF\u0647 \u0645\u06CC\u200C\u062F\u0627\u0631\u0645.
alone|Me \u2014 Arman? The handle\u2019s gone.|\u0645\u0646 \u2014 \u0622\u0631\u0645\u0627\u0646\u061F \u062F\u0633\u062A\u06AF\u06CC\u0631\u0647 \u0646\u06CC\u0633\u062A.
aloneReply|Me \u2014 That noise again. The bedroom just above me.|\u0645\u0646 \u2014 \u0628\u0627\u0632 \u0647\u0645\u0648\u0646 \u0635\u062F\u0627. \u0627\u0632 \u0627\u062A\u0627\u0642 \u062E\u0648\u0627\u0628 \u0628\u0627\u0644\u0627\u06CC \u0633\u0631\u0645\u0647.
letterReply|Me \u2014 Mina hid the key here. She knew someone would come.|\u0645\u0646 \u2014 \u0645\u06CC\u0646\u0627 \u06A9\u0644\u06CC\u062F \u0631\u0648 \u0627\u06CC\u0646\u062C\u0627 \u0642\u0627\u06CC\u0645 \u06A9\u0631\u062F\u0647. \u0645\u06CC\u200C\u062F\u0648\u0646\u0633\u062A\u0647 \u06CC\u06A9\u06CC \u0645\u06CC\u0627\u062F.
atticWhisper|The Witness \u2014 How long did you promise?|\u0634\u0627\u0647\u062F \u2014 \u0642\u0648\u0644 \u062F\u0627\u062F\u06CC \u0686\u0642\u062F\u0631 \u0628\u0645\u0648\u0646\u06CC\u061F
counts|Me \u2014 Three groups. Left to right. That\u2019s the lock downstairs.|\u0645\u0646 \u2014 \u0633\u0647 \u062F\u0633\u062A\u0647 \u062E\u0637\u060C \u0627\u0632 \u0686\u067E \u0628\u0647 \u0631\u0627\u0633\u062A. \u0631\u0645\u0632 \u0642\u0641\u0644 \u067E\u0627\u06CC\u06CC\u0646\u0647.
lastFilm|Me \u2014 She left me a way out. I need our camera.|\u0645\u0646 \u2014 \u0645\u06CC\u0646\u0627 \u06CC\u0647 \u0631\u0627\u0647 \u0641\u0631\u0627\u0631 \u0628\u0631\u0627\u0645 \u06AF\u0630\u0627\u0634\u062A\u0647. \u0628\u0627\u06CC\u062F \u0628\u0631\u06AF\u0631\u062F\u0645 \u067E\u06CC\u0634 \u062F\u0648\u0631\u0628\u06CC\u0646\u0645\u0648\u0646.
vow|Me \u2014 I take it back. I\u2019m going home.|\u0645\u0646 \u2014 \u0642\u0648\u0644\u0645 \u0631\u0648 \u067E\u0633 \u0645\u06CC\u200C\u06AF\u06CC\u0631\u0645. \u062F\u0627\u0631\u0645 \u0645\u06CC\u200C\u0631\u0645 \u062E\u0648\u0646\u0647.
out0|Me \u2014 Drive, Arman. Don\u2019t look back.|\u0645\u0646 \u2014 \u0628\u0631\u0648 \u0622\u0631\u0645\u0627\u0646. \u067E\u0634\u062A \u0633\u0631\u062A \u0631\u0648 \u0646\u06AF\u0627\u0647 \u0646\u06A9\u0646.
out1|Arman \u2014 You ended the stream, right?|\u0622\u0631\u0645\u0627\u0646 \u2014 \u0644\u0627\u06CC\u0648 \u0631\u0648 \u0642\u0637\u0639 \u06A9\u0631\u062F\u06CC\u060C \u062F\u06CC\u06AF\u0647\u061F
out2|Me \u2014 Yeah. Why are people still joining?|\u0645\u0646 \u2014 \u0622\u0631\u0647. \u067E\u0633 \u0686\u0631\u0627 \u0647\u0646\u0648\u0632 \u062F\u0627\u0631\u0646 \u0645\u06CC\u0627\u0646 \u062A\u0648\u06CC \u0644\u0627\u06CC\u0648\u061F
out3|The Witness \u2014 You promised.|\u0634\u0627\u0647\u062F \u2014 \u0642\u0648\u0644 \u062F\u0627\u062F\u06CC.
`,zf=Object.fromEntries(Fx.trim().split(`
`).map(i=>{let[e,...t]=i.split("|");return[e,t]})),Zc=i=>i<5?1:i<7?2:i<8?3:i<12?4:5;var he=i=>document.getElementById(i),Ox={play:"M6 3.5 20 12 6 20.5Z",continue:"M3 11a9 9 0 1 1 2.4 7M3 4v7h7M12 7v5l3 2",settings:"M9 3l.7-1h4.6l.8 2.8 2 .9 2.7-.8 2.3 4-2 2v2.2l2 2-2.3 4-2.7-.8-2 .9-.8 2.8H9.7L9 19.2l-2-.9-2.7.8-2.3-4 2-2v-2.2l-2-2 2.3-4 2.7.8 2-.9ZM15.6 12a3.6 3.6 0 1 1-7.2 0 3.6 3.6 0 1 1 7.2 0",language:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2c-6 4-6 16 0 20 6-4 6-16 0-20",credits:"M3 5h18v14H3ZM3 9h18M3 15h18M8 5v4m0 6v4M16 5v4m0 6v4",sound:"M3 9h4l5-4v14l-5-4H3ZM16 8q4 4 0 8M19 5q7 7 0 14",mute:"M3 9h4l5-4v14l-5-4H3ZM16 9l6 6m0-6-6 6",full:"M4 10V4h6M14 4h6v6M20 14v6h-6M10 20H4v-6",phones:"M3 16v-4a9 9 0 0 1 18 0v4M3 13h4v8H5q-2 0-2-2ZM21 13h-4v8h2q2 0 2-2Z",bag:"M9 5V2h6v3M5 10q0-5 5-5h4q5 0 5 5v11H5ZM5 13h14M9 13v3",pause:"M7 5h2v14H7ZM15 5h2v14h-2Z",sprint:"M18 4a2 2 0 1 1-4 0 2 2 0 1 1 4 0M5 11l3-4h5l3 5h5M13 7l-4 7-5 6H2M10 14l6 2-1 6",crouch:"M17 5a2 2 0 1 1-4 0 2 2 0 1 1 4 0M13 9l-5 5 8 1 2 6M12 10l5 2 4-2M8 14l-3 5h6",lamp:"M6 4h12v5l-3 4v8H9v-8L6 9ZM6 8h12M12 14v2",record:"M2 6h13v12H2ZM15 10l7-4v12l-7-4Z",use:"M7 12V6a1.5 1.5 0 0 1 3 0v5-8a1.5 1.5 0 0 1 3 0v8-6a1.5 1.5 0 0 1 3 0v6-3a1.5 1.5 0 0 1 3 0v7q0 7-6 7H9L2 12q0-3 3-1l2 2Z"},Bx=i=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="'+(i==="play"?"currentColor":"none")+'" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="'+Ox[i]+'"/></svg>';function Qn(i){let e=i==="game"?["game","backup","previous"]:[i];for(let t of e)try{let n=JSON.parse(localStorage.getItem("villa5."+t));if(["game","backup","previous"].includes(t)&&!Bf(n))continue;return n}catch{}return null}function Gn(i,e){try{return localStorage.setItem("villa5."+i,JSON.stringify(e)),!0}catch{return!1}}var kf={lang:navigator.language.startsWith("fa")?1:0,volume:75,music:56,fx:85,quality:1,sensitivity:50,subtitles:!0,gentle:globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,mute:!1},et={...kf},zx=Qn("prefs");for(let[i,e]of Object.entries(kf)){let t=zx?.[i];typeof e=="boolean"&&typeof t=="boolean"&&(et[i]=t);let n=i==="lang"?1:i==="quality"?2:100;typeof e=="number"&&Number.isInteger(t)&&t>=0&&t<=n&&(et[i]=t)}var ze=i=>zf[i]?.[et.lang]??i;function sl(){document.documentElement.lang=et.lang?"fa":"en";for(let i of document.querySelectorAll("[data-icon],[data-t]")){let{icon:e,t}=i.dataset;i.innerHTML=(e?Bx(e==="sound"&&et.mute?"mute":e):"")+(t?ze(t):""),e&&i.setAttribute("aria-label",ze(t||e))}he("logo").innerHTML=et.lang?"\u0648\u06CC\u0644\u0627\u06CC<br>\u0645\u062A\u0631\u0648\u06A9\u0647":"Abandoned<span>Villa</span>";for(let i of["panel","task","sub","notice","prompt","chapter","phones","rec"])he(i).dir=et.lang?"rtl":"ltr"}function Jc(){he("menu").hidden=!1,he("continue").disabled=!Qn("game");let i=t=>{for(let n of he("options").children)n.classList.toggle("selected",t===n)},e=he("continue").disabled?he("new"):he("continue");i(e);for(let t of he("options").children)t.onmouseenter=t.onfocus=()=>{t.disabled||i(t)};he("options").onmouseleave=()=>i(e)}function fn(i,e,t){he("overlay").hidden=!1;let n=he("panel");n.innerHTML="<h2>"+ze(i)+"</h2>"+e;for(let[r,s]of t){let o=document.createElement("button");o.textContent=ze(r),o.onclick=s,r===t[0][0]&&(o.className="main"),n.append(o)}n.scrollTop=0}function $c(i,e,t){function n(){Gn("prefs",et),sl(),t()}if(e){fn("language","",[["English",()=>{et.lang=0,n(),i()}],["\u0641\u0627\u0631\u0633\u06CC",()=>{et.lang=1,n(),i()}],["back",i]]);return}let r="";for(let s of["quality","sensitivity","volume","music","fx","language","subtitles","gentle"]){let o=s==="language"?["English","\u0641\u0627\u0631\u0633\u06CC"]:s==="quality"?["low","medium","high"]:null,a=s==="language"?et.lang:et[s];r+="<label>"+ze(s)+(o?"<select>"+o.map((l,c)=>'<option value="'+c+'" '+(c===a?"selected":"")+">"+ze(l)+"</option>").join("")+"</select>":s==="subtitles"||s==="gentle"?'<input type="checkbox" '+(a?"checked":"")+">":'<input type="range" min="0" max="100" value="'+a+'">')+"</label>"}fn("settings",r,[["back",i]]),Array.from(he("panel").querySelectorAll("input,select")).forEach((s,o)=>{let a=["quality","sensitivity","volume","music","fx","lang","subtitles","gentle"][o];s.oninput=()=>{et[a]=s.type==="checkbox"?s.checked:Number(s.value),n(),a==="lang"&&$c(i,!1,t)}})}var Ln=i=>"<p>"+ze(i)+"</p>",Vf=i=>(i==="portrait"?'<img src="assets/photo.webp" alt="">':i==="plate"?'<h2 dir="ltr">\u2044\u2044\u2044\u2044\u3000 \u2044\u3000 \u2044\u2044\u2044\u2044\u2044\u2044\u2044</h2>':"")+Ln(i+"Text");function Hf(){let i=he("rain"),e=i.getContext("2d"),t=Math.random,n=Array.from({length:226},()=>[t(),t(),.12+t()*.88]),r=0;function s(o){if(requestAnimationFrame(s),he("menu").hidden||o-r<32)return;let a=Math.min(.1,(o-r)*.001);r=o;let l=innerWidth,c=innerHeight;(i.width!==l||i.height!==c)&&(i.width=l,i.height=c),e.clearRect(0,0,l,c),e.strokeStyle="#c8e3f56a",e.lineWidth=.85,e.beginPath();for(let h of n){let u=h[0]*l,f=h[1]*c;e.moveTo(u,f),e.lineTo(u-h[2]*3,f+h[2]*17),h[0]=(h[0]+1-a*h[2]*.115)%1,h[1]=(h[1]+a*h[2]*1.3)%1}e.stroke()}requestAnimationFrame(s)}var Wf={wood:[.986,2.695,4.963],stone:[.154,2.127,3.151,4.32],soil:[.21,.927,1.7,2.59,3.52,4.39,5.37],grass:[.16,.77,1.52,2.28,3.11,4.46,5.28],wet:[.65,1.49,2.34,3.31,4.17,5.07],gravel:[.245,1.21,2.15,3.095,4.13,5.115]},kx=[...Object.keys(Wf),"hinge","iron","house","breath","ghost","night","pulse","membrane","rattle"],Qe,ol,al,Qr,vi,jr,th,nh,ih,rh,sh,oh,ah,lh,Kc,jc=0,Qc=0,ll={},eh={},Vx=0,ei=(i,e)=>i+Math.random()*(e-i);function nn(i,e=0){let t=Qe.createGain();return t.gain.value=e,t.connect(i),t}function Dn(i,e,t=.16){i.gain.setTargetAtTime(e,Qe.currentTime,t)}function cl(){Qe&&(Dn(ol,et.mute?0:et.volume/100,.025),Dn(al,et.music/100,.035),Dn(Qr,et.fx/100,.035))}function Gf(i,e){let t=Qe.createBufferSource();t.buffer=ll[i],t.loop=!0,t.connect(e),t.start()}function ch(){try{if(Qe)return Qe.resume(),Kc;Qe=new(window.AudioContext||window.webkitAudioContext),Qe.resume();let i=Qe.createDynamicsCompressor();i.threshold.value=-10,i.ratio.value=7,i.connect(Qe.destination),ol=nn(i),al=nn(ol),Qr=nn(ol),cl(),jr=Qe.createBiquadFilter(),jr.frequency.value=18e3,jr.connect(Qr),vi=nn(jr,1);let e=Qe.createConvolver(),t=Qe.createBuffer(2,Math.floor(Qe.sampleRate*1.72),Qe.sampleRate);for(let o=0;o<2;o++){let a=t.getChannelData(o);for(let l=0;l<a.length;l++){let c=l/Qe.sampleRate;a[l]=c<.025?0:ei(-1,1)*.12*Math.exp(-4.4*c)}for(let l of[.027,.046,.073,.102])a[Math.floor((l+o*.003)*Qe.sampleRate)]=.8}e.buffer=t,vi.connect(e),th=nn(jr,.19),e.connect(th),rh=nn(vi),sh=nn(vi),oh=nn(Qr),ah=nn(al),lh=nn(al,1),nh=nn(vi),ih=nn(vi);let n=Qe.createBuffer(1,Qe.sampleRate*2,Qe.sampleRate),r=n.getChannelData(0);for(let o=0;o<r.length;o++)r[o]=ei(-1,1);ll.noise=n;let s=Qe.createBiquadFilter();s.frequency.value=860,s.connect(nh),Gf("noise",s);for(let o of[41,82.4,124.1,164]){let a=Qe.createOscillator();a.frequency.value=o,a.type="triangle",a.connect(nn(ih,40/o)),a.start()}return Kc=Promise.all(kx.map(async o=>{try{let a=await fetch("assets/sound/"+o+".mp3");if(!a.ok)throw Error("Missing audio");let l=ll[o]=await Qe.decodeAudioData(await a.arrayBuffer());if(["house","breath","night","pulse"].includes(o)){for(let c=0;c<l.numberOfChannels;c++){let h=l.getChannelData(c),u=Math.floor(.11*l.sampleRate);for(let f=0;f<u;f++)h[f]*=f/u,h[h.length-1-f]*=f/u}Gf(o,{house:rh,night:sh,breath:oh,pulse:ah}[o])}}catch(a){console.warn("Audio unavailable",o,a)}})),Kc}catch(i){console.warn("Web Audio unavailable",i)}}function hh(i){if(!i||!Qe.createPanner)return vi;let e=Qe.createPanner();return e.panningModel="equalpower",e.refDistance=1.65,e.rolloffFactor=.88,e.setPosition(i.x,i.y+(i.ear||0),i.z),e.connect(vi),e}function Gt(i,e,t,n=0,r=99,s=1,o=0){let a=ll[i];if(!a||a.duration<=n)return;let l=Qe.createBufferSource(),c=nn(e),h=Qe.currentTime+o,u=Math.min(r,a.duration-n)/s;l.buffer=a,l.playbackRate.value=s,c.gain.setValueAtTime(0,h),c.gain.linearRampToValueAtTime(t,h+.008),c.gain.setValueAtTime(t,h+u*.72),c.gain.linearRampToValueAtTime(0,h+u),l.connect(c),l.onended=()=>{l.disconnect(),c.disconnect()},l.start(h,n,Math.min(r,a.duration-n)),Vx++}function yr(i,e,t,n,r=0){let s=Qe.createOscillator(),o=Qe.currentTime+r,a=nn(i);s.frequency.setValueAtTime(e,o),s.frequency.exponentialRampToValueAtTime(e*.31,o+n),a.gain.setValueAtTime(1e-4,o),a.gain.linearRampToValueAtTime(t,o+.008),a.gain.exponentialRampToValueAtTime(1e-4,o+n),s.connect(a),s.start(o),s.stop(o+n)}function es(i,e="player",t=2.7){if(!Qe)return;let n=zh(i),r=Wf[n],s=n+e,o=eh[s]===void 0?Math.floor(Math.random()*r.length):(eh[s]+1+Math.floor(Math.random()*(r.length-1)))%r.length;eh[s]=o;let a=hh(i),l=ei(.89,1.09)*(e==="foe"?.69:e==="friend"?.92:1),c=(t>3?1.13:t<1.6?.38:.82)*ei(.84,1.12);Gt(n,a,c*{wood:.48,grass:2.1,stone:2.6,gravel:.73,wet:1,soil:6.3}[n],r[o],n==="wood"?.96:.56,l),yr(a,e==="foe"?78:ei(106,141),c*(e==="foe"?.44:.077),.146),n==="wood"&&Math.random()<.34&&Gt("wood",a,.62,5.26,1.27,ei(.65,1.11),.097)}function uh(i,e){if(!Qe)return;let t=hh(i),n=[659.25,783.99,987.77,880,783.99,622.25][e];for(let[r,s,o]of[[1,.093,1.52],[2.012,.037,.82],[4.13,.016,.42]]){let a=Qe.createOscillator(),l=Qe.currentTime,c=nn(t);a.frequency.value=n*r,c.gain.setValueAtTime(1e-4,l),c.gain.linearRampToValueAtTime(s,l+.004),c.gain.exponentialRampToValueAtTime(1e-4,l+o),a.connect(c),a.onended=()=>{a.disconnect(),c.disconnect()},a.start(l),a.stop(l+o)}}function We(i,e){if(!Qe)return;let t=hh(e),n=ei(.82,1.13);switch(i){case"projector":for(let r=0;r<4;r++)yr(t,188,.053,.051,r*.108),Gt("hinge",t,.074,.42,.089,1.6,r*.108);break;case"hiss":Gt("ghost",t,.84,0,3.3,n);break;case"ghost":Gt("ghost",t,.79,3.2,4.2,n);break;case"snarl":Gt("rattle",t,1.07,.11,3.83,n);break;case"scream":Gt("rattle",t,1.15,4.27,4,n);break;case"inhale":Gt("breath",t,.82,ei(.12,3),2.1,.71);break;case"knock":for(let r of[0,.31,.93])Gt("wood",t,.75,.99,.49,.79,r),yr(t,134,.32,.26,r);break;case"door":case"hinge":case"creep":i!=="creep"&&Gt("hinge",t,.75,.24,.68,n),Gt("wood",t,1.2,5.22,1.46,i==="creep"?.45:n,.135),Gt("iron",t,.39,.2,1.03,i==="creep"?.43:.77,.08);break;case"iron":Gt("iron",t,.78,1.45,.95,n),Gt("iron",t,.61,.19,1.1,.69,.19);break;case"locked":Gt("iron",t,.54,1.62,.65,n),yr(t,166,.18,.11);break;case"latch":case"slam":{let r=["vault","gate"].includes(e?.id);Gt(r?"iron":"hinge",t,i==="slam"?1:.45,r?4.38:5.42,1.85,n),yr(t,117,i==="slam"?.44:.18,.42,.1);break}case"static":Gt("noise",t,.078,0,.32);break;default:Gt("hinge",t,.31,.427,.25,1.4)}}function ts(i,e,t,n,r,s,{hidden:o=!1,hush:a=!1,stress:l=0}={}){if(!Qe)return;let c=["intro","ending","play","parting","attack"].includes(e),h=e==="intro"||e==="ending";t&&(Qe.listener.setPosition(t.x,t.y+1.5,t.z),Qe.listener.setOrientation(Math.sin(t.yaw),0,-Math.cos(t.yaw),0,1,0));let u=c&&!a,f=h||t?.z>9;if(Dn(vi,u?1:0,.085),Dn(th,f?.034:t?.y<0?.58:.26),jr.frequency.setTargetAtTime(o?620:h?2800:17400,Qe.currentTime,.12),Dn(nh,h?.14:f?.054:.014),Dn(sh,h?.68:f?1.62:.125),Dn(ih,h?.088:0),Dn(rh,!h&&!r?1.3:0),Dn(oh,u?o?.31:n>3.7?.54:r?.52:l*.15:0),Dn(ah,u&&r?.47:0,.38),Dn(lh,u&&!r?.39:0,.24),!!u&&(jc-=i,Qc-=i,(r||o||l>.63)&&Qc<=0&&(Qc=r?.49:o?.92:.73,yr(Qr,99,.29,.198),yr(Qr,71,.18,.166,.175)),!r&&jc<=0)){let p=h?1:ei(.79,1.13);jc=19/p+ei(7,s?14:28),Gt("membrane",lh,h?.54:1,0,19,p)}}function Xf(i){let{layout:e,friend:t,echo:n,ornaments:r}=i,s,o,a,l,c,h,u,f,p,g,x,d,m,S,T,y,E,C;function R(){return y>0?!1:(y=6.9,E=0,o=0,i.inGlass=!1,n.root.visible=!1,We("click",i.bird.position),!0)}function M(P,V,F=0){let W=Math.sin(P.yaw),H=Math.cos(P.yaw);return{x:P.x-V*W+F*H,y:P.y+1.5,z:P.z+V*H+F*W}}function v(){s=-1,o=l=u=h=g=x=m=0,c=p="",a=9,d=!1,S=!1,n.root.visible=!1,i.inGlass=!1;for(let P of r)P.seen=!1,P.mesh.rotation.y=P.initial;T=null,y=C=E=0,i.bird.rotation.y=$}v();function _(P,V){let F=V.x-P.x,W=V.z-P.z;return(Math.sin(P.yaw)*F-Math.cos(P.yaw)*W)/Math.max(.01,Math.hypot(F,W))}function A(P,V=!1){for(let F of[5.4,4.2,3.2,2.4,1.66])for(let W of[-.24,.19,0]){let H=P.yaw+W+(V?$:0),te={x:P.x+F*Math.sin(H),z:P.z-F*Math.cos(H),y:P.y};if(!e.hit(te.x,te.z,te.y,.44)&&e.see(P,te)&&Math.abs(te.z)<8.6&&Math.abs(te.x)<11&&(Math.abs(te.z)>3||Math.abs(te.x)>3.4))return te}}function L(P,V){n.root.visible=!1,i.inGlass=!1;let F=A(V,P==="steps"||P==="breath"||P==="silence");if(P==="door"){let W=e.doors.filter(H=>H.id==="door"&&H.block.l===gn(V)&&!H.motion&&Rt(V,H)>2.7&&Rt(V,H)<8);if(W.length){let H=W[Math.floor(Math.random()*W.length)];mn(H,!H.open,null,H.open?"slam":"slow",We)}else P="whisper"}(P==="shape"||P==="rush")&&(F?(n.root.position.set(F.x,F.y,F.z),n.root.rotation.y=Math.atan2(V.x-F.x,V.z-F.z),n.root.visible=!0,We(P==="shape"?"inhale":"snarl",F)):P="silence"),P==="mirror"&&(i.inGlass=!0,d=!0,We("hiss",V)),P==="knock"&&We("knock",{x:-2,y:V.y+2.9,z:V.z-1}),P==="whisper"&&We("hiss",M(V,1,Math.random()<.5?2.45:-2.45)),P==="breath"&&We("inhale",M(V,.31,-.23)),c=P,h=0,u=0,f=F||{x:V.x-2*Math.sin(V.yaw),y:V.y,z:V.z+2*Math.cos(V.yaw)},o={shape:1.55,silence:3.64,rush:1.82,steps:3.21,mirror:2.6,knock:1.6}[P]||2.45,a=o+9+Math.random()*17,t.root.visible&&(t.startle=P==="knock"?.4:.85)}function U(P,V,F,W,H,te,ae,ye){let Be=ye==="chasing"||ye==="attacking";W!==s&&(T={4:"steps",5:"door",7:"silence",9:"shape",12:"rush"}[W],T&&(a=3.1),s>=0&&(W===6||W===7)&&(o=0),s=W),l=ae<.15?l+P:0,g=te?g+P:0,te||(S=!1);let it=F.z<8.9;if((Be||W===13)&&(y=0),y>0){y=Math.max(0,y-P);let ie=6.9-y;i.bird.rotation.y=$+Math.min(1,ie/3.2)*$*2,E<5&&ie>E*.52&&uh(i.bird.position,E++),E===5&&ie>4.42&&(uh(M(F,.88),E++),We("inhale",M(F,.38))),a=Math.max(a,4)}W===11&&!Be&&Rt(F,i.print.position)<6&&!te&&!(o>0&&c==="silence")&&(C-=P,C<=0&&(We("projector",i.spools[0].position),C+=.432));let Y=H&&W===5&&i.foe.root.visible;if((Y||te&&n.root.visible)&&(o=0),(Be||!it||W===13)&&(o=0,a=Math.max(a,4)),it&&!Be&&!Y&&W>=2&&W<13&&!y&&(a-=P,te&&!S&&g>3.7&&(S=!0,a=0),!te&&!d&&W>3&&gn(F)>=0&&gn(F)<2&&Math.abs(F.x+7.72)<1.17&&F.z>=-1.96&&F.z<1.38&&Math.abs(F.pitch||0)<.6&&_(F,{x:-7.72,z:-2.71})>.91?m+=P:m=0,o<=0&&(a<=0||m>.93))){let ie=W<4?["knock","steps"]:["steps","door","whisper","silence","flicker","breath"];W>=5&&ie.push("shape"),W>=7&&(l>2.7||H)&&ie.push("rush"),l>5&&ie.push("breath","steps"),ie=ie.filter(ke=>ke!==p);let Se=m>.93?"mirror":te?"steps":T||ie[Math.floor(Math.random()*ie.length)];Se===T&&(T=null),L(Se,F),p=c}let ne=!1,ve=1,ce=1;if(o>0){if(o-=P,h+=P,c==="silence"&&(ne=h<2.76,!ne&&!u++&&(We("knock",f),We("inhale",F))),c==="steps"&&u<4&&h>u*.614){let ie=u*.186;es({x:f.x*(1-ie)+F.x*ie,z:f.z*(1-ie)+F.z*ie,y:F.y},"foe",2.4),u++}if(c==="flicker"||c==="silence"||c==="rush"){let ie=Math.pow(Math.max(0,Math.sin(h*14.8+Math.cos(h*4))),4);ce=c==="silence"?.08:1-ie,ve=c==="silence"?.65:1-.63*ie}if(c==="shape"||c==="rush"){let ie=n.root.position,Se=0;if(n.root.rotation.y=Math.atan2(F.x-ie.x,F.z-ie.z),c==="rush"&&h>.77){let ke=Rt(ie,F);if(ke>.83){let vt=Math.min(ke-.69,P*5.15),tt=ie.clone();e.move(ie,(F.x-ie.x)/ke*vt,(F.z-ie.z)/ke*vt),Se=Rt(ie,tt),Ar(n,Se,5.15)}u++||(We("scream",ie),ce=.07)}n.animate(V,P,Se/Math.max(.001,P),!1,.72,c==="shape"?"observing":Se?"chasing":"stalking"),(_(F,ie)<.33||!e.see(F,ie)||Rt(ie,F)<.75)&&(o=0)}}if(o<=0&&(i.inGlass=!1,n.root.visible=!1),i.inGlass&&(n.root.position.set(-7.72+.22*Math.sin(h*1.1),F.y+.02,Math.min(1.34,F.z+.82)-Math.min(.95,h*.44)),n.root.rotation.y=$,n.animate(V,P,0,!1,.66,"observing"),n.root.visible=!1),W>=4&&!te&&!Be)for(let ie of r){let Se=ie.mesh.position;Rt(F,Se)>7||Math.abs(Se.y-F.y)>3.2||(_(F,Se)>.75&&Math.abs(Se.y-F.y-1.6)<1.9&&e.see(F,{x:Se.x,z:Se.z,y:F.y})&&(ie.seen=!0),ie.seen&&_(F,Se)<-.27&&ie.mesh.rotation.y===ie.initial&&(ie.mesh.rotation.y+=$,ie.seen=!1,We("click",Se)))}return x+=(Math.min(1,(Be?.92:0)+(o>0?.66:.03)+W*.016+(te?.16:0))-x)*Math.min(1,P*2.7),It.lightning.value=it?0:Math.pow(Math.max(0,Math.sin(V*.357)),145)*(.48+.26*Math.cos(V*22)),{lamps:ce,beam:ve,hush:ne,stress:x}}return{reset:v,tick:U,trigger:L,wind:R,get musicNote(){return E},get active(){return o>0?c:null}}}function qf(){let i=[],e=null;return{reset(){i=[],e=null},sample(t,n){if(e=e===null?0:e-t,e>1e-8)return;e=e<=-1/3?1/3:e+1/3;let r=n();r&&(i.length===45&&i.shift(),i.push(r))},flush(t){if(!i.length)return 0;let n=i.length;for(;n>0;){if(t(i.slice(-n)))return i=[],n;n=Math.floor(n/2)}return 0}}}function fh(i){return Array.isArray(i)?i.slice(-45).filter(e=>typeof e=="string"&&e.startsWith("data:image/jpeg;base64,")&&e.length>23&&e.length<512*1024):[]}var hl=document.createElement("canvas");hl.width=320;hl.height=180;var Yf=hl.getContext("2d",{alpha:!1}),ph=qf(),Wi;function ns(){ph.reset()}function Zf(){return fh(Qn("tape")).length>0}function Hx(){let i=he("view");if(!Yf||!i.width||!i.height)return;let e=Math.min(i.height,i.width*9/16),t=e*16/9;return Yf.drawImage(i,(i.width-t)/2,(i.height-e)/2,t,e,0,0,320,180),hl.toDataURL("image/jpeg",.63)}function Jf(i){ph.sample(i,Hx)}function is(){return ph.flush(i=>Gn("tape",i))}function $f(i){clearInterval(Wi);let e=fh(Qn("tape"));if(!e.length)return i();let t=0,n=document.documentElement.lang==="fa",r=n?"\u0645\u06A9\u062B":"Pause",s=n?"\u067E\u062E\u0634":"Play";function o(){clearInterval(Wi),i()}fn("tape",'<figure id="replay"><img alt=""><time dir="ltr"></time></figure><input type="range" min="0" max="'+(e.length-1)+'" value="0" dir="ltr" style="display:block;width:min(99%,calc(var(--vh) * 80));margin:0 auto 8px;accent-color:var(--ember);touch-action:none">',[["back",o],["pause",p]]);let a=he("replay").firstChild,l=he("replay").lastChild,c=he("panel").querySelector("input"),h=he("panel").querySelector("button:last-of-type");a.alt=ze("tape"),c.setAttribute("aria-label",ze("tape"));function u(){a.src=e[t],c.value=String(t),l.textContent=(Wi?"\u25B6  ":"\u2161  ")+(t/3).toFixed(1)+" / "+(e.length/3).toFixed(1)+(n?" \u062B\u0627\u0646\u06CC\u0647":" s")}function f(){clearInterval(Wi),Wi=null,h.textContent=s}function p(){Wi?f():(Wi=setInterval(()=>{if(!a.isConnected)return f();document.hidden||(t=(t+1)%e.length,u())},1e3/3),h.textContent=r),u()}c.onpointerdown=()=>{f(),u()},c.oninput=()=>{f(),t=Number(c.value),u()},Wi=null,p()}var $s=(i,e,t)=>({x:i,y:e,z:t}),ul=i=>$s(i.x,i.y,i.z);function ti(i,e,t,n,r=0){i.root.position.set(e,t,n),i.root.rotation.set(0,r,0),i.root.visible=!0,i.path=[],i.replan=0,i.phase=0}function Kf(i,e,t,n,r,s,o=.36,a=0){let l=e.root,c=l.position;e.replan-=s;let h=ul(c);if(t&&Rt(c,t)>o){for(e.replan<=0&&(e.path=i.layout.path(c,t),e.replan=.56);e.path.length&&Rt(c,e.path[0])<.17;)e.path.shift();let f=e.path[0];if(f){let p=Math.atan2(f.x-c.x,f.z-c.z),g=p-l.rotation.y;l.rotation.y+=Math.atan2(Math.sin(g),Math.cos(g))*Math.min(1,s*9);let x=Math.min(Math.hypot(f.x-c.x,f.z-c.z),n*s);for(let d of i.layout.doors)d.locked||Math.abs(d.block.l*3.6-c.y)>.48||Math.abs(ls(d,c.x,c.z))>d.w/2+.24||Math.abs($i(d,c.x,c.z))>1.17||!e.path.slice(0,5).some(S=>$i(d,c.x,c.z)*$i(d,S.x,S.z)<=0&&Math.abs(ls(d,S.x,S.z))<d.w*.53)||(d.open||mn(d,!0,c,"hand",We),d.motion&&Math.abs(d.angle)<1.17&&(x=0));i.layout.move(c,x*Math.sin(p),x*Math.cos(p))}else n=0}else if(n=0,t){let f=Math.atan2(t.x-c.x,t.z-c.z)-l.rotation.y;l.rotation.y+=Math.atan2(Math.sin(f),Math.cos(f))*Math.min(1,s*5)}let u=Rt(h,c);Ar(e,u,n)&&es(c,e===i.foe?"foe":"friend",n),e.animate(r,s,u/Math.max(s,.001),!1,a,e.behavior)}var Gx=[[0,0,6],[-6,0,-5],[6,0,6],[1.5,0,-6],[-5,3.6,5],[0,3.6,-6],[5,3.6,-6],[0,-3.6,-6],[0,-3.6,3],[0,7.2,-4]];function jf(i){let{layout:e,foe:t,friend:n}=i,r=t.root.position,s="dormant",o,a=0,l=0,c=!1,h=0,u,f=0;function p(d,m,S=0){d==="chasing"&&s!==d&&We("ghost",r),t.behavior=d,s=d,o=m&&ul(m),a=S,t.replan=0}function g(){let d=gn(r),m=Gx.filter(S=>Math.round(S[1]/3.6)===d||Math.random()<.14);return $s(...m[Math.floor(Math.random()*m.length)])}function x(d,m,S){let T=Rt(r,d),y=Math.atan2(d.x-r.x,d.z-r.z)-t.root.rotation.y;return T<(m?3.9:S?11.8:7.4)&&(T<1.6||Math.cos(y)>(s==="chasing"?-.45:.14))&&e.see(r,d)}return{get state(){return s},reset(d){u=null,l=0,n.startle=0,c=!1,h=0,f=4,ti(t,-.05,3.6,-6),p(d>=7?"observing":"dormant",null,4),t.root.visible=d>=7,d===13&&this.final()},final(){ti(t,0,0,-4),p("chasing",$s(0,0,6)),l=0,f=1.7},hide(d,m,S){c=s!=="dormant"&&x(d,m,S),c&&p("chasing",d)},hear(d,m){s!=="dormant"&&Rt(r,d)<m&&(u=ul(d))},friend(d,m,S,T,y){let E=y?$s(0,0,25):T===6?$s(1.48,0,7.7):S,C=Rt(n.root.position,E);if(n.behavior=y||T===6?"panic":T===5?"afraid":"following",n.startle>0&&T<6){n.startle-=d,n.animate(m,d,0,!1,.95,"afraid");return}Kf(i,n,E,y||T===6||C>6?4.3:2.33,m,d,y||T===6?.44:2.13,T>=5?.88:.06)},tick(d,m,S,T,y,E,C,R){if(C<7)return;s==="dormant"&&this.reset(C),f-=d,h-=d,a-=d;let M=Rt(r,S),v=(!E||c)&&x(S,T,y)&&f<=0;if(E||(c=!1),(v||c)&&M<1.06&&f<=0&&e.see(r,S)){p("attacking",S),R();return}v||c||C===13&&!E?(s!=="chasing"&&s!=="stalking"&&M>5&&C!==13?p("stalking",S,1.9):(s!=="stalking"||a<=0||M<4)&&s!=="chasing"&&p("chasing",S),o=ul(S),l=0):s==="chasing"||s==="stalking"?(l+=d,(l>2||Rt(r,o)<.54)&&p("lost",o,1.21)):u&&h<=0?(p("investigating",u,9),h=1.1):s==="lost"&&a<=0||s==="investigating"&&(a<=0||Rt(r,o)<.68)?(p("searching",null,3.4),We("hiss",r)):s==="searching"&&a<=0?p("returning",g(),8):(s==="patrolling"||s==="returning"||s==="observing")&&(a<=0||o&&Rt(r,o)<.55)&&p("patrolling",g(),14),u=null,(s==="searching"||s==="observing")&&(t.root.rotation.y+=d*1.35),Kf(i,t,o,s==="chasing"?C===13?3.89:3.37:s==="stalking"?1.87:s==="investigating"?2.29:1.26,m,d,.24,s==="chasing"?.96:.32)}}}function Qf(i){let{scene:e,geo:t,layout:n}=i,r=[13279077,8,.08,.54],s=[15128247,0,0,.8],o=_e(t,2.38,1.97,8.74);o.rotation.y=$,D(o,0,-.214,0,.66,1.57,.156,Fe,.037),D(o,0,-.566,.08,.483,.744,.042,Ye,.018);for(let d of[-1,1]){se(o,.315*d,-.308,.094,.035,1.26,Ge);for(let m of[-.93,.281])se(o,.315*d,m,.094,.051,.056,r);Ce(o,[d*.13,-.31,.121],[d*.13,-.8,.121],.008,r)}for(let[d,m]of[[-1.024,.81],[.43,.72],[.53,.81]])D(o,0,d,.048,m,.09,.19,Ge,.019);se(o,0,.095,.105,.319,.07,s,.319,32).rotation.x=$/2,At(o,0,.095,.15,.317,.023,r);for(let d=0;d<12;d++){let m=$*d/6;D(o,.253*Math.sin(m),.095+.253*Math.cos(m),.146,.014,.052,.009,Ye).rotation.z=-m}Ce(o,[0,.095,.159],[.008,.245,.159],.016,Ye,.008),Oe(o,0,.095,.183,.027,.027,.018,r);let a=_e(e,2.38,2.065,8.574);D(a,0,.111,0,.017,.24,.013,Ye);let l=_e(e,2.38,1.712,8.59);Ce(l,[0,0,0],[0,-.451,0],.014,qe),se(l,0,-.473,0,.116,.061,r,.116,18).rotation.x=$/2,At(l,0,-.473,-.031,.076,.008,Fe),i.clock={hand:at(a),weight:at(l)};for(let d of[-1,1])for(let m of[-1,1]){let S=_e(t,7.84+d*.48,.875,5.31+m*.69);S.rotation.y=-d*$/2,At(S,0,0,0,.171,.006,qe).rotation.x=$/2;for(let y of[-1,1])if(D(S,y*.245,-.019,0,.021,.014,.241,pe,.006),y===1)D(S,.24,-.016,-.126,.034,.014,.135,pe,.005);else for(let E=-1;E<=1;E++)D(S,-.245+E*.012,-.015,-.134,.006,.008,.088,pe);let T=_e(S,.206,-.024,-.251);se(T,0,.058,0,.071,.112,s,.05,12),se(T,0,.114,0,.063,.002,m===1?2956824:Fe),At(T,0,.116,0,.069,.004,r).rotation.x=$/2,At(T,.074,.061,0,.035,.01,s);for(let y=0;y<4;y++)Oe(S,.111*Math.cos(1.7*y),.003,.094*Math.sin(y*2),.012,.006,.009,Fe,5)}let c=_e(t,-7.97,.855,-6.84);c.rotation.y=.29,D(c,0,.157,0,.39,.311,.078,Ge,.013);for(let d=0;d<8;d++){let m=.301-.012*d;D(c,0,.155,.037+d*.028,m,m*.79,.04,d%2?Ye:[6764850,14],.01)}for(let d of[-1,1])Ce(c,[.179*d,.027,0],[.179*d,.027,.319],.012,r);se(c,0,.158,.285,.087,.139,r,.093,18).rotation.x=$/2,se(c,0,.158,.359,.067,.017,Ye).rotation.x=$/2,Oe(c,0,.158,.369,.05,.05,.013,Ht);for(let d=0;d<3;d++){let m=_e(t,-7.25+d*.084,.852+d*.005,-6.95);m.rotation.y=-.3+d*.24,D(m,0,0,0,.197,.003,.258,tn),D(m,0,.002,0,.173,.002,.212,[14405051,d===2?9:18])}let h=_e(t,7.79,3.6,7.64),u=n.add(1,7.79,7.64,.98,.69,"low");h.rotation.y=$;for(let d of[-1,1])for(let m of[-1,1])se(h,.389*d,.36,.25*m,.036,.72,Ge,.058);D(h,0,.715,0,.98,.093,.69,Fe,.014),D(h,0,.84,0,.614,.171,.43,Ge,.022),D(h,0,.929,0,.58,.02,.398,r),D(h,0,.943,0,.494,.018,.319,[6498344,14]),D(h,0,1.133,-.242,.608,.406,.051,Ge,.009).rotation.x=-.19,D(h,0,1.133,-.212,.507,.334,.021,[16772825,9]).rotation.x=-.19,D(h,0,.839,.225,.073,.069,.025,r,.008);let f=_e(e,7.79,4.567,7.64);se(f,0,.025,0,.079,.047,r);for(let d of[-1,1])Ce(f,[.033*d,.038,0],[.038*d,.123,0],.008,r),Oe(f,d*.056,.158,-.013,.028,.053,.099,qe).rotation.x=.29,Oe(f,d*.041,.244,.092,.008,.01,.012,Ye);Oe(f,0,.145,0,.067,.076,.101,s),Oe(f,0,.236,.077,.053,.054,.056,s),Ce(f,[0,.227,.11],[0,.211,.185],.027,r,.002);for(let d=-1;d<2;d++)Ce(f,[0,.14,-.066],[d*.05,.217,-.159],.023,r,.01);i.bird=at(f),i.add("bird",7.79,4.72,7.64,{block:u});let p=_e(t,-3.18,3.6,-3.65);p.rotation.y=$/2,D(p,0,2.21,0,1.36,.138,.117,Fe,.02);for(let d of[-1,0,1])Ce(p,[d*.51,2.18,0],[d*.51,2.26,.153],.02,r);for(let d of[-1,0]){let m=d*.51,S=d?[6444107,13]:[11376761,12];Hn(p,S,24,11,(T,y)=>{let E=T*$*2,C=.9+.1*Math.cos(E*7),R=.246-.052*y-.142*Math.pow(y,12);return[m+Math.sin(E)*R*C,.71+y*1.52+.046*(1-y)*Math.sin(5*E),.158+R*.42*Math.cos(E)*C]});for(let T of[-1,1])Ce(p,[m+T*.127,2.046,.147],[m+T*.215,1.321,.205],.072,S,.058);Oe(p,m,.08,.26,.095,.07,.186,[5588292,12]).rotation.y=d*.33}let g=_e(t,2.13,-3.6,6.99);g.rotation.y=-1.05,n.add(-1,2.13,6.99,.86,.86,"low"),D(g,0,.528,0,.658,.109,.613,[9194568,14],.042);for(let d of[-1,1]){for(let m of[-1,1])Ce(g,[.29*d,0,m*.252],[.259*d,.493,m*.22],.033,Ge,.048);Ce(g,[.272*d,.506,-.244],[.291*d,1.362,-.398],.043,Ge),Oe(g,.291*d,1.389,-.398,.064,.071,.064,r)}for(let d=-2;d<=2;d++)Ce(g,[d*.09,.53,-.253],[d*.09,1.241,-.38],.019,Fe);D(g,0,1.244,-.38,.6,.158,.061,Ge,.023);for(let d=0;d<46;d++){let m=d*.196,S=1.98+Math.cos(m)*(.26+.066*m),T=6.9+Math.sin(m)*(.26+.066*m);D(t,S,-3.579+.001*Math.sin(m*2),T,.154,.007,.039,Ye).rotation.y=-m-$/2}let x=_e(e,-2.36,-1.92,5.37);D(t,-2.36,-1.92,5.355,2.13,1.82,.044,[9866100,0]),D(x,0,0,.013,2.01,1.71,.017,[15652021,9,.73]),i.print=at(x),i.print.visible=!1}var Ks=class i extends qt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.camera=new zt;let n=this,r=t.color!==void 0?new je(t.color):new je(8355711),s=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||i.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new An,u=new k,f=new k,p=new k,g=new Mt,x=new k(0,0,-1),d=new Tt,m=new k,S=new k,T=new Tt,y=new Mt,E=this.camera,C=new cn(s,o,{samples:c,type:Hi}),R=new Zt({name:l.name!==void 0?l.name:"unspecified",uniforms:Ka.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});R.uniforms.tDiffuse.value=C.texture,R.uniforms.color.value=r,R.uniforms.textureMatrix.value=y,this.material=R,this.onBeforeRender=function(M,v,_){if(f.setFromMatrixPosition(n.matrixWorld),p.setFromMatrixPosition(_.matrixWorld),g.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(g),m.subVectors(f,p),m.dot(u)>0)return;m.reflect(u).negate(),m.add(f),g.extractRotation(_.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(p),S.subVectors(f,x),S.reflect(u).negate(),S.add(f),E.position.copy(m),E.up.set(0,1,0),E.up.applyMatrix4(g),E.up.reflect(u),E.lookAt(S),E.far=_.far,E.updateMatrixWorld(),E.projectionMatrix.copy(_.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(E.projectionMatrix),y.multiply(E.matrixWorldInverse),y.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,f),h.applyMatrix4(E.matrixWorldInverse),d.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let A=E.projectionMatrix;T.x=(Math.sign(d.x)+A.elements[8])/A.elements[0],T.y=(Math.sign(d.y)+A.elements[9])/A.elements[5],T.z=-1,T.w=(1+A.elements[10])/A.elements[14],d.multiplyScalar(2/d.dot(T)),A.elements[2]=d.x,A.elements[6]=d.y,A.elements[10]=d.z+1-a,A.elements[14]=d.w,n.visible=!1;let L=M.getRenderTarget(),U=M.xr.enabled,P=M.shadowMap.autoUpdate;M.xr.enabled=!1,M.shadowMap.autoUpdate=!1,M.setRenderTarget(C),M.state.buffers.depth.setMask(!0),M.autoClear===!1&&M.clear(),M.render(v,E),M.xr.enabled=U,M.shadowMap.autoUpdate=P,M.setRenderTarget(L);let V=_.viewport;V!==void 0&&M.state.viewport(V),n.visible=!0},this.getRenderTarget=function(){return C},this.dispose=function(){C.dispose(),n.material.dispose()}}};Ks.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function ed(i){let{scene:e,geo:t,layout:n}=i;i.ornaments=[],i.mirrors=[];function r(c,h,u,f,p,g,x,d=0){let m=_e(t,c,h,u);m.rotation.set(0,f,d,"YXZ"),D(m,0,0,0,p,g,.088,Fe),D(m,0,0,.05,p-.12,g-.12,.04,qe),D(m,0,0,.078,p-.158,g-.158,.03,Ye),D(m,0,0,.107,p-.196,g-.196,.018,[16777215,x]);for(let S of[-1,1])for(let T of[-1,1])Oe(m,S*(p/2-.078),T*(g/2-.078),.08,.04,.055,.022,qe,6)}function s(c,h,u,f){for(let p=0;p<f;p++){let g=.073+le()*.271,x=c+(p-f/2)*.103,d=u+le()*.12;se(t,x,h+g/2,d,.034,g,xt,.041),se(t,x,h+g,d,.005,.041,Ye),se(t,x,h+.013,d,.05,.024,tn,.056)}}function o(c,h,u,f=0){D(t,c,h,u,.231,.003,.302,[16773324,f]).rotation.y=le()*3}function a(c,h,u,f){let p=_e(e,c,h,u);p.rotation.y=f,D(p,0,0,0,.42,.48,.052,qe,.013),D(p,0,0,.031,.371,.431,.016,[16773594,19]),D(p,0,0,-.031,.371,.431,.016,[15855069,11]),at(p),i.ornaments.push({mesh:p,initial:f})}for(let c of[0,1]){let h=c*3.6,u=new Ks(new Is(.476,36),{color:10266277,textureWidth:432,textureHeight:488,clipBias:.004,multisample:0});u.scale.y=1.27,u.position.set(-7.72,h+1.88,-2.712);let f=u.onBeforeRender;u.onBeforeRender=function(g,x,d,...m){if(d.userData.insideMirror||x.overrideMaterial||d.position.distanceTo(u.position)>5.8)return;let S=i.echo?.root,T=S?.visible;S&&(S.visible=i.inGlass===!0),u.camera.userData.insideMirror=!0;try{f.call(this,g,x,d,...m)}finally{S&&(S.visible=T)}},i.mirrors.push(u),e.add(u),r(-3.209,h+1.93,2.38,$/2,1.53,1.62,c?18:19,-.048),r(3.21,h+1.93,2.61,-$/2,1.58,1.35,c?19:18,.04),r(0,h+1.93,-8.81,0,2.76,1.65,c?19:18,-.045);for(let g of[-1,1])for(let x=0;x<8;x++){let d=g*(.64+le()*2.57),m=le()*14.1-7;if(Math.abs(m)<3.29)continue;let S=le()>.42?Fe:[8485226,5];D(t,d,h+.042,m,.025+le()*.09,.027,le()*.29+.065,S).rotation.y=le()*3}for(let g of[-1,1]){for(let x of[2.26,8.74])for(let d=0;d<6;d++)D(t,g*(4.14+1.26*d),h+.572,x,1.04,.56,.05,Fe,.016);for(let x of[-8.28,-3.84,1.51,8.22]){let d=g*10.91;for(let m=0;m<4;m++)Ce(t,[d,h+3.33,x],[d+g*.25,h+2.65+le()*.54,x-.5+le()],.002,tn,.001,3)}}for(let g=0;g<74;g++){let x=(le()>.5?1:-1)*(3.92+le()*7),d=le()*16-8;g%7===0?o(x,h+.033,d,g%2?0:9):D(t,x,h+.038,d,.049+le()*.18,.014,.049+le()*.14,le()>.5?Fe:xt).rotation.y=le()*$}s(-7.45,h+.82,-2.28,3);let p=_e(t,0,h+2.47,5.5);se(p,0,.342,0,.031,.75,pe);for(let g=0;g<8;g++){let x=l(g,8),d=.601*Math.cos(x),m=.601*Math.sin(x);Ce(p,[0,-.27,0],[d,-.15,m],.024,qe),Ce(p,[0,.38,0],[d,-.15,m],.014,pe),se(p,d,-.045,m,.046,.183,xt),se(p,d,-.148,m,.093,.072,qe,.034),Oe(p,d,.092,m,.027,.059,.027,[16757846,-1,.49]),Oe(p,d,-.242,m,.019,.089,.019,Ht)}At(p,0,-.14,0,.6,.025,pe).rotation.x=$/2}function l(c,h){return c*2*$/h}r(-11.209,2,5.42,$/2,2.71,1.63,18,.04),r(10.03,1.96,2.19,0,1.43,1.82,19,-.18),r(-11.2,5.59,5.39,$/2,2.56,1.73,19,-.025),r(7.7,5.61,2.19,0,1.49,1.57,18),r(-5.42,5.48,-8.78,0,1.03,1.29,19,.07),r(10.67,5.26,-3.16,$,1.27,1.19,18,.19),s(-7.66,.86,-6.8,3),s(6.88,1.07,-4.51,2),a(-5.51,4.91,2.69,.06),a(-7.88,1.08,-7.07,.21),a(7.82,1.29,-4.69,.08),a(8.15,4.91,-3.64,$);for(let c=0;c<6;c++){let h=5.5+c*.214;se(t,h,1.16,-8.52,.063,.24,Ht,.076),se(t,h,1.31,-8.52,.033,.081,Ht),se(t,h,1.36,-8.52,.034,.024,qe)}for(let c=0;c<6;c++)se(t,6.11,1.066+.023*c,-8,.182,.026,xt,.154);D(t,7.77,2.51,-8.71,1.85,.13,.076,Fe);for(let c=0;c<5;c++){let h=7.06+c*.34;D(t,h,2.38,-8.61,.045,.243,.047,Fe),D(t,h+.055,2.11,-8.61,.121,.34,.018,pe)}for(let c of[-9,-7.83,-5.75])for(let h=0;h<4;h++)o(c+le()*.44,.027+h*.004,-6+le()*.53);for(let c=0;c<3;c++){let h=_e(t,-4+c*.16,7.2,-4+c*.63);Ce(h,[-5,2.7,0],[2.5,2.41,0],.011,pe);for(let u=0;u<12;u++){let f=-4.5+u*.562,p=2.69-(f+5)*.039;D(h,f,p-.204,0,.33,.417,.016,xt).rotation.z=.055,D(h,f,p-.204,.014,.292,.36,.011,[12627354,u%3===0?19:9]).rotation.z=.055,D(h,f,p,0,.033,.097,.05,Ge)}}for(let c of[-1,1]){for(let h=0;h<10;h++){let u=_e(t,c*(1.17+h*.61),-1.78+Math.sin(h)*.2,8.78);u.rotation.y=$,u.rotation.z=le()*.34-.17,D(u,0,0,0,.508,.594,.021,xt),D(u,0,0,.017,.444,.496,.012,[14206647,h%4?9:11])}for(let h=0;h<3;h++){Ce(t,[c*(3+h*.26),-.39,-8.85],[c*(3+h*.26),-.39,5.05],.091,pe);for(let u=-8;u<5;u+=2)se(t,c*(3+h*.26),-.39,u,.109,.06,qe).rotation.x=$/2}}for(let c of[-1,1]){let h=c*2.99;for(let f=0;f<2;f++){let p=-8.69+.18*f,g=9.64-.68*f;Ce(t,[h-1.6,g,p],[h+1.6,g-.115,p],.007,pe);for(let x=0;x<8;x++){let d=_e(t,h-1.41+.404*x,g-.054-.016*x,p);d.rotation.z=.137*Math.sin(x+f*7+c),D(d,0,-.196,0,.312,.411,.011,[11639936,0]),D(d,0,-.18,.009,.279,.343,.012,[10063484,f===1&&x===5?11:x%3===0?18:9]),D(d,.04,.019,.021,.027,.113,.024,Ge)}}for(let f=0;f<18;f++)o(c*(.81+le()*3.32),7.235+.003*(f%4),-5.3-le()*3.42,f%2?9:0);let u=c*1.35;for(let f=0;f<4;f++){let p=-7.65+le()*.45;se(t,u+c*f*.177,7.26,p,.11,.08,pe,.109,16),se(t,u+c*f*.177,7.307,p,.056,.017,qe)}}for(let c=0;c<5;c++){let h=1.96+c*.267;Ce(t,[h,-1.31,-8.522],[h,-.346,-8.6],.021,Ye),Ce(t,[h,-.346,-8.6],[3.6,-.346-.052*c,-8.6],.022,Ye),se(t,h,-1.186,-8.54,.034,.113,pe)}for(let c=0;c<12;c++)o(-.77+le()*1.64,-3.57,6.4+le()*1.25,9);for(let c of[13.88,14.4,19.1,23.5])for(let h=0;h<4;h++)Oe(t,le()*1.74-.87,.006,c+le()*.31,.47+le()*.54,.004,.23+le()*.26,[5597301,5,.18,1],14);for(let c of[-1,1]){for(let h=0;h<33;h++){let u=c*(2.99+h*.338);se(t,u,2.57,21,.023,.82,pe),se(t,u,3.03,21,.001,.169,pe,.06)}D(t,c*8.46,2.76,21,11.06,.051,.056,pe);for(let h=0;h<66;h++){let u=c*(2.09+le()*7),f=10+le()*10;for(let p=0;p<4;p++)Ce(t,[u,0,f],[u+le()*.43-.22,.13+le()*.45,f+le()*.5-.25],.032,[7761485,5],.001,3)}for(let h=0;h<31;h++){let u=c*(3.25+le()*7.65),f=3.49+le()*.08,p=9.57;for(let g=0;g<2+le()*7;g++)Ce(t,[u,f,p],[u+.09*c,f-.165,p],.018,Fe),Oe(t,u+.07*c,f-.11,p,.067,.105,.044,[5660987,5],5).rotation.z=le()*1.3,f-=.163,u+=c*.064}}}function rs(i,e,t,n,r=!1){r?(se(i,e,t+.31,n,.025,.59,qe),se(i,e,t+.035,n,.15,.07,pe)):(se(i,e,t+.48,n,.012,.7,pe),se(i,e,t+.81,n,.14,.05,Fe)),se(i,e,t+(r?.62:0),n,.145,.27,[15383426,0,.62],.26,16),Oe(i,e,t+(r?.55:-.09),n,.102,.127,.102,vn)}function js(i,e,t,n){for(let r of[-1,1])for(let s of[-1,1]){let o=r*(e/2-.095),a=s*(n/2-.095);se(i,o,t/2,a,.046,t,Fe,.025),se(i,o,t*.77,a,.064,.125,Ge),se(i,o,.05,a,.037,.08,qe)}}function vr(i,e,t,n=.8){js(i,e,n,t),D(i,0,n-.11,0,e-.12,.17,t-.12,Fe),D(i,0,n,0,e,.088,t,Ge,.025)}function td(i,e,t,n){let r=_e(i,e,0,t);r.rotation.y=n,js(r,.54,.48,.54),D(r,0,.48,0,.53,.098,.56,Zs,.04);for(let s of[-1,1])se(r,s*.22,.8,-.23,.03,.69,Ge);for(let s=0;s<3;s++)D(r,0,.77+s*.14,-.23,.43,.089,.04,Ge)}function fl(i,e,t,n,r=!1){let s=r?pe:Ge;D(i,0,t/2,0,e,t,n,r?pe:Fe);for(let o of[.09,t-.05,t])D(i,0,o,0,e+.08,.075,n+.08,s);for(let o of[-1,1])D(i,o*e*.248,t/2,n*.5,e*.475,t-.23,.07,s,.018),D(i,o*e*.248,t/2,n*.5+.039,e*.36,t-.41,.023,r?Ye:Fe),D(i,o*e*.248,t/2,n*.5+.053,e*.317,t-.49,.024,s),se(i,o*.08,t*.49,n*.5+.1,.017,.19,qe)}function mh(i,e,t,n,r=0){let s=_e(i,e,t,n);s.rotation.y=r,D(s,0,.03,0,.2,.042,.28,tn);for(let o of[0,.055])D(s,0,o,0,.21,.012,.29,Fe)}function gh(i,e,t,n){se(i,e,t+.14,n,.09,.28,xt,.055),se(i,e,t+.31,n,.04,.09,tn,.09),se(i,e,t+.38,n,.048,.075,qe);for(let r=0;r<6;r++)Ce(i,[e,t+.39,n],[e+le()*.32-.16,t+.5+le()*.35,n+le()*.25-.12],.007,Fe)}function xh(i,e,t,n){Ce(i,[e,t,n],[e,t+.21,n],.022,pe),Ce(i,[e,t+.21,n],[e,t+.21,n+.18],.021,pe);for(let r of[-1,1])se(i,e+r*.14,t+.05,n,.043,.1,qe)}function _h(i,e,t,n){let r=_e(i,e,t,n);return D(r,0,0,0,.22,.14,.095,Ye,.022),D(r,.012,.07,0,.082,.054,.07,pe,.008),se(r,0,0,.087,.06,.12,pe).rotation.x=$/2,se(r,0,0,.151,.049,.008,Ht).rotation.x=$/2,Oe(r,.085,.043,.05,.009,.009,.008,Gi),r}function nd(i){let{geo:e,scene:t,layout:n,add:r}=i,s=0;function o(M,v,_,A,L=0,U=!0){let P=_e(e,M,s*3.6,v);P.rotation.y=L;let V=Math.abs(Math.sin(L))>.5;return P.userData.collider=n.add(s,M,v,V?A:_,V?_:A,U?"low":"tall"),P}function a(M,v,_,A,L,U={}){let P=M.rotation.y,V=Math.sin(P),F=Math.cos(P);return r(v,M.position.x+_*F+L*V,M.position.y+A,M.position.z+L*F-_*V,{block:M.userData.collider,...U})}function l(M,v,_,A){D(e,M,s*3.6+.012,v,_,.017,A,[13812653,6])}function c(M,v,_){let A=o(M,v,1.9,.85,_,!1);fl(A,1.9,2.38,.83);for(let L of[-1,1])Oe(A,.7*L,2.43,0,.075,.105,.075,qe);a(A,"wardrobe",0,1.34,.53,{hide:"wardrobe",yaw:$-_})}function h(M,v,_,A=2.6,L=[8816250,1]){let U=o(M,v,A,1.03,_);js(U,A,.28,1),D(U,0,.325,0,A,.29,.94,L,.12),D(U,0,.79,-.355,A,1.04,.36,L,.15).rotation.x=-.14;for(let P of[-1,1])D(U,P*(A*.5-.135),.57,0,.3,.64,1,L,.135),D(U,P*(A-.47)*.246,.53,.113,(A-.49)*.489,.23,.77,L,.085);for(let P=0;P<9;P++)Oe(U,(P-4)*(A-.51)/9,.95,-.158,.02,.02,.02,Fe);D(U,.22*A,.88,-.025,.5,.5,.22,Zs,.1).rotation.set(-.27,0,.32)}function u(M,v,_,A=!0){let L=o(M,v,2.1,.55,_,!1);D(L,0,1.2,-.25,2.1,2.4,.05,Fe);for(let U of[-1,1])D(L,U*1.015,1.2,0,.08,2.4,.55,Ge);for(let U=0;U<6;U++){let P=.1+U*.46;if(D(L,0,P,0,2.08,.054,.54,Ge),U!==5)if(A)for(let V=0;V<16;V++){let F=.063+le()*.052,W=.22+le()*.18,H=-.91+V*.12;le()<.18||(D(L,H,P+.03+W/2,0,F,W,.33,[[10582619,9855067,7570289,5263722][V%4],5]),D(L,H,P+.09,.169,F,.02,.01,qe))}else for(let V of[-.67,.02,.67])le()>.24&&(D(L,V,P+.19,0,.55,.31,.43,[14465930,5]),D(L,V,P+.27,.22,.18,.07,.01,xt))}}function f(M,v,_,A){let L=o(M,v,A,2.55,_);js(L,A,.5,2.5),D(L,0,.48,0,A,.16,2.52,Fe,.045),D(L,0,.686,0,A-.04,.28,2.45,xt,.105),D(L,0,.95,-1.23,A,.97,.12,Ge,.06);for(let U of[-1,1])se(L,U*(A*.5-.05),.78,-1.22,.052,1.55,Fe),Oe(L,U*(A*.5-.05),1.58,-1.22,.08,.08,.08,qe),D(L,U*A*.22,.87,-.84,A*.43,.21,.53,xt,.1).rotation.z=U*.07;D(L,0,.819,.35,A+.03,.17,1.68,[8408395,1],.08),D(L,0,.897,-.39,A,.103,.25,Zs,.05),a(L,"bed",0,.58,1.29,{hide:"bed",yaw:$-_,range:2.9});for(let U of[-1,1])a(L,"bed",U*A*.51,.6,0,{hide:"bed",yaw:U*$/2-_,range:2.5})}function p(M,v,_,A){let L=o(M,v,1.68,.78,_);vr(L,1.68,.78,1.02),D(L,0,.61,0,1.58,.69,.69,Fe);let U=_e(t,M,s*3.6,v);U.rotation.y=_;let P=_e(U);for(let V=0;V<3;V++){let F=V===2?P:L;D(F,0,.4+.23*V,.367,1.49,.213,.07,Ge,.014);for(let W of[-1,1])Oe(F,W*.43,.4+.23*V,.43,.047,.034,.044,qe)}D(P,0,.755,0,1.48,.04,.65,Fe);for(let V of[-1,1])D(P,V*.72,.835,0,.046,.16,.66,Ge);return A==="fuse"&&(se(P,0,.818,.18,.038,.24,vn).rotation.z=$/2),A==="key"&&(At(P,.05,.79,.19,.06,.015,qe).rotation.x=$/2,D(P,-.068,.79,.19,.16,.026,.034,qe)),at(P),a(L,"drawer",0,.86,.46,{item:A,slide:P}),rs(L,-.57,1.066,0,!0),mh(L,.23,1.072,.05,.3),L}function g(){l(-7.3,-.55,1.24,2.3);let M=o(-10.2,-.54,2.62,1.25,$/2);js(M,2.45,.29,1.02),D(M,0,.43,0,2.51,.59,1.13,xt,.24),D(M,0,.729,0,2.24,.037,.91,pe,.018);for(let v of[-1,1])D(M,0,.77,.505*v,2.41,.1,.132,tn,.047),D(M,1.142*v,.77,0,.14,.1,1,tn,.047);xh(M,.76,.76,-.49),M=o(-5.28,-2.36,.62,.94,0),D(M,0,.83,-.31,.59,.56,.27,xt,.06),se(M,0,.238,0,.21,.45,tn,.18),Oe(M,0,.43,.086,.33,.2,.415,xt),Oe(M,0,.58,.1,.232,.053,.29,Ye),At(M,0,.59,.1,.28,.045,tn).rotation.x=$/2,M=o(-7.72,-2.51,1.16,.71),se(M,0,.48,0,.15,.94,tn,.21),Oe(M,0,.93,0,.61,.163,.363,xt),xh(M,0,1.01,-.29),Oe(M,0,1.88,-.31,.54,.68,.046,qe),Oe(M,0,1.88,-.26,.48,.61,.032,Ht)}function x(M,v,_){let A=o(M,v,1.7,.89,0);vr(A,1.7,.89);let L=_e(t,M,.85,v);_h(L,0,.38,0);for(let U of[-1,1])Ce(L,[0,.36,0],[.17*U,0,.14],.019,pe);Ce(L,[0,.36,0],[0,0,-.17],.019,pe),at(L),D(A,0,.887,0,1.1,.066,.58,[2372151,8],.032);for(let U of[-1,1])D(A,.38*U,.874,.29,.113,.096,.033,qe);a(A,_,0,1,.28,{rig:L})}l(0,5.83,3.8,4.7),l(0,-6,3.65,4.2),l(-7.5,5.39,4.88,4.5),h(-10.43,5.48,$/2),h(-8,8.05,$,1.34,Zs),x(-7.83,5.5,"salon");let d=o(-4.65,3.03,1.74,.81);vr(d,1.74,.81,.62),D(d,0,1.18,0,1.35,1.05,.72,Ge,.088),D(d,-.097,1.19,.364,1.03,.82,.16,Ye,.078),D(d,-.097,1.19,.403,.944,.733,.119,Ht,.059);for(let M of[-1,1])se(d,.536,1.2+M*.24,.398,.077,.085,pe).rotation.x=$/2,Ce(d,[0,1.71,0],[M*.49,2.34,0],.011,pe);let m=_e(t,-4.747,1.19,3.558);D(m,0,0,0,.92,.72,.01,[7376017,5,1.45]);for(let M=0;M<16;M++)D(m,0,.04*M-.31,.01,.895,.014,.01,M%3?Ht:vn);i.screen=at(m),m.visible=!1,a(d,"tv",0,1.3,.51),u(-8.15,2.49,0),c(-4.06,7.53,-$/2),g(),u(-10.83,-5,$/2),u(-10.83,-7.41,$/2),d=o(-7.61,-6.8,2.36,1.04),vr(d,2.36,1.04),rs(d,-.9,.85,0,!0),mh(d,.76,.86,.25),D(d,.03,.86,.21,.32,.009,.41,tn).rotation.y=-.09,a(d,"press",0,.93,.22),td(d,0,-1.03,0),n.add(0,-7.61,-7.83,.56,.56,"low"),h(-6,-3.86,$,1.4),l(7.46,5.56,4.54,4.02),d=o(7.84,5.31,2.36,2.6),vr(d,1.46,2.58),gh(d,0,.84,0);for(let M of[-1,1])for(let v of[-1,1])td(d,M*1.04,v*.69,-M*$/2),se(d,.47*M,.854,v*.69,.21,.032,xt,.16,16),se(d,M*.42,.927,v*.41,.05,.154,Ht);x(5.05,3.12,"dining"),fl(o(10.73,5.3,2.94,.76,-$/2,!1),2.94,1.89,.76),d=o(7.51,1.52,1.32,.68,$,!1),D(d,0,1.13,-.32,1.32,2.26,.072,Fe);for(let M of[-1,1])D(d,.634*M,1.13,0,.061,2.26,.68,Ge);for(let M of[.08,.66,1.1,1.63,2.21])D(d,0,M,0,1.32,.064,.68,Ge);for(let M of[-.42,-.19,.34])se(d,M,.835,.03,.067,.31,Ht,.098);mh(d,.21,1.16,.098,.25),D(d,-.24,1.155,.096,.264,.018,.35,xt),gh(d,.117,1.664,0);let S=_e(t,8.13,0,1.16),T=_e(S);D(T,-.631,1.13,0,1.26,2.19,.064,Ge,.022),D(T,-.631,1.13,-.043,1.03,1.91,.039,Fe),D(T,-.631,1.13,-.07,.95,1.83,.019,Ge),se(T,-1.107,1.18,-.116,.022,.253,qe),at(T),a(d,"cabinet",0,1.33,.43,{cupboard:T}),u(10.89,-.75,-$/2,!1),u(6.08,-2.51,0,!1),c(5.66,1.48,$),d=o(8,-8.32,5.75,1.01);for(let M of[-1,0,1]){let v=_e(d,M*1.9);if(fl(v,1.9,.96,1),M!==0){let _=_e(v,0,1.66,-.16);fl(_,1.82,.94,.52)}}D(d,0,.99,0,5.85,.1,1.11,[12303291,5]),D(d,0,1.04,.01,1.47,.05,.71,pe,.025),xh(d,0,1.065,-.39);for(let M of[-1,1])for(let v of[-1,1])At(d,1.85+M*.34,1.059,.24*v,.145,.024,Ye).rotation.x=$/2;d=o(10.54,-4.58,1.24,1.08,-$/2,!1),D(d,0,1.17,0,1.24,2.34,1.03,[13356736,5],.09);for(let M of[.84,1.981])D(d,0,M,.53,1.23,M<1?1.52:.69,.14,xt,.05),se(d,-.48,M,.65,.028,.44,pe);p(7.45,-4.56,0,"fuse"),s=1,l(0,-6,4,3.75),l(0,6,3.9,4),f(-9.45,5.44,$/2,2.44),l(-7.34,5.41,3,4.1),c(-5.46,8.22,$),p(-6.07,2.64,0,"key"),g(),f(-7.86,-7.42,0,1.55),u(-10.78,-5.7,$/2),p(-5.1,-3.67,$),f(6.26,7.37,$,1.42),f(9.32,7.37,$,1.42),c(9.3,2.62,0),u(10.9,.19,-$/2,!1),c(6.2,-2.38,0),h(10.5,-5.31,-$/2),l(7,-6,3,4),u(6.78,-8.5,0),d=p(7.93,-3.68,$),gh(d,.58,1.069,-.08),s=2;for(let M=0;M<4;M++)u(-10.77,-7+M*4,$/2,!1),u(10.82,-7+M*4,-$/2,!1);h(-6,4,0),c(7,-6,$),l(0,-6.2,3.35,3.24),d=o(0,-7.79,2,.81),vr(d,2,.81),D(d,0,1.57,-.19,1.81,1.41,.115,Ge),D(d,0,1.57,-.123,1.63,1.26,.045,Ye),a(d,"plate",0,1.58,0);for(let M of[-1,1])rs(d,.85*M,.853,.25,!0);let y=_e(t,0,8.76,-7.86);for(let[M,v]of[[-1,4],[0,1],[1,7]])for(let _=0;_<v;_++)D(y,.54*M+(_-(v-1)/2)*.052,0,0,.023,.32,.021,vn).rotation.z=-.117;i.marks=at(y);for(let M of[-1,1])for(let v of[-1,1])for(let _=0;_<5;_++){let A=o(M*(4.9+_*.87),v*7,.82,.82);D(A,0,.4,0,.8,.8,.8,[15255961,5]),D(A,0,.41,0,.112,.835,.83,Fe)}s=-1;for(let M of[-6,-2,2,6])u(-10.81,M,$/2,!1);for(let M of[-6,-2,2])u(10.81,M,-$/2,!1);for(let M of[-1,1])for(let v of[-1,1]){d=o(M*6.28,v*3.41,1.66,1.66,0,!1),se(d,0,1.33,0,.78,2.66,pe,.78,16);for(let _ of[.15,1.49,2.56])se(d,0,_,0,.82,.081,Fe,.82,16);At(d,0,1.31,.85,.25,.033,[10173223,8])}d=o(2.5,-8.58,1.7,.51,0,!1),i.switch=_e(t,2.5,-2.36,-8.25),D(i.switch,0,0,.064,.18,.114,.29,Gi),at(i.switch),D(d,0,1.55,0,1.64,1.63,.37,pe),D(d,0,1.55,.19,1.51,1.48,.05,Ye);for(let M=-2;M<=2;M++)se(d,M*.262,1.84,.22,.051,.411,M===0?Gi:xt),D(d,M*.262,1.26,.25,.17,.22,.22,pe);a(d,"breaker",0,1.54,.35),d=o(0,8.3,2.6,.95,$),vr(d,2.6,.95);let E=[5661026,8,0,.4],C=[10190938,8,0,.58];D(d,0,.903,0,1.26,.084,.712,E,.02),D(d,0,1.172,0,1.08,.544,.605,E,.043),D(d,0,1.181,.312,1.014,.482,.022,pe,.019),D(d,.291,1.176,.341,.364,.396,.052,E,.018);for(let M=0;M<8;M++)D(d,.294,1.051+M*.035,.369,.27,.016,.018,Ye,.004);for(let M of[-1,1])for(let v of[-1,1])Oe(d,M*.482,1.18+v*.21,.336,.013,.013,.008,C);for(let M of[-.44,-.346,-.252])se(d,M,1.039,.365,.036,.065,Ye).rotation.x=$/2,D(d,M,1.054,.4,.007,.024,.004,qe);D(d,-.35,1.273,.34,.188,.113,.013,C),D(d,-.35,1.275,.352,.163,.08,.008,xt),Ce(d,[-.35,1.246,.36],[-.316,1.306,.36],.005,Ye);let R=_e(d,-.048,1.214,.356);for(let M=0;M<5;M++)se(R,0,0,M*.037,.158-M*.008,.038,M%2?C:Ye,void 0,24).rotation.x=$/2;At(R,0,0,.181,.113,.009,qe),Oe(R,0,0,.172,.102,.102,.026,[9941432,8,.6,.92],18),Oe(R,.031,.028,.193,.026,.026,.007,vn),i.spools=[];for(let M of[-1,1]){let v=M*.376,_=M===1?1.82:1.75,A=M===1?.325:.267;Ce(d,[.088*M,1.345,.195],[v,_,.195],.042,pe),se(d,v,_,.282,A-.028,.089,Ye,void 0,32).rotation.x=$/2;for(let U=0;U<6;U++)At(d,v,_,.328,A-.035-.022*U,.004,4339500);Ce(d,[v-M*(A-.04),_,.335],[.127*M,1.39,.335],.012,3154720);let L=_e(t,-v,-3.6+_,8.3-.35);L.rotation.y=$,At(L,0,0,0,A,.017,C),At(L,0,0,0,A-.021,.011,pe);for(let U=0;U<6;U++){let P=_e(L);P.rotation.z=$*U/3,D(P,0,.49*A,0,.053,A-.03,.021,C,.01),Oe(P,0,.223*A,.012,.008,.008,.006,Ye)}se(L,0,0,.007,.067,.042,pe,void 0,16).rotation.x=$/2,se(L,0,0,.039,.025,.039,qe).rotation.x=$/2,i.spools.push(at(L));for(let U=0;U<(M===1?2:3);U++)se(d,.91*M,.875+U*.063,-.08,.232,.057,pe,.23,24),se(d,.91*M,.899+U*.063,-.08,.238,.013,C,.238,24)}a(d,"reel",0,1.4,.48)}function rd(i){let e=_e(i),t=new fo,n=[],r=_e(i);function s(u,f,p,g,x={}){let d={id:u,x:f,y:p,z:g,range:2.55,...x};return n.push(d),d}let o={scene:i,geo:e,layout:t,add:s,items:n,lights:r};function a(u,f,p,g,x=0,d="door",m=!1){let S=u*ht,T=!!x,y=d==="gate"?2.84:2.57,E=_e(e,f,S,p);E.rotation.y=x;let C=_e(i,f,S,p);C.rotation.y=x;let R=_e(C,-g/2),M=_e(R,g/2),v=t.add(u,f,p,T?.15:g,T?g:.15),_=s(d,f,S+1.35,p,{leaf:R,block:v,open:m,angle:0,w:g,locked:d==="vault"||d==="attic",a:x,range:2.72});if(v.door=_,t.doors.push(_),_.defaultSign=x?-Math.sign(f):d==="vault"?-1:1,d==="gate"){M.position.x=g*.25,g*=.5;for(let A=0;A<=16;A++){let L=(A/16-.5)*g,U=2.3+Math.sin(A/16*$)*.61;se(M,L,U/2,0,.022,U,pe),se(M,L,U+.083,0,.001,.21,pe,.062)}for(let A of[.26,.63,2.1])D(M,0,A,0,g,.063,.071,pe);At(M,0,1.39,.06,.52,.034,pe);for(let A of[-1,1])At(M,A*.43,1.87,.01,.179,.019,pe),At(M,A*.43,1.02,.01,.179,.019,pe),Ce(M,[A*.97,.32,0],[A*.97,2.38,0],.05,pe),Ce(M,[A*.83,1.11,.095],[A*.83,1.48,.095],.035,qe);for(let A=0;A<7;A++)Ce(M,[0,1.39,0],[.5*Math.sin(A*.897),1.39+.5*Math.cos(A*.897),0],.016,pe)}else{for(let A of[-1,1])D(E,A*(g/2+.065),y/2,0,.16,y,.34,Fe),D(E,A*(g/2+.063),y/2,0,.062,y,.38,Ge);D(E,0,y+.075,0,g+.44,.18,.39,Ge),D(E,0,y+.19,0,g+.54,.077,.45,Fe),D(M,0,y/2,0,g,y,.103,d==="vault"?pe:Ge),d!=="vault"&&D(M,0,y/2,0,g-.048,y-.035,.129,[15651770,16]);for(let A of[.26,1.3,2.32])se(M,-g/2,A,0,.036,.235,pe),se(M,-g/2,A+.119,0,.042,.035,qe);if(d==="vault")for(let A of[.625,1.89])for(let L of[-1,1])D(M,L*g*.228,A,0,g*.392,1.06,.124,Fe),D(M,L*g*.228,A,0,g*.339,.972,.139,Ge);for(let A of[-1,1]){let L=g/2-.157,U=d==="entry"&&A===-1?_e(M):M;D(U,L,1.14,A*.082,.116,.34,.029,qe,.013),Oe(U,L,1.19,A*.138,.065,.065,.063,qe),Oe(U,L,1.041,A*.108,.015,.029,.012,Ye),U!==M&&(o.handle=at(U))}if(_.locked){let A=d==="vault"?-.11:.11;D(M,0,1.4,A,.3,.39,.095,pe,.019);for(let L of[-1,0,1])se(M,L*.084,1.4,A*1.52,.038,.058,qe).rotation.x=$/2}}return at(R),d==="gate"&&(_.twin=R.clone(),_.twin.scale.x=-1,_.twin.position.x=g,C.add(_.twin)),Tr(_,m),_}function l(u,f,p,g,x,d,m=!0,S=0,T=ht){let y=u*ht+S;if(D(e,f,y+T/2,p,g,T,x,d,0,3.55),S===0&&t.add(u,f,p,g,x),m)for(let[E,C]of[[.135,.24],[1.04,.057],[3.43,.16],[3.54,.085]])D(e,f,u*ht+E,p,g+.077,C,x+.073,E===3.43?Ge:Fe,0,2.44);m&&D(e,f,u*ht+.596,p,g+.035,.813,x+.036,Ge,0,1.4)}function c(u,f,p,g,x,d){D(e,(f+p)/2,u*ht-.089,(g+x)/2,p-f,.178,x-g,d,0,3.7)}for(let u=-1;u<=2;u++){let f=u===-1?[14540255,5]:u===2?Ge:[12826018,u===0?1:0],p=u===-1?[11184810,5]:[12891295,3],g=Er.find(x=>x.l===u-1);if(!g)c(u,-11.4,11.4,-9,9,p);else{let x=g.x;c(u,-11.4,x-.96,-9,9,p),c(u,x+.96,11.4,-9,9,p),c(u,x-.96,x+.96,-9,-2.8,p),c(u,x-.96,x+.96,2.8,9,p)}for(let x of[-1,1])l(u,x*11.4,0,.25,18.3,f,u===0||u===1);if(l(u,0,-9,22.8,.22,f,u>=0&&u<2),u===0){for(let x of[-1,1])l(u,x*6.2,9,10.4,.28,[12305862,0]);l(u,0,9,2,.28,xt,!1,2.57,1.03),a(u,0,9,2,0,"entry")}else l(u,0,9,22.8,.25,f,!1);if(u===0||u===1)for(let x of[-1,1]){let d=-9;for(let m of[-6,-.5,5.5]){let S=m-.81;l(u,x*3.4,(d+S)/2,.19,S-d,f),l(u,x*3.4,m,.19,1.62,f,!1,2.57,1.03),a(u,x*3.4,m,1.62,$/2,"door",m===5.5&&u===0),d=m+.81}l(u,x*3.4,(d+9)/2,.19,9-d,f);for(let m of[-3,2])x===1&&u===0?(l(u,5.92,m,5.04,.19,f),l(u,10.75,m,1.3,.19,f),l(u,9.27,m,1.66,.19,f,!1,2.57,1.03),a(u,9.27,m,1.66,0,"door",!0)):l(u,7.4*x,m,8,.19,f);D(e,x*7.42,u*ht+.012,-.5,7.73,.02,4.76,[14404281,4],0,3.2)}for(let x of u===-1?[0]:[-7.4,0,7.4])for(let d of[-6,-.5,5.5])u===-1&&d>0||(u===0||u===1)&&x===0&&d===5.5||(rs(e,x,u*ht+2.61,d),Oe(r,x,u*ht+2.52,d,.115,.141,.115,vn))}c(3,-11.65,11.65,-9.25,9.25,Fe);for(let{l:u,x:f}of Er){for(let p=0;p<18;p++)D(e,f,u*ht+p*.2+.091,2.8-(p+.5)*5.6/18,1.91,.222,.33,u===-1?[11775655,5]:Ge);for(let p of[-1,1]){let g=f+.956*p;for(let x of[u,u+1])t.add(x,g,0,.102,5.74);Ce(e,[g,u*ht+1,2.87],[g,(u+1)*ht+1,-2.8],.066,Fe);for(let x=0;x<=14;x++){let d=u*ht+x*ht/14,m=2.8-x*.4;se(e,g,d+.51,m,.032,1,Ge),se(e,g,d+.57,m,.057,.27,qe)}D(e,g,(u+1)*ht+1,0,.092,.104,5.6,Ge);for(let x=-7;x<=7;x++)se(e,g,(u+1)*ht+.5,x*.4,.031,1,pe)}if(t.add(u,f,-2.85,1.89,.1),t.add(u+1,f,2.85,1.89,.1),D(e,f,u*ht+1.72,-2.814,1.84,3.42,.09,u===-1?pe:Fe),D(e,f,(u+1)*ht+.56,2.814,1.86,1.12,.09,Fe),u===0&&(D(e,f,1.73,-2.889,1.69,1.88,.124,qe),D(e,f,1.73,-2.96,1.52,1.72,.04,[15851475,9]),s("portrait",f,1.71,-3.02)),u===1){a(1,f,3.02,1.79,0,"attic");for(let p of[-1,1])D(e,f+p*.9,5.25,.04,.055,3.32,5.48,Fe,0,2)}}for(let u of[-1,1])l(-1,u*6.22,5.18,10.36,.3,[11184810,5],!1);a(-1,0,5.18,2.08,0,"vault");for(let u=-1;u<=1;u++)Ce(e,[-10+u*.4,-.54,-8.84],[-10+u*.4,-.54,8.85],.13,pe);for(let u=-4;u<=4;u++){D(e,0,10.39,2*u,22.68,.37,.31,Fe,0,2);for(let f of[-1,1])Ce(e,[f*11,8.02,u*2],[f*8.46,10.36,u*2],.131,Fe)}function h(u,f,p,g,x,d){let m=_e(e,u,f,p);if(m.rotation.y=g,D(m,0,0,0,1.63,2.03,.095,Fe),D(m,0,0,.053,1.48,1.88,.041,x?[8756140,17,.14]:[10272218,17,.75]),d){let S=_e(i,u,f,p+.08);D(S,0,0,0,1.46,1.85,.008,[16758901,17,2.4]),o.litWindow=at(S)}for(let S of[-.71,0,.71])D(m,S,0,.1,.047,1.95,.072,Ge);for(let S of[-.87,-.25,.43,.92])D(m,0,S,.1,1.54,.045,.07,Ge);if(D(m,0,-1.035,.13,1.92,.1,.31,xt),x)for(let S of[-1,1]){let T=_e(m,S*1.14,0,.059);T.rotation.z=(le()-.5)*.18,D(T,0,0,0,.61,2,.064,Fe);for(let y=-5;y<=5;y++)le()>.15&&(D(T,0,y*.157,.064,.56,.11,.053,Ge).rotation.x=.29)}else{D(m,0,1.27,.14,2.81,.036,.055,qe);for(let S of[-1,1])for(let T=0;T<5;T++)se(m,S*(.73+T*.115),-.15,.201+T%2*.063,.093,2.77,[12883584,14],.137,6)}}for(let u of[-1,1])for(let f=0;f<=1;f++){let p=f*ht+1.86;for(let g of[5.4,9.34])h(g*u,p,9.21,0,!0,f&&u===1&&g<7),h(g*u,p,8.78,$,!1);h(u*7.3,p,-8.78,0,!1),h(u*11.17,p,-.55,-u*$/2,!1)}h(0,5.38,9.21,0,!0),h(0,5.38,8.78,$,!1);for(let u of[-1,1]){for(let f of[3.58,7.18,10.69])D(e,0,f,9.128,23.33,.18,.57,[12237490,5],0,2);for(let f of[2.78,11.29])se(e,u*f,3.6,9.25,.189,7.2,xt,.273),se(e,u*f,7.1,9.25,.419,.23,xt);D(e,u*6.12,12.19,0,13.43,.37,19.5,pe,0,3.3).rotation.z=-u*.261;for(let f=0;f<2;f++){let p=u*(2.5+f*.47);se(e,p,1.78,11.31,.153,3.56,[10593188,0],.219),t.add(0,p,11.31,.41,.41);for(let g of[.24,3.43])se(e,p,g,11.31,.269,.35,xt)}D(e,u*1.55,4.31,10.42,3.87,.18,3.49,pe).rotation.z=-u*.396,rs(e,u*1.59,2.71,9.55)}D(e,0,3.64,10.54,6.65,.24,3.12,xt);for(let u=0;u<29;u++)D(e,0,10.86+u*.114,9,23.78-u*.802,.121,.46,Fe,0,2);for(let u of[-7,6,0]){let f=_e(e,u,0,9.77),p=u?7.19:3.71;for(let g=0;g<19;g++)D(f,0,p+g*.168,0,6.58-g*.34,.17,1.38,[11187388,0],0,2);for(let g of[-1,1])D(f,g*1.72,p+1.68,0,5.12,.23,2.02,pe).rotation.z=-g*.786;At(f,0,p+1.3,.73,.604,.095,Ge),se(f,0,p+1.3,.715,.56,.08,Ht,.56,22).rotation.x=$/2}for(let u of[-1,1]){D(e,u*9,-.08,14,15,.14,20,[4805690,7],0,2),l(0,u*14,15,.51,12,[9213068,5],!1,0,2.8),l(0,u*8,21,12,.54,[9868426,5],!1,0,2.33),D(e,u*2.35,1.69,21,.78,3.38,.86,[12961207,5],0,2),D(e,u*2.35,3.45,21,1,.19,1,xt),Oe(e,u*2.35,3.73,21,.231,.269,.23,pe);for(let f=0;f<10;f++){let p=u*(4+le()*9),g=10+le()*10;id(e,p,g,1+le()*.45),t.add(0,p,g,.59,.59);for(let x=0;x<8;x++){let d=p+le()*2-1,m=g+le()*2-1;Ce(e,[d,0,m],[d+le()-.5,.3+le()*.65,m+le()-.5],.097,[5464382,5],0,4)}}}D(e,0,-.071,15.77,4.27,.14,13.67,[11646388,7],0,2.5),a(0,0,21,4,0,"gate"),D(e,0,-.08,76,45,.13,109,[5856351,5],0,3.1);for(let u=0;u<21;u++)D(e,0,.001,31+u*4,.09,.014,2.1,xt);for(let u of[-4,4])D(e,u,0,79,.14,.012,97,tn);for(let u of[-1,1])for(let f=0;f<12;f++){let p=28+f*8.5;if(f===4||f===8){D(e,u*15,-.019,p,22,.03,7,[6908259,5]);continue}let g=u*(10+le()*2),x=5+le()*6;D(e,g,x*.5,p,7,x,8,[10130830,0],0,4),D(e,g,x,p,7.5,.27,8.35,pe);for(let d=1.6;d<x-1;d+=2.9)for(let m of[-2,1.8])D(e,g-u*3.51,d,p+m,.076,1.37,1.63,le()>.69?vn:Ht);f%2?(se(e,4.9*u,2.7,p,.067,5.4,pe),Ce(e,[4.9*u,5.36,p],[u*3.65,5.6,p],.05,pe),D(e,u*3.64,5.57,p,.65,.103,.38,vn)):id(e,u*5.2,p,.86)}return nd(o),ed(o),Qf(o),at(e,6),at(r),o}function id(i,e,t,n){let r=_e(i,e,0,t),s=[5587777,2];Ce(r,[0,0,0],[.17,4*n,0],.32*n,s,.114);for(let o=0;o<6;o++){let a=Math.sin(o*2.4)*n,l=Math.cos(o*2.4)*n,c=n*(2+le()*2);Ce(r,[.1,c,0],[a,c+1,l],.091,s,.063,5);for(let h of[-1,1])Ce(r,[a,c+1,l],[a*1.85+h*.53,c+1.43+le()*1.6,l*1.9],.056,s,.007,4)}}var vh=11828314,dl=2169883,Qs=[16773335,12],pl=[15722980,13],eo=[16774890,14],ml=[15260612,15],gl=[15261391,0],yh=[5721928,5],to=2*$;function Mi(i,e,t,n=0,r=16){return Hn(i,e,r,t.length-1,(s,o,a,l)=>{let[c,h,u,f=0,p=0]=t[l],g=to*(s-.5),x=1+n*(Math.sin(g*5+o*1.7)+.46*Math.cos(g*3-o*6));return[p+h*Math.sin(g)*x,c,f+u*Math.cos(g)*x]})}function Wx(i,e){let t=[[0,.025,.096,.014],[.044,.05,.058,.056],[.12,.071,.04,.074],[.23,.081,.017,.101],[.31,.087,.009,.106],[.39,.092,.002,.111],[.49,.098,0,.115],[.55,.098,0,.11],[.61,.098,0,.112],[.677,.099,0,.12],[.78,.099,0,.118],[.89,.093,0,.111],[1,.082,0,.092]],n=(s,o)=>Math.exp(-s*s-o*o);Hn(i,[16775669,e?11:10],44,36,(s,o)=>{let a=0;for(;t[a+1][0]<o;)a++;let l=(o-t[a][0])/(t[a+1][0]-t[a][0]),[,c,h,u]=t[a].map((T,y)=>T+(t[a+1][y]-T)*l),f=(s-.5)*$,p=Math.sin(f),g=Math.abs(p),x=e?.25:.263,d=(e?.022:.025)*n(p*7.7,(o-.397)*7.5)+.011*n(p*13,(o-.55)*5),m=.012*n((g-.55)*4,(o-.48)*6),S=.009*n((g-.434)*6,(o-(e?.7:.605))*16);return[c*p,o*x-.084,h+u*Math.cos(f)+d+m-S+(e?.002:.005)*n(p*4,(o-.245)*21),.5+c*p*(e?4.92:4.03),o]});for(let s of[0,1])Hn(i,e||s?dl:9198662,22,s?t.length-6:5,(o,a,l,c)=>{s&&(c+=5);let[h,u,f,p]=t[c],g=(o+.5)*$;return[Math.sin(g)*u,h*(e?.25:.263)-.084,f+Math.cos(g)*p]});for(let s of[-1,1]){let o=_e(i,s*.096,.034,-.003);Oe(o,0,0,0,.016,.034,.023,e?gl:vh),Oe(o,s*.01,.002,0,.007,.022,.013,e?dl:8409665)}let r=_e(i);Oe(r,0,.123,-.004,.103,.096,.117,dl,18),e&&Oe(r,0,.135,.002,.107,.079,.119,1643796,19),Hn(r,dl,32,12,(s,o)=>{let a=to*s,l=Math.cos(a),c=1.95-l*.81,h=o*c;return[.106*Math.sin(h)*Math.sin(a),.068+.151*Math.cos(h),-.011+.131*Math.sin(h)*Math.cos(a)]});for(let s=0;s<(e?121:144);s++){let o=s*2.399963,a=Math.cos(o),l=Math.sin(o),c=Math.sign(l),h=e?.34+le()*.41:.11+le()*.076,u=e?.12+le()*.08:.115,f=le()*.03,p=[1643797,2169883,3221797,1512469][s%4],g=e?.0018+le()*.009:.005+le()*.012;Hn(r,p,3,e?11:6,(x,d)=>{let m=(x-.5)*g*(1-d*.85),S=d*(e?1.52:1.58-a*.55),T=.006*Math.cos(17*d+o);if(e){let E=Math.sin(Math.min(1,d*3)*1.57),C=a>.42;return[l*(.092+d*.031)*E+c*(C?.062:.012)*E+T+m,.216-f-d*h,.124*a*E-.025+d*(C?.14:-.079)+m*.62+.013*Math.sin(d*17-o)]}let y=.069+(.155+f*.44)*Math.cos(S);return[(u+T)*Math.sin(S)*l+.028*(1-d)+m,y-.014*d+T,.132*Math.sin(S)*a+.037*(1-d)+m*.5]})}if(e)for(let s=0;s<4;s++)Hn(i,ml,24,2,(o,a)=>{let l=(o-.5)*to,c=1-.075*s;return[.109*Math.sin(l)*c,.122+.014*s+.027*a+.011*Math.sin(l+s*.73),.135*Math.cos(l)*(1-.03*s)-.003]});return at(r)}function Xx(i,e,t,n){let r=t?gl:vh,s=_e(i,0,-n,0);Mi(s,r,[[-.093,.017,.037,.006],[-.074,.023,.048],[-.034,.024,.044],[.015,.026,.032]]);for(let o=0;o<4;o++){let a=(1.5-o)*.021,l=(t?1.93:1)*[.075,.088,.08,.063][o],c=[0,-.077,a],h=[-e*.009,-.077-l*.53,a*1.17],u=[-e*.028,-.076-l*.93,a*1.25];Ce(s,c,h,.011,r,.009),Oe(s,...h,.0097,.011,.01,r,6),Ce(s,h,u,.009,r,.006),t&&Ce(s,u,[-e*.052,-.083-l,a],.007,2957851,.001)}return Ce(s,[0,-.018,.031],[-e*.018,-.054,.064],.015,r,.012),Ce(s,[-e*.018,-.054,.064],[-e*.035,-.086,.059],.012,r,.008),at(s)}function xl(i,e=!1){let t=_e(i),n=_e(t,0,.91),r=_e(n,0,.685,.018),s=e?eo:Qs,o=[],a=[];Mi(n,s,e?[[0,.145,.116],[.09,.139,.101],[.21,.112,.086],[.34,.147,.108],[.42,.161,.118],[.493,.19,.087],[.534,.134,.078],[.553,.069,.061]]:[[-.028,.185,.126],[.013,.191,.14],[.06,.185,.131],[.116,.177,.132],[.204,.17,.117],[.31,.19,.138],[.403,.213,.141],[.467,.218,.125],[.493,.195,.112],[.538,.112,.085],[.55,.07,.07]],.034,26),Mi(n,e?gl:vh,[[.491,.081,.076],[.562,.063,.065],[.647,.06,.062,.015],[.68,.071,.065,.016]]);let c=Wx(r,e),h;if(e){h=_e(n),Hn(h,eo,72,15,(y,E,C)=>{let R=to*y,M=1+.088*Math.sin(R*13+2*E)+.06*Math.sin(7*R-3*E),v=.122-(1.024-.097*Math.sin(R*8)-.066*Math.cos(R*17))*E;return[Math.sin(R)*(.137+.172*E)*M,v,Math.cos(R)*(.102+.194*E)*M-.095*E*E]});for(let y=0;y<19;y++){let E=to*y/19;Hn(h,y%5?eo:ml,2,7,(C,R)=>{let M=E+.16*(C-.5)*(1-R*.77),v=.22+.144*R+.033*Math.sin(E+R*6);return[Math.sin(M)*v,-.258-R*(.522+.16*Math.cos(E*7)),Math.cos(M)*v-.107*R]})}at(h);for(let y=0;y<5;y++)se(n,0,.532+y*.015,0,.069,.023,ml,.085,18);for(let y of[-1,1])Ce(n,[0,.396,.124],[y*.076,.54,.04],.007,qe);Oe(n,0,.392,.126,.024,.038,.009,qe),Oe(n,0,.392,.137,.018,.028,.007,2233112)}else{Mi(n,pl,[[.492,.133,.095],[.522,.116,.111],[.567,.104,.091],[.591,.092,.081]]);for(let y of[-1,1]){let E=_e(n,.079*y,.422,.126);E.rotation.z=-y*.414,D(E,0,0,0,.059,.236,.023,Qs,.009),D(n,y*.106,.322,.127,.133,.101,.027,Qs,.013),D(n,y*.106,.366,.15,.138,.049,.015,Qs,.006),Oe(n,y*.106,.359,.161,.007,.007,.003,qe),Ce(n,[y*.094,.551,.042],[y*.103,.225,.204],.009,Ye),Ce(n,[y*.151,.144,.085],[y*.076,.071,.139],.009,yh)}for(let y=0;y<6;y++)Oe(n,.003,.075+y*.059,.137,.009,.009,.006,pe);D(n,0,.21,.128,.018,.41,.018,yh)}let u=e?null:_h(n,0,.211,.187);u&&at(u);for(let y of[-1,1]){let E=_e(n,y*(e?.172:.202),.465,0),C=e?.386:.305,R=_e(E,0,-C,0);Mi(E,s,[[-C-.03,.041,.045],[-C,.065,.071],[-C+.048,.057,.061],[-C*.6,.066,.072],[-.05,.081,.086],[.002,.073,.079],[.044,.053,.061],[.055,.019,.027]],.04);let M=Xx(R,y,e,C);Mi(R,e?ml:Qs,[[-C,.034,.039],[-C+.022,.045,.045],[-C+.078,.049,.057],[-C*.49,.062,.065],[-.04,.063,.069],[.018,.059,.06],[.044,.034,.037]],.043),se(R,0,-C+.025,0,.048,.045,e?eo:pl,.042),a.push([E,R,M,y]);let v=_e(t,y*.093,.925,0),_=_e(v,0,-.432,0);Mi(v,e?eo:pl,[[-.477,.051,.056],[-.423,.066,.078],[-.36,.063,.07],[-.18,.084,.093],[-.044,.098,.119],[.049,.083,.101]],.028),Mi(_,e?gl:pl,[[-.425,.045,.046],[-.381,.057,.058],[-.343,.05,.052],[-.24,.058,.061,-.012],[-.116,.068,.071,-.014],[.023,.061,.071]],.033);let A=_e(_,0,-.408,.015);Mi(A,Ye,[[-.065,.063,.142,.037],[-.036,.068,.139,.04],[.003,.061,.11,.027],[.045,.055,.067],[.083,.062,.061]]),D(A,0,-.069,.043,.125,.032,.277,yh,.014);for(let L=0;L<3;L++)D(A,0,.018+L*.014,.1-L*.015,.081,.007,.009,pe);o.push([v,_,A,y])}for(let[y,E,C]of[...a,...o])at(C),at(E),at(y);at(r),at(n),e&&t.scale.set(1.02,1.215,1.04);let f=0,p=0,g=0,x=0,d=0,m=0,S={root:t,head:r,animate:T,phase:0,behavior:"idle",speaking:!1};function T(y,E,C,R=!1,M=0,v=S.behavior){let _=1-Math.exp(-E*9),A=v==="panic",L=v==="attacking",U=C>3||A;f+=(Math.min(1,C*.62)-f)*_,p+=((A?1:M)-p)*_,g+=((L?1:v==="chasing"?.74:v==="stalking"?.41:0)-g)*_,y>d&&(x=(le()-.5)*(e?.73:.45+p*.75),d=y+.44+le()*2.13),m=S.phase*$;let P=Math.sin(m)*f,V=Math.sin(y*(e?1.7:2.28)+p*Math.sin(6*y)),F=e?Math.pow(Math.max(0,Math.sin(y*2.53)),22):0;n.position.y=.91+V*(.005+p*.004)-.015*f*Math.abs(Math.sin(m)),n.rotation.y=P*.119+x*.15+(R?Math.sin(y*.917)*.016:0),n.rotation.x=R?-.036:.08*f+p*.103+(e?.157+.182*g:0),r.rotation.y+=((R?-.76*Math.max(0,Math.sin((y-2)*.572)):x+.092*Math.cos(y*1.28))-r.rotation.y)*_,r.rotation.z=e?.264*Math.sin(y*.795)+.31*F:.033*V+p*.044*Math.sin(y*5),r.rotation.x=(e?-.095-.18*g+.24*F:.044+.08*p)+.034*Math.sin(y*2.7),c.rotation.z=e?-.056*P-.025*V:-.012*P,h&&(h.rotation.x=-n.rotation.x+.092*f,h.rotation.y=-n.rotation.y*.87,h.rotation.z=P*.074),e?It.alarm.value=L?Math.min(1,g*1.87):g*.5+F*.28:(It.nerve.value=p,It.jaw.value=S.speaking?.52+.43*Math.sin(y*18):p*.44,It.blink.value=Math.pow(Math.max(0,Math.cos(1.79*y+.34*Math.cos(2.4*y))),200));for(let[W,H,te,ae]of a){let ye=p*(ae===1?.71:.37);W.rotation.z=ae*(R?.044:.137+.026*V+.078*p+g*.106),W.rotation.x=R?-.98+.048*ae*Math.sin(y*.917):P*ae*(U?.75:.51)-(e?.14+g*(1.09+ae*.28):.094+ye*.51),H.rotation.x=R?-.97-.023*ae*Math.sin(y*.917):e?-.22-.21*Math.sin(y*2+ae)-g*.39:-.31-(U?.82:.13)*f-ye,te.rotation.x=R?-.58:e?.21+.264*Math.sin(y*3+ae):-.12-.13*p}for(let[W,H,te,ae]of o){let ye=Math.max(0,ae*Math.cos(m))*f;W.rotation.x=R?-1.36:-P*ae*(U?.78:.54)-ye*.33,H.rotation.x=R?1.44:.057+ye*(U?1.36:.81),te.rotation.x=R?0:-(W.rotation.x+H.rotation.x)*(.96-.45*ye)}u&&(u.visible=!R,u.rotation.z=.093*P,u.position.y=.211+.013*f*Math.sin(m*2))}return S}function sd(i){let e=_e(i),t=_e(e),n=_e(e),r=[4212048,8],s=[4079942,5],o=[5399404,8,0,.8];D(t,0,.38,0,2.14,.18,4.31,r,.077),D(t,0,1.88,.18,2.128,.121,2.81,r,.056),D(t,0,.828,-1.053,2.089,.593,.57,r,.102),D(t,0,1.129,-1.061,2.072,.083,.54,Ye,.039),D(t,0,.682,0,.351,.433,1.83,r,.064),se(t,0,.998,-.429,.019,.29,pe),Oe(t,0,1.141,-.429,.047,.066,.056,Ye);for(let l of[-1,1]){let c=l*.519;D(t,c,.698,.224,.71,.24,.87,s,.11),D(t,c,1.112,.551,.72,.932,.193,s,.083).rotation.x=.132,D(t,c,1.589,.617,.459,.299,.174,r,.068),D(t,l*1.033,.789,.032,.126,.673,2.99,r,.051),D(t,l*.95,.909,.063,.151,.093,.88,Ye,.041),D(t,l*1.012,1.433,.67,.092,.848,.163,Ye),Ce(t,[l*1.01,1.109,-1.344],[l*.962,1.86,-.946],.064,r),Ce(t,[l*1.01,1.109,1.57],[l*.96,1.86,1.388],.087,r),D(t,l*1.148,1.165,-.77,.25,.135,.11,Ht,.042),D(n,l*1.064,.854,-.15,.019,.046,.26,pe);for(let h of[-1,1]){let u=se(n,l*.947,.44,h*1.421,.441,.272,Ye,.441,20);u.rotation.z=$/2,se(n,l*1.095,.44,h*1.421,.272,.044,pe,.272,16).rotation.z=$/2}D(n,l*.723,.824,-2.262,.505,.188,.052,vn,.025),D(n,l*.723,.814,2.201,.51,.187,.041,Gi)}D(n,0,.711,-1.804,2.12,.642,.94,o,.134),D(n,0,.71,1.803,2.12,.642,.834,o,.134),D(n,0,.91,1.375,2.02,.315,.38,s,.057),D(t,0,1.674,-.895,.424,.158,.046,Ye,.022),D(t,0,1.673,-.868,.396,.127,.019,Ht,.009),se(t,0,1.805,-.91,.013,.129,pe);for(let l of[-1,1]){let c=-.521+.13*l;se(t,c,1.076,-.734,.119,.052,Ye,.119,20).rotation.x=$/2,At(t,c,1.076,-.699,.101,.005,[10016998,-1,.87]),Ce(t,[c,1.076,-.688],[c+.053,1.144,-.687],.005,Gi);for(let h=0;h<12;h++)D(t,c+.084*Math.sin(h*$/6),1.076+.084*Math.cos(h*$/6),-.692,.006,.012,.007,vn)}D(t,0,.925,-.733,.348,.331,.089,Ye,.014),D(t,0,.969,-.68,.301,.157,.021,[4416624,8,.95]);for(let l=-3;l<=3;l++)se(t,l*.044,.841,-.668,.017,.041,l===0?Gi:pe).rotation.x=$/2;for(let l=0;l<5;l++)D(t,.555,1.039+l*.019,-.739,.614,.012,.115,Ye);let a=_e(e,-.515,1.133,-.473);a.rotation.x=-.37,At(a,0,0,0,.269,.029,Ye),Oe(a,0,0,0,.103,.071,.061,r);for(let l=0;l<3;l++)Ce(a,[0,0,0],[.263*Math.sin(l*2.094),-.263*Math.cos(l*2.094),0],.024,pe);return at(t),at(n),at(a),{root:e,wheel:a}}async function od(i){let e=new nl({canvas:he("view"),antialias:!1,powerPreference:"high-performance",alpha:!1}),t=new As,n=new zt(67,1,.04,92);t.background=new je(2373957);let r=new zt(66,1,.13,16),s=new Xr({side:un}),o=new cn(512,512,{depthTexture:new ar(512,512,ki)});It.shadow.value=o.depthTexture,await Ff(_=>i(.1+_*.34));let a=()=>new Promise(requestAnimationFrame);await a();let l=rd(t);i(.63),await a();let c=sd(t),h=xl(t,!0),u=xl(t),f=xl(t,!0);f.root.visible=!1,Object.assign(l,{scene:t,camera:n,vehicle:c,foe:h,friend:u,echo:f});let p=new qt(new lr(76,38,19),new Zt({uniforms:{cloud:It.sky,lightning:It.lightning},side:Jt,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D cloud; uniform float lightning; varying vec2 v;void main(){gl_FragColor=vec4(texture2D(cloud,v).rgb*(.84+lightning),1.);}"}));p.rotation.y=Math.PI/2+.52,p.renderOrder=-2,t.add(p);let g=new Ft,x=[];for(let _=0;_<1150;_++){let A=le()*32-16,L=le()*13,U=le()*17+9.4;x.push(A,L,U,A+.04,L-.3,U+.012)}g.setAttribute("position",new gt(x,3));let d=new Cs(g,new Gr({transparent:!0,opacity:.175,color:11193583,depthWrite:!1}));t.add(d),Of();let m=l.geo.children.filter(_=>_.isMesh);for(let _ of m)_.geometry.computeBoundingBox();let S=new Ft,T=new Float32Array(1260);for(let _=0;_<T.length;_++)T[_]=le()*12-6;S.setAttribute("position",new Nt(T,3));let y=new Rs(S,new Wr({size:.019,color:14669252,opacity:.39,transparent:!0,depthWrite:!1}));t.add(y);let E=0,C=0,R=1,M=0,v=0;return l.draw=(_,A,L,U,P,V)=>{if(A>0&&++M>45&&(v>1.92?R=Math.max(.65,R-.08):v<1.17&&(R=Math.min(1,R+.04)),M=0,v=0),v+=Math.min(.1,A),!innerWidth||!innerHeight)return;let F=innerWidth/innerHeight,W=n.position;et.gentle&&(It.lightning.value=0);let H=W.z>8.3;p.position.copy(W),p.visible=H||W.z>2&&Math.abs(W.x)<3.47,d.visible=H&&!V&&et.quality>0,d.position.y=-(_*8%5);let te=W.z>22,ae=W.z<8.5&&Math.abs(W.x)<11.35;for(let Y of m){let ne=Y.geometry.boundingBox,ve=ae&&ne.min.y>W.y+5.25,ce=ne.max.y<(ae?W.y-5.3:Math.min(-.2,W.y-5.3)),ie=ae&&ne.min.z>11.94&&Math.abs(W.x)>3.4,Se=H&&ne.max.y<-.23,ke=ne.min.z>28&&(!te||ne.min.z>W.z+63),vt=W.z>41&&ne.max.z<8.5;Y.visible=!(ve||ce||ke||vt||Se||ie)}for(let Y of[u.root,h.root,f.root]){if(!Y.visible&&Y!==f.root)continue;let ne=Y.position;for(let ve of Y.children)ve.visible=V||Math.abs(ne.y+1.5-W.y)<4.5}for(let[Y,ne]of[[u,It.contactA],[h,It.contactB]])Y.root.visible?ne.value.copy(Y.root.position):ne.value.y=-50;let ye=Math.min(devicePixelRatio,[768,1152,1584][et.quality]/Math.max(innerWidth,innerHeight))*R,Be=Math.max(1,Math.floor(innerWidth*ye)),it=Math.max(1,Math.floor(innerHeight*ye));(E!==Be||C!==it)&&(E=Be,C=it,e.setSize(E,C,!1)),n.aspect=F,n.fov=V?72:U?54:69,n.updateProjectionMatrix(),y.visible=!V,y.position.copy(n.position),y.rotation.y=_*.032,y.position.y+=Math.sin(_*.51)*.37,It.drive.value=V?1:0,It.time.value=_,It.power.value=P,It.beam.value=L,l.lights.visible=P>.4,r.position.copy(n.position),r.quaternion.copy(n.quaternion),r.updateMatrixWorld(),It.lightMatrix.value.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),It.shade.value=L>.12&&et.quality>0?1:0;for(let Y of l.mirrors)Y.visible=Y.position.distanceTo(W)<5.4&&Math.abs(Y.position.y-W.y)<2.06;if(It.shade.value){p.visible=d.visible=!1;for(let Y of l.mirrors)Y.visible=!1;y.visible=!1,t.overrideMaterial=s,e.setRenderTarget(o),e.render(t,r),e.setRenderTarget(null),t.overrideMaterial=null,p.visible=H||W.z>2&&Math.abs(W.x)<3.47,d.visible=H&&!V&&et.quality>0;for(let Y of l.mirrors)Y.visible=Y.position.distanceTo(W)<5.4&&Math.abs(Y.position.y-W.y)<2.06;y.visible=!V}e.render(t,n)},i(.93),await a(),l}function ad(i,e,t){let n={},r=[0,0],s=null,o=null,a={KeyE:"use",KeyR:"record",KeyF:"lamp",KeyC:"crouch",KeyI:"bag",Escape:"pause",Space:"use"};for(let f of Object.keys(i))he(f).onclick=()=>i[f]();he("prompt").onclick=i.use,window.onkeydown=f=>{!e()||f.repeat||f.altKey||f.ctrlKey||f.metaKey||(n[f.code]=1,a[f.code]&&(f.preventDefault(),i[a[f.code]]()))},window.onkeyup=f=>delete n[f.code];let l=he("view"),c=he("joystick");l.onpointerdown=f=>{!e()||s||f.button>0||(s=[f.pointerId,f.clientX,f.clientY],l.setPointerCapture(f.pointerId))},l.onpointermove=f=>{if(!e()||s?.[0]!==f.pointerId)return;let p=(.65+et.sensitivity*.029)/Math.max(300,innerHeight);t((f.clientX-s[1])*p,(s[2]-f.clientY)*p),s[1]=f.clientX,s[2]=f.clientY},l.onlostpointercapture=l.onpointerup=l.onpointercancel=f=>{f.pointerId===s?.[0]&&(s=null)};function h(f){if(!e()||f.pointerId!==o)return;let p=c.getBoundingClientRect();if(!p.width)return u();let g=p.width/2,x=f.clientX-p.x-g,d=f.clientY-p.y-g,m=Math.hypot(x,d),T=Math.min(1,Math.max(0,(m/g-.13)/.55))/(m||1);r=[x*T,d*T],he("thumb").style.transform="translate("+r[0]*80+"%,"+r[1]*80+"%)"}c.onpointerdown=f=>{!e()||o!==null||f.button>0||(o=f.pointerId,c.setPointerCapture(o),h(f))},c.onpointermove=h;function u(){o=null,r=[0,0],he("thumb").style.transform=""}c.onlostpointercapture=c.onpointerup=c.onpointercancel=f=>{f.pointerId===o&&u()},document.addEventListener("contextmenu",f=>f.preventDefault());for(let f of["gesturestart","gesturechange","gestureend"])document.addEventListener(f,p=>p.preventDefault(),{passive:!1});return{reset(){n={},u(),s=null},read(f){let p=(g,x)=>(n[g]||0)-(n[x]||0);return t(p("ArrowRight","ArrowLeft")*f*1.94,p("ArrowUp","ArrowDown")*f*1.68),[p("KeyD","KeyA")+r[0],p("KeyW","KeyS")-r[1],n.ShiftLeft||n.ShiftRight]}}}var ro,Si=0,ii,no=0,_l=1,so=[],bh={phase:0},Ee,sn,Q,Le,Wt="menu",Pt=0,Un=0,Sh=0,yl=1.6,Ti=!1,Nn=!1,Mr=!0,Et=!1,bi=1,vl=!1,$t=null,ss=null,wi=0,Ml="",io=0,Th="",Ah=0,wh=0,br=0,Mh=!1,fd=!1,qi=()=>Wt==="play",Xn=(i,e)=>he(i).hidden=!e;function dn(i){Wt=i,wl.reset(),["menu","panel","loading"].includes(i)&&ts(0,i,Q,0,!1,!1),i!=="panel"&&(Un=0);for(let e of["hud","menu","loading","finder","skip","sub","blind","overlay"])Xn(e,!1);Xn("hud",qi()),Xn("loading",Wt==="loading"),Xn("skip",["intro","ending","parting"].includes(Wt)),Wt==="menu"&&(Jc(),he("view").style.filter="",he("vignette").style.background=""),qi()&&(he("view").style.filter="",Xn("blind",!!$t),ao())}function Yi(){dn("play"),ch()}function ni(i,e=2.7){Th=i,Ah=Pt+e}function os(i,e=4.2){Ml=i,io=Pt+e}function Wn(...i){so=i.slice(1).map(e=>[e,e==="portraitReply"?1.65:3.75]),os(i[0],3.9)}function Eh(i){if(Xn("sub",!!i&&et.subtitles),!i||he("sub").dataset.line===ze(i))return;let e=he("sub");e.dataset.line=ze(i);let[t,n]=ze(i).split(" \u2014 ");if(e.textContent="",n){let r=document.createElement("b");r.textContent=t,e.append(r)}e.append(document.createTextNode(n||t))}function Sr(){dn("menu")}function Ch(i,e=!1){$c(i,e,()=>{cl(),Q&&ao()})}function dd(i=!1){fn(i?"end":"credits",(i?Ln("after"):"")+Ln("credit")+Ln("with"),[["menu",Sr]])}function pd(){if(!qi())return;!ii&&Le.stage!==13&&sn.state!=="chasing"&&Sl(),Et&&(is(),ns()),dn("panel");let i=()=>fn("pause",Ln("obj"+Le.stage),[["resume",Yi],["bag",bl],["help",()=>fn("help",Ln("guide")+Ln("keys"),[["back",i]])],["settings",()=>Ch(i)],["retry",()=>oo(!0)],["menu",Sr]]);i()}function bl(){Et&&(is(),ns()),dn("panel");let i=Le.items.map(ze).join(" \xB7 ");fn("bag",Ln("obj"+Le.stage)+"<p>"+ze("inventory")+" \u2022 "+(i||ze("empty"))+"</p>",[...Le.notes.map(e=>[e,()=>Xi(e,bl)]),...Zf()?[["tape",()=>$f(bl)]]:[],["resume",Yi]])}function Xi(i,e=Yi){dn("panel"),fn(i,Vf(i),[["close",e]])}function Sl(){Le.position={...Q},Le.chapter=Zc(Le.stage),Le.swings=Ee.layout.doors.map(e=>e.sign),Le.doors=Ee.layout.doors.map(e=>!!e.open);let i=Qn("game");i&&i.stage!==Le.stage&&Gn("backup",i),Gn("game",Le)||ni("nosave")}function Mn(i){so=[],io=Ah=0,Le.stage=i,Ee.handle.visible=i<7||i===13,i===3&&Wn("fuseFound","fuseReply"),i===8&&Wn("letterReply"),i===9&&(Wn("atticWhisper"),We("hiss",Q)),i===10&&Wn("counts"),i===12&&Wn("lastFilm"),br=0,wi=0,i===5&&(We("knock",{x:0,y:3.6,z:5}),Wn("chat3","portraitReply","portraitEnd")),i===6&&(Ee.foe.root.visible=!1,os("panic"),We("hiss",Ee.friend.root.position)),i===7&&(sn.reset(7),Wn("alone","aloneReply")),i===13&&(mn(Ee.layout.doors.find(e=>e.id==="gate"),!0,null,"slam",We),os("vow"),sn.final(),We("ghost",Ee.foe.root.position));for(let e of Ee.layout.doors)e.id==="entry"&&(e.locked=i>=7&&i<13,(i===7||i===13)&&mn(e,i===13,null,"slam",We)),e.id==="attic"&&(e.locked=i<9),e.id==="vault"&&(e.locked=i<11);Sl(),ao()}function Rh(i){i||(Gn("tape",null),Gn("backup",null),Gn("previous",null),Gn("game",null)),ns(),_l=1,Ee.litWindow.visible=!1,Le=i||{stage:0,items:[],notes:[],base:null,position:{x:0,y:0,z:24.27,yaw:0,pitch:.16}},Q={...Le.position},yl=1.62,Ti=Nn=Et=vl=!1,Mr=!0,bi=1,wi=wh=br=0,Th=Ml="",$t=ss=ii=null,Si=0,so=[],bh.phase=0,ro.reset();for(let[e,t]of Ee.layout.doors.entries())Tr(t,Le.doors?.[e]??t.defaultOpen,Le.swings?.[e]),t.locked=!1;for(let e of Ee.items)(e.slide||e.cupboard)&&(e.slide&&(e.slide.position.z=0),e.out=!1);ti(Ee.friend,1.71,0,23,$),i&&i.stage>1&&i.stage<=6&&ti(Ee.friend,1.45,0,7.26,$),ti(Ee.vehicle,-1.88,0,25.61),Ee.vehicle.root.rotation.y=0,sn.reset(Le.stage),Mn(Le.stage),Ee.friend.root.visible=Le.stage<7;for(let e of Ee.layout.doors)si(e,Q.x,Q.z,.235)&&Math.abs(e.y-1.35-Q.y)<.65&&(e.open&&Tr(e,!0,-e.sign),si(e,Q.x,Q.z,.235)&&Tr(e,!1));if(Ee.layout.hit(Q.x,Q.z,Q.y))e:for(let e=.12;e<2;e+=.12)for(let t=0;t<24;t++){let n=Q.x+e*Math.sin(t*$/12),r=Q.z+e*Math.cos(t*$/12);if(!Ee.layout.hit(n,r,Q.y)&&Math.abs(uo(n,r,Q.y)-Q.y)<.17){Q.x=n,Q.z=r;break e}}Ih(.5),i||ni(matchMedia("(pointer:coarse)").matches?"tip":"tipPC",6),Yi()}async function oo(i=!1){if(!Mh){Mh=!0,dn("loading"),he("progress").value=0,he("issue").textContent="";try{let e=ch();if(!Ee){Ee=await od(n=>he("progress").value=n);let{layout:t}=Ee;for(let n of t.doors)n.defaultOpen=n.open;t.add(0,-1.88,25.61,2.18,4.52,"tall"),sn=jf(Ee),ro=Xf(Ee)}await e,he("progress").value=1,i&&Qn("game")?Rh(Qn("game")):(Q={x:0,y:0,z:120,yaw:0,pitch:0},Ee.marks.visible=!1,ro.reset(),Ee.friend.startle=0,Ee.foe.root.visible=!1,Ee.friend.root.visible=!0,dn("intro")),fd=!0,Sh=performance.now()}catch(e){console.error(e),he("issue").textContent=ze("loadfail");let t=document.createElement("button");t.textContent=ze("back"),t.onclick=Sr,he("issue").append(t)}finally{Mh=!1}}}function md(){dn("panel"),dd(!0)}function gd(){Ee.friend.root.visible=!1,Ee.vehicle.root.position.set(-1.88,0,25.61),Q.x=0,Q.z=6.49,Q.y=0,Q.yaw=0,Q.pitch=0,Et=!1,Ti=!1,Mn(7),Yi()}function ld(){Et=!1,Nn=!1;let i=Ee.friend;ti(i,1.21,0,7.47,$),i.root.rotation.y=Math.atan2(.77-i.root.position.x,6.42-i.root.position.z),i.behavior="afraid",Ee.echo.root.visible=!1,dn("parting")}function qx(){Ee.echo.root.visible=!1,Ee.inGlass=!1,dn("attack"),We("scream",Ee.foe.root.position)}function Yx(){dn("panel");let i="";function e(){let t='<h2 dir="ltr">'+(i||"\u2014 \u2014 \u2014")+"</h2>";fn("dial",t,[..."1234567890"].map(n=>[n,()=>{if(i+=n,i.length<3){e();return}if(i==="417"){let r=Ee.items.find(s=>s.id==="vault");r.locked=!1,mn(r,!0,Q,"hand",We),Mn(11)}else ni("wrong"),sn.hear(Q,10),We("knock",Q);Yi()}]).concat([["back",Yi]]))}e()}function Zx(){if(!qi())return;if($t){$t=null,no=Q.yaw,We("creep",Q);return}if(ii)return;let i=ss;if(!i)return;if(i.hide){Et&&is(),ss=null,sn.hide(Q,Nn,Mr),$t=ii=i,Si=0,no=Q.yaw,We("creep",i),Et=Ti=!1,he("blind").className=i.hide,Q.yaw=i.yaw,Q.pitch=0,Xn("blind",!0);return}let{id:e}=i,t=Le.stage;if(e==="friend"){t===6&&Q.z>5.3&&gn(Q)===0?ld():Wn(t===6?"panic":"chat"+(t<2?0:t<4?1:t===4?2:3));return}if(sn.hear(Q,7),e==="entry"&&t===6){ld();return}if(i.leaf){if(!Il(i,Q))return;if(e==="entry"&&i.locked){We("locked",i),ni("sealed");return}if(e==="attic"&&t===8)i.locked=!1,mn(i,!0,Q,"hand",We),Mn(9);else if(e==="vault"&&t===10){Yx();return}else if(i.locked){We("locked",i),ni(i.id==="vault"?"needCode":"locked");return}else{if(i.motion&&!i.motion.blocked)return;if(i.motion?.blocked){mn(i,!1,Q,"hand",We);return}if(i.open&&si(i,Q.x,Q.z,.26,0)){ni("stepBack");return}mn(i,!i.open,Q,"hand",We)}e==="gate"&&t===0&&(Mn(1),Wn("chat0","gateReply","gateEnd")),e==="entry"&&t===1&&(Mn(2),os("chat1"));return}if(We("click",i),e==="cabinet")i.out=!i.out,We("door",i),i.out&&!Le.notes.includes("rule")&&(Le.notes.push("rule"),Sl(),Xi("rule"));else if(e==="drawer")i.out=!i.out,i.item==="fuse"&&t===2?(Le.items.includes("fuse")||Le.items.push("fuse"),Mn(3),ni("fuse")):i.item==="key"&&t===7?(Le.items.push("key"),Le.notes.push("letter"),Mn(8),Xi("letter")):i.item==="key"&&t>=8&&Xi("letter");else if(e==="breaker")t===3?(Le.items=Le.items.filter(n=>n!=="fuse"),Mn(4),We("static"),Wn("chat2","stepsReply","stepsEnd")):ni(t<3?"needFuse":"on");else if(e==="salon"||e==="dining")t===4?(Le.base=e,Mn(5)):t===12&&e===Le.base?(Mn(13),Et=!1):ni(t<4?"needPower":e===Le.base?"ready":Le.base);else if(e==="bird"){if(!ro.wind())return;Wn("birdSong","birdReply")}else e==="tv"?(We("static",i),os("static"),br=2):e==="press"?(Le.notes.includes(e)||(Le.notes.push(e),Sl()),Xi(e)):e==="portrait"||e==="plate"?Le.notes.includes(e)?Xi(e):e==="portrait"&&t<5?(dn("panel"),fn("portrait",Ln("still"),[["back",Yi]])):(Et||ns(),Et=!0,ni("recordhint")):e==="reel"&&t>=11&&(t===11&&(We("latch",i),Le.notes.push(e),Le.items.push(e),Mn(12)),Xi(e))}function Jx(){let{camera:i,items:e,friend:t,layout:n}=Ee,r=i.getWorldDirection(Pn()),s=i.position,o=null,a=0;function l(c,h=c){if(!c.leaf&&!c.block&&Math.abs(c.y-s.y)>2.35||c.leaf&&!Il(c,Q)||c.block&&c.block.l!==gn(Q)||c.hide&&((Q.x-c.x)*Math.sin(c.yaw)-(Q.z-c.z)*Math.cos(c.yaw)<.055||Math.abs(Q.y-c.block.l*3.6)>.29))return;let u=Pn(h.x,h.y,h.z).sub(s),f=u.length();if(f>c.range||f<.04)return;let p=r.dot(u.normalize()),g=p-f*.038+(c.leaf&&!c.open?.065:0)-(c.leaf&&c.open?.082:0);p<(c.leaf?f<.93?.22:.74:c.hide?.8:.83)||g<=a||n.see(Q,{x:h.x,y:Q.y,z:h.z},c.block)&&(o=c,a=g)}for(let c of e)c.leaf&&(c.twin&&l(c,ho(c,.82,!0)),l(c,ho(c,.82)),l(c,ho(c,.42)),c.open&&Math.hypot(Q.x-c.x,Q.z-c.z)<.55&&!(c.id==="entry"&&Le.stage===6))||c.id==="vault"&&Le.stage<10&&Q.z>5||l(c);if(t.root.visible){let c=t.root.position;l({id:"friend",x:c.x,y:c.y+1.36,z:c.z,range:3.2})}ss=o}function $x(){let i=ss;if($t)return ze("leave");if(ii||!i)return"";let{stage:e}=Le;return i.id==="friend"||e===6&&i.id==="entry"?ze("talk"):i.leaf&&i.id==="attic"&&e===8?ze("unlock")+" \xB7 "+ze("attic"):i.leaf&&i.id==="vault"&&e===10?ze("enterCode"):i.leaf&&i.motion?.blocked?ze("shut"):i.leaf&&i.motion?ze("movingDoor"):i.leaf&&i.locked?ze("padlock")+" \xB7 "+ze(i.id):i.leaf?i.open?ze("shut"):ze("open")+" \xB7 "+ze(i.id):i.cupboard&&i.out?ze("shut"):i.slide&&i.out?ze("push"):i.rig?e<5?ze("setup"):Le.base!==i.id?ze("otherBase")+" \xB7 "+ze(Le.base):ze(e===12?"splice":"ready"):i.id==="breaker"&&e>=4?ze("on"):ze(i.id)}function Ih(i){let{stage:e}=Le,t=Wt==="parting"?[]:[Q];for(let n of[Ee.friend,Ee.foe])n.root.visible&&t.push(n.root.position);if(Ee.clock.hand.rotation.z=e<7?0:.314,Ee.clock.weight.rotation.z=e<7?.255*Math.sin(Pt*3.14):0,Ee.print.visible=e===11,Ee.print.scale.y=et.gentle?1:.994+.006*Math.sin(Pt*21),e===11)for(let[n,r]of Ee.spools.entries())r.rotation.z+=i*(n?.7:.89);for(let n of Ee.items)n.leaf&&Bh(n,i,t),n.cupboard&&(n.cupboard.rotation.y+=((n.out?-2.94:0)-n.cupboard.rotation.y)*Math.min(1,i*6)),n.slide&&(n.slide.position.z+=((n.out?.42:0)-n.slide.position.z)*Math.min(1,i*9)),n.rig&&(n.rig.visible=n.id===Le.base);Ee.switch.rotation.x+=((e>=4?-.76:.76)-Ee.switch.rotation.x)*Math.min(1,i*7),Ee.screen.visible=br>1.1,Ee.screen.visible&&(br-=i,Ee.screen.scale.y=et.gentle?.94:.74+Math.random()*.23),Ee.marks.visible=Et&&e>=9}var cd="";function ao(){if(!Le)return;let i=Le.stage,e=ze("ch"+Zc(i));e!==he("chapter").textContent&&(he("chapter").textContent=e);let t=ze("obj"+i)+(i===12?" \xB7 "+ze(Le.base):"");t!==cd&&(he("task").textContent=t,cd=t);for(let[n,r]of[["record",Et],["lamp",Mr],["sprint",Ti],["crouch",Nn]])he(n).classList.toggle("on",r)}function Kx(i){if(Xn("finder",Et),!Et){wi=0;return}wh+=i,he("rec").textContent="\u25CF "+ze("recording"),he("counter").textContent=new Date(wh*1e3).toISOString().slice(11,19);let e=ss?.id;e==="portrait"&&Le.stage===5||e==="plate"&&Le.stage===9?(wi+=i,he("rec").textContent="\u25CF "+ze("recording")+" "+Math.min(100,Math.floor(wi*64))+"%",he("prompt").textContent="",wi>1.56&&(Le.notes.push(e),Mn(Le.stage+1),is(),Et=!1,Xi(e))):wi=0}function jx(i){let{camera:e,layout:t,friend:n,foe:r}=Ee,s=Le.stage,[o,a,l]=wl.read(i);Si=Math.min(1,Math.max(0,Si+i*($t?2.45:-2.95))),!Si&&!$t&&ii&&(ii=null,Xn("blind",!1)),he("blind").style.opacity=Si;let c=Math.max(1,Math.hypot(a,o)),h=!ii&&Math.hypot(a,o)>.13,u=(Ti||l)&&!Nn&&!vl&&h,f=h?u?5.39:Nn?1.38:2.79:0,p=Math.cos(Q.yaw),g=Math.sin(Q.yaw);if(f){let R={...Q};t.move(Q,(g*a+p*o)*i*f/c,(-p*a+g*o)*i*f/c);let M=Rt(Q,R);f=M/Math.max(.001,i),Ar(bh,M,f)&&(es(Q,"player",f),sn.hear(Q,Nn?1.6:u?12:4.7))}u&&f>.15?(bi=Math.max(0,bi-i*.148*Math.min(1,f/5.39)),bi<=0&&(vl=!0,Ti=!1,ao())):(bi=Math.min(1,bi+i*.116),bi>.34&&(vl=!1)),he("stamina").style.opacity=bi>=1?0:1,he("stamina").firstElementChild.style.width=Math.max(0,bi*100)+"%";let x=Si*Si*(3-2*Si);yl+=((Nn?.97:1.605)-yl)*Math.min(1,i*11);let d=Math.cos(bh.phase*2*$)*Math.min(1,f*.55)*(et.gentle?.25:1);e.position.set(Q.x,Q.y+yl+.019*d,Q.z);let m=Q.yaw;if(ii){let R=ii,M=R.yaw,v=R.hide==="wardrobe"?.224:.122,_=Pn(R.x+Math.sin(M)*v,Q.y+(R.hide==="bed"?.234:1.474),R.z-Math.cos(M)*v);e.position.lerp(_,x),$t&&(m=no+Math.atan2(Math.sin(Q.yaw-no),Math.cos(Q.yaw-no))*x)}if(e.rotation.set(Q.pitch,-m,.007*d+.016*Math.sin(x*$),"YXZ"),s===13&&Q.z>23.54){dn("ending");return}if(Ih(i),Pt>=io&&so.length&&os(...so.shift()),n.speaking=Pt<io&&/^(chat.|gateEnd|fuseReply|stepsEnd|portraitEnd|panic)$/.test(Ml),s<7&&sn.friend(i,Pt,Q,s,!1),s===5){let R=Et&&gn(Q)===0&&Q.z<-3&&Math.hypot(Q.x+1.75,Q.z+3)<4;if(r.root.visible=R,R){let M=Math.min(1,wi/1.26);ti(r,-1.75,-.25,-3.12-.12*M,$-.42*(1-M)),r.animate(Pt,i,0,!1,.68,"stalking")}br===0&&Q.z<4&&(br=1,We("knock",{x:0,y:3.6,z:-5}))}else s>=7&&sn.tick(i,Pt,Q,Nn,Mr,!!$t,s,qx);if(!qi())return;let S=ro.tick(i,Pt,Q,s,Et,$t,f,sn.state);et.gentle&&(S.lamps=Math.max(.82,S.lamps),S.beam=1),Jx();let T=$x();he("prompt").textContent!==T&&(he("prompt").textContent=T),he("notice").textContent=Ah>Pt?ze(Th):"",Eh(Pt<io?Ml:""),Kx(i),ao();let y=sn.state==="chasing"||sn.state==="attacking",E=Et&&(r.root.visible&&Rt(Q,r.root.position)<6||Ee.marks.visible&&gn(Q)===2);he("view").style.filter=Et?"saturate(.32) contrast(1.12) brightness("+(E&&!et.gentle?1.055+Math.sin(Pt*19)*.113:1.08)+")":"",he("vignette").style.background=y?"radial-gradient(transparent 46%,rgba(112,8,2,"+(.34+.1*Math.sin(Pt*9))+"))":"";let C=(s<4?0:s>=7?.29:.81)*S.lamps;_l+=(($t?0:Mr?1:Et?.55:0)-_l)*Math.min(1,i*16),Ee.draw(Pt,i,_l*S.beam,Et,C,!1),Et&&Jf(i),ts(i,Wt,Q,f,y,s>6,{...S,hidden:!!$t})}function Qx(i,e){let t=Un,{camera:n,vehicle:r,friend:s,foe:o}=Ee,a=e?14:27,l=e?25+t*5:25+95*Math.pow(1-t/a,1.326);if(t>=a){e?md():Rh();return}Ee.litWindow.visible=!e&&t<22.5;let c=e?$:0;Q.z=l,Q.x=-1.85+Math.sin(l*.09)*.15,Q.yaw=c;let h=r.root;h.position.set(Q.x,0,l),h.rotation.y=c,r.wheel.rotation.z=.057*Math.sin(t*.917);let u=e?-1:1;ti(s,Q.x-.52*u,-.129,l+.083*u,c+$),s.speaking=e?t>3.5&&t<7:Math.floor(t/4.5)%2===1,s.animate(t,i,0,!0,e?.84:.19,"driving"),n.position.set(Q.x+.49*u,1.48+Math.sin(t*8)*.005,l+.229*u);let f=e?.66*Math.max(0,Math.sin(t*.642)):.12+.88*Math.max(0,Math.sin((t-2)*.563))*Math.min(1,(27-t)/8),p=e?0:Math.min(1,Math.max(0,(t-18.7)/2.8)),g=p*p*(3-2*p);if(n.position.y-=.151*g,n.position.z-=.31*g,n.rotation.set((-.164+.036*Math.cos(t*.591))*(1-g)+g*.154,c+f*(1-g)-g*.217,.012*Math.cos(t*.83),"YXZ"),e&&t>10){o.root.visible||We("hiss"),ti(o,Q.x+.032,-.446,l-1.189,0),o.animate(t,i,0);let x=Math.min(1,(t-10)*.9);n.position.x+=.487*x,n.rotation.y=$+.25+($-.25)*x,n.rotation.x=.136*x}else o.root.visible=!1;Xn("finder",!e||t>7),he("rec").textContent="\u25CF "+ze("recording"),he("counter").textContent=new Date((e?18e4:0)+t*1e3).toISOString().slice(11,19),Eh((e?"out":"intro")+(e?Math.min(3,Math.floor(t/3.5)):Math.floor(t/4.5))),he("view").style.filter="brightness("+Math.min(1,t*1.8,(a-t)*1.46)+")",Ee.draw(Pt,i,.09,!1,0,!0),ts(i,Wt,Q,0,!1,!1)}function xd(i){Tl(),requestAnimationFrame(xd);let e=Math.max(.001,Math.min(.09,(i-Sh)/1e3||.016));if(Sh=i,!fd||["menu","loading","panel"].includes(Wt))return;if(Pt+=e,Un+=e,qi()){jx(e);return}if(Wt==="intro"||Wt==="ending"){Qx(e,Wt==="ending");return}let{camera:t,friend:n,foe:r}=Ee;if(Wt==="parting"){if(n.speaking=Un<3.4||Un>6.8,Eh("go"+Math.min(2,Math.floor(Un/3.4))),Un>10.2){gd();return}Un>5.5?(mn(Ee.layout.doors.find(c=>c.id==="entry"),!0,{x:0,z:7},"hand",We),sn.friend(e,Pt,Q,6,!0)):n.animate(Pt,e,0,!1,.81),Ih(e);let s=n.root.position,o=Un,a=Math.max(0,Math.min(1,(o-5.3)/1.8));t.position.set(.61+Math.sin(.36*o)*.28-.83*a,1.579+.014*Math.sin(o*2.7),6.34+Math.min(o,5)*.055-a*.54),t.lookAt(s.x,s.y+1.52-.29*a,s.z),he("view").style.filter="brightness("+Math.max(0,Math.min(1,o*3,(10.2-o)*1.5))+")",Ee.draw(Pt,e,.29,!1,.45,!1);let l=t.position;ts(e,Wt,{x:l.x,y:l.y-1.5,z:l.z,yaw:Math.atan2(s.x-l.x,l.z-s.z)},0,!1,!1)}if(Wt==="attack"){if(Un>1.45){dn("panel"),fn("dead",Ln("advice"),[["retry",()=>oo(!0)],["menu",Sr]]);return}let s=r.root.position;r.root.rotation.y=Math.atan2(Q.x-s.x,Q.z-s.z),r.animate(Pt,e,0,!1,1,"attacking");let o=r.head.localToWorld(Pn(0,.045,.02)),a=r.root.rotation.y,l=Pn(Math.sin(a),-.09,Math.cos(a));t.position.copy(o).addScaledVector(l,.373+.46*Math.exp(-Un*6)),t.lookAt(o),et.gentle||t.rotateZ(Math.sin(Pt*47)*.025),he("view").style.filter="brightness("+Math.min(1,(1.45-Un)*3)+")",ts(e,Wt,Q,0,!0,!0),Ee.draw(Pt,e,.73,!1,0,!1)}}var wl=ad({pause:pd,bag:bl,use:Zx,lamp(){Mr=!Mr,We("click")},record(){$t||(Et?is():ns(),Et=!Et,We("static"),wi=0)},crouch(){Nn=!Nn,Ti=!1},sprint(){Ti=!Ti,Nn=!1}},qi,(i,e)=>{Q.yaw+=i,Q.pitch=Math.max(-1.25,Math.min(1.23,Q.pitch+e)),$t&&(Q.yaw=$t.yaw+Math.max(-.89,Math.min(.89,Q.yaw-$t.yaw)),Q.pitch=Math.max(-.38,Math.min(.46,Q.pitch)))});he("new").onclick=()=>Qn("game")?fn("new",Ln("confirm"),[["restart",()=>oo()],["back",Sr]]):oo();he("continue").onclick=()=>oo(!0);he("settings").onclick=()=>Ch(Sr);he("language").onclick=()=>Ch(Sr,!0);he("credits").onclick=()=>dd();he("audio").onclick=()=>{et.mute=!et.mute,Gn("prefs",et),sl(),cl()};he("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{}};document.documentElement.requestFullscreen||Xn("full",!1);he("skip").onclick=()=>{Wt==="intro"?Rh():Wt==="parting"?gd():Wt==="ending"&&md()};var hd=0,ud=0;function Tl(){let i=innerWidth,e=innerHeight;if(!i||!e||i===hd&&e===ud)return;hd=i,ud=e,wl.reset();let t=document.documentElement;t.style.setProperty("--screen-width",i+"px"),t.style.setProperty("--screen-height",e+"px"),t.style.setProperty("--vw",i*.01+"px"),t.style.setProperty("--vh",e*.01+"px"),t.classList.toggle("portrait",i/e<=1.1),t.classList.toggle("compact",i>e&&e<=500)}Tl();window.addEventListener("resize",Tl);window.visualViewport?.addEventListener("resize",Tl);document.addEventListener("visibilitychange",()=>{document.hidden&&qi()&&pd()});window.addEventListener("blur",()=>wl.reset());sl();Jc();Hf();requestAnimationFrame(xd);"serviceWorker"in navigator&&!document.getElementById("licenses")&&location.protocol!=="file:"&&location.hostname!=="appassets.androidplatform.net"&&navigator.serviceWorker.register("./sw.js").catch(console.warn);location.hostname==="appassets.androidplatform.net"||location.protocol==="file:"||document.getElementById("licenses")?he("version").classList.add("ready"):"serviceWorker"in navigator&&navigator.serviceWorker.ready.then(()=>{he("version").classList.add("ready"),he("version").title=ze("offline")});})();
