(()=>{var Al=Math.PI*.506,$i=(i,e,t)=>(e-i.x)*Math.sin(i.a)+(t-i.z)*Math.cos(i.a),as=(i,e,t)=>(e-i.x)*Math.cos(i.a)-(t-i.z)*Math.sin(i.a);function ii(i,e,t,n,r=i.angle){let s=as(i,e,t)+i.w*.5,o=$i(i,e,t);i.id==="gate"&&(s=Math.min(s,i.w-s));let a=Math.cos(r),l=Math.sin(r),c=i.id==="gate"?i.w*.5:i.w,u=s*a-o*l,h=s*l+o*a,f=Math.max(-u,0,u-c);return f*f+h*h<(n+.078)**2}function Cl(i,e){let t=Math.abs(as(i,e.x,e.z)),n=Math.abs($i(i,e.x,e.z));return Math.abs(e.y-i.block.l*3.6)<.7&&(Math.hypot(Math.max(0,t-i.w*.5),n)<1.9||ii(i,e.x,e.z,1.53))}function El(i,e){i.angle=e,i.leaf.rotation.y=e,i.twin&&(i.twin.rotation.y=-e)}function wr(i,e,t=0){i.sign=t||i.defaultSign,i.open=e,i.motion=null,El(i,e?i.sign*Al:0)}function mn(i,e,t,n="hand",r=()=>{}){if(e&&i.locked)return r("locked",i),!1;if(e===i.open)return!1;if(e&&Math.abs(i.angle)<.05){let l=t&&$i(i,t.x,t.z);i.sign=l?Math.sign(l):i.defaultSign,i.id==="attic"&&(i.sign=1)}i.open=e;let s=i.id==="gate"||i.id==="vault"?"iron":"hinge",o=n==="slow"?3.55:n==="slam"?.36:s==="iron"?1.36:.94,a=e?i.sign*Al:0;return i.motion={from:i.angle,to:a,t:0,duration:Math.max(.26,o*Math.abs(a-i.angle)/Al),style:n,emit:r},r(n==="slow"?"creep":s,i),!0}function Uh(i,e,t){let n=i.motion;if(!n)return;n.blocked=!1;let{from:r,to:s,style:o,duration:a,emit:l}=n,c=Math.min(1,n.t+e/a),u=o==="slam"?c*c:c*c*(3-2*c),h=r+(s-r)*u,f=Math.max(1,Math.ceil(Math.abs(h-i.angle)*i.w/.045)),p=(h-i.angle)/f;for(let g=0;g<f;g++){let x=i.angle+p;for(let d of t)if(!(!d||Math.abs(d.y-i.block.l*3.6)>.82)&&ii(i,d.x,d.z,.235,x)){i.open?n.blocked=!0:mn(i,!0,null,"hand",l);return}El(i,x)}n.t=c,c===1&&(i.motion=null,El(i,s),i.open||l(o==="slam"?"slam":"latch",i))}function lo(i,e=.84,t=!1){let n=i.id==="gate"?i.w/2:i.w,r=-i.w*.5+n*e*Math.cos(i.angle),s=-n*e*Math.sin(i.angle);return t&&(r=-r),{x:i.x+r*Math.cos(i.a)+s*Math.sin(i.a),z:i.z-r*Math.sin(i.a)+s*Math.cos(i.a),y:i.y-.145}}function Nh({x:i,y:e,z:t}){return e<-.1?"stone":t>=21?t>23.1&&t<24.1?"wet":"gravel":t>9?Math.abs(i)>2.12?Math.abs(i)<3.3?"soil":"grass":t>13.4&&t<14.9||t>18.6&&t<19.7?"wet":"stone":Math.abs(i)>3.4&&t>-3&&t<2&&e<6.9?t<-.6&&i<0?"wet":"stone":"wood"}function _d(i){return i>3.1?1.27:i<1.6?.66:.875}function co(i,e,t){let n=i.phase||0;return i.phase=n+e/_d(t),Math.floor(i.phase+.5)>Math.floor(n+.5)}var ct=3.6,Tr=[{x:1.75,l:-1},{x:-1.75,l:0},{x:1.75,l:1}],Pt=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z,(i.y??0)-(e.y??0)),On=i=>Math.round(i.y/ct);function ho(i,e,t){for(let n of Tr)if(!(Math.abs(i-n.x)>.91||Math.abs(t-(n.l+.5)*ct)>1.9)&&Math.abs(e)<=2.8)return(n.l+(2.8-e)/5.6)*ct;return Math.round(t/ct)*ct}var uo=class{buckets=new Map;walls=[];doors=[];add(e,t,n,r,s,o="wall"){let a={minX:t-r/2,maxX:t+r/2,minZ:n-s/2,maxZ:n+s/2,kind:o,l:e};this.walls.push(a);for(let l=Math.floor(a.minX-.6);l<=Math.floor(a.maxX+.6);l++)for(let c=Math.floor(a.minZ-.6);c<=Math.floor(a.maxZ+.6);c++){let u=e*1e4+(l+40)*100+c;this.buckets.has(u)||this.buckets.set(u,[]),this.buckets.get(u).push(a)}return a}hit(e,t,n,r=.235,s=!1,o=!1){if(Math.abs(e)>14.7||t>28||t<-11)return!0;for(let l of this.doors)if(!(Math.round(n/ct)!==l.block.l||Math.abs(e-l.x)>l.w+.6||Math.abs(t-l.z)>l.w+.6)){if(s&&!l.locked){if(!l.motion&&Math.abs(l.angle)>1.44&&ii(l,e,t,r))return l.block;continue}if(ii(l,e,t,r))return l.block}let a=this.buckets.get(Math.round(n/ct)*1e4+(Math.floor(e)+40)*100+Math.floor(t));if(!a)return!1;for(let l of a)if(!(l.door||o&&l.kind==="low")&&e>l.minX-r&&e<l.maxX+r&&t>l.minZ-r&&t<l.maxZ+r)return l;return!1}see(e,t,n){let r=Pt(e,t);if(Math.abs(e.y-t.y)>2.2)return!1;for(let s=.08;s<r-.09;s+=.09){let o=s/r,a=this.hit(e.x+(t.x-e.x)*o,e.z+(t.z-e.z)*o,e.y+(t.y-e.y)*o,.02,!1,!0);if(a&&a!==n)return!1}return!0}move(e,t,n){let r=Math.ceil(Math.hypot(t,n)/.055);for(let s=0;s<r;s++)for(let o of["x","z"]){let a=e[o]+(o==="x"?t:n)/r,l=o==="x"?a:e.x,c=o==="z"?a:e.z,u=ho(l,c,e.y);Math.abs(u-e.y)<.22&&!this.hit(l,c,u)&&(e[o]=a,e.y=u)}}path(e,t){let n=On(e),r=On(t),s=e,o=[];for(let a of Tr)if(Math.abs(e.x-a.x)<.91&&Math.abs(e.z)<2.8&&e.y>a.l*ct&&e.y<(a.l+1)*ct){let l=t.y>e.y;n=a.l+(l?1:0),s={x:a.x,z:l?-3.6:3.6,y:n*ct},o.push(s)}for(;n!==r;){let a=r>n,l=Tr.find(f=>f.l===(a?n:n-1));if(!l)return o;let c={x:l.x,z:a?3.6:-3.6,y:n*ct},u=Math.abs(s.x-l.x)<.54&&Math.abs(s.z-c.z)<.83,h=u?[]:this.flat(s,c,n);if(!u&&!h.length&&Pt(s,c)>.53)return o;u||o.push(...h,c),n+=a?1:-1,s={x:l.x,z:-c.z,y:n*ct},o.push(s)}return o.concat(this.flat(s,t,n))}flat(e,t,n){let r=.4,s=n*ct,o=(p,g,x,d)=>({i:p,j:g,x:p*r,z:g*r,y:s,g:x,prev:d,f:x+Math.hypot(p-t.x/r,g-t.z/r)}),a=o(Math.round(e.x/r),Math.round(e.z/r),0,null),l=[a],c=a,u=new Map,h=(p,g)=>!this.hit(p*r,g*r,s,.25,!0)&&Math.abs(ho(p*r,g*r,s)-s)<.12;for(let p=0;l.length&&p<3400;p++){let g=0;for(let m=1;m<l.length;m++)l[m].f<l[g].f&&(g=m);let x=l[g];l[g]=l.at(-1),l.pop();let d=x.i*200+x.j;if(!u.has(d)){if(u.set(d,x.g),x.f-x.g<c.f-c.g&&(c=x),c.f-c.g<.85)break;for(let m=-1;m<=1;m++)for(let T=-1;T<=1;T++){let A=x.i+m,v=x.j+T;!u.has(A*200+v)&&h(A,v)&&(!m||!T||h(A,x.j)&&h(x.i,v))&&l.push(o(A,v,x.g+Math.hypot(m,T),x))}}}let f=[];for(;c&&c.prev;)f.unshift({x:c.x,z:c.z,y:s}),c=c.prev;return f}};/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var su=0,oc=1,ou=2;var ac=1,au=2,Yn=3,hi=0,Jt=1,hn=2,mi=0,ir=1,lc=2,cc=3,hc=4,lu=5,Ui=100,cu=101,hu=102,uu=103,fu=104,du=200,pu=201,mu=202,gu=203,Fo=204,Oo=205,xu=206,_u=207,yu=208,vu=209,Mu=210,bu=211,Su=212,wu=213,Tu=214,la=0,ca=1,ha=2,rr=3,ua=4,fa=5,da=6,pa=7,uc=0,Au=1,Eu=2,gi=0,Cu=1,Ru=2,Iu=3,Pu=4,Lu=5,Du=6,Uu=7;var fc=300,hr=301,ur=302,ma=303,ga=304,Ns=306,Bo=1e3,Di=1001,zo=1002,An=1003,Nu=1004;var Fs=1005;var Vn=1006,xa=1007;var zi=1008;var Zn=1009,dc=1010,pc=1011,ki=1012,_a=1013,Vi=1014,Jn=1015,Hi=1016,ya=1017,va=1018,fr=1020,mc=35902,gc=1021,xc=1022,Cn=1023,_c=1024,yc=1025,nr=1026,sr=1027,vc=1028,Ma=1029,Mc=1030,ba=1031;var Sa=1033,Os=33776,Bs=33777,zs=33778,ks=33779,wa=35840,Ta=35841,Aa=35842,Ea=35843,Ca=36196,Ra=37492,Ia=37496,Pa=37808,La=37809,Da=37810,Ua=37811,Na=37812,Fa=37813,Oa=37814,Ba=37815,za=37816,ka=37817,Va=37818,Ha=37819,Ga=37820,Wa=37821,Vs=36492,Xa=36494,qa=36495,bc=36283,Ya=36284,Za=36285,Ja=36286;var ps=2300,ko=2301,No=2302,jl=2400,Ql=2401,ec=2402;var Fu=3200,Ou=3201;var Bu=0,zu=1,xi="",_n="srgb",or="srgb-linear",ms="linear",_t="srgb";var tr=7680;var tc=519,ku=512,Vu=513,Hu=514,Sc=515,Gu=516,Wu=517,Xu=518,qu=519,nc=35044;var wc="300 es",Wn=2e3,gs=2001,ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Rl=Math.PI/180,Vo=180/Math.PI;function Hs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(jt[i&255]+jt[i>>8&255]+jt[i>>16&255]+jt[i>>24&255]+"-"+jt[e&255]+jt[e>>8&255]+"-"+jt[e>>16&15|64]+jt[e>>24&255]+"-"+jt[t&63|128]+jt[t>>8&255]+"-"+jt[t>>16&255]+jt[t>>24&255]+jt[n&255]+jt[n>>8&255]+jt[n>>16&255]+jt[n>>24&255]).toLowerCase()}function je(i,e,t){return Math.max(e,Math.min(t,i))}function yd(i,e){return(i%e+e)%e}function Il(i,e,t){return(1-t)*i+t*e}function ls(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function on(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var pt=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},He=class i{constructor(e,t,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],p=n[5],g=n[8],x=r[0],d=r[3],m=r[6],T=r[1],A=r[4],v=r[7],I=r[2],C=r[5],R=r[8];return s[0]=o*x+a*T+l*I,s[3]=o*d+a*A+l*C,s[6]=o*m+a*v+l*R,s[1]=c*x+u*T+h*I,s[4]=c*d+u*A+h*C,s[7]=c*m+u*v+h*R,s[2]=f*x+p*T+g*I,s[5]=f*d+p*A+g*C,s[8]=f*m+p*v+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*s,p=c*s-o*l,g=t*h+n*f+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(r*c-u*n)*x,e[2]=(a*n-r*o)*x,e[3]=f*x,e[4]=(u*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=p*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Pl.makeScale(e,t)),this}rotate(e){return this.premultiply(Pl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Pl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Pl=new He;function Tc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function zr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yu(){let i=zr("canvas");return i.style.display="block",i}var Fh={};function dr(i){i in Fh||(Fh[i]=!0,console.warn(i))}function Zu(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Ju(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function $u(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Oh=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bh=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vd(){let i={enabled:!0,workingColorSpace:or,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===_t&&(r.r=ci(r.r),r.g=ci(r.g),r.b=ci(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_t&&(r.r=Br(r.r),r.g=Br(r.g),r.b=Br(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===xi?ms:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[or]:{primaries:e,whitePoint:n,transfer:ms,toXYZ:Oh,fromXYZ:Bh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:_n},outputColorSpaceConfig:{drawingBufferColorSpace:_n}},[_n]:{primaries:e,whitePoint:n,transfer:_t,toXYZ:Oh,fromXYZ:Bh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:_n}}}),i}var ht=vd();function ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Br(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ar,Ho=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ar===void 0&&(Ar=zr("canvas")),Ar.width=e.width,Ar.height=e.height;let n=Ar.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ar}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=zr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ci(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ci(t[n]/255)*255):t[n]=ci(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Md=0,xs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=Hs(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ll(r[o].image)):s.push(Ll(r[o]))}else s=Ll(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Ll(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ho.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var bd=0,an=class i extends ui{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Di,r=Di,s=Vn,o=zi,a=Cn,l=Zn,c=i.DEFAULT_ANISOTROPY,u=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=Hs(),this.name="",this.source=new xs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==fc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Bo:e.x=e.x-Math.floor(e.x);break;case Di:e.x=e.x<0?0:1;break;case zo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Bo:e.y=e.y-Math.floor(e.y);break;case Di:e.y=e.y<0?0:1;break;case zo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=fc;an.DEFAULT_ANISOTROPY=1;var Tt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],p=l[5],g=l[9],x=l[2],d=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-d)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+d)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,v=(p+1)/2,I=(m+1)/2,C=(u+f)/4,R=(h+x)/4,M=(g+d)/4;return A>v&&A>I?A<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(A),r=C/n,s=R/n):v>I?v<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),n=C/r,s=M/r):I<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(I),n=R/s,r=M/s),this.set(n,r,s,t),this}let T=Math.sqrt((d-g)*(d-g)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(T)<.001&&(T=1),this.x=(d-g)/T,this.y=(h-x)/T,this.z=(f-u)/T,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Go=class extends ui{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new an(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let t=Object.assign({},e.texture.image);return this.texture.source=new xs(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends Go{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},_s=class extends an{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=An,this.minFilter=An,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wo=class extends an{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=An,this.minFilter=An,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fi=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],h=n[r+3],f=s[o+0],p=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(h!==x||l!==f||c!==p||u!==g){let d=1-a,m=l*f+c*p+u*g+h*x,T=m>=0?1:-1,A=1-m*m;if(A>Number.EPSILON){let I=Math.sqrt(A),C=Math.atan2(I,m*T);d=Math.sin(d*C)/I,a=Math.sin(a*C)/I}let v=a*T;if(l=l*d+f*v,c=c*d+p*v,u=u*d+g*v,h=h*d+x*v,d===1-a){let I=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=I,c*=I,u*=I,h*=I}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],h=s[o],f=s[o+1],p=s[o+2],g=s[o+3];return e[t]=a*g+u*h+l*p-c*f,e[t+1]=l*g+u*f+c*h-a*p,e[t+2]=c*g+u*p+a*f-l*h,e[t+3]=u*g-a*h-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),h=a(s/2),f=l(n/2),p=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=f*u*h+c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h-f*p*g;break;case"YXZ":this._x=f*u*h+c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h+f*p*g;break;case"ZXY":this._x=f*u*h-c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h-f*p*g;break;case"ZYX":this._x=f*u*h-c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h+f*p*g;break;case"YZX":this._x=f*u*h+c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h-f*p*g;break;case"XZY":this._x=f*u*h-c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(n>a&&n>h){let p=2*Math.sqrt(1+n-a-h);this._w=(u-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>h){let p=2*Math.sqrt(1+a-n-h);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-n-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),u=2*(a*t-s*r),h=2*(s*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Dl.copy(this).projectOnVector(e),this.sub(Dl)}reflect(e){return this.sub(Dl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dl=new z,zh=new fi,Ni=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Bn):Bn.fromBufferAttribute(s,o),Bn.applyMatrix4(e.matrixWorld),this.expandByPoint(Bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fo.copy(n.boundingBox)),fo.applyMatrix4(e.matrixWorld),this.union(fo)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Bn),Bn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(cs),po.subVectors(this.max,cs),Er.subVectors(e.a,cs),Cr.subVectors(e.b,cs),Rr.subVectors(e.c,cs),Ai.subVectors(Cr,Er),Ei.subVectors(Rr,Cr),Ki.subVectors(Er,Rr);let t=[0,-Ai.z,Ai.y,0,-Ei.z,Ei.y,0,-Ki.z,Ki.y,Ai.z,0,-Ai.x,Ei.z,0,-Ei.x,Ki.z,0,-Ki.x,-Ai.y,Ai.x,0,-Ei.y,Ei.x,0,-Ki.y,Ki.x,0];return!Ul(t,Er,Cr,Rr,po)||(t=[1,0,0,0,1,0,0,0,1],!Ul(t,Er,Cr,Rr,po))?!1:(mo.crossVectors(Ai,Ei),t=[mo.x,mo.y,mo.z],Ul(t,Er,Cr,Rr,po))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ri=[new z,new z,new z,new z,new z,new z,new z,new z],Bn=new z,fo=new Ni,Er=new z,Cr=new z,Rr=new z,Ai=new z,Ei=new z,Ki=new z,cs=new z,po=new z,mo=new z,ji=new z;function Ul(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){ji.fromArray(i,s);let a=r.x*Math.abs(ji.x)+r.y*Math.abs(ji.y)+r.z*Math.abs(ji.z),l=e.dot(ji),c=t.dot(ji),u=n.dot(ji);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Sd=new Ni,hs=new z,Nl=new z,Fi=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Sd.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hs.subVectors(e,this.center);let t=hs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(hs,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Nl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hs.copy(e.center).add(Nl)),this.expandByPoint(hs.copy(e.center).sub(Nl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},si=new z,Fl=new z,go=new z,Ci=new z,Ol=new z,xo=new z,Bl=new z,kr=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(si.copy(this.origin).addScaledVector(this.direction,t),si.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Fl.copy(e).add(t).multiplyScalar(.5),go.copy(t).sub(e).normalize(),Ci.copy(this.origin).sub(Fl);let s=e.distanceTo(t)*.5,o=-this.direction.dot(go),a=Ci.dot(this.direction),l=-Ci.dot(go),c=Ci.lengthSq(),u=Math.abs(1-o*o),h,f,p,g;if(u>0)if(h=o*l-a,f=o*a-l,g=s*u,h>=0)if(f>=-g)if(f<=g){let x=1/u;h*=x,f*=x,p=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+c):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+c);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Fl).addScaledVector(go,f),p}intersectSphere(e,t){si.subVectors(e.center,this.origin);let n=si.dot(this.direction),r=si.dot(si)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,si)!==null}intersectTriangle(e,t,n,r,s){Ol.subVectors(t,e),xo.subVectors(n,e),Bl.crossVectors(Ol,xo);let o=this.direction.dot(Bl),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ci.subVectors(this.origin,e);let l=a*this.direction.dot(xo.crossVectors(Ci,xo));if(l<0)return null;let c=a*this.direction.dot(Ol.cross(Ci));if(c<0||l+c>o)return null;let u=-a*Ci.dot(Bl);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yt=class i{constructor(e,t,n,r,s,o,a,l,c,u,h,f,p,g,x,d){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,u,h,f,p,g,x,d)}set(e,t,n,r,s,o,a,l,c,u,h,f,p,g,x,d){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=p,m[7]=g,m[11]=x,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Ir.setFromMatrixColumn(e,0).length(),s=1/Ir.setFromMatrixColumn(e,1).length(),o=1/Ir.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=o*u,p=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+g*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,p=l*h,g=c*u,x=c*h;t[0]=f+x*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,p=l*h,g=c*u,x=c*h;t[0]=f-x*a,t[4]=-o*h,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,p=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=g*c-p,t[8]=f*c+x,t[1]=l*h,t[5]=x*c+f,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=x-f*h,t[8]=g*h+p,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*h+g,t[10]=f-x*h}else if(e.order==="XZY"){let f=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+x,t[5]=o*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=a*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wd,e,Td)}lookAt(e,t,n){let r=this.elements;return gn.subVectors(e,t),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),Ri.crossVectors(n,gn),Ri.lengthSq()===0&&(Math.abs(n.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),Ri.crossVectors(n,gn)),Ri.normalize(),_o.crossVectors(gn,Ri),r[0]=Ri.x,r[4]=_o.x,r[8]=gn.x,r[1]=Ri.y,r[5]=_o.y,r[9]=gn.y,r[2]=Ri.z,r[6]=_o.z,r[10]=gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],p=n[13],g=n[2],x=n[6],d=n[10],m=n[14],T=n[3],A=n[7],v=n[11],I=n[15],C=r[0],R=r[4],M=r[8],y=r[12],_=r[1],b=r[5],P=r[9],L=r[13],N=r[2],W=r[6],X=r[10],Z=r[14],H=r[3],se=r[7],re=r[11],_e=r[15];return s[0]=o*C+a*_+l*N+c*H,s[4]=o*R+a*b+l*W+c*se,s[8]=o*M+a*P+l*X+c*re,s[12]=o*y+a*L+l*Z+c*_e,s[1]=u*C+h*_+f*N+p*H,s[5]=u*R+h*b+f*W+p*se,s[9]=u*M+h*P+f*X+p*re,s[13]=u*y+h*L+f*Z+p*_e,s[2]=g*C+x*_+d*N+m*H,s[6]=g*R+x*b+d*W+m*se,s[10]=g*M+x*P+d*X+m*re,s[14]=g*y+x*L+d*Z+m*_e,s[3]=T*C+A*_+v*N+I*H,s[7]=T*R+A*b+v*W+I*se,s[11]=T*M+A*P+v*X+I*re,s[15]=T*y+A*L+v*Z+I*_e,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],p=e[14],g=e[3],x=e[7],d=e[11],m=e[15];return g*(+s*l*h-r*c*h-s*a*f+n*c*f+r*a*p-n*l*p)+x*(+t*l*p-t*c*f+s*o*f-r*o*p+r*c*u-s*l*u)+d*(+t*c*h-t*a*p-s*o*h+n*o*p+s*a*u-n*c*u)+m*(-r*a*u-t*l*h+t*a*f+r*o*h-n*o*f+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],p=e[11],g=e[12],x=e[13],d=e[14],m=e[15],T=h*d*c-x*f*c+x*l*p-a*d*p-h*l*m+a*f*m,A=g*f*c-u*d*c-g*l*p+o*d*p+u*l*m-o*f*m,v=u*x*c-g*h*c+g*a*p-o*x*p-u*a*m+o*h*m,I=g*h*l-u*x*l-g*a*f+o*x*f+u*a*d-o*h*d,C=t*T+n*A+r*v+s*I;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/C;return e[0]=T*R,e[1]=(x*f*s-h*d*s-x*r*p+n*d*p+h*r*m-n*f*m)*R,e[2]=(a*d*s-x*l*s+x*r*c-n*d*c-a*r*m+n*l*m)*R,e[3]=(h*l*s-a*f*s-h*r*c+n*f*c+a*r*p-n*l*p)*R,e[4]=A*R,e[5]=(u*d*s-g*f*s+g*r*p-t*d*p-u*r*m+t*f*m)*R,e[6]=(g*l*s-o*d*s-g*r*c+t*d*c+o*r*m-t*l*m)*R,e[7]=(o*f*s-u*l*s+u*r*c-t*f*c-o*r*p+t*l*p)*R,e[8]=v*R,e[9]=(g*h*s-u*x*s-g*n*p+t*x*p+u*n*m-t*h*m)*R,e[10]=(o*x*s-g*a*s+g*n*c-t*x*c-o*n*m+t*a*m)*R,e[11]=(u*a*s-o*h*s-u*n*c+t*h*c+o*n*p-t*a*p)*R,e[12]=I*R,e[13]=(u*x*r-g*h*r+g*n*f-t*x*f-u*n*d+t*h*d)*R,e[14]=(g*a*r-o*x*r-g*n*l+t*x*l+o*n*d-t*a*d)*R,e[15]=(o*h*r-u*a*r+u*n*l-t*h*l-o*n*f+t*a*f)*R,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,f=s*c,p=s*u,g=s*h,x=o*u,d=o*h,m=a*h,T=l*c,A=l*u,v=l*h,I=n.x,C=n.y,R=n.z;return r[0]=(1-(x+m))*I,r[1]=(p+v)*I,r[2]=(g-A)*I,r[3]=0,r[4]=(p-v)*C,r[5]=(1-(f+m))*C,r[6]=(d+T)*C,r[7]=0,r[8]=(g+A)*R,r[9]=(d-T)*R,r[10]=(1-(f+x))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Ir.set(r[0],r[1],r[2]).length(),o=Ir.set(r[4],r[5],r[6]).length(),a=Ir.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],zn.copy(this);let c=1/s,u=1/o,h=1/a;return zn.elements[0]*=c,zn.elements[1]*=c,zn.elements[2]*=c,zn.elements[4]*=u,zn.elements[5]*=u,zn.elements[6]*=u,zn.elements[8]*=h,zn.elements[9]*=h,zn.elements[10]*=h,t.setFromRotationMatrix(zn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=Wn){let l=this.elements,c=2*s/(t-e),u=2*s/(n-r),h=(t+e)/(t-e),f=(n+r)/(n-r),p,g;if(a===Wn)p=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===gs)p=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Wn){let l=this.elements,c=1/(t-e),u=1/(n-r),h=1/(o-s),f=(t+e)*c,p=(n+r)*u,g,x;if(a===Wn)g=(o+s)*h,x=-2*h;else if(a===gs)g=s*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ir=new z,zn=new yt,wd=new z(0,0,0),Td=new z(1,1,1),Ri=new z,_o=new z,gn=new z,kh=new yt,Vh=new fi,Xn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return kh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(kh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Vh.setFromEuler(this),this.setFromQuaternion(Vh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xn.DEFAULT_ORDER="XYZ";var ys=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ad=0,Hh=new z,Pr=new fi,oi=new yt,yo=new z,us=new z,Ed=new z,Cd=new fi,Gh=new z(1,0,0),Wh=new z(0,1,0),Xh=new z(0,0,1),qh={type:"added"},Rd={type:"removed"},Lr={type:"childadded",child:null},zl={type:"childremoved",child:null},cn=class i extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=Hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new Xn,n=new fi,r=new z(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new yt},normalMatrix:{value:new He}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ys,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Pr.setFromAxisAngle(e,t),this.quaternion.multiply(Pr),this}rotateOnWorldAxis(e,t){return Pr.setFromAxisAngle(e,t),this.quaternion.premultiply(Pr),this}rotateX(e){return this.rotateOnAxis(Gh,e)}rotateY(e){return this.rotateOnAxis(Wh,e)}rotateZ(e){return this.rotateOnAxis(Xh,e)}translateOnAxis(e,t){return Hh.copy(e).applyQuaternion(this.quaternion),this.position.add(Hh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gh,e)}translateY(e){return this.translateOnAxis(Wh,e)}translateZ(e){return this.translateOnAxis(Xh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?yo.copy(e):yo.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(us,yo,this.up):oi.lookAt(yo,us,this.up),this.quaternion.setFromRotationMatrix(oi),r&&(oi.extractRotation(r.matrixWorld),Pr.setFromRotationMatrix(oi),this.quaternion.premultiply(Pr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(qh),Lr.child=e,this.dispatchEvent(Lr),Lr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Rd),zl.child=e,this.dispatchEvent(zl),zl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(qh),Lr.child=e,this.dispatchEvent(Lr),Lr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,e,Ed),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,Cd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};cn.DEFAULT_UP=new z(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var kn=new z,ai=new z,kl=new z,li=new z,Dr=new z,Ur=new z,Yh=new z,Vl=new z,Hl=new z,Gl=new z,Wl=new Tt,Xl=new Tt,ql=new Tt,Li=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),kn.subVectors(e,t),r.cross(kn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){kn.subVectors(r,t),ai.subVectors(n,t),kl.subVectors(e,t);let o=kn.dot(kn),a=kn.dot(ai),l=kn.dot(kl),c=ai.dot(ai),u=ai.dot(kl),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;let f=1/h,p=(c*l-a*u)*f,g=(o*u-a*l)*f;return s.set(1-p-g,g,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,li.x),l.addScaledVector(o,li.y),l.addScaledVector(a,li.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return Wl.setScalar(0),Xl.setScalar(0),ql.setScalar(0),Wl.fromBufferAttribute(e,t),Xl.fromBufferAttribute(e,n),ql.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Wl,s.x),o.addScaledVector(Xl,s.y),o.addScaledVector(ql,s.z),o}static isFrontFacing(e,t,n,r){return kn.subVectors(n,t),ai.subVectors(e,t),kn.cross(ai).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return kn.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),kn.cross(ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;Dr.subVectors(r,n),Ur.subVectors(s,n),Vl.subVectors(e,n);let l=Dr.dot(Vl),c=Ur.dot(Vl);if(l<=0&&c<=0)return t.copy(n);Hl.subVectors(e,r);let u=Dr.dot(Hl),h=Ur.dot(Hl);if(u>=0&&h<=u)return t.copy(r);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Dr,o);Gl.subVectors(e,s);let p=Dr.dot(Gl),g=Ur.dot(Gl);if(g>=0&&p<=g)return t.copy(s);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Ur,a);let d=u*g-p*h;if(d<=0&&h-u>=0&&p-g>=0)return Yh.subVectors(s,r),a=(h-u)/(h-u+(p-g)),t.copy(r).addScaledVector(Yh,a);let m=1/(d+x+f);return o=x*m,a=f*m,t.copy(n).addScaledVector(Dr,o).addScaledVector(Ur,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ku={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},vo={h:0,s:0,l:0};function Yl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_n){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=ht.workingColorSpace){if(e=yd(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Yl(o,s,e+1/3),this.g=Yl(o,s,e),this.b=Yl(o,s,e-1/3)}return ht.toWorkingColorSpace(this,r),this}setStyle(e,t=_n){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_n){let n=Ku[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ci(e.r),this.g=ci(e.g),this.b=ci(e.b),this}copyLinearToSRGB(e){return this.r=Br(e.r),this.g=Br(e.g),this.b=Br(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_n){return ht.fromWorkingColorSpace(Qt.copy(this),e),Math.round(je(Qt.r*255,0,255))*65536+Math.round(je(Qt.g*255,0,255))*256+Math.round(je(Qt.b*255,0,255))}getHexString(e=_n){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.fromWorkingColorSpace(Qt.copy(this),t);let n=Qt.r,r=Qt.g,s=Qt.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-n)/h+2;break;case s:l=(n-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ht.workingColorSpace){return ht.fromWorkingColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=_n){ht.fromWorkingColorSpace(Qt.copy(this),e);let t=Qt.r,n=Qt.g,r=Qt.b;return e!==_n?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Ii),this.setHSL(Ii.h+e,Ii.s+t,Ii.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ii),e.getHSL(vo);let n=Il(Ii.h,vo.h,t),r=Il(Ii.s,vo.s,t),s=Il(Ii.l,vo.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qt=new Ke;Ke.NAMES=Ku;var Id=0,di=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=Hs(),this.name="",this.type="Material",this.blending=ir,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fo,this.blendDst=Oo,this.blendEquation=Ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tr,this.stencilZFail=tr,this.stencilZPass=tr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ir&&(n.blending=this.blending),this.side!==hi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Fo&&(n.blendSrc=this.blendSrc),this.blendDst!==Oo&&(n.blendDst=this.blendDst),this.blendEquation!==Ui&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==rr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==tr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==tr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==tr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},vs=class extends di{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=uc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ot=new z,Mo=new pt,Dt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=nc,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Mo.fromBufferAttribute(this,t),Mo.applyMatrix3(e),this.setXY(t,Mo.x,Mo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ls(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=on(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ls(t,this.array)),t}setX(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ls(t,this.array)),t}setY(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ls(t,this.array)),t}setZ(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ls(t,this.array)),t}setW(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=on(t,this.array),n=on(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=on(t,this.array),n=on(n,this.array),r=on(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=on(t,this.array),n=on(n,this.array),r=on(r,this.array),s=on(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==nc&&(e.usage=this.usage),e}};var Ms=class extends Dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var bs=class extends Dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var mt=class extends Dt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Pd=0,wn=new yt,Zl=new cn,Nr=new z,xn=new Ni,fs=new Ni,Gt=new z,Ut=class i extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=Hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Tc(e)?bs:Ms)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new He().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,n){return wn.makeTranslation(e,t,n),this.applyMatrix4(wn),this}scale(e,t,n){return wn.makeScale(e,t,n),this.applyMatrix4(wn),this}lookAt(e){return Zl.lookAt(e),Zl.updateMatrix(),this.applyMatrix4(Zl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Nr).negate(),this.translate(Nr.x,Nr.y,Nr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new mt(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];xn.setFromBufferAttribute(s),this.morphTargetsRelative?(Gt.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(Gt),Gt.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Gt)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];fs.setFromBufferAttribute(a),this.morphTargetsRelative?(Gt.addVectors(xn.min,fs.min),xn.expandByPoint(Gt),Gt.addVectors(xn.max,fs.max),xn.expandByPoint(Gt)):(xn.expandByPoint(fs.min),xn.expandByPoint(fs.max))}xn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Gt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Gt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Gt.fromBufferAttribute(a,c),l&&(Nr.fromBufferAttribute(e,c),Gt.add(Nr)),r=Math.max(r,n.distanceToSquared(Gt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Dt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let M=0;M<n.count;M++)a[M]=new z,l[M]=new z;let c=new z,u=new z,h=new z,f=new pt,p=new pt,g=new pt,x=new z,d=new z;function m(M,y,_){c.fromBufferAttribute(n,M),u.fromBufferAttribute(n,y),h.fromBufferAttribute(n,_),f.fromBufferAttribute(s,M),p.fromBufferAttribute(s,y),g.fromBufferAttribute(s,_),u.sub(c),h.sub(c),p.sub(f),g.sub(f);let b=1/(p.x*g.y-g.x*p.y);isFinite(b)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(b),d.copy(h).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(b),a[M].add(x),a[y].add(x),a[_].add(x),l[M].add(d),l[y].add(d),l[_].add(d))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let M=0,y=T.length;M<y;++M){let _=T[M],b=_.start,P=_.count;for(let L=b,N=b+P;L<N;L+=3)m(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let A=new z,v=new z,I=new z,C=new z;function R(M){I.fromBufferAttribute(r,M),C.copy(I);let y=a[M];A.copy(y),A.sub(I.multiplyScalar(I.dot(y))).normalize(),v.crossVectors(C,y);let b=v.dot(l[M])<0?-1:1;o.setXYZW(M,A.x,A.y,A.z,b)}for(let M=0,y=T.length;M<y;++M){let _=T[M],b=_.start,P=_.count;for(let L=b,N=b+P;L<N;L+=3)R(e.getX(L+0)),R(e.getX(L+1)),R(e.getX(L+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let r=new z,s=new z,o=new z,a=new z,l=new z,c=new z,u=new z,h=new z;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),x=e.getX(f+1),d=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,d),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,d),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Gt.fromBufferAttribute(e,t),Gt.normalize(),e.setXYZ(t,Gt.x,Gt.y,Gt.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),p=0,g=0;for(let x=0,d=l.length;x<d;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*u;for(let m=0;m<u;m++)f[g++]=c[p++]}return new Dt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],p=e(f,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],h=s[c];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zh=new yt,Qi=new kr,bo=new Fi,Jh=new z,So=new z,wo=new z,To=new z,Jl=new z,Ao=new z,$h=new z,Eo=new z,Wt=class extends cn{constructor(e=new Ut,t=new vs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Ao.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],h=s[l];u!==0&&(Jl.fromBufferAttribute(h,e),o?Ao.addScaledVector(Jl,u):Ao.addScaledVector(Jl.sub(t),u))}t.add(Ao)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),bo.copy(n.boundingSphere),bo.applyMatrix4(s),Qi.copy(e.ray).recast(e.near),!(bo.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(bo,Jh)===null||Qi.origin.distanceToSquared(Jh)>(e.far-e.near)**2))&&(Zh.copy(s).invert(),Qi.copy(e.ray).applyMatrix4(Zh),!(n.boundingBox!==null&&Qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Qi)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let d=f[g],m=o[d.materialIndex],T=Math.max(d.start,p.start),A=Math.min(a.count,Math.min(d.start+d.count,p.start+p.count));for(let v=T,I=A;v<I;v+=3){let C=a.getX(v),R=a.getX(v+1),M=a.getX(v+2);r=Co(this,m,e,n,c,u,h,C,R,M),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=d.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let d=g,m=x;d<m;d+=3){let T=a.getX(d),A=a.getX(d+1),v=a.getX(d+2);r=Co(this,o,e,n,c,u,h,T,A,v),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let d=f[g],m=o[d.materialIndex],T=Math.max(d.start,p.start),A=Math.min(l.count,Math.min(d.start+d.count,p.start+p.count));for(let v=T,I=A;v<I;v+=3){let C=v,R=v+1,M=v+2;r=Co(this,m,e,n,c,u,h,C,R,M),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=d.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let d=g,m=x;d<m;d+=3){let T=d,A=d+1,v=d+2;r=Co(this,o,e,n,c,u,h,T,A,v),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}};function Ld(i,e,t,n,r,s,o,a){let l;if(e.side===Jt?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===hi,a),l===null)return null;Eo.copy(a),Eo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Eo);return c<t.near||c>t.far?null:{distance:c,point:Eo.clone(),object:i}}function Co(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,So),i.getVertexPosition(l,wo),i.getVertexPosition(c,To);let u=Ld(i,e,t,n,So,wo,To,$h);if(u){let h=new z;Li.getBarycoord($h,So,wo,To,h),r&&(u.uv=Li.getInterpolatedAttribute(r,a,l,c,h,new pt)),s&&(u.uv1=Li.getInterpolatedAttribute(s,a,l,c,h,new pt)),o&&(u.normal=Li.getInterpolatedAttribute(o,a,l,c,h,new z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new z,materialIndex:0};Li.getNormal(So,wo,To,f.normal),u.face=f,u.barycoord=h}return u}var qn=class i extends Ut{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,p=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(u,3)),this.setAttribute("uv",new mt(h,2));function g(x,d,m,T,A,v,I,C,R,M,y){let _=v/R,b=I/M,P=v/2,L=I/2,N=C/2,W=R+1,X=M+1,Z=0,H=0,se=new z;for(let re=0;re<X;re++){let _e=re*b-L;for(let he=0;he<W;he++){let ze=he*_-P;se[x]=ze*T,se[d]=_e*A,se[m]=N,c.push(se.x,se.y,se.z),se[x]=0,se[d]=0,se[m]=C>0?1:-1,u.push(se.x,se.y,se.z),h.push(he/R),h.push(1-re/M),Z+=1}}for(let re=0;re<M;re++)for(let _e=0;_e<R;_e++){let he=f+_e+W*re,ze=f+_e+W*(re+1),q=f+(_e+1)+W*(re+1),te=f+(_e+1)+W*re;l.push(he,ze,te),l.push(ze,q,te),H+=6}a.addGroup(p,H,y),p+=H,f+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function pr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function en(i){let e={};for(let t=0;t<i.length;t++){let n=pr(i[t]);for(let r in n)e[r]=n[r]}return e}function Dd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ac(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var $a={clone:pr,merge:en},Ud=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zt=class extends di{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ud,this.fragmentShader=Nd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pr(e.uniforms),this.uniformsGroups=Dd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ss=class extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=Wn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Pi=new z,Kh=new pt,jh=new pt,Bt=class extends Ss{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Vo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Rl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vo*2*Math.atan(Math.tan(Rl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z)}getViewSize(e,t){return this.getViewBounds(e,Kh,jh),t.subVectors(jh,Kh)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Rl*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Fr=-90,Or=1,Xo=class extends cn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Bt(Fr,Or,e,t);r.layers=this.layers,this.add(r);let s=new Bt(Fr,Or,e,t);s.layers=this.layers,this.add(s);let o=new Bt(Fr,Or,e,t);o.layers=this.layers,this.add(o);let a=new Bt(Fr,Or,e,t);a.layers=this.layers,this.add(a);let l=new Bt(Fr,Or,e,t);l.layers=this.layers,this.add(l);let c=new Bt(Fr,Or,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===gs)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(h,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ws=class extends an{constructor(e,t,n,r,s,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:hr,super(e,t,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},qo=class extends ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ws(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Vn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new qn(5,5,5),s=new Zt({name:"CubemapFromEquirect",uniforms:pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jt,blending:mi});s.uniforms.tEquirect.value=t;let o=new Wt(r,s),a=t.minFilter;return t.minFilter===zi&&(t.minFilter=Vn),new Xo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}};var Ts=class extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var $l=new z,Fd=new z,Od=new He,Tn=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=$l.subVectors(n,t).cross(Fd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta($l),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Od.getNormalMatrix(e),r=this.coplanarPoint($l).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},er=new Fi,Ro=new z,As=class{constructor(e=new Tn,t=new Tn,n=new Tn,r=new Tn,s=new Tn,o=new Tn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Wn){let n=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],u=r[5],h=r[6],f=r[7],p=r[8],g=r[9],x=r[10],d=r[11],m=r[12],T=r[13],A=r[14],v=r[15];if(n[0].setComponents(l-s,f-c,d-p,v-m).normalize(),n[1].setComponents(l+s,f+c,d+p,v+m).normalize(),n[2].setComponents(l+o,f+u,d+g,v+T).normalize(),n[3].setComponents(l-o,f-u,d-g,v-T).normalize(),n[4].setComponents(l-a,f-h,d-x,v-A).normalize(),t===Wn)n[5].setComponents(l+a,f+h,d+x,v+A).normalize();else if(t===gs)n[5].setComponents(a,h,x,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),er.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),er.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(er)}intersectsSprite(e){return er.center.set(0,0,0),er.radius=.7071067811865476,er.applyMatrix4(e.matrixWorld),this.intersectsSphere(er)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ro.x=r.normal.x>0?e.max.x:e.min.x,Ro.y=r.normal.y>0?e.max.y:e.min.y,Ro.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ro)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Vr=class extends di{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Yo=new z,Zo=new z,Qh=new yt,ds=new kr,Io=new Fi,Kl=new z,eu=new z,Jo=class extends cn{constructor(e=new Ut,t=new Vr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Yo.fromBufferAttribute(t,r-1),Zo.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Yo.distanceTo(Zo);e.setAttribute("lineDistance",new mt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Io.copy(n.boundingSphere),Io.applyMatrix4(r),Io.radius+=s,e.ray.intersectsSphere(Io)===!1)return;Qh.copy(r).invert(),ds.copy(e.ray).applyMatrix4(Qh);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=p,d=g-1;x<d;x+=c){let m=u.getX(x),T=u.getX(x+1),A=Po(this,e,ds,l,m,T);A&&t.push(A)}if(this.isLineLoop){let x=u.getX(g-1),d=u.getX(p),m=Po(this,e,ds,l,x,d);m&&t.push(m)}}else{let p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=p,d=g-1;x<d;x+=c){let m=Po(this,e,ds,l,x,x+1);m&&t.push(m)}if(this.isLineLoop){let x=Po(this,e,ds,l,g-1,p);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Po(i,e,t,n,r,s){let o=i.geometry.attributes.position;if(Yo.fromBufferAttribute(o,r),Zo.fromBufferAttribute(o,s),t.distanceSqToSegment(Yo,Zo,Kl,eu)>n)return;Kl.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Kl);if(!(l<e.near||l>e.far))return{distance:l,point:eu.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}var tu=new z,nu=new z,Es=class extends Jo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)tu.fromBufferAttribute(t,r),nu.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+tu.distanceTo(nu);e.setAttribute("lineDistance",new mt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Hr=class extends di{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},iu=new yt,ic=new kr,Lo=new Fi,Do=new z,Cs=class extends cn{constructor(e=new Ut,t=new Hr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Lo.copy(n.boundingSphere),Lo.applyMatrix4(r),Lo.radius+=s,e.ray.intersectsSphere(Lo)===!1)return;iu.copy(r).invert(),ic.copy(e.ray).applyMatrix4(iu);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=f,x=p;g<x;g++){let d=c.getX(g);Do.fromBufferAttribute(h,d),ru(Do,d,l,r,e,t,this)}}else{let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=f,x=p;g<x;g++)Do.fromBufferAttribute(h,g),ru(Do,g,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function ru(i,e,t,n,r,s,o){let a=ic.distanceSqToPoint(i);if(a<t){let l=new z;ic.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var pi=class extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}};var ar=class extends an{constructor(e,t,n,r,s,o,a,l,c,u=nr){if(u!==nr&&u!==sr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===nr&&(n=Vi),n===void 0&&u===sr&&(n=fr),super(null,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:An,this.minFilter=l!==void 0?l:An,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var Rs=class i extends Ut{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new z,u=new pt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let p=n+h/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new mt(o,3)),this.setAttribute("normal",new mt(a,3)),this.setAttribute("uv",new mt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Is=class i extends Ut{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],f=[],p=[],g=0,x=[],d=n/2,m=0;T(),o===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(u),this.setAttribute("position",new mt(h,3)),this.setAttribute("normal",new mt(f,3)),this.setAttribute("uv",new mt(p,2));function T(){let v=new z,I=new z,C=0,R=(t-e)/n;for(let M=0;M<=s;M++){let y=[],_=M/s,b=_*(t-e)+e;for(let P=0;P<=r;P++){let L=P/r,N=L*l+a,W=Math.sin(N),X=Math.cos(N);I.x=b*W,I.y=-_*n+d,I.z=b*X,h.push(I.x,I.y,I.z),v.set(W,R,X).normalize(),f.push(v.x,v.y,v.z),p.push(L,1-_),y.push(g++)}x.push(y)}for(let M=0;M<r;M++)for(let y=0;y<s;y++){let _=x[y][M],b=x[y+1][M],P=x[y+1][M+1],L=x[y][M+1];(e>0||y!==0)&&(u.push(_,b,L),C+=3),(t>0||y!==s-1)&&(u.push(b,P,L),C+=3)}c.addGroup(m,C,0),m+=C}function A(v){let I=g,C=new pt,R=new z,M=0,y=v===!0?e:t,_=v===!0?1:-1;for(let P=1;P<=r;P++)h.push(0,d*_,0),f.push(0,_,0),p.push(.5,.5),g++;let b=g;for(let P=0;P<=r;P++){let N=P/r*l+a,W=Math.cos(N),X=Math.sin(N);R.x=y*X,R.y=d*_,R.z=y*W,h.push(R.x,R.y,R.z),f.push(0,_,0),C.x=W*.5+.5,C.y=X*.5*_+.5,p.push(C.x,C.y),g++}for(let P=0;P<r;P++){let L=I+P,N=b+P;v===!0?u.push(N,N+1,L):u.push(N+1,N,L),M+=3}c.addGroup(m,M,v===!0?1:2),m+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ps=class i extends Ut{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,h=e/a,f=t/l,p=[],g=[],x=[],d=[];for(let m=0;m<u;m++){let T=m*f-o;for(let A=0;A<c;A++){let v=A*h-s;g.push(v,-T,0),x.push(0,0,1),d.push(A/a),d.push(1-m/l)}}for(let m=0;m<l;m++)for(let T=0;T<a;T++){let A=T+c*m,v=T+c*(m+1),I=T+1+c*(m+1),C=T+1+c*m;p.push(A,v,C),p.push(v,I,C)}this.setIndex(p),this.setAttribute("position",new mt(g,3)),this.setAttribute("normal",new mt(x,3)),this.setAttribute("uv",new mt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var lr=class i extends Ut{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new z,f=new z,p=[],g=[],x=[],d=[];for(let m=0;m<=n;m++){let T=[],A=m/n,v=0;m===0&&o===0?v=.5/t:m===n&&l===Math.PI&&(v=-.5/t);for(let I=0;I<=t;I++){let C=I/t;h.x=-e*Math.cos(r+C*s)*Math.sin(o+A*a),h.y=e*Math.cos(o+A*a),h.z=e*Math.sin(r+C*s)*Math.sin(o+A*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),d.push(C+v,1-A),T.push(c++)}u.push(T)}for(let m=0;m<n;m++)for(let T=0;T<t;T++){let A=u[m][T+1],v=u[m][T],I=u[m+1][T],C=u[m+1][T+1];(m!==0||o>0)&&p.push(A,v,C),(m!==n-1||l<Math.PI)&&p.push(v,I,C)}this.setIndex(p),this.setAttribute("position",new mt(g,3)),this.setAttribute("normal",new mt(x,3)),this.setAttribute("uv",new mt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ls=class i extends Ut{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],l=[],c=[],u=new z,h=new z,f=new z;for(let p=0;p<=n;p++)for(let g=0;g<=r;g++){let x=g/r*s,d=p/n*Math.PI*2;h.x=(e+t*Math.cos(d))*Math.cos(x),h.y=(e+t*Math.cos(d))*Math.sin(x),h.z=t*Math.sin(d),a.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(g/r),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=r;g++){let x=(r+1)*p+g-1,d=(r+1)*(p-1)+g-1,m=(r+1)*(p-1)+g,T=(r+1)*p+g;o.push(x,d,T),o.push(d,m,T)}this.setIndex(o),this.setAttribute("position",new mt(a,3)),this.setAttribute("normal",new mt(l,3)),this.setAttribute("uv",new mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Gr=class extends di{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},$o=class extends di{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Uo(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Bd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var cr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];e:{t:{let o;n:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break t}o=t.length;break n}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ko=class extends cr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jl,endingEnd:jl}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ql:s=e,a=2*t-n;break;case ec:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ql:o=e,l=2*n-t;break;case ec:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(r-t),x=g*g,d=x*g,m=-f*d+2*f*x-f*g,T=(1+f)*d+(-1.5-2*f)*x+(-.5+f)*g+1,A=(-1-p)*d+(1.5+p)*x+.5*g,v=p*d-p*x;for(let I=0;I!==a;++I)s[I]=m*o[u+I]+T*o[c+I]+A*o[l+I]+v*o[h+I];return s}},jo=class extends cr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(r-t),h=1-u;for(let f=0;f!==a;++f)s[f]=o[c+f]*h+o[l+f]*u;return s}},Qo=class extends cr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},En=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Uo(t,this.TimeBufferType),this.values=Uo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Uo(e.times,Array),values:Uo(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ko(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ps:t=this.InterpolantFactoryMethodDiscrete;break;case ko:t=this.InterpolantFactoryMethodLinear;break;case No:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ps;case this.InterpolantFactoryMethodLinear:return ko;case this.InterpolantFactoryMethodSmooth:return No}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&Bd(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===No,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let h=a*n,f=h-n,p=h+n;for(let g=0;g!==n;++g){let x=t[h+g];if(x!==t[f+g]||x!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let p=0;p!==n;++p)t[f+p]=t[h+p]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=ko;var Oi=class extends En{constructor(e,t,n){super(e,t,n)}};Oi.prototype.ValueTypeName="bool";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=ps;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var ea=class extends En{};ea.prototype.ValueTypeName="color";var ta=class extends En{};ta.prototype.ValueTypeName="number";var na=class extends cr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)fi.slerpFlat(s,0,o,c-a,o,c,l);return s}},Ds=class extends En{InterpolantFactoryMethodLinear(e){return new na(this.times,this.values,this.getValueSize(),e)}};Ds.prototype.ValueTypeName="quaternion";Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends En{constructor(e,t,n){super(e,t,n)}};Bi.prototype.ValueTypeName="string";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=ps;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var ia=class extends En{};ia.prototype.ValueTypeName="vector";var rc={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},ra=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let p=c[h],g=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null}}},ju=new ra,Wr=class{constructor(e){this.manager=e!==void 0?e:ju,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Wr.DEFAULT_MATERIAL_NAME="__DEFAULT";var sa=class extends Wr{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=rc.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;let a=zr("img");function l(){u(),rc.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(h){u(),r&&r(h),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}};var Us=class extends Wr{constructor(e){super(e)}load(e,t,n,r){let s=new an,o=new sa(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}};var oa=class extends Ss{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var aa=class extends Bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var Ec="\\[\\]\\.:\\/",zd=new RegExp("["+Ec+"]","g"),Cc="[^"+Ec+"]",kd="[^"+Ec.replace("\\.","")+"]",Vd=/((?:WC+[\/:])*)/.source.replace("WC",Cc),Hd=/(WCOD+)?/.source.replace("WCOD",kd),Gd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cc),Wd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cc),Xd=new RegExp("^"+Vd+Hd+Gd+Wd+"$"),qd=["material","materials","bones","map"],sc=class{constructor(e,t,n){let r=n||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(zd,"")}static parseTrackName(e){let t=Xd.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);qd.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=sc;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jx=new Float32Array(1);function Rc(i,e,t,n){let r=Yd(n);switch(t){case gc:return i*e;case _c:return i*e;case yc:return i*e*2;case vc:return i*e/r.components*r.byteLength;case Ma:return i*e/r.components*r.byteLength;case Mc:return i*e*2/r.components*r.byteLength;case ba:return i*e*2/r.components*r.byteLength;case xc:return i*e*3/r.components*r.byteLength;case Cn:return i*e*4/r.components*r.byteLength;case Sa:return i*e*4/r.components*r.byteLength;case Os:case Bs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case zs:case ks:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ta:case Ea:return Math.max(i,16)*Math.max(e,8)/4;case wa:case Aa:return Math.max(i,8)*Math.max(e,8)/2;case Ca:case Ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case La:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Da:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ua:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Na:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Fa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Oa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ba:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case za:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ka:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Va:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ha:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ga:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Wa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Vs:case Xa:case qa:return Math.ceil(i/4)*Math.ceil(e/4)*16;case bc:case Ya:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Za:case Ja:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Yd(i){switch(i){case Zn:case dc:return{byteLength:1,components:1};case ki:case pc:case Hi:return{byteLength:2,components:1};case ya:case va:return{byteLength:2,components:4};case Vi:case _a:case Jn:return{byteLength:4,components:1};case mc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="172");/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Sf(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function tp(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<h.length;p++){let g=h[f],x=h[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,h[f]=x)}h.length=f+1;for(let p=0,g=h.length;p<g;p++){let x=h[p];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var np=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ip=`#ifdef USE_ALPHAHASH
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
#endif`,rp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,op=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ap=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lp=`#ifdef USE_AOMAP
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
#endif`,cp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hp=`#ifdef USE_BATCHING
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
#endif`,up=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mp=`#ifdef USE_IRIDESCENCE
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
#endif`,gp=`#ifdef USE_BUMPMAP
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
#endif`,xp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Sp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,wp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Tp=`#define PI 3.141592653589793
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
} // validated`,Ap=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ep=`vec3 transformedNormal = objectNormal;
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
#endif`,Cp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ip=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Up=`#ifdef USE_ENVMAP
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
#endif`,Np=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Fp=`#ifdef USE_ENVMAP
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
#endif`,Op=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bp=`#ifdef USE_ENVMAP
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
#endif`,zp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gp=`#ifdef USE_GRADIENTMAP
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
}`,Wp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yp=`uniform bool receiveShadow;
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
#endif`,Zp=`#ifdef USE_ENVMAP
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
#endif`,Jp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qp=`PhysicalMaterial material;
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
#endif`,em=`struct PhysicalMaterial {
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
}`,tm=`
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
#endif`,nm=`#if defined( RE_IndirectDiffuse )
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
#endif`,im=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,om=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,am=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,um=`#if defined( USE_POINTS_UV )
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
#endif`,fm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,gm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xm=`#ifdef USE_MORPHTARGETS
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
#endif`,_m=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ym=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wm=`#ifdef USE_NORMALMAP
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
#endif`,Tm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Am=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Em=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Im=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Um=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Nm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Om=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,km=`float getShadowMask() {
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
}`,Vm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hm=`#ifdef USE_SKINNING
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
#endif`,Gm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wm=`#ifdef USE_SKINNING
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
#endif`,Xm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ym=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jm=`#ifdef USE_TRANSMISSION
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
#endif`,$m=`#ifdef USE_TRANSMISSION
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
#endif`,Km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,t0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,n0=`uniform sampler2D t2D;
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
}`,i0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,s0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a0=`#include <common>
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
}`,l0=`#if DEPTH_PACKING == 3200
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
}`,c0=`#define DISTANCE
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
}`,h0=`#define DISTANCE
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
}`,u0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,f0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d0=`uniform float scale;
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
}`,p0=`uniform vec3 diffuse;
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
}`,m0=`#include <common>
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
}`,g0=`uniform vec3 diffuse;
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
}`,x0=`#define LAMBERT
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
}`,_0=`#define LAMBERT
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
}`,y0=`#define MATCAP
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
}`,v0=`#define MATCAP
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
}`,M0=`#define NORMAL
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
}`,b0=`#define NORMAL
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
}`,S0=`#define PHONG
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
}`,w0=`#define PHONG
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
}`,T0=`#define STANDARD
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
}`,A0=`#define STANDARD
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
}`,E0=`#define TOON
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
}`,C0=`#define TOON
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
}`,R0=`uniform float size;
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
}`,I0=`uniform vec3 diffuse;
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
}`,P0=`#include <common>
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
}`,L0=`uniform vec3 color;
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
}`,D0=`uniform float rotation;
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
}`,U0=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:np,alphahash_pars_fragment:ip,alphamap_fragment:rp,alphamap_pars_fragment:sp,alphatest_fragment:op,alphatest_pars_fragment:ap,aomap_fragment:lp,aomap_pars_fragment:cp,batching_pars_vertex:hp,batching_vertex:up,begin_vertex:fp,beginnormal_vertex:dp,bsdfs:pp,iridescence_fragment:mp,bumpmap_pars_fragment:gp,clipping_planes_fragment:xp,clipping_planes_pars_fragment:_p,clipping_planes_pars_vertex:yp,clipping_planes_vertex:vp,color_fragment:Mp,color_pars_fragment:bp,color_pars_vertex:Sp,color_vertex:wp,common:Tp,cube_uv_reflection_fragment:Ap,defaultnormal_vertex:Ep,displacementmap_pars_vertex:Cp,displacementmap_vertex:Rp,emissivemap_fragment:Ip,emissivemap_pars_fragment:Pp,colorspace_fragment:Lp,colorspace_pars_fragment:Dp,envmap_fragment:Up,envmap_common_pars_fragment:Np,envmap_pars_fragment:Fp,envmap_pars_vertex:Op,envmap_physical_pars_fragment:Zp,envmap_vertex:Bp,fog_vertex:zp,fog_pars_vertex:kp,fog_fragment:Vp,fog_pars_fragment:Hp,gradientmap_pars_fragment:Gp,lightmap_pars_fragment:Wp,lights_lambert_fragment:Xp,lights_lambert_pars_fragment:qp,lights_pars_begin:Yp,lights_toon_fragment:Jp,lights_toon_pars_fragment:$p,lights_phong_fragment:Kp,lights_phong_pars_fragment:jp,lights_physical_fragment:Qp,lights_physical_pars_fragment:em,lights_fragment_begin:tm,lights_fragment_maps:nm,lights_fragment_end:im,logdepthbuf_fragment:rm,logdepthbuf_pars_fragment:sm,logdepthbuf_pars_vertex:om,logdepthbuf_vertex:am,map_fragment:lm,map_pars_fragment:cm,map_particle_fragment:hm,map_particle_pars_fragment:um,metalnessmap_fragment:fm,metalnessmap_pars_fragment:dm,morphinstance_vertex:pm,morphcolor_vertex:mm,morphnormal_vertex:gm,morphtarget_pars_vertex:xm,morphtarget_vertex:_m,normal_fragment_begin:ym,normal_fragment_maps:vm,normal_pars_fragment:Mm,normal_pars_vertex:bm,normal_vertex:Sm,normalmap_pars_fragment:wm,clearcoat_normal_fragment_begin:Tm,clearcoat_normal_fragment_maps:Am,clearcoat_pars_fragment:Em,iridescence_pars_fragment:Cm,opaque_fragment:Rm,packing:Im,premultiplied_alpha_fragment:Pm,project_vertex:Lm,dithering_fragment:Dm,dithering_pars_fragment:Um,roughnessmap_fragment:Nm,roughnessmap_pars_fragment:Fm,shadowmap_pars_fragment:Om,shadowmap_pars_vertex:Bm,shadowmap_vertex:zm,shadowmask_pars_fragment:km,skinbase_vertex:Vm,skinning_pars_vertex:Hm,skinning_vertex:Gm,skinnormal_vertex:Wm,specularmap_fragment:Xm,specularmap_pars_fragment:qm,tonemapping_fragment:Ym,tonemapping_pars_fragment:Zm,transmission_fragment:Jm,transmission_pars_fragment:$m,uv_pars_fragment:Km,uv_pars_vertex:jm,uv_vertex:Qm,worldpos_vertex:e0,background_vert:t0,background_frag:n0,backgroundCube_vert:i0,backgroundCube_frag:r0,cube_vert:s0,cube_frag:o0,depth_vert:a0,depth_frag:l0,distanceRGBA_vert:c0,distanceRGBA_frag:h0,equirect_vert:u0,equirect_frag:f0,linedashed_vert:d0,linedashed_frag:p0,meshbasic_vert:m0,meshbasic_frag:g0,meshlambert_vert:x0,meshlambert_frag:_0,meshmatcap_vert:y0,meshmatcap_frag:v0,meshnormal_vert:M0,meshnormal_frag:b0,meshphong_vert:S0,meshphong_frag:w0,meshphysical_vert:T0,meshphysical_frag:A0,meshtoon_vert:E0,meshtoon_frag:C0,points_vert:R0,points_frag:I0,shadow_vert:P0,shadow_frag:L0,sprite_vert:D0,sprite_frag:U0},ce={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},$n={basic:{uniforms:en([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:en([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Ke(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:en([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:en([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:en([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new Ke(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:en([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:en([ce.points,ce.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:en([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:en([ce.common,ce.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:en([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:en([ce.sprite,ce.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:en([ce.common,ce.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:en([ce.lights,ce.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};$n.physical={uniforms:en([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var Ka={r:0,b:0,g:0},mr=new Xn,N0=new yt;function F0(i,e,t,n,r,s,o){let a=new Ke(0),l=s===!0?0:1,c,u,h=null,f=0,p=null;function g(A){let v=A.isScene===!0?A.background:null;return v&&v.isTexture&&(v=(A.backgroundBlurriness>0?t:e).get(v)),v}function x(A){let v=!1,I=g(A);I===null?m(a,l):I&&I.isColor&&(m(I,1),v=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function d(A,v){let I=g(v);I&&(I.isCubeTexture||I.mapping===Ns)?(u===void 0&&(u=new Wt(new qn(1,1,1),new Zt({name:"BackgroundCubeMaterial",uniforms:pr($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,R,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),mr.copy(v.backgroundRotation),mr.x*=-1,mr.y*=-1,mr.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(mr.y*=-1,mr.z*=-1),u.material.uniforms.envMap.value=I,u.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(N0.makeRotationFromEuler(mr)),u.material.toneMapped=ht.getTransfer(I.colorSpace)!==_t,(h!==I||f!==I.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,h=I,f=I.version,p=i.toneMapping),u.layers.enableAll(),A.unshift(u,u.geometry,u.material,0,0,null)):I&&I.isTexture&&(c===void 0&&(c=new Wt(new Ps(2,2),new Zt({name:"BackgroundMaterial",uniforms:pr($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=I,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ht.getTransfer(I.colorSpace)!==_t,I.matrixAutoUpdate===!0&&I.updateMatrix(),c.material.uniforms.uvTransform.value.copy(I.matrix),(h!==I||f!==I.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,h=I,f=I.version,p=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function m(A,v){A.getRGB(Ka,Ac(i)),n.buffers.color.setClear(Ka.r,Ka.g,Ka.b,v,o)}function T(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(A,v=1){a.set(A),l=v,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,m(a,l)},render:x,addToRenderList:d,dispose:T}}function O0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,o=!1;function a(_,b,P,L,N){let W=!1,X=h(L,P,b);s!==X&&(s=X,c(s.object)),W=p(_,L,P,N),W&&g(_,L,P,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,v(_,b,P,L),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function u(_){return i.deleteVertexArray(_)}function h(_,b,P){let L=P.wireframe===!0,N=n[_.id];N===void 0&&(N={},n[_.id]=N);let W=N[b.id];W===void 0&&(W={},N[b.id]=W);let X=W[L];return X===void 0&&(X=f(l()),W[L]=X),X}function f(_){let b=[],P=[],L=[];for(let N=0;N<t;N++)b[N]=0,P[N]=0,L[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:P,attributeDivisors:L,object:_,attributes:{},index:null}}function p(_,b,P,L){let N=s.attributes,W=b.attributes,X=0,Z=P.getAttributes();for(let H in Z)if(Z[H].location>=0){let re=N[H],_e=W[H];if(_e===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(_e=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(_e=_.instanceColor)),re===void 0||re.attribute!==_e||_e&&re.data!==_e.data)return!0;X++}return s.attributesNum!==X||s.index!==L}function g(_,b,P,L){let N={},W=b.attributes,X=0,Z=P.getAttributes();for(let H in Z)if(Z[H].location>=0){let re=W[H];re===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(re=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(re=_.instanceColor));let _e={};_e.attribute=re,re&&re.data&&(_e.data=re.data),N[H]=_e,X++}s.attributes=N,s.attributesNum=X,s.index=L}function x(){let _=s.newAttributes;for(let b=0,P=_.length;b<P;b++)_[b]=0}function d(_){m(_,0)}function m(_,b){let P=s.newAttributes,L=s.enabledAttributes,N=s.attributeDivisors;P[_]=1,L[_]===0&&(i.enableVertexAttribArray(_),L[_]=1),N[_]!==b&&(i.vertexAttribDivisor(_,b),N[_]=b)}function T(){let _=s.newAttributes,b=s.enabledAttributes;for(let P=0,L=b.length;P<L;P++)b[P]!==_[P]&&(i.disableVertexAttribArray(P),b[P]=0)}function A(_,b,P,L,N,W,X){X===!0?i.vertexAttribIPointer(_,b,P,N,W):i.vertexAttribPointer(_,b,P,L,N,W)}function v(_,b,P,L){x();let N=L.attributes,W=P.getAttributes(),X=b.defaultAttributeValues;for(let Z in W){let H=W[Z];if(H.location>=0){let se=N[Z];if(se===void 0&&(Z==="instanceMatrix"&&_.instanceMatrix&&(se=_.instanceMatrix),Z==="instanceColor"&&_.instanceColor&&(se=_.instanceColor)),se!==void 0){let re=se.normalized,_e=se.itemSize,he=e.get(se);if(he===void 0)continue;let ze=he.buffer,q=he.type,te=he.bytesPerElement,Me=q===i.INT||q===i.UNSIGNED_INT||se.gpuType===_a;if(se.isInterleavedBufferAttribute){let ue=se.data,De=ue.stride,Ne=se.offset;if(ue.isInstancedInterleavedBuffer){for(let Je=0;Je<H.locationSize;Je++)m(H.location+Je,ue.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Je=0;Je<H.locationSize;Je++)d(H.location+Je);i.bindBuffer(i.ARRAY_BUFFER,ze);for(let Je=0;Je<H.locationSize;Je++)A(H.location+Je,_e/H.locationSize,q,re,De*te,(Ne+_e/H.locationSize*Je)*te,Me)}else{if(se.isInstancedBufferAttribute){for(let ue=0;ue<H.locationSize;ue++)m(H.location+ue,se.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let ue=0;ue<H.locationSize;ue++)d(H.location+ue);i.bindBuffer(i.ARRAY_BUFFER,ze);for(let ue=0;ue<H.locationSize;ue++)A(H.location+ue,_e/H.locationSize,q,re,_e*te,_e/H.locationSize*ue*te,Me)}}else if(X!==void 0){let re=X[Z];if(re!==void 0)switch(re.length){case 2:i.vertexAttrib2fv(H.location,re);break;case 3:i.vertexAttrib3fv(H.location,re);break;case 4:i.vertexAttrib4fv(H.location,re);break;default:i.vertexAttrib1fv(H.location,re)}}}}T()}function I(){M();for(let _ in n){let b=n[_];for(let P in b){let L=b[P];for(let N in L)u(L[N].object),delete L[N];delete b[P]}delete n[_]}}function C(_){if(n[_.id]===void 0)return;let b=n[_.id];for(let P in b){let L=b[P];for(let N in L)u(L[N].object),delete L[N];delete b[P]}delete n[_.id]}function R(_){for(let b in n){let P=n[b];if(P[_.id]===void 0)continue;let L=P[_.id];for(let N in L)u(L[N].object),delete L[N];delete P[_.id]}}function M(){y(),o=!0,s!==r&&(s=r,c(s.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:M,resetDefaultState:y,dispose:I,releaseStatesOfGeometry:C,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:d,disableUnusedAttributes:T}}function B0(i,e,t){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let p=0;for(let g=0;g<h;g++)p+=u[g];t.update(p,n,1)}function l(c,u,h,f){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],u[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*f[x];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function z0(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(R){return!(R!==Cn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let M=R===Hi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Zn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Jn&&!M)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:T,maxVaryings:A,maxFragmentUniforms:v,vertexTextures:I,maxSamples:C}}function k0(i){let e=this,t=null,n=0,r=!1,s=!1,o=new Tn,a=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||n!==0||r;return r=f,n=h.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,p){let g=h.clippingPlanes,x=h.clipIntersection,d=h.clipShadows,m=i.get(h);if(!r||g===null||g.length===0||s&&!d)s?u(null):c();else{let T=s?0:n,A=T*4,v=m.clippingState||null;l.value=v,v=u(g,f,A,p);for(let I=0;I!==A;++I)v[I]=t[I];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,p,g){let x=h!==null?h.length:0,d=null;if(x!==0){if(d=l.value,g!==!0||d===null){let m=p+x*4,T=f.matrixWorldInverse;a.getNormalMatrix(T),(d===null||d.length<m)&&(d=new Float32Array(m));for(let A=0,v=p;A!==x;++A,v+=4)o.copy(h[A]).applyMatrix4(T,a),o.normal.toArray(d,v),d[v+3]=o.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,d}}function V0(i){let e=new WeakMap;function t(o,a){return a===ma?o.mapping=hr:a===ga&&(o.mapping=ur),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ma||a===ga)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new qo(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var qr=4,Qu=[.125,.215,.35,.446,.526,.582],_r=20,Ic=new oa,ef=new Ke,Pc=null,Lc=0,Dc=0,Uc=!1,xr=(1+Math.sqrt(5))/2,Xr=1/xr,tf=[new z(-xr,Xr,0),new z(xr,Xr,0),new z(-Xr,0,xr),new z(Xr,0,xr),new z(0,xr,-Xr),new z(0,xr,Xr),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],el=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){Pc=this._renderer.getRenderTarget(),Lc=this._renderer.getActiveCubeFace(),Dc=this._renderer.getActiveMipmapLevel(),Uc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Pc,Lc,Dc),this._renderer.xr.enabled=Uc,e.scissorTest=!1,ja(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===hr||e.mapping===ur?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Pc=this._renderer.getRenderTarget(),Lc=this._renderer.getActiveCubeFace(),Dc=this._renderer.getActiveMipmapLevel(),Uc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Vn,minFilter:Vn,generateMipmaps:!1,type:Hi,format:Cn,colorSpace:or,depthBuffer:!1},r=nf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nf(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=H0(s)),this._blurMaterial=G0(s,e,t)}return r}_compileMaterial(e){let t=new Wt(this._lodPlanes[0],e);this._renderer.compile(t,Ic)}_sceneToCubeUV(e,t,n,r){let a=new Bt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(ef),u.toneMapping=gi,u.autoClear=!1;let p=new vs({name:"PMREM.Background",side:Jt,depthWrite:!1,depthTest:!1}),g=new Wt(new qn,p),x=!1,d=e.background;d?d.isColor&&(p.color.copy(d),e.background=null,x=!0):(p.color.copy(ef),x=!0);for(let m=0;m<6;m++){let T=m%3;T===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):T===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let A=this._cubeSize;ja(r,T*A,m>2?A:0,A,A),u.setRenderTarget(r),x&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=d}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===hr||e.mapping===ur;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=sf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=rf());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Wt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;ja(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Ic)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=tf[(r-s-1)%tf.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Wt(this._lodPlanes[r],c),f=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*_r-1),x=s/g,d=isFinite(s)?1+Math.floor(u*x):_r;d>_r&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${_r}`);let m=[],T=0;for(let R=0;R<_r;++R){let M=R/x,y=Math.exp(-M*M/2);m.push(y),R===0?T+=y:R<d&&(T+=2*y)}for(let R=0;R<m.length;R++)m[R]=m[R]/T;f.envMap.value=e.texture,f.samples.value=d,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:A}=this;f.dTheta.value=g,f.mipInt.value=A-n;let v=this._sizeLods[r],I=3*v*(r>A-qr?r-A+qr:0),C=4*(this._cubeSize-v);ja(t,I,C,3*v,2*v),l.setRenderTarget(t),l.render(h,Ic)}};function H0(i){let e=[],t=[],n=[],r=i,s=i-qr+1+Qu.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>i-qr?l=Qu[o-i+qr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,x=3,d=2,m=1,T=new Float32Array(x*g*p),A=new Float32Array(d*g*p),v=new Float32Array(m*g*p);for(let C=0;C<p;C++){let R=C%3*2/3-1,M=C>2?0:-1,y=[R,M,0,R+2/3,M,0,R+2/3,M+1,0,R,M,0,R+2/3,M+1,0,R,M+1,0];T.set(y,x*g*C),A.set(f,d*g*C);let _=[C,C,C,C,C,C];v.set(_,m*g*C)}let I=new Ut;I.setAttribute("position",new Dt(T,x)),I.setAttribute("uv",new Dt(A,d)),I.setAttribute("faceIndex",new Dt(v,m)),e.push(I),r>qr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function nf(i,e,t){let n=new ln(i,e,t);return n.texture.mapping=Ns,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ja(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function G0(i,e,t){let n=new Float32Array(_r),r=new z(0,1,0);return new Zt({name:"SphericalGaussianBlur",defines:{n:_r,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Wc(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function rf(){return new Zt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wc(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function sf(){return new Zt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Wc(){return`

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
	`}function W0(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===ma||l===ga,u=l===hr||l===ur;if(c||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new el(i)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let p=a.image;return c&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new el(i)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function X0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&dr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function q0(i,e,t,n){let r={},s=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete r[f.id];let p=s.get(f);p&&(e.remove(p),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let p in f)e.update(f[p],i.ARRAY_BUFFER)}function c(h){let f=[],p=h.index,g=h.attributes.position,x=0;if(p!==null){let T=p.array;x=p.version;for(let A=0,v=T.length;A<v;A+=3){let I=T[A+0],C=T[A+1],R=T[A+2];f.push(I,C,C,R,R,I)}}else if(g!==void 0){let T=g.array;x=g.version;for(let A=0,v=T.length/3-1;A<v;A+=3){let I=A+0,C=A+1,R=A+2;f.push(I,C,C,R,R,I)}}else return;let d=new(Tc(f)?bs:Ms)(f,1);d.version=x;let m=s.get(h);m&&e.remove(m),s.set(h,d)}function u(h){let f=s.get(h);if(f){let p=h.index;p!==null&&f.version<p.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Y0(i,e,t){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,p){i.drawElements(n,p,s,f*o),t.update(p,n,1)}function c(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,s,f*o,g),t.update(p,n,g))}function u(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,f,0,g);let d=0;for(let m=0;m<g;m++)d+=p[m];t.update(d,n,1)}function h(f,p,g,x){if(g===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<f.length;m++)c(f[m]/o,p[m],x[m]);else{d.multiDrawElementsInstancedWEBGL(n,p,0,s,f,0,x,0,g);let m=0;for(let T=0;T<g;T++)m+=p[T]*x[T];t.update(m,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Z0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function J0(i,e,t){let n=new WeakMap,r=new Tt;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let y=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],A=0;p===!0&&(A=1),g===!0&&(A=2),x===!0&&(A=3);let v=a.attributes.position.count*A,I=1;v>e.maxTextureSize&&(I=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let C=new Float32Array(v*I*4*h),R=new _s(C,v,I,h);R.type=Jn,R.needsUpdate=!0;let M=A*4;for(let _=0;_<h;_++){let b=d[_],P=m[_],L=T[_],N=v*I*4*_;for(let W=0;W<b.count;W++){let X=W*M;p===!0&&(r.fromBufferAttribute(b,W),C[N+X+0]=r.x,C[N+X+1]=r.y,C[N+X+2]=r.z,C[N+X+3]=0),g===!0&&(r.fromBufferAttribute(P,W),C[N+X+4]=r.x,C[N+X+5]=r.y,C[N+X+6]=r.z,C[N+X+7]=0),x===!0&&(r.fromBufferAttribute(L,W),C[N+X+8]=r.x,C[N+X+9]=r.y,C[N+X+10]=r.z,C[N+X+11]=L.itemSize===4?r.w:1)}}f={count:h,texture:R,size:new pt(v,I)},n.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function $0(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return h}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var wf=new an,of=new ar(1,1),Tf=new _s,Af=new Wo,Ef=new ws,af=[],lf=[],cf=new Float32Array(16),hf=new Float32Array(9),uf=new Float32Array(4);function Zr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=af[r];if(s===void 0&&(s=new Float32Array(r),af[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function nl(i,e){let t=lf[e];t===void 0&&(t=new Int32Array(e),lf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function K0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function j0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2fv(this.addr,e),kt(t,e)}}function Q0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;i.uniform3fv(this.addr,e),kt(t,e)}}function eg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4fv(this.addr,e),kt(t,e)}}function tg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,n))return;uf.set(n),i.uniformMatrix2fv(this.addr,!1,uf),kt(t,n)}}function ng(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,n))return;hf.set(n),i.uniformMatrix3fv(this.addr,!1,hf),kt(t,n)}}function ig(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,n))return;cf.set(n),i.uniformMatrix4fv(this.addr,!1,cf),kt(t,n)}}function rg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2iv(this.addr,e),kt(t,e)}}function og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3iv(this.addr,e),kt(t,e)}}function ag(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4iv(this.addr,e),kt(t,e)}}function lg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function cg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2uiv(this.addr,e),kt(t,e)}}function hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3uiv(this.addr,e),kt(t,e)}}function ug(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4uiv(this.addr,e),kt(t,e)}}function fg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(of.compareFunction=Sc,s=of):s=wf,t.setTexture2D(e||s,r)}function dg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Af,r)}function pg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Ef,r)}function mg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Tf,r)}function gg(i){switch(i){case 5126:return K0;case 35664:return j0;case 35665:return Q0;case 35666:return eg;case 35674:return tg;case 35675:return ng;case 35676:return ig;case 5124:case 35670:return rg;case 35667:case 35671:return sg;case 35668:case 35672:return og;case 35669:case 35673:return ag;case 5125:return lg;case 36294:return cg;case 36295:return hg;case 36296:return ug;case 35678:case 36198:case 36298:case 36306:case 35682:return fg;case 35679:case 36299:case 36307:return dg;case 35680:case 36300:case 36308:case 36293:return pg;case 36289:case 36303:case 36311:case 36292:return mg}}function xg(i,e){i.uniform1fv(this.addr,e)}function _g(i,e){let t=Zr(e,this.size,2);i.uniform2fv(this.addr,t)}function yg(i,e){let t=Zr(e,this.size,3);i.uniform3fv(this.addr,t)}function vg(i,e){let t=Zr(e,this.size,4);i.uniform4fv(this.addr,t)}function Mg(i,e){let t=Zr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function bg(i,e){let t=Zr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Sg(i,e){let t=Zr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function wg(i,e){i.uniform1iv(this.addr,e)}function Tg(i,e){i.uniform2iv(this.addr,e)}function Ag(i,e){i.uniform3iv(this.addr,e)}function Eg(i,e){i.uniform4iv(this.addr,e)}function Cg(i,e){i.uniform1uiv(this.addr,e)}function Rg(i,e){i.uniform2uiv(this.addr,e)}function Ig(i,e){i.uniform3uiv(this.addr,e)}function Pg(i,e){i.uniform4uiv(this.addr,e)}function Lg(i,e,t){let n=this.cache,r=e.length,s=nl(t,r);zt(n,s)||(i.uniform1iv(this.addr,s),kt(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||wf,s[o])}function Dg(i,e,t){let n=this.cache,r=e.length,s=nl(t,r);zt(n,s)||(i.uniform1iv(this.addr,s),kt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Af,s[o])}function Ug(i,e,t){let n=this.cache,r=e.length,s=nl(t,r);zt(n,s)||(i.uniform1iv(this.addr,s),kt(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Ef,s[o])}function Ng(i,e,t){let n=this.cache,r=e.length,s=nl(t,r);zt(n,s)||(i.uniform1iv(this.addr,s),kt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Tf,s[o])}function Fg(i){switch(i){case 5126:return xg;case 35664:return _g;case 35665:return yg;case 35666:return vg;case 35674:return Mg;case 35675:return bg;case 35676:return Sg;case 5124:case 35670:return wg;case 35667:case 35671:return Tg;case 35668:case 35672:return Ag;case 35669:case 35673:return Eg;case 5125:return Cg;case 36294:return Rg;case 36295:return Ig;case 36296:return Pg;case 35678:case 36198:case 36298:case 36306:case 35682:return Lg;case 35679:case 36299:case 36307:return Dg;case 35680:case 36300:case 36308:case 36293:return Ug;case 36289:case 36303:case 36311:case 36292:return Ng}}var Fc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=gg(t.type)}},Oc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Fg(t.type)}},Bc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},Nc=/(\w+)(\])?(\[|\.)?/g;function ff(i,e){i.seq.push(e),i.map[e.id]=e}function Og(i,e,t){let n=i.name,r=n.length;for(Nc.lastIndex=0;;){let s=Nc.exec(n),o=Nc.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){ff(t,c===void 0?new Fc(a,i,e):new Oc(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Bc(a),ff(t,h)),t=h}}}var Yr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Og(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function df(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Bg=37297,zg=0;function kg(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var pf=new He;function Vg(i){ht._getMatrix(pf,ht.workingColorSpace,i);let e=`mat3( ${pf.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(i)){case ms:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function mf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+kg(i.getShaderSource(e),o)}else return r}function Hg(i,e){let t=Vg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Gg(i,e){let t;switch(e){case Cu:t="Linear";break;case Ru:t="Reinhard";break;case Iu:t="Cineon";break;case Pu:t="ACESFilmic";break;case Du:t="AgX";break;case Uu:t="Neutral";break;case Lu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Qa=new z;function Wg(){ht.getLuminanceCoefficients(Qa);let i=Qa.x.toFixed(4),e=Qa.y.toFixed(4),t=Qa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gs).join(`
`)}function qg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Yg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Gs(i){return i!==""}function gf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function xf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Zg=/^[ \t]*#include +<([\w\d./]+)>/gm;function zc(i){return i.replace(Zg,$g)}var Jg=new Map;function $g(i,e){let t=Ye[e];if(t===void 0){let n=Jg.get(e);if(n!==void 0)t=Ye[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return zc(t)}var Kg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _f(i){return i.replace(Kg,jg)}function jg(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function yf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Qg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ac?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===au?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Yn&&(e="SHADOWMAP_TYPE_VSM"),e}function ex(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case hr:case ur:e="ENVMAP_TYPE_CUBE";break;case Ns:e="ENVMAP_TYPE_CUBE_UV";break}return e}function tx(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ur&&(e="ENVMAP_MODE_REFRACTION"),e}function nx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case uc:e="ENVMAP_BLENDING_MULTIPLY";break;case Au:e="ENVMAP_BLENDING_MIX";break;case Eu:e="ENVMAP_BLENDING_ADD";break}return e}function ix(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function rx(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Qg(t),c=ex(t),u=tx(t),h=nx(t),f=ix(t),p=Xg(t),g=qg(s),x=r.createProgram(),d,m,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Gs).join(`
`),d.length>0&&(d+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Gs).join(`
`),m.length>0&&(m+=`
`)):(d=[yf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gs).join(`
`),m=[yf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gi?"#define TONE_MAPPING":"",t.toneMapping!==gi?Ye.tonemapping_pars_fragment:"",t.toneMapping!==gi?Gg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,Hg("linearToOutputTexel",t.outputColorSpace),Wg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Gs).join(`
`)),o=zc(o),o=gf(o,t),o=xf(o,t),a=zc(a),a=gf(a,t),a=xf(a,t),o=_f(o),a=_f(a),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,d=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,m=["#define varying in",t.glslVersion===wc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let A=T+d+o,v=T+m+a,I=df(r,r.VERTEX_SHADER,A),C=df(r,r.FRAGMENT_SHADER,v);r.attachShader(x,I),r.attachShader(x,C),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function R(b){if(i.debug.checkShaderErrors){let P=r.getProgramInfoLog(x).trim(),L=r.getShaderInfoLog(I).trim(),N=r.getShaderInfoLog(C).trim(),W=!0,X=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,I,C);else{let Z=mf(r,I,"vertex"),H=mf(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+P+`
`+Z+`
`+H)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(L===""||N==="")&&(X=!1);X&&(b.diagnostics={runnable:W,programLog:P,vertexShader:{log:L,prefix:d},fragmentShader:{log:N,prefix:m}})}r.deleteShader(I),r.deleteShader(C),M=new Yr(r,x),y=Yg(r,x)}let M;this.getUniforms=function(){return M===void 0&&R(this),M};let y;this.getAttributes=function(){return y===void 0&&R(this),y};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(x,Bg)),_},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=zg++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=I,this.fragmentShader=C,this}var sx=0,kc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Vc(e),t.set(e,n)),n}},Vc=class{constructor(e){this.id=sx++,this.code=e,this.usedTimes=0}};function ox(i,e,t,n,r,s,o){let a=new ys,l=new kc,c=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures,p=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return c.add(y),y===0?"uv":`uv${y}`}function d(y,_,b,P,L){let N=P.fog,W=L.geometry,X=y.isMeshStandardMaterial?P.environment:null,Z=(y.isMeshStandardMaterial?t:e).get(y.envMap||X),H=Z&&Z.mapping===Ns?Z.image.height:null,se=g[y.type];y.precision!==null&&(p=r.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));let re=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,_e=re!==void 0?re.length:0,he=0;W.morphAttributes.position!==void 0&&(he=1),W.morphAttributes.normal!==void 0&&(he=2),W.morphAttributes.color!==void 0&&(he=3);let ze,q,te,Me;if(se){let xt=$n[se];ze=xt.vertexShader,q=xt.fragmentShader}else ze=y.vertexShader,q=y.fragmentShader,l.update(y),te=l.getVertexShaderID(y),Me=l.getFragmentShaderID(y);let ue=i.getRenderTarget(),De=i.state.buffers.depth.getReversed(),Ne=L.isInstancedMesh===!0,Je=L.isBatchedMesh===!0,bt=!!y.map,ot=!!y.matcap,Lt=!!Z,D=!!y.aoMap,Mn=!!y.lightMap,nt=!!y.bumpMap,it=!!y.normalMap,Re=!!y.displacementMap,St=!!y.emissiveMap,Ce=!!y.metalnessMap,E=!!y.roughnessMap,S=y.anisotropy>0,k=y.clearcoat>0,$=y.dispersion>0,Q=y.iridescence>0,J=y.sheen>0,Te=y.transmission>0,pe=S&&!!y.anisotropyMap,ve=k&&!!y.clearcoatMap,at=k&&!!y.clearcoatNormalMap,ie=k&&!!y.clearcoatRoughnessMap,be=Q&&!!y.iridescenceMap,Ue=Q&&!!y.iridescenceThicknessMap,Oe=J&&!!y.sheenColorMap,Se=J&&!!y.sheenRoughnessMap,rt=!!y.specularMap,qe=!!y.specularColorMap,Mt=!!y.specularIntensityMap,F=Te&&!!y.transmissionMap,fe=Te&&!!y.thicknessMap,Y=!!y.gradientMap,K=!!y.alphaMap,ge=y.alphaTest>0,me=!!y.alphaHash,We=!!y.extensions,Rt=gi;y.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(Rt=i.toneMapping);let Kt={shaderID:se,shaderType:y.type,shaderName:y.name,vertexShader:ze,fragmentShader:q,defines:y.defines,customVertexShaderID:te,customFragmentShaderID:Me,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:Je,batchingColor:Je&&L._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&L.instanceColor!==null,instancingMorph:Ne&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ue===null?i.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:or,alphaToCoverage:!!y.alphaToCoverage,map:bt,matcap:ot,envMap:Lt,envMapMode:Lt&&Z.mapping,envMapCubeUVHeight:H,aoMap:D,lightMap:Mn,bumpMap:nt,normalMap:it,displacementMap:f&&Re,emissiveMap:St,normalMapObjectSpace:it&&y.normalMapType===zu,normalMapTangentSpace:it&&y.normalMapType===Bu,metalnessMap:Ce,roughnessMap:E,anisotropy:S,anisotropyMap:pe,clearcoat:k,clearcoatMap:ve,clearcoatNormalMap:at,clearcoatRoughnessMap:ie,dispersion:$,iridescence:Q,iridescenceMap:be,iridescenceThicknessMap:Ue,sheen:J,sheenColorMap:Oe,sheenRoughnessMap:Se,specularMap:rt,specularColorMap:qe,specularIntensityMap:Mt,transmission:Te,transmissionMap:F,thicknessMap:fe,gradientMap:Y,opaque:y.transparent===!1&&y.blending===ir&&y.alphaToCoverage===!1,alphaMap:K,alphaTest:ge,alphaHash:me,combine:y.combine,mapUv:bt&&x(y.map.channel),aoMapUv:D&&x(y.aoMap.channel),lightMapUv:Mn&&x(y.lightMap.channel),bumpMapUv:nt&&x(y.bumpMap.channel),normalMapUv:it&&x(y.normalMap.channel),displacementMapUv:Re&&x(y.displacementMap.channel),emissiveMapUv:St&&x(y.emissiveMap.channel),metalnessMapUv:Ce&&x(y.metalnessMap.channel),roughnessMapUv:E&&x(y.roughnessMap.channel),anisotropyMapUv:pe&&x(y.anisotropyMap.channel),clearcoatMapUv:ve&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:at&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:Ue&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:Se&&x(y.sheenRoughnessMap.channel),specularMapUv:rt&&x(y.specularMap.channel),specularColorMapUv:qe&&x(y.specularColorMap.channel),specularIntensityMapUv:Mt&&x(y.specularIntensityMap.channel),transmissionMapUv:F&&x(y.transmissionMap.channel),thicknessMapUv:fe&&x(y.thicknessMap.channel),alphaMapUv:K&&x(y.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(it||S),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!W.attributes.uv&&(bt||K),fog:!!N,useFog:y.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:De,skinning:L.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:he,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&b.length>0,shadowMapType:i.shadowMap.type,toneMapping:Rt,decodeVideoTexture:bt&&y.map.isVideoTexture===!0&&ht.getTransfer(y.map.colorSpace)===_t,decodeVideoTextureEmissive:St&&y.emissiveMap.isVideoTexture===!0&&ht.getTransfer(y.emissiveMap.colorSpace)===_t,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===hn,flipSided:y.side===Jt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:We&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&y.extensions.multiDraw===!0||Je)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Kt.vertexUv1s=c.has(1),Kt.vertexUv2s=c.has(2),Kt.vertexUv3s=c.has(3),c.clear(),Kt}function m(y){let _=[];if(y.shaderID?_.push(y.shaderID):(_.push(y.customVertexShaderID),_.push(y.customFragmentShaderID)),y.defines!==void 0)for(let b in y.defines)_.push(b),_.push(y.defines[b]);return y.isRawShaderMaterial===!1&&(T(_,y),A(_,y),_.push(i.outputColorSpace)),_.push(y.customProgramCacheKey),_.join()}function T(y,_){y.push(_.precision),y.push(_.outputColorSpace),y.push(_.envMapMode),y.push(_.envMapCubeUVHeight),y.push(_.mapUv),y.push(_.alphaMapUv),y.push(_.lightMapUv),y.push(_.aoMapUv),y.push(_.bumpMapUv),y.push(_.normalMapUv),y.push(_.displacementMapUv),y.push(_.emissiveMapUv),y.push(_.metalnessMapUv),y.push(_.roughnessMapUv),y.push(_.anisotropyMapUv),y.push(_.clearcoatMapUv),y.push(_.clearcoatNormalMapUv),y.push(_.clearcoatRoughnessMapUv),y.push(_.iridescenceMapUv),y.push(_.iridescenceThicknessMapUv),y.push(_.sheenColorMapUv),y.push(_.sheenRoughnessMapUv),y.push(_.specularMapUv),y.push(_.specularColorMapUv),y.push(_.specularIntensityMapUv),y.push(_.transmissionMapUv),y.push(_.thicknessMapUv),y.push(_.combine),y.push(_.fogExp2),y.push(_.sizeAttenuation),y.push(_.morphTargetsCount),y.push(_.morphAttributeCount),y.push(_.numDirLights),y.push(_.numPointLights),y.push(_.numSpotLights),y.push(_.numSpotLightMaps),y.push(_.numHemiLights),y.push(_.numRectAreaLights),y.push(_.numDirLightShadows),y.push(_.numPointLightShadows),y.push(_.numSpotLightShadows),y.push(_.numSpotLightShadowsWithMaps),y.push(_.numLightProbes),y.push(_.shadowMapType),y.push(_.toneMapping),y.push(_.numClippingPlanes),y.push(_.numClipIntersection),y.push(_.depthPacking)}function A(y,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),y.push(a.mask)}function v(y){let _=g[y.type],b;if(_){let P=$n[_];b=$a.clone(P.uniforms)}else b=y.uniforms;return b}function I(y,_){let b;for(let P=0,L=u.length;P<L;P++){let N=u[P];if(N.cacheKey===_){b=N,++b.usedTimes;break}}return b===void 0&&(b=new rx(i,_,y,s),u.push(b)),b}function C(y){if(--y.usedTimes===0){let _=u.indexOf(y);u[_]=u[u.length-1],u.pop(),y.destroy()}}function R(y){l.remove(y)}function M(){l.dispose()}return{getParameters:d,getProgramCacheKey:m,getUniforms:v,acquireProgram:I,releaseProgram:C,releaseShaderCache:R,programs:u,dispose:M}}function ax(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function lx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function vf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Mf(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(h,f,p,g,x,d){let m=i[e];return m===void 0?(m={id:h.id,object:h,geometry:f,material:p,groupOrder:g,renderOrder:h.renderOrder,z:x,group:d},i[e]=m):(m.id=h.id,m.object=h,m.geometry=f,m.material=p,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=x,m.group=d),e++,m}function a(h,f,p,g,x,d){let m=o(h,f,p,g,x,d);p.transmission>0?n.push(m):p.transparent===!0?r.push(m):t.push(m)}function l(h,f,p,g,x,d){let m=o(h,f,p,g,x,d);p.transmission>0?n.unshift(m):p.transparent===!0?r.unshift(m):t.unshift(m)}function c(h,f){t.length>1&&t.sort(h||lx),n.length>1&&n.sort(f||vf),r.length>1&&r.sort(f||vf)}function u(){for(let h=e,f=i.length;h<f;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function cx(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new Mf,i.set(n,[o])):r>=s.length?(o=new Mf,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function hx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new Ke};break;case"SpotLight":t={position:new z,direction:new z,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function ux(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var fx=0;function dx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function px(i){let e=new hx,t=ux(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);let r=new z,s=new yt,o=new yt;function a(c){let u=0,h=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let p=0,g=0,x=0,d=0,m=0,T=0,A=0,v=0,I=0,C=0,R=0;c.sort(dx);for(let y=0,_=c.length;y<_;y++){let b=c[y],P=b.color,L=b.intensity,N=b.distance,W=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)u+=P.r*L,h+=P.g*L,f+=P.b*L;else if(b.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(b.sh.coefficients[X],L);R++}else if(b.isDirectionalLight){let X=e.get(b);if(X.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let Z=b.shadow,H=t.get(b);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,n.directionalShadow[p]=H,n.directionalShadowMap[p]=W,n.directionalShadowMatrix[p]=b.shadow.matrix,T++}n.directional[p]=X,p++}else if(b.isSpotLight){let X=e.get(b);X.position.setFromMatrixPosition(b.matrixWorld),X.color.copy(P).multiplyScalar(L),X.distance=N,X.coneCos=Math.cos(b.angle),X.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),X.decay=b.decay,n.spot[x]=X;let Z=b.shadow;if(b.map&&(n.spotLightMap[I]=b.map,I++,Z.updateMatrices(b),b.castShadow&&C++),n.spotLightMatrix[x]=Z.matrix,b.castShadow){let H=t.get(b);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,n.spotShadow[x]=H,n.spotShadowMap[x]=W,v++}x++}else if(b.isRectAreaLight){let X=e.get(b);X.color.copy(P).multiplyScalar(L),X.halfWidth.set(b.width*.5,0,0),X.halfHeight.set(0,b.height*.5,0),n.rectArea[d]=X,d++}else if(b.isPointLight){let X=e.get(b);if(X.color.copy(b.color).multiplyScalar(b.intensity),X.distance=b.distance,X.decay=b.decay,b.castShadow){let Z=b.shadow,H=t.get(b);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,H.shadowCameraNear=Z.camera.near,H.shadowCameraFar=Z.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=b.shadow.matrix,A++}n.point[g]=X,g++}else if(b.isHemisphereLight){let X=e.get(b);X.skyColor.copy(b.color).multiplyScalar(L),X.groundColor.copy(b.groundColor).multiplyScalar(L),n.hemi[m]=X,m++}}d>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ce.LTC_FLOAT_1,n.rectAreaLTC2=ce.LTC_FLOAT_2):(n.rectAreaLTC1=ce.LTC_HALF_1,n.rectAreaLTC2=ce.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let M=n.hash;(M.directionalLength!==p||M.pointLength!==g||M.spotLength!==x||M.rectAreaLength!==d||M.hemiLength!==m||M.numDirectionalShadows!==T||M.numPointShadows!==A||M.numSpotShadows!==v||M.numSpotMaps!==I||M.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=d,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=A,n.pointShadowMap.length=A,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=A,n.spotLightMatrix.length=v+I-C,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=R,M.directionalLength=p,M.pointLength=g,M.spotLength=x,M.rectAreaLength=d,M.hemiLength=m,M.numDirectionalShadows=T,M.numPointShadows=A,M.numSpotShadows=v,M.numSpotMaps=I,M.numLightProbes=R,n.version=fx++)}function l(c,u){let h=0,f=0,p=0,g=0,x=0,d=u.matrixWorldInverse;for(let m=0,T=c.length;m<T;m++){let A=c[m];if(A.isDirectionalLight){let v=n.directional[h];v.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(d),h++}else if(A.isSpotLight){let v=n.spot[p];v.position.setFromMatrixPosition(A.matrixWorld),v.position.applyMatrix4(d),v.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(d),p++}else if(A.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(A.matrixWorld),v.position.applyMatrix4(d),o.identity(),s.copy(A.matrixWorld),s.premultiply(d),o.extractRotation(s),v.halfWidth.set(A.width*.5,0,0),v.halfHeight.set(0,A.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(A.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(A.matrixWorld),v.position.applyMatrix4(d),f++}else if(A.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(A.matrixWorld),v.direction.transformDirection(d),x++}}}return{setup:a,setupView:l,state:n}}function bf(i){let e=new px(i),t=[],n=[];function r(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function mx(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new bf(i),e.set(r,[a])):s>=o.length?(a=new bf(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var gx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xx=`uniform sampler2D shadow_pass;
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
}`;function _x(i,e,t){let n=new As,r=new pt,s=new pt,o=new Tt,a=new Gr({depthPacking:Ou}),l=new $o,c={},u=t.maxTextureSize,h={[hi]:Jt,[Jt]:hi,[hn]:hn},f=new Zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:gx,fragmentShader:xx}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ut;g.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Wt(g,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ac;let m=this.type;this.render=function(C,R,M){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||C.length===0)return;let y=i.getRenderTarget(),_=i.getActiveCubeFace(),b=i.getActiveMipmapLevel(),P=i.state;P.setBlending(mi),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let L=m!==Yn&&this.type===Yn,N=m===Yn&&this.type!==Yn;for(let W=0,X=C.length;W<X;W++){let Z=C[W],H=Z.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);let se=H.getFrameExtents();if(r.multiply(se),s.copy(H.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/se.x),r.x=s.x*se.x,H.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/se.y),r.y=s.y*se.y,H.mapSize.y=s.y)),H.map===null||L===!0||N===!0){let _e=this.type!==Yn?{minFilter:An,magFilter:An}:{};H.map!==null&&H.map.dispose(),H.map=new ln(r.x,r.y,_e),H.map.texture.name=Z.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let re=H.getViewportCount();for(let _e=0;_e<re;_e++){let he=H.getViewport(_e);o.set(s.x*he.x,s.y*he.y,s.x*he.z,s.y*he.w),P.viewport(o),H.updateMatrices(Z,_e),n=H.getFrustum(),v(R,M,H.camera,Z,this.type)}H.isPointLightShadow!==!0&&this.type===Yn&&T(H,M),H.needsUpdate=!1}m=this.type,d.needsUpdate=!1,i.setRenderTarget(y,_,b)};function T(C,R){let M=e.update(x);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new ln(r.x,r.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(R,null,M,f,x,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(R,null,M,p,x,null)}function A(C,R,M,y){let _=null,b=M.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(b!==void 0)_=b;else if(_=M.isPointLight===!0?l:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let P=_.uuid,L=R.uuid,N=c[P];N===void 0&&(N={},c[P]=N);let W=N[L];W===void 0&&(W=_.clone(),N[L]=W,R.addEventListener("dispose",I)),_=W}if(_.visible=R.visible,_.wireframe=R.wireframe,y===Yn?_.side=R.shadowSide!==null?R.shadowSide:R.side:_.side=R.shadowSide!==null?R.shadowSide:h[R.side],_.alphaMap=R.alphaMap,_.alphaTest=R.alphaTest,_.map=R.map,_.clipShadows=R.clipShadows,_.clippingPlanes=R.clippingPlanes,_.clipIntersection=R.clipIntersection,_.displacementMap=R.displacementMap,_.displacementScale=R.displacementScale,_.displacementBias=R.displacementBias,_.wireframeLinewidth=R.wireframeLinewidth,_.linewidth=R.linewidth,M.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let P=i.properties.get(_);P.light=M}return _}function v(C,R,M,y,_){if(C.visible===!1)return;if(C.layers.test(R.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&_===Yn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,C.matrixWorld);let L=e.update(C),N=C.material;if(Array.isArray(N)){let W=L.groups;for(let X=0,Z=W.length;X<Z;X++){let H=W[X],se=N[H.materialIndex];if(se&&se.visible){let re=A(C,se,y,_);C.onBeforeShadow(i,C,R,M,L,re,H),i.renderBufferDirect(M,null,L,re,C,H),C.onAfterShadow(i,C,R,M,L,re,H)}}}else if(N.visible){let W=A(C,N,y,_);C.onBeforeShadow(i,C,R,M,L,W,null),i.renderBufferDirect(M,null,L,W,C,null),C.onAfterShadow(i,C,R,M,L,W,null)}}let P=C.children;for(let L=0,N=P.length;L<N;L++)v(P[L],R,M,y,_)}function I(C){C.target.removeEventListener("dispose",I);for(let M in c){let y=c[M],_=C.target.uuid;_ in y&&(y[_].dispose(),delete y[_])}}}var yx={[la]:ca,[ha]:da,[ua]:pa,[rr]:fa,[ca]:la,[da]:ha,[pa]:ua,[fa]:rr};function vx(i,e){function t(){let F=!1,fe=new Tt,Y=null,K=new Tt(0,0,0,0);return{setMask:function(ge){Y!==ge&&!F&&(i.colorMask(ge,ge,ge,ge),Y=ge)},setLocked:function(ge){F=ge},setClear:function(ge,me,We,Rt,Kt){Kt===!0&&(ge*=Rt,me*=Rt,We*=Rt),fe.set(ge,me,We,Rt),K.equals(fe)===!1&&(i.clearColor(ge,me,We,Rt),K.copy(fe))},reset:function(){F=!1,Y=null,K.set(-1,0,0,0)}}}function n(){let F=!1,fe=!1,Y=null,K=null,ge=null;return{setReversed:function(me){if(fe!==me){let We=e.get("EXT_clip_control");fe?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT);let Rt=ge;ge=null,this.setClear(Rt)}fe=me},getReversed:function(){return fe},setTest:function(me){me?ue(i.DEPTH_TEST):De(i.DEPTH_TEST)},setMask:function(me){Y!==me&&!F&&(i.depthMask(me),Y=me)},setFunc:function(me){if(fe&&(me=yx[me]),K!==me){switch(me){case la:i.depthFunc(i.NEVER);break;case ca:i.depthFunc(i.ALWAYS);break;case ha:i.depthFunc(i.LESS);break;case rr:i.depthFunc(i.LEQUAL);break;case ua:i.depthFunc(i.EQUAL);break;case fa:i.depthFunc(i.GEQUAL);break;case da:i.depthFunc(i.GREATER);break;case pa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}K=me}},setLocked:function(me){F=me},setClear:function(me){ge!==me&&(fe&&(me=1-me),i.clearDepth(me),ge=me)},reset:function(){F=!1,Y=null,K=null,ge=null,fe=!1}}}function r(){let F=!1,fe=null,Y=null,K=null,ge=null,me=null,We=null,Rt=null,Kt=null;return{setTest:function(xt){F||(xt?ue(i.STENCIL_TEST):De(i.STENCIL_TEST))},setMask:function(xt){fe!==xt&&!F&&(i.stencilMask(xt),fe=xt)},setFunc:function(xt,Nn,ni){(Y!==xt||K!==Nn||ge!==ni)&&(i.stencilFunc(xt,Nn,ni),Y=xt,K=Nn,ge=ni)},setOp:function(xt,Nn,ni){(me!==xt||We!==Nn||Rt!==ni)&&(i.stencilOp(xt,Nn,ni),me=xt,We=Nn,Rt=ni)},setLocked:function(xt){F=xt},setClear:function(xt){Kt!==xt&&(i.clearStencil(xt),Kt=xt)},reset:function(){F=!1,fe=null,Y=null,K=null,ge=null,me=null,We=null,Rt=null,Kt=null}}}let s=new t,o=new n,a=new r,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,p=[],g=null,x=!1,d=null,m=null,T=null,A=null,v=null,I=null,C=null,R=new Ke(0,0,0),M=0,y=!1,_=null,b=null,P=null,L=null,N=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,Z=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(H)[1]),X=Z>=1):H.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),X=Z>=2);let se=null,re={},_e=i.getParameter(i.SCISSOR_BOX),he=i.getParameter(i.VIEWPORT),ze=new Tt().fromArray(_e),q=new Tt().fromArray(he);function te(F,fe,Y,K){let ge=new Uint8Array(4),me=i.createTexture();i.bindTexture(F,me),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let We=0;We<Y;We++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(fe,0,i.RGBA,1,1,K,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(fe+We,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return me}let Me={};Me[i.TEXTURE_2D]=te(i.TEXTURE_2D,i.TEXTURE_2D,1),Me[i.TEXTURE_CUBE_MAP]=te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[i.TEXTURE_2D_ARRAY]=te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Me[i.TEXTURE_3D]=te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ue(i.DEPTH_TEST),o.setFunc(rr),nt(!1),it(oc),ue(i.CULL_FACE),D(mi);function ue(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function De(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function Ne(F,fe){return h[F]!==fe?(i.bindFramebuffer(F,fe),h[F]=fe,F===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=fe),F===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=fe),!0):!1}function Je(F,fe){let Y=p,K=!1;if(F){Y=f.get(fe),Y===void 0&&(Y=[],f.set(fe,Y));let ge=F.textures;if(Y.length!==ge.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let me=0,We=ge.length;me<We;me++)Y[me]=i.COLOR_ATTACHMENT0+me;Y.length=ge.length,K=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,K=!0);K&&i.drawBuffers(Y)}function bt(F){return g!==F?(i.useProgram(F),g=F,!0):!1}let ot={[Ui]:i.FUNC_ADD,[cu]:i.FUNC_SUBTRACT,[hu]:i.FUNC_REVERSE_SUBTRACT};ot[uu]=i.MIN,ot[fu]=i.MAX;let Lt={[du]:i.ZERO,[pu]:i.ONE,[mu]:i.SRC_COLOR,[Fo]:i.SRC_ALPHA,[Mu]:i.SRC_ALPHA_SATURATE,[yu]:i.DST_COLOR,[xu]:i.DST_ALPHA,[gu]:i.ONE_MINUS_SRC_COLOR,[Oo]:i.ONE_MINUS_SRC_ALPHA,[vu]:i.ONE_MINUS_DST_COLOR,[_u]:i.ONE_MINUS_DST_ALPHA,[bu]:i.CONSTANT_COLOR,[Su]:i.ONE_MINUS_CONSTANT_COLOR,[wu]:i.CONSTANT_ALPHA,[Tu]:i.ONE_MINUS_CONSTANT_ALPHA};function D(F,fe,Y,K,ge,me,We,Rt,Kt,xt){if(F===mi){x===!0&&(De(i.BLEND),x=!1);return}if(x===!1&&(ue(i.BLEND),x=!0),F!==lu){if(F!==d||xt!==y){if((m!==Ui||v!==Ui)&&(i.blendEquation(i.FUNC_ADD),m=Ui,v=Ui),xt)switch(F){case ir:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lc:i.blendFunc(i.ONE,i.ONE);break;case cc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case ir:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case cc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}T=null,A=null,I=null,C=null,R.set(0,0,0),M=0,d=F,y=xt}return}ge=ge||fe,me=me||Y,We=We||K,(fe!==m||ge!==v)&&(i.blendEquationSeparate(ot[fe],ot[ge]),m=fe,v=ge),(Y!==T||K!==A||me!==I||We!==C)&&(i.blendFuncSeparate(Lt[Y],Lt[K],Lt[me],Lt[We]),T=Y,A=K,I=me,C=We),(Rt.equals(R)===!1||Kt!==M)&&(i.blendColor(Rt.r,Rt.g,Rt.b,Kt),R.copy(Rt),M=Kt),d=F,y=!1}function Mn(F,fe){F.side===hn?De(i.CULL_FACE):ue(i.CULL_FACE);let Y=F.side===Jt;fe&&(Y=!Y),nt(Y),F.blending===ir&&F.transparent===!1?D(mi):D(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);let K=F.stencilWrite;a.setTest(K),K&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),St(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ue(i.SAMPLE_ALPHA_TO_COVERAGE):De(i.SAMPLE_ALPHA_TO_COVERAGE)}function nt(F){_!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),_=F)}function it(F){F!==su?(ue(i.CULL_FACE),F!==b&&(F===oc?i.cullFace(i.BACK):F===ou?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):De(i.CULL_FACE),b=F}function Re(F){F!==P&&(X&&i.lineWidth(F),P=F)}function St(F,fe,Y){F?(ue(i.POLYGON_OFFSET_FILL),(L!==fe||N!==Y)&&(i.polygonOffset(fe,Y),L=fe,N=Y)):De(i.POLYGON_OFFSET_FILL)}function Ce(F){F?ue(i.SCISSOR_TEST):De(i.SCISSOR_TEST)}function E(F){F===void 0&&(F=i.TEXTURE0+W-1),se!==F&&(i.activeTexture(F),se=F)}function S(F,fe,Y){Y===void 0&&(se===null?Y=i.TEXTURE0+W-1:Y=se);let K=re[Y];K===void 0&&(K={type:void 0,texture:void 0},re[Y]=K),(K.type!==F||K.texture!==fe)&&(se!==Y&&(i.activeTexture(Y),se=Y),i.bindTexture(F,fe||Me[F]),K.type=F,K.texture=fe)}function k(){let F=re[se];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function $(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Q(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function J(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Te(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function pe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ve(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function at(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ie(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function be(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ue(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Oe(F){ze.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),ze.copy(F))}function Se(F){q.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),q.copy(F))}function rt(F,fe){let Y=c.get(fe);Y===void 0&&(Y=new WeakMap,c.set(fe,Y));let K=Y.get(F);K===void 0&&(K=i.getUniformBlockIndex(fe,F.name),Y.set(F,K))}function qe(F,fe){let K=c.get(fe).get(F);l.get(fe)!==K&&(i.uniformBlockBinding(fe,K,F.__bindingPointIndex),l.set(fe,K))}function Mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},se=null,re={},h={},f=new WeakMap,p=[],g=null,x=!1,d=null,m=null,T=null,A=null,v=null,I=null,C=null,R=new Ke(0,0,0),M=0,y=!1,_=null,b=null,P=null,L=null,N=null,ze.set(0,0,i.canvas.width,i.canvas.height),q.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ue,disable:De,bindFramebuffer:Ne,drawBuffers:Je,useProgram:bt,setBlending:D,setMaterial:Mn,setFlipSided:nt,setCullFace:it,setLineWidth:Re,setPolygonOffset:St,setScissorTest:Ce,activeTexture:E,bindTexture:S,unbindTexture:k,compressedTexImage2D:$,compressedTexImage3D:Q,texImage2D:be,texImage3D:Ue,updateUBOMapping:rt,uniformBlockBinding:qe,texStorage2D:at,texStorage3D:ie,texSubImage2D:J,texSubImage3D:Te,compressedTexSubImage2D:pe,compressedTexSubImage3D:ve,scissor:Oe,viewport:Se,reset:Mt}}function Mx(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,u=new WeakMap,h,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,S){return p?new OffscreenCanvas(E,S):zr("canvas")}function x(E,S,k){let $=1,Q=Ce(E);if((Q.width>k||Q.height>k)&&($=k/Math.max(Q.width,Q.height)),$<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let J=Math.floor($*Q.width),Te=Math.floor($*Q.height);h===void 0&&(h=g(J,Te));let pe=S?g(J,Te):h;return pe.width=J,pe.height=Te,pe.getContext("2d").drawImage(E,0,0,J,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+J+"x"+Te+")."),pe}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),E;return E}function d(E){return E.generateMipmaps}function m(E){i.generateMipmap(E)}function T(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(E,S,k,$,Q=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let J=S;if(S===i.RED&&(k===i.FLOAT&&(J=i.R32F),k===i.HALF_FLOAT&&(J=i.R16F),k===i.UNSIGNED_BYTE&&(J=i.R8)),S===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.R8UI),k===i.UNSIGNED_SHORT&&(J=i.R16UI),k===i.UNSIGNED_INT&&(J=i.R32UI),k===i.BYTE&&(J=i.R8I),k===i.SHORT&&(J=i.R16I),k===i.INT&&(J=i.R32I)),S===i.RG&&(k===i.FLOAT&&(J=i.RG32F),k===i.HALF_FLOAT&&(J=i.RG16F),k===i.UNSIGNED_BYTE&&(J=i.RG8)),S===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RG8UI),k===i.UNSIGNED_SHORT&&(J=i.RG16UI),k===i.UNSIGNED_INT&&(J=i.RG32UI),k===i.BYTE&&(J=i.RG8I),k===i.SHORT&&(J=i.RG16I),k===i.INT&&(J=i.RG32I)),S===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RGB8UI),k===i.UNSIGNED_SHORT&&(J=i.RGB16UI),k===i.UNSIGNED_INT&&(J=i.RGB32UI),k===i.BYTE&&(J=i.RGB8I),k===i.SHORT&&(J=i.RGB16I),k===i.INT&&(J=i.RGB32I)),S===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),k===i.UNSIGNED_INT&&(J=i.RGBA32UI),k===i.BYTE&&(J=i.RGBA8I),k===i.SHORT&&(J=i.RGBA16I),k===i.INT&&(J=i.RGBA32I)),S===i.RGB&&k===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),S===i.RGBA){let Te=Q?ms:ht.getTransfer($);k===i.FLOAT&&(J=i.RGBA32F),k===i.HALF_FLOAT&&(J=i.RGBA16F),k===i.UNSIGNED_BYTE&&(J=Te===_t?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function v(E,S){let k;return E?S===null||S===Vi||S===fr?k=i.DEPTH24_STENCIL8:S===Jn?k=i.DEPTH32F_STENCIL8:S===ki&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Vi||S===fr?k=i.DEPTH_COMPONENT24:S===Jn?k=i.DEPTH_COMPONENT32F:S===ki&&(k=i.DEPTH_COMPONENT16),k}function I(E,S){return d(E)===!0||E.isFramebufferTexture&&E.minFilter!==An&&E.minFilter!==Vn?Math.log2(Math.max(S.width,S.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?S.mipmaps.length:1}function C(E){let S=E.target;S.removeEventListener("dispose",C),M(S),S.isVideoTexture&&u.delete(S)}function R(E){let S=E.target;S.removeEventListener("dispose",R),_(S)}function M(E){let S=n.get(E);if(S.__webglInit===void 0)return;let k=E.source,$=f.get(k);if($){let Q=$[S.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&y(E),Object.keys($).length===0&&f.delete(k)}n.remove(E)}function y(E){let S=n.get(E);i.deleteTexture(S.__webglTexture);let k=E.source,$=f.get(k);delete $[S.__cacheKey],o.memory.textures--}function _(E){let S=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(S.__webglFramebuffer[$]))for(let Q=0;Q<S.__webglFramebuffer[$].length;Q++)i.deleteFramebuffer(S.__webglFramebuffer[$][Q]);else i.deleteFramebuffer(S.__webglFramebuffer[$]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[$])}else{if(Array.isArray(S.__webglFramebuffer))for(let $=0;$<S.__webglFramebuffer.length;$++)i.deleteFramebuffer(S.__webglFramebuffer[$]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let $=0;$<S.__webglColorRenderbuffer.length;$++)S.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[$]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let k=E.textures;for(let $=0,Q=k.length;$<Q;$++){let J=n.get(k[$]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(k[$])}n.remove(E)}let b=0;function P(){b=0}function L(){let E=b;return E>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+r.maxTextures),b+=1,E}function N(E){let S=[];return S.push(E.wrapS),S.push(E.wrapT),S.push(E.wrapR||0),S.push(E.magFilter),S.push(E.minFilter),S.push(E.anisotropy),S.push(E.internalFormat),S.push(E.format),S.push(E.type),S.push(E.generateMipmaps),S.push(E.premultiplyAlpha),S.push(E.flipY),S.push(E.unpackAlignment),S.push(E.colorSpace),S.join()}function W(E,S){let k=n.get(E);if(E.isVideoTexture&&Re(E),E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){let $=E.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(k,E,S);return}}t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+S)}function X(E,S){let k=n.get(E);if(E.version>0&&k.__version!==E.version){q(k,E,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+S)}function Z(E,S){let k=n.get(E);if(E.version>0&&k.__version!==E.version){q(k,E,S);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+S)}function H(E,S){let k=n.get(E);if(E.version>0&&k.__version!==E.version){te(k,E,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+S)}let se={[Bo]:i.REPEAT,[Di]:i.CLAMP_TO_EDGE,[zo]:i.MIRRORED_REPEAT},re={[An]:i.NEAREST,[Nu]:i.NEAREST_MIPMAP_NEAREST,[Fs]:i.NEAREST_MIPMAP_LINEAR,[Vn]:i.LINEAR,[xa]:i.LINEAR_MIPMAP_NEAREST,[zi]:i.LINEAR_MIPMAP_LINEAR},_e={[ku]:i.NEVER,[qu]:i.ALWAYS,[Vu]:i.LESS,[Sc]:i.LEQUAL,[Hu]:i.EQUAL,[Xu]:i.GEQUAL,[Gu]:i.GREATER,[Wu]:i.NOTEQUAL};function he(E,S){if(S.type===Jn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Vn||S.magFilter===xa||S.magFilter===Fs||S.magFilter===zi||S.minFilter===Vn||S.minFilter===xa||S.minFilter===Fs||S.minFilter===zi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,se[S.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,se[S.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,se[S.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,re[S.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,re[S.minFilter]),S.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,_e[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===An||S.minFilter!==Fs&&S.minFilter!==zi||S.type===Jn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ze(E,S){let k=!1;E.__webglInit===void 0&&(E.__webglInit=!0,S.addEventListener("dispose",C));let $=S.source,Q=f.get($);Q===void 0&&(Q={},f.set($,Q));let J=N(S);if(J!==E.__cacheKey){Q[J]===void 0&&(Q[J]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),Q[J].usedTimes++;let Te=Q[E.__cacheKey];Te!==void 0&&(Q[E.__cacheKey].usedTimes--,Te.usedTimes===0&&y(S)),E.__cacheKey=J,E.__webglTexture=Q[J].texture}return k}function q(E,S,k){let $=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&($=i.TEXTURE_3D);let Q=ze(E,S),J=S.source;t.bindTexture($,E.__webglTexture,i.TEXTURE0+k);let Te=n.get(J);if(J.version!==Te.__version||Q===!0){t.activeTexture(i.TEXTURE0+k);let pe=ht.getPrimaries(ht.workingColorSpace),ve=S.colorSpace===xi?null:ht.getPrimaries(S.colorSpace),at=S.colorSpace===xi||pe===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let ie=x(S.image,!1,r.maxTextureSize);ie=St(S,ie);let be=s.convert(S.format,S.colorSpace),Ue=s.convert(S.type),Oe=A(S.internalFormat,be,Ue,S.colorSpace,S.isVideoTexture);he($,S);let Se,rt=S.mipmaps,qe=S.isVideoTexture!==!0,Mt=Te.__version===void 0||Q===!0,F=J.dataReady,fe=I(S,ie);if(S.isDepthTexture)Oe=v(S.format===sr,S.type),Mt&&(qe?t.texStorage2D(i.TEXTURE_2D,1,Oe,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,Oe,ie.width,ie.height,0,be,Ue,null));else if(S.isDataTexture)if(rt.length>0){qe&&Mt&&t.texStorage2D(i.TEXTURE_2D,fe,Oe,rt[0].width,rt[0].height);for(let Y=0,K=rt.length;Y<K;Y++)Se=rt[Y],qe?F&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,Se.width,Se.height,be,Ue,Se.data):t.texImage2D(i.TEXTURE_2D,Y,Oe,Se.width,Se.height,0,be,Ue,Se.data);S.generateMipmaps=!1}else qe?(Mt&&t.texStorage2D(i.TEXTURE_2D,fe,Oe,ie.width,ie.height),F&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ie.width,ie.height,be,Ue,ie.data)):t.texImage2D(i.TEXTURE_2D,0,Oe,ie.width,ie.height,0,be,Ue,ie.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){qe&&Mt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,fe,Oe,rt[0].width,rt[0].height,ie.depth);for(let Y=0,K=rt.length;Y<K;Y++)if(Se=rt[Y],S.format!==Cn)if(be!==null)if(qe){if(F)if(S.layerUpdates.size>0){let ge=Rc(Se.width,Se.height,S.format,S.type);for(let me of S.layerUpdates){let We=Se.data.subarray(me*ge/Se.data.BYTES_PER_ELEMENT,(me+1)*ge/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,me,Se.width,Se.height,1,be,We)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,Se.width,Se.height,ie.depth,be,Se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,Oe,Se.width,Se.height,ie.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qe?F&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,Se.width,Se.height,ie.depth,be,Ue,Se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Y,Oe,Se.width,Se.height,ie.depth,0,be,Ue,Se.data)}else{qe&&Mt&&t.texStorage2D(i.TEXTURE_2D,fe,Oe,rt[0].width,rt[0].height);for(let Y=0,K=rt.length;Y<K;Y++)Se=rt[Y],S.format!==Cn?be!==null?qe?F&&t.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,Se.width,Se.height,be,Se.data):t.compressedTexImage2D(i.TEXTURE_2D,Y,Oe,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qe?F&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,Se.width,Se.height,be,Ue,Se.data):t.texImage2D(i.TEXTURE_2D,Y,Oe,Se.width,Se.height,0,be,Ue,Se.data)}else if(S.isDataArrayTexture)if(qe){if(Mt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,fe,Oe,ie.width,ie.height,ie.depth),F)if(S.layerUpdates.size>0){let Y=Rc(ie.width,ie.height,S.format,S.type);for(let K of S.layerUpdates){let ge=ie.data.subarray(K*Y/ie.data.BYTES_PER_ELEMENT,(K+1)*Y/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,ie.width,ie.height,1,be,Ue,ge)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,be,Ue,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Oe,ie.width,ie.height,ie.depth,0,be,Ue,ie.data);else if(S.isData3DTexture)qe?(Mt&&t.texStorage3D(i.TEXTURE_3D,fe,Oe,ie.width,ie.height,ie.depth),F&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,be,Ue,ie.data)):t.texImage3D(i.TEXTURE_3D,0,Oe,ie.width,ie.height,ie.depth,0,be,Ue,ie.data);else if(S.isFramebufferTexture){if(Mt)if(qe)t.texStorage2D(i.TEXTURE_2D,fe,Oe,ie.width,ie.height);else{let Y=ie.width,K=ie.height;for(let ge=0;ge<fe;ge++)t.texImage2D(i.TEXTURE_2D,ge,Oe,Y,K,0,be,Ue,null),Y>>=1,K>>=1}}else if(rt.length>0){if(qe&&Mt){let Y=Ce(rt[0]);t.texStorage2D(i.TEXTURE_2D,fe,Oe,Y.width,Y.height)}for(let Y=0,K=rt.length;Y<K;Y++)Se=rt[Y],qe?F&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,be,Ue,Se):t.texImage2D(i.TEXTURE_2D,Y,Oe,be,Ue,Se);S.generateMipmaps=!1}else if(qe){if(Mt){let Y=Ce(ie);t.texStorage2D(i.TEXTURE_2D,fe,Oe,Y.width,Y.height)}F&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,Ue,ie)}else t.texImage2D(i.TEXTURE_2D,0,Oe,be,Ue,ie);d(S)&&m($),Te.__version=J.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function te(E,S,k){if(S.image.length!==6)return;let $=ze(E,S),Q=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+k);let J=n.get(Q);if(Q.version!==J.__version||$===!0){t.activeTexture(i.TEXTURE0+k);let Te=ht.getPrimaries(ht.workingColorSpace),pe=S.colorSpace===xi?null:ht.getPrimaries(S.colorSpace),ve=S.colorSpace===xi||Te===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let at=S.isCompressedTexture||S.image[0].isCompressedTexture,ie=S.image[0]&&S.image[0].isDataTexture,be=[];for(let K=0;K<6;K++)!at&&!ie?be[K]=x(S.image[K],!0,r.maxCubemapSize):be[K]=ie?S.image[K].image:S.image[K],be[K]=St(S,be[K]);let Ue=be[0],Oe=s.convert(S.format,S.colorSpace),Se=s.convert(S.type),rt=A(S.internalFormat,Oe,Se,S.colorSpace),qe=S.isVideoTexture!==!0,Mt=J.__version===void 0||$===!0,F=Q.dataReady,fe=I(S,Ue);he(i.TEXTURE_CUBE_MAP,S);let Y;if(at){qe&&Mt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,fe,rt,Ue.width,Ue.height);for(let K=0;K<6;K++){Y=be[K].mipmaps;for(let ge=0;ge<Y.length;ge++){let me=Y[ge];S.format!==Cn?Oe!==null?qe?F&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ge,0,0,me.width,me.height,Oe,me.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ge,rt,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qe?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ge,0,0,me.width,me.height,Oe,Se,me.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ge,rt,me.width,me.height,0,Oe,Se,me.data)}}}else{if(Y=S.mipmaps,qe&&Mt){Y.length>0&&fe++;let K=Ce(be[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,fe,rt,K.width,K.height)}for(let K=0;K<6;K++)if(ie){qe?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,be[K].width,be[K].height,Oe,Se,be[K].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,rt,be[K].width,be[K].height,0,Oe,Se,be[K].data);for(let ge=0;ge<Y.length;ge++){let We=Y[ge].image[K].image;qe?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ge+1,0,0,We.width,We.height,Oe,Se,We.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ge+1,rt,We.width,We.height,0,Oe,Se,We.data)}}else{qe?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Oe,Se,be[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,rt,Oe,Se,be[K]);for(let ge=0;ge<Y.length;ge++){let me=Y[ge];qe?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ge+1,0,0,Oe,Se,me.image[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ge+1,rt,Oe,Se,me.image[K])}}}d(S)&&m(i.TEXTURE_CUBE_MAP),J.__version=Q.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function Me(E,S,k,$,Q,J){let Te=s.convert(k.format,k.colorSpace),pe=s.convert(k.type),ve=A(k.internalFormat,Te,pe,k.colorSpace),at=n.get(S),ie=n.get(k);if(ie.__renderTarget=S,!at.__hasExternalTextures){let be=Math.max(1,S.width>>J),Ue=Math.max(1,S.height>>J);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,J,ve,be,Ue,S.depth,0,Te,pe,null):t.texImage2D(Q,J,ve,be,Ue,0,Te,pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),it(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,Q,ie.__webglTexture,0,nt(S)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,Q,ie.__webglTexture,J),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(E,S,k){if(i.bindRenderbuffer(i.RENDERBUFFER,E),S.depthBuffer){let $=S.depthTexture,Q=$&&$.isDepthTexture?$.type:null,J=v(S.stencilBuffer,Q),Te=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=nt(S);it(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe,J,S.width,S.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,J,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,J,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,E)}else{let $=S.textures;for(let Q=0;Q<$.length;Q++){let J=$[Q],Te=s.convert(J.format,J.colorSpace),pe=s.convert(J.type),ve=A(J.internalFormat,Te,pe,J.colorSpace),at=nt(S);k&&it(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,at,ve,S.width,S.height):it(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at,ve,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ve,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function De(E,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(S.depthTexture);$.__renderTarget=S,(!$.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),W(S.depthTexture,0);let Q=$.__webglTexture,J=nt(S);if(S.depthTexture.format===nr)it(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(S.depthTexture.format===sr)it(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Ne(E){let S=n.get(E),k=E.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==E.depthTexture){let $=E.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),$){let Q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,$.removeEventListener("dispose",Q)};$.addEventListener("dispose",Q),S.__depthDisposeCallback=Q}S.__boundDepthTexture=$}if(E.depthTexture&&!S.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");De(S.__webglFramebuffer,E)}else if(k){S.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[$]),S.__webglDepthbuffer[$]===void 0)S.__webglDepthbuffer[$]=i.createRenderbuffer(),ue(S.__webglDepthbuffer[$],E,!1);else{let Q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=S.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,J)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ue(S.__webglDepthbuffer,E,!1);else{let $=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,Q)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Je(E,S,k){let $=n.get(E);S!==void 0&&Me($.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Ne(E)}function bt(E){let S=E.texture,k=n.get(E),$=n.get(S);E.addEventListener("dispose",R);let Q=E.textures,J=E.isWebGLCubeRenderTarget===!0,Te=Q.length>1;if(Te||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=S.version,o.memory.textures++),J){k.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer[pe]=[];for(let ve=0;ve<S.mipmaps.length;ve++)k.__webglFramebuffer[pe][ve]=i.createFramebuffer()}else k.__webglFramebuffer[pe]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer=[];for(let pe=0;pe<S.mipmaps.length;pe++)k.__webglFramebuffer[pe]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(Te)for(let pe=0,ve=Q.length;pe<ve;pe++){let at=n.get(Q[pe]);at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&it(E)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let pe=0;pe<Q.length;pe++){let ve=Q[pe];k.__webglColorRenderbuffer[pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[pe]);let at=s.convert(ve.format,ve.colorSpace),ie=s.convert(ve.type),be=A(ve.internalFormat,at,ie,ve.colorSpace,E.isXRRenderTarget===!0),Ue=nt(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue,be,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,k.__webglColorRenderbuffer[pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),ue(k.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),he(i.TEXTURE_CUBE_MAP,S);for(let pe=0;pe<6;pe++)if(S.mipmaps&&S.mipmaps.length>0)for(let ve=0;ve<S.mipmaps.length;ve++)Me(k.__webglFramebuffer[pe][ve],E,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ve);else Me(k.__webglFramebuffer[pe],E,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);d(S)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let pe=0,ve=Q.length;pe<ve;pe++){let at=Q[pe],ie=n.get(at);t.bindTexture(i.TEXTURE_2D,ie.__webglTexture),he(i.TEXTURE_2D,at),Me(k.__webglFramebuffer,E,at,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,0),d(at)&&m(i.TEXTURE_2D)}t.unbindTexture()}else{let pe=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(pe=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,$.__webglTexture),he(pe,S),S.mipmaps&&S.mipmaps.length>0)for(let ve=0;ve<S.mipmaps.length;ve++)Me(k.__webglFramebuffer[ve],E,S,i.COLOR_ATTACHMENT0,pe,ve);else Me(k.__webglFramebuffer,E,S,i.COLOR_ATTACHMENT0,pe,0);d(S)&&m(pe),t.unbindTexture()}E.depthBuffer&&Ne(E)}function ot(E){let S=E.textures;for(let k=0,$=S.length;k<$;k++){let Q=S[k];if(d(Q)){let J=T(E),Te=n.get(Q).__webglTexture;t.bindTexture(J,Te),m(J),t.unbindTexture()}}}let Lt=[],D=[];function Mn(E){if(E.samples>0){if(it(E)===!1){let S=E.textures,k=E.width,$=E.height,Q=i.COLOR_BUFFER_BIT,J=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(E),pe=S.length>1;if(pe)for(let ve=0;ve<S.length;ve++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let ve=0;ve<S.length;ve++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),pe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[ve]);let at=n.get(S[ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,at,0)}i.blitFramebuffer(0,0,k,$,0,0,k,$,Q,i.NEAREST),l===!0&&(Lt.length=0,D.length=0,Lt.push(i.COLOR_ATTACHMENT0+ve),E.depthBuffer&&E.resolveDepthBuffer===!1&&(Lt.push(J),D.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Lt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pe)for(let ve=0;ve<S.length;ve++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,Te.__webglColorRenderbuffer[ve]);let at=n.get(S[ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,at,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let S=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function nt(E){return Math.min(r.maxSamples,E.samples)}function it(E){let S=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Re(E){let S=o.render.frame;u.get(E)!==S&&(u.set(E,S),E.update())}function St(E,S){let k=E.colorSpace,$=E.format,Q=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||k!==or&&k!==xi&&(ht.getTransfer(k)===_t?($!==Cn||Q!==Zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),S}function Ce(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=P,this.setTexture2D=W,this.setTexture2DArray=X,this.setTexture3D=Z,this.setTextureCube=H,this.rebindTextures=Je,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=ot,this.updateMultisampleRenderTarget=Mn,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=it}function bx(i,e){function t(n,r=xi){let s,o=ht.getTransfer(r);if(n===Zn)return i.UNSIGNED_BYTE;if(n===ya)return i.UNSIGNED_SHORT_4_4_4_4;if(n===va)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===dc)return i.BYTE;if(n===pc)return i.SHORT;if(n===ki)return i.UNSIGNED_SHORT;if(n===_a)return i.INT;if(n===Vi)return i.UNSIGNED_INT;if(n===Jn)return i.FLOAT;if(n===Hi)return i.HALF_FLOAT;if(n===gc)return i.ALPHA;if(n===xc)return i.RGB;if(n===Cn)return i.RGBA;if(n===_c)return i.LUMINANCE;if(n===yc)return i.LUMINANCE_ALPHA;if(n===nr)return i.DEPTH_COMPONENT;if(n===sr)return i.DEPTH_STENCIL;if(n===vc)return i.RED;if(n===Ma)return i.RED_INTEGER;if(n===Mc)return i.RG;if(n===ba)return i.RG_INTEGER;if(n===Sa)return i.RGBA_INTEGER;if(n===Os||n===Bs||n===zs||n===ks)if(o===_t)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Os)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Bs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ks)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Os)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Bs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ks)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wa||n===Ta||n===Aa||n===Ea)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===wa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ta)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Aa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ea)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ca||n===Ra||n===Ia)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ca||n===Ra)return o===_t?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ia)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Pa||n===La||n===Da||n===Ua||n===Na||n===Fa||n===Oa||n===Ba||n===za||n===ka||n===Va||n===Ha||n===Ga||n===Wa)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Pa)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===La)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Da)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ua)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Na)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fa)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oa)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ba)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===za)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ka)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Va)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ha)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ga)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wa)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vs||n===Xa||n===qa)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Vs)return o===_t?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xa)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qa)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bc||n===Ya||n===Za||n===Ja)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Vs)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ya)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Za)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ja)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Sx={type:"move"},Ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let d=t.getJointPose(x,n),m=this._getHandJoint(c,x);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Sx)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new pi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},wx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tx=`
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

}`,Hc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new an,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Zt({vertexShader:wx,fragmentShader:Tx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Wt(new Ps(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gc=class extends ui{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,p=null,g=null,x=new Hc,d=t.getContextAttributes(),m=null,T=null,A=[],v=[],I=new pt,C=null,R=new Bt;R.viewport=new Tt;let M=new Bt;M.viewport=new Tt;let y=[R,M],_=new aa,b=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let te=A[q];return te===void 0&&(te=new Ws,A[q]=te),te.getTargetRaySpace()},this.getControllerGrip=function(q){let te=A[q];return te===void 0&&(te=new Ws,A[q]=te),te.getGripSpace()},this.getHand=function(q){let te=A[q];return te===void 0&&(te=new Ws,A[q]=te),te.getHandSpace()};function L(q){let te=v.indexOf(q.inputSource);if(te===-1)return;let Me=A[te];Me!==void 0&&(Me.update(q.inputSource,q.frame,c||o),Me.dispatchEvent({type:q.type,data:q.inputSource}))}function N(){r.removeEventListener("select",L),r.removeEventListener("selectstart",L),r.removeEventListener("selectend",L),r.removeEventListener("squeeze",L),r.removeEventListener("squeezestart",L),r.removeEventListener("squeezeend",L),r.removeEventListener("end",N),r.removeEventListener("inputsourceschange",W);for(let q=0;q<A.length;q++){let te=v[q];te!==null&&(v[q]=null,A[q].disconnect(te))}b=null,P=null,x.reset(),e.setRenderTarget(m),p=null,f=null,h=null,r=null,T=null,ze.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(m=e.getRenderTarget(),r.addEventListener("select",L),r.addEventListener("selectstart",L),r.addEventListener("selectend",L),r.addEventListener("squeeze",L),r.addEventListener("squeezestart",L),r.addEventListener("squeezeend",L),r.addEventListener("end",N),r.addEventListener("inputsourceschange",W),d.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(I),r.enabledFeatures!==void 0&&r.enabledFeatures.includes("layers")){let Me=null,ue=null,De=null;d.depth&&(De=d.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=d.stencil?sr:nr,ue=d.stencil?fr:Vi);let Ne={colorFormat:t.RGBA8,depthFormat:De,scaleFactor:s};h=new XRWebGLBinding(r,t),f=h.createProjectionLayer(Ne),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),T=new ln(f.textureWidth,f.textureHeight,{format:Cn,type:Zn,depthTexture:new ar(f.textureWidth,f.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:d.stencil,colorSpace:e.outputColorSpace,samples:d.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}else{let Me={antialias:d.antialias,alpha:!0,depth:d.depth,stencil:d.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,Me),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),T=new ln(p.framebufferWidth,p.framebufferHeight,{format:Cn,type:Zn,colorSpace:e.outputColorSpace,stencilBuffer:d.stencil})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ze.setContext(r),ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function W(q){for(let te=0;te<q.removed.length;te++){let Me=q.removed[te],ue=v.indexOf(Me);ue>=0&&(v[ue]=null,A[ue].disconnect(Me))}for(let te=0;te<q.added.length;te++){let Me=q.added[te],ue=v.indexOf(Me);if(ue===-1){for(let Ne=0;Ne<A.length;Ne++)if(Ne>=v.length){v.push(Me),ue=Ne;break}else if(v[Ne]===null){v[Ne]=Me,ue=Ne;break}if(ue===-1)break}let De=A[ue];De&&De.connect(Me)}}let X=new z,Z=new z;function H(q,te,Me){X.setFromMatrixPosition(te.matrixWorld),Z.setFromMatrixPosition(Me.matrixWorld);let ue=X.distanceTo(Z),De=te.projectionMatrix.elements,Ne=Me.projectionMatrix.elements,Je=De[14]/(De[10]-1),bt=De[14]/(De[10]+1),ot=(De[9]+1)/De[5],Lt=(De[9]-1)/De[5],D=(De[8]-1)/De[0],Mn=(Ne[8]+1)/Ne[0],nt=Je*D,it=Je*Mn,Re=ue/(-D+Mn),St=Re*-D;if(te.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(St),q.translateZ(Re),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),De[10]===-1)q.projectionMatrix.copy(te.projectionMatrix),q.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let Ce=Je+Re,E=bt+Re,S=nt-St,k=it+(ue-St),$=ot*bt/E*Ce,Q=Lt*bt/E*Ce;q.projectionMatrix.makePerspective(S,k,$,Q,Ce,E),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function se(q,te){te===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(te.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let te=q.near,Me=q.far;x.texture!==null&&(x.depthNear>0&&(te=x.depthNear),x.depthFar>0&&(Me=x.depthFar)),_.near=M.near=R.near=te,_.far=M.far=R.far=Me,(b!==_.near||P!==_.far)&&(r.updateRenderState({depthNear:_.near,depthFar:_.far}),b=_.near,P=_.far),R.layers.mask=q.layers.mask|2,M.layers.mask=q.layers.mask|4,_.layers.mask=R.layers.mask|M.layers.mask;let ue=q.parent,De=_.cameras;se(_,ue);for(let Ne=0;Ne<De.length;Ne++)se(De[Ne],ue);De.length===2?H(_,R,M):_.projectionMatrix.copy(R.projectionMatrix),re(q,_,ue)};function re(q,te,Me){Me===null?q.matrix.copy(te.matrixWorld):(q.matrix.copy(Me.matrixWorld),q.matrix.invert(),q.matrix.multiply(te.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(te.projectionMatrix),q.projectionMatrixInverse.copy(te.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Vo*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let _e=null;function he(q,te){if(u=te.getViewerPose(c||o),g=te,u!==null){let Me=u.views;p!==null&&(e.setRenderTargetFramebuffer(T,p.framebuffer),e.setRenderTarget(T));let ue=!1;Me.length!==_.cameras.length&&(_.cameras.length=0,ue=!0);for(let Ne=0;Ne<Me.length;Ne++){let Je=Me[Ne],bt=null;if(p!==null)bt=p.getViewport(Je);else{let Lt=h.getViewSubImage(f,Je);bt=Lt.viewport,Ne===0&&(e.setRenderTargetTextures(T,Lt.colorTexture,f.ignoreDepthValues?void 0:Lt.depthStencilTexture),e.setRenderTarget(T))}let ot=y[Ne];ot===void 0&&(ot=new Bt,ot.layers.enable(Ne),ot.viewport=new Tt,y[Ne]=ot),ot.matrix.fromArray(Je.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(Je.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(bt.x,bt.y,bt.width,bt.height),Ne===0&&(_.matrix.copy(ot.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),ue===!0&&_.cameras.push(ot)}let De=r.enabledFeatures;if(De&&De.includes("depth-sensing")){let Ne=h.getDepthInformation(Me[0]);Ne&&Ne.isValid&&Ne.texture&&x.init(e,Ne,r.renderState)}}for(let Me=0;Me<A.length;Me++){let ue=v[Me],De=A[Me];ue!==null&&De!==void 0&&De.update(ue,te,c||o)}_e&&_e(q,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),g=null}let ze=new Sf;ze.setAnimationLoop(he),this.setAnimationLoop=function(q){_e=q},this.dispose=function(){}}},gr=new Xn,Ax=new yt;function Ex(i,e){function t(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function n(d,m){m.color.getRGB(d.fogColor.value,Ac(i)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function r(d,m,T,A,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(d,m):m.isMeshToonMaterial?(s(d,m),h(d,m)):m.isMeshPhongMaterial?(s(d,m),u(d,m)):m.isMeshStandardMaterial?(s(d,m),f(d,m),m.isMeshPhysicalMaterial&&p(d,m,v)):m.isMeshMatcapMaterial?(s(d,m),g(d,m)):m.isMeshDepthMaterial?s(d,m):m.isMeshDistanceMaterial?(s(d,m),x(d,m)):m.isMeshNormalMaterial?s(d,m):m.isLineBasicMaterial?(o(d,m),m.isLineDashedMaterial&&a(d,m)):m.isPointsMaterial?l(d,m,T,A):m.isSpriteMaterial?c(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,t(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,t(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===Jt&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,t(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===Jt&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,t(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,t(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);let T=e.get(m),A=T.envMap,v=T.envMapRotation;A&&(d.envMap.value=A,gr.copy(v),gr.x*=-1,gr.y*=-1,gr.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(gr.y*=-1,gr.z*=-1),d.envMapRotation.value.setFromMatrix4(Ax.makeRotationFromEuler(gr)),d.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,d.aoMapTransform))}function o(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,t(m.map,d.mapTransform))}function a(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function l(d,m,T,A){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*T,d.scale.value=A*.5,m.map&&(d.map.value=m.map,t(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function c(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,t(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function u(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function h(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function f(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function p(d,m,T){d.ior.value=m.ior,m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Jt&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=T.texture,d.transmissionSamplerSize.value.set(T.width,T.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,m){m.matcap&&(d.matcap.value=m.matcap)}function x(d,m){let T=e.get(m).light;d.referencePosition.value.setFromMatrixPosition(T.matrixWorld),d.nearDistance.value=T.shadow.camera.near,d.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Cx(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,A){let v=A.program;n.uniformBlockBinding(T,v)}function c(T,A){let v=r[T.id];v===void 0&&(g(T),v=u(T),r[T.id]=v,T.addEventListener("dispose",d));let I=A.program;n.updateUBOMapping(T,I);let C=e.render.frame;s[T.id]!==C&&(f(T),s[T.id]=C)}function u(T){let A=h();T.__bindingPointIndex=A;let v=i.createBuffer(),I=T.__size,C=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,I,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,v),v}function h(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(T){let A=r[T.id],v=T.uniforms,I=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let C=0,R=v.length;C<R;C++){let M=Array.isArray(v[C])?v[C]:[v[C]];for(let y=0,_=M.length;y<_;y++){let b=M[y];if(p(b,C,y,I)===!0){let P=b.__offset,L=Array.isArray(b.value)?b.value:[b.value],N=0;for(let W=0;W<L.length;W++){let X=L[W],Z=x(X);typeof X=="number"||typeof X=="boolean"?(b.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,P+N,b.__data)):X.isMatrix3?(b.__data[0]=X.elements[0],b.__data[1]=X.elements[1],b.__data[2]=X.elements[2],b.__data[3]=0,b.__data[4]=X.elements[3],b.__data[5]=X.elements[4],b.__data[6]=X.elements[5],b.__data[7]=0,b.__data[8]=X.elements[6],b.__data[9]=X.elements[7],b.__data[10]=X.elements[8],b.__data[11]=0):(X.toArray(b.__data,N),N+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,b.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(T,A,v,I){let C=T.value,R=A+"_"+v;if(I[R]===void 0)return typeof C=="number"||typeof C=="boolean"?I[R]=C:I[R]=C.clone(),!0;{let M=I[R];if(typeof C=="number"||typeof C=="boolean"){if(M!==C)return I[R]=C,!0}else if(M.equals(C)===!1)return M.copy(C),!0}return!1}function g(T){let A=T.uniforms,v=0,I=16;for(let R=0,M=A.length;R<M;R++){let y=Array.isArray(A[R])?A[R]:[A[R]];for(let _=0,b=y.length;_<b;_++){let P=y[_],L=Array.isArray(P.value)?P.value:[P.value];for(let N=0,W=L.length;N<W;N++){let X=L[N],Z=x(X),H=v%I,se=H%Z.boundary,re=H+se;v+=se,re!==0&&I-re<Z.storage&&(v+=I-re),P.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=v,v+=Z.storage}}}let C=v%I;return C>0&&(v+=I-C),T.__size=v,T.__cache={},this}function x(T){let A={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(A.boundary=4,A.storage=4):T.isVector2?(A.boundary=8,A.storage=8):T.isVector3||T.isColor?(A.boundary=16,A.storage=12):T.isVector4?(A.boundary=16,A.storage=16):T.isMatrix3?(A.boundary=48,A.storage=48):T.isMatrix4?(A.boundary=64,A.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),A}function d(T){let A=T.target;A.removeEventListener("dispose",d);let v=o.indexOf(A.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(r[A.id]),delete r[A.id],delete s[A.id]}function m(){for(let T in r)i.deleteBuffer(r[T]);o=[],r={},s={}}return{bind:l,update:c,dispose:m}}var tl=class{constructor(e={}){let{canvas:t=Yu(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),x=new Int32Array(4),d=null,m=null,T=[],A=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=_n,this.toneMapping=gi,this.toneMappingExposure=1;let v=this,I=!1,C=0,R=0,M=null,y=-1,_=null,b=new Tt,P=new Tt,L=null,N=new Ke(0),W=0,X=t.width,Z=t.height,H=1,se=null,re=null,_e=new Tt(0,0,X,Z),he=new Tt(0,0,X,Z),ze=!1,q=new As,te=!1,Me=!1;this.transmissionResolutionScale=1;let ue=new yt,De=new yt,Ne=new z,Je=new Tt,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ot=!1;function Lt(){return M===null?H:1}let D=n;function Mn(w,O){return t.getContext(w,O)}try{let w={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"172"}`),t.addEventListener("webglcontextlost",K,!1),t.addEventListener("webglcontextrestored",ge,!1),t.addEventListener("webglcontextcreationerror",me,!1),D===null){let O="webgl2";if(D=Mn(O,w),D===null)throw Mn(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let nt,it,Re,St,Ce,E,S,k,$,Q,J,Te,pe,ve,at,ie,be,Ue,Oe,Se,rt,qe,Mt,F;function fe(){nt=new X0(D),nt.init(),qe=new bx(D,nt),it=new z0(D,nt,e,qe),Re=new vx(D,nt),it.reverseDepthBuffer&&f&&Re.buffers.depth.setReversed(!0),St=new Z0(D),Ce=new ax,E=new Mx(D,nt,Re,Ce,it,qe,St),S=new V0(v),k=new W0(v),$=new tp(D),Mt=new O0(D,$),Q=new q0(D,$,St,Mt),J=new $0(D,Q,$,St),Oe=new J0(D,it,E),ie=new k0(Ce),Te=new ox(v,S,k,nt,it,Mt,ie),pe=new Ex(v,Ce),ve=new cx,at=new mx(nt),Ue=new F0(v,S,k,Re,J,p,l),be=new _x(v,J,it),F=new Cx(D,St,it,Re),Se=new B0(D,nt,St),rt=new Y0(D,nt,St),St.programs=Te.programs,v.capabilities=it,v.extensions=nt,v.properties=Ce,v.renderLists=ve,v.shadowMap=be,v.state=Re,v.info=St}fe();let Y=new Gc(v,D);this.xr=Y,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let w=nt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=nt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(w){w!==void 0&&(H=w,this.setSize(X,Z,!1))},this.getSize=function(w){return w.set(X,Z)},this.setSize=function(w,O,V=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=w,Z=O,t.width=Math.floor(w*H),t.height=Math.floor(O*H),V===!0&&(t.style.width=w+"px",t.style.height=O+"px"),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(X*H,Z*H).floor()},this.setDrawingBufferSize=function(w,O,V){X=w,Z=O,H=V,t.width=Math.floor(w*V),t.height=Math.floor(O*V),this.setViewport(0,0,w,O)},this.getCurrentViewport=function(w){return w.copy(b)},this.getViewport=function(w){return w.copy(_e)},this.setViewport=function(w,O,V,G){w.isVector4?_e.set(w.x,w.y,w.z,w.w):_e.set(w,O,V,G),Re.viewport(b.copy(_e).multiplyScalar(H).round())},this.getScissor=function(w){return w.copy(he)},this.setScissor=function(w,O,V,G){w.isVector4?he.set(w.x,w.y,w.z,w.w):he.set(w,O,V,G),Re.scissor(P.copy(he).multiplyScalar(H).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(w){Re.setScissorTest(ze=w)},this.setOpaqueSort=function(w){se=w},this.setTransparentSort=function(w){re=w},this.getClearColor=function(w){return w.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor.apply(Ue,arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha.apply(Ue,arguments)},this.clear=function(w=!0,O=!0,V=!0){let G=0;if(w){let B=!1;if(M!==null){let ne=M.texture.format;B=ne===Sa||ne===ba||ne===Ma}if(B){let ne=M.texture.type,de=ne===Zn||ne===Vi||ne===ki||ne===fr||ne===ya||ne===va,ye=Ue.getClearColor(),we=Ue.getClearAlpha(),Be=ye.r,ke=ye.g,Ie=ye.b;de?(g[0]=Be,g[1]=ke,g[2]=Ie,g[3]=we,D.clearBufferuiv(D.COLOR,0,g)):(x[0]=Be,x[1]=ke,x[2]=Ie,x[3]=we,D.clearBufferiv(D.COLOR,0,x))}else G|=D.COLOR_BUFFER_BIT}O&&(G|=D.DEPTH_BUFFER_BIT),V&&(G|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",K,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",me,!1),Ue.dispose(),ve.dispose(),at.dispose(),Ce.dispose(),S.dispose(),k.dispose(),J.dispose(),Mt.dispose(),F.dispose(),Te.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Eh),Y.removeEventListener("sessionend",Ch),Zi.stop()};function K(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function ge(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let w=St.autoReset,O=be.enabled,V=be.autoUpdate,G=be.needsUpdate,B=be.type;fe(),St.autoReset=w,be.enabled=O,be.autoUpdate=V,be.needsUpdate=G,be.type=B}function me(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function We(w){let O=w.target;O.removeEventListener("dispose",We),Rt(O)}function Rt(w){Kt(w),Ce.remove(w)}function Kt(w){let O=Ce.get(w).programs;O!==void 0&&(O.forEach(function(V){Te.releaseProgram(V)}),w.isShaderMaterial&&Te.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,V,G,B,ne){O===null&&(O=bt);let de=B.isMesh&&B.matrixWorld.determinant()<0,ye=fd(w,O,V,G,B);Re.setMaterial(G,de);let we=V.index,Be=1;if(G.wireframe===!0){if(we=Q.getWireframeAttribute(V),we===void 0)return;Be=2}let ke=V.drawRange,Ie=V.attributes.position,lt=ke.start*Be,ft=(ke.start+ke.count)*Be;ne!==null&&(lt=Math.max(lt,ne.start*Be),ft=Math.min(ft,(ne.start+ne.count)*Be)),we!==null?(lt=Math.max(lt,0),ft=Math.min(ft,we.count)):Ie!=null&&(lt=Math.max(lt,0),ft=Math.min(ft,Ie.count));let Ft=ft-lt;if(Ft<0||Ft===1/0)return;Mt.setup(B,G,ye,V,we);let It,ut=Se;if(we!==null&&(It=$.get(we),ut=rt,ut.setIndex(It)),B.isMesh)G.wireframe===!0?(Re.setLineWidth(G.wireframeLinewidth*Lt()),ut.setMode(D.LINES)):ut.setMode(D.TRIANGLES);else if(B.isLine){let Le=G.linewidth;Le===void 0&&(Le=1),Re.setLineWidth(Le*Lt()),B.isLineSegments?ut.setMode(D.LINES):B.isLineLoop?ut.setMode(D.LINE_LOOP):ut.setMode(D.LINE_STRIP)}else B.isPoints?ut.setMode(D.POINTS):B.isSprite&&ut.setMode(D.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)ut.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(nt.get("WEBGL_multi_draw"))ut.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Le=B._multiDrawStarts,Yt=B._multiDrawCounts,dt=B._multiDrawCount,Fn=we?$.get(we).bytesPerElement:1,Sr=Ce.get(G).currentProgram.getUniforms();for(let pn=0;pn<dt;pn++)Sr.setValue(D,"_gl_DrawID",pn),ut.render(Le[pn]/Fn,Yt[pn])}else if(B.isInstancedMesh)ut.renderInstances(lt,Ft,B.count);else if(V.isInstancedBufferGeometry){let Le=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Yt=Math.min(V.instanceCount,Le);ut.renderInstances(lt,Ft,Yt)}else ut.render(lt,Ft)};function xt(w,O,V){w.transparent===!0&&w.side===hn&&w.forceSinglePass===!1?(w.side=Jt,w.needsUpdate=!0,ao(w,O,V),w.side=hi,w.needsUpdate=!0,ao(w,O,V),w.side=hn):ao(w,O,V)}this.compile=function(w,O,V=null){V===null&&(V=w),m=at.get(V),m.init(O),A.push(m),V.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),w!==V&&w.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),m.setupLights();let G=new Set;return w.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ne=B.material;if(ne)if(Array.isArray(ne))for(let de=0;de<ne.length;de++){let ye=ne[de];xt(ye,V,B),G.add(ye)}else xt(ne,V,B),G.add(ne)}),A.pop(),m=null,G},this.compileAsync=function(w,O,V=null){let G=this.compile(w,O,V);return new Promise(B=>{function ne(){if(G.forEach(function(de){Ce.get(de).currentProgram.isReady()&&G.delete(de)}),G.size===0){B(w);return}setTimeout(ne,10)}nt.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)})};let Nn=null;function ni(w){Nn&&Nn(w)}function Eh(){Zi.stop()}function Ch(){Zi.start()}let Zi=new Sf;Zi.setAnimationLoop(ni),typeof self<"u"&&Zi.setContext(self),this.setAnimationLoop=function(w){Nn=w,Y.setAnimationLoop(w),w===null?Zi.stop():Zi.start()},Y.addEventListener("sessionstart",Eh),Y.addEventListener("sessionend",Ch),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(O),O=Y.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,O,M),m=at.get(w,A.length),m.init(O),A.push(m),De.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),q.setFromProjectionMatrix(De),Me=this.localClippingEnabled,te=ie.init(this.clippingPlanes,Me),d=ve.get(w,T.length),d.init(),T.push(d),Y.enabled===!0&&Y.isPresenting===!0){let ne=v.xr.getDepthSensingMesh();ne!==null&&wl(ne,O,-1/0,v.sortObjects)}wl(w,O,0,v.sortObjects),d.finish(),v.sortObjects===!0&&d.sort(se,re),ot=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,ot&&Ue.addToRenderList(d,w),this.info.render.frame++,te===!0&&ie.beginShadows();let V=m.state.shadowsArray;be.render(V,w,O),te===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=d.opaque,B=d.transmissive;if(m.setupLights(),O.isArrayCamera){let ne=O.cameras;if(B.length>0)for(let de=0,ye=ne.length;de<ye;de++){let we=ne[de];Ih(G,B,w,we)}ot&&Ue.render(w);for(let de=0,ye=ne.length;de<ye;de++){let we=ne[de];Rh(d,w,we,we.viewport)}}else B.length>0&&Ih(G,B,w,O),ot&&Ue.render(w),Rh(d,w,O);M!==null&&R===0&&(E.updateMultisampleRenderTarget(M),E.updateRenderTargetMipmap(M)),w.isScene===!0&&w.onAfterRender(v,w,O),Mt.resetDefaultState(),y=-1,_=null,A.pop(),A.length>0?(m=A[A.length-1],te===!0&&ie.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,T.pop(),T.length>0?d=T[T.length-1]:d=null};function wl(w,O,V,G){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)V=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||q.intersectsSprite(w)){G&&Je.setFromMatrixPosition(w.matrixWorld).applyMatrix4(De);let de=J.update(w),ye=w.material;ye.visible&&d.push(w,de,ye,V,Je.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||q.intersectsObject(w))){let de=J.update(w),ye=w.material;if(G&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Je.copy(w.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),Je.copy(de.boundingSphere.center)),Je.applyMatrix4(w.matrixWorld).applyMatrix4(De)),Array.isArray(ye)){let we=de.groups;for(let Be=0,ke=we.length;Be<ke;Be++){let Ie=we[Be],lt=ye[Ie.materialIndex];lt&&lt.visible&&d.push(w,de,lt,V,Je.z,Ie)}}else ye.visible&&d.push(w,de,ye,V,Je.z,null)}}let ne=w.children;for(let de=0,ye=ne.length;de<ye;de++)wl(ne[de],O,V,G)}function Rh(w,O,V,G){let B=w.opaque,ne=w.transmissive,de=w.transparent;m.setupLightsView(V),te===!0&&ie.setGlobalState(v.clippingPlanes,V),G&&Re.viewport(b.copy(G)),B.length>0&&oo(B,O,V),ne.length>0&&oo(ne,O,V),de.length>0&&oo(de,O,V),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function Ih(w,O,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[G.id]===void 0&&(m.state.transmissionRenderTarget[G.id]=new ln(1,1,{generateMipmaps:!0,type:nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float")?Hi:Zn,minFilter:zi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ht.workingColorSpace}));let ne=m.state.transmissionRenderTarget[G.id],de=G.viewport||b;ne.setSize(de.z*v.transmissionResolutionScale,de.w*v.transmissionResolutionScale);let ye=v.getRenderTarget();v.setRenderTarget(ne),v.getClearColor(N),W=v.getClearAlpha(),W<1&&v.setClearColor(16777215,.5),v.clear(),ot&&Ue.render(V);let we=v.toneMapping;v.toneMapping=gi;let Be=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),m.setupLightsView(G),te===!0&&ie.setGlobalState(v.clippingPlanes,G),oo(w,V,G),E.updateMultisampleRenderTarget(ne),E.updateRenderTargetMipmap(ne),nt.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let Ie=0,lt=O.length;Ie<lt;Ie++){let ft=O[Ie],Ft=ft.object,It=ft.geometry,ut=ft.material,Le=ft.group;if(ut.side===hn&&Ft.layers.test(G.layers)){let Yt=ut.side;ut.side=Jt,ut.needsUpdate=!0,Ph(Ft,V,G,It,ut,Le),ut.side=Yt,ut.needsUpdate=!0,ke=!0}}ke===!0&&(E.updateMultisampleRenderTarget(ne),E.updateRenderTargetMipmap(ne))}v.setRenderTarget(ye),v.setClearColor(N,W),Be!==void 0&&(G.viewport=Be),v.toneMapping=we}function oo(w,O,V){let G=O.isScene===!0?O.overrideMaterial:null;for(let B=0,ne=w.length;B<ne;B++){let de=w[B],ye=de.object,we=de.geometry,Be=G===null?de.material:G,ke=de.group;ye.layers.test(V.layers)&&Ph(ye,O,V,we,Be,ke)}}function Ph(w,O,V,G,B,ne){w.onBeforeRender(v,O,V,G,B,ne),w.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),B.onBeforeRender(v,O,V,G,w,ne),B.transparent===!0&&B.side===hn&&B.forceSinglePass===!1?(B.side=Jt,B.needsUpdate=!0,v.renderBufferDirect(V,O,G,B,w,ne),B.side=hi,B.needsUpdate=!0,v.renderBufferDirect(V,O,G,B,w,ne),B.side=hn):v.renderBufferDirect(V,O,G,B,w,ne),w.onAfterRender(v,O,V,G,B,ne)}function ao(w,O,V){O.isScene!==!0&&(O=bt);let G=Ce.get(w),B=m.state.lights,ne=m.state.shadowsArray,de=B.state.version,ye=Te.getParameters(w,B.state,ne,O,V),we=Te.getProgramCacheKey(ye),Be=G.programs;G.environment=w.isMeshStandardMaterial?O.environment:null,G.fog=O.fog,G.envMap=(w.isMeshStandardMaterial?k:S).get(w.envMap||G.environment),G.envMapRotation=G.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,Be===void 0&&(w.addEventListener("dispose",We),Be=new Map,G.programs=Be);let ke=Be.get(we);if(ke!==void 0){if(G.currentProgram===ke&&G.lightsStateVersion===de)return Dh(w,ye),ke}else ye.uniforms=Te.getUniforms(w),w.onBeforeCompile(ye,v),ke=Te.acquireProgram(ye,we),Be.set(we,ke),G.uniforms=ye.uniforms;let Ie=G.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ie.clippingPlanes=ie.uniform),Dh(w,ye),G.needsLights=pd(w),G.lightsStateVersion=de,G.needsLights&&(Ie.ambientLightColor.value=B.state.ambient,Ie.lightProbe.value=B.state.probe,Ie.directionalLights.value=B.state.directional,Ie.directionalLightShadows.value=B.state.directionalShadow,Ie.spotLights.value=B.state.spot,Ie.spotLightShadows.value=B.state.spotShadow,Ie.rectAreaLights.value=B.state.rectArea,Ie.ltc_1.value=B.state.rectAreaLTC1,Ie.ltc_2.value=B.state.rectAreaLTC2,Ie.pointLights.value=B.state.point,Ie.pointLightShadows.value=B.state.pointShadow,Ie.hemisphereLights.value=B.state.hemi,Ie.directionalShadowMap.value=B.state.directionalShadowMap,Ie.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ie.spotShadowMap.value=B.state.spotShadowMap,Ie.spotLightMatrix.value=B.state.spotLightMatrix,Ie.spotLightMap.value=B.state.spotLightMap,Ie.pointShadowMap.value=B.state.pointShadowMap,Ie.pointShadowMatrix.value=B.state.pointShadowMatrix),G.currentProgram=ke,G.uniformsList=null,ke}function Lh(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=Yr.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function Dh(w,O){let V=Ce.get(w);V.outputColorSpace=O.outputColorSpace,V.batching=O.batching,V.batchingColor=O.batchingColor,V.instancing=O.instancing,V.instancingColor=O.instancingColor,V.instancingMorph=O.instancingMorph,V.skinning=O.skinning,V.morphTargets=O.morphTargets,V.morphNormals=O.morphNormals,V.morphColors=O.morphColors,V.morphTargetsCount=O.morphTargetsCount,V.numClippingPlanes=O.numClippingPlanes,V.numIntersection=O.numClipIntersection,V.vertexAlphas=O.vertexAlphas,V.vertexTangents=O.vertexTangents,V.toneMapping=O.toneMapping}function fd(w,O,V,G,B){O.isScene!==!0&&(O=bt),E.resetTextureUnits();let ne=O.fog,de=G.isMeshStandardMaterial?O.environment:null,ye=M===null?v.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:or,we=(G.isMeshStandardMaterial?k:S).get(G.envMap||de),Be=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,ke=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ie=!!V.morphAttributes.position,lt=!!V.morphAttributes.normal,ft=!!V.morphAttributes.color,Ft=gi;G.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(Ft=v.toneMapping);let It=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ut=It!==void 0?It.length:0,Le=Ce.get(G),Yt=m.state.lights;if(te===!0&&(Me===!0||w!==_)){let tn=w===_&&G.id===y;ie.setState(G,w,tn)}let dt=!1;G.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==Yt.state.version||Le.outputColorSpace!==ye||B.isBatchedMesh&&Le.batching===!1||!B.isBatchedMesh&&Le.batching===!0||B.isBatchedMesh&&Le.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Le.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Le.instancing===!1||!B.isInstancedMesh&&Le.instancing===!0||B.isSkinnedMesh&&Le.skinning===!1||!B.isSkinnedMesh&&Le.skinning===!0||B.isInstancedMesh&&Le.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Le.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Le.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Le.instancingMorph===!1&&B.morphTexture!==null||Le.envMap!==we||G.fog===!0&&Le.fog!==ne||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==ie.numPlanes||Le.numIntersection!==ie.numIntersection)||Le.vertexAlphas!==Be||Le.vertexTangents!==ke||Le.morphTargets!==Ie||Le.morphNormals!==lt||Le.morphColors!==ft||Le.toneMapping!==Ft||Le.morphTargetsCount!==ut)&&(dt=!0):(dt=!0,Le.__version=G.version);let Fn=Le.currentProgram;dt===!0&&(Fn=ao(G,O,B));let Sr=!1,pn=!1,os=!1,Et=Fn.getUniforms(),bn=Le.uniforms;if(Re.useProgram(Fn.program)&&(Sr=!0,pn=!0,os=!0),G.id!==y&&(y=G.id,pn=!0),Sr||_!==w){Re.buffers.depth.getReversed()?(ue.copy(w.projectionMatrix),Ju(ue),$u(ue),Et.setValue(D,"projectionMatrix",ue)):Et.setValue(D,"projectionMatrix",w.projectionMatrix),Et.setValue(D,"viewMatrix",w.matrixWorldInverse);let sn=Et.map.cameraPosition;sn!==void 0&&sn.setValue(D,Ne.setFromMatrixPosition(w.matrixWorld)),it.logarithmicDepthBuffer&&Et.setValue(D,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Et.setValue(D,"isOrthographic",w.isOrthographicCamera===!0),_!==w&&(_=w,pn=!0,os=!0)}if(B.isSkinnedMesh){Et.setOptional(D,B,"bindMatrix"),Et.setOptional(D,B,"bindMatrixInverse");let tn=B.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),Et.setValue(D,"boneTexture",tn.boneTexture,E))}B.isBatchedMesh&&(Et.setOptional(D,B,"batchingTexture"),Et.setValue(D,"batchingTexture",B._matricesTexture,E),Et.setOptional(D,B,"batchingIdTexture"),Et.setValue(D,"batchingIdTexture",B._indirectTexture,E),Et.setOptional(D,B,"batchingColorTexture"),B._colorsTexture!==null&&Et.setValue(D,"batchingColorTexture",B._colorsTexture,E));let Sn=V.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&Oe.update(B,V,Fn),(pn||Le.receiveShadow!==B.receiveShadow)&&(Le.receiveShadow=B.receiveShadow,Et.setValue(D,"receiveShadow",B.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(bn.envMap.value=we,bn.flipEnvMap.value=we.isCubeTexture&&we.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&O.environment!==null&&(bn.envMapIntensity.value=O.environmentIntensity),pn&&(Et.setValue(D,"toneMappingExposure",v.toneMappingExposure),Le.needsLights&&dd(bn,os),ne&&G.fog===!0&&pe.refreshFogUniforms(bn,ne),pe.refreshMaterialUniforms(bn,G,H,Z,m.state.transmissionRenderTarget[w.id]),Yr.upload(D,Lh(Le),bn,E)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Yr.upload(D,Lh(Le),bn,E),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Et.setValue(D,"center",B.center),Et.setValue(D,"modelViewMatrix",B.modelViewMatrix),Et.setValue(D,"normalMatrix",B.normalMatrix),Et.setValue(D,"modelMatrix",B.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let tn=G.uniformsGroups;for(let sn=0,Tl=tn.length;sn<Tl;sn++){let Ji=tn[sn];F.update(Ji,Fn),F.bind(Ji,Fn)}}return Fn}function dd(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function pd(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(w,O,V){Ce.get(w.texture).__webglTexture=O,Ce.get(w.depthTexture).__webglTexture=V;let G=Ce.get(w);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=V===void 0,G.__autoAllocateDepthBuffer||nt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,O){let V=Ce.get(w);V.__webglFramebuffer=O,V.__useDefaultFramebuffer=O===void 0};let md=D.createFramebuffer();this.setRenderTarget=function(w,O=0,V=0){M=w,C=O,R=V;let G=!0,B=null,ne=!1,de=!1;if(w){let we=Ce.get(w);if(we.__useDefaultFramebuffer!==void 0)Re.bindFramebuffer(D.FRAMEBUFFER,null),G=!1;else if(we.__webglFramebuffer===void 0)E.setupRenderTarget(w);else if(we.__hasExternalTextures)E.rebindTextures(w,Ce.get(w.texture).__webglTexture,Ce.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ie=w.depthTexture;if(we.__boundDepthTexture!==Ie){if(Ie!==null&&Ce.has(Ie)&&(w.width!==Ie.image.width||w.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(w)}}let Be=w.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(de=!0);let ke=Ce.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ke[O])?B=ke[O][V]:B=ke[O],ne=!0):w.samples>0&&E.useMultisampledRTT(w)===!1?B=Ce.get(w).__webglMultisampledFramebuffer:Array.isArray(ke)?B=ke[V]:B=ke,b.copy(w.viewport),P.copy(w.scissor),L=w.scissorTest}else b.copy(_e).multiplyScalar(H).floor(),P.copy(he).multiplyScalar(H).floor(),L=ze;if(V!==0&&(B=md),Re.bindFramebuffer(D.FRAMEBUFFER,B)&&G&&Re.drawBuffers(w,B),Re.viewport(b),Re.scissor(P),Re.setScissorTest(L),ne){let we=Ce.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+O,we.__webglTexture,V)}else if(de){let we=Ce.get(w.texture),Be=O;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,we.__webglTexture,V,Be)}else if(w!==null&&V!==0){let we=Ce.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,we.__webglTexture,V)}y=-1},this.readRenderTargetPixels=function(w,O,V,G,B,ne,de){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=Ce.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&de!==void 0&&(ye=ye[de]),ye){Re.bindFramebuffer(D.FRAMEBUFFER,ye);try{let we=w.texture,Be=we.format,ke=we.type;if(!it.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!it.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-G&&V>=0&&V<=w.height-B&&D.readPixels(O,V,G,B,qe.convert(Be),qe.convert(ke),ne)}finally{let we=M!==null?Ce.get(M).__webglFramebuffer:null;Re.bindFramebuffer(D.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(w,O,V,G,B,ne,de){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=Ce.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&de!==void 0&&(ye=ye[de]),ye){let we=w.texture,Be=we.format,ke=we.type;if(!it.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!it.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=w.width-G&&V>=0&&V<=w.height-B){Re.bindFramebuffer(D.FRAMEBUFFER,ye);let Ie=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ie),D.bufferData(D.PIXEL_PACK_BUFFER,ne.byteLength,D.STREAM_READ),D.readPixels(O,V,G,B,qe.convert(Be),qe.convert(ke),0);let lt=M!==null?Ce.get(M).__webglFramebuffer:null;Re.bindFramebuffer(D.FRAMEBUFFER,lt);let ft=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Zu(D,ft,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ie),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ne),D.deleteBuffer(Ie),D.deleteSync(ft),ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,O=null,V=0){w.isTexture!==!0&&(dr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,w=arguments[1]);let G=Math.pow(2,-V),B=Math.floor(w.image.width*G),ne=Math.floor(w.image.height*G),de=O!==null?O.x:0,ye=O!==null?O.y:0;E.setTexture2D(w,0),D.copyTexSubImage2D(D.TEXTURE_2D,V,0,0,de,ye,B,ne),Re.unbindTexture()};let gd=D.createFramebuffer(),xd=D.createFramebuffer();this.copyTextureToTexture=function(w,O,V=null,G=null,B=0,ne=null){w.isTexture!==!0&&(dr("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,w=arguments[1],O=arguments[2],ne=arguments[3]||0,V=null),ne===null&&(B!==0?(dr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ne=B,B=0):ne=0);let de,ye,we,Be,ke,Ie,lt,ft,Ft,It=w.isCompressedTexture?w.mipmaps[ne]:w.image;if(V!==null)de=V.max.x-V.min.x,ye=V.max.y-V.min.y,we=V.isBox3?V.max.z-V.min.z:1,Be=V.min.x,ke=V.min.y,Ie=V.isBox3?V.min.z:0;else{let Sn=Math.pow(2,-B);de=Math.floor(It.width*Sn),ye=Math.floor(It.height*Sn),w.isDataArrayTexture?we=It.depth:w.isData3DTexture?we=Math.floor(It.depth*Sn):we=1,Be=0,ke=0,Ie=0}G!==null?(lt=G.x,ft=G.y,Ft=G.z):(lt=0,ft=0,Ft=0);let ut=qe.convert(O.format),Le=qe.convert(O.type),Yt;O.isData3DTexture?(E.setTexture3D(O,0),Yt=D.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(E.setTexture2DArray(O,0),Yt=D.TEXTURE_2D_ARRAY):(E.setTexture2D(O,0),Yt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,O.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,O.unpackAlignment);let dt=D.getParameter(D.UNPACK_ROW_LENGTH),Fn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Sr=D.getParameter(D.UNPACK_SKIP_PIXELS),pn=D.getParameter(D.UNPACK_SKIP_ROWS),os=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,It.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,It.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Be),D.pixelStorei(D.UNPACK_SKIP_ROWS,ke),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ie);let Et=w.isDataArrayTexture||w.isData3DTexture,bn=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){let Sn=Ce.get(w),tn=Ce.get(O),sn=Ce.get(Sn.__renderTarget),Tl=Ce.get(tn.__renderTarget);Re.bindFramebuffer(D.READ_FRAMEBUFFER,sn.__webglFramebuffer),Re.bindFramebuffer(D.DRAW_FRAMEBUFFER,Tl.__webglFramebuffer);for(let Ji=0;Ji<we;Ji++)Et&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ce.get(w).__webglTexture,B,Ie+Ji),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ce.get(O).__webglTexture,ne,Ft+Ji)),D.blitFramebuffer(Be,ke,de,ye,lt,ft,de,ye,D.DEPTH_BUFFER_BIT,D.NEAREST);Re.bindFramebuffer(D.READ_FRAMEBUFFER,null),Re.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(B!==0||w.isRenderTargetTexture||Ce.has(w)){let Sn=Ce.get(w),tn=Ce.get(O);Re.bindFramebuffer(D.READ_FRAMEBUFFER,gd),Re.bindFramebuffer(D.DRAW_FRAMEBUFFER,xd);for(let sn=0;sn<we;sn++)Et?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Sn.__webglTexture,B,Ie+sn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Sn.__webglTexture,B),bn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,tn.__webglTexture,ne,Ft+sn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,tn.__webglTexture,ne),B!==0?D.blitFramebuffer(Be,ke,de,ye,lt,ft,de,ye,D.COLOR_BUFFER_BIT,D.NEAREST):bn?D.copyTexSubImage3D(Yt,ne,lt,ft,Ft+sn,Be,ke,de,ye):D.copyTexSubImage2D(Yt,ne,lt,ft,Be,ke,de,ye);Re.bindFramebuffer(D.READ_FRAMEBUFFER,null),Re.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else bn?w.isDataTexture||w.isData3DTexture?D.texSubImage3D(Yt,ne,lt,ft,Ft,de,ye,we,ut,Le,It.data):O.isCompressedArrayTexture?D.compressedTexSubImage3D(Yt,ne,lt,ft,Ft,de,ye,we,ut,It.data):D.texSubImage3D(Yt,ne,lt,ft,Ft,de,ye,we,ut,Le,It):w.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ne,lt,ft,de,ye,ut,Le,It.data):w.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ne,lt,ft,It.width,It.height,ut,It.data):D.texSubImage2D(D.TEXTURE_2D,ne,lt,ft,de,ye,ut,Le,It);D.pixelStorei(D.UNPACK_ROW_LENGTH,dt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Fn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Sr),D.pixelStorei(D.UNPACK_SKIP_ROWS,pn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,os),ne===0&&O.generateMipmaps&&D.generateMipmap(Yt),Re.unbindTexture()},this.copyTextureToTexture3D=function(w,O,V=null,G=null,B=0){return w.isTexture!==!0&&(dr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,G=arguments[1]||null,w=arguments[2],O=arguments[3],B=arguments[4]||0),dr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,O,V,G,B)},this.initRenderTarget=function(w){Ce.get(w).__webglFramebuffer===void 0&&E.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?E.setTextureCube(w,0):w.isData3DTexture?E.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?E.setTexture2DArray(w,0):E.setTexture2D(w,0),Re.unbindTexture()},this.resetState=function(){C=0,R=0,M=null,Re.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};var Xs=new z;function Rn(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;Xs.copy(e),Xs[n]=0,Xs.normalize();let c=.5*o/(o+a),u=1-Xs.angleTo(i)/l;return Math.sign(Xs[t])===1?u*c:a/(o+a)+c+c*(1-u)}var il=class extends qn{constructor(e=1,t=1,n=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,t/2,n/2,s),super(1,1,1,r,r,r),r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new z,l=new z,c=new z(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,g=new z,x=.5/r;for(let d=0,m=0;d<u.length;d+=3,m+=2)switch(a.fromArray(u,d),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),u[d+0]=c.x*Math.sign(a.x)+l.x*s,u[d+1]=c.y*Math.sign(a.y)+l.y*s,u[d+2]=c.z*Math.sign(a.z)+l.z*s,h[d+0]=l.x,h[d+1]=l.y,h[d+2]=l.z,Math.floor(d/p)){case 0:g.set(1,0,0),f[m+0]=Rn(g,l,"z","y",s,n),f[m+1]=1-Rn(g,l,"y","z",s,t);break;case 1:g.set(-1,0,0),f[m+0]=1-Rn(g,l,"z","y",s,n),f[m+1]=1-Rn(g,l,"y","z",s,t);break;case 2:g.set(0,1,0),f[m+0]=1-Rn(g,l,"x","z",s,e),f[m+1]=Rn(g,l,"z","x",s,n);break;case 3:g.set(0,-1,0),f[m+0]=1-Rn(g,l,"x","z",s,e),f[m+1]=1-Rn(g,l,"z","x",s,n);break;case 4:g.set(0,0,1),f[m+0]=1-Rn(g,l,"x","y",s,e),f[m+1]=1-Rn(g,l,"y","x",s,t);break;case 5:g.set(0,0,-1),f[m+0]=Rn(g,l,"x","y",s,e),f[m+1]=1-Rn(g,l,"y","x",s,t);break}}};function Rf(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new Ut,c=0;for(let u=0;u<i.length;++u){let h=i[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(h.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(h.morphAttributes[p])}if(e){let p;if(t)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,h=[];for(let f=0;f<i.length;++f){let p=i[f].index;for(let g=0;g<p.count;++g)h.push(p.getX(g)+u);u+=i[f].attributes.position.count}l.setIndex(h)}for(let u in s){let h=Cf(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let p=[];for(let x=0;x<o[u].length;++x)p.push(o[u][x][f]);let g=Cf(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function Cf(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new Dt(o,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let f=0,p=u.count;f<p;f++)for(let g=0;g<t;g++){let x=u.getComponent(f,g);a.setComponent(f+h,g,x)}}else o.set(u.array,l);l+=u.count*t}return r!==void 0&&(a.gpuType=r),a}var In=(...i)=>new z(...i),ee=Math.PI,Ee=(i,e=0,t=0,n=0)=>{let r=new pi;return i?.add(r),r.position.set(e,t,n),r},If=78,ae=()=>(If=If*16807%2147483647)/2147483647,Qe=[14068874,2],Xe=[9659470,2],st=1579034,xe=[10593444,8,0,.7],Ze=[11635284,-1,0,.6],gt=[16773335,0],un=15129024,yn=[16766608,-1,1.6],Gi=[16720909,-1,1.8],Ys=[7626068,5],$t=[5795451,5,.25,.9],Ct={witness:{value:null},fabric:{value:null},props:{value:null},sky:{value:null},nerve:{value:0},jaw:{value:0},alarm:{value:0},blink:{value:0},lightning:{value:0},atlas:{value:null},face:{value:null},photo:{value:null},contactA:{value:In(0,-50,0)},contactB:{value:In(0,-50,0)},time:{value:0},beam:{value:1},power:{value:0},shadow:{value:null},lightMatrix:{value:new yt},shade:{value:0},drive:{value:0}},Pf=new Zt({uniforms:Ct,side:hn,vertexShader:`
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
 }`.replace("texture2DGradEXT","textureGrad")});async function Lf(i){let e=new Us,t=0;await Promise.all(["atlas","photo","face","witness","fabric","props","sky"].map(async n=>{let r=await e.loadAsync("assets/"+n+".webp");r.anisotropy=2,Ct[n].value=r,i(++t/7)}))}var qs=new Map;function Zs(i,e,t,n){let[r,s=-1,o=0,a=0]=Array.isArray(t)?t:[t],l=i+"|"+[r,s,o,a,n];if(qs.has(l))return qs.get(l);let c=e();c.index&&(c=c.toNonIndexed());let u=c.attributes.position.count,h=new Float32Array(u*3),f=new Float32Array(u*3),p=c.attributes.uv,g=[r>>16,r>>8&255,r&255].map(x=>x/255);for(let x=0;x<u;x++)if(h.set(g,x*3),f.set([s,o,a],x*3),n){let d=c.attributes.normal,m=n[Math.abs(d.getX(x))>.7?2:0],T=n[Math.abs(d.getY(x))>.7?2:1];p.setXY(x,p.getX(x)*m,p.getY(x)*T)}return c.setAttribute("pigment",new Dt(h,3)),c.setAttribute("surface",new Dt(f,3)),qs.size<1600&&qs.set(l,c),c}function Jr(i,e,t,n,r){let s=new Wt(r,Pf);return s.position.set(e,t,n),i.add(s),s}function U(i,e,t,n,r,s,o,a,l=0,c=0){let u=c?[r/c,s/c,o/c]:null;return Jr(i,e,t,n,Zs("b"+[r,s,o,l],()=>l?new il(r,s,o,1,l):new qn(r,s,o),a,u))}function $e(i,e,t,n,r,s,o,a,l=10){return Jr(i,e,t,n,Zs("o"+[r,s,o,l],()=>new lr(1,l,Math.ceil(l*.7)).scale(r,s,o),a))}function oe(i,e,t,n,r,s,o,a=r,l=10){return Jr(i,e,t,n,Zs("t"+[r,s,a,l],()=>new Is(r,a,s,l),o))}function Fe(i,e,t,n,r,s=n,o=7){let a=In(...e),l=In(...t),c=oe(i,...a.clone().lerp(l,.5).toArray(),s,l.distanceTo(a),r,n,o);return c.quaternion.setFromUnitVectors(In(0,1,0),l.sub(a).normalize()),c}function Vt(i,e,t,n,r,s,o){return Jr(i,e,t,n,Zs("r"+[r,s],()=>new Ls(r,s,6,24),o))}function vt(i,e=0){i.updateWorldMatrix(!0,!0);let t=i.matrixWorld.clone().invert(),n=new Map,r=[];i.traverse(s=>{if(s.material!==Pf||s.userData.baked)return;let o=new yt().multiplyMatrices(t,s.matrixWorld),a=In().setFromMatrixPosition(o),l=e?[Math.floor(a.x/e),Math.floor((a.y+.15)/3.6),Math.floor(a.z/e)].join():"all";n.has(l)||n.set(l,[]),n.get(l).push(s.geometry.clone().applyMatrix4(o)),r.push(s)}),r.forEach(s=>s.removeFromParent()),e&&i.clear();for(let s of n.values()){let o=Jr(i,0,0,0,Rf(s));for(let a of["normal","pigment"]){let l=o.geometry.attributes[a],c=a==="normal",u=c?new Int8Array(l.array.length):new Uint8Array(l.array.length);for(let h=0;h<u.length;h++)u[h]=Math.round(l.array[h]*(c?127:255));o.geometry.setAttribute(a,new Dt(u,3,!0))}o.geometry.computeBoundingSphere(),o.userData.baked=!0}return i}function Df(){qs.clear()}var Rx=0;function _i(i,e,t,n,r){let s=[],o=[],a=[];for(let c=0;c<=n;c++)for(let u=0;u<=t;u++){let h=u/t,f=c/n,[p,g,x,d=h,m=f]=r(h,f,u,c);if(s.push(p,g,x),o.push(d,m),u&&c){let T=c*(t+1)+u;a.push(T-t-2,T-t-1,T,T-t-2,T,T-1)}}let l=new Ut;return l.setIndex(a),l.setAttribute("position",new mt(s,3)),l.setAttribute("uv",new mt(o,2)),l.computeVertexNormals(),Jr(i,0,0,0,Zs("patch"+Rx++,()=>l,e))}function Uf(i){if(!i||!Number.isInteger(i.stage)||i.stage<0||i.stage>13||i.stage>=5&&!["salon","dining"].includes(i.base))return!1;let e=i.position;return!e||![e.x,e.y,e.z,e.yaw,e.pitch].every(Number.isFinite)||Math.abs(e.x)>14.71||e.z>28.01||e.z<-11.01||e.y<-3.61||e.y>7.21||!Array.isArray(i.items)||!Array.isArray(i.notes)||!i.notes.every(t=>["letter","press","rule","portrait","plate","reel"].includes(t))||!i.items.every(t=>["key","fuse","reel"].includes(t))?!1:(!i.doors||Array.isArray(i.doors)&&i.doors.every(t=>typeof t=="boolean"))&&(!i.swings||Array.isArray(i.swings)&&i.swings.every(t=>t===-1||t===1))}var Ix=`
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
obj4|Open the camera case in the lounge or dining room.|\u06A9\u06CC\u0641 \u062F\u0648\u0631\u0628\u06CC\u0646 \u0631\u0627 \u062F\u0631 \u067E\u0630\u06CC\u0631\u0627\u06CC\u06CC \u06CC\u0627 \u0646\u0627\u0647\u0627\u0631\u062E\u0648\u0631\u06CC \u0628\u0627\u0632 \u06A9\u0646.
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
static|The cable\u2019s cut. Why is it still warm?|\u0633\u06CC\u0645 \u0642\u0637\u0639 \u0634\u062F\u0647. \u067E\u0633 \u0686\u0631\u0627 \u0647\u0646\u0648\u0632 \u06AF\u0631\u0645\u0647\u061F
breaker|Repair breaker|\u062A\u0639\u0645\u06CC\u0631 \u062C\u0639\u0628\u0647\u200C\u0641\u06CC\u0648\u0632
on|The circuit is live.|\u0628\u0631\u0642 \u0648\u0635\u0644 \u0627\u0633\u062A.
setup|Set up camera|\u0622\u0645\u0627\u062F\u0647 \u06A9\u0631\u062F\u0646 \u062F\u0648\u0631\u0628\u06CC\u0646
splice|Thread film and end stream|\u0648\u0635\u0644 \u06A9\u0631\u062F\u0646 \u0641\u06CC\u0644\u0645 \u0648 \u067E\u0627\u06CC\u0627\u0646 \u067E\u062E\u0634
needPower|The sockets are dead. Find the breaker.|\u067E\u0631\u06CC\u0632\u0647\u0627 \u0628\u0631\u0642 \u0646\u062F\u0627\u0631\u0646\u062F. \u062C\u0639\u0628\u0647\u200C\u0641\u06CC\u0648\u0632 \u0631\u0627 \u067E\u06CC\u062F\u0627 \u06A9\u0646.
needFuse|One fuse is missing. Check the kitchen.|\u06CC\u06A9 \u0641\u06CC\u0648\u0632 \u06A9\u0645 \u0627\u0633\u062A. \u0622\u0634\u067E\u0632\u062E\u0627\u0646\u0647 \u0631\u0627 \u0628\u06AF\u0631\u062F.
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
`,Nf=Object.fromEntries(Ix.trim().split(`
`).map(i=>{let[e,...t]=i.split("|");return[e,t]})),qc=i=>i<5?1:i<7?2:i<8?3:i<12?4:5;var le=i=>document.getElementById(i),Px={play:"M6 3.5 20 12 6 20.5Z",continue:"M3 11a9 9 0 1 1 2.4 7M3 4v7h7M12 7v5l3 2",settings:"M9 3l.7-1h4.6l.8 2.8 2 .9 2.7-.8 2.3 4-2 2v2.2l2 2-2.3 4-2.7-.8-2 .9-.8 2.8H9.7L9 19.2l-2-.9-2.7.8-2.3-4 2-2v-2.2l-2-2 2.3-4 2.7.8 2-.9ZM15.6 12a3.6 3.6 0 1 1-7.2 0 3.6 3.6 0 1 1 7.2 0",language:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2c-6 4-6 16 0 20 6-4 6-16 0-20",credits:"M3 5h18v14H3ZM3 9h18M3 15h18M8 5v4m0 6v4M16 5v4m0 6v4",sound:"M3 9h4l5-4v14l-5-4H3ZM16 8q4 4 0 8M19 5q7 7 0 14",mute:"M3 9h4l5-4v14l-5-4H3ZM16 9l6 6m0-6-6 6",full:"M4 10V4h6M14 4h6v6M20 14v6h-6M10 20H4v-6",phones:"M3 16v-4a9 9 0 0 1 18 0v4M3 13h4v8H5q-2 0-2-2ZM21 13h-4v8h2q2 0 2-2Z",bag:"M9 5V2h6v3M5 10q0-5 5-5h4q5 0 5 5v11H5ZM5 13h14M9 13v3",pause:"M7 5h2v14H7ZM15 5h2v14h-2Z",sprint:"M18 4a2 2 0 1 1-4 0 2 2 0 1 1 4 0M5 11l3-4h5l3 5h5M13 7l-4 7-5 6H2M10 14l6 2-1 6",crouch:"M17 5a2 2 0 1 1-4 0 2 2 0 1 1 4 0M13 9l-5 5 8 1 2 6M12 10l5 2 4-2M8 14l-3 5h6",lamp:"M6 4h12v5l-3 4v8H9v-8L6 9ZM6 8h12M12 14v2",record:"M2 6h13v12H2ZM15 10l7-4v12l-7-4Z",use:"M7 12V6a1.5 1.5 0 0 1 3 0v5-8a1.5 1.5 0 0 1 3 0v8-6a1.5 1.5 0 0 1 3 0v6-3a1.5 1.5 0 0 1 3 0v7q0 7-6 7H9L2 12q0-3 3-1l2 2Z"},Lx=i=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="'+(i==="play"?"currentColor":"none")+'" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="'+Px[i]+'"/></svg>';function Kn(i){let e=i==="game"?["game","backup","previous"]:[i];for(let t of e)try{let n=JSON.parse(localStorage.getItem("villa5."+t));if(["game","backup","previous"].includes(t)&&!Uf(n))continue;return n}catch{}return null}function Hn(i,e){try{return localStorage.setItem("villa5."+i,JSON.stringify(e)),!0}catch{return!1}}var Ff={lang:navigator.language.startsWith("fa")?1:0,volume:75,music:56,fx:85,quality:1,sensitivity:50,subtitles:!0,gentle:globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,mute:!1},et={...Ff},Dx=Kn("prefs");for(let[i,e]of Object.entries(Ff)){let t=Dx?.[i];typeof e=="boolean"&&typeof t=="boolean"&&(et[i]=t);let n=i==="lang"?1:i==="quality"?2:100;typeof e=="number"&&Number.isInteger(t)&&t>=0&&t<=n&&(et[i]=t)}var Ve=i=>Nf[i]?.[et.lang]??i;function rl(){document.documentElement.lang=et.lang?"fa":"en";for(let i of document.querySelectorAll("[data-icon],[data-t]")){let{icon:e,t}=i.dataset;i.innerHTML=(e?Lx(e==="sound"&&et.mute?"mute":e):"")+(t?Ve(t):""),e&&i.setAttribute("aria-label",Ve(t||e))}le("logo").innerHTML=et.lang?"\u0648\u06CC\u0644\u0627\u06CC<br>\u0645\u062A\u0631\u0648\u06A9\u0647":"Abandoned<span>Villa</span>";for(let i of["panel","task","sub","notice","prompt","chapter","phones","rec"])le(i).dir=et.lang?"rtl":"ltr"}function Yc(){le("menu").hidden=!1,le("continue").disabled=!Kn("game");let i=t=>{for(let n of le("options").children)n.classList.toggle("selected",t===n)},e=le("continue").disabled?le("new"):le("continue");i(e);for(let t of le("options").children)t.onmouseenter=t.onfocus=()=>{t.disabled||i(t)};le("options").onmouseleave=()=>i(e)}function fn(i,e,t){le("overlay").hidden=!1;let n=le("panel");n.innerHTML="<h2>"+Ve(i)+"</h2>"+e;for(let[r,s]of t){let o=document.createElement("button");o.textContent=Ve(r),o.onclick=s,r===t[0][0]&&(o.className="main"),n.append(o)}n.scrollTop=0}function Zc(i,e,t){function n(){Hn("prefs",et),rl(),t()}if(e){fn("language","",[["English",()=>{et.lang=0,n(),i()}],["\u0641\u0627\u0631\u0633\u06CC",()=>{et.lang=1,n(),i()}],["back",i]]);return}let r="";for(let s of["quality","sensitivity","volume","music","fx","language","subtitles","gentle"]){let o=s==="language"?["English","\u0641\u0627\u0631\u0633\u06CC"]:s==="quality"?["low","medium","high"]:null,a=s==="language"?et.lang:et[s];r+="<label>"+Ve(s)+(o?"<select>"+o.map((l,c)=>'<option value="'+c+'" '+(c===a?"selected":"")+">"+Ve(l)+"</option>").join("")+"</select>":s==="subtitles"||s==="gentle"?'<input type="checkbox" '+(a?"checked":"")+">":'<input type="range" min="0" max="100" value="'+a+'">')+"</label>"}fn("settings",r,[["back",i]]),Array.from(le("panel").querySelectorAll("input,select")).forEach((s,o)=>{let a=["quality","sensitivity","volume","music","fx","lang","subtitles","gentle"][o];s.oninput=()=>{et[a]=s.type==="checkbox"?s.checked:Number(s.value),n(),a==="lang"&&Zc(i,!1,t)}})}var Pn=i=>"<p>"+Ve(i)+"</p>",Of=i=>(i==="portrait"?'<img src="assets/photo.webp" alt="">':i==="plate"?'<h2 dir="ltr">\u2044\u2044\u2044\u2044\u3000 \u2044\u3000 \u2044\u2044\u2044\u2044\u2044\u2044\u2044</h2>':"")+Pn(i+"Text");function Bf(){let i=le("rain"),e=i.getContext("2d"),t=Math.random,n=Array.from({length:226},()=>[t(),t(),.12+t()*.88]),r=0;function s(o){if(requestAnimationFrame(s),le("menu").hidden||o-r<32)return;let a=Math.min(.1,(o-r)*.001);r=o;let l=innerWidth,c=innerHeight;(i.width!==l||i.height!==c)&&(i.width=l,i.height=c),e.clearRect(0,0,l,c),e.strokeStyle="#c8e3f56a",e.lineWidth=.85,e.beginPath();for(let u of n){let h=u[0]*l,f=u[1]*c;e.moveTo(h,f),e.lineTo(h-u[2]*3,f+u[2]*17),u[0]=(u[0]+1-a*u[2]*.115)%1,u[1]=(u[1]+a*u[2]*1.3)%1}e.stroke()}requestAnimationFrame(s)}var kf={wood:[.986,2.695,4.963],stone:[.154,2.127,3.151,4.32],soil:[.21,.927,1.7,2.59,3.52,4.39,5.37],grass:[.16,.77,1.52,2.28,3.11,4.46,5.28],wet:[.65,1.49,2.34,3.31,4.17,5.07],gravel:[.245,1.21,2.15,3.095,4.13,5.115]},Ux=[...Object.keys(kf),"hinge","iron","house","breath","ghost","night","pulse","membrane","rattle"],tt,sl,ol,Kr,yi,$r,Qc,eh,th,nh,ih,rh,sh,oh,Jc,$c=0,Kc=0,al={},jc={},Nx=0,jn=(i,e)=>i+Math.random()*(e-i);function nn(i,e=0){let t=tt.createGain();return t.gain.value=e,t.connect(i),t}function Ln(i,e,t=.16){i.gain.setTargetAtTime(e,tt.currentTime,t)}function ll(){tt&&(Ln(sl,et.mute?0:et.volume/100,.025),Ln(ol,et.music/100,.035),Ln(Kr,et.fx/100,.035))}function zf(i,e){let t=tt.createBufferSource();t.buffer=al[i],t.loop=!0,t.connect(e),t.start()}function ah(){try{if(tt)return tt.resume(),Jc;tt=new(window.AudioContext||window.webkitAudioContext),tt.resume();let i=tt.createDynamicsCompressor();i.threshold.value=-10,i.ratio.value=7,i.connect(tt.destination),sl=nn(i),ol=nn(sl),Kr=nn(sl),ll(),$r=tt.createBiquadFilter(),$r.frequency.value=18e3,$r.connect(Kr),yi=nn($r,1);let e=tt.createConvolver(),t=tt.createBuffer(2,Math.floor(tt.sampleRate*1.72),tt.sampleRate);for(let o=0;o<2;o++){let a=t.getChannelData(o);for(let l=0;l<a.length;l++){let c=l/tt.sampleRate;a[l]=c<.025?0:jn(-1,1)*.12*Math.exp(-4.4*c)}for(let l of[.027,.046,.073,.102])a[Math.floor((l+o*.003)*tt.sampleRate)]=.8}e.buffer=t,yi.connect(e),Qc=nn($r,.19),e.connect(Qc),nh=nn(yi),ih=nn(yi),rh=nn(Kr),sh=nn(ol),oh=nn(ol,1),eh=nn(yi),th=nn(yi);let n=tt.createBuffer(1,tt.sampleRate*2,tt.sampleRate),r=n.getChannelData(0);for(let o=0;o<r.length;o++)r[o]=jn(-1,1);al.noise=n;let s=tt.createBiquadFilter();s.frequency.value=860,s.connect(eh),zf("noise",s);for(let o of[41,82.4,124.1,164]){let a=tt.createOscillator();a.frequency.value=o,a.type="triangle",a.connect(nn(th,40/o)),a.start()}return Jc=Promise.all(Ux.map(async o=>{try{let a=await fetch("assets/sound/"+o+".mp3");if(!a.ok)throw Error("Missing audio");let l=al[o]=await tt.decodeAudioData(await a.arrayBuffer());if(["house","breath","night","pulse"].includes(o)){for(let c=0;c<l.numberOfChannels;c++){let u=l.getChannelData(c),h=Math.floor(.11*l.sampleRate);for(let f=0;f<h;f++)u[f]*=f/h,u[u.length-1-f]*=f/h}zf(o,{house:nh,night:ih,breath:rh,pulse:sh}[o])}}catch(a){console.warn("Audio unavailable",o,a)}})),Jc}catch(i){console.warn("Web Audio unavailable",i)}}function Vf(i){if(!i||!tt.createPanner)return yi;let e=tt.createPanner();return e.panningModel="equalpower",e.refDistance=1.65,e.rolloffFactor=.88,e.setPosition(i.x,i.y+(i.ear||0),i.z),e.connect(yi),e}function Xt(i,e,t,n=0,r=99,s=1,o=0){let a=al[i];if(!a||a.duration<=n)return;let l=tt.createBufferSource(),c=nn(e),u=tt.currentTime+o,h=Math.min(r,a.duration-n)/s;l.buffer=a,l.playbackRate.value=s,c.gain.setValueAtTime(0,u),c.gain.linearRampToValueAtTime(t,u+.008),c.gain.setValueAtTime(t,u+h*.72),c.gain.linearRampToValueAtTime(0,u+h),l.connect(c),l.onended=()=>{l.disconnect(),c.disconnect()},l.start(u,n,Math.min(r,a.duration-n)),Nx++}function jr(i,e,t,n,r=0){let s=tt.createOscillator(),o=tt.currentTime+r,a=nn(i);s.frequency.setValueAtTime(e,o),s.frequency.exponentialRampToValueAtTime(e*.31,o+n),a.gain.setValueAtTime(1e-4,o),a.gain.linearRampToValueAtTime(t,o+.008),a.gain.exponentialRampToValueAtTime(1e-4,o+n),s.connect(a),s.start(o),s.stop(o+n)}function Qr(i,e="player",t=2.7){if(!tt)return;let n=Nh(i),r=kf[n],s=n+e,o=jc[s]===void 0?Math.floor(Math.random()*r.length):(jc[s]+1+Math.floor(Math.random()*(r.length-1)))%r.length;jc[s]=o;let a=Vf(i),l=jn(.89,1.09)*(e==="foe"?.69:e==="friend"?.92:1),c=(t>3?1.13:t<1.6?.38:.82)*jn(.84,1.12);Xt(n,a,c*{wood:.48,grass:2.1,stone:2.6,gravel:.73,wet:1,soil:6.3}[n],r[o],n==="wood"?.96:.56,l),jr(a,e==="foe"?78:jn(106,141),c*(e==="foe"?.44:.077),.146),n==="wood"&&Math.random()<.34&&Xt("wood",a,.62,5.26,1.27,jn(.65,1.11),.097)}function Ge(i,e){if(!tt)return;let t=Vf(e),n=jn(.82,1.13);switch(i){case"hiss":Xt("ghost",t,.84,0,3.3,n);break;case"ghost":Xt("ghost",t,.79,3.2,4.2,n);break;case"snarl":Xt("rattle",t,1.07,.11,3.83,n);break;case"scream":Xt("rattle",t,1.15,4.27,4,n);break;case"inhale":Xt("breath",t,.82,jn(.12,3),2.1,.71);break;case"knock":for(let r of[0,.31,.93])Xt("wood",t,.75,.99,.49,.79,r),jr(t,134,.32,.26,r);break;case"door":case"hinge":case"creep":i!=="creep"&&Xt("hinge",t,.75,.24,.68,n),Xt("wood",t,1.2,5.22,1.46,i==="creep"?.45:n,.135),Xt("iron",t,.39,.2,1.03,i==="creep"?.43:.77,.08);break;case"iron":Xt("iron",t,.78,1.45,.95,n),Xt("iron",t,.61,.19,1.1,.69,.19);break;case"locked":Xt("iron",t,.54,1.62,.65,n),jr(t,166,.18,.11);break;case"latch":case"slam":{let r=["vault","gate"].includes(e?.id);Xt(r?"iron":"hinge",t,i==="slam"?1:.45,r?4.38:5.42,1.85,n),jr(t,117,i==="slam"?.44:.18,.42,.1);break}case"static":Xt("noise",t,.078,0,.32);break;default:Xt("hinge",t,.31,.427,.25,1.4)}}function es(i,e,t,n,r,s,{hidden:o=!1,hush:a=!1,stress:l=0}={}){if(!tt)return;let c=["intro","ending","play","parting","attack"].includes(e),u=e==="intro"||e==="ending";t&&(tt.listener.setPosition(t.x,t.y+1.5,t.z),tt.listener.setOrientation(Math.sin(t.yaw),0,-Math.cos(t.yaw),0,1,0));let h=c&&!a,f=u||t?.z>9;if(Ln(yi,h?1:0,.085),Ln(Qc,f?.034:t?.y<0?.58:.26),$r.frequency.setTargetAtTime(o?620:u?2800:17400,tt.currentTime,.12),Ln(eh,u?.14:f?.054:.014),Ln(ih,u?.68:f?1.62:.125),Ln(th,u?.088:0),Ln(nh,!u&&!r?1.3:0),Ln(rh,h?o?.31:n>3.7?.54:r?.52:l*.15:0),Ln(sh,h&&r?.47:0,.38),Ln(oh,h&&!r?.39:0,.24),!!h&&($c-=i,Kc-=i,(r||o||l>.63)&&Kc<=0&&(Kc=r?.49:o?.92:.73,jr(Kr,99,.29,.198),jr(Kr,71,.18,.166,.175)),!r&&$c<=0)){let p=u?1:jn(.79,1.13);$c=19/p+jn(7,s?14:28),Xt("membrane",oh,u?.54:1,0,19,p)}}function Hf(i){let{layout:e,friend:t,echo:n,ornaments:r}=i,s,o,a,l,c,u,h,f,p,g,x,d,m,T,A=[];function v(){s=-1,o=l=h=u=g=x=m=0,c=p="",a=9,d=!1,T=!1,n.root.visible=!1,i.inGlass=!1;for(let y of r)y.seen=!1,y.mesh.rotation.y=y.initial;A=[]}v();function I(y,_){let b=_.x-y.x,P=_.z-y.z;return(Math.sin(y.yaw)*b-Math.cos(y.yaw)*P)/Math.max(.01,Math.hypot(b,P))}function C(y,_=!1){for(let b of[5.4,4.2,3.2,2.4,1.66])for(let P of[-.24,.19,0]){let L=y.yaw+P+(_?ee:0),N={x:y.x+b*Math.sin(L),z:y.z-b*Math.cos(L),y:y.y};if(!e.hit(N.x,N.z,N.y,.44)&&e.see(y,N)&&Math.abs(N.z)<8.6&&Math.abs(N.x)<11&&(Math.abs(N.z)>3||Math.abs(N.x)>3.4))return N}}function R(y,_){let b=C(_,y==="steps"||y==="breath");if(y==="door"){let P=e.doors.filter(L=>L.id==="door"&&L.block.l===On(_)&&!L.motion&&Pt(_,L)>2.7&&Pt(_,L)<8);if(P.length){let L=P[Math.floor(Math.random()*P.length)];mn(L,!L.open,null,L.open?"slam":"slow",Ge)}else y="whisper"}(y==="shape"||y==="rush")&&(b?(n.root.position.set(b.x,b.y,b.z),n.root.rotation.y=Math.atan2(_.x-b.x,_.z-b.z),n.root.visible=!0,Ge(y==="shape"?"inhale":"snarl",b)):y="silence"),y==="mirror"&&(i.inGlass=!0,d=!0,Ge("hiss",_)),y==="knock"&&Ge("knock",{x:-2,y:_.y+2.9,z:_.z-1}),y==="whisper"&&Ge("hiss",{x:_.x+(Math.random()<.5?2.45:-2.45),y:_.y+1.5,z:_.z+1}),y==="breath"&&Ge("inhale",{x:_.x-.37,y:_.y+1.56,z:_.z+.18}),c=y,u=0,h=0,f=b||{x:_.x-2*Math.sin(_.yaw),y:_.y,z:_.z+2*Math.cos(_.yaw)},o={shape:1.55,silence:3.64,rush:1.82,steps:3.21,mirror:2.6,knock:1.6}[y]||2.45,a=o+9+Math.random()*17,t.root.visible&&(t.startle=y==="knock"?.4:.85)}function M(y,_,b,P,L,N,W,X){let Z=X==="chasing"||X==="attacking";P!==s&&(P===4&&A.push("steps"),P===5&&A.push("door"),P===7&&A.push("silence"),P===9&&A.push("shape"),P===12&&A.push("rush"),A.length&&(a=3.1),s=P),l=W<.15?l+y:0,g=N?g+y:0,N||(T=!1);let H=b.z<8.9;if((Z||!H||P===13)&&(o=0,a=Math.max(a,4)),H&&!Z&&P>=2&&P<13&&(a-=y,N&&!T&&g>3.7&&(T=!0,a=0),!d&&P>3&&On(b)>=0&&On(b)<2&&Math.abs(b.x+7.72)<1.17&&b.z>=-1.96&&b.z<1.38&&Math.cos(b.yaw)>.76?m+=y:m=0,o<=0&&(a<=0||m>.93))){let he=P<4?["knock","steps"]:["steps","door","whisper","silence","flicker","breath"];P>=5&&he.push("shape"),P>=7&&(l>2.7||L)&&he.push("rush"),l>5&&he.push("breath","steps"),he=he.filter(ze=>ze!==p),R(m>.93?"mirror":N?"steps":A.shift()||he[Math.floor(Math.random()*he.length)],b),p=c}let se=!1,re=1,_e=1;if(o>0){if(o-=y,u+=y,c==="silence"&&(se=u<2.76,!se&&!h++&&(Ge("knock",f),Ge("inhale",b))),c==="steps"&&h<4&&u>h*.614){let he=h*.186;Qr({x:f.x*(1-he)+b.x*he,z:f.z*(1-he)+b.z*he,y:b.y},"foe",2.4),h++}if(c==="flicker"||c==="silence"||c==="rush"){let he=Math.pow(Math.max(0,Math.sin(u*14.8+Math.cos(u*4))),4);_e=c==="silence"?.08:1-he,re=c==="silence"?.65:1-.63*he}if(c==="shape"||c==="rush"){let he=n.root.position;if(n.animate(_,y,0,!1,.72,c==="shape"?"observing":"stalking"),c==="rush"&&u>.77){let ze=Pt(he,b);ze>.83&&e.move(he,(b.x-he.x)/ze*y*5.15,(b.z-he.z)/ze*y*5.15),h++||(Ge("scream",he),_e=.07)}(I(b,he)<.33||!e.see(b,he)||Pt(he,b)<.75)&&(o=0)}}if(o<=0&&(i.inGlass=!1,n.root.visible=!1),i.inGlass&&(n.root.position.set(-7.72,b.y+.02,-1.47),n.root.rotation.y=ee,n.animate(_,y,0,!1,.66,"observing"),n.root.visible=!1),P>=4)for(let he of r){let ze=he.mesh.position;Pt(b,ze)>7||Math.abs(ze.y-b.y)>3.2||(I(b,ze)>.75&&e.see(b,{x:ze.x,z:ze.z,y:b.y})&&(he.seen=!0),he.seen&&I(b,ze)<-.27&&he.mesh.rotation.y===he.initial&&(he.mesh.rotation.y+=ee,he.seen=!1,Ge("click",ze)))}return x+=(Math.min(1,(Z?.92:0)+(o>0?.66:.03)+P*.016+(N?.16:0))-x)*Math.min(1,y*2.7),Ct.lightning.value=H?0:Math.pow(Math.max(0,Math.sin(_*.357)),145)*(.48+.26*Math.cos(_*22)),{lamps:_e,beam:re,hush:se,stress:x}}return{reset:v,tick:M,trigger:R,get active(){return o>0?c:null}}}function Gf(){let i=[],e=null;return{reset(){i=[],e=null},sample(t,n){if(e=e===null?0:e-t,e>1e-8)return;e=e<=-1/3?1/3:e+1/3;let r=n();r&&(i.length===45&&i.shift(),i.push(r))},flush(t){if(!i.length)return 0;let n=i.length;for(;n>0;){if(t(i.slice(-n)))return i=[],n;n=Math.floor(n/2)}return 0}}}function Wf(i){return Array.isArray(i)?i.slice(-45).filter(e=>typeof e=="string"&&e.startsWith("data:image/jpeg;base64,")&&e.length>23&&e.length<512*1024):[]}var cl=document.createElement("canvas");cl.width=320;cl.height=180;var Xf=cl.getContext("2d",{alpha:!1}),ch=Gf(),Wi;function ts(){ch.reset()}function Fx(){let i=le("view");if(!Xf||!i.width||!i.height)return;let e=Math.min(i.height,i.width*9/16),t=e*16/9;return Xf.drawImage(i,(i.width-t)/2,(i.height-e)/2,t,e,0,0,320,180),cl.toDataURL("image/jpeg",.63)}function qf(i){ch.sample(i,Fx)}function ns(){return ch.flush(i=>Hn("tape",i))}function Yf(i){clearInterval(Wi);let e=Wf(Kn("tape"));if(!e.length)return i();let t=0,n=document.documentElement.lang==="fa",r=n?"\u0645\u06A9\u062B":"Pause",s=n?"\u067E\u062E\u0634":"Play";function o(){clearInterval(Wi),i()}fn("tape",'<figure id="replay"><img alt=""><time dir="ltr"></time></figure><input type="range" min="0" max="'+(e.length-1)+'" value="0" dir="ltr" style="display:block;width:min(99%,80dvh);margin:0 auto 8px;accent-color:var(--ember);touch-action:none">',[["back",o],["pause",p]]);let a=le("replay").firstChild,l=le("replay").lastChild,c=le("panel").querySelector("input"),u=le("panel").querySelector("button:last-of-type");a.alt=Ve("tape"),c.setAttribute("aria-label",Ve("tape"));function h(){a.src=e[t],c.value=String(t),l.textContent=(Wi?"\u25B6  ":"\u2161  ")+(t/3).toFixed(1)+" / "+(e.length/3).toFixed(1)+(n?" \u062B\u0627\u0646\u06CC\u0647":" s")}function f(){clearInterval(Wi),Wi=null,u.textContent=s}function p(){Wi?f():(Wi=setInterval(()=>{if(!a.isConnected)return f();document.hidden||(t=(t+1)%e.length,h())},1e3/3),u.textContent=r),h()}c.onpointerdown=()=>{f(),h()},c.oninput=()=>{f(),t=Number(c.value),h()},Wi=null,p()}var Js=(i,e,t)=>({x:i,y:e,z:t}),hl=i=>Js(i.x,i.y,i.z);function Qn(i,e,t,n,r=0){i.root.position.set(e,t,n),i.root.rotation.set(0,r,0),i.root.visible=!0,i.path=[],i.replan=0,i.phase=0}function Zf(i,e,t,n,r,s,o=.36,a=0){let l=e.root,c=l.position;e.replan-=s;let u=hl(c);if(t&&Pt(c,t)>o){for(e.replan<=0&&(e.path=i.layout.path(c,t),e.replan=.56);e.path.length&&Pt(c,e.path[0])<.17;)e.path.shift();let f=e.path[0];if(f){let p=Math.atan2(f.x-c.x,f.z-c.z),g=p-l.rotation.y;l.rotation.y+=Math.atan2(Math.sin(g),Math.cos(g))*Math.min(1,s*9);let x=Math.min(Math.hypot(f.x-c.x,f.z-c.z),n*s);for(let d of i.layout.doors)d.locked||Math.abs(d.block.l*3.6-c.y)>.48||Math.abs(as(d,c.x,c.z))>d.w/2+.24||Math.abs($i(d,c.x,c.z))>1.17||!e.path.slice(0,5).some(T=>$i(d,c.x,c.z)*$i(d,T.x,T.z)<=0&&Math.abs(as(d,T.x,T.z))<d.w*.53)||(d.open||mn(d,!0,c,"hand",Ge),d.motion&&Math.abs(d.angle)<1.17&&(x=0));i.layout.move(c,x*Math.sin(p),x*Math.cos(p))}else n=0}else if(n=0,t){let f=Math.atan2(t.x-c.x,t.z-c.z)-l.rotation.y;l.rotation.y+=Math.atan2(Math.sin(f),Math.cos(f))*Math.min(1,s*5)}let h=Pt(u,c);co(e,h,n)&&Qr(c,e===i.foe?"foe":"friend",n),e.animate(r,s,h/Math.max(s,.001),!1,a,e.behavior)}var Ox=[[0,0,6],[-6,0,-5],[6,0,6],[1.5,0,-6],[-5,3.6,5],[0,3.6,-6],[5,3.6,-6],[0,-3.6,-6],[0,-3.6,3],[0,7.2,-4]];function Jf(i){let{layout:e,foe:t,friend:n}=i,r=t.root.position,s="dormant",o,a=0,l=0,c=!1,u=0,h,f=0;function p(d,m,T=0){d==="chasing"&&s!==d&&Ge("ghost",r),t.behavior=d,s=d,o=m&&hl(m),a=T,t.replan=0}function g(){let d=Math.round(r.y/3.6),m=Ox.filter(T=>Math.round(T[1]/3.6)===d||Math.random()<.14);return Js(...m[Math.floor(Math.random()*m.length)])}function x(d,m,T){let A=Pt(r,d),v=Math.atan2(d.x-r.x,d.z-r.z)-t.root.rotation.y;return A<(m?3.9:T?11.8:7.4)&&(A<1.6||Math.cos(v)>(s==="chasing"?-.45:.14))&&e.see(r,d)}return{get state(){return s},reset(d){h=null,l=0,n.startle=0,c=!1,u=0,f=4,Qn(t,-.05,3.6,-6),p(d>=7?"observing":"dormant",null,4),t.root.visible=d>=7,d===13&&this.final()},final(){Qn(t,0,0,-4),p("chasing",Js(0,0,6)),l=0,f=1.7},hide(d,m,T){c=s!=="dormant"&&x(d,m,T),c&&p("chasing",d)},hear(d,m){s!=="dormant"&&Pt(r,d)<m&&(h=hl(d))},friend(d,m,T,A,v){let I=v?Js(0,0,25):A===6?Js(1.48,0,7.7):T,C=Pt(n.root.position,I);if(n.behavior=v||A===6?"panic":A===5?"afraid":"following",n.startle>0&&A<6){n.startle-=d,n.animate(m,d,0,!1,.95,"afraid");return}Zf(i,n,I,v||A===6||C>6?4.3:2.33,m,d,v||A===6?.44:2.13,A>=5?.88:.06)},tick(d,m,T,A,v,I,C,R){if(C<7)return;s==="dormant"&&this.reset(C),f-=d,u-=d,a-=d;let M=Pt(r,T),y=(!I||c)&&x(T,A,v)&&f<=0;if(I||(c=!1),(y||c)&&M<1.06&&f<=0&&e.see(r,T)){p("attacking",T),R();return}y||c||C===13&&!I?(s!=="chasing"&&s!=="stalking"&&M>5&&C!==13?p("stalking",T,1.9):(s!=="stalking"||a<=0||M<4)&&s!=="chasing"&&p("chasing",T),o=hl(T),l=0):s==="chasing"||s==="stalking"?(l+=d,(l>2||Pt(r,o)<.54)&&p("lost",o,1.21)):h&&u<=0?(p("investigating",h,9),u=1.1):s==="lost"&&a<=0||s==="investigating"&&(a<=0||Pt(r,o)<.68)?(p("searching",null,3.4),Ge("hiss",r)):s==="searching"&&a<=0?p("returning",g(),8):(s==="patrolling"||s==="returning"||s==="observing")&&(a<=0||o&&Pt(r,o)<.55)&&p("patrolling",g(),14),h=null,(s==="searching"||s==="observing")&&(t.root.rotation.y+=d*1.35),Zf(i,t,o,s==="chasing"?C===13?3.89:3.37:s==="stalking"?1.87:s==="investigating"?2.29:1.26,m,d,.24,s==="chasing"?.96:.32)}}}var $s=class i extends Wt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.camera=new Bt;let n=this,r=t.color!==void 0?new Ke(t.color):new Ke(8355711),s=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||i.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,u=new Tn,h=new z,f=new z,p=new z,g=new yt,x=new z(0,0,-1),d=new Tt,m=new z,T=new z,A=new Tt,v=new yt,I=this.camera,C=new ln(s,o,{samples:c,type:Hi}),R=new Zt({name:l.name!==void 0?l.name:"unspecified",uniforms:$a.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});R.uniforms.tDiffuse.value=C.texture,R.uniforms.color.value=r,R.uniforms.textureMatrix.value=v,this.material=R,this.onBeforeRender=function(M,y,_){if(f.setFromMatrixPosition(n.matrixWorld),p.setFromMatrixPosition(_.matrixWorld),g.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(g),m.subVectors(f,p),m.dot(h)>0)return;m.reflect(h).negate(),m.add(f),g.extractRotation(_.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(p),T.subVectors(f,x),T.reflect(h).negate(),T.add(f),I.position.copy(m),I.up.set(0,1,0),I.up.applyMatrix4(g),I.up.reflect(h),I.lookAt(T),I.far=_.far,I.updateMatrixWorld(),I.projectionMatrix.copy(_.projectionMatrix),v.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),v.multiply(I.projectionMatrix),v.multiply(I.matrixWorldInverse),v.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,f),u.applyMatrix4(I.matrixWorldInverse),d.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let b=I.projectionMatrix;A.x=(Math.sign(d.x)+b.elements[8])/b.elements[0],A.y=(Math.sign(d.y)+b.elements[9])/b.elements[5],A.z=-1,A.w=(1+b.elements[10])/b.elements[14],d.multiplyScalar(2/d.dot(A)),b.elements[2]=d.x,b.elements[6]=d.y,b.elements[10]=d.z+1-a,b.elements[14]=d.w,n.visible=!1;let P=M.getRenderTarget(),L=M.xr.enabled,N=M.shadowMap.autoUpdate;M.xr.enabled=!1,M.shadowMap.autoUpdate=!1,M.setRenderTarget(C),M.state.buffers.depth.setMask(!0),M.autoClear===!1&&M.clear(),M.render(y,I),M.xr.enabled=L,M.shadowMap.autoUpdate=N,M.setRenderTarget(P);let W=_.viewport;W!==void 0&&M.state.viewport(W),n.visible=!0},this.getRenderTarget=function(){return C},this.dispose=function(){C.dispose(),n.material.dispose()}}};$s.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function $f(i){let{scene:e,geo:t,layout:n}=i;i.ornaments=[],i.mirrors=[];function r(c,u,h,f,p,g,x,d=0){let m=Ee(t,c,u,h);m.rotation.set(0,f,d,"YXZ"),U(m,0,0,0,p,g,.088,Xe),U(m,0,0,.05,p-.12,g-.12,.04,Ze),U(m,0,0,.078,p-.158,g-.158,.03,st),U(m,0,0,.107,p-.196,g-.196,.018,[16777215,x]);for(let T of[-1,1])for(let A of[-1,1])$e(m,T*(p/2-.078),A*(g/2-.078),.08,.04,.055,.022,Ze,6)}function s(c,u,h,f){for(let p=0;p<f;p++){let g=.073+ae()*.271,x=c+(p-f/2)*.103,d=h+ae()*.12;oe(t,x,u+g/2,d,.034,g,gt,.041),oe(t,x,u+g,d,.005,.041,st),oe(t,x,u+.013,d,.05,.024,un,.056)}}function o(c,u,h,f=0){U(t,c,u,h,.231,.003,.302,[16773324,f]).rotation.y=ae()*3}function a(c,u,h,f){let p=Ee(e,c,u,h);p.rotation.y=f,U(p,0,0,0,.42,.48,.052,Ze,.013),U(p,0,0,.031,.371,.431,.016,[16773594,19]),U(p,0,0,-.031,.371,.431,.016,[15855069,11]),vt(p),i.ornaments.push({mesh:p,initial:f})}for(let c of[0,1]){let u=c*3.6,h=new $s(new Rs(.476,36),{color:10266277,textureWidth:432,textureHeight:488,clipBias:.004,multisample:0});h.scale.y=1.27,h.position.set(-7.72,u+1.88,-2.712);let f=h.onBeforeRender;h.onBeforeRender=function(g,x,d,...m){if(d.userData.insideMirror||x.overrideMaterial||d.position.distanceTo(h.position)>5.8)return;let T=i.echo?.root,A=T?.visible;T&&(T.visible=i.inGlass===!0),h.camera.userData.insideMirror=!0;try{f.call(this,g,x,d,...m)}finally{T&&(T.visible=A)}},i.mirrors.push(h),e.add(h),r(-3.209,u+1.93,2.38,ee/2,1.53,1.62,c?18:19,-.048),r(3.21,u+1.93,2.61,-ee/2,1.58,1.35,c?19:18,.04),r(0,u+1.93,-8.81,0,2.76,1.65,c?19:18,-.045);for(let g of[-1,1])for(let x=0;x<8;x++){let d=g*(.64+ae()*2.57),m=ae()*14.1-7;if(Math.abs(m)<3.29)continue;let T=ae()>.42?Xe:[8485226,5];U(t,d,u+.042,m,.025+ae()*.09,.027,ae()*.29+.065,T).rotation.y=ae()*3}for(let g of[-1,1]){for(let x of[2.26,8.74])for(let d=0;d<6;d++)U(t,g*(4.14+1.26*d),u+.572,x,1.04,.56,.05,Xe,.016);for(let x of[-8.28,-3.84,1.51,8.22]){let d=g*10.91;for(let m=0;m<4;m++)Fe(t,[d,u+3.33,x],[d+g*.25,u+2.65+ae()*.54,x-.5+ae()],.002,un,.001,3)}}for(let g=0;g<74;g++){let x=(ae()>.5?1:-1)*(3.92+ae()*7),d=ae()*16-8;g%7===0?o(x,u+.033,d,g%2?0:9):U(t,x,u+.038,d,.049+ae()*.18,.014,.049+ae()*.14,ae()>.5?Xe:gt).rotation.y=ae()*ee}s(-7.45,u+.82,-2.28,3);let p=Ee(t,0,u+2.47,5.5);oe(p,0,.342,0,.031,.75,xe);for(let g=0;g<8;g++){let x=l(g,8),d=.601*Math.cos(x),m=.601*Math.sin(x);Fe(p,[0,-.27,0],[d,-.15,m],.024,Ze),Fe(p,[0,.38,0],[d,-.15,m],.014,xe),oe(p,d,-.045,m,.046,.183,gt),oe(p,d,-.148,m,.093,.072,Ze,.034),$e(p,d,.092,m,.027,.059,.027,[16757846,-1,.49]),$e(p,d,-.242,m,.019,.089,.019,$t)}Vt(p,0,-.14,0,.6,.025,xe).rotation.x=ee/2}function l(c,u){return c*2*ee/u}r(-11.209,2,5.42,ee/2,2.71,1.63,18,.04),r(10.03,1.96,2.19,0,1.43,1.82,19,-.18),r(-11.2,5.59,5.39,ee/2,2.56,1.73,19,-.025),r(7.7,5.61,2.19,0,1.49,1.57,18),r(-5.42,5.48,-8.78,0,1.03,1.29,19,.07),r(10.67,5.26,-3.16,ee,1.27,1.19,18,.19),s(-7.66,.86,-6.8,3),s(6.88,1.07,-4.51,2),a(-5.51,4.91,2.69,.06),a(-7.88,1.08,-7.07,.21),a(7.82,1.29,-4.69,.08),a(8.15,4.91,-3.64,ee);for(let c=0;c<6;c++){let u=5.5+c*.214;oe(t,u,1.16,-8.52,.063,.24,$t,.076),oe(t,u,1.31,-8.52,.033,.081,$t),oe(t,u,1.36,-8.52,.034,.024,Ze)}for(let c=0;c<6;c++)oe(t,6.11,1.066+.023*c,-8,.182,.026,gt,.154);U(t,7.77,2.51,-8.71,1.85,.13,.076,Xe);for(let c=0;c<5;c++){let u=7.06+c*.34;U(t,u,2.38,-8.61,.045,.243,.047,Xe),U(t,u+.055,2.11,-8.61,.121,.34,.018,xe)}for(let c of[-9,-7.83,-5.75])for(let u=0;u<4;u++)o(c+ae()*.44,.027+u*.004,-6+ae()*.53);for(let c=0;c<3;c++){let u=Ee(t,-4+c*.16,7.2,-4+c*.63);Fe(u,[-5,2.7,0],[2.5,2.41,0],.011,xe);for(let h=0;h<12;h++){let f=-4.5+h*.562,p=2.69-(f+5)*.039;U(u,f,p-.204,0,.33,.417,.016,gt).rotation.z=.055,U(u,f,p-.204,.014,.292,.36,.011,[12627354,h%3===0?19:9]).rotation.z=.055,U(u,f,p,0,.033,.097,.05,Qe)}}for(let c of[-1,1]){for(let u=0;u<10;u++){let h=Ee(t,c*(1.17+u*.61),-1.78+Math.sin(u)*.2,8.78);h.rotation.y=ee,h.rotation.z=ae()*.34-.17,U(h,0,0,0,.508,.594,.021,gt),U(h,0,0,.017,.444,.496,.012,[14206647,u%4?9:11])}for(let u=0;u<3;u++){Fe(t,[c*(3+u*.26),-.39,-8.85],[c*(3+u*.26),-.39,5.05],.091,xe);for(let h=-8;h<5;h+=2)oe(t,c*(3+u*.26),-.39,h,.109,.06,Ze).rotation.x=ee/2}}for(let c of[-1,1]){let u=c*2.99;for(let f=0;f<2;f++){let p=-8.69+.18*f,g=9.64-.68*f;Fe(t,[u-1.6,g,p],[u+1.6,g-.115,p],.007,xe);for(let x=0;x<8;x++){let d=Ee(t,u-1.41+.404*x,g-.054-.016*x,p);d.rotation.z=.137*Math.sin(x+f*7+c),U(d,0,-.196,0,.312,.411,.011,[11639936,0]),U(d,0,-.18,.009,.279,.343,.012,[10063484,f===1&&x===5?11:x%3===0?18:9]),U(d,.04,.019,.021,.027,.113,.024,Qe)}}for(let f=0;f<18;f++)o(c*(.81+ae()*3.32),7.235+.003*(f%4),-5.3-ae()*3.42,f%2?9:0);let h=c*1.35;for(let f=0;f<4;f++){let p=-7.65+ae()*.45;oe(t,h+c*f*.177,7.26,p,.11,.08,xe,.109,16),oe(t,h+c*f*.177,7.307,p,.056,.017,Ze)}}for(let c=0;c<5;c++){let u=1.96+c*.267;Fe(t,[u,-1.31,-8.522],[u,-.346,-8.6],.021,st),Fe(t,[u,-.346,-8.6],[3.6,-.346-.052*c,-8.6],.022,st),oe(t,u,-1.186,-8.54,.034,.113,xe)}for(let c=0;c<12;c++)o(-.77+ae()*1.64,-3.57,6.4+ae()*1.25,9);for(let c of[13.88,14.4,19.1,23.5])for(let u=0;u<4;u++)$e(t,ae()*1.74-.87,.006,c+ae()*.31,.47+ae()*.54,.004,.23+ae()*.26,[5597301,5,.18,1],14);for(let c of[-1,1]){for(let u=0;u<33;u++){let h=c*(2.99+u*.338);oe(t,h,2.57,21,.023,.82,xe),oe(t,h,3.03,21,.001,.169,xe,.06)}U(t,c*8.46,2.76,21,11.06,.051,.056,xe);for(let u=0;u<66;u++){let h=c*(2.09+ae()*7),f=10+ae()*10;for(let p=0;p<4;p++)Fe(t,[h,0,f],[h+ae()*.43-.22,.13+ae()*.45,f+ae()*.5-.25],.032,[7761485,5],.001,3)}for(let u=0;u<31;u++){let h=c*(3.25+ae()*7.65),f=3.49+ae()*.08,p=9.57;for(let g=0;g<2+ae()*7;g++)Fe(t,[h,f,p],[h+.09*c,f-.165,p],.018,Xe),$e(t,h+.07*c,f-.11,p,.067,.105,.044,[5660987,5],5).rotation.z=ae()*1.3,f-=.163,h+=c*.064}}}function is(i,e,t,n,r=!1){r?(oe(i,e,t+.31,n,.025,.59,Ze),oe(i,e,t+.035,n,.15,.07,xe)):(oe(i,e,t+.48,n,.012,.7,xe),oe(i,e,t+.81,n,.14,.05,Xe)),oe(i,e,t+(r?.62:0),n,.145,.27,[15383426,0,.62],.26,16),$e(i,e,t+(r?.55:-.09),n,.102,.127,.102,yn)}function Ks(i,e,t,n){for(let r of[-1,1])for(let s of[-1,1]){let o=r*(e/2-.095),a=s*(n/2-.095);oe(i,o,t/2,a,.046,t,Xe,.025),oe(i,o,t*.77,a,.064,.125,Qe),oe(i,o,.05,a,.037,.08,Ze)}}function yr(i,e,t,n=.8){Ks(i,e,n,t),U(i,0,n-.11,0,e-.12,.17,t-.12,Xe),U(i,0,n,0,e,.088,t,Qe,.025)}function Kf(i,e,t,n){let r=Ee(i,e,0,t);r.rotation.y=n,Ks(r,.54,.48,.54),U(r,0,.48,0,.53,.098,.56,Ys,.04);for(let s of[-1,1])oe(r,s*.22,.8,-.23,.03,.69,Qe);for(let s=0;s<3;s++)U(r,0,.77+s*.14,-.23,.43,.089,.04,Qe)}function ul(i,e,t,n,r=!1){let s=r?xe:Qe;U(i,0,t/2,0,e,t,n,r?xe:Xe);for(let o of[.09,t-.05,t])U(i,0,o,0,e+.08,.075,n+.08,s);for(let o of[-1,1])U(i,o*e*.248,t/2,n*.5,e*.475,t-.23,.07,s,.018),U(i,o*e*.248,t/2,n*.5+.039,e*.36,t-.41,.023,r?st:Xe),U(i,o*e*.248,t/2,n*.5+.053,e*.317,t-.49,.024,s),oe(i,o*.08,t*.49,n*.5+.1,.017,.19,Ze)}function hh(i,e,t,n,r=0){let s=Ee(i,e,t,n);s.rotation.y=r,U(s,0,.03,0,.2,.042,.28,un);for(let o of[0,.055])U(s,0,o,0,.21,.012,.29,Xe)}function uh(i,e,t,n){oe(i,e,t+.14,n,.09,.28,gt,.055),oe(i,e,t+.31,n,.04,.09,un,.09),oe(i,e,t+.38,n,.048,.075,Ze);for(let r=0;r<6;r++)Fe(i,[e,t+.39,n],[e+ae()*.32-.16,t+.5+ae()*.35,n+ae()*.25-.12],.007,Xe)}function fh(i,e,t,n){Fe(i,[e,t,n],[e,t+.21,n],.022,xe),Fe(i,[e,t+.21,n],[e,t+.21,n+.18],.021,xe);for(let r of[-1,1])oe(i,e+r*.14,t+.05,n,.043,.1,Ze)}function dh(i,e,t,n){let r=Ee(i,e,t,n);return U(r,0,0,0,.22,.14,.095,st,.022),U(r,.012,.07,0,.082,.054,.07,xe,.008),oe(r,0,0,.087,.06,.12,xe).rotation.x=ee/2,oe(r,0,0,.151,.049,.008,$t).rotation.x=ee/2,$e(r,.085,.043,.05,.009,.009,.008,Gi),r}function jf(i){let{geo:e,scene:t,layout:n,add:r}=i,s=0;function o(M,y,_,b,P=0,L=!0){let N=Ee(e,M,s*3.6,y);N.rotation.y=P;let W=Math.abs(Math.sin(P))>.5;return N.userData.collider=n.add(s,M,y,W?b:_,W?_:b,L?"low":"tall"),N}function a(M,y,_,b,P,L={}){let N=M.rotation.y,W=Math.sin(N),X=Math.cos(N);return r(y,M.position.x+_*X+P*W,M.position.y+b,M.position.z+P*X-_*W,{block:M.userData.collider,...L})}function l(M,y,_,b){U(e,M,s*3.6+.012,y,_,.017,b,[13812653,6])}function c(M,y,_){let b=o(M,y,1.9,.85,_,!1);ul(b,1.9,2.38,.83);for(let P of[-1,1])$e(b,.7*P,2.43,0,.075,.105,.075,Ze);a(b,"wardrobe",0,1.34,.53,{hide:"wardrobe",yaw:ee-_})}function u(M,y,_,b=2.6,P=[8816250,1]){let L=o(M,y,b,1.03,_);Ks(L,b,.28,1),U(L,0,.325,0,b,.29,.94,P,.12),U(L,0,.79,-.355,b,1.04,.36,P,.15).rotation.x=-.14;for(let N of[-1,1])U(L,N*(b*.5-.135),.57,0,.3,.64,1,P,.135),U(L,N*(b-.47)*.246,.53,.113,(b-.49)*.489,.23,.77,P,.085);for(let N=0;N<9;N++)$e(L,(N-4)*(b-.51)/9,.95,-.158,.02,.02,.02,Xe);U(L,.22*b,.88,-.025,.5,.5,.22,Ys,.1).rotation.set(-.27,0,.32)}function h(M,y,_,b=!0){let P=o(M,y,2.1,.55,_,!1);U(P,0,1.2,-.25,2.1,2.4,.05,Xe);for(let L of[-1,1])U(P,L*1.015,1.2,0,.08,2.4,.55,Qe);for(let L=0;L<6;L++){let N=.1+L*.46;if(U(P,0,N,0,2.08,.054,.54,Qe),L!==5)if(b)for(let W=0;W<16;W++){let X=.063+ae()*.052,Z=.22+ae()*.18,H=-.91+W*.12;ae()<.18||(U(P,H,N+.03+Z/2,0,X,Z,.33,[[10582619,9855067,7570289,5263722][W%4],5]),U(P,H,N+.09,.169,X,.02,.01,Ze))}else for(let W of[-.67,.02,.67])ae()>.24&&(U(P,W,N+.19,0,.55,.31,.43,[14465930,5]),U(P,W,N+.27,.22,.18,.07,.01,gt))}}function f(M,y,_,b){let P=o(M,y,b,2.55,_);Ks(P,b,.5,2.5),U(P,0,.48,0,b,.16,2.52,Xe,.045),U(P,0,.686,0,b-.04,.28,2.45,gt,.105),U(P,0,.95,-1.23,b,.97,.12,Qe,.06);for(let L of[-1,1])oe(P,L*(b*.5-.05),.78,-1.22,.052,1.55,Xe),$e(P,L*(b*.5-.05),1.58,-1.22,.08,.08,.08,Ze),U(P,L*b*.22,.87,-.84,b*.43,.21,.53,gt,.1).rotation.z=L*.07;U(P,0,.819,.35,b+.03,.17,1.68,[8408395,1],.08),U(P,0,.897,-.39,b,.103,.25,Ys,.05),a(P,"bed",0,.58,1.29,{hide:"bed",yaw:ee-_,range:2.9});for(let L of[-1,1])a(P,"bed",L*b*.51,.6,0,{hide:"bed",yaw:L*ee/2-_,range:2.5})}function p(M,y,_,b){let P=o(M,y,1.68,.78,_);yr(P,1.68,.78,1.02),U(P,0,.61,0,1.58,.69,.69,Xe);let L=Ee(t,M,s*3.6,y);L.rotation.y=_;let N=Ee(L);for(let W=0;W<3;W++){let X=W===2?N:P;U(X,0,.4+.23*W,.367,1.49,.213,.07,Qe,.014);for(let Z of[-1,1])$e(X,Z*.43,.4+.23*W,.43,.047,.034,.044,Ze)}U(N,0,.755,0,1.48,.04,.65,Xe);for(let W of[-1,1])U(N,W*.72,.835,0,.046,.16,.66,Qe);return b==="fuse"&&(oe(N,0,.818,.18,.038,.24,yn).rotation.z=ee/2),b==="key"&&(Vt(N,.05,.79,.19,.06,.015,Ze).rotation.x=ee/2,U(N,-.068,.79,.19,.16,.026,.034,Ze)),vt(N),a(P,"drawer",0,.86,.46,{item:b,slide:N}),is(P,-.57,1.066,0,!0),hh(P,.23,1.072,.05,.3),P}function g(){l(-7.3,-.55,1.24,2.3);let M=o(-10.2,-.54,2.62,1.25,ee/2);Ks(M,2.45,.29,1.02),U(M,0,.43,0,2.51,.59,1.13,gt,.24),U(M,0,.729,0,2.24,.037,.91,xe,.018);for(let y of[-1,1])U(M,0,.77,.505*y,2.41,.1,.132,un,.047),U(M,1.142*y,.77,0,.14,.1,1,un,.047);fh(M,.76,.76,-.49),M=o(-5.28,-2.36,.62,.94,0),U(M,0,.83,-.31,.59,.56,.27,gt,.06),oe(M,0,.238,0,.21,.45,un,.18),$e(M,0,.43,.086,.33,.2,.415,gt),$e(M,0,.58,.1,.232,.053,.29,st),Vt(M,0,.59,.1,.28,.045,un).rotation.x=ee/2,M=o(-7.72,-2.51,1.16,.71),oe(M,0,.48,0,.15,.94,un,.21),$e(M,0,.93,0,.61,.163,.363,gt),fh(M,0,1.01,-.29),$e(M,0,1.88,-.31,.54,.68,.046,Ze),$e(M,0,1.88,-.26,.48,.61,.032,$t)}function x(M,y,_){let b=o(M,y,1.7,.89,0);yr(b,1.7,.89);let P=Ee(t,M,.85,y);dh(P,0,.38,0);for(let L of[-1,1])Fe(P,[0,.36,0],[.17*L,0,.14],.019,xe);Fe(P,[0,.36,0],[0,0,-.17],.019,xe),vt(P),U(b,0,.887,0,1.1,.066,.58,[2372151,8],.032);for(let L of[-1,1])U(b,.38*L,.874,.29,.113,.096,.033,Ze);a(b,_,0,1,.28,{rig:P})}l(0,5.83,3.8,4.7),l(0,-6,3.65,4.2),l(-7.5,5.39,4.88,4.5),u(-10.43,5.48,ee/2),u(-8,8.05,ee,1.34,Ys),x(-7.83,5.5,"salon");let d=o(-4.65,3.03,1.74,.81);yr(d,1.74,.81,.62),U(d,0,1.18,0,1.35,1.05,.72,Qe,.088),U(d,-.097,1.19,.364,1.03,.82,.16,st,.078),U(d,-.097,1.19,.403,.944,.733,.119,$t,.059);for(let M of[-1,1])oe(d,.536,1.2+M*.24,.398,.077,.085,xe).rotation.x=ee/2,Fe(d,[0,1.71,0],[M*.49,2.34,0],.011,xe);let m=Ee(t,-4.747,1.19,3.558);U(m,0,0,0,.92,.72,.01,[7376017,5,1.45]);for(let M=0;M<16;M++)U(m,0,.04*M-.31,.01,.895,.014,.01,M%3?$t:yn);i.screen=vt(m),m.visible=!1,a(d,"tv",0,1.3,.51),h(-8.15,2.49,0),c(-4.06,7.53,-ee/2),g(),h(-10.83,-5,ee/2),h(-10.83,-7.41,ee/2),d=o(-7.61,-6.8,2.36,1.04),yr(d,2.36,1.04),is(d,-.9,.85,0,!0),hh(d,.76,.86,.25),U(d,.03,.86,.21,.32,.009,.41,un).rotation.y=-.09,a(d,"press",0,.93,.22),Kf(d,0,-1.03,0),n.add(0,-7.61,-7.83,.56,.56,"low"),u(-6,-3.86,ee,1.4),l(7.46,5.56,4.54,4.02),d=o(7.84,5.31,2.36,2.6),yr(d,1.46,2.58),uh(d,0,.84,0);for(let M of[-1,1])for(let y of[-1,1])Kf(d,M*1.04,y*.69,-M*ee/2),oe(d,.47*M,.854,y*.69,.21,.032,gt,.16,16),oe(d,M*.42,.927,y*.41,.05,.154,$t);x(5.05,3.12,"dining"),ul(o(10.73,5.3,2.94,.76,-ee/2,!1),2.94,1.89,.76),d=o(7.51,1.52,1.32,.68,ee,!1),U(d,0,1.13,-.32,1.32,2.26,.072,Xe);for(let M of[-1,1])U(d,.634*M,1.13,0,.061,2.26,.68,Qe);for(let M of[.08,.66,1.1,1.63,2.21])U(d,0,M,0,1.32,.064,.68,Qe);for(let M of[-.42,-.19,.34])oe(d,M,.835,.03,.067,.31,$t,.098);hh(d,.21,1.16,.098,.25),U(d,-.24,1.155,.096,.264,.018,.35,gt),uh(d,.117,1.664,0);let T=Ee(t,8.13,0,1.16),A=Ee(T);U(A,-.631,1.13,0,1.26,2.19,.064,Qe,.022),U(A,-.631,1.13,-.043,1.03,1.91,.039,Xe),U(A,-.631,1.13,-.07,.95,1.83,.019,Qe),oe(A,-1.107,1.18,-.116,.022,.253,Ze),vt(A),a(d,"cabinet",0,1.33,.43,{cupboard:A}),h(10.89,-.75,-ee/2,!1),h(6.08,-2.51,0,!1),c(5.66,1.48,ee),d=o(8,-8.32,5.75,1.01);for(let M of[-1,0,1]){let y=Ee(d,M*1.9);if(ul(y,1.9,.96,1),M!==0){let _=Ee(y,0,1.66,-.16);ul(_,1.82,.94,.52)}}U(d,0,.99,0,5.85,.1,1.11,[12303291,5]),U(d,0,1.04,.01,1.47,.05,.71,xe,.025),fh(d,0,1.065,-.39);for(let M of[-1,1])for(let y of[-1,1])Vt(d,1.85+M*.34,1.059,.24*y,.145,.024,st).rotation.x=ee/2;d=o(10.54,-4.58,1.24,1.08,-ee/2,!1),U(d,0,1.17,0,1.24,2.34,1.03,[13356736,5],.09);for(let M of[.84,1.981])U(d,0,M,.53,1.23,M<1?1.52:.69,.14,gt,.05),oe(d,-.48,M,.65,.028,.44,xe);p(7.45,-4.56,0,"fuse"),s=1,l(0,-6,4,3.75),l(0,6,3.9,4),f(-9.45,5.44,ee/2,2.44),l(-7.34,5.41,3,4.1),c(-5.46,8.22,ee),p(-6.07,2.64,0,"key"),g(),f(-7.86,-7.42,0,1.55),h(-10.78,-5.7,ee/2),p(-5.1,-3.67,ee),f(6.26,7.37,ee,1.42),f(9.32,7.37,ee,1.42),c(9.3,2.62,0),h(10.9,.19,-ee/2,!1),c(6.2,-2.38,0),u(10.5,-5.31,-ee/2),l(7,-6,3,4),h(6.78,-8.5,0),d=p(7.93,-3.68,ee),uh(d,.58,1.069,-.08),s=2;for(let M=0;M<4;M++)h(-10.77,-7+M*4,ee/2,!1),h(10.82,-7+M*4,-ee/2,!1);u(-6,4,0),c(7,-6,ee),l(0,-6.2,3.35,3.24),d=o(0,-7.79,2,.81),yr(d,2,.81),U(d,0,1.57,-.19,1.81,1.41,.115,Qe),U(d,0,1.57,-.123,1.63,1.26,.045,st),a(d,"plate",0,1.58,0);for(let M of[-1,1])is(d,.85*M,.853,.25,!0);let v=Ee(t,0,8.76,-7.86);for(let[M,y]of[[-1,4],[0,1],[1,7]])for(let _=0;_<y;_++)U(v,.54*M+(_-(y-1)/2)*.052,0,0,.023,.32,.021,yn).rotation.z=-.117;i.marks=vt(v);for(let M of[-1,1])for(let y of[-1,1])for(let _=0;_<5;_++){let b=o(M*(4.9+_*.87),y*7,.82,.82);U(b,0,.4,0,.8,.8,.8,[15255961,5]),U(b,0,.41,0,.112,.835,.83,Xe)}s=-1;for(let M of[-6,-2,2,6])h(-10.81,M,ee/2,!1);for(let M of[-6,-2,2])h(10.81,M,-ee/2,!1);for(let M of[-1,1])for(let y of[-1,1]){d=o(M*6.28,y*3.41,1.66,1.66,0,!1),oe(d,0,1.33,0,.78,2.66,xe,.78,16);for(let _ of[.15,1.49,2.56])oe(d,0,_,0,.82,.081,Xe,.82,16);Vt(d,0,1.31,.85,.25,.033,[10173223,8])}d=o(2.5,-8.58,1.7,.51,0,!1),i.switch=Ee(t,2.5,-2.36,-8.25),U(i.switch,0,0,.064,.18,.114,.29,Gi),vt(i.switch),U(d,0,1.55,0,1.64,1.63,.37,xe),U(d,0,1.55,.19,1.51,1.48,.05,st);for(let M=-2;M<=2;M++)oe(d,M*.262,1.84,.22,.051,.411,M===0?Gi:gt),U(d,M*.262,1.26,.25,.17,.22,.22,xe);a(d,"breaker",0,1.54,.35),d=o(0,8.3,2.6,.95,ee),yr(d,2.6,.95);let I=[5661026,8,0,.4],C=[10190938,8,0,.58];U(d,0,.903,0,1.26,.084,.712,I,.02),U(d,0,1.172,0,1.08,.544,.605,I,.043),U(d,0,1.181,.312,1.014,.482,.022,xe,.019),U(d,.291,1.176,.341,.364,.396,.052,I,.018);for(let M=0;M<8;M++)U(d,.294,1.051+M*.035,.369,.27,.016,.018,st,.004);for(let M of[-1,1])for(let y of[-1,1])$e(d,M*.482,1.18+y*.21,.336,.013,.013,.008,C);for(let M of[-.44,-.346,-.252])oe(d,M,1.039,.365,.036,.065,st).rotation.x=ee/2,U(d,M,1.054,.4,.007,.024,.004,Ze);U(d,-.35,1.273,.34,.188,.113,.013,C),U(d,-.35,1.275,.352,.163,.08,.008,gt),Fe(d,[-.35,1.246,.36],[-.316,1.306,.36],.005,st);let R=Ee(d,-.048,1.214,.356);for(let M=0;M<5;M++)oe(R,0,0,M*.037,.158-M*.008,.038,M%2?C:st,void 0,24).rotation.x=ee/2;Vt(R,0,0,.181,.113,.009,Ze),$e(R,0,0,.172,.102,.102,.026,[9941432,8,.6,.92],18),$e(R,.031,.028,.193,.026,.026,.007,yn),i.spools=[];for(let M of[-1,1]){let y=M*.376,_=M===1?1.82:1.75,b=M===1?.325:.267;Fe(d,[.088*M,1.345,.195],[y,_,.195],.042,xe),oe(d,y,_,.282,b-.028,.089,st,void 0,32).rotation.x=ee/2;for(let L=0;L<6;L++)Vt(d,y,_,.328,b-.035-.022*L,.004,4339500);Fe(d,[y-M*(b-.04),_,.335],[.127*M,1.39,.335],.012,3154720);let P=Ee(t,-y,-3.6+_,8.3-.35);P.rotation.y=ee,Vt(P,0,0,0,b,.017,C),Vt(P,0,0,0,b-.021,.011,xe);for(let L=0;L<6;L++){let N=Ee(P);N.rotation.z=ee*L/3,U(N,0,.49*b,0,.053,b-.03,.021,C,.01),$e(N,0,.223*b,.012,.008,.008,.006,st)}oe(P,0,0,.007,.067,.042,xe,void 0,16).rotation.x=ee/2,oe(P,0,0,.039,.025,.039,Ze).rotation.x=ee/2,i.spools.push(vt(P));for(let L=0;L<(M===1?2:3);L++)oe(d,.91*M,.875+L*.063,-.08,.232,.057,xe,.23,24),oe(d,.91*M,.899+L*.063,-.08,.238,.013,C,.238,24)}a(d,"reel",0,1.4,.48)}function ed(i){let e=Ee(i),t=new uo,n=[],r=Ee(i);function s(h,f,p,g,x={}){let d={id:h,x:f,y:p,z:g,range:2.55,...x};return n.push(d),d}let o={scene:i,geo:e,layout:t,add:s,items:n,lights:r};function a(h,f,p,g,x=0,d="door",m=!1){let T=h*ct,A=!!x,v=d==="gate"?2.84:2.57,I=Ee(e,f,T,p);I.rotation.y=x;let C=Ee(i,f,T,p);C.rotation.y=x;let R=Ee(C,-g/2),M=Ee(R,g/2),y=t.add(h,f,p,A?.15:g,A?g:.15),_=s(d,f,T+1.35,p,{leaf:R,block:y,open:m,angle:0,w:g,locked:d==="vault"||d==="attic",a:x,range:2.72});if(y.door=_,t.doors.push(_),_.defaultSign=x?-Math.sign(f):d==="vault"?-1:1,d==="gate"){M.position.x=g*.25,g*=.5;for(let b=0;b<=16;b++){let P=(b/16-.5)*g,L=2.3+Math.sin(b/16*ee)*.61;oe(M,P,L/2,0,.022,L,xe),oe(M,P,L+.083,0,.001,.21,xe,.062)}for(let b of[.26,.63,2.1])U(M,0,b,0,g,.063,.071,xe);Vt(M,0,1.39,.06,.52,.034,xe);for(let b of[-1,1])Vt(M,b*.43,1.87,.01,.179,.019,xe),Vt(M,b*.43,1.02,.01,.179,.019,xe),Fe(M,[b*.97,.32,0],[b*.97,2.38,0],.05,xe),Fe(M,[b*.83,1.11,.095],[b*.83,1.48,.095],.035,Ze);for(let b=0;b<7;b++)Fe(M,[0,1.39,0],[.5*Math.sin(b*.897),1.39+.5*Math.cos(b*.897),0],.016,xe)}else{for(let b of[-1,1])U(I,b*(g/2+.065),v/2,0,.16,v,.34,Xe),U(I,b*(g/2+.063),v/2,0,.062,v,.38,Qe);U(I,0,v+.075,0,g+.44,.18,.39,Qe),U(I,0,v+.19,0,g+.54,.077,.45,Xe),U(M,0,v/2,0,g,v,.103,d==="vault"?xe:Qe),d!=="vault"&&U(M,0,v/2,0,g-.048,v-.035,.129,[15651770,16]);for(let b of[.26,1.3,2.32])oe(M,-g/2,b,0,.036,.235,xe),oe(M,-g/2,b+.119,0,.042,.035,Ze);if(d==="vault")for(let b of[.625,1.89])for(let P of[-1,1])U(M,P*g*.228,b,0,g*.392,1.06,.124,Xe),U(M,P*g*.228,b,0,g*.339,.972,.139,Qe);for(let b of[-1,1]){let P=g/2-.157;U(M,P,1.14,b*.082,.116,.34,.029,Ze,.013),$e(M,P,1.19,b*.138,.065,.065,.063,Ze),$e(M,P,1.041,b*.108,.015,.029,.012,st)}if(_.locked){let b=d==="vault"?-.11:.11;U(M,0,1.4,b,.3,.39,.095,xe,.019);for(let P of[-1,0,1])oe(M,P*.084,1.4,b*1.52,.038,.058,Ze).rotation.x=ee/2}}return vt(R),d==="gate"&&(_.twin=R.clone(),_.twin.scale.x=-1,_.twin.position.x=g,C.add(_.twin)),wr(_,m),_}function l(h,f,p,g,x,d,m=!0,T=0,A=ct){let v=h*ct+T;if(U(e,f,v+A/2,p,g,A,x,d,0,3.55),T===0&&t.add(h,f,p,g,x),m)for(let[I,C]of[[.135,.24],[1.04,.057],[3.43,.16],[3.54,.085]])U(e,f,h*ct+I,p,g+.077,C,x+.073,I===3.43?Qe:Xe,0,2.44);m&&U(e,f,h*ct+.596,p,g+.035,.813,x+.036,Qe,0,1.4)}function c(h,f,p,g,x,d){U(e,(f+p)/2,h*ct-.089,(g+x)/2,p-f,.178,x-g,d,0,3.7)}for(let h=-1;h<=2;h++){let f=h===-1?[14540255,5]:h===2?Qe:[12826018,h===0?1:0],p=h===-1?[11184810,5]:[12891295,3],g=Tr.find(x=>x.l===h-1);if(!g)c(h,-11.4,11.4,-9,9,p);else{let x=g.x;c(h,-11.4,x-.96,-9,9,p),c(h,x+.96,11.4,-9,9,p),c(h,x-.96,x+.96,-9,-2.8,p),c(h,x-.96,x+.96,2.8,9,p)}for(let x of[-1,1])l(h,x*11.4,0,.25,18.3,f,h===0||h===1);if(l(h,0,-9,22.8,.22,f,h>=0&&h<2),h===0){for(let x of[-1,1])l(h,x*6.2,9,10.4,.28,[12305862,0]);l(h,0,9,2,.28,gt,!1,2.57,1.03),a(h,0,9,2,0,"entry")}else l(h,0,9,22.8,.25,f,!1);if(h===0||h===1)for(let x of[-1,1]){let d=-9;for(let m of[-6,-.5,5.5]){let T=m-.81;l(h,x*3.4,(d+T)/2,.19,T-d,f),l(h,x*3.4,m,.19,1.62,f,!1,2.57,1.03),a(h,x*3.4,m,1.62,ee/2,"door",m===5.5&&h===0),d=m+.81}l(h,x*3.4,(d+9)/2,.19,9-d,f);for(let m of[-3,2])x===1&&h===0?(l(h,5.92,m,5.04,.19,f),l(h,10.75,m,1.3,.19,f),l(h,9.27,m,1.66,.19,f,!1,2.57,1.03),a(h,9.27,m,1.66,0,"door",!0)):l(h,7.4*x,m,8,.19,f);U(e,x*7.42,h*ct+.012,-.5,7.73,.02,4.76,[14404281,4],0,3.2)}for(let x of h===-1?[0]:[-7.4,0,7.4])for(let d of[-6,-.5,5.5])h===-1&&d>0||(h===0||h===1)&&x===0&&d===5.5||(is(e,x,h*ct+2.61,d),$e(r,x,h*ct+2.52,d,.115,.141,.115,yn))}c(3,-11.65,11.65,-9.25,9.25,Xe);for(let{l:h,x:f}of Tr){for(let p=0;p<18;p++)U(e,f,h*ct+p*.2+.091,2.8-(p+.5)*5.6/18,1.91,.222,.33,h===-1?[11775655,5]:Qe);for(let p of[-1,1]){let g=f+.956*p;for(let x of[h,h+1])t.add(x,g,0,.102,5.74);Fe(e,[g,h*ct+1,2.87],[g,(h+1)*ct+1,-2.8],.066,Xe);for(let x=0;x<=14;x++){let d=h*ct+x*ct/14,m=2.8-x*.4;oe(e,g,d+.51,m,.032,1,Qe),oe(e,g,d+.57,m,.057,.27,Ze)}U(e,g,(h+1)*ct+1,0,.092,.104,5.6,Qe);for(let x=-7;x<=7;x++)oe(e,g,(h+1)*ct+.5,x*.4,.031,1,xe)}if(t.add(h,f,-2.85,1.89,.1),t.add(h+1,f,2.85,1.89,.1),U(e,f,h*ct+1.72,-2.814,1.84,3.42,.09,h===-1?xe:Xe),U(e,f,(h+1)*ct+.56,2.814,1.86,1.12,.09,Xe),h===0&&(U(e,f,1.73,-2.889,1.69,1.88,.124,Ze),U(e,f,1.73,-2.96,1.52,1.72,.04,[15851475,9]),s("portrait",f,1.71,-3.02)),h===1){a(1,f,3.02,1.79,0,"attic");for(let p of[-1,1])U(e,f+p*.9,5.25,.04,.055,3.32,5.48,Xe,0,2)}}for(let h of[-1,1])l(-1,h*6.22,5.18,10.36,.3,[11184810,5],!1);a(-1,0,5.18,2.08,0,"vault");for(let h=-1;h<=1;h++)Fe(e,[-10+h*.4,-.54,-8.84],[-10+h*.4,-.54,8.85],.13,xe);for(let h=-4;h<=4;h++){U(e,0,10.39,2*h,22.68,.37,.31,Xe,0,2);for(let f of[-1,1])Fe(e,[f*11,8.02,h*2],[f*8.46,10.36,h*2],.131,Xe)}function u(h,f,p,g,x,d){let m=Ee(e,h,f,p);if(m.rotation.y=g,U(m,0,0,0,1.63,2.03,.095,Xe),U(m,0,0,.053,1.48,1.88,.041,x?[8756140,17,.14]:[10272218,17,.75]),d){let T=Ee(i,h,f,p+.08);U(T,0,0,0,1.46,1.85,.008,[16758901,17,2.4]),o.litWindow=vt(T)}for(let T of[-.71,0,.71])U(m,T,0,.1,.047,1.95,.072,Qe);for(let T of[-.87,-.25,.43,.92])U(m,0,T,.1,1.54,.045,.07,Qe);if(U(m,0,-1.035,.13,1.92,.1,.31,gt),x)for(let T of[-1,1]){let A=Ee(m,T*1.14,0,.059);A.rotation.z=(ae()-.5)*.18,U(A,0,0,0,.61,2,.064,Xe);for(let v=-5;v<=5;v++)ae()>.15&&(U(A,0,v*.157,.064,.56,.11,.053,Qe).rotation.x=.29)}else{U(m,0,1.27,.14,2.81,.036,.055,Ze);for(let T of[-1,1])for(let A=0;A<5;A++)oe(m,T*(.73+A*.115),-.15,.201+A%2*.063,.093,2.77,[12883584,14],.137,6)}}for(let h of[-1,1])for(let f=0;f<=1;f++){let p=f*ct+1.86;for(let g of[5.4,9.34])u(g*h,p,9.21,0,!0,f&&h===1&&g<7),u(g*h,p,8.78,ee,!1);u(h*7.3,p,-8.78,0,!1),u(h*11.17,p,-.55,-h*ee/2,!1)}u(0,5.38,9.21,0,!0),u(0,5.38,8.78,ee,!1);for(let h of[-1,1]){for(let f of[3.58,7.18,10.69])U(e,0,f,9.128,23.33,.18,.57,[12237490,5],0,2);for(let f of[2.78,11.29])oe(e,h*f,3.6,9.25,.189,7.2,gt,.273),oe(e,h*f,7.1,9.25,.419,.23,gt);U(e,h*6.12,12.19,0,13.43,.37,19.5,xe,0,3.3).rotation.z=-h*.261;for(let f=0;f<2;f++){let p=h*(2.5+f*.47);oe(e,p,1.78,11.31,.153,3.56,[10593188,0],.219),t.add(0,p,11.31,.41,.41);for(let g of[.24,3.43])oe(e,p,g,11.31,.269,.35,gt)}U(e,h*1.55,4.31,10.42,3.87,.18,3.49,xe).rotation.z=-h*.396,is(e,h*1.59,2.71,9.55)}U(e,0,3.64,10.54,6.65,.24,3.12,gt);for(let h=0;h<29;h++)U(e,0,10.86+h*.114,9,23.78-h*.802,.121,.46,Xe,0,2);for(let h of[-7,6,0]){let f=Ee(e,h,0,9.77),p=h?7.19:3.71;for(let g=0;g<19;g++)U(f,0,p+g*.168,0,6.58-g*.34,.17,1.38,[11187388,0],0,2);for(let g of[-1,1])U(f,g*1.72,p+1.68,0,5.12,.23,2.02,xe).rotation.z=-g*.786;Vt(f,0,p+1.3,.73,.604,.095,Qe),oe(f,0,p+1.3,.715,.56,.08,$t,.56,22).rotation.x=ee/2}for(let h of[-1,1]){U(e,h*9,-.08,14,15,.14,20,[4805690,7],0,2),l(0,h*14,15,.51,12,[9213068,5],!1,0,2.8),l(0,h*8,21,12,.54,[9868426,5],!1,0,2.33),U(e,h*2.35,1.69,21,.78,3.38,.86,[12961207,5],0,2),U(e,h*2.35,3.45,21,1,.19,1,gt),$e(e,h*2.35,3.73,21,.231,.269,.23,xe);for(let f=0;f<10;f++){let p=h*(4+ae()*9),g=10+ae()*10;Qf(e,p,g,1+ae()*.45),t.add(0,p,g,.59,.59);for(let x=0;x<8;x++){let d=p+ae()*2-1,m=g+ae()*2-1;Fe(e,[d,0,m],[d+ae()-.5,.3+ae()*.65,m+ae()-.5],.097,[5464382,5],0,4)}}}U(e,0,-.071,15.77,4.27,.14,13.67,[11646388,7],0,2.5),a(0,0,21,4,0,"gate"),U(e,0,-.08,76,45,.13,109,[5856351,5],0,3.1);for(let h=0;h<21;h++)U(e,0,.001,31+h*4,.09,.014,2.1,gt);for(let h of[-4,4])U(e,h,0,79,.14,.012,97,un);for(let h of[-1,1])for(let f=0;f<12;f++){let p=28+f*8.5;if(f===4||f===8){U(e,h*15,-.019,p,22,.03,7,[6908259,5]);continue}let g=h*(10+ae()*2),x=5+ae()*6;U(e,g,x*.5,p,7,x,8,[10130830,0],0,4),U(e,g,x,p,7.5,.27,8.35,xe);for(let d=1.6;d<x-1;d+=2.9)for(let m of[-2,1.8])U(e,g-h*3.51,d,p+m,.076,1.37,1.63,ae()>.69?yn:$t);f%2?(oe(e,4.9*h,2.7,p,.067,5.4,xe),Fe(e,[4.9*h,5.36,p],[h*3.65,5.6,p],.05,xe),U(e,h*3.64,5.57,p,.65,.103,.38,yn)):Qf(e,h*5.2,p,.86)}return jf(o),$f(o),vt(e,6),vt(r),o}function Qf(i,e,t,n){let r=Ee(i,e,0,t),s=[5587777,2];Fe(r,[0,0,0],[.17,4*n,0],.32*n,s,.114);for(let o=0;o<6;o++){let a=Math.sin(o*2.4)*n,l=Math.cos(o*2.4)*n,c=n*(2+ae()*2);Fe(r,[.1,c,0],[a,c+1,l],.091,s,.063,5);for(let u of[-1,1])Fe(r,[a,c+1,l],[a*1.85+u*.53,c+1.43+ae()*1.6,l*1.9],.056,s,.007,4)}}var mh=11828314,fl=2169883,js=[16773335,12],dl=[15722980,13],Qs=[16774890,14],pl=[15260612,15],ml=[15261391,0],ph=[5721928,5],eo=2*ee;function vi(i,e,t,n=0,r=16){return _i(i,e,r,t.length-1,(s,o,a,l)=>{let[c,u,h,f=0,p=0]=t[l],g=eo*(s-.5),x=1+n*(Math.sin(g*5+o*1.7)+.46*Math.cos(g*3-o*6));return[p+u*Math.sin(g)*x,c,f+h*Math.cos(g)*x]})}function Bx(i,e){let t=[[0,.025,.096,.014],[.044,.05,.058,.056],[.12,.071,.04,.074],[.23,.081,.017,.101],[.31,.087,.009,.106],[.39,.092,.002,.111],[.49,.098,0,.115],[.55,.098,0,.11],[.61,.098,0,.112],[.677,.099,0,.12],[.78,.099,0,.118],[.89,.093,0,.111],[1,.082,0,.092]],n=(s,o)=>Math.exp(-s*s-o*o);_i(i,[16775669,e?11:10],44,36,(s,o)=>{let a=0;for(;t[a+1][0]<o;)a++;let l=(o-t[a][0])/(t[a+1][0]-t[a][0]),[,c,u,h]=t[a].map((A,v)=>A+(t[a+1][v]-A)*l),f=(s-.5)*ee,p=Math.sin(f),g=Math.abs(p),x=e?.25:.263,d=(e?.022:.025)*n(p*7.7,(o-.397)*7.5)+.011*n(p*13,(o-.55)*5),m=.012*n((g-.55)*4,(o-.48)*6),T=.009*n((g-.434)*6,(o-(e?.7:.605))*16);return[c*p,o*x-.084,u+h*Math.cos(f)+d+m-T+(e?.002:.005)*n(p*4,(o-.245)*21),.5+c*p*(e?4.92:4.03),o]});for(let s of[0,1])_i(i,e||s?fl:9198662,22,s?t.length-6:5,(o,a,l,c)=>{s&&(c+=5);let[u,h,f,p]=t[c],g=(o+.5)*ee;return[Math.sin(g)*h,u*(e?.25:.263)-.084,f+Math.cos(g)*p]});for(let s of[-1,1]){let o=Ee(i,s*.096,.034,-.003);$e(o,0,0,0,.016,.034,.023,e?ml:mh),$e(o,s*.01,.002,0,.007,.022,.013,e?fl:8409665)}let r=Ee(i);$e(r,0,.123,-.004,.103,.096,.117,fl,18),e&&$e(r,0,.135,.002,.107,.079,.119,1643796,19),_i(r,fl,32,12,(s,o)=>{let a=eo*s,l=Math.cos(a),c=1.95-l*.81,u=o*c;return[.106*Math.sin(u)*Math.sin(a),.068+.151*Math.cos(u),-.011+.131*Math.sin(u)*Math.cos(a)]});for(let s=0;s<(e?121:144);s++){let o=s*2.399963,a=Math.cos(o),l=Math.sin(o),c=Math.sign(l),u=e?.34+ae()*.41:.11+ae()*.076,h=e?.12+ae()*.08:.115,f=ae()*.03,p=[1643797,2169883,3221797,1512469][s%4],g=e?.0018+ae()*.009:.005+ae()*.012;_i(r,p,3,e?11:6,(x,d)=>{let m=(x-.5)*g*(1-d*.85),T=d*(e?1.52:1.58-a*.55),A=.006*Math.cos(17*d+o);if(e){let I=Math.sin(Math.min(1,d*3)*1.57),C=a>.42;return[l*(.092+d*.031)*I+c*(C?.062:.012)*I+A+m,.216-f-d*u,.124*a*I-.025+d*(C?.14:-.079)+m*.62+.013*Math.sin(d*17-o)]}let v=.069+(.155+f*.44)*Math.cos(T);return[(h+A)*Math.sin(T)*l+.028*(1-d)+m,v-.014*d+A,.132*Math.sin(T)*a+.037*(1-d)+m*.5]})}if(e)for(let s=0;s<4;s++)_i(i,pl,24,2,(o,a)=>{let l=(o-.5)*eo,c=1-.075*s;return[.109*Math.sin(l)*c,.122+.014*s+.027*a+.011*Math.sin(l+s*.73),.135*Math.cos(l)*(1-.03*s)-.003]});return vt(r)}function zx(i,e,t,n){let r=t?ml:mh,s=Ee(i,0,-n,0);vi(s,r,[[-.093,.017,.037,.006],[-.074,.023,.048],[-.034,.024,.044],[.015,.026,.032]]);for(let o=0;o<4;o++){let a=(1.5-o)*.021,l=(t?1.93:1)*[.075,.088,.08,.063][o],c=[0,-.077,a],u=[-e*.009,-.077-l*.53,a*1.17],h=[-e*.028,-.076-l*.93,a*1.25];Fe(s,c,u,.011,r,.009),$e(s,...u,.0097,.011,.01,r,6),Fe(s,u,h,.009,r,.006),t&&Fe(s,h,[-e*.052,-.083-l,a],.007,2957851,.001)}return Fe(s,[0,-.018,.031],[-e*.018,-.054,.064],.015,r,.012),Fe(s,[-e*.018,-.054,.064],[-e*.035,-.086,.059],.012,r,.008),vt(s)}function gl(i,e=!1){let t=Ee(i),n=Ee(t,0,.91),r=Ee(n,0,.685,.018),s=e?Qs:js,o=[],a=[];vi(n,s,e?[[0,.145,.116],[.09,.139,.101],[.21,.112,.086],[.34,.147,.108],[.42,.161,.118],[.493,.19,.087],[.534,.134,.078],[.553,.069,.061]]:[[-.028,.185,.126],[.013,.191,.14],[.06,.185,.131],[.116,.177,.132],[.204,.17,.117],[.31,.19,.138],[.403,.213,.141],[.467,.218,.125],[.493,.195,.112],[.538,.112,.085],[.55,.07,.07]],.034,26),vi(n,e?ml:mh,[[.491,.081,.076],[.562,.063,.065],[.647,.06,.062,.015],[.68,.071,.065,.016]]);let c=Bx(r,e),u;if(e){u=Ee(n),_i(u,Qs,72,15,(v,I,C)=>{let R=eo*v,M=1+.088*Math.sin(R*13+2*I)+.06*Math.sin(7*R-3*I),y=.122-(1.024-.097*Math.sin(R*8)-.066*Math.cos(R*17))*I;return[Math.sin(R)*(.137+.172*I)*M,y,Math.cos(R)*(.102+.194*I)*M-.095*I*I]});for(let v=0;v<19;v++){let I=eo*v/19;_i(u,v%5?Qs:pl,2,7,(C,R)=>{let M=I+.16*(C-.5)*(1-R*.77),y=.22+.144*R+.033*Math.sin(I+R*6);return[Math.sin(M)*y,-.258-R*(.522+.16*Math.cos(I*7)),Math.cos(M)*y-.107*R]})}vt(u);for(let v=0;v<5;v++)oe(n,0,.532+v*.015,0,.069,.023,pl,.085,18);for(let v of[-1,1])Fe(n,[0,.396,.124],[v*.076,.54,.04],.007,Ze);$e(n,0,.392,.126,.024,.038,.009,Ze),$e(n,0,.392,.137,.018,.028,.007,2233112)}else{vi(n,dl,[[.492,.133,.095],[.522,.116,.111],[.567,.104,.091],[.591,.092,.081]]);for(let v of[-1,1]){let I=Ee(n,.079*v,.422,.126);I.rotation.z=-v*.414,U(I,0,0,0,.059,.236,.023,js,.009),U(n,v*.106,.322,.127,.133,.101,.027,js,.013),U(n,v*.106,.366,.15,.138,.049,.015,js,.006),$e(n,v*.106,.359,.161,.007,.007,.003,Ze),Fe(n,[v*.094,.551,.042],[v*.103,.225,.204],.009,st),Fe(n,[v*.151,.144,.085],[v*.076,.071,.139],.009,ph)}for(let v=0;v<6;v++)$e(n,.003,.075+v*.059,.137,.009,.009,.006,xe);U(n,0,.21,.128,.018,.41,.018,ph)}let h=e?null:dh(n,0,.211,.187);h&&vt(h);for(let v of[-1,1]){let I=Ee(n,v*(e?.172:.202),.465,0),C=e?.386:.305,R=Ee(I,0,-C,0);vi(I,s,[[-C-.03,.041,.045],[-C,.065,.071],[-C+.048,.057,.061],[-C*.6,.066,.072],[-.05,.081,.086],[.002,.073,.079],[.044,.053,.061],[.055,.019,.027]],.04);let M=zx(R,v,e,C);vi(R,e?pl:js,[[-C,.034,.039],[-C+.022,.045,.045],[-C+.078,.049,.057],[-C*.49,.062,.065],[-.04,.063,.069],[.018,.059,.06],[.044,.034,.037]],.043),oe(R,0,-C+.025,0,.048,.045,e?Qs:dl,.042),a.push([I,R,M,v]);let y=Ee(t,v*.093,.925,0),_=Ee(y,0,-.432,0);vi(y,e?Qs:dl,[[-.477,.051,.056],[-.423,.066,.078],[-.36,.063,.07],[-.18,.084,.093],[-.044,.098,.119],[.049,.083,.101]],.028),vi(_,e?ml:dl,[[-.425,.045,.046],[-.381,.057,.058],[-.343,.05,.052],[-.24,.058,.061,-.012],[-.116,.068,.071,-.014],[.023,.061,.071]],.033);let b=Ee(_,0,-.408,.015);vi(b,st,[[-.065,.063,.142,.037],[-.036,.068,.139,.04],[.003,.061,.11,.027],[.045,.055,.067],[.083,.062,.061]]),U(b,0,-.069,.043,.125,.032,.277,ph,.014);for(let P=0;P<3;P++)U(b,0,.018+P*.014,.1-P*.015,.081,.007,.009,xe);o.push([y,_,b,v])}for(let[v,I,C]of[...a,...o])vt(C),vt(I),vt(v);vt(r),vt(n),e&&t.scale.set(1.02,1.215,1.04);let f=0,p=0,g=0,x=0,d=0,m=0,T={root:t,head:r,animate:A,phase:0,behavior:"idle",speaking:!1};function A(v,I,C,R=!1,M=0,y=T.behavior){let _=1-Math.exp(-I*9),b=y==="panic",P=y==="attacking",L=C>3||b;f+=(Math.min(1,C*.62)-f)*_,p+=((b?1:M)-p)*_,g+=((P?1:y==="chasing"?.74:y==="stalking"?.41:0)-g)*_,v>d&&(x=(ae()-.5)*(e?.73:.45+p*.75),d=v+.44+ae()*2.13),m=T.phase*ee;let N=Math.sin(m)*f,W=Math.sin(v*(e?1.7:2.28)+p*Math.sin(6*v)),X=e?Math.pow(Math.max(0,Math.sin(v*2.53)),22):0;n.position.y=.91+W*(.005+p*.004)-.015*f*Math.abs(Math.sin(m)),n.rotation.y=N*.119+x*.15+(R?Math.sin(v*.917)*.016:0),n.rotation.x=R?-.036:.08*f+p*.103+(e?.157+.182*g:0),r.rotation.y+=((R?-.76*Math.max(0,Math.sin((v-2)*.572)):x+.092*Math.cos(v*1.28))-r.rotation.y)*_,r.rotation.z=e?.264*Math.sin(v*.795)+.31*X:.033*W+p*.044*Math.sin(v*5),r.rotation.x=(e?-.095-.18*g+.24*X:.044+.08*p)+.034*Math.sin(v*2.7),c.rotation.z=e?-.056*N-.025*W:-.012*N,u&&(u.rotation.x=-n.rotation.x+.092*f,u.rotation.y=-n.rotation.y*.87,u.rotation.z=N*.074),e?Ct.alarm.value=P?Math.min(1,g*1.87):g*.5+X*.28:(Ct.nerve.value=p,Ct.jaw.value=T.speaking?.52+.43*Math.sin(v*18):p*.44,Ct.blink.value=Math.pow(Math.max(0,Math.cos(1.79*v+.34*Math.cos(2.4*v))),200));for(let[Z,H,se,re]of a){let _e=p*(re===1?.71:.37);Z.rotation.z=re*(R?.044:.137+.026*W+.078*p+g*.106),Z.rotation.x=R?-.98+.048*re*Math.sin(v*.917):N*re*(L?.75:.51)-(e?.14+g*(1.09+re*.28):.094+_e*.51),H.rotation.x=R?-.97-.023*re*Math.sin(v*.917):e?-.22-.21*Math.sin(v*2+re)-g*.39:-.31-(L?.82:.13)*f-_e,se.rotation.x=R?-.58:e?.21+.264*Math.sin(v*3+re):-.12-.13*p}for(let[Z,H,se,re]of o){let _e=Math.max(0,re*Math.cos(m))*f;Z.rotation.x=R?-1.36:-N*re*(L?.78:.54)-_e*.33,H.rotation.x=R?1.44:.057+_e*(L?1.36:.81),se.rotation.x=R?0:-(Z.rotation.x+H.rotation.x)*(.96-.45*_e)}h&&(h.visible=!R,h.rotation.z=.093*N,h.position.y=.211+.013*f*Math.sin(m*2))}return T}function td(i){let e=Ee(i),t=Ee(e),n=Ee(e),r=[4212048,8],s=[4079942,5],o=[5399404,8,0,.8];U(t,0,.38,0,2.14,.18,4.31,r,.077),U(t,0,1.88,.18,2.128,.121,2.81,r,.056),U(t,0,.828,-1.053,2.089,.593,.57,r,.102),U(t,0,1.129,-1.061,2.072,.083,.54,st,.039),U(t,0,.682,0,.351,.433,1.83,r,.064),oe(t,0,.998,-.429,.019,.29,xe),$e(t,0,1.141,-.429,.047,.066,.056,st);for(let l of[-1,1]){let c=l*.519;U(t,c,.698,.224,.71,.24,.87,s,.11),U(t,c,1.112,.551,.72,.932,.193,s,.083).rotation.x=.132,U(t,c,1.589,.617,.459,.299,.174,r,.068),U(t,l*1.033,.789,.032,.126,.673,2.99,r,.051),U(t,l*.95,.909,.063,.151,.093,.88,st,.041),U(t,l*1.012,1.433,.67,.092,.848,.163,st),Fe(t,[l*1.01,1.109,-1.344],[l*.962,1.86,-.946],.064,r),Fe(t,[l*1.01,1.109,1.57],[l*.96,1.86,1.388],.087,r),U(t,l*1.148,1.165,-.77,.25,.135,.11,$t,.042),U(n,l*1.064,.854,-.15,.019,.046,.26,xe);for(let u of[-1,1]){let h=oe(n,l*.947,.44,u*1.421,.441,.272,st,.441,20);h.rotation.z=ee/2,oe(n,l*1.095,.44,u*1.421,.272,.044,xe,.272,16).rotation.z=ee/2}U(n,l*.723,.824,-2.262,.505,.188,.052,yn,.025),U(n,l*.723,.814,2.201,.51,.187,.041,Gi)}U(n,0,.711,-1.804,2.12,.642,.94,o,.134),U(n,0,.71,1.803,2.12,.642,.834,o,.134),U(n,0,.91,1.375,2.02,.315,.38,s,.057),U(t,0,1.674,-.895,.424,.158,.046,st,.022),U(t,0,1.673,-.868,.396,.127,.019,$t,.009),oe(t,0,1.805,-.91,.013,.129,xe);for(let l of[-1,1]){let c=-.521+.13*l;oe(t,c,1.076,-.734,.119,.052,st,.119,20).rotation.x=ee/2,Vt(t,c,1.076,-.699,.101,.005,[10016998,-1,.87]),Fe(t,[c,1.076,-.688],[c+.053,1.144,-.687],.005,Gi);for(let u=0;u<12;u++)U(t,c+.084*Math.sin(u*ee/6),1.076+.084*Math.cos(u*ee/6),-.692,.006,.012,.007,yn)}U(t,0,.925,-.733,.348,.331,.089,st,.014),U(t,0,.969,-.68,.301,.157,.021,[4416624,8,.95]);for(let l=-3;l<=3;l++)oe(t,l*.044,.841,-.668,.017,.041,l===0?Gi:xe).rotation.x=ee/2;for(let l=0;l<5;l++)U(t,.555,1.039+l*.019,-.739,.614,.012,.115,st);let a=Ee(e,-.515,1.133,-.473);a.rotation.x=-.37,Vt(a,0,0,0,.269,.029,st),$e(a,0,0,0,.103,.071,.061,r);for(let l=0;l<3;l++)Fe(a,[0,0,0],[.263*Math.sin(l*2.094),-.263*Math.cos(l*2.094),0],.024,xe);return vt(t),vt(n),vt(a),{root:e,wheel:a}}async function nd(i){let e=new tl({canvas:le("view"),antialias:!1,powerPreference:"high-performance",alpha:!1}),t=new Ts,n=new Bt(67,1,.04,92);t.background=new Ke(2373957);let r=new Bt(66,1,.13,16),s=new Gr({side:hn}),o=new ln(512,512,{depthTexture:new ar(512,512,ki)});Ct.shadow.value=o.depthTexture,await Lf(_=>i(.1+_*.34));let a=()=>new Promise(requestAnimationFrame);await a();let l=ed(t);i(.63),await a();let c=td(t),u=gl(t,!0),h=gl(t),f=gl(t,!0);f.root.visible=!1,Object.assign(l,{scene:t,camera:n,vehicle:c,foe:u,friend:h,echo:f});let p=new Wt(new lr(76,38,19),new Zt({uniforms:{cloud:Ct.sky,lightning:Ct.lightning},side:Jt,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D cloud; uniform float lightning; varying vec2 v;void main(){gl_FragColor=vec4(texture2D(cloud,v).rgb*(.84+lightning),1.);}"}));p.rotation.y=Math.PI/2+.52,p.renderOrder=-2,t.add(p);let g=new Ut,x=[];for(let _=0;_<1150;_++){let b=ae()*32-16,P=ae()*13,L=ae()*17+9.4;x.push(b,P,L,b+.04,P-.3,L+.012)}g.setAttribute("position",new mt(x,3));let d=new Es(g,new Vr({transparent:!0,opacity:.175,color:11193583,depthWrite:!1}));t.add(d),Df();let m=l.geo.children.filter(_=>_.isMesh);for(let _ of m)_.geometry.computeBoundingBox();let T=new Ut,A=new Float32Array(1260);for(let _=0;_<A.length;_++)A[_]=ae()*12-6;T.setAttribute("position",new Dt(A,3));let v=new Cs(T,new Hr({size:.019,color:14669252,opacity:.39,transparent:!0,depthWrite:!1}));t.add(v);let I=0,C=0,R=1,M=0,y=0;return l.draw=(_,b,P,L,N,W)=>{b>0&&++M>45&&(y>1.92?R=Math.max(.65,R-.08):y<1.17&&(R=Math.min(1,R+.04)),M=0,y=0),y+=Math.min(.1,b);let X=innerWidth/innerHeight,Z=n.position;et.gentle&&(Ct.lightning.value=0);let H=Z.z>8.3;p.position.copy(Z),p.visible=H||Z.z>2&&Math.abs(Z.x)<3.47,d.visible=H&&!W&&et.quality>0,d.position.y=-(_*8%5);let se=Z.z>22,re=Z.z<8.5&&Math.abs(Z.x)<11.35;for(let q of m){let te=q.geometry.boundingBox,Me=re&&te.min.y>Z.y+5.25,ue=te.max.y<(re?Z.y-5.3:Math.min(-.2,Z.y-5.3)),De=re&&te.min.z>11.94&&Math.abs(Z.x)>3.4,Ne=H&&te.max.y<-.23,Je=te.min.z>28&&(!se||te.min.z>Z.z+63),bt=Z.z>41&&te.max.z<8.5;q.visible=!(Me||ue||Je||bt||Ne||De)}for(let q of[h.root,u.root,f.root]){if(!q.visible&&q!==f.root)continue;let te=q.position;for(let Me of q.children)Me.visible=W||Math.abs(te.y+1.5-Z.y)<4.5}for(let[q,te]of[[h,Ct.contactA],[u,Ct.contactB]])q.root.visible?te.value.copy(q.root.position):te.value.y=-50;let _e=Math.min(devicePixelRatio,[768,1152,1584][et.quality]/Math.max(innerWidth,innerHeight))*R,he=Math.floor(innerWidth*_e),ze=Math.floor(innerHeight*_e);(I!==he||C!==ze)&&(I=he,C=ze,e.setSize(I,C,!1)),n.aspect=X,n.fov=W?72:L?54:69,n.updateProjectionMatrix(),v.visible=!W,v.position.copy(n.position),v.rotation.y=_*.032,v.position.y+=Math.sin(_*.51)*.37,Ct.drive.value=W?1:0,Ct.time.value=_,Ct.power.value=N,Ct.beam.value=P,l.lights.visible=N>.4,r.position.copy(n.position),r.quaternion.copy(n.quaternion),r.updateMatrixWorld(),Ct.lightMatrix.value.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Ct.shade.value=P>.12&&et.quality>0?1:0;for(let q of l.mirrors)q.visible=q.position.distanceTo(Z)<5.4&&Math.abs(q.position.y-Z.y)<2.06;if(Ct.shade.value){p.visible=d.visible=!1;for(let q of l.mirrors)q.visible=!1;v.visible=!1,t.overrideMaterial=s,e.setRenderTarget(o),e.render(t,r),e.setRenderTarget(null),t.overrideMaterial=null,p.visible=H||Z.z>2&&Math.abs(Z.x)<3.47,d.visible=H&&!W&&et.quality>0;for(let q of l.mirrors)q.visible=q.position.distanceTo(Z)<5.4&&Math.abs(q.position.y-Z.y)<2.06;v.visible=!W}e.render(t,n)},i(.93),await a(),l}function id(i,e,t){let n={},r=[0,0],s=null,o=null,a={KeyE:"use",KeyR:"record",KeyF:"lamp",KeyC:"crouch",KeyI:"bag",Escape:"pause",Space:"use"};for(let f of Object.keys(i))le(f).onclick=()=>i[f]();le("prompt").onclick=i.use,window.onkeydown=f=>{!e()||f.repeat||f.altKey||f.ctrlKey||f.metaKey||(n[f.code]=1,a[f.code]&&(f.preventDefault(),i[a[f.code]]()))},window.onkeyup=f=>delete n[f.code];let l=le("view"),c=le("joystick");l.onpointerdown=f=>{!e()||s||f.button>0||(s=[f.pointerId,f.clientX,f.clientY],l.setPointerCapture(f.pointerId))},l.onpointermove=f=>{if(!e()||s?.[0]!==f.pointerId)return;let p=(.65+et.sensitivity*.029)/Math.max(300,innerHeight);t((f.clientX-s[1])*p,(s[2]-f.clientY)*p),s[1]=f.clientX,s[2]=f.clientY},l.onlostpointercapture=l.onpointerup=l.onpointercancel=f=>{f.pointerId===s?.[0]&&(s=null)};function u(f){if(!e()||f.pointerId!==o)return;let p=c.getBoundingClientRect();if(!p.width)return h();let g=p.width/2,x=f.clientX-p.x-g,d=f.clientY-p.y-g,m=Math.hypot(x,d),A=Math.min(1,Math.max(0,(m/g-.13)/.55))/(m||1);r=[x*A,d*A],le("thumb").style.transform="translate("+r[0]*80+"%,"+r[1]*80+"%)"}c.onpointerdown=f=>{!e()||o!==null||f.button>0||(o=f.pointerId,c.setPointerCapture(o),u(f))},c.onpointermove=u;function h(){o=null,r=[0,0],le("thumb").style.transform=""}c.onlostpointercapture=c.onpointerup=c.onpointercancel=f=>{f.pointerId===o&&h()},document.addEventListener("contextmenu",f=>f.preventDefault());for(let f of["gesturestart","gesturechange","gestureend"])document.addEventListener(f,p=>p.preventDefault(),{passive:!1});return{reset(){n={},h(),s=null},read(f){let p=(g,x)=>(n[g]||0)-(n[x]||0);return t(p("ArrowRight","ArrowLeft")*f*1.94,p("ArrowUp","ArrowDown")*f*1.68),[p("KeyD","KeyA")+r[0],p("KeyW","KeyS")-r[1],n.ShiftLeft||n.ShiftRight]}}}var vl,bi=0,Si,to=0,xl=1,io=[],xh={phase:0},Ae,rn,j,Pe,Ht="menu",Nt=0,Dn=0,_h=0,_l=1.6,Ti=!1,Un=!1,vr=!0,At=!1,Mi=1,yl=!1,qt=null,rs=null,wi=0,Ml="",no=0,vh="",Mh=0,yh=0,Mr=0,gh=!1,od=!1,qi=()=>Ht==="play",Gn=(i,e)=>le(i).hidden=!e;function dn(i){Ht=i,Ah.reset(),["menu","panel","loading"].includes(i)&&es(0,i,j,0,!1,!1),i!=="panel"&&(Dn=0);for(let e of["hud","menu","loading","finder","skip","sub","blind","overlay"])Gn(e,!1);Gn("hud",qi()),Gn("loading",Ht==="loading"),Gn("skip",["intro","ending","parting"].includes(Ht)),Ht==="menu"&&(Yc(),le("view").style.filter="",le("vignette").style.background=""),qi()&&(le("view").style.filter="",Gn("blind",!!qt),so())}function Yi(){dn("play"),ah()}function ei(i,e=2.7){vh=i,Mh=Nt+e}function ss(i,e=4.2){Ml=i,no=Nt+e}function ti(...i){io=i.slice(1).map(e=>[e,e==="portraitReply"?1.65:3.75]),ss(i[0],3.9)}function bh(i){if(Gn("sub",!!i&&et.subtitles),!i||le("sub").dataset.line===Ve(i))return;let e=le("sub");e.dataset.line=Ve(i);let[t,n]=Ve(i).split(" \u2014 ");if(e.textContent="",n){let r=document.createElement("b");r.textContent=t,e.append(r)}e.append(document.createTextNode(n||t))}function br(){dn("menu")}function Sh(i,e=!1){Zc(i,e,()=>{ll(),j&&so()})}function ad(i=!1){fn(i?"end":"credits",(i?Pn("after"):"")+Pn("credit")+Pn("with"),[["menu",br]])}function ld(){if(!qi())return;!qt&&Pe.stage!==13&&rn.state!=="chasing"&&Sl(),At&&(ns(),ts()),dn("panel");let i=()=>fn("pause",Pn("obj"+Pe.stage),[["resume",Yi],["bag",bl],["help",()=>fn("help",Pn("guide")+Pn("keys"),[["back",i]])],["settings",()=>Sh(i)],["retry",()=>ro(!0)],["menu",br]]);i()}function bl(){At&&(ns(),ts()),dn("panel");let i=Pe.items.map(Ve).join(" \xB7 ");fn("bag",Pn("obj"+Pe.stage)+"<p>"+Ve("inventory")+" \u2022 "+(i||Ve("empty"))+"</p>",[...Pe.notes.map(e=>[e,()=>Xi(e,bl)]),...Kn("tape")?.length?[["tape",()=>Yf(bl)]]:[],["resume",Yi]])}function Xi(i,e=Yi){dn("panel"),fn(i,Of(i),[["close",e]])}function Sl(){Pe.position={...j},Pe.chapter=qc(Pe.stage),Pe.swings=Ae.layout.doors.map(e=>e.sign),Pe.doors=Ae.layout.doors.map(e=>!!e.open);let i=Kn("game");i&&i.stage!==Pe.stage&&Hn("backup",i),Hn("game",Pe)||ei("nosave")}function vn(i){io=[],no=Mh=0,Pe.stage=i,i===3&&ti("fuseFound","fuseReply"),i===8&&ti("letterReply"),i===9&&(ti("atticWhisper"),Ge("hiss",j)),i===10&&ti("counts"),i===12&&ti("lastFilm"),Mr=0,wi=0,i===5&&(Ge("knock",{x:0,y:3.6,z:5}),ti("chat3","portraitReply","portraitEnd")),i===6&&(Ae.foe.root.visible=!1,ss("panic"),Ge("hiss",Ae.friend.root.position)),i===7&&(rn.reset(7),ti("alone","aloneReply")),i===13&&(mn(Ae.layout.doors.find(e=>e.id==="gate"),!0,null,"slam",Ge),ss("vow"),rn.final(),Ge("ghost",Ae.foe.root.position));for(let e of Ae.layout.doors)e.id==="entry"&&(e.locked=i>=7&&i<13,(i===7||i===13)&&mn(e,i===13,null,"slam",Ge)),e.id==="attic"&&(e.locked=i<9),e.id==="vault"&&(e.locked=i<11);Sl(),so()}function wh(i){i||(Hn("tape",null),Hn("backup",null),Hn("previous",null),Hn("game",null)),ts(),xl=1,Ae.litWindow.visible=!1,Pe=i||{stage:0,items:[],notes:[],base:null,position:{x:0,y:0,z:24.27,yaw:0,pitch:.16}},j={...Pe.position},_l=1.62,Ti=Un=At=yl=!1,vr=!0,Mi=1,wi=yh=Mr=0,vh=Ml="",qt=rs=Si=null,bi=0,io=[],xh.phase=0,vl.reset();for(let[e,t]of Ae.layout.doors.entries())wr(t,Pe.doors?.[e]??t.defaultOpen,Pe.swings?.[e]),t.locked=!1;for(let e of Ae.items)(e.slide||e.cupboard)&&(e.slide&&(e.slide.position.z=0),e.out=!1);Qn(Ae.friend,1.71,0,23,ee),i&&i.stage>1&&i.stage<=6&&Qn(Ae.friend,1.45,0,7.26,ee),Qn(Ae.vehicle,-1.88,0,25.61),Ae.vehicle.root.rotation.y=0,rn.reset(Pe.stage),vn(Pe.stage),Ae.friend.root.visible=Pe.stage<7;for(let e of Ae.layout.doors)ii(e,j.x,j.z,.235)&&Math.abs(e.y-1.35-j.y)<.65&&(e.open&&wr(e,!0,-e.sign),ii(e,j.x,j.z,.235)&&wr(e,!1));if(Ae.layout.hit(j.x,j.z,j.y))e:for(let e=.12;e<2;e+=.12)for(let t=0;t<24;t++){let n=j.x+e*Math.sin(t*ee/12),r=j.z+e*Math.cos(t*ee/12);if(!Ae.layout.hit(n,r,j.y)&&Math.abs(ho(n,r,j.y)-j.y)<.17){j.x=n,j.z=r;break e}}Th(.5),i||ei(matchMedia("(pointer:coarse)").matches?"tip":"tipPC",6),Yi()}async function ro(i=!1){if(!gh){gh=!0,dn("loading"),le("progress").value=0,le("issue").textContent="";try{let e=ah();if(!Ae){Ae=await nd(n=>le("progress").value=n);let{layout:t}=Ae;for(let n of t.doors)n.defaultOpen=n.open;t.add(0,-1.88,25.61,2.18,4.52,"tall"),rn=Jf(Ae),vl=Hf(Ae)}await e,le("progress").value=1,i&&Kn("game")?wh(Kn("game")):(j={x:0,y:0,z:120,yaw:0,pitch:0},Ae.marks.visible=!1,vl.reset(),Ae.friend.startle=0,Ae.foe.root.visible=!1,Ae.friend.root.visible=!0,dn("intro")),od=!0,_h=performance.now()}catch(e){console.error(e),le("issue").textContent=Ve("loadfail");let t=document.createElement("button");t.textContent=Ve("back"),t.onclick=br,le("issue").append(t)}finally{gh=!1}}}function cd(){dn("panel"),ad(!0)}function hd(){Ae.friend.root.visible=!1,Ae.vehicle.root.position.set(-1.88,0,25.61),j.x=0,j.z=6.49,j.y=0,j.yaw=0,j.pitch=0,At=!1,Ti=!1,vn(7),Yi()}function rd(){At=!1,Un=!1;let i=Ae.friend;Qn(i,1.21,0,7.47,ee),i.root.rotation.y=Math.atan2(.77-i.root.position.x,6.42-i.root.position.z),i.behavior="afraid",Ae.echo.root.visible=!1,dn("parting")}function kx(){Ae.echo.root.visible=!1,Ae.inGlass=!1,dn("attack"),Ge("scream",Ae.foe.root.position)}function Vx(){dn("panel");let i="";function e(){let t='<h2 dir="ltr">'+(i||"\u2014 \u2014 \u2014")+"</h2>";fn("dial",t,[..."1234567890"].map(n=>[n,()=>{if(i+=n,i.length<3){e();return}if(i==="417"){let r=Ae.items.find(s=>s.id==="vault");r.locked=!1,mn(r,!0,j,"hand",Ge),vn(11)}else ei("wrong"),rn.hear(j,10),Ge("knock",j);Yi()}]).concat([["back",Yi]]))}e()}function Hx(){if(!qi())return;if(qt){qt=null,to=j.yaw,Ge("creep",j);return}if(Si)return;let i=rs;if(!i)return;if(i.hide){At&&ns(),rs=null,rn.hide(j,Un,vr),qt=Si=i,bi=0,to=j.yaw,Ge("creep",i),At=Ti=!1,le("blind").className=i.hide,j.yaw=i.yaw,j.pitch=0,Gn("blind",!0);return}let{id:e}=i,t=Pe.stage;if(e==="friend"){t===6&&j.z>5.3&&On(j)===0?rd():ti(t===6?"panic":"chat"+(t<2?0:t<4?1:t===4?2:3));return}if(rn.hear(j,7),e==="entry"&&t===6){rd();return}if(i.leaf){if(!Cl(i,j))return;if(e==="entry"&&i.locked){Ge("locked",i),ei("sealed");return}if(e==="attic"&&t===8)i.locked=!1,mn(i,!0,j,"hand",Ge),vn(9);else if(e==="vault"&&t===10){Vx();return}else if(i.locked){Ge("locked",i),ei(i.id==="vault"?"needCode":"locked");return}else{if(i.motion&&!i.motion.blocked)return;if(i.motion?.blocked){mn(i,!1,j,"hand",Ge);return}if(i.open&&ii(i,j.x,j.z,.26,0)){ei("stepBack");return}mn(i,!i.open,j,"hand",Ge)}e==="gate"&&t===0&&(vn(1),ti("chat0","gateReply","gateEnd")),e==="entry"&&t===1&&(vn(2),ss("chat1"));return}Ge("click",i),e==="cabinet"?(i.out=!i.out,Ge("door",i),i.out&&!Pe.notes.includes("rule")&&(Pe.notes.push("rule"),Sl(),Xi("rule"))):e==="drawer"?(i.out=!i.out,i.item==="fuse"&&t===2?(Pe.items.includes("fuse")||Pe.items.push("fuse"),vn(3),ei("fuse")):i.item==="key"&&t===7?(Pe.items.push("key"),Pe.notes.push("letter"),vn(8),Xi("letter")):i.item==="key"&&t>=8&&Xi("letter")):e==="breaker"?t===3?(Pe.items=Pe.items.filter(n=>n!=="fuse"),vn(4),Ge("static"),ti("chat2","stepsReply","stepsEnd")):ei(t<3?"needFuse":"on"):e==="salon"||e==="dining"?t===4?(Pe.base=e,vn(5)):t===12&&e===Pe.base?(vn(13),At=!1):ei(t<4?"needPower":Pe.base||"ready"):e==="tv"?(Ge("static",i),ss("static"),Mr=2):e==="press"?(Pe.notes.includes(e)||(Pe.notes.push(e),Sl()),Xi(e)):e==="portrait"||e==="plate"?Pe.notes.includes(e)?Xi(e):e==="portrait"&&t<5?(dn("panel"),fn("portrait",Pn("still"),[["back",Yi]])):(At||ts(),At=!0,ei("recordhint")):e==="reel"&&t>=11&&(t===11&&(Ge("latch",i),Pe.notes.push(e),Pe.items.push(e),vn(12)),Xi(e))}function Gx(){let{camera:i,items:e,friend:t,layout:n}=Ae,r=i.getWorldDirection(In()),s=i.position,o=null,a=0;function l(c,u=c){if(c.leaf&&!Cl(c,j)||c.block&&c.block.l!==On(j)||c.hide&&((j.x-c.x)*Math.sin(c.yaw)-(j.z-c.z)*Math.cos(c.yaw)<.055||Math.abs(j.y-c.block.l*3.6)>.29))return;let h=In(u.x,u.y,u.z).sub(s),f=h.length();if(f>c.range||f<.04)return;let p=r.dot(h.normalize()),g=p-f*.038+(c.leaf&&!c.open?.065:0)-(c.leaf&&c.open?.082:0);p<(c.leaf?f<.93?.22:.74:c.hide?.8:.83)||g<=a||n.see(j,{x:u.x,y:j.y,z:u.z},c.block)&&(o=c,a=g)}for(let c of e)c.leaf&&(c.twin&&l(c,lo(c,.82,!0)),l(c,lo(c,.82)),l(c,lo(c,.42)),c.open&&Math.hypot(j.x-c.x,j.z-c.z)<.55&&!(c.id==="entry"&&Pe.stage===6))||c.id==="vault"&&Pe.stage<10&&j.z>5||l(c);if(t.root.visible){let c=t.root.position;l({id:"friend",x:c.x,y:c.y+1.36,z:c.z,range:3.2})}rs=o}function Wx(){let i=rs;if(qt)return Ve("leave");if(Si||!i)return"";let{stage:e}=Pe;return i.id==="friend"||e===6&&i.id==="entry"?Ve("talk"):i.leaf&&i.id==="attic"&&e===8?Ve("unlock")+" \xB7 "+Ve("attic"):i.leaf&&i.id==="vault"&&e===10?Ve("enterCode"):i.leaf&&i.motion?.blocked?Ve("shut"):i.leaf&&i.motion?Ve("movingDoor"):i.leaf&&i.locked?Ve("padlock")+" \xB7 "+Ve(i.id):i.leaf?i.open?Ve("shut"):Ve("open")+" \xB7 "+Ve(i.id):i.cupboard&&i.out?Ve("shut"):i.slide&&i.out?Ve("push"):i.rig?Ve(e===12&&Pe.base===i.id?"splice":e>=5?Pe.base:"setup"):i.id==="breaker"&&e>=4?Ve("on"):Ve(i.id)}function Th(i){let{stage:e}=Pe,t=Ht==="parting"?[]:[j];for(let n of[Ae.friend,Ae.foe])n.root.visible&&t.push(n.root.position);if(e===11)for(let[n,r]of Ae.spools.entries())r.rotation.z+=i*(n?.7:.89);for(let n of Ae.items)n.leaf&&Uh(n,i,t),n.cupboard&&(n.cupboard.rotation.y+=((n.out?-2.94:0)-n.cupboard.rotation.y)*Math.min(1,i*6)),n.slide&&(n.slide.position.z+=((n.out?.42:0)-n.slide.position.z)*Math.min(1,i*9)),n.rig&&(n.rig.visible=n.id===Pe.base);Ae.switch.rotation.x+=((e>=4?-.76:.76)-Ae.switch.rotation.x)*Math.min(1,i*7),Ae.screen.visible=Mr>1.1,Ae.screen.visible&&(Mr-=i,Ae.screen.scale.y=.74+Math.random()*.23),Ae.marks.visible=At&&e>=9}var sd="";function so(){if(!Pe)return;let i=Pe.stage,e=Ve("ch"+qc(i));e!==le("chapter").textContent&&(le("chapter").textContent=e);let t=Ve("obj"+i)+(i===12?" \xB7 "+Ve(Pe.base):"");t!==sd&&(le("task").textContent=t,sd=t);for(let[n,r]of[["record",At],["lamp",vr],["sprint",Ti],["crouch",Un]])le(n).classList.toggle("on",r)}function Xx(i){if(Gn("finder",At),!At){wi=0;return}yh+=i,le("rec").textContent="\u25CF "+Ve("recording"),le("counter").textContent=new Date(yh*1e3).toISOString().slice(11,19);let e=rs?.id;e==="portrait"&&Pe.stage===5||e==="plate"&&Pe.stage===9?(wi+=i,le("rec").textContent="\u25CF "+Ve("recording")+" "+Math.min(100,Math.floor(wi*64))+"%",le("prompt").textContent="",wi>1.56&&(Pe.notes.push(e),vn(Pe.stage+1),ns(),At=!1,Xi(e))):wi=0}function qx(i){let{camera:e,layout:t,friend:n,foe:r}=Ae,s=Pe.stage,[o,a,l]=Ah.read(i);bi=Math.min(1,Math.max(0,bi+i*(qt?2.45:-2.95))),!bi&&!qt&&Si&&(Si=null,Gn("blind",!1)),le("blind").style.opacity=bi;let c=Math.max(1,Math.hypot(a,o)),u=!Si&&Math.hypot(a,o)>.13,h=(Ti||l)&&!Un&&!yl&&u,f=u?h?5.39:Un?1.38:2.79:0,p=Math.cos(j.yaw),g=Math.sin(j.yaw);if(f){let R={...j};t.move(j,(g*a+p*o)*i*f/c,(-p*a+g*o)*i*f/c);let M=Pt(j,R);f=M/Math.max(.001,i),co(xh,M,f)&&(Qr(j,"player",f),rn.hear(j,Un?1.6:h?12:4.7))}h&&f>.15?(Mi=Math.max(0,Mi-i*.148*Math.min(1,f/5.39)),Mi<=0&&(yl=!0,Ti=!1,so())):(Mi=Math.min(1,Mi+i*.116),Mi>.34&&(yl=!1)),le("stamina").style.opacity=Mi>=1?0:1,le("stamina").firstElementChild.style.width=Math.max(0,Mi*100)+"%";let x=bi*bi*(3-2*bi);_l+=((Un?.97:1.605)-_l)*Math.min(1,i*11);let d=Math.cos(xh.phase*2*ee)*Math.min(1,f*.55)*(et.gentle?.25:1);e.position.set(j.x,j.y+_l+.019*d,j.z);let m=j.yaw;if(Si){let R=Si,M=R.yaw,y=R.hide==="wardrobe"?.224:.122,_=In(R.x+Math.sin(M)*y,j.y+(R.hide==="bed"?.234:1.474),R.z-Math.cos(M)*y);e.position.lerp(_,x),qt&&(m=to+Math.atan2(Math.sin(j.yaw-to),Math.cos(j.yaw-to))*x)}if(e.rotation.set(j.pitch,-m,.007*d+.016*Math.sin(x*ee),"YXZ"),s===13&&j.z>23.54){dn("ending");return}if(Th(i),Nt>=no&&io.length&&ss(...io.shift()),n.speaking=Nt<no&&/^(chat.|gateEnd|fuseReply|stepsEnd|portraitEnd|panic)$/.test(Ml),s<7&&rn.friend(i,Nt,j,s,!1),s===5){let R=At&&On(j)===0&&j.z<-3&&Math.hypot(j.x+1.75,j.z+3)<4;if(r.root.visible=R,R){let M=Math.min(1,wi/1.26);Qn(r,-1.75,-.25,-3.12-.12*M,ee-.42*(1-M)),r.animate(Nt,i,0,!1,.68,"stalking")}Mr===0&&j.z<4&&(Mr=1,Ge("knock",{x:0,y:3.6,z:-5}))}else s>=7&&rn.tick(i,Nt,j,Un,vr,!!qt,s,kx);if(!qi())return;let T=vl.tick(i,Nt,j,s,At,qt,f,rn.state);et.gentle&&(T.lamps=Math.max(.82,T.lamps),T.beam=1),Gx();let A=Wx();le("prompt").textContent!==A&&(le("prompt").textContent=A),le("notice").textContent=Mh>Nt?Ve(vh):"",bh(Nt<no?Ml:""),Xx(i),so();let v=rn.state==="chasing"||rn.state==="attacking",I=At&&(r.root.visible&&Pt(j,r.root.position)<6||Ae.marks.visible&&On(j)===2);le("view").style.filter=At?"saturate(.32) contrast(1.12) brightness("+(I&&!et.gentle?1.055+Math.sin(Nt*19)*.113:1.08)+")":"",le("vignette").style.background=v?"radial-gradient(transparent 46%,rgba(112,8,2,"+(.34+.1*Math.sin(Nt*9))+"))":"";let C=(s<4?0:s>=7?.29:.81)*T.lamps;xl+=((qt?0:vr?1:At?.55:0)-xl)*Math.min(1,i*16),Ae.draw(Nt,i,xl*T.beam,At,C,!1),At&&qf(i),es(i,Ht,j,f,v,s>6,{...T,hidden:!!qt})}function Yx(i,e){let t=Dn,{camera:n,vehicle:r,friend:s,foe:o}=Ae,a=e?14:27,l=e?25+t*5:25+95*Math.pow(1-t/a,1.326);if(t>=a){e?cd():wh();return}Ae.litWindow.visible=!e&&t<22.5;let c=e?ee:0;j.z=l,j.x=-1.85+Math.sin(l*.09)*.15,j.yaw=c;let u=r.root;u.position.set(j.x,0,l),u.rotation.y=c,r.wheel.rotation.z=.057*Math.sin(t*.917);let h=e?-1:1;Qn(s,j.x-.52*h,-.129,l+.083*h,c+ee),s.speaking=e?t>3.5&&t<7:Math.floor(t/4.5)%2===1,s.animate(t,i,0,!0,e?.84:.19,"driving"),n.position.set(j.x+.49*h,1.48+Math.sin(t*8)*.005,l+.229*h);let f=e?.66*Math.max(0,Math.sin(t*.642)):.12+.88*Math.max(0,Math.sin((t-2)*.563))*Math.min(1,(27-t)/6);if(n.rotation.set(-.164+.036*Math.cos(t*.591)+(e?0:.325*Math.min(1,Math.max(0,(t-17.8)/4.5))),c+f-(e?0:.18*Math.min(1,Math.max(0,(t-18)/4))),.012*Math.cos(t*.83),"YXZ"),e&&t>10){o.root.visible||Ge("hiss"),Qn(o,j.x+.032,-.446,l-1.189,0),o.animate(t,i,0);let p=Math.min(1,(t-10)*.9);n.position.x+=.487*p,n.rotation.y=ee+.25+(ee-.25)*p,n.rotation.x=.136*p}else o.root.visible=!1;Gn("finder",!e||t>7),le("rec").textContent="\u25CF "+Ve("recording"),le("counter").textContent=new Date((e?18e4:0)+t*1e3).toISOString().slice(11,19),bh((e?"out":"intro")+(e?Math.min(3,Math.floor(t/3.5)):Math.floor(t/4.5))),le("view").style.filter="brightness("+Math.min(1,t*1.8,(a-t)*1.46)+")",Ae.draw(Nt,i,.09,!1,0,!0),es(i,Ht,j,0,!1,!1)}function ud(i){requestAnimationFrame(ud);let e=Math.max(.001,Math.min(.09,(i-_h)/1e3||.016));if(_h=i,!od||["menu","loading","panel"].includes(Ht))return;if(Nt+=e,Dn+=e,qi()){qx(e);return}if(Ht==="intro"||Ht==="ending"){Yx(e,Ht==="ending");return}let{camera:t,friend:n,foe:r}=Ae;if(Ht==="parting"){if(n.speaking=Dn<3.4||Dn>6.8,bh("go"+Math.min(2,Math.floor(Dn/3.4))),Dn>10.2){hd();return}Dn>5.5?(mn(Ae.layout.doors.find(c=>c.id==="entry"),!0,{x:0,z:7},"hand",Ge),rn.friend(e,Nt,j,6,!0)):n.animate(Nt,e,0,!1,.81),Th(e);let s=n.root.position,o=Dn,a=Math.max(0,Math.min(1,(o-5.3)/1.8));t.position.set(.61+Math.sin(.36*o)*.28-.83*a,1.579+.014*Math.sin(o*2.7),6.34+Math.min(o,5)*.055-a*.54),t.lookAt(s.x,s.y+1.52-.29*a,s.z),le("view").style.filter="brightness("+Math.max(0,Math.min(1,o*3,(10.2-o)*1.5))+")",Ae.draw(Nt,e,.29,!1,.45,!1);let l=t.position;es(e,Ht,{x:l.x,y:l.y-1.5,z:l.z,yaw:Math.atan2(s.x-l.x,l.z-s.z)},0,!1,!1)}if(Ht==="attack"){if(Dn>1.45){dn("panel"),fn("dead",Pn("advice"),[["retry",()=>ro(!0)],["menu",br]]);return}let s=r.root.position;r.root.rotation.y=Math.atan2(j.x-s.x,j.z-s.z),r.animate(Nt,e,0,!1,1,"attacking");let o=r.head.localToWorld(In(0,.045,.02)),a=r.root.rotation.y,l=In(Math.sin(a),-.09,Math.cos(a));t.position.copy(o).addScaledVector(l,.373+.46*Math.exp(-Dn*6)),t.lookAt(o),et.gentle||t.rotateZ(Math.sin(Nt*47)*.025),le("view").style.filter="brightness("+Math.min(1,(1.45-Dn)*3)+")",es(e,Ht,j,0,!0,!0),Ae.draw(Nt,e,.73,!1,0,!1)}}var Ah=id({pause:ld,bag:bl,use:Hx,lamp(){vr=!vr,Ge("click")},record(){qt||(At?ns():ts(),At=!At,Ge("static"),wi=0)},crouch(){Un=!Un,Ti=!1},sprint(){Ti=!Ti,Un=!1}},qi,(i,e)=>{j.yaw+=i,j.pitch=Math.max(-1.25,Math.min(1.23,j.pitch+e)),qt&&(j.yaw=qt.yaw+Math.max(-.89,Math.min(.89,j.yaw-qt.yaw)),j.pitch=Math.max(-.38,Math.min(.46,j.pitch)))});le("new").onclick=()=>Kn("game")?fn("new",Pn("confirm"),[["restart",()=>ro()],["back",br]]):ro();le("continue").onclick=()=>ro(!0);le("settings").onclick=()=>Sh(br);le("language").onclick=()=>Sh(br,!0);le("credits").onclick=()=>ad();le("audio").onclick=()=>{et.mute=!et.mute,Hn("prefs",et),rl(),ll()};le("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{}};document.documentElement.requestFullscreen||Gn("full",!1);le("skip").onclick=()=>{Ht==="intro"?wh():Ht==="parting"?hd():Ht==="ending"&&cd()};document.addEventListener("visibilitychange",()=>{document.hidden&&qi()&&ld()});window.addEventListener("blur",()=>Ah.reset());rl();Yc();Bf();requestAnimationFrame(ud);"serviceWorker"in navigator&&location.protocol!=="file:"&&location.hostname!=="appassets.androidplatform.net"&&navigator.serviceWorker.register("./sw.js").catch(console.warn);location.hostname==="appassets.androidplatform.net"?le("version").classList.add("ready"):"serviceWorker"in navigator&&navigator.serviceWorker.ready.then(()=>{le("version").classList.add("ready"),le("version").title=Ve("offline")});})();
