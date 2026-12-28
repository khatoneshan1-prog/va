(()=>{var Al=Math.PI*.506,Ji=(i,e,t)=>(e-i.x)*Math.sin(i.a)+(t-i.z)*Math.cos(i.a),as=(i,e,t)=>(e-i.x)*Math.cos(i.a)-(t-i.z)*Math.sin(i.a);function wi(i,e,t,n,r=i.angle){let s=as(i,e,t)+i.w*.5,o=Ji(i,e,t);i.id==="gate"&&(s=Math.min(s,i.w-s));let a=Math.cos(r),l=Math.sin(r),c=i.id==="gate"?i.w*.5:i.w,u=s*a-o*l,h=s*l+o*a,f=Math.max(-u,0,u-c);return f*f+h*h<(n+.078)**2}function Cl(i,e){let t=Math.abs(as(i,e.x,e.z)),n=Math.abs(Ji(i,e.x,e.z));return Math.abs(e.y-i.block.l*3.6)<.7&&Math.hypot(Math.max(0,t-i.w*.5),n)<1.9}function El(i,e){i.angle=e,i.leaf.rotation.y=e,i.twin&&(i.twin.rotation.y=-e)}function wr(i,e,t=0){i.sign=t||i.defaultSign,i.open=e,i.motion=null,El(i,e?i.sign*Al:0)}function Sn(i,e,t,n="hand",r=()=>{}){if(e&&i.locked)return r("locked",i),!1;if(e===i.open)return!1;if(e&&Math.abs(i.angle)<.05){let l=t&&Ji(i,t.x,t.z);i.sign=l?Math.sign(l):i.defaultSign,i.id==="attic"&&(i.sign=1)}i.open=e;let s=i.id==="gate"||i.id==="vault"?"iron":"hinge",o=n==="slow"?3.55:n==="slam"?.36:s==="iron"?1.36:.94,a=e?i.sign*Al:0;return i.motion={from:i.angle,to:a,t:0,duration:Math.max(.26,o*Math.abs(a-i.angle)/Al),style:n,emit:r},r(n==="slow"?"creep":s,i),!0}function Dh(i,e,t){let n=i.motion;if(!n)return;let{from:r,to:s,style:o,duration:a,emit:l}=n,c=Math.min(1,n.t+e/a),u=o==="slam"?c*c:c*c*(3-2*c),h=r+(s-r)*u,f=Math.max(1,Math.ceil(Math.abs(h-i.angle)*i.w/.045)),p=(h-i.angle)/f;for(let g=0;g<f;g++){let x=i.angle+p;for(let d of t)if(!(!d||Math.abs(d.y-i.block.l*3.6)>.82)&&wi(i,d.x,d.z,.235,x)){i.open||Sn(i,!0,null,"hand",l);return}El(i,x)}n.t=c,c===1&&(i.motion=null,El(i,s),i.open||l(o==="slam"?"slam":"latch",i))}function lo(i,e=.84,t=!1){let n=i.id==="gate"?i.w/2:i.w,r=-i.w*.5+n*e*Math.cos(i.angle),s=-n*e*Math.sin(i.angle);return t&&(r=-r),{x:i.x+r*Math.cos(i.a)+s*Math.sin(i.a),z:i.z-r*Math.sin(i.a)+s*Math.cos(i.a),y:i.y-.145}}function Uh({x:i,y:e,z:t}){return e<-.1?"stone":t>=21?t>23.1&&t<24.1?"wet":"gravel":t>9?Math.abs(i)>2.12?Math.abs(i)<3.3?"soil":"grass":t>13.4&&t<14.9||t>18.6&&t<19.7?"wet":"stone":Math.abs(i)>3.4&&t>-3&&t<2&&e<6.9?t<-.6&&i<0?"wet":"stone":"wood"}function pd(i){return i>3.1?1.27:i<1.6?.66:.875}function co(i,e,t){let n=i.phase||0;return i.phase=n+e/pd(t),Math.floor(i.phase+.5)>Math.floor(n+.5)}var at=3.6,Tr=[{x:1.75,l:-1},{x:-1.75,l:0},{x:1.75,l:1}],It=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z,(i.y??0)-(e.y??0)),Hn=i=>Math.round(i.y/at);function ho(i,e,t){for(let n of Tr)if(!(Math.abs(i-n.x)>.91||Math.abs(t-(n.l+.5)*at)>1.9)&&Math.abs(e)<=2.8)return(n.l+(2.8-e)/5.6)*at;return Math.round(t/at)*at}var uo=class{buckets=new Map;walls=[];doors=[];add(e,t,n,r,s,o="wall"){let a={minX:t-r/2,maxX:t+r/2,minZ:n-s/2,maxZ:n+s/2,kind:o,l:e};this.walls.push(a);for(let l=Math.floor(a.minX-.6);l<=Math.floor(a.maxX+.6);l++)for(let c=Math.floor(a.minZ-.6);c<=Math.floor(a.maxZ+.6);c++){let u=e*1e4+(l+40)*100+c;this.buckets.has(u)||this.buckets.set(u,[]),this.buckets.get(u).push(a)}return a}hit(e,t,n,r=.235,s=!1,o=!1){if(Math.abs(e)>14.7||t>28||t<-11)return!0;for(let l of this.doors)if(!(Math.round(n/at)!==l.block.l||Math.abs(e-l.x)>l.w+.6||Math.abs(t-l.z)>l.w+.6)){if(s&&!l.locked){if(!l.motion&&Math.abs(l.angle)>1.44&&wi(l,e,t,r))return l.block;continue}if(wi(l,e,t,r))return l.block}let a=this.buckets.get(Math.round(n/at)*1e4+(Math.floor(e)+40)*100+Math.floor(t));if(!a)return!1;for(let l of a)if(!(l.door||o&&l.kind==="low")&&e>l.minX-r&&e<l.maxX+r&&t>l.minZ-r&&t<l.maxZ+r)return l;return!1}see(e,t,n){let r=It(e,t);if(Math.abs(e.y-t.y)>2.2)return!1;for(let s=.08;s<r-.09;s+=.09){let o=s/r,a=this.hit(e.x+(t.x-e.x)*o,e.z+(t.z-e.z)*o,e.y+(t.y-e.y)*o,.02,!1,!0);if(a&&a!==n)return!1}return!0}move(e,t,n){let r=Math.ceil(Math.hypot(t,n)/.055);for(let s=0;s<r;s++)for(let o of["x","z"]){let a=e[o]+(o==="x"?t:n)/r,l=o==="x"?a:e.x,c=o==="z"?a:e.z,u=ho(l,c,e.y);Math.abs(u-e.y)<.22&&!this.hit(l,c,u)&&(e[o]=a,e.y=u)}}path(e,t){let n=Hn(e),r=Hn(t),s=e,o=[];for(let a of Tr)if(Math.abs(e.x-a.x)<.91&&Math.abs(e.z)<2.8&&e.y>a.l*at&&e.y<(a.l+1)*at){let l=t.y>e.y;n=a.l+(l?1:0),s={x:a.x,z:l?-3.6:3.6,y:n*at},o.push(s)}for(;n!==r;){let a=r>n,l=Tr.find(f=>f.l===(a?n:n-1));if(!l)return o;let c={x:l.x,z:a?3.6:-3.6,y:n*at},u=Math.abs(s.x-l.x)<.54&&Math.abs(s.z-c.z)<.83,h=u?[]:this.flat(s,c,n);if(!u&&!h.length&&It(s,c)>.53)return o;u||o.push(...h,c),n+=a?1:-1,s={x:l.x,z:-c.z,y:n*at},o.push(s)}return o.concat(this.flat(s,t,n))}flat(e,t,n){let r=.4,s=n*at,o=(p,g,x,d)=>({i:p,j:g,x:p*r,z:g*r,y:s,g:x,prev:d,f:x+Math.hypot(p-t.x/r,g-t.z/r)}),a=o(Math.round(e.x/r),Math.round(e.z/r),0,null),l=[a],c=a,u=new Map,h=(p,g)=>!this.hit(p*r,g*r,s,.25,!0)&&Math.abs(ho(p*r,g*r,s)-s)<.12;for(let p=0;l.length&&p<3400;p++){let g=0;for(let m=1;m<l.length;m++)l[m].f<l[g].f&&(g=m);let x=l[g];l[g]=l.at(-1),l.pop();let d=x.i*200+x.j;if(!u.has(d)){if(u.set(d,x.g),x.f-x.g<c.f-c.g&&(c=x),c.f-c.g<.85)break;for(let m=-1;m<=1;m++)for(let T=-1;T<=1;T++){let A=x.i+m,v=x.j+T;!u.has(A*200+v)&&h(A,v)&&(!m||!T||h(A,x.j)&&h(x.i,v))&&l.push(o(A,v,x.g+Math.hypot(m,T),x))}}}let f=[];for(;c&&c.prev;)f.unshift({x:c.x,z:c.z,y:s}),c=c.prev;return f}};/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var ru=0,oc=1,su=2;var ac=1,ou=2,qn=3,ci=0,Zt=1,hn=2,pi=0,nr=1,lc=2,cc=3,hc=4,au=5,Di=100,lu=101,cu=102,hu=103,uu=104,fu=200,du=201,pu=202,mu=203,Fo=204,Oo=205,gu=206,xu=207,_u=208,yu=209,vu=210,Mu=211,bu=212,Su=213,wu=214,la=0,ca=1,ha=2,ir=3,ua=4,fa=5,da=6,pa=7,uc=0,Tu=1,Au=2,mi=0,Eu=1,Cu=2,Ru=3,Iu=4,Pu=5,Lu=6,Du=7;var fc=300,cr=301,hr=302,ma=303,ga=304,Ns=306,Bo=1e3,Li=1001,zo=1002,An=1003,Uu=1004;var Fs=1005;var kn=1006,xa=1007;var Bi=1008;var Yn=1009,dc=1010,pc=1011,zi=1012,_a=1013,ki=1014,Zn=1015,Vi=1016,ya=1017,va=1018,ur=1020,mc=35902,gc=1021,xc=1022,Cn=1023,_c=1024,yc=1025,tr=1026,rr=1027,vc=1028,Ma=1029,Mc=1030,ba=1031;var Sa=1033,Os=33776,Bs=33777,zs=33778,ks=33779,wa=35840,Ta=35841,Aa=35842,Ea=35843,Ca=36196,Ra=37492,Ia=37496,Pa=37808,La=37809,Da=37810,Ua=37811,Na=37812,Fa=37813,Oa=37814,Ba=37815,za=37816,ka=37817,Va=37818,Ha=37819,Ga=37820,Wa=37821,Vs=36492,Xa=36494,qa=36495,bc=36283,Ya=36284,Za=36285,Ja=36286;var ps=2300,ko=2301,No=2302,jl=2400,Ql=2401,ec=2402;var Nu=3200,Fu=3201;var Ou=0,Bu=1,gi="",xn="srgb",sr="srgb-linear",ms="linear",gt="srgb";var er=7680;var tc=519,zu=512,ku=513,Vu=514,Sc=515,Hu=516,Gu=517,Wu=518,Xu=519,nc=35044;var wc="300 es",Gn=2e3,gs=2001,hi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Rl=Math.PI/180,Vo=180/Math.PI;function Hs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Kt[i&255]+Kt[i>>8&255]+Kt[i>>16&255]+Kt[i>>24&255]+"-"+Kt[e&255]+Kt[e>>8&255]+"-"+Kt[e>>16&15|64]+Kt[e>>24&255]+"-"+Kt[t&63|128]+Kt[t>>8&255]+"-"+Kt[t>>16&255]+Kt[t>>24&255]+Kt[n&255]+Kt[n>>8&255]+Kt[n>>16&255]+Kt[n>>24&255]).toLowerCase()}function Ke(i,e,t){return Math.max(e,Math.min(t,i))}function md(i,e){return(i%e+e)%e}function Il(i,e,t){return(1-t)*i+t*e}function ls(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function on(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var dt=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ke=class i{constructor(e,t,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],p=n[5],g=n[8],x=r[0],d=r[3],m=r[6],T=r[1],A=r[4],v=r[7],M=r[2],E=r[5],C=r[8];return s[0]=o*x+a*T+l*M,s[3]=o*d+a*A+l*E,s[6]=o*m+a*v+l*C,s[1]=c*x+u*T+h*M,s[4]=c*d+u*A+h*E,s[7]=c*m+u*v+h*C,s[2]=f*x+p*T+g*M,s[5]=f*d+p*A+g*E,s[8]=f*m+p*v+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*s,p=c*s-o*l,g=t*h+n*f+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(r*c-u*n)*x,e[2]=(a*n-r*o)*x,e[3]=f*x,e[4]=(u*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=p*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Pl.makeScale(e,t)),this}rotate(e){return this.premultiply(Pl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Pl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Pl=new ke;function Tc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function zr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qu(){let i=zr("canvas");return i.style.display="block",i}var Nh={};function fr(i){i in Nh||(Nh[i]=!0,console.warn(i))}function Yu(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Zu(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Ju(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Fh=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Oh=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gd(){let i={enabled:!0,workingColorSpace:sr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===gt&&(r.r=li(r.r),r.g=li(r.g),r.b=li(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===gt&&(r.r=Br(r.r),r.g=Br(r.g),r.b=Br(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===gi?ms:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[sr]:{primaries:e,whitePoint:n,transfer:ms,toXYZ:Fh,fromXYZ:Oh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:e,whitePoint:n,transfer:gt,toXYZ:Fh,fromXYZ:Oh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}}),i}var lt=gd();function li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Br(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ar,Ho=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ar===void 0&&(Ar=zr("canvas")),Ar.width=e.width,Ar.height=e.height;let n=Ar.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ar}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=zr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=li(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(li(t[n]/255)*255):t[n]=li(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},xd=0,xs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=Hs(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ll(r[o].image)):s.push(Ll(r[o]))}else s=Ll(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Ll(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ho.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var _d=0,an=class i extends hi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Li,r=Li,s=kn,o=Bi,a=Cn,l=Yn,c=i.DEFAULT_ANISOTROPY,u=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=Hs(),this.name="",this.source=new xs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==fc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Bo:e.x=e.x-Math.floor(e.x);break;case Li:e.x=e.x<0?0:1;break;case zo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Bo:e.y=e.y-Math.floor(e.y);break;case Li:e.y=e.y<0?0:1;break;case zo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=fc;an.DEFAULT_ANISOTROPY=1;var Tt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],p=l[5],g=l[9],x=l[2],d=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-d)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+d)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,v=(p+1)/2,M=(m+1)/2,E=(u+f)/4,C=(h+x)/4,R=(g+d)/4;return A>v&&A>M?A<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(A),r=E/n,s=C/n):v>M?v<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),n=E/r,s=R/r):M<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),n=C/s,r=R/s),this.set(n,r,s,t),this}let T=Math.sqrt((d-g)*(d-g)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(T)<.001&&(T=1),this.x=(d-g)/T,this.y=(h-x)/T,this.z=(f-u)/T,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Go=class extends hi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new an(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let t=Object.assign({},e.texture.image);return this.texture.source=new xs(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends Go{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},_s=class extends an{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=An,this.minFilter=An,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wo=class extends an{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=An,this.minFilter=An,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ui=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],h=n[r+3],f=s[o+0],p=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(h!==x||l!==f||c!==p||u!==g){let d=1-a,m=l*f+c*p+u*g+h*x,T=m>=0?1:-1,A=1-m*m;if(A>Number.EPSILON){let M=Math.sqrt(A),E=Math.atan2(M,m*T);d=Math.sin(d*E)/M,a=Math.sin(a*E)/M}let v=a*T;if(l=l*d+f*v,c=c*d+p*v,u=u*d+g*v,h=h*d+x*v,d===1-a){let M=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=M,c*=M,u*=M,h*=M}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],h=s[o],f=s[o+1],p=s[o+2],g=s[o+3];return e[t]=a*g+u*h+l*p-c*f,e[t+1]=l*g+u*f+c*h-a*p,e[t+2]=c*g+u*p+a*f-l*h,e[t+3]=u*g-a*h-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),h=a(s/2),f=l(n/2),p=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=f*u*h+c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h-f*p*g;break;case"YXZ":this._x=f*u*h+c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h+f*p*g;break;case"ZXY":this._x=f*u*h-c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h-f*p*g;break;case"ZYX":this._x=f*u*h-c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h+f*p*g;break;case"YZX":this._x=f*u*h+c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h-f*p*g;break;case"XZY":this._x=f*u*h-c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(n>a&&n>h){let p=2*Math.sqrt(1+n-a-h);this._w=(u-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>h){let p=2*Math.sqrt(1+a-n-h);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-n-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),u=2*(a*t-s*r),h=2*(s*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Dl.copy(this).projectOnVector(e),this.sub(Dl)}reflect(e){return this.sub(Dl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dl=new B,Bh=new ui,Ui=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(On.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(On.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=On.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,On):On.fromBufferAttribute(s,o),On.applyMatrix4(e.matrixWorld),this.expandByPoint(On);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fo.copy(n.boundingBox)),fo.applyMatrix4(e.matrixWorld),this.union(fo)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,On),On.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(cs),po.subVectors(this.max,cs),Er.subVectors(e.a,cs),Cr.subVectors(e.b,cs),Rr.subVectors(e.c,cs),Ti.subVectors(Cr,Er),Ai.subVectors(Rr,Cr),$i.subVectors(Er,Rr);let t=[0,-Ti.z,Ti.y,0,-Ai.z,Ai.y,0,-$i.z,$i.y,Ti.z,0,-Ti.x,Ai.z,0,-Ai.x,$i.z,0,-$i.x,-Ti.y,Ti.x,0,-Ai.y,Ai.x,0,-$i.y,$i.x,0];return!Ul(t,Er,Cr,Rr,po)||(t=[1,0,0,0,1,0,0,0,1],!Ul(t,Er,Cr,Rr,po))?!1:(mo.crossVectors(Ti,Ai),t=[mo.x,mo.y,mo.z],Ul(t,Er,Cr,Rr,po))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,On).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(On).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ii),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ii=[new B,new B,new B,new B,new B,new B,new B,new B],On=new B,fo=new Ui,Er=new B,Cr=new B,Rr=new B,Ti=new B,Ai=new B,$i=new B,cs=new B,po=new B,mo=new B,Ki=new B;function Ul(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Ki.fromArray(i,s);let a=r.x*Math.abs(Ki.x)+r.y*Math.abs(Ki.y)+r.z*Math.abs(Ki.z),l=e.dot(Ki),c=t.dot(Ki),u=n.dot(Ki);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var yd=new Ui,hs=new B,Nl=new B,Ni=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):yd.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hs.subVectors(e,this.center);let t=hs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(hs,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Nl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hs.copy(e.center).add(Nl)),this.expandByPoint(hs.copy(e.center).sub(Nl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ri=new B,Fl=new B,go=new B,Ei=new B,Ol=new B,xo=new B,Bl=new B,kr=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ri.copy(this.origin).addScaledVector(this.direction,t),ri.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Fl.copy(e).add(t).multiplyScalar(.5),go.copy(t).sub(e).normalize(),Ei.copy(this.origin).sub(Fl);let s=e.distanceTo(t)*.5,o=-this.direction.dot(go),a=Ei.dot(this.direction),l=-Ei.dot(go),c=Ei.lengthSq(),u=Math.abs(1-o*o),h,f,p,g;if(u>0)if(h=o*l-a,f=o*a-l,g=s*u,h>=0)if(f>=-g)if(f<=g){let x=1/u;h*=x,f*=x,p=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+c):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+c);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Fl).addScaledVector(go,f),p}intersectSphere(e,t){ri.subVectors(e.center,this.origin);let n=ri.dot(this.direction),r=ri.dot(ri)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ri)!==null}intersectTriangle(e,t,n,r,s){Ol.subVectors(t,e),xo.subVectors(n,e),Bl.crossVectors(Ol,xo);let o=this.direction.dot(Bl),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ei.subVectors(this.origin,e);let l=a*this.direction.dot(xo.crossVectors(Ei,xo));if(l<0)return null;let c=a*this.direction.dot(Ol.cross(Ei));if(c<0||l+c>o)return null;let u=-a*Ei.dot(Bl);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_t=class i{constructor(e,t,n,r,s,o,a,l,c,u,h,f,p,g,x,d){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,u,h,f,p,g,x,d)}set(e,t,n,r,s,o,a,l,c,u,h,f,p,g,x,d){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=p,m[7]=g,m[11]=x,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Ir.setFromMatrixColumn(e,0).length(),s=1/Ir.setFromMatrixColumn(e,1).length(),o=1/Ir.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=o*u,p=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+g*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,p=l*h,g=c*u,x=c*h;t[0]=f+x*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,p=l*h,g=c*u,x=c*h;t[0]=f-x*a,t[4]=-o*h,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,p=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=g*c-p,t[8]=f*c+x,t[1]=l*h,t[5]=x*c+f,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=x-f*h,t[8]=g*h+p,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*h+g,t[10]=f-x*h}else if(e.order==="XZY"){let f=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+x,t[5]=o*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=a*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vd,e,Md)}lookAt(e,t,n){let r=this.elements;return mn.subVectors(e,t),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),Ci.crossVectors(n,mn),Ci.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),Ci.crossVectors(n,mn)),Ci.normalize(),_o.crossVectors(mn,Ci),r[0]=Ci.x,r[4]=_o.x,r[8]=mn.x,r[1]=Ci.y,r[5]=_o.y,r[9]=mn.y,r[2]=Ci.z,r[6]=_o.z,r[10]=mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],p=n[13],g=n[2],x=n[6],d=n[10],m=n[14],T=n[3],A=n[7],v=n[11],M=n[15],E=r[0],C=r[4],R=r[8],y=r[12],_=r[1],w=r[5],P=r[9],U=r[13],z=r[2],Y=r[6],W=r[10],Z=r[14],G=r[3],se=r[7],re=r[11],xe=r[15];return s[0]=o*E+a*_+l*z+c*G,s[4]=o*C+a*w+l*Y+c*se,s[8]=o*R+a*P+l*W+c*re,s[12]=o*y+a*U+l*Z+c*xe,s[1]=u*E+h*_+f*z+p*G,s[5]=u*C+h*w+f*Y+p*se,s[9]=u*R+h*P+f*W+p*re,s[13]=u*y+h*U+f*Z+p*xe,s[2]=g*E+x*_+d*z+m*G,s[6]=g*C+x*w+d*Y+m*se,s[10]=g*R+x*P+d*W+m*re,s[14]=g*y+x*U+d*Z+m*xe,s[3]=T*E+A*_+v*z+M*G,s[7]=T*C+A*w+v*Y+M*se,s[11]=T*R+A*P+v*W+M*re,s[15]=T*y+A*U+v*Z+M*xe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],p=e[14],g=e[3],x=e[7],d=e[11],m=e[15];return g*(+s*l*h-r*c*h-s*a*f+n*c*f+r*a*p-n*l*p)+x*(+t*l*p-t*c*f+s*o*f-r*o*p+r*c*u-s*l*u)+d*(+t*c*h-t*a*p-s*o*h+n*o*p+s*a*u-n*c*u)+m*(-r*a*u-t*l*h+t*a*f+r*o*h-n*o*f+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],p=e[11],g=e[12],x=e[13],d=e[14],m=e[15],T=h*d*c-x*f*c+x*l*p-a*d*p-h*l*m+a*f*m,A=g*f*c-u*d*c-g*l*p+o*d*p+u*l*m-o*f*m,v=u*x*c-g*h*c+g*a*p-o*x*p-u*a*m+o*h*m,M=g*h*l-u*x*l-g*a*f+o*x*f+u*a*d-o*h*d,E=t*T+n*A+r*v+s*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/E;return e[0]=T*C,e[1]=(x*f*s-h*d*s-x*r*p+n*d*p+h*r*m-n*f*m)*C,e[2]=(a*d*s-x*l*s+x*r*c-n*d*c-a*r*m+n*l*m)*C,e[3]=(h*l*s-a*f*s-h*r*c+n*f*c+a*r*p-n*l*p)*C,e[4]=A*C,e[5]=(u*d*s-g*f*s+g*r*p-t*d*p-u*r*m+t*f*m)*C,e[6]=(g*l*s-o*d*s-g*r*c+t*d*c+o*r*m-t*l*m)*C,e[7]=(o*f*s-u*l*s+u*r*c-t*f*c-o*r*p+t*l*p)*C,e[8]=v*C,e[9]=(g*h*s-u*x*s-g*n*p+t*x*p+u*n*m-t*h*m)*C,e[10]=(o*x*s-g*a*s+g*n*c-t*x*c-o*n*m+t*a*m)*C,e[11]=(u*a*s-o*h*s-u*n*c+t*h*c+o*n*p-t*a*p)*C,e[12]=M*C,e[13]=(u*x*r-g*h*r+g*n*f-t*x*f-u*n*d+t*h*d)*C,e[14]=(g*a*r-o*x*r-g*n*l+t*x*l+o*n*d-t*a*d)*C,e[15]=(o*h*r-u*a*r+u*n*l-t*h*l-o*n*f+t*a*f)*C,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,f=s*c,p=s*u,g=s*h,x=o*u,d=o*h,m=a*h,T=l*c,A=l*u,v=l*h,M=n.x,E=n.y,C=n.z;return r[0]=(1-(x+m))*M,r[1]=(p+v)*M,r[2]=(g-A)*M,r[3]=0,r[4]=(p-v)*E,r[5]=(1-(f+m))*E,r[6]=(d+T)*E,r[7]=0,r[8]=(g+A)*C,r[9]=(d-T)*C,r[10]=(1-(f+x))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Ir.set(r[0],r[1],r[2]).length(),o=Ir.set(r[4],r[5],r[6]).length(),a=Ir.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Bn.copy(this);let c=1/s,u=1/o,h=1/a;return Bn.elements[0]*=c,Bn.elements[1]*=c,Bn.elements[2]*=c,Bn.elements[4]*=u,Bn.elements[5]*=u,Bn.elements[6]*=u,Bn.elements[8]*=h,Bn.elements[9]*=h,Bn.elements[10]*=h,t.setFromRotationMatrix(Bn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=Gn){let l=this.elements,c=2*s/(t-e),u=2*s/(n-r),h=(t+e)/(t-e),f=(n+r)/(n-r),p,g;if(a===Gn)p=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===gs)p=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Gn){let l=this.elements,c=1/(t-e),u=1/(n-r),h=1/(o-s),f=(t+e)*c,p=(n+r)*u,g,x;if(a===Gn)g=(o+s)*h,x=-2*h;else if(a===gs)g=s*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ir=new B,Bn=new _t,vd=new B(0,0,0),Md=new B(1,1,1),Ci=new B,_o=new B,mn=new B,zh=new _t,kh=new ui,Wn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return zh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return kh.setFromEuler(this),this.setFromQuaternion(kh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wn.DEFAULT_ORDER="XYZ";var ys=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},bd=0,Vh=new B,Pr=new ui,si=new _t,yo=new B,us=new B,Sd=new B,wd=new ui,Hh=new B(1,0,0),Gh=new B(0,1,0),Wh=new B(0,0,1),Xh={type:"added"},Td={type:"removed"},Lr={type:"childadded",child:null},zl={type:"childremoved",child:null},cn=class i extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=Hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new B,t=new Wn,n=new ui,r=new B(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new _t},normalMatrix:{value:new ke}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ys,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Pr.setFromAxisAngle(e,t),this.quaternion.multiply(Pr),this}rotateOnWorldAxis(e,t){return Pr.setFromAxisAngle(e,t),this.quaternion.premultiply(Pr),this}rotateX(e){return this.rotateOnAxis(Hh,e)}rotateY(e){return this.rotateOnAxis(Gh,e)}rotateZ(e){return this.rotateOnAxis(Wh,e)}translateOnAxis(e,t){return Vh.copy(e).applyQuaternion(this.quaternion),this.position.add(Vh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hh,e)}translateY(e){return this.translateOnAxis(Gh,e)}translateZ(e){return this.translateOnAxis(Wh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?yo.copy(e):yo.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(us,yo,this.up):si.lookAt(yo,us,this.up),this.quaternion.setFromRotationMatrix(si),r&&(si.extractRotation(r.matrixWorld),Pr.setFromRotationMatrix(si),this.quaternion.premultiply(Pr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xh),Lr.child=e,this.dispatchEvent(Lr),Lr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Td),zl.child=e,this.dispatchEvent(zl),zl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),si.multiply(e.parent.matrixWorld)),e.applyMatrix4(si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xh),Lr.child=e,this.dispatchEvent(Lr),Lr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,e,Sd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,wd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};cn.DEFAULT_UP=new B(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zn=new B,oi=new B,kl=new B,ai=new B,Dr=new B,Ur=new B,qh=new B,Vl=new B,Hl=new B,Gl=new B,Wl=new Tt,Xl=new Tt,ql=new Tt,Pi=class i{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),zn.subVectors(e,t),r.cross(zn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){zn.subVectors(r,t),oi.subVectors(n,t),kl.subVectors(e,t);let o=zn.dot(zn),a=zn.dot(oi),l=zn.dot(kl),c=oi.dot(oi),u=oi.dot(kl),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;let f=1/h,p=(c*l-a*u)*f,g=(o*u-a*l)*f;return s.set(1-p-g,g,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ai.x),l.addScaledVector(o,ai.y),l.addScaledVector(a,ai.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return Wl.setScalar(0),Xl.setScalar(0),ql.setScalar(0),Wl.fromBufferAttribute(e,t),Xl.fromBufferAttribute(e,n),ql.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Wl,s.x),o.addScaledVector(Xl,s.y),o.addScaledVector(ql,s.z),o}static isFrontFacing(e,t,n,r){return zn.subVectors(n,t),oi.subVectors(e,t),zn.cross(oi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zn.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),zn.cross(oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;Dr.subVectors(r,n),Ur.subVectors(s,n),Vl.subVectors(e,n);let l=Dr.dot(Vl),c=Ur.dot(Vl);if(l<=0&&c<=0)return t.copy(n);Hl.subVectors(e,r);let u=Dr.dot(Hl),h=Ur.dot(Hl);if(u>=0&&h<=u)return t.copy(r);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Dr,o);Gl.subVectors(e,s);let p=Dr.dot(Gl),g=Ur.dot(Gl);if(g>=0&&p<=g)return t.copy(s);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Ur,a);let d=u*g-p*h;if(d<=0&&h-u>=0&&p-g>=0)return qh.subVectors(s,r),a=(h-u)/(h-u+(p-g)),t.copy(r).addScaledVector(qh,a);let m=1/(d+x+f);return o=x*m,a=f*m,t.copy(n).addScaledVector(Dr,o).addScaledVector(Ur,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},$u={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},vo={h:0,s:0,l:0};function Yl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=lt.workingColorSpace){if(e=md(e,1),t=Ke(t,0,1),n=Ke(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Yl(o,s,e+1/3),this.g=Yl(o,s,e),this.b=Yl(o,s,e-1/3)}return lt.toWorkingColorSpace(this,r),this}setStyle(e,t=xn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xn){let n=$u[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=li(e.r),this.g=li(e.g),this.b=li(e.b),this}copyLinearToSRGB(e){return this.r=Br(e.r),this.g=Br(e.g),this.b=Br(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xn){return lt.fromWorkingColorSpace(jt.copy(this),e),Math.round(Ke(jt.r*255,0,255))*65536+Math.round(Ke(jt.g*255,0,255))*256+Math.round(Ke(jt.b*255,0,255))}getHexString(e=xn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.fromWorkingColorSpace(jt.copy(this),t);let n=jt.r,r=jt.g,s=jt.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-n)/h+2;break;case s:l=(n-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=lt.workingColorSpace){return lt.fromWorkingColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=xn){lt.fromWorkingColorSpace(jt.copy(this),e);let t=jt.r,n=jt.g,r=jt.b;return e!==xn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Ri),this.setHSL(Ri.h+e,Ri.s+t,Ri.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ri),e.getHSL(vo);let n=Il(Ri.h,vo.h,t),r=Il(Ri.s,vo.s,t),s=Il(Ri.l,vo.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jt=new Je;Je.NAMES=$u;var Ad=0,fi=class extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=Hs(),this.name="",this.type="Material",this.blending=nr,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fo,this.blendDst=Oo,this.blendEquation=Di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=er,this.stencilZFail=er,this.stencilZPass=er,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==nr&&(n.blending=this.blending),this.side!==ci&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Fo&&(n.blendSrc=this.blendSrc),this.blendDst!==Oo&&(n.blendDst=this.blendDst),this.blendEquation!==Di&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ir&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==er&&(n.stencilFail=this.stencilFail),this.stencilZFail!==er&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==er&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},vs=class extends fi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=uc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ft=new B,Mo=new dt,Ot=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=nc,this.updateRanges=[],this.gpuType=Zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Mo.fromBufferAttribute(this,t),Mo.applyMatrix3(e),this.setXY(t,Mo.x,Mo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ls(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=on(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ls(t,this.array)),t}setX(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ls(t,this.array)),t}setY(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ls(t,this.array)),t}setZ(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ls(t,this.array)),t}setW(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=on(t,this.array),n=on(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=on(t,this.array),n=on(n,this.array),r=on(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=on(t,this.array),n=on(n,this.array),r=on(r,this.array),s=on(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==nc&&(e.usage=this.usage),e}};var Ms=class extends Ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var bs=class extends Ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var pt=class extends Ot{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ed=0,wn=new _t,Zl=new cn,Nr=new B,gn=new Ui,fs=new Ui,Vt=new B,Lt=class i extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=Hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Tc(e)?bs:Ms)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ke().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,n){return wn.makeTranslation(e,t,n),this.applyMatrix4(wn),this}scale(e,t,n){return wn.makeScale(e,t,n),this.applyMatrix4(wn),this}lookAt(e){return Zl.lookAt(e),Zl.updateMatrix(),this.applyMatrix4(Zl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Nr).negate(),this.translate(Nr.x,Nr.y,Nr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new pt(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];gn.setFromBufferAttribute(s),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(gn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];fs.setFromBufferAttribute(a),this.morphTargetsRelative?(Vt.addVectors(gn.min,fs.min),gn.expandByPoint(Vt),Vt.addVectors(gn.max,fs.max),gn.expandByPoint(Vt)):(gn.expandByPoint(fs.min),gn.expandByPoint(fs.max))}gn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Vt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Vt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Vt.fromBufferAttribute(a,c),l&&(Nr.fromBufferAttribute(e,c),Vt.add(Nr)),r=Math.max(r,n.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ot(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new B,l[R]=new B;let c=new B,u=new B,h=new B,f=new dt,p=new dt,g=new dt,x=new B,d=new B;function m(R,y,_){c.fromBufferAttribute(n,R),u.fromBufferAttribute(n,y),h.fromBufferAttribute(n,_),f.fromBufferAttribute(s,R),p.fromBufferAttribute(s,y),g.fromBufferAttribute(s,_),u.sub(c),h.sub(c),p.sub(f),g.sub(f);let w=1/(p.x*g.y-g.x*p.y);isFinite(w)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(w),d.copy(h).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(w),a[R].add(x),a[y].add(x),a[_].add(x),l[R].add(d),l[y].add(d),l[_].add(d))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let R=0,y=T.length;R<y;++R){let _=T[R],w=_.start,P=_.count;for(let U=w,z=w+P;U<z;U+=3)m(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let A=new B,v=new B,M=new B,E=new B;function C(R){M.fromBufferAttribute(r,R),E.copy(M);let y=a[R];A.copy(y),A.sub(M.multiplyScalar(M.dot(y))).normalize(),v.crossVectors(E,y);let w=v.dot(l[R])<0?-1:1;o.setXYZW(R,A.x,A.y,A.z,w)}for(let R=0,y=T.length;R<y;++R){let _=T[R],w=_.start,P=_.count;for(let U=w,z=w+P;U<z;U+=3)C(e.getX(U+0)),C(e.getX(U+1)),C(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ot(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let r=new B,s=new B,o=new B,a=new B,l=new B,c=new B,u=new B,h=new B;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),x=e.getX(f+1),d=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,d),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,d),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Vt.fromBufferAttribute(e,t),Vt.normalize(),e.setXYZ(t,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),p=0,g=0;for(let x=0,d=l.length;x<d;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*u;for(let m=0;m<u;m++)f[g++]=c[p++]}return new Ot(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],p=e(f,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],h=s[c];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yh=new _t,ji=new kr,bo=new Ni,Zh=new B,So=new B,wo=new B,To=new B,Jl=new B,Ao=new B,Jh=new B,Eo=new B,Ht=class extends cn{constructor(e=new Lt,t=new vs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Ao.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],h=s[l];u!==0&&(Jl.fromBufferAttribute(h,e),o?Ao.addScaledVector(Jl,u):Ao.addScaledVector(Jl.sub(t),u))}t.add(Ao)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),bo.copy(n.boundingSphere),bo.applyMatrix4(s),ji.copy(e.ray).recast(e.near),!(bo.containsPoint(ji.origin)===!1&&(ji.intersectSphere(bo,Zh)===null||ji.origin.distanceToSquared(Zh)>(e.far-e.near)**2))&&(Yh.copy(s).invert(),ji.copy(e.ray).applyMatrix4(Yh),!(n.boundingBox!==null&&ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ji)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let d=f[g],m=o[d.materialIndex],T=Math.max(d.start,p.start),A=Math.min(a.count,Math.min(d.start+d.count,p.start+p.count));for(let v=T,M=A;v<M;v+=3){let E=a.getX(v),C=a.getX(v+1),R=a.getX(v+2);r=Co(this,m,e,n,c,u,h,E,C,R),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=d.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let d=g,m=x;d<m;d+=3){let T=a.getX(d),A=a.getX(d+1),v=a.getX(d+2);r=Co(this,o,e,n,c,u,h,T,A,v),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let d=f[g],m=o[d.materialIndex],T=Math.max(d.start,p.start),A=Math.min(l.count,Math.min(d.start+d.count,p.start+p.count));for(let v=T,M=A;v<M;v+=3){let E=v,C=v+1,R=v+2;r=Co(this,m,e,n,c,u,h,E,C,R),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=d.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let d=g,m=x;d<m;d+=3){let T=d,A=d+1,v=d+2;r=Co(this,o,e,n,c,u,h,T,A,v),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}};function Cd(i,e,t,n,r,s,o,a){let l;if(e.side===Zt?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===ci,a),l===null)return null;Eo.copy(a),Eo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Eo);return c<t.near||c>t.far?null:{distance:c,point:Eo.clone(),object:i}}function Co(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,So),i.getVertexPosition(l,wo),i.getVertexPosition(c,To);let u=Cd(i,e,t,n,So,wo,To,Jh);if(u){let h=new B;Pi.getBarycoord(Jh,So,wo,To,h),r&&(u.uv=Pi.getInterpolatedAttribute(r,a,l,c,h,new dt)),s&&(u.uv1=Pi.getInterpolatedAttribute(s,a,l,c,h,new dt)),o&&(u.normal=Pi.getInterpolatedAttribute(o,a,l,c,h,new B),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new B,materialIndex:0};Pi.getNormal(So,wo,To,f.normal),u.face=f,u.barycoord=h}return u}var Xn=class i extends Lt{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,p=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(u,3)),this.setAttribute("uv",new pt(h,2));function g(x,d,m,T,A,v,M,E,C,R,y){let _=v/C,w=M/R,P=v/2,U=M/2,z=E/2,Y=C+1,W=R+1,Z=0,G=0,se=new B;for(let re=0;re<W;re++){let xe=re*w-U;for(let le=0;le<Y;le++){let Be=le*_-P;se[x]=Be*T,se[d]=xe*A,se[m]=z,c.push(se.x,se.y,se.z),se[x]=0,se[d]=0,se[m]=E>0?1:-1,u.push(se.x,se.y,se.z),h.push(le/C),h.push(1-re/R),Z+=1}}for(let re=0;re<R;re++)for(let xe=0;xe<C;xe++){let le=f+xe+Y*re,Be=f+xe+Y*(re+1),X=f+(xe+1)+Y*(re+1),te=f+(xe+1)+Y*re;l.push(le,Be,te),l.push(Be,X,te),G+=6}a.addGroup(p,G,y),p+=G,f+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function dr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Qt(i){let e={};for(let t=0;t<i.length;t++){let n=dr(i[t]);for(let r in n)e[r]=n[r]}return e}function Rd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ac(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var $a={clone:dr,merge:Qt},Id=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yt=class extends fi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Id,this.fragmentShader=Pd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=dr(e.uniforms),this.uniformsGroups=Rd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ss=class extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=Gn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ii=new B,$h=new dt,Kh=new dt,Bt=class extends Ss{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Vo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Rl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vo*2*Math.atan(Math.tan(Rl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z),Ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z)}getViewSize(e,t){return this.getViewBounds(e,$h,Kh),t.subVectors(Kh,$h)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Rl*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Fr=-90,Or=1,Xo=class extends cn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Bt(Fr,Or,e,t);r.layers=this.layers,this.add(r);let s=new Bt(Fr,Or,e,t);s.layers=this.layers,this.add(s);let o=new Bt(Fr,Or,e,t);o.layers=this.layers,this.add(o);let a=new Bt(Fr,Or,e,t);a.layers=this.layers,this.add(a);let l=new Bt(Fr,Or,e,t);l.layers=this.layers,this.add(l);let c=new Bt(Fr,Or,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===gs)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(h,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ws=class extends an{constructor(e,t,n,r,s,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:cr,super(e,t,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},qo=class extends ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ws(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:kn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Xn(5,5,5),s=new Yt({name:"CubemapFromEquirect",uniforms:dr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Zt,blending:pi});s.uniforms.tEquirect.value=t;let o=new Ht(r,s),a=t.minFilter;return t.minFilter===Bi&&(t.minFilter=kn),new Xo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}};var Ts=class extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var $l=new B,Ld=new B,Dd=new ke,Tn=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=$l.subVectors(n,t).cross(Ld.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta($l),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Dd.getNormalMatrix(e),r=this.coplanarPoint($l).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Qi=new Ni,Ro=new B,As=class{constructor(e=new Tn,t=new Tn,n=new Tn,r=new Tn,s=new Tn,o=new Tn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Gn){let n=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],u=r[5],h=r[6],f=r[7],p=r[8],g=r[9],x=r[10],d=r[11],m=r[12],T=r[13],A=r[14],v=r[15];if(n[0].setComponents(l-s,f-c,d-p,v-m).normalize(),n[1].setComponents(l+s,f+c,d+p,v+m).normalize(),n[2].setComponents(l+o,f+u,d+g,v+T).normalize(),n[3].setComponents(l-o,f-u,d-g,v-T).normalize(),n[4].setComponents(l-a,f-h,d-x,v-A).normalize(),t===Gn)n[5].setComponents(l+a,f+h,d+x,v+A).normalize();else if(t===gs)n[5].setComponents(a,h,x,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(e){return Qi.center.set(0,0,0),Qi.radius=.7071067811865476,Qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ro.x=r.normal.x>0?e.max.x:e.min.x,Ro.y=r.normal.y>0?e.max.y:e.min.y,Ro.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ro)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Vr=class extends fi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Yo=new B,Zo=new B,jh=new _t,ds=new kr,Io=new Ni,Kl=new B,Qh=new B,Jo=class extends cn{constructor(e=new Lt,t=new Vr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Yo.fromBufferAttribute(t,r-1),Zo.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Yo.distanceTo(Zo);e.setAttribute("lineDistance",new pt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Io.copy(n.boundingSphere),Io.applyMatrix4(r),Io.radius+=s,e.ray.intersectsSphere(Io)===!1)return;jh.copy(r).invert(),ds.copy(e.ray).applyMatrix4(jh);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=p,d=g-1;x<d;x+=c){let m=u.getX(x),T=u.getX(x+1),A=Po(this,e,ds,l,m,T);A&&t.push(A)}if(this.isLineLoop){let x=u.getX(g-1),d=u.getX(p),m=Po(this,e,ds,l,x,d);m&&t.push(m)}}else{let p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=p,d=g-1;x<d;x+=c){let m=Po(this,e,ds,l,x,x+1);m&&t.push(m)}if(this.isLineLoop){let x=Po(this,e,ds,l,g-1,p);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Po(i,e,t,n,r,s){let o=i.geometry.attributes.position;if(Yo.fromBufferAttribute(o,r),Zo.fromBufferAttribute(o,s),t.distanceSqToSegment(Yo,Zo,Kl,Qh)>n)return;Kl.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Kl);if(!(l<e.near||l>e.far))return{distance:l,point:Qh.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}var eu=new B,tu=new B,Es=class extends Jo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)eu.fromBufferAttribute(t,r),tu.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+eu.distanceTo(tu);e.setAttribute("lineDistance",new pt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Hr=class extends fi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},nu=new _t,ic=new kr,Lo=new Ni,Do=new B,Cs=class extends cn{constructor(e=new Lt,t=new Hr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Lo.copy(n.boundingSphere),Lo.applyMatrix4(r),Lo.radius+=s,e.ray.intersectsSphere(Lo)===!1)return;nu.copy(r).invert(),ic.copy(e.ray).applyMatrix4(nu);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=f,x=p;g<x;g++){let d=c.getX(g);Do.fromBufferAttribute(h,d),iu(Do,d,l,r,e,t,this)}}else{let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=f,x=p;g<x;g++)Do.fromBufferAttribute(h,g),iu(Do,g,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function iu(i,e,t,n,r,s,o){let a=ic.distanceSqToPoint(i);if(a<t){let l=new B;ic.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var di=class extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}};var or=class extends an{constructor(e,t,n,r,s,o,a,l,c,u=tr){if(u!==tr&&u!==rr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===tr&&(n=ki),n===void 0&&u===rr&&(n=ur),super(null,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:An,this.minFilter=l!==void 0?l:An,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var Rs=class i extends Lt{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new B,u=new dt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let p=n+h/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new pt(o,3)),this.setAttribute("normal",new pt(a,3)),this.setAttribute("uv",new pt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Is=class i extends Lt{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],f=[],p=[],g=0,x=[],d=n/2,m=0;T(),o===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(u),this.setAttribute("position",new pt(h,3)),this.setAttribute("normal",new pt(f,3)),this.setAttribute("uv",new pt(p,2));function T(){let v=new B,M=new B,E=0,C=(t-e)/n;for(let R=0;R<=s;R++){let y=[],_=R/s,w=_*(t-e)+e;for(let P=0;P<=r;P++){let U=P/r,z=U*l+a,Y=Math.sin(z),W=Math.cos(z);M.x=w*Y,M.y=-_*n+d,M.z=w*W,h.push(M.x,M.y,M.z),v.set(Y,C,W).normalize(),f.push(v.x,v.y,v.z),p.push(U,1-_),y.push(g++)}x.push(y)}for(let R=0;R<r;R++)for(let y=0;y<s;y++){let _=x[y][R],w=x[y+1][R],P=x[y+1][R+1],U=x[y][R+1];(e>0||y!==0)&&(u.push(_,w,U),E+=3),(t>0||y!==s-1)&&(u.push(w,P,U),E+=3)}c.addGroup(m,E,0),m+=E}function A(v){let M=g,E=new dt,C=new B,R=0,y=v===!0?e:t,_=v===!0?1:-1;for(let P=1;P<=r;P++)h.push(0,d*_,0),f.push(0,_,0),p.push(.5,.5),g++;let w=g;for(let P=0;P<=r;P++){let z=P/r*l+a,Y=Math.cos(z),W=Math.sin(z);C.x=y*W,C.y=d*_,C.z=y*Y,h.push(C.x,C.y,C.z),f.push(0,_,0),E.x=Y*.5+.5,E.y=W*.5*_+.5,p.push(E.x,E.y),g++}for(let P=0;P<r;P++){let U=M+P,z=w+P;v===!0?u.push(z,z+1,U):u.push(z+1,z,U),R+=3}c.addGroup(m,R,v===!0?1:2),m+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ps=class i extends Lt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,h=e/a,f=t/l,p=[],g=[],x=[],d=[];for(let m=0;m<u;m++){let T=m*f-o;for(let A=0;A<c;A++){let v=A*h-s;g.push(v,-T,0),x.push(0,0,1),d.push(A/a),d.push(1-m/l)}}for(let m=0;m<l;m++)for(let T=0;T<a;T++){let A=T+c*m,v=T+c*(m+1),M=T+1+c*(m+1),E=T+1+c*m;p.push(A,v,E),p.push(v,M,E)}this.setIndex(p),this.setAttribute("position",new pt(g,3)),this.setAttribute("normal",new pt(x,3)),this.setAttribute("uv",new pt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ar=class i extends Lt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new B,f=new B,p=[],g=[],x=[],d=[];for(let m=0;m<=n;m++){let T=[],A=m/n,v=0;m===0&&o===0?v=.5/t:m===n&&l===Math.PI&&(v=-.5/t);for(let M=0;M<=t;M++){let E=M/t;h.x=-e*Math.cos(r+E*s)*Math.sin(o+A*a),h.y=e*Math.cos(o+A*a),h.z=e*Math.sin(r+E*s)*Math.sin(o+A*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),d.push(E+v,1-A),T.push(c++)}u.push(T)}for(let m=0;m<n;m++)for(let T=0;T<t;T++){let A=u[m][T+1],v=u[m][T],M=u[m+1][T],E=u[m+1][T+1];(m!==0||o>0)&&p.push(A,v,E),(m!==n-1||l<Math.PI)&&p.push(v,M,E)}this.setIndex(p),this.setAttribute("position",new pt(g,3)),this.setAttribute("normal",new pt(x,3)),this.setAttribute("uv",new pt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ls=class i extends Lt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],l=[],c=[],u=new B,h=new B,f=new B;for(let p=0;p<=n;p++)for(let g=0;g<=r;g++){let x=g/r*s,d=p/n*Math.PI*2;h.x=(e+t*Math.cos(d))*Math.cos(x),h.y=(e+t*Math.cos(d))*Math.sin(x),h.z=t*Math.sin(d),a.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(g/r),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=r;g++){let x=(r+1)*p+g-1,d=(r+1)*(p-1)+g-1,m=(r+1)*(p-1)+g,T=(r+1)*p+g;o.push(x,d,T),o.push(d,m,T)}this.setIndex(o),this.setAttribute("position",new pt(a,3)),this.setAttribute("normal",new pt(l,3)),this.setAttribute("uv",new pt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Gr=class extends fi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},$o=class extends fi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Uo(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ud(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var lr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];e:{t:{let o;n:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break t}o=t.length;break n}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ko=class extends lr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jl,endingEnd:jl}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ql:s=e,a=2*t-n;break;case ec:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ql:o=e,l=2*n-t;break;case ec:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(r-t),x=g*g,d=x*g,m=-f*d+2*f*x-f*g,T=(1+f)*d+(-1.5-2*f)*x+(-.5+f)*g+1,A=(-1-p)*d+(1.5+p)*x+.5*g,v=p*d-p*x;for(let M=0;M!==a;++M)s[M]=m*o[u+M]+T*o[c+M]+A*o[l+M]+v*o[h+M];return s}},jo=class extends lr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(r-t),h=1-u;for(let f=0;f!==a;++f)s[f]=o[c+f]*h+o[l+f]*u;return s}},Qo=class extends lr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},En=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Uo(t,this.TimeBufferType),this.values=Uo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Uo(e.times,Array),values:Uo(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ko(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ps:t=this.InterpolantFactoryMethodDiscrete;break;case ko:t=this.InterpolantFactoryMethodLinear;break;case No:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ps;case this.InterpolantFactoryMethodLinear:return ko;case this.InterpolantFactoryMethodSmooth:return No}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&Ud(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===No,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let h=a*n,f=h-n,p=h+n;for(let g=0;g!==n;++g){let x=t[h+g];if(x!==t[f+g]||x!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let p=0;p!==n;++p)t[f+p]=t[h+p]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=ko;var Fi=class extends En{constructor(e,t,n){super(e,t,n)}};Fi.prototype.ValueTypeName="bool";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=ps;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var ea=class extends En{};ea.prototype.ValueTypeName="color";var ta=class extends En{};ta.prototype.ValueTypeName="number";var na=class extends lr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)ui.slerpFlat(s,0,o,c-a,o,c,l);return s}},Ds=class extends En{InterpolantFactoryMethodLinear(e){return new na(this.times,this.values,this.getValueSize(),e)}};Ds.prototype.ValueTypeName="quaternion";Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Oi=class extends En{constructor(e,t,n){super(e,t,n)}};Oi.prototype.ValueTypeName="string";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=ps;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var ia=class extends En{};ia.prototype.ValueTypeName="vector";var rc={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},ra=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let p=c[h],g=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null}}},Ku=new ra,Wr=class{constructor(e){this.manager=e!==void 0?e:Ku,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Wr.DEFAULT_MATERIAL_NAME="__DEFAULT";var sa=class extends Wr{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=rc.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;let a=zr("img");function l(){u(),rc.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(h){u(),r&&r(h),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}};var Us=class extends Wr{constructor(e){super(e)}load(e,t,n,r){let s=new an,o=new sa(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}};var oa=class extends Ss{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var aa=class extends Bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var Ec="\\[\\]\\.:\\/",Nd=new RegExp("["+Ec+"]","g"),Cc="[^"+Ec+"]",Fd="[^"+Ec.replace("\\.","")+"]",Od=/((?:WC+[\/:])*)/.source.replace("WC",Cc),Bd=/(WCOD+)?/.source.replace("WCOD",Fd),zd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cc),kd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cc),Vd=new RegExp("^"+Od+Bd+zd+kd+"$"),Hd=["material","materials","bones","map"],sc=class{constructor(e,t,n){let r=n||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Nd,"")}static parseTrackName(e){let t=Vd.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Hd.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=sc;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yx=new Float32Array(1);function Rc(i,e,t,n){let r=Gd(n);switch(t){case gc:return i*e;case _c:return i*e;case yc:return i*e*2;case vc:return i*e/r.components*r.byteLength;case Ma:return i*e/r.components*r.byteLength;case Mc:return i*e*2/r.components*r.byteLength;case ba:return i*e*2/r.components*r.byteLength;case xc:return i*e*3/r.components*r.byteLength;case Cn:return i*e*4/r.components*r.byteLength;case Sa:return i*e*4/r.components*r.byteLength;case Os:case Bs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case zs:case ks:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ta:case Ea:return Math.max(i,16)*Math.max(e,8)/4;case wa:case Aa:return Math.max(i,8)*Math.max(e,8)/2;case Ca:case Ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case La:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Da:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ua:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Na:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Fa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Oa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ba:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case za:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ka:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Va:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ha:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ga:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Wa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Vs:case Xa:case qa:return Math.ceil(i/4)*Math.ceil(e/4)*16;case bc:case Ya:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Za:case Ja:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Gd(i){switch(i){case Yn:case dc:return{byteLength:1,components:1};case zi:case pc:case Vi:return{byteLength:2,components:1};case ya:case va:return{byteLength:2,components:4};case ki:case _a:case Zn:return{byteLength:4,components:1};case mc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="172");/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function bf(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Kd(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<h.length;p++){let g=h[f],x=h[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,h[f]=x)}h.length=f+1;for(let p=0,g=h.length;p<g;p++){let x=h[p];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var jd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qd=`#ifdef USE_ALPHAHASH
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
#endif`,ep=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,np=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ip=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rp=`#ifdef USE_AOMAP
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
#endif`,sp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,op=`#ifdef USE_BATCHING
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
#endif`,ap=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,up=`#ifdef USE_IRIDESCENCE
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
#endif`,fp=`#ifdef USE_BUMPMAP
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
#endif`,dp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_p=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,yp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,vp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Mp=`#define PI 3.141592653589793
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
} // validated`,bp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Sp=`vec3 transformedNormal = objectNormal;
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
#endif`,wp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ap=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ep=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ip=`#ifdef USE_ENVMAP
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
#endif`,Pp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Lp=`#ifdef USE_ENVMAP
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
#endif`,Dp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Up=`#ifdef USE_ENVMAP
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
#endif`,Np=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Op=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zp=`#ifdef USE_GRADIENTMAP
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
}`,kp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gp=`uniform bool receiveShadow;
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
#endif`,Wp=`#ifdef USE_ENVMAP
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
#endif`,Xp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jp=`PhysicalMaterial material;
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
#endif`,$p=`struct PhysicalMaterial {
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
}`,Kp=`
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
#endif`,jp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,em=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,im=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,om=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,am=`#if defined( USE_POINTS_UV )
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
#endif`,lm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,um=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,fm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dm=`#ifdef USE_MORPHTARGETS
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
#endif`,pm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_m=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ym=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vm=`#ifdef USE_NORMALMAP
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
#endif`,Mm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Am=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Em=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Im=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Um=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fm=`float getShadowMask() {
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
}`,Om=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bm=`#ifdef USE_SKINNING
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
#endif`,zm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,km=`#ifdef USE_SKINNING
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
#endif`,Vm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xm=`#ifdef USE_TRANSMISSION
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
#endif`,qm=`#ifdef USE_TRANSMISSION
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
#endif`,Ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$m=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Km=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jm=`uniform sampler2D t2D;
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
}`,Qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,t0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i0=`#include <common>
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
}`,r0=`#if DEPTH_PACKING == 3200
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
}`,s0=`#define DISTANCE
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
}`,o0=`#define DISTANCE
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
}`,a0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,l0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c0=`uniform float scale;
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
}`,h0=`uniform vec3 diffuse;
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
}`,u0=`#include <common>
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
}`,f0=`uniform vec3 diffuse;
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
}`,d0=`#define LAMBERT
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
}`,p0=`#define LAMBERT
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
}`,m0=`#define MATCAP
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
}`,g0=`#define MATCAP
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
}`,x0=`#define NORMAL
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
}`,_0=`#define NORMAL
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
}`,y0=`#define PHONG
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
}`,v0=`#define PHONG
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
}`,M0=`#define STANDARD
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
}`,b0=`#define STANDARD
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
}`,S0=`#define TOON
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
}`,w0=`#define TOON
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
}`,T0=`uniform float size;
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
}`,A0=`uniform vec3 diffuse;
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
}`,E0=`#include <common>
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
}`,C0=`uniform vec3 color;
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
}`,R0=`uniform float rotation;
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
}`,I0=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:jd,alphahash_pars_fragment:Qd,alphamap_fragment:ep,alphamap_pars_fragment:tp,alphatest_fragment:np,alphatest_pars_fragment:ip,aomap_fragment:rp,aomap_pars_fragment:sp,batching_pars_vertex:op,batching_vertex:ap,begin_vertex:lp,beginnormal_vertex:cp,bsdfs:hp,iridescence_fragment:up,bumpmap_pars_fragment:fp,clipping_planes_fragment:dp,clipping_planes_pars_fragment:pp,clipping_planes_pars_vertex:mp,clipping_planes_vertex:gp,color_fragment:xp,color_pars_fragment:_p,color_pars_vertex:yp,color_vertex:vp,common:Mp,cube_uv_reflection_fragment:bp,defaultnormal_vertex:Sp,displacementmap_pars_vertex:wp,displacementmap_vertex:Tp,emissivemap_fragment:Ap,emissivemap_pars_fragment:Ep,colorspace_fragment:Cp,colorspace_pars_fragment:Rp,envmap_fragment:Ip,envmap_common_pars_fragment:Pp,envmap_pars_fragment:Lp,envmap_pars_vertex:Dp,envmap_physical_pars_fragment:Wp,envmap_vertex:Up,fog_vertex:Np,fog_pars_vertex:Fp,fog_fragment:Op,fog_pars_fragment:Bp,gradientmap_pars_fragment:zp,lightmap_pars_fragment:kp,lights_lambert_fragment:Vp,lights_lambert_pars_fragment:Hp,lights_pars_begin:Gp,lights_toon_fragment:Xp,lights_toon_pars_fragment:qp,lights_phong_fragment:Yp,lights_phong_pars_fragment:Zp,lights_physical_fragment:Jp,lights_physical_pars_fragment:$p,lights_fragment_begin:Kp,lights_fragment_maps:jp,lights_fragment_end:Qp,logdepthbuf_fragment:em,logdepthbuf_pars_fragment:tm,logdepthbuf_pars_vertex:nm,logdepthbuf_vertex:im,map_fragment:rm,map_pars_fragment:sm,map_particle_fragment:om,map_particle_pars_fragment:am,metalnessmap_fragment:lm,metalnessmap_pars_fragment:cm,morphinstance_vertex:hm,morphcolor_vertex:um,morphnormal_vertex:fm,morphtarget_pars_vertex:dm,morphtarget_vertex:pm,normal_fragment_begin:mm,normal_fragment_maps:gm,normal_pars_fragment:xm,normal_pars_vertex:_m,normal_vertex:ym,normalmap_pars_fragment:vm,clearcoat_normal_fragment_begin:Mm,clearcoat_normal_fragment_maps:bm,clearcoat_pars_fragment:Sm,iridescence_pars_fragment:wm,opaque_fragment:Tm,packing:Am,premultiplied_alpha_fragment:Em,project_vertex:Cm,dithering_fragment:Rm,dithering_pars_fragment:Im,roughnessmap_fragment:Pm,roughnessmap_pars_fragment:Lm,shadowmap_pars_fragment:Dm,shadowmap_pars_vertex:Um,shadowmap_vertex:Nm,shadowmask_pars_fragment:Fm,skinbase_vertex:Om,skinning_pars_vertex:Bm,skinning_vertex:zm,skinnormal_vertex:km,specularmap_fragment:Vm,specularmap_pars_fragment:Hm,tonemapping_fragment:Gm,tonemapping_pars_fragment:Wm,transmission_fragment:Xm,transmission_pars_fragment:qm,uv_pars_fragment:Ym,uv_pars_vertex:Zm,uv_vertex:Jm,worldpos_vertex:$m,background_vert:Km,background_frag:jm,backgroundCube_vert:Qm,backgroundCube_frag:e0,cube_vert:t0,cube_frag:n0,depth_vert:i0,depth_frag:r0,distanceRGBA_vert:s0,distanceRGBA_frag:o0,equirect_vert:a0,equirect_frag:l0,linedashed_vert:c0,linedashed_frag:h0,meshbasic_vert:u0,meshbasic_frag:f0,meshlambert_vert:d0,meshlambert_frag:p0,meshmatcap_vert:m0,meshmatcap_frag:g0,meshnormal_vert:x0,meshnormal_frag:_0,meshphong_vert:y0,meshphong_frag:v0,meshphysical_vert:M0,meshphysical_frag:b0,meshtoon_vert:S0,meshtoon_frag:w0,points_vert:T0,points_frag:A0,shadow_vert:E0,shadow_frag:C0,sprite_vert:R0,sprite_frag:I0},oe={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},Jn={basic:{uniforms:Qt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:Qt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Je(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:Qt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:Qt([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:Qt([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new Je(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:Qt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:Qt([oe.points,oe.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:Qt([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:Qt([oe.common,oe.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:Qt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:Qt([oe.sprite,oe.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:Qt([oe.common,oe.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:Qt([oe.lights,oe.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};Jn.physical={uniforms:Qt([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};var Ka={r:0,b:0,g:0},pr=new Wn,P0=new _t;function L0(i,e,t,n,r,s,o){let a=new Je(0),l=s===!0?0:1,c,u,h=null,f=0,p=null;function g(A){let v=A.isScene===!0?A.background:null;return v&&v.isTexture&&(v=(A.backgroundBlurriness>0?t:e).get(v)),v}function x(A){let v=!1,M=g(A);M===null?m(a,l):M&&M.isColor&&(m(M,1),v=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function d(A,v){let M=g(v);M&&(M.isCubeTexture||M.mapping===Ns)?(u===void 0&&(u=new Ht(new Xn(1,1,1),new Yt({name:"BackgroundCubeMaterial",uniforms:dr(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),pr.copy(v.backgroundRotation),pr.x*=-1,pr.y*=-1,pr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(pr.y*=-1,pr.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(P0.makeRotationFromEuler(pr)),u.material.toneMapped=lt.getTransfer(M.colorSpace)!==gt,(h!==M||f!==M.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,h=M,f=M.version,p=i.toneMapping),u.layers.enableAll(),A.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Ht(new Ps(2,2),new Yt({name:"BackgroundMaterial",uniforms:dr(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=lt.getTransfer(M.colorSpace)!==gt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,f=M.version,p=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function m(A,v){A.getRGB(Ka,Ac(i)),n.buffers.color.setClear(Ka.r,Ka.g,Ka.b,v,o)}function T(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(A,v=1){a.set(A),l=v,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,m(a,l)},render:x,addToRenderList:d,dispose:T}}function D0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,o=!1;function a(_,w,P,U,z){let Y=!1,W=h(U,P,w);s!==W&&(s=W,c(s.object)),Y=p(_,U,P,z),Y&&g(_,U,P,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,v(_,w,P,U),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function u(_){return i.deleteVertexArray(_)}function h(_,w,P){let U=P.wireframe===!0,z=n[_.id];z===void 0&&(z={},n[_.id]=z);let Y=z[w.id];Y===void 0&&(Y={},z[w.id]=Y);let W=Y[U];return W===void 0&&(W=f(l()),Y[U]=W),W}function f(_){let w=[],P=[],U=[];for(let z=0;z<t;z++)w[z]=0,P[z]=0,U[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:P,attributeDivisors:U,object:_,attributes:{},index:null}}function p(_,w,P,U){let z=s.attributes,Y=w.attributes,W=0,Z=P.getAttributes();for(let G in Z)if(Z[G].location>=0){let re=z[G],xe=Y[G];if(xe===void 0&&(G==="instanceMatrix"&&_.instanceMatrix&&(xe=_.instanceMatrix),G==="instanceColor"&&_.instanceColor&&(xe=_.instanceColor)),re===void 0||re.attribute!==xe||xe&&re.data!==xe.data)return!0;W++}return s.attributesNum!==W||s.index!==U}function g(_,w,P,U){let z={},Y=w.attributes,W=0,Z=P.getAttributes();for(let G in Z)if(Z[G].location>=0){let re=Y[G];re===void 0&&(G==="instanceMatrix"&&_.instanceMatrix&&(re=_.instanceMatrix),G==="instanceColor"&&_.instanceColor&&(re=_.instanceColor));let xe={};xe.attribute=re,re&&re.data&&(xe.data=re.data),z[G]=xe,W++}s.attributes=z,s.attributesNum=W,s.index=U}function x(){let _=s.newAttributes;for(let w=0,P=_.length;w<P;w++)_[w]=0}function d(_){m(_,0)}function m(_,w){let P=s.newAttributes,U=s.enabledAttributes,z=s.attributeDivisors;P[_]=1,U[_]===0&&(i.enableVertexAttribArray(_),U[_]=1),z[_]!==w&&(i.vertexAttribDivisor(_,w),z[_]=w)}function T(){let _=s.newAttributes,w=s.enabledAttributes;for(let P=0,U=w.length;P<U;P++)w[P]!==_[P]&&(i.disableVertexAttribArray(P),w[P]=0)}function A(_,w,P,U,z,Y,W){W===!0?i.vertexAttribIPointer(_,w,P,z,Y):i.vertexAttribPointer(_,w,P,U,z,Y)}function v(_,w,P,U){x();let z=U.attributes,Y=P.getAttributes(),W=w.defaultAttributeValues;for(let Z in Y){let G=Y[Z];if(G.location>=0){let se=z[Z];if(se===void 0&&(Z==="instanceMatrix"&&_.instanceMatrix&&(se=_.instanceMatrix),Z==="instanceColor"&&_.instanceColor&&(se=_.instanceColor)),se!==void 0){let re=se.normalized,xe=se.itemSize,le=e.get(se);if(le===void 0)continue;let Be=le.buffer,X=le.type,te=le.bytesPerElement,ve=X===i.INT||X===i.UNSIGNED_INT||se.gpuType===_a;if(se.isInterleavedBufferAttribute){let ce=se.data,Le=ce.stride,Ne=se.offset;if(ce.isInstancedInterleavedBuffer){for(let Ze=0;Ze<G.locationSize;Ze++)m(G.location+Ze,ce.meshPerAttribute);_.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Ze=0;Ze<G.locationSize;Ze++)d(G.location+Ze);i.bindBuffer(i.ARRAY_BUFFER,Be);for(let Ze=0;Ze<G.locationSize;Ze++)A(G.location+Ze,xe/G.locationSize,X,re,Le*te,(Ne+xe/G.locationSize*Ze)*te,ve)}else{if(se.isInstancedBufferAttribute){for(let ce=0;ce<G.locationSize;ce++)m(G.location+ce,se.meshPerAttribute);_.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let ce=0;ce<G.locationSize;ce++)d(G.location+ce);i.bindBuffer(i.ARRAY_BUFFER,Be);for(let ce=0;ce<G.locationSize;ce++)A(G.location+ce,xe/G.locationSize,X,re,xe*te,xe/G.locationSize*ce*te,ve)}}else if(W!==void 0){let re=W[Z];if(re!==void 0)switch(re.length){case 2:i.vertexAttrib2fv(G.location,re);break;case 3:i.vertexAttrib3fv(G.location,re);break;case 4:i.vertexAttrib4fv(G.location,re);break;default:i.vertexAttrib1fv(G.location,re)}}}}T()}function M(){R();for(let _ in n){let w=n[_];for(let P in w){let U=w[P];for(let z in U)u(U[z].object),delete U[z];delete w[P]}delete n[_]}}function E(_){if(n[_.id]===void 0)return;let w=n[_.id];for(let P in w){let U=w[P];for(let z in U)u(U[z].object),delete U[z];delete w[P]}delete n[_.id]}function C(_){for(let w in n){let P=n[w];if(P[_.id]===void 0)continue;let U=P[_.id];for(let z in U)u(U[z].object),delete U[z];delete P[_.id]}}function R(){y(),o=!0,s!==r&&(s=r,c(s.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:y,dispose:M,releaseStatesOfGeometry:E,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:d,disableUnusedAttributes:T}}function U0(i,e,t){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let p=0;for(let g=0;g<h;g++)p+=u[g];t.update(p,n,1)}function l(c,u,h,f){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],u[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*f[x];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function N0(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(C){return!(C!==Cn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let R=C===Vi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Yn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Zn&&!R)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:T,maxVaryings:A,maxFragmentUniforms:v,vertexTextures:M,maxSamples:E}}function F0(i){let e=this,t=null,n=0,r=!1,s=!1,o=new Tn,a=new ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||n!==0||r;return r=f,n=h.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,p){let g=h.clippingPlanes,x=h.clipIntersection,d=h.clipShadows,m=i.get(h);if(!r||g===null||g.length===0||s&&!d)s?u(null):c();else{let T=s?0:n,A=T*4,v=m.clippingState||null;l.value=v,v=u(g,f,A,p);for(let M=0;M!==A;++M)v[M]=t[M];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,p,g){let x=h!==null?h.length:0,d=null;if(x!==0){if(d=l.value,g!==!0||d===null){let m=p+x*4,T=f.matrixWorldInverse;a.getNormalMatrix(T),(d===null||d.length<m)&&(d=new Float32Array(m));for(let A=0,v=p;A!==x;++A,v+=4)o.copy(h[A]).applyMatrix4(T,a),o.normal.toArray(d,v),d[v+3]=o.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,d}}function O0(i){let e=new WeakMap;function t(o,a){return a===ma?o.mapping=cr:a===ga&&(o.mapping=hr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ma||a===ga)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new qo(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var qr=4,ju=[.125,.215,.35,.446,.526,.582],xr=20,Ic=new oa,Qu=new Je,Pc=null,Lc=0,Dc=0,Uc=!1,gr=(1+Math.sqrt(5))/2,Xr=1/gr,ef=[new B(-gr,Xr,0),new B(gr,Xr,0),new B(-Xr,0,gr),new B(Xr,0,gr),new B(0,gr,-Xr),new B(0,gr,Xr),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],el=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){Pc=this._renderer.getRenderTarget(),Lc=this._renderer.getActiveCubeFace(),Dc=this._renderer.getActiveMipmapLevel(),Uc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Pc,Lc,Dc),this._renderer.xr.enabled=Uc,e.scissorTest=!1,ja(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===cr||e.mapping===hr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Pc=this._renderer.getRenderTarget(),Lc=this._renderer.getActiveCubeFace(),Dc=this._renderer.getActiveMipmapLevel(),Uc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:kn,minFilter:kn,generateMipmaps:!1,type:Vi,format:Cn,colorSpace:sr,depthBuffer:!1},r=tf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tf(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=B0(s)),this._blurMaterial=z0(s,e,t)}return r}_compileMaterial(e){let t=new Ht(this._lodPlanes[0],e);this._renderer.compile(t,Ic)}_sceneToCubeUV(e,t,n,r){let a=new Bt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(Qu),u.toneMapping=mi,u.autoClear=!1;let p=new vs({name:"PMREM.Background",side:Zt,depthWrite:!1,depthTest:!1}),g=new Ht(new Xn,p),x=!1,d=e.background;d?d.isColor&&(p.color.copy(d),e.background=null,x=!0):(p.color.copy(Qu),x=!0);for(let m=0;m<6;m++){let T=m%3;T===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):T===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let A=this._cubeSize;ja(r,T*A,m>2?A:0,A,A),u.setRenderTarget(r),x&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=d}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===cr||e.mapping===hr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=rf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nf());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Ht(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;ja(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Ic)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=ef[(r-s-1)%ef.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Ht(this._lodPlanes[r],c),f=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*xr-1),x=s/g,d=isFinite(s)?1+Math.floor(u*x):xr;d>xr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${xr}`);let m=[],T=0;for(let C=0;C<xr;++C){let R=C/x,y=Math.exp(-R*R/2);m.push(y),C===0?T+=y:C<d&&(T+=2*y)}for(let C=0;C<m.length;C++)m[C]=m[C]/T;f.envMap.value=e.texture,f.samples.value=d,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:A}=this;f.dTheta.value=g,f.mipInt.value=A-n;let v=this._sizeLods[r],M=3*v*(r>A-qr?r-A+qr:0),E=4*(this._cubeSize-v);ja(t,M,E,3*v,2*v),l.setRenderTarget(t),l.render(h,Ic)}};function B0(i){let e=[],t=[],n=[],r=i,s=i-qr+1+ju.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>i-qr?l=ju[o-i+qr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,x=3,d=2,m=1,T=new Float32Array(x*g*p),A=new Float32Array(d*g*p),v=new Float32Array(m*g*p);for(let E=0;E<p;E++){let C=E%3*2/3-1,R=E>2?0:-1,y=[C,R,0,C+2/3,R,0,C+2/3,R+1,0,C,R,0,C+2/3,R+1,0,C,R+1,0];T.set(y,x*g*E),A.set(f,d*g*E);let _=[E,E,E,E,E,E];v.set(_,m*g*E)}let M=new Lt;M.setAttribute("position",new Ot(T,x)),M.setAttribute("uv",new Ot(A,d)),M.setAttribute("faceIndex",new Ot(v,m)),e.push(M),r>qr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function tf(i,e,t){let n=new ln(i,e,t);return n.texture.mapping=Ns,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ja(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function z0(i,e,t){let n=new Float32Array(xr),r=new B(0,1,0);return new Yt({name:"SphericalGaussianBlur",defines:{n:xr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Wc(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function nf(){return new Yt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wc(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function rf(){return new Yt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Wc(){return`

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
	`}function k0(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===ma||l===ga,u=l===cr||l===hr;if(c||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new el(i)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let p=a.image;return c&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new el(i)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function V0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&fr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function H0(i,e,t,n){let r={},s=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete r[f.id];let p=s.get(f);p&&(e.remove(p),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let p in f)e.update(f[p],i.ARRAY_BUFFER)}function c(h){let f=[],p=h.index,g=h.attributes.position,x=0;if(p!==null){let T=p.array;x=p.version;for(let A=0,v=T.length;A<v;A+=3){let M=T[A+0],E=T[A+1],C=T[A+2];f.push(M,E,E,C,C,M)}}else if(g!==void 0){let T=g.array;x=g.version;for(let A=0,v=T.length/3-1;A<v;A+=3){let M=A+0,E=A+1,C=A+2;f.push(M,E,E,C,C,M)}}else return;let d=new(Tc(f)?bs:Ms)(f,1);d.version=x;let m=s.get(h);m&&e.remove(m),s.set(h,d)}function u(h){let f=s.get(h);if(f){let p=h.index;p!==null&&f.version<p.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function G0(i,e,t){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,p){i.drawElements(n,p,s,f*o),t.update(p,n,1)}function c(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,s,f*o,g),t.update(p,n,g))}function u(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,f,0,g);let d=0;for(let m=0;m<g;m++)d+=p[m];t.update(d,n,1)}function h(f,p,g,x){if(g===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<f.length;m++)c(f[m]/o,p[m],x[m]);else{d.multiDrawElementsInstancedWEBGL(n,p,0,s,f,0,x,0,g);let m=0;for(let T=0;T<g;T++)m+=p[T]*x[T];t.update(m,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function W0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function X0(i,e,t){let n=new WeakMap,r=new Tt;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let y=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],A=0;p===!0&&(A=1),g===!0&&(A=2),x===!0&&(A=3);let v=a.attributes.position.count*A,M=1;v>e.maxTextureSize&&(M=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let E=new Float32Array(v*M*4*h),C=new _s(E,v,M,h);C.type=Zn,C.needsUpdate=!0;let R=A*4;for(let _=0;_<h;_++){let w=d[_],P=m[_],U=T[_],z=v*M*4*_;for(let Y=0;Y<w.count;Y++){let W=Y*R;p===!0&&(r.fromBufferAttribute(w,Y),E[z+W+0]=r.x,E[z+W+1]=r.y,E[z+W+2]=r.z,E[z+W+3]=0),g===!0&&(r.fromBufferAttribute(P,Y),E[z+W+4]=r.x,E[z+W+5]=r.y,E[z+W+6]=r.z,E[z+W+7]=0),x===!0&&(r.fromBufferAttribute(U,Y),E[z+W+8]=r.x,E[z+W+9]=r.y,E[z+W+10]=r.z,E[z+W+11]=U.itemSize===4?r.w:1)}}f={count:h,texture:C,size:new dt(v,M)},n.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function q0(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return h}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var Sf=new an,sf=new or(1,1),wf=new _s,Tf=new Wo,Af=new ws,of=[],af=[],lf=new Float32Array(16),cf=new Float32Array(9),hf=new Float32Array(4);function Zr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=of[r];if(s===void 0&&(s=new Float32Array(r),of[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function nl(i,e){let t=af[e];t===void 0&&(t=new Int32Array(e),af[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Y0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Z0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2fv(this.addr,e),kt(t,e)}}function J0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;i.uniform3fv(this.addr,e),kt(t,e)}}function $0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4fv(this.addr,e),kt(t,e)}}function K0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,n))return;hf.set(n),i.uniformMatrix2fv(this.addr,!1,hf),kt(t,n)}}function j0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,n))return;cf.set(n),i.uniformMatrix3fv(this.addr,!1,cf),kt(t,n)}}function Q0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,n))return;lf.set(n),i.uniformMatrix4fv(this.addr,!1,lf),kt(t,n)}}function eg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function tg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2iv(this.addr,e),kt(t,e)}}function ng(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3iv(this.addr,e),kt(t,e)}}function ig(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4iv(this.addr,e),kt(t,e)}}function rg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2uiv(this.addr,e),kt(t,e)}}function og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3uiv(this.addr,e),kt(t,e)}}function ag(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4uiv(this.addr,e),kt(t,e)}}function lg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(sf.compareFunction=Sc,s=sf):s=Sf,t.setTexture2D(e||s,r)}function cg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Tf,r)}function hg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Af,r)}function ug(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||wf,r)}function fg(i){switch(i){case 5126:return Y0;case 35664:return Z0;case 35665:return J0;case 35666:return $0;case 35674:return K0;case 35675:return j0;case 35676:return Q0;case 5124:case 35670:return eg;case 35667:case 35671:return tg;case 35668:case 35672:return ng;case 35669:case 35673:return ig;case 5125:return rg;case 36294:return sg;case 36295:return og;case 36296:return ag;case 35678:case 36198:case 36298:case 36306:case 35682:return lg;case 35679:case 36299:case 36307:return cg;case 35680:case 36300:case 36308:case 36293:return hg;case 36289:case 36303:case 36311:case 36292:return ug}}function dg(i,e){i.uniform1fv(this.addr,e)}function pg(i,e){let t=Zr(e,this.size,2);i.uniform2fv(this.addr,t)}function mg(i,e){let t=Zr(e,this.size,3);i.uniform3fv(this.addr,t)}function gg(i,e){let t=Zr(e,this.size,4);i.uniform4fv(this.addr,t)}function xg(i,e){let t=Zr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function _g(i,e){let t=Zr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function yg(i,e){let t=Zr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function vg(i,e){i.uniform1iv(this.addr,e)}function Mg(i,e){i.uniform2iv(this.addr,e)}function bg(i,e){i.uniform3iv(this.addr,e)}function Sg(i,e){i.uniform4iv(this.addr,e)}function wg(i,e){i.uniform1uiv(this.addr,e)}function Tg(i,e){i.uniform2uiv(this.addr,e)}function Ag(i,e){i.uniform3uiv(this.addr,e)}function Eg(i,e){i.uniform4uiv(this.addr,e)}function Cg(i,e,t){let n=this.cache,r=e.length,s=nl(t,r);zt(n,s)||(i.uniform1iv(this.addr,s),kt(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Sf,s[o])}function Rg(i,e,t){let n=this.cache,r=e.length,s=nl(t,r);zt(n,s)||(i.uniform1iv(this.addr,s),kt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Tf,s[o])}function Ig(i,e,t){let n=this.cache,r=e.length,s=nl(t,r);zt(n,s)||(i.uniform1iv(this.addr,s),kt(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Af,s[o])}function Pg(i,e,t){let n=this.cache,r=e.length,s=nl(t,r);zt(n,s)||(i.uniform1iv(this.addr,s),kt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||wf,s[o])}function Lg(i){switch(i){case 5126:return dg;case 35664:return pg;case 35665:return mg;case 35666:return gg;case 35674:return xg;case 35675:return _g;case 35676:return yg;case 5124:case 35670:return vg;case 35667:case 35671:return Mg;case 35668:case 35672:return bg;case 35669:case 35673:return Sg;case 5125:return wg;case 36294:return Tg;case 36295:return Ag;case 36296:return Eg;case 35678:case 36198:case 36298:case 36306:case 35682:return Cg;case 35679:case 36299:case 36307:return Rg;case 35680:case 36300:case 36308:case 36293:return Ig;case 36289:case 36303:case 36311:case 36292:return Pg}}var Fc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=fg(t.type)}},Oc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Lg(t.type)}},Bc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},Nc=/(\w+)(\])?(\[|\.)?/g;function uf(i,e){i.seq.push(e),i.map[e.id]=e}function Dg(i,e,t){let n=i.name,r=n.length;for(Nc.lastIndex=0;;){let s=Nc.exec(n),o=Nc.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){uf(t,c===void 0?new Fc(a,i,e):new Oc(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Bc(a),uf(t,h)),t=h}}}var Yr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Dg(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function ff(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Ug=37297,Ng=0;function Fg(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var df=new ke;function Og(i){lt._getMatrix(df,lt.workingColorSpace,i);let e=`mat3( ${df.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(i)){case ms:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function pf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+Fg(i.getShaderSource(e),o)}else return r}function Bg(i,e){let t=Og(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function zg(i,e){let t;switch(e){case Eu:t="Linear";break;case Cu:t="Reinhard";break;case Ru:t="Cineon";break;case Iu:t="ACESFilmic";break;case Lu:t="AgX";break;case Du:t="Neutral";break;case Pu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Qa=new B;function kg(){lt.getLuminanceCoefficients(Qa);let i=Qa.x.toFixed(4),e=Qa.y.toFixed(4),t=Qa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gs).join(`
`)}function Hg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Gg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Gs(i){return i!==""}function mf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function gf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Wg=/^[ \t]*#include +<([\w\d./]+)>/gm;function zc(i){return i.replace(Wg,qg)}var Xg=new Map;function qg(i,e){let t=We[e];if(t===void 0){let n=Xg.get(e);if(n!==void 0)t=We[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return zc(t)}var Yg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xf(i){return i.replace(Yg,Zg)}function Zg(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function _f(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Jg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ac?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===ou?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===qn&&(e="SHADOWMAP_TYPE_VSM"),e}function $g(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case cr:case hr:e="ENVMAP_TYPE_CUBE";break;case Ns:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Kg(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===hr&&(e="ENVMAP_MODE_REFRACTION"),e}function jg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case uc:e="ENVMAP_BLENDING_MULTIPLY";break;case Tu:e="ENVMAP_BLENDING_MIX";break;case Au:e="ENVMAP_BLENDING_ADD";break}return e}function Qg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function ex(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Jg(t),c=$g(t),u=Kg(t),h=jg(t),f=Qg(t),p=Vg(t),g=Hg(s),x=r.createProgram(),d,m,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Gs).join(`
`),d.length>0&&(d+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Gs).join(`
`),m.length>0&&(m+=`
`)):(d=[_f(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gs).join(`
`),m=[_f(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==mi?"#define TONE_MAPPING":"",t.toneMapping!==mi?We.tonemapping_pars_fragment:"",t.toneMapping!==mi?zg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,Bg("linearToOutputTexel",t.outputColorSpace),kg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Gs).join(`
`)),o=zc(o),o=mf(o,t),o=gf(o,t),a=zc(a),a=mf(a,t),a=gf(a,t),o=xf(o),a=xf(a),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,d=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,m=["#define varying in",t.glslVersion===wc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let A=T+d+o,v=T+m+a,M=ff(r,r.VERTEX_SHADER,A),E=ff(r,r.FRAGMENT_SHADER,v);r.attachShader(x,M),r.attachShader(x,E),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function C(w){if(i.debug.checkShaderErrors){let P=r.getProgramInfoLog(x).trim(),U=r.getShaderInfoLog(M).trim(),z=r.getShaderInfoLog(E).trim(),Y=!0,W=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,M,E);else{let Z=pf(r,M,"vertex"),G=pf(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+P+`
`+Z+`
`+G)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(U===""||z==="")&&(W=!1);W&&(w.diagnostics={runnable:Y,programLog:P,vertexShader:{log:U,prefix:d},fragmentShader:{log:z,prefix:m}})}r.deleteShader(M),r.deleteShader(E),R=new Yr(r,x),y=Gg(r,x)}let R;this.getUniforms=function(){return R===void 0&&C(this),R};let y;this.getAttributes=function(){return y===void 0&&C(this),y};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(x,Ug)),_},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ng++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=E,this}var tx=0,kc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Vc(e),t.set(e,n)),n}},Vc=class{constructor(e){this.id=tx++,this.code=e,this.usedTimes=0}};function nx(i,e,t,n,r,s,o){let a=new ys,l=new kc,c=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures,p=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return c.add(y),y===0?"uv":`uv${y}`}function d(y,_,w,P,U){let z=P.fog,Y=U.geometry,W=y.isMeshStandardMaterial?P.environment:null,Z=(y.isMeshStandardMaterial?t:e).get(y.envMap||W),G=Z&&Z.mapping===Ns?Z.image.height:null,se=g[y.type];y.precision!==null&&(p=r.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));let re=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,xe=re!==void 0?re.length:0,le=0;Y.morphAttributes.position!==void 0&&(le=1),Y.morphAttributes.normal!==void 0&&(le=2),Y.morphAttributes.color!==void 0&&(le=3);let Be,X,te,ve;if(se){let mt=Jn[se];Be=mt.vertexShader,X=mt.fragmentShader}else Be=y.vertexShader,X=y.fragmentShader,l.update(y),te=l.getVertexShaderID(y),ve=l.getFragmentShaderID(y);let ce=i.getRenderTarget(),Le=i.state.buffers.depth.getReversed(),Ne=U.isInstancedMesh===!0,Ze=U.isBatchedMesh===!0,bt=!!y.map,rt=!!y.matcap,Pt=!!Z,L=!!y.aoMap,vn=!!y.lightMap,et=!!y.bumpMap,tt=!!y.normalMap,Ee=!!y.displacementMap,St=!!y.emissiveMap,Ae=!!y.metalnessMap,I=!!y.roughnessMap,b=y.anisotropy>0,k=y.clearcoat>0,$=y.dispersion>0,Q=y.iridescence>0,J=y.sheen>0,Te=y.transmission>0,pe=b&&!!y.anisotropyMap,ye=k&&!!y.clearcoatMap,st=k&&!!y.clearcoatNormalMap,ie=k&&!!y.clearcoatRoughnessMap,Me=Q&&!!y.iridescenceMap,Ue=Q&&!!y.iridescenceThicknessMap,Fe=J&&!!y.sheenColorMap,be=J&&!!y.sheenRoughnessMap,nt=!!y.specularMap,Ge=!!y.specularColorMap,vt=!!y.specularIntensityMap,D=Te&&!!y.transmissionMap,ue=Te&&!!y.thicknessMap,q=!!y.gradientMap,K=!!y.alphaMap,ge=y.alphaTest>0,me=!!y.alphaHash,Ve=!!y.extensions,Ct=mi;y.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(Ct=i.toneMapping);let $t={shaderID:se,shaderType:y.type,shaderName:y.name,vertexShader:Be,fragmentShader:X,defines:y.defines,customVertexShaderID:te,customFragmentShaderID:ve,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:Ze,batchingColor:Ze&&U._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&U.instanceColor!==null,instancingMorph:Ne&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ce===null?i.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:sr,alphaToCoverage:!!y.alphaToCoverage,map:bt,matcap:rt,envMap:Pt,envMapMode:Pt&&Z.mapping,envMapCubeUVHeight:G,aoMap:L,lightMap:vn,bumpMap:et,normalMap:tt,displacementMap:f&&Ee,emissiveMap:St,normalMapObjectSpace:tt&&y.normalMapType===Bu,normalMapTangentSpace:tt&&y.normalMapType===Ou,metalnessMap:Ae,roughnessMap:I,anisotropy:b,anisotropyMap:pe,clearcoat:k,clearcoatMap:ye,clearcoatNormalMap:st,clearcoatRoughnessMap:ie,dispersion:$,iridescence:Q,iridescenceMap:Me,iridescenceThicknessMap:Ue,sheen:J,sheenColorMap:Fe,sheenRoughnessMap:be,specularMap:nt,specularColorMap:Ge,specularIntensityMap:vt,transmission:Te,transmissionMap:D,thicknessMap:ue,gradientMap:q,opaque:y.transparent===!1&&y.blending===nr&&y.alphaToCoverage===!1,alphaMap:K,alphaTest:ge,alphaHash:me,combine:y.combine,mapUv:bt&&x(y.map.channel),aoMapUv:L&&x(y.aoMap.channel),lightMapUv:vn&&x(y.lightMap.channel),bumpMapUv:et&&x(y.bumpMap.channel),normalMapUv:tt&&x(y.normalMap.channel),displacementMapUv:Ee&&x(y.displacementMap.channel),emissiveMapUv:St&&x(y.emissiveMap.channel),metalnessMapUv:Ae&&x(y.metalnessMap.channel),roughnessMapUv:I&&x(y.roughnessMap.channel),anisotropyMapUv:pe&&x(y.anisotropyMap.channel),clearcoatMapUv:ye&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:st&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:Ue&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:Fe&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:be&&x(y.sheenRoughnessMap.channel),specularMapUv:nt&&x(y.specularMap.channel),specularColorMapUv:Ge&&x(y.specularColorMap.channel),specularIntensityMapUv:vt&&x(y.specularIntensityMap.channel),transmissionMapUv:D&&x(y.transmissionMap.channel),thicknessMapUv:ue&&x(y.thicknessMap.channel),alphaMapUv:K&&x(y.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(tt||b),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!Y.attributes.uv&&(bt||K),fog:!!z,useFog:y.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Le,skinning:U.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:xe,morphTextureStride:le,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ct,decodeVideoTexture:bt&&y.map.isVideoTexture===!0&&lt.getTransfer(y.map.colorSpace)===gt,decodeVideoTextureEmissive:St&&y.emissiveMap.isVideoTexture===!0&&lt.getTransfer(y.emissiveMap.colorSpace)===gt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===hn,flipSided:y.side===Zt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ve&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&y.extensions.multiDraw===!0||Ze)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return $t.vertexUv1s=c.has(1),$t.vertexUv2s=c.has(2),$t.vertexUv3s=c.has(3),c.clear(),$t}function m(y){let _=[];if(y.shaderID?_.push(y.shaderID):(_.push(y.customVertexShaderID),_.push(y.customFragmentShaderID)),y.defines!==void 0)for(let w in y.defines)_.push(w),_.push(y.defines[w]);return y.isRawShaderMaterial===!1&&(T(_,y),A(_,y),_.push(i.outputColorSpace)),_.push(y.customProgramCacheKey),_.join()}function T(y,_){y.push(_.precision),y.push(_.outputColorSpace),y.push(_.envMapMode),y.push(_.envMapCubeUVHeight),y.push(_.mapUv),y.push(_.alphaMapUv),y.push(_.lightMapUv),y.push(_.aoMapUv),y.push(_.bumpMapUv),y.push(_.normalMapUv),y.push(_.displacementMapUv),y.push(_.emissiveMapUv),y.push(_.metalnessMapUv),y.push(_.roughnessMapUv),y.push(_.anisotropyMapUv),y.push(_.clearcoatMapUv),y.push(_.clearcoatNormalMapUv),y.push(_.clearcoatRoughnessMapUv),y.push(_.iridescenceMapUv),y.push(_.iridescenceThicknessMapUv),y.push(_.sheenColorMapUv),y.push(_.sheenRoughnessMapUv),y.push(_.specularMapUv),y.push(_.specularColorMapUv),y.push(_.specularIntensityMapUv),y.push(_.transmissionMapUv),y.push(_.thicknessMapUv),y.push(_.combine),y.push(_.fogExp2),y.push(_.sizeAttenuation),y.push(_.morphTargetsCount),y.push(_.morphAttributeCount),y.push(_.numDirLights),y.push(_.numPointLights),y.push(_.numSpotLights),y.push(_.numSpotLightMaps),y.push(_.numHemiLights),y.push(_.numRectAreaLights),y.push(_.numDirLightShadows),y.push(_.numPointLightShadows),y.push(_.numSpotLightShadows),y.push(_.numSpotLightShadowsWithMaps),y.push(_.numLightProbes),y.push(_.shadowMapType),y.push(_.toneMapping),y.push(_.numClippingPlanes),y.push(_.numClipIntersection),y.push(_.depthPacking)}function A(y,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),y.push(a.mask)}function v(y){let _=g[y.type],w;if(_){let P=Jn[_];w=$a.clone(P.uniforms)}else w=y.uniforms;return w}function M(y,_){let w;for(let P=0,U=u.length;P<U;P++){let z=u[P];if(z.cacheKey===_){w=z,++w.usedTimes;break}}return w===void 0&&(w=new ex(i,_,y,s),u.push(w)),w}function E(y){if(--y.usedTimes===0){let _=u.indexOf(y);u[_]=u[u.length-1],u.pop(),y.destroy()}}function C(y){l.remove(y)}function R(){l.dispose()}return{getParameters:d,getProgramCacheKey:m,getUniforms:v,acquireProgram:M,releaseProgram:E,releaseShaderCache:C,programs:u,dispose:R}}function ix(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function rx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function yf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function vf(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(h,f,p,g,x,d){let m=i[e];return m===void 0?(m={id:h.id,object:h,geometry:f,material:p,groupOrder:g,renderOrder:h.renderOrder,z:x,group:d},i[e]=m):(m.id=h.id,m.object=h,m.geometry=f,m.material=p,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=x,m.group=d),e++,m}function a(h,f,p,g,x,d){let m=o(h,f,p,g,x,d);p.transmission>0?n.push(m):p.transparent===!0?r.push(m):t.push(m)}function l(h,f,p,g,x,d){let m=o(h,f,p,g,x,d);p.transmission>0?n.unshift(m):p.transparent===!0?r.unshift(m):t.unshift(m)}function c(h,f){t.length>1&&t.sort(h||rx),n.length>1&&n.sort(f||yf),r.length>1&&r.sort(f||yf)}function u(){for(let h=e,f=i.length;h<f;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function sx(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new vf,i.set(n,[o])):r>=s.length?(o=new vf,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function ox(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new Je};break;case"SpotLight":t={position:new B,direction:new B,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function ax(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var lx=0;function cx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function hx(i){let e=new ox,t=ax(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);let r=new B,s=new _t,o=new _t;function a(c){let u=0,h=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let p=0,g=0,x=0,d=0,m=0,T=0,A=0,v=0,M=0,E=0,C=0;c.sort(cx);for(let y=0,_=c.length;y<_;y++){let w=c[y],P=w.color,U=w.intensity,z=w.distance,Y=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)u+=P.r*U,h+=P.g*U,f+=P.b*U;else if(w.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(w.sh.coefficients[W],U);C++}else if(w.isDirectionalLight){let W=e.get(w);if(W.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let Z=w.shadow,G=t.get(w);G.shadowIntensity=Z.intensity,G.shadowBias=Z.bias,G.shadowNormalBias=Z.normalBias,G.shadowRadius=Z.radius,G.shadowMapSize=Z.mapSize,n.directionalShadow[p]=G,n.directionalShadowMap[p]=Y,n.directionalShadowMatrix[p]=w.shadow.matrix,T++}n.directional[p]=W,p++}else if(w.isSpotLight){let W=e.get(w);W.position.setFromMatrixPosition(w.matrixWorld),W.color.copy(P).multiplyScalar(U),W.distance=z,W.coneCos=Math.cos(w.angle),W.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),W.decay=w.decay,n.spot[x]=W;let Z=w.shadow;if(w.map&&(n.spotLightMap[M]=w.map,M++,Z.updateMatrices(w),w.castShadow&&E++),n.spotLightMatrix[x]=Z.matrix,w.castShadow){let G=t.get(w);G.shadowIntensity=Z.intensity,G.shadowBias=Z.bias,G.shadowNormalBias=Z.normalBias,G.shadowRadius=Z.radius,G.shadowMapSize=Z.mapSize,n.spotShadow[x]=G,n.spotShadowMap[x]=Y,v++}x++}else if(w.isRectAreaLight){let W=e.get(w);W.color.copy(P).multiplyScalar(U),W.halfWidth.set(w.width*.5,0,0),W.halfHeight.set(0,w.height*.5,0),n.rectArea[d]=W,d++}else if(w.isPointLight){let W=e.get(w);if(W.color.copy(w.color).multiplyScalar(w.intensity),W.distance=w.distance,W.decay=w.decay,w.castShadow){let Z=w.shadow,G=t.get(w);G.shadowIntensity=Z.intensity,G.shadowBias=Z.bias,G.shadowNormalBias=Z.normalBias,G.shadowRadius=Z.radius,G.shadowMapSize=Z.mapSize,G.shadowCameraNear=Z.camera.near,G.shadowCameraFar=Z.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=w.shadow.matrix,A++}n.point[g]=W,g++}else if(w.isHemisphereLight){let W=e.get(w);W.skyColor.copy(w.color).multiplyScalar(U),W.groundColor.copy(w.groundColor).multiplyScalar(U),n.hemi[m]=W,m++}}d>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=oe.LTC_FLOAT_1,n.rectAreaLTC2=oe.LTC_FLOAT_2):(n.rectAreaLTC1=oe.LTC_HALF_1,n.rectAreaLTC2=oe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let R=n.hash;(R.directionalLength!==p||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==d||R.hemiLength!==m||R.numDirectionalShadows!==T||R.numPointShadows!==A||R.numSpotShadows!==v||R.numSpotMaps!==M||R.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=d,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=A,n.pointShadowMap.length=A,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=A,n.spotLightMatrix.length=v+M-E,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=C,R.directionalLength=p,R.pointLength=g,R.spotLength=x,R.rectAreaLength=d,R.hemiLength=m,R.numDirectionalShadows=T,R.numPointShadows=A,R.numSpotShadows=v,R.numSpotMaps=M,R.numLightProbes=C,n.version=lx++)}function l(c,u){let h=0,f=0,p=0,g=0,x=0,d=u.matrixWorldInverse;for(let m=0,T=c.length;m<T;m++){let A=c[m];if(A.isDirectionalLight){let v=n.directional[h];v.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(d),h++}else if(A.isSpotLight){let v=n.spot[p];v.position.setFromMatrixPosition(A.matrixWorld),v.position.applyMatrix4(d),v.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(d),p++}else if(A.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(A.matrixWorld),v.position.applyMatrix4(d),o.identity(),s.copy(A.matrixWorld),s.premultiply(d),o.extractRotation(s),v.halfWidth.set(A.width*.5,0,0),v.halfHeight.set(0,A.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(A.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(A.matrixWorld),v.position.applyMatrix4(d),f++}else if(A.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(A.matrixWorld),v.direction.transformDirection(d),x++}}}return{setup:a,setupView:l,state:n}}function Mf(i){let e=new hx(i),t=[],n=[];function r(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function ux(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Mf(i),e.set(r,[a])):s>=o.length?(a=new Mf(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var fx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dx=`uniform sampler2D shadow_pass;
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
}`;function px(i,e,t){let n=new As,r=new dt,s=new dt,o=new Tt,a=new Gr({depthPacking:Fu}),l=new $o,c={},u=t.maxTextureSize,h={[ci]:Zt,[Zt]:ci,[hn]:hn},f=new Yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:fx,fragmentShader:dx}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new Lt;g.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ht(g,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ac;let m=this.type;this.render=function(E,C,R){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||E.length===0)return;let y=i.getRenderTarget(),_=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),P=i.state;P.setBlending(pi),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let U=m!==qn&&this.type===qn,z=m===qn&&this.type!==qn;for(let Y=0,W=E.length;Y<W;Y++){let Z=E[Y],G=Z.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);let se=G.getFrameExtents();if(r.multiply(se),s.copy(G.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/se.x),r.x=s.x*se.x,G.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/se.y),r.y=s.y*se.y,G.mapSize.y=s.y)),G.map===null||U===!0||z===!0){let xe=this.type!==qn?{minFilter:An,magFilter:An}:{};G.map!==null&&G.map.dispose(),G.map=new ln(r.x,r.y,xe),G.map.texture.name=Z.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();let re=G.getViewportCount();for(let xe=0;xe<re;xe++){let le=G.getViewport(xe);o.set(s.x*le.x,s.y*le.y,s.x*le.z,s.y*le.w),P.viewport(o),G.updateMatrices(Z,xe),n=G.getFrustum(),v(C,R,G.camera,Z,this.type)}G.isPointLightShadow!==!0&&this.type===qn&&T(G,R),G.needsUpdate=!1}m=this.type,d.needsUpdate=!1,i.setRenderTarget(y,_,w)};function T(E,C){let R=e.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new ln(r.x,r.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(C,null,R,f,x,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(C,null,R,p,x,null)}function A(E,C,R,y){let _=null,w=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(w!==void 0)_=w;else if(_=R.isPointLight===!0?l:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let P=_.uuid,U=C.uuid,z=c[P];z===void 0&&(z={},c[P]=z);let Y=z[U];Y===void 0&&(Y=_.clone(),z[U]=Y,C.addEventListener("dispose",M)),_=Y}if(_.visible=C.visible,_.wireframe=C.wireframe,y===qn?_.side=C.shadowSide!==null?C.shadowSide:C.side:_.side=C.shadowSide!==null?C.shadowSide:h[C.side],_.alphaMap=C.alphaMap,_.alphaTest=C.alphaTest,_.map=C.map,_.clipShadows=C.clipShadows,_.clippingPlanes=C.clippingPlanes,_.clipIntersection=C.clipIntersection,_.displacementMap=C.displacementMap,_.displacementScale=C.displacementScale,_.displacementBias=C.displacementBias,_.wireframeLinewidth=C.wireframeLinewidth,_.linewidth=C.linewidth,R.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let P=i.properties.get(_);P.light=R}return _}function v(E,C,R,y,_){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&_===qn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);let U=e.update(E),z=E.material;if(Array.isArray(z)){let Y=U.groups;for(let W=0,Z=Y.length;W<Z;W++){let G=Y[W],se=z[G.materialIndex];if(se&&se.visible){let re=A(E,se,y,_);E.onBeforeShadow(i,E,C,R,U,re,G),i.renderBufferDirect(R,null,U,re,E,G),E.onAfterShadow(i,E,C,R,U,re,G)}}}else if(z.visible){let Y=A(E,z,y,_);E.onBeforeShadow(i,E,C,R,U,Y,null),i.renderBufferDirect(R,null,U,Y,E,null),E.onAfterShadow(i,E,C,R,U,Y,null)}}let P=E.children;for(let U=0,z=P.length;U<z;U++)v(P[U],C,R,y,_)}function M(E){E.target.removeEventListener("dispose",M);for(let R in c){let y=c[R],_=E.target.uuid;_ in y&&(y[_].dispose(),delete y[_])}}}var mx={[la]:ca,[ha]:da,[ua]:pa,[ir]:fa,[ca]:la,[da]:ha,[pa]:ua,[fa]:ir};function gx(i,e){function t(){let D=!1,ue=new Tt,q=null,K=new Tt(0,0,0,0);return{setMask:function(ge){q!==ge&&!D&&(i.colorMask(ge,ge,ge,ge),q=ge)},setLocked:function(ge){D=ge},setClear:function(ge,me,Ve,Ct,$t){$t===!0&&(ge*=Ct,me*=Ct,Ve*=Ct),ue.set(ge,me,Ve,Ct),K.equals(ue)===!1&&(i.clearColor(ge,me,Ve,Ct),K.copy(ue))},reset:function(){D=!1,q=null,K.set(-1,0,0,0)}}}function n(){let D=!1,ue=!1,q=null,K=null,ge=null;return{setReversed:function(me){if(ue!==me){let Ve=e.get("EXT_clip_control");ue?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT);let Ct=ge;ge=null,this.setClear(Ct)}ue=me},getReversed:function(){return ue},setTest:function(me){me?ce(i.DEPTH_TEST):Le(i.DEPTH_TEST)},setMask:function(me){q!==me&&!D&&(i.depthMask(me),q=me)},setFunc:function(me){if(ue&&(me=mx[me]),K!==me){switch(me){case la:i.depthFunc(i.NEVER);break;case ca:i.depthFunc(i.ALWAYS);break;case ha:i.depthFunc(i.LESS);break;case ir:i.depthFunc(i.LEQUAL);break;case ua:i.depthFunc(i.EQUAL);break;case fa:i.depthFunc(i.GEQUAL);break;case da:i.depthFunc(i.GREATER);break;case pa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}K=me}},setLocked:function(me){D=me},setClear:function(me){ge!==me&&(ue&&(me=1-me),i.clearDepth(me),ge=me)},reset:function(){D=!1,q=null,K=null,ge=null,ue=!1}}}function r(){let D=!1,ue=null,q=null,K=null,ge=null,me=null,Ve=null,Ct=null,$t=null;return{setTest:function(mt){D||(mt?ce(i.STENCIL_TEST):Le(i.STENCIL_TEST))},setMask:function(mt){ue!==mt&&!D&&(i.stencilMask(mt),ue=mt)},setFunc:function(mt,Nn,ni){(q!==mt||K!==Nn||ge!==ni)&&(i.stencilFunc(mt,Nn,ni),q=mt,K=Nn,ge=ni)},setOp:function(mt,Nn,ni){(me!==mt||Ve!==Nn||Ct!==ni)&&(i.stencilOp(mt,Nn,ni),me=mt,Ve=Nn,Ct=ni)},setLocked:function(mt){D=mt},setClear:function(mt){$t!==mt&&(i.clearStencil(mt),$t=mt)},reset:function(){D=!1,ue=null,q=null,K=null,ge=null,me=null,Ve=null,Ct=null,$t=null}}}let s=new t,o=new n,a=new r,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,p=[],g=null,x=!1,d=null,m=null,T=null,A=null,v=null,M=null,E=null,C=new Je(0,0,0),R=0,y=!1,_=null,w=null,P=null,U=null,z=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,Z=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(G)[1]),W=Z>=1):G.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),W=Z>=2);let se=null,re={},xe=i.getParameter(i.SCISSOR_BOX),le=i.getParameter(i.VIEWPORT),Be=new Tt().fromArray(xe),X=new Tt().fromArray(le);function te(D,ue,q,K){let ge=new Uint8Array(4),me=i.createTexture();i.bindTexture(D,me),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ve=0;Ve<q;Ve++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(ue,0,i.RGBA,1,1,K,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(ue+Ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return me}let ve={};ve[i.TEXTURE_2D]=te(i.TEXTURE_2D,i.TEXTURE_2D,1),ve[i.TEXTURE_CUBE_MAP]=te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[i.TEXTURE_2D_ARRAY]=te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ve[i.TEXTURE_3D]=te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ce(i.DEPTH_TEST),o.setFunc(ir),et(!1),tt(oc),ce(i.CULL_FACE),L(pi);function ce(D){u[D]!==!0&&(i.enable(D),u[D]=!0)}function Le(D){u[D]!==!1&&(i.disable(D),u[D]=!1)}function Ne(D,ue){return h[D]!==ue?(i.bindFramebuffer(D,ue),h[D]=ue,D===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ue),D===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ue),!0):!1}function Ze(D,ue){let q=p,K=!1;if(D){q=f.get(ue),q===void 0&&(q=[],f.set(ue,q));let ge=D.textures;if(q.length!==ge.length||q[0]!==i.COLOR_ATTACHMENT0){for(let me=0,Ve=ge.length;me<Ve;me++)q[me]=i.COLOR_ATTACHMENT0+me;q.length=ge.length,K=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,K=!0);K&&i.drawBuffers(q)}function bt(D){return g!==D?(i.useProgram(D),g=D,!0):!1}let rt={[Di]:i.FUNC_ADD,[lu]:i.FUNC_SUBTRACT,[cu]:i.FUNC_REVERSE_SUBTRACT};rt[hu]=i.MIN,rt[uu]=i.MAX;let Pt={[fu]:i.ZERO,[du]:i.ONE,[pu]:i.SRC_COLOR,[Fo]:i.SRC_ALPHA,[vu]:i.SRC_ALPHA_SATURATE,[_u]:i.DST_COLOR,[gu]:i.DST_ALPHA,[mu]:i.ONE_MINUS_SRC_COLOR,[Oo]:i.ONE_MINUS_SRC_ALPHA,[yu]:i.ONE_MINUS_DST_COLOR,[xu]:i.ONE_MINUS_DST_ALPHA,[Mu]:i.CONSTANT_COLOR,[bu]:i.ONE_MINUS_CONSTANT_COLOR,[Su]:i.CONSTANT_ALPHA,[wu]:i.ONE_MINUS_CONSTANT_ALPHA};function L(D,ue,q,K,ge,me,Ve,Ct,$t,mt){if(D===pi){x===!0&&(Le(i.BLEND),x=!1);return}if(x===!1&&(ce(i.BLEND),x=!0),D!==au){if(D!==d||mt!==y){if((m!==Di||v!==Di)&&(i.blendEquation(i.FUNC_ADD),m=Di,v=Di),mt)switch(D){case nr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lc:i.blendFunc(i.ONE,i.ONE);break;case cc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case nr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case cc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}T=null,A=null,M=null,E=null,C.set(0,0,0),R=0,d=D,y=mt}return}ge=ge||ue,me=me||q,Ve=Ve||K,(ue!==m||ge!==v)&&(i.blendEquationSeparate(rt[ue],rt[ge]),m=ue,v=ge),(q!==T||K!==A||me!==M||Ve!==E)&&(i.blendFuncSeparate(Pt[q],Pt[K],Pt[me],Pt[Ve]),T=q,A=K,M=me,E=Ve),(Ct.equals(C)===!1||$t!==R)&&(i.blendColor(Ct.r,Ct.g,Ct.b,$t),C.copy(Ct),R=$t),d=D,y=!1}function vn(D,ue){D.side===hn?Le(i.CULL_FACE):ce(i.CULL_FACE);let q=D.side===Zt;ue&&(q=!q),et(q),D.blending===nr&&D.transparent===!1?L(pi):L(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),s.setMask(D.colorWrite);let K=D.stencilWrite;a.setTest(K),K&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),St(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):Le(i.SAMPLE_ALPHA_TO_COVERAGE)}function et(D){_!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),_=D)}function tt(D){D!==ru?(ce(i.CULL_FACE),D!==w&&(D===oc?i.cullFace(i.BACK):D===su?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Le(i.CULL_FACE),w=D}function Ee(D){D!==P&&(W&&i.lineWidth(D),P=D)}function St(D,ue,q){D?(ce(i.POLYGON_OFFSET_FILL),(U!==ue||z!==q)&&(i.polygonOffset(ue,q),U=ue,z=q)):Le(i.POLYGON_OFFSET_FILL)}function Ae(D){D?ce(i.SCISSOR_TEST):Le(i.SCISSOR_TEST)}function I(D){D===void 0&&(D=i.TEXTURE0+Y-1),se!==D&&(i.activeTexture(D),se=D)}function b(D,ue,q){q===void 0&&(se===null?q=i.TEXTURE0+Y-1:q=se);let K=re[q];K===void 0&&(K={type:void 0,texture:void 0},re[q]=K),(K.type!==D||K.texture!==ue)&&(se!==q&&(i.activeTexture(q),se=q),i.bindTexture(D,ue||ve[D]),K.type=D,K.texture=ue)}function k(){let D=re[se];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function $(){try{i.compressedTexImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Q(){try{i.compressedTexImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function J(){try{i.texSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Te(){try{i.texSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function pe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ye(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function st(){try{i.texStorage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ie(){try{i.texStorage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Me(){try{i.texImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ue(){try{i.texImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Fe(D){Be.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Be.copy(D))}function be(D){X.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),X.copy(D))}function nt(D,ue){let q=c.get(ue);q===void 0&&(q=new WeakMap,c.set(ue,q));let K=q.get(D);K===void 0&&(K=i.getUniformBlockIndex(ue,D.name),q.set(D,K))}function Ge(D,ue){let K=c.get(ue).get(D);l.get(ue)!==K&&(i.uniformBlockBinding(ue,K,D.__bindingPointIndex),l.set(ue,K))}function vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},se=null,re={},h={},f=new WeakMap,p=[],g=null,x=!1,d=null,m=null,T=null,A=null,v=null,M=null,E=null,C=new Je(0,0,0),R=0,y=!1,_=null,w=null,P=null,U=null,z=null,Be.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ce,disable:Le,bindFramebuffer:Ne,drawBuffers:Ze,useProgram:bt,setBlending:L,setMaterial:vn,setFlipSided:et,setCullFace:tt,setLineWidth:Ee,setPolygonOffset:St,setScissorTest:Ae,activeTexture:I,bindTexture:b,unbindTexture:k,compressedTexImage2D:$,compressedTexImage3D:Q,texImage2D:Me,texImage3D:Ue,updateUBOMapping:nt,uniformBlockBinding:Ge,texStorage2D:st,texStorage3D:ie,texSubImage2D:J,texSubImage3D:Te,compressedTexSubImage2D:pe,compressedTexSubImage3D:ye,scissor:Fe,viewport:be,reset:vt}}function xx(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new dt,u=new WeakMap,h,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,b){return p?new OffscreenCanvas(I,b):zr("canvas")}function x(I,b,k){let $=1,Q=Ae(I);if((Q.width>k||Q.height>k)&&($=k/Math.max(Q.width,Q.height)),$<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let J=Math.floor($*Q.width),Te=Math.floor($*Q.height);h===void 0&&(h=g(J,Te));let pe=b?g(J,Te):h;return pe.width=J,pe.height=Te,pe.getContext("2d").drawImage(I,0,0,J,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+J+"x"+Te+")."),pe}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),I;return I}function d(I){return I.generateMipmaps}function m(I){i.generateMipmap(I)}function T(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(I,b,k,$,Q=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let J=b;if(b===i.RED&&(k===i.FLOAT&&(J=i.R32F),k===i.HALF_FLOAT&&(J=i.R16F),k===i.UNSIGNED_BYTE&&(J=i.R8)),b===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.R8UI),k===i.UNSIGNED_SHORT&&(J=i.R16UI),k===i.UNSIGNED_INT&&(J=i.R32UI),k===i.BYTE&&(J=i.R8I),k===i.SHORT&&(J=i.R16I),k===i.INT&&(J=i.R32I)),b===i.RG&&(k===i.FLOAT&&(J=i.RG32F),k===i.HALF_FLOAT&&(J=i.RG16F),k===i.UNSIGNED_BYTE&&(J=i.RG8)),b===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RG8UI),k===i.UNSIGNED_SHORT&&(J=i.RG16UI),k===i.UNSIGNED_INT&&(J=i.RG32UI),k===i.BYTE&&(J=i.RG8I),k===i.SHORT&&(J=i.RG16I),k===i.INT&&(J=i.RG32I)),b===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RGB8UI),k===i.UNSIGNED_SHORT&&(J=i.RGB16UI),k===i.UNSIGNED_INT&&(J=i.RGB32UI),k===i.BYTE&&(J=i.RGB8I),k===i.SHORT&&(J=i.RGB16I),k===i.INT&&(J=i.RGB32I)),b===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),k===i.UNSIGNED_INT&&(J=i.RGBA32UI),k===i.BYTE&&(J=i.RGBA8I),k===i.SHORT&&(J=i.RGBA16I),k===i.INT&&(J=i.RGBA32I)),b===i.RGB&&k===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),b===i.RGBA){let Te=Q?ms:lt.getTransfer($);k===i.FLOAT&&(J=i.RGBA32F),k===i.HALF_FLOAT&&(J=i.RGBA16F),k===i.UNSIGNED_BYTE&&(J=Te===gt?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function v(I,b){let k;return I?b===null||b===ki||b===ur?k=i.DEPTH24_STENCIL8:b===Zn?k=i.DEPTH32F_STENCIL8:b===zi&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ki||b===ur?k=i.DEPTH_COMPONENT24:b===Zn?k=i.DEPTH_COMPONENT32F:b===zi&&(k=i.DEPTH_COMPONENT16),k}function M(I,b){return d(I)===!0||I.isFramebufferTexture&&I.minFilter!==An&&I.minFilter!==kn?Math.log2(Math.max(b.width,b.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?b.mipmaps.length:1}function E(I){let b=I.target;b.removeEventListener("dispose",E),R(b),b.isVideoTexture&&u.delete(b)}function C(I){let b=I.target;b.removeEventListener("dispose",C),_(b)}function R(I){let b=n.get(I);if(b.__webglInit===void 0)return;let k=I.source,$=f.get(k);if($){let Q=$[b.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&y(I),Object.keys($).length===0&&f.delete(k)}n.remove(I)}function y(I){let b=n.get(I);i.deleteTexture(b.__webglTexture);let k=I.source,$=f.get(k);delete $[b.__cacheKey],o.memory.textures--}function _(I){let b=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(b.__webglFramebuffer[$]))for(let Q=0;Q<b.__webglFramebuffer[$].length;Q++)i.deleteFramebuffer(b.__webglFramebuffer[$][Q]);else i.deleteFramebuffer(b.__webglFramebuffer[$]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[$])}else{if(Array.isArray(b.__webglFramebuffer))for(let $=0;$<b.__webglFramebuffer.length;$++)i.deleteFramebuffer(b.__webglFramebuffer[$]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let $=0;$<b.__webglColorRenderbuffer.length;$++)b.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[$]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let k=I.textures;for(let $=0,Q=k.length;$<Q;$++){let J=n.get(k[$]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(k[$])}n.remove(I)}let w=0;function P(){w=0}function U(){let I=w;return I>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+r.maxTextures),w+=1,I}function z(I){let b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function Y(I,b){let k=n.get(I);if(I.isVideoTexture&&Ee(I),I.isRenderTargetTexture===!1&&I.version>0&&k.__version!==I.version){let $=I.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(k,I,b);return}}t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+b)}function W(I,b){let k=n.get(I);if(I.version>0&&k.__version!==I.version){X(k,I,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+b)}function Z(I,b){let k=n.get(I);if(I.version>0&&k.__version!==I.version){X(k,I,b);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+b)}function G(I,b){let k=n.get(I);if(I.version>0&&k.__version!==I.version){te(k,I,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+b)}let se={[Bo]:i.REPEAT,[Li]:i.CLAMP_TO_EDGE,[zo]:i.MIRRORED_REPEAT},re={[An]:i.NEAREST,[Uu]:i.NEAREST_MIPMAP_NEAREST,[Fs]:i.NEAREST_MIPMAP_LINEAR,[kn]:i.LINEAR,[xa]:i.LINEAR_MIPMAP_NEAREST,[Bi]:i.LINEAR_MIPMAP_LINEAR},xe={[zu]:i.NEVER,[Xu]:i.ALWAYS,[ku]:i.LESS,[Sc]:i.LEQUAL,[Vu]:i.EQUAL,[Wu]:i.GEQUAL,[Hu]:i.GREATER,[Gu]:i.NOTEQUAL};function le(I,b){if(b.type===Zn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===kn||b.magFilter===xa||b.magFilter===Fs||b.magFilter===Bi||b.minFilter===kn||b.minFilter===xa||b.minFilter===Fs||b.minFilter===Bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,se[b.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,se[b.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,se[b.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,re[b.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,re[b.minFilter]),b.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,xe[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===An||b.minFilter!==Fs&&b.minFilter!==Bi||b.type===Zn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Be(I,b){let k=!1;I.__webglInit===void 0&&(I.__webglInit=!0,b.addEventListener("dispose",E));let $=b.source,Q=f.get($);Q===void 0&&(Q={},f.set($,Q));let J=z(b);if(J!==I.__cacheKey){Q[J]===void 0&&(Q[J]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),Q[J].usedTimes++;let Te=Q[I.__cacheKey];Te!==void 0&&(Q[I.__cacheKey].usedTimes--,Te.usedTimes===0&&y(b)),I.__cacheKey=J,I.__webglTexture=Q[J].texture}return k}function X(I,b,k){let $=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&($=i.TEXTURE_3D);let Q=Be(I,b),J=b.source;t.bindTexture($,I.__webglTexture,i.TEXTURE0+k);let Te=n.get(J);if(J.version!==Te.__version||Q===!0){t.activeTexture(i.TEXTURE0+k);let pe=lt.getPrimaries(lt.workingColorSpace),ye=b.colorSpace===gi?null:lt.getPrimaries(b.colorSpace),st=b.colorSpace===gi||pe===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let ie=x(b.image,!1,r.maxTextureSize);ie=St(b,ie);let Me=s.convert(b.format,b.colorSpace),Ue=s.convert(b.type),Fe=A(b.internalFormat,Me,Ue,b.colorSpace,b.isVideoTexture);le($,b);let be,nt=b.mipmaps,Ge=b.isVideoTexture!==!0,vt=Te.__version===void 0||Q===!0,D=J.dataReady,ue=M(b,ie);if(b.isDepthTexture)Fe=v(b.format===rr,b.type),vt&&(Ge?t.texStorage2D(i.TEXTURE_2D,1,Fe,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,Fe,ie.width,ie.height,0,Me,Ue,null));else if(b.isDataTexture)if(nt.length>0){Ge&&vt&&t.texStorage2D(i.TEXTURE_2D,ue,Fe,nt[0].width,nt[0].height);for(let q=0,K=nt.length;q<K;q++)be=nt[q],Ge?D&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,be.width,be.height,Me,Ue,be.data):t.texImage2D(i.TEXTURE_2D,q,Fe,be.width,be.height,0,Me,Ue,be.data);b.generateMipmaps=!1}else Ge?(vt&&t.texStorage2D(i.TEXTURE_2D,ue,Fe,ie.width,ie.height),D&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ie.width,ie.height,Me,Ue,ie.data)):t.texImage2D(i.TEXTURE_2D,0,Fe,ie.width,ie.height,0,Me,Ue,ie.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ge&&vt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ue,Fe,nt[0].width,nt[0].height,ie.depth);for(let q=0,K=nt.length;q<K;q++)if(be=nt[q],b.format!==Cn)if(Me!==null)if(Ge){if(D)if(b.layerUpdates.size>0){let ge=Rc(be.width,be.height,b.format,b.type);for(let me of b.layerUpdates){let Ve=be.data.subarray(me*ge/be.data.BYTES_PER_ELEMENT,(me+1)*ge/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,me,be.width,be.height,1,Me,Ve)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,be.width,be.height,ie.depth,Me,be.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,Fe,be.width,be.height,ie.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ge?D&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,be.width,be.height,ie.depth,Me,Ue,be.data):t.texImage3D(i.TEXTURE_2D_ARRAY,q,Fe,be.width,be.height,ie.depth,0,Me,Ue,be.data)}else{Ge&&vt&&t.texStorage2D(i.TEXTURE_2D,ue,Fe,nt[0].width,nt[0].height);for(let q=0,K=nt.length;q<K;q++)be=nt[q],b.format!==Cn?Me!==null?Ge?D&&t.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,be.width,be.height,Me,be.data):t.compressedTexImage2D(i.TEXTURE_2D,q,Fe,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ge?D&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,be.width,be.height,Me,Ue,be.data):t.texImage2D(i.TEXTURE_2D,q,Fe,be.width,be.height,0,Me,Ue,be.data)}else if(b.isDataArrayTexture)if(Ge){if(vt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ue,Fe,ie.width,ie.height,ie.depth),D)if(b.layerUpdates.size>0){let q=Rc(ie.width,ie.height,b.format,b.type);for(let K of b.layerUpdates){let ge=ie.data.subarray(K*q/ie.data.BYTES_PER_ELEMENT,(K+1)*q/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,ie.width,ie.height,1,Me,Ue,ge)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,Me,Ue,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Fe,ie.width,ie.height,ie.depth,0,Me,Ue,ie.data);else if(b.isData3DTexture)Ge?(vt&&t.texStorage3D(i.TEXTURE_3D,ue,Fe,ie.width,ie.height,ie.depth),D&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,Me,Ue,ie.data)):t.texImage3D(i.TEXTURE_3D,0,Fe,ie.width,ie.height,ie.depth,0,Me,Ue,ie.data);else if(b.isFramebufferTexture){if(vt)if(Ge)t.texStorage2D(i.TEXTURE_2D,ue,Fe,ie.width,ie.height);else{let q=ie.width,K=ie.height;for(let ge=0;ge<ue;ge++)t.texImage2D(i.TEXTURE_2D,ge,Fe,q,K,0,Me,Ue,null),q>>=1,K>>=1}}else if(nt.length>0){if(Ge&&vt){let q=Ae(nt[0]);t.texStorage2D(i.TEXTURE_2D,ue,Fe,q.width,q.height)}for(let q=0,K=nt.length;q<K;q++)be=nt[q],Ge?D&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,Me,Ue,be):t.texImage2D(i.TEXTURE_2D,q,Fe,Me,Ue,be);b.generateMipmaps=!1}else if(Ge){if(vt){let q=Ae(ie);t.texStorage2D(i.TEXTURE_2D,ue,Fe,q.width,q.height)}D&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me,Ue,ie)}else t.texImage2D(i.TEXTURE_2D,0,Fe,Me,Ue,ie);d(b)&&m($),Te.__version=J.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function te(I,b,k){if(b.image.length!==6)return;let $=Be(I,b),Q=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+k);let J=n.get(Q);if(Q.version!==J.__version||$===!0){t.activeTexture(i.TEXTURE0+k);let Te=lt.getPrimaries(lt.workingColorSpace),pe=b.colorSpace===gi?null:lt.getPrimaries(b.colorSpace),ye=b.colorSpace===gi||Te===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let st=b.isCompressedTexture||b.image[0].isCompressedTexture,ie=b.image[0]&&b.image[0].isDataTexture,Me=[];for(let K=0;K<6;K++)!st&&!ie?Me[K]=x(b.image[K],!0,r.maxCubemapSize):Me[K]=ie?b.image[K].image:b.image[K],Me[K]=St(b,Me[K]);let Ue=Me[0],Fe=s.convert(b.format,b.colorSpace),be=s.convert(b.type),nt=A(b.internalFormat,Fe,be,b.colorSpace),Ge=b.isVideoTexture!==!0,vt=J.__version===void 0||$===!0,D=Q.dataReady,ue=M(b,Ue);le(i.TEXTURE_CUBE_MAP,b);let q;if(st){Ge&&vt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ue,nt,Ue.width,Ue.height);for(let K=0;K<6;K++){q=Me[K].mipmaps;for(let ge=0;ge<q.length;ge++){let me=q[ge];b.format!==Cn?Fe!==null?Ge?D&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ge,0,0,me.width,me.height,Fe,me.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ge,nt,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ge,0,0,me.width,me.height,Fe,be,me.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ge,nt,me.width,me.height,0,Fe,be,me.data)}}}else{if(q=b.mipmaps,Ge&&vt){q.length>0&&ue++;let K=Ae(Me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ue,nt,K.width,K.height)}for(let K=0;K<6;K++)if(ie){Ge?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Me[K].width,Me[K].height,Fe,be,Me[K].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,nt,Me[K].width,Me[K].height,0,Fe,be,Me[K].data);for(let ge=0;ge<q.length;ge++){let Ve=q[ge].image[K].image;Ge?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ge+1,0,0,Ve.width,Ve.height,Fe,be,Ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ge+1,nt,Ve.width,Ve.height,0,Fe,be,Ve.data)}}else{Ge?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Fe,be,Me[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,nt,Fe,be,Me[K]);for(let ge=0;ge<q.length;ge++){let me=q[ge];Ge?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ge+1,0,0,Fe,be,me.image[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ge+1,nt,Fe,be,me.image[K])}}}d(b)&&m(i.TEXTURE_CUBE_MAP),J.__version=Q.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function ve(I,b,k,$,Q,J){let Te=s.convert(k.format,k.colorSpace),pe=s.convert(k.type),ye=A(k.internalFormat,Te,pe,k.colorSpace),st=n.get(b),ie=n.get(k);if(ie.__renderTarget=b,!st.__hasExternalTextures){let Me=Math.max(1,b.width>>J),Ue=Math.max(1,b.height>>J);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,J,ye,Me,Ue,b.depth,0,Te,pe,null):t.texImage2D(Q,J,ye,Me,Ue,0,Te,pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),tt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,Q,ie.__webglTexture,0,et(b)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,Q,ie.__webglTexture,J),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(I,b,k){if(i.bindRenderbuffer(i.RENDERBUFFER,I),b.depthBuffer){let $=b.depthTexture,Q=$&&$.isDepthTexture?$.type:null,J=v(b.stencilBuffer,Q),Te=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=et(b);tt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe,J,b.width,b.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,J,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,J,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,I)}else{let $=b.textures;for(let Q=0;Q<$.length;Q++){let J=$[Q],Te=s.convert(J.format,J.colorSpace),pe=s.convert(J.type),ye=A(J.internalFormat,Te,pe,J.colorSpace),st=et(b);k&&tt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,st,ye,b.width,b.height):tt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st,ye,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ye,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Le(I,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(b.depthTexture);$.__renderTarget=b,(!$.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),Y(b.depthTexture,0);let Q=$.__webglTexture,J=et(b);if(b.depthTexture.format===tr)tt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(b.depthTexture.format===rr)tt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Ne(I){let b=n.get(I),k=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){let $=I.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),$){let Q=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,$.removeEventListener("dispose",Q)};$.addEventListener("dispose",Q),b.__depthDisposeCallback=Q}b.__boundDepthTexture=$}if(I.depthTexture&&!b.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");Le(b.__webglFramebuffer,I)}else if(k){b.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[$]),b.__webglDepthbuffer[$]===void 0)b.__webglDepthbuffer[$]=i.createRenderbuffer(),ce(b.__webglDepthbuffer[$],I,!1);else{let Q=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=b.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,J)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ce(b.__webglDepthbuffer,I,!1);else{let $=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,Q)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ze(I,b,k){let $=n.get(I);b!==void 0&&ve($.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Ne(I)}function bt(I){let b=I.texture,k=n.get(I),$=n.get(b);I.addEventListener("dispose",C);let Q=I.textures,J=I.isWebGLCubeRenderTarget===!0,Te=Q.length>1;if(Te||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=b.version,o.memory.textures++),J){k.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer[pe]=[];for(let ye=0;ye<b.mipmaps.length;ye++)k.__webglFramebuffer[pe][ye]=i.createFramebuffer()}else k.__webglFramebuffer[pe]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer=[];for(let pe=0;pe<b.mipmaps.length;pe++)k.__webglFramebuffer[pe]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(Te)for(let pe=0,ye=Q.length;pe<ye;pe++){let st=n.get(Q[pe]);st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&tt(I)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let pe=0;pe<Q.length;pe++){let ye=Q[pe];k.__webglColorRenderbuffer[pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[pe]);let st=s.convert(ye.format,ye.colorSpace),ie=s.convert(ye.type),Me=A(ye.internalFormat,st,ie,ye.colorSpace,I.isXRRenderTarget===!0),Ue=et(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue,Me,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,k.__webglColorRenderbuffer[pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),ce(k.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),le(i.TEXTURE_CUBE_MAP,b);for(let pe=0;pe<6;pe++)if(b.mipmaps&&b.mipmaps.length>0)for(let ye=0;ye<b.mipmaps.length;ye++)ve(k.__webglFramebuffer[pe][ye],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ye);else ve(k.__webglFramebuffer[pe],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);d(b)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let pe=0,ye=Q.length;pe<ye;pe++){let st=Q[pe],ie=n.get(st);t.bindTexture(i.TEXTURE_2D,ie.__webglTexture),le(i.TEXTURE_2D,st),ve(k.__webglFramebuffer,I,st,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,0),d(st)&&m(i.TEXTURE_2D)}t.unbindTexture()}else{let pe=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(pe=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,$.__webglTexture),le(pe,b),b.mipmaps&&b.mipmaps.length>0)for(let ye=0;ye<b.mipmaps.length;ye++)ve(k.__webglFramebuffer[ye],I,b,i.COLOR_ATTACHMENT0,pe,ye);else ve(k.__webglFramebuffer,I,b,i.COLOR_ATTACHMENT0,pe,0);d(b)&&m(pe),t.unbindTexture()}I.depthBuffer&&Ne(I)}function rt(I){let b=I.textures;for(let k=0,$=b.length;k<$;k++){let Q=b[k];if(d(Q)){let J=T(I),Te=n.get(Q).__webglTexture;t.bindTexture(J,Te),m(J),t.unbindTexture()}}}let Pt=[],L=[];function vn(I){if(I.samples>0){if(tt(I)===!1){let b=I.textures,k=I.width,$=I.height,Q=i.COLOR_BUFFER_BIT,J=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(I),pe=b.length>1;if(pe)for(let ye=0;ye<b.length;ye++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let ye=0;ye<b.length;ye++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),pe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[ye]);let st=n.get(b[ye]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,st,0)}i.blitFramebuffer(0,0,k,$,0,0,k,$,Q,i.NEAREST),l===!0&&(Pt.length=0,L.length=0,Pt.push(i.COLOR_ATTACHMENT0+ye),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Pt.push(J),L.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Pt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pe)for(let ye=0;ye<b.length;ye++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,Te.__webglColorRenderbuffer[ye]);let st=n.get(b[ye]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,st,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let b=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function et(I){return Math.min(r.maxSamples,I.samples)}function tt(I){let b=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ee(I){let b=o.render.frame;u.get(I)!==b&&(u.set(I,b),I.update())}function St(I,b){let k=I.colorSpace,$=I.format,Q=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||k!==sr&&k!==gi&&(lt.getTransfer(k)===gt?($!==Cn||Q!==Yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),b}function Ae(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=P,this.setTexture2D=Y,this.setTexture2DArray=W,this.setTexture3D=Z,this.setTextureCube=G,this.rebindTextures=Ze,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=vn,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=tt}function _x(i,e){function t(n,r=gi){let s,o=lt.getTransfer(r);if(n===Yn)return i.UNSIGNED_BYTE;if(n===ya)return i.UNSIGNED_SHORT_4_4_4_4;if(n===va)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===dc)return i.BYTE;if(n===pc)return i.SHORT;if(n===zi)return i.UNSIGNED_SHORT;if(n===_a)return i.INT;if(n===ki)return i.UNSIGNED_INT;if(n===Zn)return i.FLOAT;if(n===Vi)return i.HALF_FLOAT;if(n===gc)return i.ALPHA;if(n===xc)return i.RGB;if(n===Cn)return i.RGBA;if(n===_c)return i.LUMINANCE;if(n===yc)return i.LUMINANCE_ALPHA;if(n===tr)return i.DEPTH_COMPONENT;if(n===rr)return i.DEPTH_STENCIL;if(n===vc)return i.RED;if(n===Ma)return i.RED_INTEGER;if(n===Mc)return i.RG;if(n===ba)return i.RG_INTEGER;if(n===Sa)return i.RGBA_INTEGER;if(n===Os||n===Bs||n===zs||n===ks)if(o===gt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Os)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Bs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ks)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Os)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Bs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ks)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wa||n===Ta||n===Aa||n===Ea)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===wa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ta)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Aa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ea)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ca||n===Ra||n===Ia)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ca||n===Ra)return o===gt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ia)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Pa||n===La||n===Da||n===Ua||n===Na||n===Fa||n===Oa||n===Ba||n===za||n===ka||n===Va||n===Ha||n===Ga||n===Wa)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Pa)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===La)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Da)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ua)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Na)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fa)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oa)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ba)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===za)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ka)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Va)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ha)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ga)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wa)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vs||n===Xa||n===qa)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Vs)return o===gt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xa)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qa)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bc||n===Ya||n===Za||n===Ja)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Vs)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ya)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Za)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ja)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ur?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var yx={type:"move"},Ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new di,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new di,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new di,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let d=t.getJointPose(x,n),m=this._getHandJoint(c,x);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(yx)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new di;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},vx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mx=`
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

}`,Hc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new an,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Yt({vertexShader:vx,fragmentShader:Mx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ht(new Ps(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gc=class extends hi{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,p=null,g=null,x=new Hc,d=t.getContextAttributes(),m=null,T=null,A=[],v=[],M=new dt,E=null,C=new Bt;C.viewport=new Tt;let R=new Bt;R.viewport=new Tt;let y=[C,R],_=new aa,w=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let te=A[X];return te===void 0&&(te=new Ws,A[X]=te),te.getTargetRaySpace()},this.getControllerGrip=function(X){let te=A[X];return te===void 0&&(te=new Ws,A[X]=te),te.getGripSpace()},this.getHand=function(X){let te=A[X];return te===void 0&&(te=new Ws,A[X]=te),te.getHandSpace()};function U(X){let te=v.indexOf(X.inputSource);if(te===-1)return;let ve=A[te];ve!==void 0&&(ve.update(X.inputSource,X.frame,c||o),ve.dispatchEvent({type:X.type,data:X.inputSource}))}function z(){r.removeEventListener("select",U),r.removeEventListener("selectstart",U),r.removeEventListener("selectend",U),r.removeEventListener("squeeze",U),r.removeEventListener("squeezestart",U),r.removeEventListener("squeezeend",U),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",Y);for(let X=0;X<A.length;X++){let te=v[X];te!==null&&(v[X]=null,A[X].disconnect(te))}w=null,P=null,x.reset(),e.setRenderTarget(m),p=null,f=null,h=null,r=null,T=null,Be.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(m=e.getRenderTarget(),r.addEventListener("select",U),r.addEventListener("selectstart",U),r.addEventListener("selectend",U),r.addEventListener("squeeze",U),r.addEventListener("squeezestart",U),r.addEventListener("squeezeend",U),r.addEventListener("end",z),r.addEventListener("inputsourceschange",Y),d.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(M),r.enabledFeatures!==void 0&&r.enabledFeatures.includes("layers")){let ve=null,ce=null,Le=null;d.depth&&(Le=d.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=d.stencil?rr:tr,ce=d.stencil?ur:ki);let Ne={colorFormat:t.RGBA8,depthFormat:Le,scaleFactor:s};h=new XRWebGLBinding(r,t),f=h.createProjectionLayer(Ne),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),T=new ln(f.textureWidth,f.textureHeight,{format:Cn,type:Yn,depthTexture:new or(f.textureWidth,f.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:d.stencil,colorSpace:e.outputColorSpace,samples:d.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}else{let ve={antialias:d.antialias,alpha:!0,depth:d.depth,stencil:d.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ve),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),T=new ln(p.framebufferWidth,p.framebufferHeight,{format:Cn,type:Yn,colorSpace:e.outputColorSpace,stencilBuffer:d.stencil})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Be.setContext(r),Be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Y(X){for(let te=0;te<X.removed.length;te++){let ve=X.removed[te],ce=v.indexOf(ve);ce>=0&&(v[ce]=null,A[ce].disconnect(ve))}for(let te=0;te<X.added.length;te++){let ve=X.added[te],ce=v.indexOf(ve);if(ce===-1){for(let Ne=0;Ne<A.length;Ne++)if(Ne>=v.length){v.push(ve),ce=Ne;break}else if(v[Ne]===null){v[Ne]=ve,ce=Ne;break}if(ce===-1)break}let Le=A[ce];Le&&Le.connect(ve)}}let W=new B,Z=new B;function G(X,te,ve){W.setFromMatrixPosition(te.matrixWorld),Z.setFromMatrixPosition(ve.matrixWorld);let ce=W.distanceTo(Z),Le=te.projectionMatrix.elements,Ne=ve.projectionMatrix.elements,Ze=Le[14]/(Le[10]-1),bt=Le[14]/(Le[10]+1),rt=(Le[9]+1)/Le[5],Pt=(Le[9]-1)/Le[5],L=(Le[8]-1)/Le[0],vn=(Ne[8]+1)/Ne[0],et=Ze*L,tt=Ze*vn,Ee=ce/(-L+vn),St=Ee*-L;if(te.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(St),X.translateZ(Ee),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Le[10]===-1)X.projectionMatrix.copy(te.projectionMatrix),X.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let Ae=Ze+Ee,I=bt+Ee,b=et-St,k=tt+(ce-St),$=rt*bt/I*Ae,Q=Pt*bt/I*Ae;X.projectionMatrix.makePerspective(b,k,$,Q,Ae,I),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function se(X,te){te===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(te.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let te=X.near,ve=X.far;x.texture!==null&&(x.depthNear>0&&(te=x.depthNear),x.depthFar>0&&(ve=x.depthFar)),_.near=R.near=C.near=te,_.far=R.far=C.far=ve,(w!==_.near||P!==_.far)&&(r.updateRenderState({depthNear:_.near,depthFar:_.far}),w=_.near,P=_.far),C.layers.mask=X.layers.mask|2,R.layers.mask=X.layers.mask|4,_.layers.mask=C.layers.mask|R.layers.mask;let ce=X.parent,Le=_.cameras;se(_,ce);for(let Ne=0;Ne<Le.length;Ne++)se(Le[Ne],ce);Le.length===2?G(_,C,R):_.projectionMatrix.copy(C.projectionMatrix),re(X,_,ce)};function re(X,te,ve){ve===null?X.matrix.copy(te.matrixWorld):(X.matrix.copy(ve.matrixWorld),X.matrix.invert(),X.matrix.multiply(te.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(te.projectionMatrix),X.projectionMatrixInverse.copy(te.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Vo*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let xe=null;function le(X,te){if(u=te.getViewerPose(c||o),g=te,u!==null){let ve=u.views;p!==null&&(e.setRenderTargetFramebuffer(T,p.framebuffer),e.setRenderTarget(T));let ce=!1;ve.length!==_.cameras.length&&(_.cameras.length=0,ce=!0);for(let Ne=0;Ne<ve.length;Ne++){let Ze=ve[Ne],bt=null;if(p!==null)bt=p.getViewport(Ze);else{let Pt=h.getViewSubImage(f,Ze);bt=Pt.viewport,Ne===0&&(e.setRenderTargetTextures(T,Pt.colorTexture,f.ignoreDepthValues?void 0:Pt.depthStencilTexture),e.setRenderTarget(T))}let rt=y[Ne];rt===void 0&&(rt=new Bt,rt.layers.enable(Ne),rt.viewport=new Tt,y[Ne]=rt),rt.matrix.fromArray(Ze.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(Ze.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(bt.x,bt.y,bt.width,bt.height),Ne===0&&(_.matrix.copy(rt.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),ce===!0&&_.cameras.push(rt)}let Le=r.enabledFeatures;if(Le&&Le.includes("depth-sensing")){let Ne=h.getDepthInformation(ve[0]);Ne&&Ne.isValid&&Ne.texture&&x.init(e,Ne,r.renderState)}}for(let ve=0;ve<A.length;ve++){let ce=v[ve],Le=A[ve];ce!==null&&Le!==void 0&&Le.update(ce,te,c||o)}xe&&xe(X,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),g=null}let Be=new bf;Be.setAnimationLoop(le),this.setAnimationLoop=function(X){xe=X},this.dispose=function(){}}},mr=new Wn,bx=new _t;function Sx(i,e){function t(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function n(d,m){m.color.getRGB(d.fogColor.value,Ac(i)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function r(d,m,T,A,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(d,m):m.isMeshToonMaterial?(s(d,m),h(d,m)):m.isMeshPhongMaterial?(s(d,m),u(d,m)):m.isMeshStandardMaterial?(s(d,m),f(d,m),m.isMeshPhysicalMaterial&&p(d,m,v)):m.isMeshMatcapMaterial?(s(d,m),g(d,m)):m.isMeshDepthMaterial?s(d,m):m.isMeshDistanceMaterial?(s(d,m),x(d,m)):m.isMeshNormalMaterial?s(d,m):m.isLineBasicMaterial?(o(d,m),m.isLineDashedMaterial&&a(d,m)):m.isPointsMaterial?l(d,m,T,A):m.isSpriteMaterial?c(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,t(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,t(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===Zt&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,t(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===Zt&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,t(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,t(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);let T=e.get(m),A=T.envMap,v=T.envMapRotation;A&&(d.envMap.value=A,mr.copy(v),mr.x*=-1,mr.y*=-1,mr.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(mr.y*=-1,mr.z*=-1),d.envMapRotation.value.setFromMatrix4(bx.makeRotationFromEuler(mr)),d.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,d.aoMapTransform))}function o(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,t(m.map,d.mapTransform))}function a(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function l(d,m,T,A){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*T,d.scale.value=A*.5,m.map&&(d.map.value=m.map,t(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function c(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,t(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function u(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function h(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function f(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function p(d,m,T){d.ior.value=m.ior,m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Zt&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=T.texture,d.transmissionSamplerSize.value.set(T.width,T.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,m){m.matcap&&(d.matcap.value=m.matcap)}function x(d,m){let T=e.get(m).light;d.referencePosition.value.setFromMatrixPosition(T.matrixWorld),d.nearDistance.value=T.shadow.camera.near,d.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function wx(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,A){let v=A.program;n.uniformBlockBinding(T,v)}function c(T,A){let v=r[T.id];v===void 0&&(g(T),v=u(T),r[T.id]=v,T.addEventListener("dispose",d));let M=A.program;n.updateUBOMapping(T,M);let E=e.render.frame;s[T.id]!==E&&(f(T),s[T.id]=E)}function u(T){let A=h();T.__bindingPointIndex=A;let v=i.createBuffer(),M=T.__size,E=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,M,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,v),v}function h(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(T){let A=r[T.id],v=T.uniforms,M=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let E=0,C=v.length;E<C;E++){let R=Array.isArray(v[E])?v[E]:[v[E]];for(let y=0,_=R.length;y<_;y++){let w=R[y];if(p(w,E,y,M)===!0){let P=w.__offset,U=Array.isArray(w.value)?w.value:[w.value],z=0;for(let Y=0;Y<U.length;Y++){let W=U[Y],Z=x(W);typeof W=="number"||typeof W=="boolean"?(w.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,P+z,w.__data)):W.isMatrix3?(w.__data[0]=W.elements[0],w.__data[1]=W.elements[1],w.__data[2]=W.elements[2],w.__data[3]=0,w.__data[4]=W.elements[3],w.__data[5]=W.elements[4],w.__data[6]=W.elements[5],w.__data[7]=0,w.__data[8]=W.elements[6],w.__data[9]=W.elements[7],w.__data[10]=W.elements[8],w.__data[11]=0):(W.toArray(w.__data,z),z+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(T,A,v,M){let E=T.value,C=A+"_"+v;if(M[C]===void 0)return typeof E=="number"||typeof E=="boolean"?M[C]=E:M[C]=E.clone(),!0;{let R=M[C];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return M[C]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function g(T){let A=T.uniforms,v=0,M=16;for(let C=0,R=A.length;C<R;C++){let y=Array.isArray(A[C])?A[C]:[A[C]];for(let _=0,w=y.length;_<w;_++){let P=y[_],U=Array.isArray(P.value)?P.value:[P.value];for(let z=0,Y=U.length;z<Y;z++){let W=U[z],Z=x(W),G=v%M,se=G%Z.boundary,re=G+se;v+=se,re!==0&&M-re<Z.storage&&(v+=M-re),P.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=v,v+=Z.storage}}}let E=v%M;return E>0&&(v+=M-E),T.__size=v,T.__cache={},this}function x(T){let A={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(A.boundary=4,A.storage=4):T.isVector2?(A.boundary=8,A.storage=8):T.isVector3||T.isColor?(A.boundary=16,A.storage=12):T.isVector4?(A.boundary=16,A.storage=16):T.isMatrix3?(A.boundary=48,A.storage=48):T.isMatrix4?(A.boundary=64,A.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),A}function d(T){let A=T.target;A.removeEventListener("dispose",d);let v=o.indexOf(A.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(r[A.id]),delete r[A.id],delete s[A.id]}function m(){for(let T in r)i.deleteBuffer(r[T]);o=[],r={},s={}}return{bind:l,update:c,dispose:m}}var tl=class{constructor(e={}){let{canvas:t=qu(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),x=new Int32Array(4),d=null,m=null,T=[],A=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=xn,this.toneMapping=mi,this.toneMappingExposure=1;let v=this,M=!1,E=0,C=0,R=null,y=-1,_=null,w=new Tt,P=new Tt,U=null,z=new Je(0),Y=0,W=t.width,Z=t.height,G=1,se=null,re=null,xe=new Tt(0,0,W,Z),le=new Tt(0,0,W,Z),Be=!1,X=new As,te=!1,ve=!1;this.transmissionResolutionScale=1;let ce=new _t,Le=new _t,Ne=new B,Ze=new Tt,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function Pt(){return R===null?G:1}let L=n;function vn(S,N){return t.getContext(S,N)}try{let S={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"172"}`),t.addEventListener("webglcontextlost",K,!1),t.addEventListener("webglcontextrestored",ge,!1),t.addEventListener("webglcontextcreationerror",me,!1),L===null){let N="webgl2";if(L=vn(N,S),L===null)throw vn(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let et,tt,Ee,St,Ae,I,b,k,$,Q,J,Te,pe,ye,st,ie,Me,Ue,Fe,be,nt,Ge,vt,D;function ue(){et=new V0(L),et.init(),Ge=new _x(L,et),tt=new N0(L,et,e,Ge),Ee=new gx(L,et),tt.reverseDepthBuffer&&f&&Ee.buffers.depth.setReversed(!0),St=new W0(L),Ae=new ix,I=new xx(L,et,Ee,Ae,tt,Ge,St),b=new O0(v),k=new k0(v),$=new Kd(L),vt=new D0(L,$),Q=new H0(L,$,St,vt),J=new q0(L,Q,$,St),Fe=new X0(L,tt,I),ie=new F0(Ae),Te=new nx(v,b,k,et,tt,vt,ie),pe=new Sx(v,Ae),ye=new sx,st=new ux(et),Ue=new L0(v,b,k,Ee,J,p,l),Me=new px(v,J,tt),D=new wx(L,St,tt,Ee),be=new U0(L,et,St),nt=new G0(L,et,St),St.programs=Te.programs,v.capabilities=tt,v.extensions=et,v.properties=Ae,v.renderLists=ye,v.shadowMap=Me,v.state=Ee,v.info=St}ue();let q=new Gc(v,L);this.xr=q,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let S=et.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=et.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(S){S!==void 0&&(G=S,this.setSize(W,Z,!1))},this.getSize=function(S){return S.set(W,Z)},this.setSize=function(S,N,V=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=S,Z=N,t.width=Math.floor(S*G),t.height=Math.floor(N*G),V===!0&&(t.style.width=S+"px",t.style.height=N+"px"),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(W*G,Z*G).floor()},this.setDrawingBufferSize=function(S,N,V){W=S,Z=N,G=V,t.width=Math.floor(S*V),t.height=Math.floor(N*V),this.setViewport(0,0,S,N)},this.getCurrentViewport=function(S){return S.copy(w)},this.getViewport=function(S){return S.copy(xe)},this.setViewport=function(S,N,V,H){S.isVector4?xe.set(S.x,S.y,S.z,S.w):xe.set(S,N,V,H),Ee.viewport(w.copy(xe).multiplyScalar(G).round())},this.getScissor=function(S){return S.copy(le)},this.setScissor=function(S,N,V,H){S.isVector4?le.set(S.x,S.y,S.z,S.w):le.set(S,N,V,H),Ee.scissor(P.copy(le).multiplyScalar(G).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(S){Ee.setScissorTest(Be=S)},this.setOpaqueSort=function(S){se=S},this.setTransparentSort=function(S){re=S},this.getClearColor=function(S){return S.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor.apply(Ue,arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha.apply(Ue,arguments)},this.clear=function(S=!0,N=!0,V=!0){let H=0;if(S){let O=!1;if(R!==null){let ee=R.texture.format;O=ee===Sa||ee===ba||ee===Ma}if(O){let ee=R.texture.type,fe=ee===Yn||ee===ki||ee===zi||ee===ur||ee===ya||ee===va,_e=Ue.getClearColor(),Se=Ue.getClearAlpha(),Oe=_e.r,ze=_e.g,Re=_e.b;fe?(g[0]=Oe,g[1]=ze,g[2]=Re,g[3]=Se,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=Oe,x[1]=ze,x[2]=Re,x[3]=Se,L.clearBufferiv(L.COLOR,0,x))}else H|=L.COLOR_BUFFER_BIT}N&&(H|=L.DEPTH_BUFFER_BIT),V&&(H|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",K,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",me,!1),Ue.dispose(),ye.dispose(),st.dispose(),Ae.dispose(),b.dispose(),k.dispose(),J.dispose(),vt.dispose(),D.dispose(),Te.dispose(),q.dispose(),q.removeEventListener("sessionstart",Ah),q.removeEventListener("sessionend",Eh),Yi.stop()};function K(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function ge(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let S=St.autoReset,N=Me.enabled,V=Me.autoUpdate,H=Me.needsUpdate,O=Me.type;ue(),St.autoReset=S,Me.enabled=N,Me.autoUpdate=V,Me.needsUpdate=H,Me.type=O}function me(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Ve(S){let N=S.target;N.removeEventListener("dispose",Ve),Ct(N)}function Ct(S){$t(S),Ae.remove(S)}function $t(S){let N=Ae.get(S).programs;N!==void 0&&(N.forEach(function(V){Te.releaseProgram(V)}),S.isShaderMaterial&&Te.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,V,H,O,ee){N===null&&(N=bt);let fe=O.isMesh&&O.matrixWorld.determinant()<0,_e=ld(S,N,V,H,O);Ee.setMaterial(H,fe);let Se=V.index,Oe=1;if(H.wireframe===!0){if(Se=Q.getWireframeAttribute(V),Se===void 0)return;Oe=2}let ze=V.drawRange,Re=V.attributes.position,ot=ze.start*Oe,ut=(ze.start+ze.count)*Oe;ee!==null&&(ot=Math.max(ot,ee.start*Oe),ut=Math.min(ut,(ee.start+ee.count)*Oe)),Se!==null?(ot=Math.max(ot,0),ut=Math.min(ut,Se.count)):Re!=null&&(ot=Math.max(ot,0),ut=Math.min(ut,Re.count));let Nt=ut-ot;if(Nt<0||Nt===1/0)return;vt.setup(O,H,_e,V,Se);let Rt,ht=be;if(Se!==null&&(Rt=$.get(Se),ht=nt,ht.setIndex(Rt)),O.isMesh)H.wireframe===!0?(Ee.setLineWidth(H.wireframeLinewidth*Pt()),ht.setMode(L.LINES)):ht.setMode(L.TRIANGLES);else if(O.isLine){let Pe=H.linewidth;Pe===void 0&&(Pe=1),Ee.setLineWidth(Pe*Pt()),O.isLineSegments?ht.setMode(L.LINES):O.isLineLoop?ht.setMode(L.LINE_LOOP):ht.setMode(L.LINE_STRIP)}else O.isPoints?ht.setMode(L.POINTS):O.isSprite&&ht.setMode(L.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)ht.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))ht.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Pe=O._multiDrawStarts,qt=O._multiDrawCounts,ft=O._multiDrawCount,Fn=Se?$.get(Se).bytesPerElement:1,Sr=Ae.get(H).currentProgram.getUniforms();for(let pn=0;pn<ft;pn++)Sr.setValue(L,"_gl_DrawID",pn),ht.render(Pe[pn]/Fn,qt[pn])}else if(O.isInstancedMesh)ht.renderInstances(ot,Nt,O.count);else if(V.isInstancedBufferGeometry){let Pe=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,qt=Math.min(V.instanceCount,Pe);ht.renderInstances(ot,Nt,qt)}else ht.render(ot,Nt)};function mt(S,N,V){S.transparent===!0&&S.side===hn&&S.forceSinglePass===!1?(S.side=Zt,S.needsUpdate=!0,ao(S,N,V),S.side=ci,S.needsUpdate=!0,ao(S,N,V),S.side=hn):ao(S,N,V)}this.compile=function(S,N,V=null){V===null&&(V=S),m=st.get(V),m.init(N),A.push(m),V.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),S!==V&&S.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),m.setupLights();let H=new Set;return S.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let ee=O.material;if(ee)if(Array.isArray(ee))for(let fe=0;fe<ee.length;fe++){let _e=ee[fe];mt(_e,V,O),H.add(_e)}else mt(ee,V,O),H.add(ee)}),A.pop(),m=null,H},this.compileAsync=function(S,N,V=null){let H=this.compile(S,N,V);return new Promise(O=>{function ee(){if(H.forEach(function(fe){Ae.get(fe).currentProgram.isReady()&&H.delete(fe)}),H.size===0){O(S);return}setTimeout(ee,10)}et.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let Nn=null;function ni(S){Nn&&Nn(S)}function Ah(){Yi.stop()}function Eh(){Yi.start()}let Yi=new bf;Yi.setAnimationLoop(ni),typeof self<"u"&&Yi.setContext(self),this.setAnimationLoop=function(S){Nn=S,q.setAnimationLoop(S),S===null?Yi.stop():Yi.start()},q.addEventListener("sessionstart",Ah),q.addEventListener("sessionend",Eh),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(N),N=q.getCamera()),S.isScene===!0&&S.onBeforeRender(v,S,N,R),m=st.get(S,A.length),m.init(N),A.push(m),Le.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),X.setFromProjectionMatrix(Le),ve=this.localClippingEnabled,te=ie.init(this.clippingPlanes,ve),d=ye.get(S,T.length),d.init(),T.push(d),q.enabled===!0&&q.isPresenting===!0){let ee=v.xr.getDepthSensingMesh();ee!==null&&wl(ee,N,-1/0,v.sortObjects)}wl(S,N,0,v.sortObjects),d.finish(),v.sortObjects===!0&&d.sort(se,re),rt=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,rt&&Ue.addToRenderList(d,S),this.info.render.frame++,te===!0&&ie.beginShadows();let V=m.state.shadowsArray;Me.render(V,S,N),te===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=d.opaque,O=d.transmissive;if(m.setupLights(),N.isArrayCamera){let ee=N.cameras;if(O.length>0)for(let fe=0,_e=ee.length;fe<_e;fe++){let Se=ee[fe];Rh(H,O,S,Se)}rt&&Ue.render(S);for(let fe=0,_e=ee.length;fe<_e;fe++){let Se=ee[fe];Ch(d,S,Se,Se.viewport)}}else O.length>0&&Rh(H,O,S,N),rt&&Ue.render(S),Ch(d,S,N);R!==null&&C===0&&(I.updateMultisampleRenderTarget(R),I.updateRenderTargetMipmap(R)),S.isScene===!0&&S.onAfterRender(v,S,N),vt.resetDefaultState(),y=-1,_=null,A.pop(),A.length>0?(m=A[A.length-1],te===!0&&ie.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,T.pop(),T.length>0?d=T[T.length-1]:d=null};function wl(S,N,V,H){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)V=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)m.pushLight(S),S.castShadow&&m.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||X.intersectsSprite(S)){H&&Ze.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Le);let fe=J.update(S),_e=S.material;_e.visible&&d.push(S,fe,_e,V,Ze.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||X.intersectsObject(S))){let fe=J.update(S),_e=S.material;if(H&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ze.copy(S.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Ze.copy(fe.boundingSphere.center)),Ze.applyMatrix4(S.matrixWorld).applyMatrix4(Le)),Array.isArray(_e)){let Se=fe.groups;for(let Oe=0,ze=Se.length;Oe<ze;Oe++){let Re=Se[Oe],ot=_e[Re.materialIndex];ot&&ot.visible&&d.push(S,fe,ot,V,Ze.z,Re)}}else _e.visible&&d.push(S,fe,_e,V,Ze.z,null)}}let ee=S.children;for(let fe=0,_e=ee.length;fe<_e;fe++)wl(ee[fe],N,V,H)}function Ch(S,N,V,H){let O=S.opaque,ee=S.transmissive,fe=S.transparent;m.setupLightsView(V),te===!0&&ie.setGlobalState(v.clippingPlanes,V),H&&Ee.viewport(w.copy(H)),O.length>0&&oo(O,N,V),ee.length>0&&oo(ee,N,V),fe.length>0&&oo(fe,N,V),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function Rh(S,N,V,H){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[H.id]===void 0&&(m.state.transmissionRenderTarget[H.id]=new ln(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?Vi:Yn,minFilter:Bi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace}));let ee=m.state.transmissionRenderTarget[H.id],fe=H.viewport||w;ee.setSize(fe.z*v.transmissionResolutionScale,fe.w*v.transmissionResolutionScale);let _e=v.getRenderTarget();v.setRenderTarget(ee),v.getClearColor(z),Y=v.getClearAlpha(),Y<1&&v.setClearColor(16777215,.5),v.clear(),rt&&Ue.render(V);let Se=v.toneMapping;v.toneMapping=mi;let Oe=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),m.setupLightsView(H),te===!0&&ie.setGlobalState(v.clippingPlanes,H),oo(S,V,H),I.updateMultisampleRenderTarget(ee),I.updateRenderTargetMipmap(ee),et.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let Re=0,ot=N.length;Re<ot;Re++){let ut=N[Re],Nt=ut.object,Rt=ut.geometry,ht=ut.material,Pe=ut.group;if(ht.side===hn&&Nt.layers.test(H.layers)){let qt=ht.side;ht.side=Zt,ht.needsUpdate=!0,Ih(Nt,V,H,Rt,ht,Pe),ht.side=qt,ht.needsUpdate=!0,ze=!0}}ze===!0&&(I.updateMultisampleRenderTarget(ee),I.updateRenderTargetMipmap(ee))}v.setRenderTarget(_e),v.setClearColor(z,Y),Oe!==void 0&&(H.viewport=Oe),v.toneMapping=Se}function oo(S,N,V){let H=N.isScene===!0?N.overrideMaterial:null;for(let O=0,ee=S.length;O<ee;O++){let fe=S[O],_e=fe.object,Se=fe.geometry,Oe=H===null?fe.material:H,ze=fe.group;_e.layers.test(V.layers)&&Ih(_e,N,V,Se,Oe,ze)}}function Ih(S,N,V,H,O,ee){S.onBeforeRender(v,N,V,H,O,ee),S.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),O.onBeforeRender(v,N,V,H,S,ee),O.transparent===!0&&O.side===hn&&O.forceSinglePass===!1?(O.side=Zt,O.needsUpdate=!0,v.renderBufferDirect(V,N,H,O,S,ee),O.side=ci,O.needsUpdate=!0,v.renderBufferDirect(V,N,H,O,S,ee),O.side=hn):v.renderBufferDirect(V,N,H,O,S,ee),S.onAfterRender(v,N,V,H,O,ee)}function ao(S,N,V){N.isScene!==!0&&(N=bt);let H=Ae.get(S),O=m.state.lights,ee=m.state.shadowsArray,fe=O.state.version,_e=Te.getParameters(S,O.state,ee,N,V),Se=Te.getProgramCacheKey(_e),Oe=H.programs;H.environment=S.isMeshStandardMaterial?N.environment:null,H.fog=N.fog,H.envMap=(S.isMeshStandardMaterial?k:b).get(S.envMap||H.environment),H.envMapRotation=H.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,Oe===void 0&&(S.addEventListener("dispose",Ve),Oe=new Map,H.programs=Oe);let ze=Oe.get(Se);if(ze!==void 0){if(H.currentProgram===ze&&H.lightsStateVersion===fe)return Lh(S,_e),ze}else _e.uniforms=Te.getUniforms(S),S.onBeforeCompile(_e,v),ze=Te.acquireProgram(_e,Se),Oe.set(Se,ze),H.uniforms=_e.uniforms;let Re=H.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Re.clippingPlanes=ie.uniform),Lh(S,_e),H.needsLights=hd(S),H.lightsStateVersion=fe,H.needsLights&&(Re.ambientLightColor.value=O.state.ambient,Re.lightProbe.value=O.state.probe,Re.directionalLights.value=O.state.directional,Re.directionalLightShadows.value=O.state.directionalShadow,Re.spotLights.value=O.state.spot,Re.spotLightShadows.value=O.state.spotShadow,Re.rectAreaLights.value=O.state.rectArea,Re.ltc_1.value=O.state.rectAreaLTC1,Re.ltc_2.value=O.state.rectAreaLTC2,Re.pointLights.value=O.state.point,Re.pointLightShadows.value=O.state.pointShadow,Re.hemisphereLights.value=O.state.hemi,Re.directionalShadowMap.value=O.state.directionalShadowMap,Re.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Re.spotShadowMap.value=O.state.spotShadowMap,Re.spotLightMatrix.value=O.state.spotLightMatrix,Re.spotLightMap.value=O.state.spotLightMap,Re.pointShadowMap.value=O.state.pointShadowMap,Re.pointShadowMatrix.value=O.state.pointShadowMatrix),H.currentProgram=ze,H.uniformsList=null,ze}function Ph(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=Yr.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function Lh(S,N){let V=Ae.get(S);V.outputColorSpace=N.outputColorSpace,V.batching=N.batching,V.batchingColor=N.batchingColor,V.instancing=N.instancing,V.instancingColor=N.instancingColor,V.instancingMorph=N.instancingMorph,V.skinning=N.skinning,V.morphTargets=N.morphTargets,V.morphNormals=N.morphNormals,V.morphColors=N.morphColors,V.morphTargetsCount=N.morphTargetsCount,V.numClippingPlanes=N.numClippingPlanes,V.numIntersection=N.numClipIntersection,V.vertexAlphas=N.vertexAlphas,V.vertexTangents=N.vertexTangents,V.toneMapping=N.toneMapping}function ld(S,N,V,H,O){N.isScene!==!0&&(N=bt),I.resetTextureUnits();let ee=N.fog,fe=H.isMeshStandardMaterial?N.environment:null,_e=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:sr,Se=(H.isMeshStandardMaterial?k:b).get(H.envMap||fe),Oe=H.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,ze=!!V.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Re=!!V.morphAttributes.position,ot=!!V.morphAttributes.normal,ut=!!V.morphAttributes.color,Nt=mi;H.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Nt=v.toneMapping);let Rt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ht=Rt!==void 0?Rt.length:0,Pe=Ae.get(H),qt=m.state.lights;if(te===!0&&(ve===!0||S!==_)){let tn=S===_&&H.id===y;ie.setState(H,S,tn)}let ft=!1;H.version===Pe.__version?(Pe.needsLights&&Pe.lightsStateVersion!==qt.state.version||Pe.outputColorSpace!==_e||O.isBatchedMesh&&Pe.batching===!1||!O.isBatchedMesh&&Pe.batching===!0||O.isBatchedMesh&&Pe.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Pe.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Pe.instancing===!1||!O.isInstancedMesh&&Pe.instancing===!0||O.isSkinnedMesh&&Pe.skinning===!1||!O.isSkinnedMesh&&Pe.skinning===!0||O.isInstancedMesh&&Pe.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Pe.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Pe.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Pe.instancingMorph===!1&&O.morphTexture!==null||Pe.envMap!==Se||H.fog===!0&&Pe.fog!==ee||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==ie.numPlanes||Pe.numIntersection!==ie.numIntersection)||Pe.vertexAlphas!==Oe||Pe.vertexTangents!==ze||Pe.morphTargets!==Re||Pe.morphNormals!==ot||Pe.morphColors!==ut||Pe.toneMapping!==Nt||Pe.morphTargetsCount!==ht)&&(ft=!0):(ft=!0,Pe.__version=H.version);let Fn=Pe.currentProgram;ft===!0&&(Fn=ao(H,N,O));let Sr=!1,pn=!1,os=!1,Et=Fn.getUniforms(),Mn=Pe.uniforms;if(Ee.useProgram(Fn.program)&&(Sr=!0,pn=!0,os=!0),H.id!==y&&(y=H.id,pn=!0),Sr||_!==S){Ee.buffers.depth.getReversed()?(ce.copy(S.projectionMatrix),Zu(ce),Ju(ce),Et.setValue(L,"projectionMatrix",ce)):Et.setValue(L,"projectionMatrix",S.projectionMatrix),Et.setValue(L,"viewMatrix",S.matrixWorldInverse);let sn=Et.map.cameraPosition;sn!==void 0&&sn.setValue(L,Ne.setFromMatrixPosition(S.matrixWorld)),tt.logarithmicDepthBuffer&&Et.setValue(L,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Et.setValue(L,"isOrthographic",S.isOrthographicCamera===!0),_!==S&&(_=S,pn=!0,os=!0)}if(O.isSkinnedMesh){Et.setOptional(L,O,"bindMatrix"),Et.setOptional(L,O,"bindMatrixInverse");let tn=O.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),Et.setValue(L,"boneTexture",tn.boneTexture,I))}O.isBatchedMesh&&(Et.setOptional(L,O,"batchingTexture"),Et.setValue(L,"batchingTexture",O._matricesTexture,I),Et.setOptional(L,O,"batchingIdTexture"),Et.setValue(L,"batchingIdTexture",O._indirectTexture,I),Et.setOptional(L,O,"batchingColorTexture"),O._colorsTexture!==null&&Et.setValue(L,"batchingColorTexture",O._colorsTexture,I));let bn=V.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&Fe.update(O,V,Fn),(pn||Pe.receiveShadow!==O.receiveShadow)&&(Pe.receiveShadow=O.receiveShadow,Et.setValue(L,"receiveShadow",O.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Mn.envMap.value=Se,Mn.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&N.environment!==null&&(Mn.envMapIntensity.value=N.environmentIntensity),pn&&(Et.setValue(L,"toneMappingExposure",v.toneMappingExposure),Pe.needsLights&&cd(Mn,os),ee&&H.fog===!0&&pe.refreshFogUniforms(Mn,ee),pe.refreshMaterialUniforms(Mn,H,G,Z,m.state.transmissionRenderTarget[S.id]),Yr.upload(L,Ph(Pe),Mn,I)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Yr.upload(L,Ph(Pe),Mn,I),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Et.setValue(L,"center",O.center),Et.setValue(L,"modelViewMatrix",O.modelViewMatrix),Et.setValue(L,"normalMatrix",O.normalMatrix),Et.setValue(L,"modelMatrix",O.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let tn=H.uniformsGroups;for(let sn=0,Tl=tn.length;sn<Tl;sn++){let Zi=tn[sn];D.update(Zi,Fn),D.bind(Zi,Fn)}}return Fn}function cd(S,N){S.ambientLightColor.needsUpdate=N,S.lightProbe.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function hd(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(S,N,V){Ae.get(S.texture).__webglTexture=N,Ae.get(S.depthTexture).__webglTexture=V;let H=Ae.get(S);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=V===void 0,H.__autoAllocateDepthBuffer||et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,N){let V=Ae.get(S);V.__webglFramebuffer=N,V.__useDefaultFramebuffer=N===void 0};let ud=L.createFramebuffer();this.setRenderTarget=function(S,N=0,V=0){R=S,E=N,C=V;let H=!0,O=null,ee=!1,fe=!1;if(S){let Se=Ae.get(S);if(Se.__useDefaultFramebuffer!==void 0)Ee.bindFramebuffer(L.FRAMEBUFFER,null),H=!1;else if(Se.__webglFramebuffer===void 0)I.setupRenderTarget(S);else if(Se.__hasExternalTextures)I.rebindTextures(S,Ae.get(S.texture).__webglTexture,Ae.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Re=S.depthTexture;if(Se.__boundDepthTexture!==Re){if(Re!==null&&Ae.has(Re)&&(S.width!==Re.image.width||S.height!==Re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(S)}}let Oe=S.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(fe=!0);let ze=Ae.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(ze[N])?O=ze[N][V]:O=ze[N],ee=!0):S.samples>0&&I.useMultisampledRTT(S)===!1?O=Ae.get(S).__webglMultisampledFramebuffer:Array.isArray(ze)?O=ze[V]:O=ze,w.copy(S.viewport),P.copy(S.scissor),U=S.scissorTest}else w.copy(xe).multiplyScalar(G).floor(),P.copy(le).multiplyScalar(G).floor(),U=Be;if(V!==0&&(O=ud),Ee.bindFramebuffer(L.FRAMEBUFFER,O)&&H&&Ee.drawBuffers(S,O),Ee.viewport(w),Ee.scissor(P),Ee.setScissorTest(U),ee){let Se=Ae.get(S.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+N,Se.__webglTexture,V)}else if(fe){let Se=Ae.get(S.texture),Oe=N;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Se.__webglTexture,V,Oe)}else if(S!==null&&V!==0){let Se=Ae.get(S.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Se.__webglTexture,V)}y=-1},this.readRenderTargetPixels=function(S,N,V,H,O,ee,fe){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Ae.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&fe!==void 0&&(_e=_e[fe]),_e){Ee.bindFramebuffer(L.FRAMEBUFFER,_e);try{let Se=S.texture,Oe=Se.format,ze=Se.type;if(!tt.textureFormatReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!tt.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-H&&V>=0&&V<=S.height-O&&L.readPixels(N,V,H,O,Ge.convert(Oe),Ge.convert(ze),ee)}finally{let Se=R!==null?Ae.get(R).__webglFramebuffer:null;Ee.bindFramebuffer(L.FRAMEBUFFER,Se)}}},this.readRenderTargetPixelsAsync=async function(S,N,V,H,O,ee,fe){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Ae.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&fe!==void 0&&(_e=_e[fe]),_e){let Se=S.texture,Oe=Se.format,ze=Se.type;if(!tt.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!tt.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=S.width-H&&V>=0&&V<=S.height-O){Ee.bindFramebuffer(L.FRAMEBUFFER,_e);let Re=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Re),L.bufferData(L.PIXEL_PACK_BUFFER,ee.byteLength,L.STREAM_READ),L.readPixels(N,V,H,O,Ge.convert(Oe),Ge.convert(ze),0);let ot=R!==null?Ae.get(R).__webglFramebuffer:null;Ee.bindFramebuffer(L.FRAMEBUFFER,ot);let ut=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Yu(L,ut,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Re),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ee),L.deleteBuffer(Re),L.deleteSync(ut),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,N=null,V=0){S.isTexture!==!0&&(fr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,S=arguments[1]);let H=Math.pow(2,-V),O=Math.floor(S.image.width*H),ee=Math.floor(S.image.height*H),fe=N!==null?N.x:0,_e=N!==null?N.y:0;I.setTexture2D(S,0),L.copyTexSubImage2D(L.TEXTURE_2D,V,0,0,fe,_e,O,ee),Ee.unbindTexture()};let fd=L.createFramebuffer(),dd=L.createFramebuffer();this.copyTextureToTexture=function(S,N,V=null,H=null,O=0,ee=null){S.isTexture!==!0&&(fr("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,S=arguments[1],N=arguments[2],ee=arguments[3]||0,V=null),ee===null&&(O!==0?(fr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ee=O,O=0):ee=0);let fe,_e,Se,Oe,ze,Re,ot,ut,Nt,Rt=S.isCompressedTexture?S.mipmaps[ee]:S.image;if(V!==null)fe=V.max.x-V.min.x,_e=V.max.y-V.min.y,Se=V.isBox3?V.max.z-V.min.z:1,Oe=V.min.x,ze=V.min.y,Re=V.isBox3?V.min.z:0;else{let bn=Math.pow(2,-O);fe=Math.floor(Rt.width*bn),_e=Math.floor(Rt.height*bn),S.isDataArrayTexture?Se=Rt.depth:S.isData3DTexture?Se=Math.floor(Rt.depth*bn):Se=1,Oe=0,ze=0,Re=0}H!==null?(ot=H.x,ut=H.y,Nt=H.z):(ot=0,ut=0,Nt=0);let ht=Ge.convert(N.format),Pe=Ge.convert(N.type),qt;N.isData3DTexture?(I.setTexture3D(N,0),qt=L.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(I.setTexture2DArray(N,0),qt=L.TEXTURE_2D_ARRAY):(I.setTexture2D(N,0),qt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,N.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,N.unpackAlignment);let ft=L.getParameter(L.UNPACK_ROW_LENGTH),Fn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Sr=L.getParameter(L.UNPACK_SKIP_PIXELS),pn=L.getParameter(L.UNPACK_SKIP_ROWS),os=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Rt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Rt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Oe),L.pixelStorei(L.UNPACK_SKIP_ROWS,ze),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Re);let Et=S.isDataArrayTexture||S.isData3DTexture,Mn=N.isDataArrayTexture||N.isData3DTexture;if(S.isDepthTexture){let bn=Ae.get(S),tn=Ae.get(N),sn=Ae.get(bn.__renderTarget),Tl=Ae.get(tn.__renderTarget);Ee.bindFramebuffer(L.READ_FRAMEBUFFER,sn.__webglFramebuffer),Ee.bindFramebuffer(L.DRAW_FRAMEBUFFER,Tl.__webglFramebuffer);for(let Zi=0;Zi<Se;Zi++)Et&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ae.get(S).__webglTexture,O,Re+Zi),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ae.get(N).__webglTexture,ee,Nt+Zi)),L.blitFramebuffer(Oe,ze,fe,_e,ot,ut,fe,_e,L.DEPTH_BUFFER_BIT,L.NEAREST);Ee.bindFramebuffer(L.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(O!==0||S.isRenderTargetTexture||Ae.has(S)){let bn=Ae.get(S),tn=Ae.get(N);Ee.bindFramebuffer(L.READ_FRAMEBUFFER,fd),Ee.bindFramebuffer(L.DRAW_FRAMEBUFFER,dd);for(let sn=0;sn<Se;sn++)Et?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,bn.__webglTexture,O,Re+sn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,bn.__webglTexture,O),Mn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,tn.__webglTexture,ee,Nt+sn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,tn.__webglTexture,ee),O!==0?L.blitFramebuffer(Oe,ze,fe,_e,ot,ut,fe,_e,L.COLOR_BUFFER_BIT,L.NEAREST):Mn?L.copyTexSubImage3D(qt,ee,ot,ut,Nt+sn,Oe,ze,fe,_e):L.copyTexSubImage2D(qt,ee,ot,ut,Oe,ze,fe,_e);Ee.bindFramebuffer(L.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Mn?S.isDataTexture||S.isData3DTexture?L.texSubImage3D(qt,ee,ot,ut,Nt,fe,_e,Se,ht,Pe,Rt.data):N.isCompressedArrayTexture?L.compressedTexSubImage3D(qt,ee,ot,ut,Nt,fe,_e,Se,ht,Rt.data):L.texSubImage3D(qt,ee,ot,ut,Nt,fe,_e,Se,ht,Pe,Rt):S.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ee,ot,ut,fe,_e,ht,Pe,Rt.data):S.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ee,ot,ut,Rt.width,Rt.height,ht,Rt.data):L.texSubImage2D(L.TEXTURE_2D,ee,ot,ut,fe,_e,ht,Pe,Rt);L.pixelStorei(L.UNPACK_ROW_LENGTH,ft),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Fn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Sr),L.pixelStorei(L.UNPACK_SKIP_ROWS,pn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,os),ee===0&&N.generateMipmaps&&L.generateMipmap(qt),Ee.unbindTexture()},this.copyTextureToTexture3D=function(S,N,V=null,H=null,O=0){return S.isTexture!==!0&&(fr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,H=arguments[1]||null,S=arguments[2],N=arguments[3],O=arguments[4]||0),fr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,N,V,H,O)},this.initRenderTarget=function(S){Ae.get(S).__webglFramebuffer===void 0&&I.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?I.setTextureCube(S,0):S.isData3DTexture?I.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?I.setTexture2DArray(S,0):I.setTexture2D(S,0),Ee.unbindTexture()},this.resetState=function(){E=0,C=0,R=null,Ee.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};var Xs=new B;function Rn(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;Xs.copy(e),Xs[n]=0,Xs.normalize();let c=.5*o/(o+a),u=1-Xs.angleTo(i)/l;return Math.sign(Xs[t])===1?u*c:a/(o+a)+c+c*(1-u)}var il=class extends Xn{constructor(e=1,t=1,n=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,t/2,n/2,s),super(1,1,1,r,r,r),r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new B,l=new B,c=new B(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,g=new B,x=.5/r;for(let d=0,m=0;d<u.length;d+=3,m+=2)switch(a.fromArray(u,d),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),u[d+0]=c.x*Math.sign(a.x)+l.x*s,u[d+1]=c.y*Math.sign(a.y)+l.y*s,u[d+2]=c.z*Math.sign(a.z)+l.z*s,h[d+0]=l.x,h[d+1]=l.y,h[d+2]=l.z,Math.floor(d/p)){case 0:g.set(1,0,0),f[m+0]=Rn(g,l,"z","y",s,n),f[m+1]=1-Rn(g,l,"y","z",s,t);break;case 1:g.set(-1,0,0),f[m+0]=1-Rn(g,l,"z","y",s,n),f[m+1]=1-Rn(g,l,"y","z",s,t);break;case 2:g.set(0,1,0),f[m+0]=1-Rn(g,l,"x","z",s,e),f[m+1]=Rn(g,l,"z","x",s,n);break;case 3:g.set(0,-1,0),f[m+0]=1-Rn(g,l,"x","z",s,e),f[m+1]=1-Rn(g,l,"z","x",s,n);break;case 4:g.set(0,0,1),f[m+0]=1-Rn(g,l,"x","y",s,e),f[m+1]=1-Rn(g,l,"y","x",s,t);break;case 5:g.set(0,0,-1),f[m+0]=Rn(g,l,"x","y",s,e),f[m+1]=1-Rn(g,l,"y","x",s,t);break}}};function Cf(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new Lt,c=0;for(let u=0;u<i.length;++u){let h=i[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(h.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(h.morphAttributes[p])}if(e){let p;if(t)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,h=[];for(let f=0;f<i.length;++f){let p=i[f].index;for(let g=0;g<p.count;++g)h.push(p.getX(g)+u);u+=i[f].attributes.position.count}l.setIndex(h)}for(let u in s){let h=Ef(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let p=[];for(let x=0;x<o[u].length;++x)p.push(o[u][x][f]);let g=Ef(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function Ef(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new Ot(o,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let f=0,p=u.count;f<p;f++)for(let g=0;g<t;g++){let x=u.getComponent(f,g);a.setComponent(f+h,g,x)}}else o.set(u.array,l);l+=u.count*t}return r!==void 0&&(a.gpuType=r),a}var $n=(...i)=>new B(...i),ne=Math.PI,De=(i,e=0,t=0,n=0)=>{let r=new di;return i?.add(r),r.position.set(e,t,n),r},Rf=78,ae=()=>(Rf=Rf*16807%2147483647)/2147483647,it=[14068874,2],He=[9659470,2],yt=1579034,we=[10593444,8,0,.7],$e=[11635284,-1,0,.6],xt=[16773335,0],un=15129024,_n=[16766608,-1,1.6],Hi=[16720909,-1,1.8],Ys=[7626068,5],Jt=[5795451,5,.25,.9],Dt={witness:{value:null},fabric:{value:null},props:{value:null},sky:{value:null},nerve:{value:0},jaw:{value:0},alarm:{value:0},blink:{value:0},lightning:{value:0},atlas:{value:null},face:{value:null},photo:{value:null},time:{value:0},beam:{value:1},power:{value:0},shadow:{value:null},lightMatrix:{value:new _t},shade:{value:0},drive:{value:0}},If=new Yt({uniforms:Dt,side:hn,vertexShader:`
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
 light+=vec3(.48,.66,.92)*lightning*(outside?1.:.63*max(0.,1.-nearWindow*.28));
 light+=vec3(1.,.93,.78)*flash*(.38+.66*abs(dot(n,v)));
 float spec=pow(max(0.,dot(reflect(-v,n),v)),14.)*flash*.09+pow(max(0.,dot(reflect(-v,n),moon)),12.)*.19;
 vec3 rgb=base*(light+vec3(S.y))+spec*(.19+S.z)*(.5+rough);
 rgb=rgb/(1.+max(vec3(0.),rgb-.70)*.71);
 rgb*=vec3(.97,1.,1.03);
 rgb=mix(rgb,rgb*rgb*(3.-2.*rgb),.14);
 if(S.x>10.5&&S.x<11.5)rgb+=vec3(.51,.56,.58)*(1.-smoothstep(.019,.046,length(vec2(abs(U.x-.5)-.225,(U.y-.704)*1.91))))*base;
 float fog=1.-exp(-dist*(outside?.025:.009));
 fog+=outside?.14*exp(-abs(P.y-.64)*1.3)*smoothstep(1.,10.,dist):0.;
 gl_FragColor=vec4(mix(rgb,vec3(.123,.193,.236),fog),1.);
 }`.replace("texture2DGradEXT","textureGrad")});async function Pf(i){let e=new Us,t=0;await Promise.all(["atlas","photo","face","witness","fabric","props","sky"].map(async n=>{let r=await e.loadAsync("assets/"+n+".webp");r.anisotropy=2,Dt[n].value=r,i(++t/7)}))}var qs=new Map;function Zs(i,e,t,n){let[r,s=-1,o=0,a=0]=Array.isArray(t)?t:[t],l=i+"|"+[r,s,o,a,n];if(qs.has(l))return qs.get(l);let c=e();c.index&&(c=c.toNonIndexed());let u=c.attributes.position.count,h=new Float32Array(u*3),f=new Float32Array(u*3),p=c.attributes.uv,g=[r>>16,r>>8&255,r&255].map(x=>x/255);for(let x=0;x<u;x++)if(h.set(g,x*3),f.set([s,o,a],x*3),n){let d=c.attributes.normal,m=n[Math.abs(d.getX(x))>.7?2:0],T=n[Math.abs(d.getY(x))>.7?2:1];p.setXY(x,p.getX(x)*m,p.getY(x)*T)}return c.setAttribute("pigment",new Ot(h,3)),c.setAttribute("surface",new Ot(f,3)),qs.size<1600&&qs.set(l,c),c}function Jr(i,e,t,n,r){let s=new Ht(r,If);return s.position.set(e,t,n),i.add(s),s}function F(i,e,t,n,r,s,o,a,l=0,c=0){let u=c?[r/c,s/c,o/c]:null;return Jr(i,e,t,n,Zs("b"+[r,s,o,l],()=>l?new il(r,s,o,1,l):new Xn(r,s,o),a,u))}function je(i,e,t,n,r,s,o,a,l=10){return Jr(i,e,t,n,Zs("o"+[r,s,o,l],()=>new ar(1,l,Math.ceil(l*.7)).scale(r,s,o),a))}function de(i,e,t,n,r,s,o,a=r,l=10){return Jr(i,e,t,n,Zs("t"+[r,s,a,l],()=>new Is(r,a,s,l),o))}function Xe(i,e,t,n,r,s=n,o=7){let a=$n(...e),l=$n(...t),c=de(i,...a.clone().lerp(l,.5).toArray(),s,l.distanceTo(a),r,n,o);return c.quaternion.setFromUnitVectors($n(0,1,0),l.sub(a).normalize()),c}function en(i,e,t,n,r,s,o){return Jr(i,e,t,n,Zs("r"+[r,s],()=>new Ls(r,s,6,24),o))}function Mt(i,e=0){i.updateWorldMatrix(!0,!0);let t=i.matrixWorld.clone().invert(),n=new Map,r=[];i.traverse(s=>{if(s.material!==If||s.userData.baked)return;let o=new _t().multiplyMatrices(t,s.matrixWorld),a=$n().setFromMatrixPosition(o),l=e?[Math.floor(a.x/e),Math.floor((a.y+.15)/3.6),Math.floor(a.z/e)].join():"all";n.has(l)||n.set(l,[]),n.get(l).push(s.geometry.clone().applyMatrix4(o)),r.push(s)}),r.forEach(s=>s.removeFromParent()),e&&i.clear();for(let s of n.values()){let o=Jr(i,0,0,0,Cf(s));o.geometry.computeBoundingSphere(),o.userData.baked=!0}return i}function Lf(){qs.clear()}var Tx=0;function xi(i,e,t,n,r){let s=[],o=[],a=[];for(let c=0;c<=n;c++)for(let u=0;u<=t;u++){let h=u/t,f=c/n,[p,g,x,d=h,m=f]=r(h,f,u,c);if(s.push(p,g,x),o.push(d,m),u&&c){let T=c*(t+1)+u;a.push(T-t-2,T-t-1,T,T-t-2,T,T-1)}}let l=new Lt;return l.setIndex(a),l.setAttribute("position",new pt(s,3)),l.setAttribute("uv",new pt(o,2)),l.computeVertexNormals(),Jr(i,0,0,0,Zs("patch"+Tx++,()=>l,e))}var Ax=`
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
`,Df=Object.fromEntries(Ax.trim().split(`
`).map(i=>{let[e,...t]=i.split("|");return[e,t]})),qc=i=>i<5?1:i<7?2:i<8?3:i<12?4:5;var he=i=>document.getElementById(i),Ex={play:"M6 3.5 20 12 6 20.5Z",continue:"M3 11a9 9 0 1 1 2.4 7M3 4v7h7M12 7v5l3 2",settings:"M9 3l.7-1h4.6l.8 2.8 2 .9 2.7-.8 2.3 4-2 2v2.2l2 2-2.3 4-2.7-.8-2 .9-.8 2.8H9.7L9 19.2l-2-.9-2.7.8-2.3-4 2-2v-2.2l-2-2 2.3-4 2.7.8 2-.9ZM15.6 12a3.6 3.6 0 1 1-7.2 0 3.6 3.6 0 1 1 7.2 0",language:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2c-6 4-6 16 0 20 6-4 6-16 0-20",credits:"M3 5h18v14H3ZM3 9h18M3 15h18M8 5v4m0 6v4M16 5v4m0 6v4",sound:"M3 9h4l5-4v14l-5-4H3ZM16 8q4 4 0 8M19 5q7 7 0 14",mute:"M3 9h4l5-4v14l-5-4H3ZM16 9l6 6m0-6-6 6",full:"M4 10V4h6M14 4h6v6M20 14v6h-6M10 20H4v-6",phones:"M3 16v-4a9 9 0 0 1 18 0v4M3 13h4v8H5q-2 0-2-2ZM21 13h-4v8h2q2 0 2-2Z",bag:"M9 5V2h6v3M5 10q0-5 5-5h4q5 0 5 5v11H5ZM5 13h14M9 13v3",pause:"M7 5h2v14H7ZM15 5h2v14h-2Z",sprint:"M18 4a2 2 0 1 1-4 0 2 2 0 1 1 4 0M5 11l3-4h5l3 5h5M13 7l-4 7-5 6H2M10 14l6 2-1 6",crouch:"M17 5a2 2 0 1 1-4 0 2 2 0 1 1 4 0M13 9l-5 5 8 1 2 6M12 10l5 2 4-2M8 14l-3 5h6",lamp:"M6 4h12v5l-3 4v8H9v-8L6 9ZM6 8h12M12 14v2",record:"M2 6h13v12H2ZM15 10l7-4v12l-7-4Z",use:"M7 12V6a1.5 1.5 0 0 1 3 0v5-8a1.5 1.5 0 0 1 3 0v8-6a1.5 1.5 0 0 1 3 0v6-3a1.5 1.5 0 0 1 3 0v7q0 7-6 7H9L2 12q0-3 3-1l2 2Z"},Cx=i=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="'+(i==="play"?"currentColor":"none")+'" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="'+Ex[i]+'"/></svg>';function Uf(i){if(!i||!Number.isInteger(i.stage)||i.stage<0||i.stage>13||!Array.isArray(i.items)||!Array.isArray(i.notes)||i.stage>=5&&!["dining","salon"].includes(i.base))return!1;let e=i.position;return!!e&&[e.x,e.y,e.z,e.pitch,e.yaw].every(Number.isFinite)&&Math.abs(e.x)<14.71&&e.z>=-11&&e.z<=28&&e.y>=-3.61&&e.y<=7.21}function In(i){try{let e=JSON.parse(localStorage.getItem("villa5."+i));return i==="game"&&!Uf(e)?In("backup"):i==="backup"&&!Uf(e)?null:e}catch{return i==="game"?In("backup"):null}}function Kn(i,e){try{return localStorage.setItem("villa5."+i,JSON.stringify(e)),!0}catch{return!1}}var ct={lang:navigator.language.startsWith("fa")?1:0,volume:75,music:56,fx:85,quality:1,sensitivity:50,subtitles:!0,gentle:!1,mute:!1,...In("prefs")},qe=i=>Df[i]?.[ct.lang]??i;function rl(){document.documentElement.lang=ct.lang?"fa":"en";for(let i of document.querySelectorAll("[data-icon],[data-t]")){let{icon:e,t}=i.dataset;i.innerHTML=(e?Cx(e==="sound"&&ct.mute?"mute":e):"")+(t?qe(t):""),e&&i.setAttribute("aria-label",qe(t||e))}he("logo").innerHTML=ct.lang?"\u0648\u06CC\u0644\u0627\u06CC<br>\u0645\u062A\u0631\u0648\u06A9\u0647":"Abandoned<span>Villa</span>";for(let i of["panel","task","sub","notice","prompt","chapter","phones","rec"])he(i).dir=ct.lang?"rtl":"ltr"}function Yc(){he("menu").hidden=!1,he("continue").disabled=!In("game");let i=t=>{for(let n of he("options").children)n.classList.toggle("selected",t===n)},e=he("continue").disabled?he("new"):he("continue");i(e);for(let t of he("options").children)t.onmouseenter=t.onfocus=()=>{t.disabled||i(t)};he("options").onmouseleave=()=>i(e)}function fn(i,e,t){he("overlay").hidden=!1;let n=he("panel");n.innerHTML="<h2>"+qe(i)+"</h2>"+e;for(let[r,s]of t){let o=document.createElement("button");o.textContent=qe(r),o.onclick=s,r===t[0][0]&&(o.className="main"),n.append(o)}n.scrollTop=0}function Zc(i,e,t){function n(){Kn("prefs",ct),rl(),t()}if(e){fn("language","",[["English",()=>{ct.lang=0,n(),i()}],["\u0641\u0627\u0631\u0633\u06CC",()=>{ct.lang=1,n(),i()}],["back",i]]);return}let r="";for(let s of["quality","sensitivity","volume","music","fx","language","subtitles","gentle"]){let o=s==="language"?["English","\u0641\u0627\u0631\u0633\u06CC"]:s==="quality"?["low","medium","high"]:null,a=s==="language"?ct.lang:ct[s];r+="<label>"+qe(s)+(o?"<select>"+o.map((l,c)=>'<option value="'+c+'" '+(c===a?"selected":"")+">"+qe(l)+"</option>").join("")+"</select>":s==="subtitles"||s==="gentle"?'<input type="checkbox" '+(a?"checked":"")+">":'<input type="range" min="0" max="100" value="'+a+'">')+"</label>"}fn("settings",r,[["back",i]]),Array.from(he("panel").querySelectorAll("input,select")).forEach((s,o)=>{let a=["quality","sensitivity","volume","music","fx","lang","subtitles","gentle"][o];s.oninput=()=>{ct[a]=s.type==="checkbox"?s.checked:Number(s.value),n(),a==="lang"&&Zc(i,!1,t)}})}var Pn=i=>"<p>"+qe(i)+"</p>",Nf=i=>(i==="portrait"?'<img src="assets/photo.webp" alt="">':i==="plate"?'<h2 dir="ltr">\u2044\u2044\u2044\u2044\u3000 \u2044\u3000 \u2044\u2044\u2044\u2044\u2044\u2044\u2044</h2>':"")+Pn(i+"Text");function Ff(){let i=he("rain"),e=i.getContext("2d"),t=Math.random,n=Array.from({length:226},()=>[t(),t(),.12+t()*.88]),r=0;function s(o){if(requestAnimationFrame(s),he("menu").hidden||o-r<32)return;let a=Math.min(.1,(o-r)*.001);r=o;let l=innerWidth,c=innerHeight;(i.width!==l||i.height!==c)&&(i.width=l,i.height=c),e.clearRect(0,0,l,c),e.strokeStyle="#c8e3f56a",e.lineWidth=.85,e.beginPath();for(let u of n){let h=u[0]*l,f=u[1]*c;e.moveTo(h,f),e.lineTo(h-u[2]*3,f+u[2]*17),u[0]=(u[0]+1-a*u[2]*.115)%1,u[1]=(u[1]+a*u[2]*1.3)%1}e.stroke()}requestAnimationFrame(s)}var Bf={wood:[.986,2.695,4.963],stone:[.154,2.127,3.151,4.32],soil:[.21,.927,1.7,2.59,3.52,4.39,5.37],grass:[.16,.77,1.52,2.28,3.11,4.46,5.28],wet:[.65,1.49,2.34,3.31,4.17,5.07],gravel:[.245,1.21,2.15,3.095,4.13,5.115]},Rx=[...Object.keys(Bf),"hinge","iron","house","breath","ghost","night","pulse","membrane","rattle"],Qe,sl,ol,Kr,_i,$r,Qc,eh,th,nh,ih,rh,sh,oh,Jc,$c=0,Kc=0,al={},jc={},Ix=0,jn=(i,e)=>i+Math.random()*(e-i);function nn(i,e=0){let t=Qe.createGain();return t.gain.value=e,t.connect(i),t}function Ln(i,e,t=.16){i.gain.setTargetAtTime(e,Qe.currentTime,t)}function ll(){Qe&&(Ln(sl,ct.mute?0:ct.volume/100,.025),Ln(ol,ct.music/100,.035),Ln(Kr,ct.fx/100,.035))}function Of(i,e){let t=Qe.createBufferSource();t.buffer=al[i],t.loop=!0,t.connect(e),t.start()}function ah(){try{if(Qe)return Qe.resume(),Jc;Qe=new(window.AudioContext||window.webkitAudioContext),Qe.resume();let i=Qe.createDynamicsCompressor();i.threshold.value=-10,i.ratio.value=7,i.connect(Qe.destination),sl=nn(i),ol=nn(sl),Kr=nn(sl),ll(),$r=Qe.createBiquadFilter(),$r.frequency.value=18e3,$r.connect(Kr),_i=nn($r,1);let e=Qe.createConvolver(),t=Qe.createBuffer(2,Math.floor(Qe.sampleRate*1.72),Qe.sampleRate);for(let o=0;o<2;o++){let a=t.getChannelData(o);for(let l=0;l<a.length;l++){let c=l/Qe.sampleRate;a[l]=c<.025?0:jn(-1,1)*.12*Math.exp(-4.4*c)}for(let l of[.027,.046,.073,.102])a[Math.floor((l+o*.003)*Qe.sampleRate)]=.8}e.buffer=t,_i.connect(e),Qc=nn($r,.19),e.connect(Qc),nh=nn(_i),ih=nn(_i),rh=nn(Kr),sh=nn(ol),oh=nn(ol,1),eh=nn(_i),th=nn(_i);let n=Qe.createBuffer(1,Qe.sampleRate*2,Qe.sampleRate),r=n.getChannelData(0);for(let o=0;o<r.length;o++)r[o]=jn(-1,1);al.noise=n;let s=Qe.createBiquadFilter();s.frequency.value=860,s.connect(eh),Of("noise",s);for(let o of[41,82.4,124.1,164]){let a=Qe.createOscillator();a.frequency.value=o,a.type="triangle",a.connect(nn(th,40/o)),a.start()}return Jc=Promise.all(Rx.map(async o=>{try{let a=await fetch("assets/sound/"+o+".mp3");if(!a.ok)throw Error("Missing audio");let l=al[o]=await Qe.decodeAudioData(await a.arrayBuffer());if(["house","breath","night","pulse"].includes(o)){for(let c=0;c<l.numberOfChannels;c++){let u=l.getChannelData(c),h=Math.floor(.11*l.sampleRate);for(let f=0;f<h;f++)u[f]*=f/h,u[u.length-1-f]*=f/h}Of(o,{house:nh,night:ih,breath:rh,pulse:sh}[o])}}catch(a){console.warn("Audio unavailable",o,a)}})),Jc}catch(i){console.warn("Web Audio unavailable",i)}}function zf(i){if(!i||!Qe.createPanner)return _i;let e=Qe.createPanner();return e.panningModel="equalpower",e.refDistance=1.65,e.rolloffFactor=.88,e.setPosition(i.x,i.y+(i.ear||0),i.z),e.connect(_i),e}function Gt(i,e,t,n=0,r=99,s=1,o=0){let a=al[i];if(!a||a.duration<=n)return;let l=Qe.createBufferSource(),c=nn(e),u=Qe.currentTime+o,h=Math.min(r,a.duration-n)/s;l.buffer=a,l.playbackRate.value=s,c.gain.setValueAtTime(0,u),c.gain.linearRampToValueAtTime(t,u+.008),c.gain.setValueAtTime(t,u+h*.72),c.gain.linearRampToValueAtTime(0,u+h),l.connect(c),l.onended=()=>{l.disconnect(),c.disconnect()},l.start(u,n,Math.min(r,a.duration-n)),Ix++}function jr(i,e,t,n,r=0){let s=Qe.createOscillator(),o=Qe.currentTime+r,a=nn(i);s.frequency.setValueAtTime(e,o),s.frequency.exponentialRampToValueAtTime(e*.31,o+n),a.gain.setValueAtTime(1e-4,o),a.gain.linearRampToValueAtTime(t,o+.008),a.gain.exponentialRampToValueAtTime(1e-4,o+n),s.connect(a),s.start(o),s.stop(o+n)}function Qr(i,e="player",t=2.7){if(!Qe)return;let n=Uh(i),r=Bf[n],s=n+e,o=jc[s]===void 0?Math.floor(Math.random()*r.length):(jc[s]+1+Math.floor(Math.random()*(r.length-1)))%r.length;jc[s]=o;let a=zf(i),l=jn(.89,1.09)*(e==="foe"?.69:e==="friend"?.92:1),c=(t>3?1.13:t<1.6?.38:.82)*jn(.84,1.12);Gt(n,a,c*{wood:.48,grass:2.1,stone:2.6,gravel:.73,wet:1,soil:6.3}[n],r[o],n==="wood"?.96:.56,l),jr(a,e==="foe"?78:jn(106,141),c*(e==="foe"?.44:.077),.146),n==="wood"&&Math.random()<.34&&Gt("wood",a,.62,5.26,1.27,jn(.65,1.11),.097)}function Ye(i,e){if(!Qe)return;let t=zf(e),n=jn(.82,1.13);switch(i){case"hiss":Gt("ghost",t,.84,0,3.3,n);break;case"ghost":Gt("ghost",t,.79,3.2,4.2,n);break;case"snarl":Gt("rattle",t,1.07,.11,3.83,n);break;case"scream":Gt("rattle",t,1.15,4.27,4,n);break;case"inhale":Gt("breath",t,.82,jn(.12,3),2.1,.71);break;case"knock":for(let r of[0,.31,.93])Gt("wood",t,.75,.99,.49,.79,r),jr(t,134,.32,.26,r);break;case"door":case"hinge":case"creep":i!=="creep"&&Gt("hinge",t,.75,.24,.68,n),Gt("wood",t,1.2,5.22,1.46,i==="creep"?.45:n,.135),Gt("iron",t,.39,.2,1.03,i==="creep"?.43:.77,.08);break;case"iron":Gt("iron",t,.78,1.45,.95,n),Gt("iron",t,.61,.19,1.1,.69,.19);break;case"locked":Gt("iron",t,.54,1.62,.65,n),jr(t,166,.18,.11);break;case"latch":case"slam":{let r=["vault","gate"].includes(e?.id);Gt(r?"iron":"hinge",t,i==="slam"?1:.45,r?4.38:5.42,1.85,n),jr(t,117,i==="slam"?.44:.18,.42,.1);break}case"static":Gt("noise",t,.078,0,.32);break;default:Gt("hinge",t,.31,.427,.25,1.4)}}function es(i,e,t,n,r,s,{hidden:o=!1,hush:a=!1,stress:l=0}={}){if(!Qe)return;let c=["intro","ending","play","parting","attack"].includes(e),u=e==="intro"||e==="ending";t&&(Qe.listener.setPosition(t.x,t.y+1.5,t.z),Qe.listener.setOrientation(Math.sin(t.yaw),0,-Math.cos(t.yaw),0,1,0));let h=c&&!a,f=u||t?.z>9;if(Ln(_i,h?1:0,.085),Ln(Qc,f?.034:t?.y<0?.58:.26),$r.frequency.setTargetAtTime(o?620:u?2800:17400,Qe.currentTime,.12),Ln(eh,u?.14:f?.054:.014),Ln(ih,u?.68:f?1.62:.125),Ln(th,u?.088:0),Ln(nh,!u&&!r?1.3:0),Ln(rh,h?o?.31:n>3.7?.54:r?.52:l*.15:0),Ln(sh,h&&r?.47:0,.38),Ln(oh,h&&!r?.39:0,.24),!!h&&($c-=i,Kc-=i,(r||o||l>.63)&&Kc<=0&&(Kc=r?.49:o?.92:.73,jr(Kr,99,.29,.198),jr(Kr,71,.18,.166,.175)),!r&&$c<=0)){let p=u?1:jn(.79,1.13);$c=19/p+jn(7,s?14:28),Gt("membrane",oh,u?.54:1,0,19,p)}}function kf(i){let{layout:e,friend:t,echo:n,ornaments:r}=i,s,o,a,l,c,u,h,f,p,g,x,d,m,T,A=[];function v(){s=-1,o=l=h=u=g=x=m=0,c=p="",a=9,d=!1,T=!1,n.root.visible=!1,i.inGlass=!1;for(let y of r)y.seen=!1,y.mesh.rotation.y=y.initial;A=[]}v();function M(y,_){let w=_.x-y.x,P=_.z-y.z;return(Math.sin(y.yaw)*w-Math.cos(y.yaw)*P)/Math.max(.01,Math.hypot(w,P))}function E(y,_=!1){for(let w of[5.4,4.2,3.2,2.4,1.66])for(let P of[-.24,.19,0]){let U=y.yaw+P+(_?ne:0),z={x:y.x+w*Math.sin(U),z:y.z-w*Math.cos(U),y:y.y};if(!e.hit(z.x,z.z,z.y,.44)&&e.see(y,z)&&Math.abs(z.z)<8.6&&Math.abs(z.x)<11&&(Math.abs(z.z)>3||Math.abs(z.x)>3.4))return z}}function C(y,_){let w=E(_,y==="steps"||y==="breath");if(y==="door"){let P=e.doors.filter(U=>U.id==="door"&&U.block.l===Hn(_)&&!U.motion&&It(_,U)>2.7&&It(_,U)<8);if(P.length){let U=P[Math.floor(Math.random()*P.length)];Sn(U,!U.open,null,U.open?"slam":"slow",Ye)}else y="whisper"}(y==="shape"||y==="rush")&&(w?(n.root.position.set(w.x,w.y,w.z),n.root.rotation.y=Math.atan2(_.x-w.x,_.z-w.z),n.root.visible=!0,Ye(y==="shape"?"inhale":"snarl",w)):y="silence"),y==="mirror"&&(i.inGlass=!0,d=!0,Ye("hiss",_)),y==="knock"&&Ye("knock",{x:-2,y:_.y+2.9,z:_.z-1}),y==="whisper"&&Ye("hiss",{x:_.x+(Math.random()<.5?2.45:-2.45),y:_.y+1.5,z:_.z+1}),y==="breath"&&Ye("inhale",{x:_.x-.37,y:_.y+1.56,z:_.z+.18}),c=y,u=0,h=0,f=w||{x:_.x-2*Math.sin(_.yaw),y:_.y,z:_.z+2*Math.cos(_.yaw)},o={shape:1.55,silence:3.64,rush:1.82,steps:3.21,mirror:2.6,knock:1.6}[y]||2.45,a=o+9+Math.random()*17,t.root.visible&&(t.startle=y==="knock"?.4:.85)}function R(y,_,w,P,U,z,Y,W){let Z=W==="chasing"||W==="attacking";P!==s&&(P===4&&A.push("steps"),P===5&&A.push("door"),P===7&&A.push("silence"),P===9&&A.push("shape"),P===12&&A.push("rush"),A.length&&(a=3.1),s=P),l=Y<.15?l+y:0,g=z?g+y:0,z||(T=!1);let G=w.z<8.9;if((Z||!G||P===13)&&(o=0,a=Math.max(a,4)),G&&!Z&&P>=2&&P<13&&(a-=y,z&&!T&&g>3.7&&(T=!0,a=0),!d&&P>3&&Hn(w)>=0&&Hn(w)<2&&Math.abs(w.x+7.72)<1.17&&w.z>=-1.96&&w.z<1.38&&Math.cos(w.yaw)>.76?m+=y:m=0,o<=0&&(a<=0||m>.93))){let le=P<4?["knock","steps"]:["steps","door","whisper","silence","flicker","breath"];P>=5&&le.push("shape"),P>=7&&(l>2.7||U)&&le.push("rush"),l>5&&le.push("breath","steps"),le=le.filter(Be=>Be!==p),C(m>.93?"mirror":z?"steps":A.shift()||le[Math.floor(Math.random()*le.length)],w),p=c}let se=!1,re=1,xe=1;if(o>0){if(o-=y,u+=y,c==="silence"&&(se=u<2.76,!se&&!h++&&(Ye("knock",f),Ye("inhale",w))),c==="steps"&&h<4&&u>h*.614){let le=h*.186;Qr({x:f.x*(1-le)+w.x*le,z:f.z*(1-le)+w.z*le,y:w.y},"foe",2.4),h++}if(c==="flicker"||c==="silence"||c==="rush"){let le=Math.pow(Math.max(0,Math.sin(u*14.8+Math.cos(u*4))),4);xe=c==="silence"?.08:1-le,re=c==="silence"?.65:1-.63*le}if(c==="shape"||c==="rush"){let le=n.root.position;if(n.animate(_,y,0,!1,.72,c==="shape"?"observing":"stalking"),c==="rush"&&u>.77){let Be=It(le,w);Be>.83&&e.move(le,(w.x-le.x)/Be*y*5.15,(w.z-le.z)/Be*y*5.15),h++||(Ye("scream",le),xe=.07)}(M(w,le)<.33||!e.see(w,le)||It(le,w)<.75)&&(o=0)}}if(o<=0&&(i.inGlass=!1,n.root.visible=!1),i.inGlass&&(n.root.position.set(-7.72,w.y+.02,-1.47),n.root.rotation.y=ne,n.animate(_,y,0,!1,.66,"observing"),n.root.visible=!1),P>=4)for(let le of r){let Be=le.mesh.position;It(w,Be)>7||Math.abs(Be.y-w.y)>3.2||(M(w,Be)>.75&&e.see(w,{x:Be.x,z:Be.z,y:w.y})&&(le.seen=!0),le.seen&&M(w,Be)<-.27&&le.mesh.rotation.y===le.initial&&(le.mesh.rotation.y+=ne,le.seen=!1,Ye("click",Be)))}return x+=(Math.min(1,(Z?.92:0)+(o>0?.66:.03)+P*.016+(z?.16:0))-x)*Math.min(1,y*2.7),Dt.lightning.value=G?0:Math.pow(Math.max(0,Math.sin(_*.357)),145)*(.48+.26*Math.cos(_*22)),{lamps:xe,beam:re,hush:se,stress:x}}return{reset:v,tick:R,trigger:C,get active(){return o>0?c:null}}}var hl=document.createElement("canvas"),Px=hl.getContext("2d",{alpha:!1});hl.width=320;hl.height=180;var _r=[],cl=0,Vf=0;function ts(){_r=[],cl=0}function Hf(i){if(cl-=i,cl>0)return;cl=.33;let e=he("view"),t=e.width/e.height,n=Math.min(e.height,e.width*9/16),r=Math.min(e.width,n*16/9);Px.drawImage(e,(e.width-r)/2,(e.height-n)/2,r,n,0,0,320,180),_r.push(hl.toDataURL("image/jpeg",.63)),_r.length>45&&_r.shift()}function ns(){_r.length>0&&(Kn("tape",_r),_r=[])}function Gf(i){let e=In("tape");if(!e?.length)return i();let t=0;function n(){clearInterval(Vf),i()}fn("tape",'<figure id="replay"><img alt=""><time></time></figure>',[["back",n]]);let r=he("replay").firstChild,s=he("replay").lastChild;function o(){r.src=e[t],s.textContent="\u25B6  "+(t/3).toFixed(1)+" s",t=(t+1)%e.length}o(),Vf=setInterval(o,333)}var Js=(i,e,t)=>({x:i,y:e,z:t}),ul=i=>Js(i.x,i.y,i.z);function Qn(i,e,t,n,r=0){i.root.position.set(e,t,n),i.root.rotation.set(0,r,0),i.root.visible=!0,i.path=[],i.replan=0,i.phase=0}function Wf(i,e,t,n,r,s,o=.36,a=0){let l=e.root,c=l.position;e.replan-=s;let u=ul(c);if(t&&It(c,t)>o){for(e.replan<=0&&(e.path=i.layout.path(c,t),e.replan=.56);e.path.length&&It(c,e.path[0])<.17;)e.path.shift();let f=e.path[0];if(f){let p=Math.atan2(f.x-c.x,f.z-c.z),g=p-l.rotation.y;l.rotation.y+=Math.atan2(Math.sin(g),Math.cos(g))*Math.min(1,s*9);let x=Math.min(Math.hypot(f.x-c.x,f.z-c.z),n*s);for(let d of i.layout.doors)d.locked||Math.abs(d.block.l*3.6-c.y)>.48||Math.abs(as(d,c.x,c.z))>d.w/2+.24||Math.abs(Ji(d,c.x,c.z))>1.17||!e.path.slice(0,5).some(T=>Ji(d,c.x,c.z)*Ji(d,T.x,T.z)<=0&&Math.abs(as(d,T.x,T.z))<d.w*.53)||(d.open||Sn(d,!0,c,"hand",Ye),d.motion&&Math.abs(d.angle)<1.17&&(x=0));i.layout.move(c,x*Math.sin(p),x*Math.cos(p))}else n=0}else if(n=0,t){let f=Math.atan2(t.x-c.x,t.z-c.z)-l.rotation.y;l.rotation.y+=Math.atan2(Math.sin(f),Math.cos(f))*Math.min(1,s*5)}let h=It(u,c);co(e,h,n)&&Qr(c,e===i.foe?"foe":"friend",n),e.animate(r,s,h/Math.max(s,.001),!1,a,e.behavior)}var Lx=[[0,0,6],[-6,0,-5],[6,0,6],[1.5,0,-6],[-5,3.6,5],[0,3.6,-6],[5,3.6,-6],[0,-3.6,-6],[0,-3.6,3],[0,7.2,-4]];function Xf(i){let{layout:e,foe:t,friend:n}=i,r=t.root.position,s="dormant",o,a=0,l=0,c=!1,u=0,h,f=0;function p(d,m,T=0){d==="chasing"&&s!==d&&Ye("ghost",r),t.behavior=d,s=d,o=m&&ul(m),a=T,t.replan=0}function g(){let d=Lx.filter(m=>Math.abs(m[1]-r.y)<.2||Math.random()<.14);return Js(...d[Math.floor(Math.random()*d.length)])}function x(d,m,T){let A=It(r,d),v=Math.atan2(d.x-r.x,d.z-r.z)-t.root.rotation.y;return A<(m?3.9:T?11.8:7.4)&&(A<1.6||Math.cos(v)>(s==="chasing"?-.45:.14))&&e.see(r,d)}return{get state(){return s},reset(d){h=null,c=!1,u=0,f=4,Qn(t,-.05,3.6,-6),p(d>=7?"observing":"dormant",null,4),t.root.visible=d>=7,d===13&&this.final()},final(){Qn(t,0,0,-4),p("chasing",Js(0,0,6)),l=0,f=1.7},hide(d,m,T){c=s!=="dormant"&&x(d,m,T),c&&p("chasing",d)},hear(d,m){s!=="dormant"&&It(r,d)<m&&(h=ul(d))},friend(d,m,T,A,v){let M=v?Js(0,0,25):A===6?Js(1.48,0,7.7):T,E=It(n.root.position,M);if(n.behavior=v||A===6?"panic":A===5?"afraid":"following",n.startle>0&&A<6){n.startle-=d,n.animate(m,d,0,!1,.95,"afraid");return}Wf(i,n,M,v||A===6||E>6?4.3:2.33,m,d,v||A===6?.44:2.13,A>=5?.88:.06)},tick(d,m,T,A,v,M,E,C){if(E<7)return;s==="dormant"&&this.reset(E),f-=d,u-=d,a-=d;let R=It(r,T),y=(!M||c)&&x(T,A,v)&&f<=0;if(M||(c=!1),(y||c)&&R<1.06&&f<=0&&e.see(r,T)){p("attacking",T),C();return}y||c||E===13&&!M?(s!=="chasing"&&s!=="stalking"&&R>5&&E!==13?p("stalking",T,1.9):(s!=="stalking"||a<=0||R<4)&&s!=="chasing"&&p("chasing",T),o=ul(T),l=0):s==="chasing"||s==="stalking"?(l+=d,(l>2||It(r,o)<.54)&&p("lost",o,1.21)):h&&u<=0?(p("investigating",h,9),u=1.1):s==="lost"&&a<=0||s==="investigating"&&(a<=0||It(r,o)<.68)?(p("searching",null,3.4),Ye("hiss",r)):s==="searching"&&a<=0?p("returning",g(),8):(s==="patrolling"||s==="returning"||s==="observing")&&(a<=0||o&&It(r,o)<.55)&&p("patrolling",g(),14),h=null,(s==="searching"||s==="observing")&&(t.root.rotation.y+=d*1.35),Wf(i,t,o,s==="chasing"?E===13?3.89:3.37:s==="stalking"?1.87:s==="investigating"?2.29:1.26,m,d,.24,s==="chasing"?.96:.32)}}}var $s=class i extends Ht{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.camera=new Bt;let n=this,r=t.color!==void 0?new Je(t.color):new Je(8355711),s=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||i.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,u=new Tn,h=new B,f=new B,p=new B,g=new _t,x=new B(0,0,-1),d=new Tt,m=new B,T=new B,A=new Tt,v=new _t,M=this.camera,E=new ln(s,o,{samples:c,type:Vi}),C=new Yt({name:l.name!==void 0?l.name:"unspecified",uniforms:$a.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});C.uniforms.tDiffuse.value=E.texture,C.uniforms.color.value=r,C.uniforms.textureMatrix.value=v,this.material=C,this.onBeforeRender=function(R,y,_){if(f.setFromMatrixPosition(n.matrixWorld),p.setFromMatrixPosition(_.matrixWorld),g.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(g),m.subVectors(f,p),m.dot(h)>0)return;m.reflect(h).negate(),m.add(f),g.extractRotation(_.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(p),T.subVectors(f,x),T.reflect(h).negate(),T.add(f),M.position.copy(m),M.up.set(0,1,0),M.up.applyMatrix4(g),M.up.reflect(h),M.lookAt(T),M.far=_.far,M.updateMatrixWorld(),M.projectionMatrix.copy(_.projectionMatrix),v.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),v.multiply(M.projectionMatrix),v.multiply(M.matrixWorldInverse),v.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,f),u.applyMatrix4(M.matrixWorldInverse),d.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let w=M.projectionMatrix;A.x=(Math.sign(d.x)+w.elements[8])/w.elements[0],A.y=(Math.sign(d.y)+w.elements[9])/w.elements[5],A.z=-1,A.w=(1+w.elements[10])/w.elements[14],d.multiplyScalar(2/d.dot(A)),w.elements[2]=d.x,w.elements[6]=d.y,w.elements[10]=d.z+1-a,w.elements[14]=d.w,n.visible=!1;let P=R.getRenderTarget(),U=R.xr.enabled,z=R.shadowMap.autoUpdate;R.xr.enabled=!1,R.shadowMap.autoUpdate=!1,R.setRenderTarget(E),R.state.buffers.depth.setMask(!0),R.autoClear===!1&&R.clear(),R.render(y,M),R.xr.enabled=U,R.shadowMap.autoUpdate=z,R.setRenderTarget(P);let Y=_.viewport;Y!==void 0&&R.state.viewport(Y),n.visible=!0},this.getRenderTarget=function(){return E},this.dispose=function(){E.dispose(),n.material.dispose()}}};$s.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function qf(i){let{scene:e,geo:t,layout:n}=i;i.ornaments=[],i.mirrors=[];function r(c,u,h,f,p,g,x,d=0){let m=De(t,c,u,h);m.rotation.set(0,f,d,"YXZ"),F(m,0,0,0,p,g,.088,He),F(m,0,0,.05,p-.12,g-.12,.04,$e),F(m,0,0,.078,p-.158,g-.158,.03,yt),F(m,0,0,.107,p-.196,g-.196,.018,[16777215,x]);for(let T of[-1,1])for(let A of[-1,1])je(m,T*(p/2-.078),A*(g/2-.078),.08,.04,.055,.022,$e,6)}function s(c,u,h,f){for(let p=0;p<f;p++){let g=.073+ae()*.271,x=c+(p-f/2)*.103,d=h+ae()*.12;de(t,x,u+g/2,d,.034,g,xt,.041),de(t,x,u+g,d,.005,.041,yt),de(t,x,u+.013,d,.05,.024,un,.056)}}function o(c,u,h,f=0){F(t,c,u,h,.231,.003,.302,[16773324,f]).rotation.y=ae()*3}function a(c,u,h,f){let p=De(e,c,u,h);p.rotation.y=f,F(p,0,0,0,.42,.48,.052,$e,.013),F(p,0,0,.031,.371,.431,.016,[16773594,19]),F(p,0,0,-.031,.371,.431,.016,[15855069,11]),Mt(p),i.ornaments.push({mesh:p,initial:f})}for(let c of[0,1]){let u=c*3.6,h=new $s(new Rs(.476,36),{color:10266277,textureWidth:272,textureHeight:304,clipBias:.004,multisample:0});h.scale.y=1.27,h.position.set(-7.72,u+1.88,-2.712);let f=h.onBeforeRender;h.onBeforeRender=function(g,x,d,...m){if(d.userData.insideMirror||x.overrideMaterial||d.position.distanceTo(h.position)>5.8)return;let T=i.echo?.root;T&&(T.visible=i.inGlass===!0),h.camera.userData.insideMirror=!0,f.call(this,g,x,d,...m),T&&(T.visible=!1)},i.mirrors.push(h),e.add(h),r(-3.209,u+1.93,2.38,ne/2,1.53,1.62,c?18:19,-.048),r(3.21,u+1.93,2.61,-ne/2,1.58,1.35,c?19:18,.04),r(0,u+1.93,-8.81,0,2.76,1.65,c?19:18,-.045);for(let g of[-1,1])for(let x=0;x<8;x++){let d=g*(.64+ae()*2.57),m=ae()*14.1-7;if(Math.abs(m)<3.29)continue;let T=ae()>.42?He:[8485226,5];F(t,d,u+.042,m,.025+ae()*.09,.027,ae()*.29+.065,T).rotation.y=ae()*3}for(let g of[-1,1]){for(let x of[2.26,8.74])for(let d=0;d<6;d++)F(t,g*(4.14+1.26*d),u+.572,x,1.04,.56,.05,He,.016);for(let x of[-8.28,-3.84,1.51,8.22]){let d=g*10.91;for(let m=0;m<4;m++)Xe(t,[d,u+3.33,x],[d+g*.25,u+2.65+ae()*.54,x-.5+ae()],.002,un,.001,3)}}for(let g=0;g<74;g++){let x=(ae()>.5?1:-1)*(3.92+ae()*7),d=ae()*16-8;g%7===0?o(x,u+.033,d,g%2?0:9):F(t,x,u+.038,d,.049+ae()*.18,.014,.049+ae()*.14,ae()>.5?He:xt).rotation.y=ae()*ne}s(-7.45,u+.82,-2.28,3);let p=De(t,0,u+2.47,5.5);de(p,0,.342,0,.031,.75,we);for(let g=0;g<8;g++){let x=l(g,8),d=.601*Math.cos(x),m=.601*Math.sin(x);Xe(p,[0,-.27,0],[d,-.15,m],.024,$e),Xe(p,[0,.38,0],[d,-.15,m],.014,we),de(p,d,-.045,m,.046,.183,xt),de(p,d,-.148,m,.093,.072,$e,.034),je(p,d,.092,m,.027,.059,.027,[16757846,-1,.49]),je(p,d,-.242,m,.019,.089,.019,Jt)}en(p,0,-.14,0,.6,.025,we).rotation.x=ne/2}function l(c,u){return c*2*ne/u}r(-11.209,2,5.42,ne/2,2.71,1.63,18,.04),r(10.03,1.96,2.19,0,1.43,1.82,19,-.18),r(-11.2,5.59,5.39,ne/2,2.56,1.73,19,-.025),r(7.7,5.61,2.19,0,1.49,1.57,18),r(-5.42,5.48,-8.78,0,1.03,1.29,19,.07),r(10.67,5.26,-3.16,ne,1.27,1.19,18,.19),s(-7.66,.86,-6.8,3),s(6.88,1.07,-4.51,2),a(-5.51,4.91,2.69,.06),a(-7.88,1.08,-7.07,.21),a(7.82,1.29,-4.69,.08),a(8.15,4.91,-3.64,ne);for(let c=0;c<6;c++){let u=5.5+c*.214;de(t,u,1.16,-8.52,.063,.24,Jt,.076),de(t,u,1.31,-8.52,.033,.081,Jt),de(t,u,1.36,-8.52,.034,.024,$e)}for(let c=0;c<6;c++)de(t,6.11,1.066+.023*c,-8,.182,.026,xt,.154);F(t,7.77,2.51,-8.71,1.85,.13,.076,He);for(let c=0;c<5;c++){let u=7.06+c*.34;F(t,u,2.38,-8.61,.045,.243,.047,He),F(t,u+.055,2.11,-8.61,.121,.34,.018,we)}for(let c of[-9,-7.83,-5.75])for(let u=0;u<4;u++)o(c+ae()*.44,.027+u*.004,-6+ae()*.53);for(let c=0;c<3;c++){let u=De(t,-4+c*.16,7.2,-4+c*.63);Xe(u,[-5,2.7,0],[2.5,2.41,0],.011,we);for(let h=0;h<12;h++){let f=-4.5+h*.562,p=2.69-(f+5)*.039;F(u,f,p-.204,0,.33,.417,.016,xt).rotation.z=.055,F(u,f,p-.204,.014,.292,.36,.011,[12627354,h%3===0?19:9]).rotation.z=.055,F(u,f,p,0,.033,.097,.05,it)}}for(let c of[-1,1]){for(let u=0;u<10;u++){let h=De(t,c*(1.17+u*.61),-1.78+Math.sin(u)*.2,8.78);h.rotation.y=ne,h.rotation.z=ae()*.34-.17,F(h,0,0,0,.508,.594,.021,xt),F(h,0,0,.017,.444,.496,.012,[14206647,u%4?9:11])}for(let u=0;u<3;u++){Xe(t,[c*(3+u*.26),-.39,-8.85],[c*(3+u*.26),-.39,5.05],.091,we);for(let h=-8;h<5;h+=2)de(t,c*(3+u*.26),-.39,h,.109,.06,$e).rotation.x=ne/2}}for(let c=0;c<12;c++)o(-.77+ae()*1.64,-3.57,6.4+ae()*1.25,9);for(let c of[13.88,14.4,19.1,23.5])for(let u=0;u<4;u++)je(t,ae()*1.74-.87,.006,c+ae()*.31,.47+ae()*.54,.004,.23+ae()*.26,[5597301,5,.18,1],14);for(let c of[-1,1]){for(let u=0;u<33;u++){let h=c*(2.99+u*.338);de(t,h,2.57,21,.023,.82,we),de(t,h,3.03,21,.001,.169,we,.06)}F(t,c*8.46,2.76,21,11.06,.051,.056,we);for(let u=0;u<66;u++){let h=c*(2.09+ae()*7),f=10+ae()*10;for(let p=0;p<4;p++)Xe(t,[h,0,f],[h+ae()*.43-.22,.13+ae()*.45,f+ae()*.5-.25],.032,[7761485,5],.001,3)}for(let u=0;u<31;u++){let h=c*(3.25+ae()*7.65),f=3.49+ae()*.08,p=9.57;for(let g=0;g<2+ae()*7;g++)Xe(t,[h,f,p],[h+.09*c,f-.165,p],.018,He),je(t,h+.07*c,f-.11,p,.067,.105,.044,[5660987,5],5).rotation.z=ae()*1.3,f-=.163,h+=c*.064}}}function is(i,e,t,n,r=!1){r?(de(i,e,t+.31,n,.025,.59,$e),de(i,e,t+.035,n,.15,.07,we)):(de(i,e,t+.48,n,.012,.7,we),de(i,e,t+.81,n,.14,.05,He)),de(i,e,t+(r?.62:0),n,.145,.27,[15383426,0,.62],.26,16),je(i,e,t+(r?.55:-.09),n,.102,.127,.102,_n)}function Ks(i,e,t,n){for(let r of[-1,1])for(let s of[-1,1]){let o=r*(e/2-.095),a=s*(n/2-.095);de(i,o,t/2,a,.046,t,He,.025),de(i,o,t*.77,a,.064,.125,it),de(i,o,.05,a,.037,.08,$e)}}function yr(i,e,t,n=.8){Ks(i,e,n,t),F(i,0,n-.11,0,e-.12,.17,t-.12,He),F(i,0,n,0,e,.088,t,it,.025)}function Yf(i,e,t,n){let r=De(i,e,0,t);r.rotation.y=n,Ks(r,.54,.48,.54),F(r,0,.48,0,.53,.098,.56,Ys,.04);for(let s of[-1,1])de(r,s*.22,.8,-.23,.03,.69,it);for(let s=0;s<3;s++)F(r,0,.77+s*.14,-.23,.43,.089,.04,it)}function fl(i,e,t,n,r=!1){let s=r?we:it;F(i,0,t/2,0,e,t,n,r?we:He);for(let o of[.09,t-.05,t])F(i,0,o,0,e+.08,.075,n+.08,s);for(let o of[-1,1])F(i,o*e*.248,t/2,n*.5,e*.475,t-.23,.07,s,.018),F(i,o*e*.248,t/2,n*.5+.039,e*.36,t-.41,.023,r?yt:He),F(i,o*e*.248,t/2,n*.5+.053,e*.317,t-.49,.024,s),de(i,o*.08,t*.49,n*.5+.1,.017,.19,$e)}function lh(i,e,t,n,r=0){let s=De(i,e,t,n);s.rotation.y=r,F(s,0,.03,0,.2,.042,.28,un);for(let o of[0,.055])F(s,0,o,0,.21,.012,.29,He)}function ch(i,e,t,n){de(i,e,t+.14,n,.09,.28,xt,.055),de(i,e,t+.31,n,.04,.09,un,.09),de(i,e,t+.38,n,.048,.075,$e);for(let r=0;r<6;r++)Xe(i,[e,t+.39,n],[e+ae()*.32-.16,t+.5+ae()*.35,n+ae()*.25-.12],.007,He)}function hh(i,e,t,n){Xe(i,[e,t,n],[e,t+.21,n],.022,we),Xe(i,[e,t+.21,n],[e,t+.21,n+.18],.021,we);for(let r of[-1,1])de(i,e+r*.14,t+.05,n,.043,.1,$e)}function uh(i,e,t,n){let r=De(i,e,t,n);return F(r,0,0,0,.22,.14,.095,yt,.022),F(r,.012,.07,0,.082,.054,.07,we,.008),de(r,0,0,.087,.06,.12,we).rotation.x=ne/2,de(r,0,0,.151,.049,.008,Jt).rotation.x=ne/2,je(r,.085,.043,.05,.009,.009,.008,Hi),r}function Zf(i){let{geo:e,scene:t,layout:n,add:r}=i,s=0;function o(M,E,C,R,y=0,_=!0){let w=De(e,M,s*3.6,E);w.rotation.y=y;let P=Math.abs(Math.sin(y))>.5;return w.userData.collider=n.add(s,M,E,P?R:C,P?C:R,_?"low":"tall"),w}function a(M,E,C,R,y,_={}){let w=M.rotation.y,P=Math.sin(w),U=Math.cos(w);return r(E,M.position.x+C*U+y*P,M.position.y+R,M.position.z+y*U-C*P,{block:M.userData.collider,..._})}function l(M,E,C,R){F(e,M,s*3.6+.012,E,C,.017,R,[13812653,6])}function c(M,E,C){let R=o(M,E,1.9,.85,C,!1);fl(R,1.9,2.38,.83);for(let y of[-1,1])je(R,.7*y,2.43,0,.075,.105,.075,$e);a(R,"wardrobe",0,1.34,.53,{hide:"wardrobe",yaw:ne-C})}function u(M,E,C,R=2.6,y=[8816250,1]){let _=o(M,E,R,1.03,C);Ks(_,R,.28,1),F(_,0,.325,0,R,.29,.94,y,.12),F(_,0,.79,-.355,R,1.04,.36,y,.15).rotation.x=-.14;for(let w of[-1,1])F(_,w*(R*.5-.135),.57,0,.3,.64,1,y,.135),F(_,w*(R-.47)*.246,.53,.113,(R-.49)*.489,.23,.77,y,.085);for(let w=0;w<9;w++)je(_,(w-4)*(R-.51)/9,.95,-.158,.02,.02,.02,He);F(_,.22*R,.88,-.025,.5,.5,.22,Ys,.1).rotation.set(-.27,0,.32)}function h(M,E,C,R=!0){let y=o(M,E,2.1,.55,C,!1);F(y,0,1.2,-.25,2.1,2.4,.05,He);for(let _ of[-1,1])F(y,_*1.015,1.2,0,.08,2.4,.55,it);for(let _=0;_<6;_++){let w=.1+_*.46;if(F(y,0,w,0,2.08,.054,.54,it),_!==5)if(R)for(let P=0;P<16;P++){let U=.063+ae()*.052,z=.22+ae()*.18,Y=-.91+P*.12;ae()<.18||(F(y,Y,w+.03+z/2,0,U,z,.33,[[10582619,9855067,7570289,5263722][P%4],5]),F(y,Y,w+.09,.169,U,.02,.01,$e))}else for(let P of[-.67,.02,.67])ae()>.24&&(F(y,P,w+.19,0,.55,.31,.43,[14465930,5]),F(y,P,w+.27,.22,.18,.07,.01,xt))}}function f(M,E,C,R){let y=o(M,E,R,2.55,C);Ks(y,R,.5,2.5),F(y,0,.48,0,R,.16,2.52,He,.045),F(y,0,.686,0,R-.04,.28,2.45,xt,.105),F(y,0,.95,-1.23,R,.97,.12,it,.06);for(let _ of[-1,1])de(y,_*(R*.5-.05),.78,-1.22,.052,1.55,He),je(y,_*(R*.5-.05),1.58,-1.22,.08,.08,.08,$e),F(y,_*R*.22,.87,-.84,R*.43,.21,.53,xt,.1).rotation.z=_*.07;F(y,0,.819,.35,R+.03,.17,1.68,[8408395,1],.08),F(y,0,.897,-.39,R,.103,.25,Ys,.05),a(y,"bed",0,.58,1.29,{hide:"bed",yaw:ne-C,range:2.9});for(let _ of[-1,1])a(y,"bed",_*R*.51,.6,0,{hide:"bed",yaw:_*ne/2-C,range:2.5})}function p(M,E,C,R){let y=o(M,E,1.68,.78,C);yr(y,1.68,.78,1.02),F(y,0,.61,0,1.58,.69,.69,He);let _=De(t,M,s*3.6,E);_.rotation.y=C;let w=De(_);for(let P=0;P<3;P++){let U=P===2?w:y;F(U,0,.4+.23*P,.367,1.49,.213,.07,it,.014);for(let z of[-1,1])je(U,z*.43,.4+.23*P,.43,.047,.034,.044,$e)}F(w,0,.755,0,1.48,.04,.65,He);for(let P of[-1,1])F(w,P*.72,.835,0,.046,.16,.66,it);return R==="fuse"&&(de(w,0,.818,.18,.038,.24,_n).rotation.z=ne/2),R==="key"&&(en(w,.05,.79,.19,.06,.015,$e).rotation.x=ne/2,F(w,-.068,.79,.19,.16,.026,.034,$e)),Mt(w),a(y,"drawer",0,.86,.46,{item:R,slide:w}),is(y,-.57,1.066,0,!0),lh(y,.23,1.072,.05,.3),y}function g(){l(-7.3,-.55,1.24,2.3);let M=o(-10.2,-.54,2.62,1.25,ne/2);Ks(M,2.45,.29,1.02),F(M,0,.43,0,2.51,.59,1.13,xt,.24),F(M,0,.729,0,2.24,.037,.91,we,.018);for(let E of[-1,1])F(M,0,.77,.505*E,2.41,.1,.132,un,.047),F(M,1.142*E,.77,0,.14,.1,1,un,.047);hh(M,.76,.76,-.49),M=o(-5.28,-2.36,.62,.94,0),F(M,0,.83,-.31,.59,.56,.27,xt,.06),de(M,0,.238,0,.21,.45,un,.18),je(M,0,.43,.086,.33,.2,.415,xt),je(M,0,.58,.1,.232,.053,.29,yt),en(M,0,.59,.1,.28,.045,un).rotation.x=ne/2,M=o(-7.72,-2.51,1.16,.71),de(M,0,.48,0,.15,.94,un,.21),je(M,0,.93,0,.61,.163,.363,xt),hh(M,0,1.01,-.29),je(M,0,1.88,-.31,.54,.68,.046,$e),je(M,0,1.88,-.26,.48,.61,.032,Jt)}function x(M,E,C){let R=o(M,E,1.7,.89,0);yr(R,1.7,.89);let y=De(t,M,.85,E);uh(y,0,.38,0);for(let _ of[-1,1])Xe(y,[0,.36,0],[.17*_,0,.14],.019,we);Xe(y,[0,.36,0],[0,0,-.17],.019,we),Mt(y),F(R,0,.887,0,1.1,.066,.58,[2372151,8],.032);for(let _ of[-1,1])F(R,.38*_,.874,.29,.113,.096,.033,$e);a(R,C,0,1,.28,{rig:y})}l(0,5.83,3.8,4.7),l(0,-6,3.65,4.2),l(-7.5,5.39,4.88,4.5),u(-10.43,5.48,ne/2),u(-8,8.05,ne,1.34,Ys),x(-7.83,5.5,"salon");let d=o(-4.65,3.03,1.74,.81);yr(d,1.74,.81,.62),F(d,0,1.18,0,1.35,1.05,.72,it,.088),F(d,-.097,1.19,.364,1.03,.82,.16,yt,.078),F(d,-.097,1.19,.403,.944,.733,.119,Jt,.059);for(let M of[-1,1])de(d,.536,1.2+M*.24,.398,.077,.085,we).rotation.x=ne/2,Xe(d,[0,1.71,0],[M*.49,2.34,0],.011,we);let m=De(t,-4.747,1.19,3.558);F(m,0,0,0,.92,.72,.01,[7376017,5,1.45]);for(let M=0;M<16;M++)F(m,0,.04*M-.31,.01,.895,.014,.01,M%3?Jt:_n);i.screen=Mt(m),m.visible=!1,a(d,"tv",0,1.3,.51),h(-8.15,2.49,0),c(-4.06,7.53,-ne/2),g(),h(-10.83,-5,ne/2),h(-10.83,-7.41,ne/2),d=o(-7.61,-6.8,2.36,1.04),yr(d,2.36,1.04),is(d,-.9,.85,0,!0),lh(d,.76,.86,.25),F(d,.03,.86,.21,.32,.009,.41,un).rotation.y=-.09,a(d,"press",0,.93,.22),Yf(d,0,-1.03,0),n.add(0,-7.61,-7.83,.56,.56,"low"),u(-6,-3.86,ne,1.4),l(7.46,5.56,4.54,4.02),d=o(7.84,5.31,2.36,2.6),yr(d,1.46,2.58),ch(d,0,.84,0);for(let M of[-1,1])for(let E of[-1,1])Yf(d,M*1.04,E*.69,-M*ne/2),de(d,.47*M,.854,E*.69,.21,.032,xt,.16,16),de(d,M*.42,.927,E*.41,.05,.154,Jt);x(5.05,3.12,"dining"),fl(o(10.73,5.3,2.94,.76,-ne/2,!1),2.94,1.89,.76),d=o(7.51,1.52,1.32,.68,ne,!1),F(d,0,1.13,-.32,1.32,2.26,.072,He);for(let M of[-1,1])F(d,.634*M,1.13,0,.061,2.26,.68,it);for(let M of[.08,.66,1.1,1.63,2.21])F(d,0,M,0,1.32,.064,.68,it);for(let M of[-.42,-.19,.34])de(d,M,.835,.03,.067,.31,Jt,.098);lh(d,.21,1.16,.098,.25),F(d,-.24,1.155,.096,.264,.018,.35,xt),ch(d,.117,1.664,0);let T=De(t,8.13,0,1.16),A=De(T);F(A,-.631,1.13,0,1.26,2.19,.064,it,.022),F(A,-.631,1.13,-.043,1.03,1.91,.039,He),F(A,-.631,1.13,-.07,.95,1.83,.019,it),de(A,-1.107,1.18,-.116,.022,.253,$e),Mt(A),a(d,"cabinet",0,1.33,.43,{cupboard:A}),h(10.89,-.75,-ne/2,!1),h(6.08,-2.51,0,!1),c(5.66,1.48,ne),d=o(8,-8.32,5.75,1.01);for(let M of[-1,0,1]){let E=De(d,M*1.9);if(fl(E,1.9,.96,1),M!==0){let C=De(E,0,1.66,-.16);fl(C,1.82,.94,.52)}}F(d,0,.99,0,5.85,.1,1.11,[12303291,5]),F(d,0,1.04,.01,1.47,.05,.71,we,.025),hh(d,0,1.065,-.39);for(let M of[-1,1])for(let E of[-1,1])en(d,1.85+M*.34,1.059,.24*E,.145,.024,yt).rotation.x=ne/2;d=o(10.54,-4.58,1.24,1.08,-ne/2,!1),F(d,0,1.17,0,1.24,2.34,1.03,[13356736,5],.09);for(let M of[.84,1.981])F(d,0,M,.53,1.23,M<1?1.52:.69,.14,xt,.05),de(d,-.48,M,.65,.028,.44,we);p(7.45,-4.56,0,"fuse"),s=1,l(0,-6,4,3.75),l(0,6,3.9,4),f(-9.45,5.44,ne/2,2.44),l(-7.34,5.41,3,4.1),c(-5.46,8.22,ne),p(-6.07,2.64,0,"key"),g(),f(-7.86,-7.42,0,1.55),h(-10.78,-5.7,ne/2),p(-5.1,-3.67,ne),f(6.26,7.37,ne,1.42),f(9.32,7.37,ne,1.42),c(9.3,2.62,0),h(10.9,.19,-ne/2,!1),c(6.2,-2.38,0),u(10.5,-5.31,-ne/2),l(7,-6,3,4),h(6.78,-8.5,0),d=p(7.93,-3.68,ne),ch(d,.58,1.069,-.08),s=2;for(let M=0;M<4;M++)h(-10.77,-7+M*4,ne/2,!1),h(10.82,-7+M*4,-ne/2,!1);u(-6,4,0),c(7,-6,ne),l(0,-6.2,3.35,3.24),d=o(0,-7.79,2,.81),yr(d,2,.81),F(d,0,1.57,-.19,1.81,1.41,.115,it),F(d,0,1.57,-.123,1.63,1.26,.045,yt),a(d,"plate",0,1.58,0);for(let M of[-1,1])is(d,.85*M,.853,.25,!0);let v=De(t,0,8.76,-7.86);for(let[M,E]of[[-1,4],[0,1],[1,7]])for(let C=0;C<E;C++)F(v,.54*M+(C-(E-1)/2)*.052,0,0,.023,.32,.021,_n).rotation.z=-.117;i.marks=Mt(v);for(let M of[-1,1])for(let E of[-1,1])for(let C=0;C<5;C++){let R=o(M*(4.9+C*.87),E*7,.82,.82);F(R,0,.4,0,.8,.8,.8,[15255961,5]),F(R,0,.41,0,.112,.835,.83,He)}s=-1;for(let M of[-6,-2,2,6])h(-10.81,M,ne/2,!1);for(let M of[-6,-2,2])h(10.81,M,-ne/2,!1);for(let M of[-1,1])for(let E of[-1,1]){d=o(M*6.28,E*3.41,1.66,1.66,0,!1),de(d,0,1.33,0,.78,2.66,we,.78,16);for(let C of[.15,1.49,2.56])de(d,0,C,0,.82,.081,He,.82,16);en(d,0,1.31,.85,.25,.033,[10173223,8])}d=o(2.5,-8.58,1.7,.51,0,!1),i.switch=De(t,2.5,-2.36,-8.25),F(i.switch,0,0,.064,.18,.114,.29,Hi),Mt(i.switch),F(d,0,1.55,0,1.64,1.63,.37,we),F(d,0,1.55,.19,1.51,1.48,.05,yt);for(let M=-2;M<=2;M++)de(d,M*.262,1.84,.22,.051,.411,M===0?Hi:xt),F(d,M*.262,1.26,.25,.17,.22,.22,we);a(d,"breaker",0,1.54,.35),d=o(0,8.3,2.6,.95,ne),yr(d,2.6,.95),F(d,0,1.172,0,1.04,.63,.61,we,.03);for(let M of[-1,1])de(d,M*.32,1.62,.322,.265,.083,yt).rotation.x=ne/2,en(d,M*.32,1.62,.37,.186,.035,$e);de(d,0,1.16,.41,.13,.24,_n).rotation.x=ne/2,a(d,"reel",0,1.4,.48)}function $f(i){let e=De(i),t=new uo,n=[],r=De(i);function s(h,f,p,g,x={}){let d={id:h,x:f,y:p,z:g,range:2.55,...x};return n.push(d),d}let o={scene:i,geo:e,layout:t,add:s,items:n,lights:r};function a(h,f,p,g,x=0,d="door",m=!1){let T=h*at,A=!!x,v=d==="gate"?2.84:2.57,M=De(e,f,T,p);M.rotation.y=x;let E=De(i,f,T,p);E.rotation.y=x;let C=De(E,-g/2),R=De(C,g/2),y=t.add(h,f,p,A?.15:g,A?g:.15),_=s(d,f,T+1.35,p,{leaf:C,block:y,open:m,angle:0,w:g,locked:d==="vault"||d==="attic",a:x,range:2.72});if(y.door=_,t.doors.push(_),_.defaultSign=x?-Math.sign(f):d==="vault"?-1:1,d==="gate"){R.position.x=g*.25,g*=.5;for(let w=0;w<=16;w++){let P=(w/16-.5)*g,U=2.3+Math.sin(w/16*ne)*.61;de(R,P,U/2,0,.022,U,we),de(R,P,U+.083,0,.001,.21,we,.062)}for(let w of[.26,.63,2.1])F(R,0,w,0,g,.063,.071,we);en(R,0,1.39,.06,.52,.034,we);for(let w of[-1,1])en(R,w*.43,1.87,.01,.179,.019,we),en(R,w*.43,1.02,.01,.179,.019,we),Xe(R,[w*.97,.32,0],[w*.97,2.38,0],.05,we),Xe(R,[w*.83,1.11,.095],[w*.83,1.48,.095],.035,$e);for(let w=0;w<7;w++)Xe(R,[0,1.39,0],[.5*Math.sin(w*.897),1.39+.5*Math.cos(w*.897),0],.016,we)}else{for(let w of[-1,1])F(M,w*(g/2+.065),v/2,0,.16,v,.34,He),F(M,w*(g/2+.063),v/2,0,.062,v,.38,it);F(M,0,v+.075,0,g+.44,.18,.39,it),F(M,0,v+.19,0,g+.54,.077,.45,He),F(R,0,v/2,0,g,v,.103,d==="vault"?we:it),d!=="vault"&&F(R,0,v/2,0,g-.048,v-.035,.129,[15651770,16]);for(let w of[.26,1.3,2.32])de(R,-g/2,w,0,.036,.235,we),de(R,-g/2,w+.119,0,.042,.035,$e);if(d==="vault")for(let w of[.625,1.89])for(let P of[-1,1])F(R,P*g*.228,w,0,g*.392,1.06,.124,He),F(R,P*g*.228,w,0,g*.339,.972,.139,it);for(let w of[-1,1]){let P=g/2-.157;F(R,P,1.14,w*.082,.116,.34,.029,$e,.013),je(R,P,1.19,w*.138,.065,.065,.063,$e),je(R,P,1.041,w*.108,.015,.029,.012,yt)}if(_.locked){let w=d==="vault"?-.11:.11;F(R,0,1.4,w,.3,.39,.095,we,.019);for(let P of[-1,0,1])de(R,P*.084,1.4,w*1.52,.038,.058,$e).rotation.x=ne/2}}return Mt(C),d==="gate"&&(_.twin=C.clone(),_.twin.scale.x=-1,_.twin.position.x=g,E.add(_.twin)),wr(_,m),_}function l(h,f,p,g,x,d,m=!0,T=0,A=at){let v=h*at+T;if(F(e,f,v+A/2,p,g,A,x,d,0,3.55),T===0&&t.add(h,f,p,g,x),m)for(let[M,E]of[[.135,.24],[1.04,.057],[3.43,.16],[3.54,.085]])F(e,f,h*at+M,p,g+.077,E,x+.073,M===3.43?it:He,0,2.44);m&&F(e,f,h*at+.596,p,g+.035,.813,x+.036,it,0,1.4)}function c(h,f,p,g,x,d){F(e,(f+p)/2,h*at-.089,(g+x)/2,p-f,.178,x-g,d,0,3.7)}for(let h=-1;h<=2;h++){let f=h===-1?[14540255,5]:h===2?it:[12826018,h===0?1:0],p=h===-1?[11184810,5]:[12891295,3],g=Tr.find(x=>x.l===h-1);if(!g)c(h,-11.4,11.4,-9,9,p);else{let x=g.x;c(h,-11.4,x-.96,-9,9,p),c(h,x+.96,11.4,-9,9,p),c(h,x-.96,x+.96,-9,-2.8,p),c(h,x-.96,x+.96,2.8,9,p)}for(let x of[-1,1])l(h,x*11.4,0,.25,18.3,f,h===0||h===1);if(l(h,0,-9,22.8,.22,f,h>=0&&h<2),h===0){for(let x of[-1,1])l(h,x*6.2,9,10.4,.28,[12305862,0]);l(h,0,9,2,.28,xt,!1,2.57,1.03),a(h,0,9,2,0,"entry")}else l(h,0,9,22.8,.25,f,!1);if(h===0||h===1)for(let x of[-1,1]){let d=-9;for(let m of[-6,-.5,5.5]){let T=m-.81;l(h,x*3.4,(d+T)/2,.19,T-d,f),l(h,x*3.4,m,.19,1.62,f,!1,2.57,1.03),a(h,x*3.4,m,1.62,ne/2,"door",m===5.5&&h===0),d=m+.81}l(h,x*3.4,(d+9)/2,.19,9-d,f);for(let m of[-3,2])x===1&&h===0?(l(h,5.92,m,5.04,.19,f),l(h,10.75,m,1.3,.19,f),l(h,9.27,m,1.66,.19,f,!1,2.57,1.03),a(h,9.27,m,1.66,0,"door",!0)):l(h,7.4*x,m,8,.19,f);F(e,x*7.42,h*at+.012,-.5,7.73,.02,4.76,[14404281,4],0,3.2)}for(let x of h===-1?[0]:[-7.4,0,7.4])for(let d of[-6,-.5,5.5])h===-1&&d>0||(is(e,x,h*at+2.61,d),je(r,x,h*at+2.52,d,.115,.141,.115,_n))}c(3,-11.65,11.65,-9.25,9.25,He);for(let{l:h,x:f}of Tr){for(let p=0;p<18;p++)F(e,f,h*at+p*.2+.091,2.8-(p+.5)*5.6/18,1.91,.222,.33,h===-1?[11775655,5]:it);for(let p of[-1,1]){let g=f+.956*p;for(let x of[h,h+1])t.add(x,g,0,.102,5.74);Xe(e,[g,h*at+1,2.87],[g,(h+1)*at+1,-2.8],.066,He);for(let x=0;x<=14;x++){let d=h*at+x*at/14,m=2.8-x*.4;de(e,g,d+.51,m,.032,1,it),de(e,g,d+.57,m,.057,.27,$e)}F(e,g,(h+1)*at+1,0,.092,.104,5.6,it);for(let x=-7;x<=7;x++)de(e,g,(h+1)*at+.5,x*.4,.031,1,we)}if(t.add(h,f,-2.85,1.89,.1),t.add(h+1,f,2.85,1.89,.1),F(e,f,h*at+1.72,-2.814,1.84,3.42,.09,h===-1?we:He),F(e,f,(h+1)*at+.56,2.814,1.86,1.12,.09,He),h===0&&(F(e,f,1.73,-2.889,1.69,1.88,.124,$e),F(e,f,1.73,-2.96,1.52,1.72,.04,[15851475,9]),s("portrait",f,1.71,-3.02)),h===1){a(1,f,3.02,1.79,0,"attic");for(let p of[-1,1])F(e,f+p*.9,5.25,.04,.055,3.32,5.48,He,0,2)}}for(let h of[-1,1])l(-1,h*6.22,5.18,10.36,.3,[11184810,5],!1);a(-1,0,5.18,2.08,0,"vault");for(let h=-1;h<=1;h++)Xe(e,[-10+h*.4,-.54,-8.84],[-10+h*.4,-.54,8.85],.13,we);for(let h=-4;h<=4;h++){F(e,0,10.39,2*h,22.68,.37,.31,He,0,2);for(let f of[-1,1])Xe(e,[f*11,8.02,h*2],[f*8.46,10.36,h*2],.131,He)}function u(h,f,p,g,x,d){let m=De(e,h,f,p);m.rotation.y=g,F(m,0,0,0,1.63,2.03,.095,He),F(m,0,0,.053,1.48,1.88,.041,d?[16752996,17,1.62]:x?[8756140,17,.14]:[10272218,17,.75]);for(let T of[-.71,0,.71])F(m,T,0,.1,.047,1.95,.072,it);for(let T of[-.87,-.25,.43,.92])F(m,0,T,.1,1.54,.045,.07,it);if(F(m,0,-1.035,.13,1.92,.1,.31,xt),x)for(let T of[-1,1]){let A=De(m,T*1.14,0,.059);A.rotation.z=(ae()-.5)*.18,F(A,0,0,0,.61,2,.064,He);for(let v=-5;v<=5;v++)ae()>.15&&(F(A,0,v*.157,.064,.56,.11,.053,it).rotation.x=.29)}else{F(m,0,1.27,.14,2.81,.036,.055,$e);for(let T of[-1,1])for(let A=0;A<5;A++)de(m,T*(.73+A*.115),-.15,.201+A%2*.063,.093,2.77,[12883584,14],.137,6)}}for(let h of[-1,1])for(let f=0;f<=1;f++){let p=f*at+1.86;for(let g of[5.4,9.34])u(g*h,p,9.21,0,!0,f&&h===1&&g<7),u(g*h,p,8.78,ne,!1);u(h*7.3,p,-8.78,0,!1),u(h*11.17,p,-.55,-h*ne/2,!1)}u(0,5.38,9.21,0,!0),u(0,5.38,8.78,ne,!1);for(let h of[-1,1]){for(let f of[3.58,7.18,10.69])F(e,0,f,9.128,23.33,.18,.57,[12237490,5],0,2);for(let f of[2.78,11.29])de(e,h*f,3.6,9.25,.189,7.2,xt,.273),de(e,h*f,7.1,9.25,.419,.23,xt);F(e,h*6.12,12.19,0,13.43,.37,19.5,we,0,3.3).rotation.z=-h*.261;for(let f=0;f<2;f++){let p=h*(2.5+f*.47);de(e,p,1.78,11.31,.153,3.56,[10593188,0],.219),t.add(0,p,11.31,.41,.41);for(let g of[.24,3.43])de(e,p,g,11.31,.269,.35,xt)}F(e,h*1.55,4.31,10.42,3.87,.18,3.49,we).rotation.z=-h*.396,is(e,h*1.59,2.71,9.55)}F(e,0,3.64,10.54,6.65,.24,3.12,xt);for(let h=0;h<29;h++)F(e,0,10.86+h*.114,9,23.78-h*.802,.121,.46,He,0,2);for(let h of[-7,6,0]){let f=De(e,h,0,9.77),p=h?7.19:3.71;for(let g=0;g<19;g++)F(f,0,p+g*.168,0,6.58-g*.34,.17,1.38,[11187388,0],0,2);for(let g of[-1,1])F(f,g*1.72,p+1.68,0,5.12,.23,2.02,we).rotation.z=-g*.786;en(f,0,p+1.3,.73,.604,.095,it),de(f,0,p+1.3,.715,.56,.08,Jt,.56,22).rotation.x=ne/2}for(let h of[-1,1]){F(e,h*9,-.08,14,15,.14,20,[4805690,7],0,2),l(0,h*14,15,.51,12,[9213068,5],!1,0,2.8),l(0,h*8,21,12,.54,[9868426,5],!1,0,2.33),F(e,h*2.35,1.69,21,.78,3.38,.86,[12961207,5],0,2),F(e,h*2.35,3.45,21,1,.19,1,xt),je(e,h*2.35,3.73,21,.231,.269,.23,we);for(let f=0;f<10;f++){let p=h*(4+ae()*9),g=10+ae()*10;Jf(e,p,g,1+ae()*.45),t.add(0,p,g,.59,.59);for(let x=0;x<8;x++){let d=p+ae()*2-1,m=g+ae()*2-1;Xe(e,[d,0,m],[d+ae()-.5,.3+ae()*.65,m+ae()-.5],.097,[5464382,5],0,4)}}}F(e,0,-.071,15.77,4.27,.14,13.67,[11646388,7],0,2.5),a(0,0,21,4,0,"gate"),F(e,0,-.08,76,45,.13,109,[5856351,5],0,3.1);for(let h=0;h<21;h++)F(e,0,.001,31+h*4,.09,.014,2.1,xt);for(let h of[-4,4])F(e,h,0,79,.14,.012,97,un);for(let h of[-1,1])for(let f=0;f<12;f++){let p=28+f*8.5;if(f===4||f===8){F(e,h*15,-.019,p,22,.03,7,[6908259,5]);continue}let g=h*(10+ae()*2),x=5+ae()*6;F(e,g,x*.5,p,7,x,8,[10130830,0],0,4),F(e,g,x,p,7.5,.27,8.35,we);for(let d=1.6;d<x-1;d+=2.9)for(let m of[-2,1.8])F(e,g-h*3.51,d,p+m,.076,1.37,1.63,ae()>.69?_n:Jt);f%2?(de(e,4.9*h,2.7,p,.067,5.4,we),Xe(e,[4.9*h,5.36,p],[h*3.65,5.6,p],.05,we),F(e,h*3.64,5.57,p,.65,.103,.38,_n)):Jf(e,h*5.2,p,.86)}return Zf(o),qf(o),Mt(e,6),Mt(r),o}function Jf(i,e,t,n){let r=De(i,e,0,t),s=[5587777,2];Xe(r,[0,0,0],[.17,4*n,0],.32*n,s,.114);for(let o=0;o<6;o++){let a=Math.sin(o*2.4)*n,l=Math.cos(o*2.4)*n,c=n*(2+ae()*2);Xe(r,[.1,c,0],[a,c+1,l],.091,s,.063,5);for(let u of[-1,1])Xe(r,[a,c+1,l],[a*1.85+u*.53,c+1.43+ae()*1.6,l*1.9],.056,s,.007,4)}}var dh=11828314,dl=2169883,js=[16773335,12],pl=[15722980,13],Qs=[16774890,14],ml=[15260612,15],gl=[15261391,0],fh=[5721928,5],eo=2*ne;function yi(i,e,t,n=0,r=16){return xi(i,e,r,t.length-1,(s,o,a,l)=>{let[c,u,h,f=0,p=0]=t[l],g=eo*(s-.5),x=1+n*(Math.sin(g*5+o*1.7)+.46*Math.cos(g*3-o*6));return[p+u*Math.sin(g)*x,c,f+h*Math.cos(g)*x]})}function Dx(i,e){let t=[[0,.025,.096,.014],[.044,.05,.058,.056],[.12,.071,.04,.074],[.23,.081,.017,.101],[.31,.087,.009,.106],[.39,.092,.002,.111],[.49,.098,0,.115],[.55,.098,0,.11],[.61,.098,0,.112],[.677,.099,0,.12],[.78,.099,0,.118],[.89,.093,0,.111],[1,.082,0,.092]],n=(s,o)=>Math.exp(-s*s-o*o);xi(i,[16775669,e?11:10],44,36,(s,o)=>{let a=0;for(;t[a+1][0]<o;)a++;let l=(o-t[a][0])/(t[a+1][0]-t[a][0]),[,c,u,h]=t[a].map((A,v)=>A+(t[a+1][v]-A)*l),f=(s-.5)*ne,p=Math.sin(f),g=Math.abs(p),x=e?.25:.263,d=(e?.022:.025)*n(p*7.7,(o-.397)*7.5)+.011*n(p*13,(o-.55)*5),m=.012*n((g-.55)*4,(o-.48)*6),T=.009*n((g-.434)*6,(o-(e?.7:.605))*16);return[c*p,o*x-.084,u+h*Math.cos(f)+d+m-T+(e?.002:.005)*n(p*4,(o-.245)*21),.5+c*p*(e?4.92:4.03),o]});for(let s of[0,1])xi(i,e||s?dl:9198662,22,s?t.length-6:5,(o,a,l,c)=>{s&&(c+=5);let[u,h,f,p]=t[c],g=(o+.5)*ne;return[Math.sin(g)*h,u*(e?.25:.263)-.084,f+Math.cos(g)*p]});for(let s of[-1,1]){let o=De(i,s*.096,.034,-.003);je(o,0,0,0,.016,.034,.023,e?gl:dh),je(o,s*.01,.002,0,.007,.022,.013,e?dl:8409665)}let r=De(i);je(r,0,.123,-.004,.103,.096,.117,dl,18),e&&je(r,0,.135,.002,.107,.079,.119,1643796,19),xi(r,dl,32,12,(s,o)=>{let a=eo*s,l=Math.cos(a),c=1.95-l*.81,u=o*c;return[.106*Math.sin(u)*Math.sin(a),.068+.151*Math.cos(u),-.011+.131*Math.sin(u)*Math.cos(a)]});for(let s=0;s<(e?121:144);s++){let o=s*2.399963,a=Math.cos(o),l=Math.sin(o),c=Math.sign(l),u=e?.34+ae()*.41:.11+ae()*.076,h=e?.12+ae()*.08:.115,f=ae()*.03,p=[1643797,2169883,3221797,1512469][s%4],g=e?.0018+ae()*.009:.005+ae()*.012;xi(r,p,3,e?11:6,(x,d)=>{let m=(x-.5)*g*(1-d*.85),T=d*(e?1.52:1.58-a*.55),A=.006*Math.cos(17*d+o);if(e){let M=Math.sin(Math.min(1,d*3)*1.57),E=a>.42;return[l*(.092+d*.031)*M+c*(E?.062:.012)*M+A+m,.216-f-d*u,.124*a*M-.025+d*(E?.14:-.079)+m*.62+.013*Math.sin(d*17-o)]}let v=.069+(.155+f*.44)*Math.cos(T);return[(h+A)*Math.sin(T)*l+.028*(1-d)+m,v-.014*d+A,.132*Math.sin(T)*a+.037*(1-d)+m*.5]})}if(e)for(let s=0;s<4;s++)xi(i,ml,24,2,(o,a)=>{let l=(o-.5)*eo,c=1-.075*s;return[.109*Math.sin(l)*c,.122+.014*s+.027*a+.011*Math.sin(l+s*.73),.135*Math.cos(l)*(1-.03*s)-.003]});return Mt(r)}function Ux(i,e,t,n){let r=t?gl:dh,s=De(i,0,-n,0);yi(s,r,[[-.093,.017,.037,.006],[-.074,.023,.048],[-.034,.024,.044],[.015,.026,.032]]);for(let o=0;o<4;o++){let a=(1.5-o)*.021,l=(t?1.93:1)*[.075,.088,.08,.063][o],c=[0,-.077,a],u=[-e*.009,-.077-l*.53,a*1.17],h=[-e*.028,-.076-l*.93,a*1.25];Xe(s,c,u,.011,r,.009),je(s,...u,.0097,.011,.01,r,6),Xe(s,u,h,.009,r,.006),t&&Xe(s,h,[-e*.052,-.083-l,a],.007,2957851,.001)}return Xe(s,[0,-.018,.031],[-e*.018,-.054,.064],.015,r,.012),Xe(s,[-e*.018,-.054,.064],[-e*.035,-.086,.059],.012,r,.008),Mt(s)}function xl(i,e=!1){let t=De(i),n=De(t,0,.91),r=De(n,0,.685,.018),s=e?Qs:js,o=[],a=[];yi(n,s,e?[[0,.145,.116],[.09,.139,.101],[.21,.112,.086],[.34,.147,.108],[.42,.161,.118],[.493,.19,.087],[.534,.134,.078],[.553,.069,.061]]:[[-.028,.185,.126],[.013,.191,.14],[.06,.185,.131],[.116,.177,.132],[.204,.17,.117],[.31,.19,.138],[.403,.213,.141],[.467,.218,.125],[.493,.195,.112],[.538,.112,.085],[.55,.07,.07]],.034,26),yi(n,e?gl:dh,[[.491,.081,.076],[.562,.063,.065],[.647,.06,.062,.015],[.68,.071,.065,.016]]);let c=Dx(r,e),u;if(e){u=De(n),xi(u,Qs,72,15,(v,M,E)=>{let C=eo*v,R=1+.088*Math.sin(C*13+2*M)+.06*Math.sin(7*C-3*M),y=.122-(1.024-.097*Math.sin(C*8)-.066*Math.cos(C*17))*M;return[Math.sin(C)*(.137+.172*M)*R,y,Math.cos(C)*(.102+.194*M)*R-.095*M*M]});for(let v=0;v<19;v++){let M=eo*v/19;xi(u,v%5?Qs:ml,2,7,(E,C)=>{let R=M+.16*(E-.5)*(1-C*.77),y=.22+.144*C+.033*Math.sin(M+C*6);return[Math.sin(R)*y,-.258-C*(.522+.16*Math.cos(M*7)),Math.cos(R)*y-.107*C]})}Mt(u);for(let v=0;v<5;v++)de(n,0,.532+v*.015,0,.069,.023,ml,.085,18);for(let v of[-1,1])Xe(n,[0,.396,.124],[v*.076,.54,.04],.007,$e);je(n,0,.392,.126,.024,.038,.009,$e),je(n,0,.392,.137,.018,.028,.007,2233112)}else{yi(n,pl,[[.492,.133,.095],[.522,.116,.111],[.567,.104,.091],[.591,.092,.081]]);for(let v of[-1,1]){let M=De(n,.079*v,.422,.126);M.rotation.z=-v*.414,F(M,0,0,0,.059,.236,.023,js,.009),F(n,v*.106,.322,.127,.133,.101,.027,js,.013),F(n,v*.106,.366,.15,.138,.049,.015,js,.006),je(n,v*.106,.359,.161,.007,.007,.003,$e),Xe(n,[v*.094,.551,.042],[v*.103,.225,.204],.009,yt),Xe(n,[v*.151,.144,.085],[v*.076,.071,.139],.009,fh)}for(let v=0;v<6;v++)je(n,.003,.075+v*.059,.137,.009,.009,.006,we);F(n,0,.21,.128,.018,.41,.018,fh)}let h=e?null:uh(n,0,.211,.187);h&&Mt(h);for(let v of[-1,1]){let M=De(n,v*(e?.172:.202),.465,0),E=e?.386:.305,C=De(M,0,-E,0);yi(M,s,[[-E-.03,.041,.045],[-E,.065,.071],[-E+.048,.057,.061],[-E*.6,.066,.072],[-.05,.081,.086],[.002,.073,.079],[.044,.053,.061],[.055,.019,.027]],.04);let R=Ux(C,v,e,E);yi(C,e?ml:js,[[-E,.034,.039],[-E+.022,.045,.045],[-E+.078,.049,.057],[-E*.49,.062,.065],[-.04,.063,.069],[.018,.059,.06],[.044,.034,.037]],.043),de(C,0,-E+.025,0,.048,.045,e?Qs:pl,.042),a.push([M,C,R,v]);let y=De(t,v*.093,.925,0),_=De(y,0,-.432,0);yi(y,e?Qs:pl,[[-.477,.051,.056],[-.423,.066,.078],[-.36,.063,.07],[-.18,.084,.093],[-.044,.098,.119],[.049,.083,.101]],.028),yi(_,e?gl:pl,[[-.425,.045,.046],[-.381,.057,.058],[-.343,.05,.052],[-.24,.058,.061,-.012],[-.116,.068,.071,-.014],[.023,.061,.071]],.033);let w=De(_,0,-.408,.015);yi(w,yt,[[-.065,.063,.142,.037],[-.036,.068,.139,.04],[.003,.061,.11,.027],[.045,.055,.067],[.083,.062,.061]]),F(w,0,-.069,.043,.125,.032,.277,fh,.014);for(let P=0;P<3;P++)F(w,0,.018+P*.014,.1-P*.015,.081,.007,.009,we);o.push([y,_,w,v])}for(let[v,M,E]of[...a,...o])Mt(E),Mt(M),Mt(v);Mt(r),Mt(n),e&&t.scale.set(1.02,1.215,1.04);let f=0,p=0,g=0,x=0,d=0,m=0,T={root:t,head:r,animate:A,phase:0,behavior:"idle",speaking:!1};function A(v,M,E,C=!1,R=0,y=T.behavior){let _=1-Math.exp(-M*9),w=y==="panic",P=y==="attacking",U=E>3||w;f+=(Math.min(1,E*.62)-f)*_,p+=((w?1:R)-p)*_,g+=((P?1:y==="chasing"?.74:y==="stalking"?.41:0)-g)*_,v>d&&(x=(ae()-.5)*(e?.73:.45+p*.75),d=v+.44+ae()*2.13),m=T.phase*ne;let z=Math.sin(m)*f,Y=Math.sin(v*(e?1.7:2.28)+p*Math.sin(6*v)),W=e?Math.pow(Math.max(0,Math.sin(v*2.53)),22):0;n.position.y=.91+Y*(.005+p*.004)-.015*f*Math.abs(Math.sin(m)),n.rotation.y=z*.119+x*.15+(C?Math.sin(v*.917)*.016:0),n.rotation.x=C?-.036:.08*f+p*.103+(e?.157+.182*g:0),r.rotation.y+=((C?-.76*Math.max(0,Math.sin((v-2)*.572)):x+.092*Math.cos(v*1.28))-r.rotation.y)*_,r.rotation.z=e?.264*Math.sin(v*.795)+.31*W:.033*Y+p*.044*Math.sin(v*5),r.rotation.x=(e?-.095-.18*g+.24*W:.044+.08*p)+.034*Math.sin(v*2.7),c.rotation.z=e?-.056*z-.025*Y:-.012*z,u&&(u.rotation.x=-n.rotation.x+.092*f,u.rotation.y=-n.rotation.y*.87,u.rotation.z=z*.074),e?Dt.alarm.value=P?Math.min(1,g*1.87):g*.5+W*.28:(Dt.nerve.value=p,Dt.jaw.value=T.speaking?.52+.43*Math.sin(v*18):p*.44,Dt.blink.value=Math.pow(Math.max(0,Math.cos(1.79*v+.34*Math.cos(2.4*v))),200));for(let[Z,G,se,re]of a){let xe=p*(re===1?.71:.37);Z.rotation.z=re*(C?.044:.137+.026*Y+.078*p+g*.106),Z.rotation.x=C?-.98+.048*re*Math.sin(v*.917):z*re*(U?.75:.51)-(e?.14+g*(1.09+re*.28):.094+xe*.51),G.rotation.x=C?-.97-.023*re*Math.sin(v*.917):e?-.22-.21*Math.sin(v*2+re)-g*.39:-.31-(U?.82:.13)*f-xe,se.rotation.x=C?-.58:e?.21+.264*Math.sin(v*3+re):-.12-.13*p}for(let[Z,G,se,re]of o){let xe=Math.max(0,re*Math.cos(m))*f;Z.rotation.x=C?-1.36:-z*re*(U?.78:.54)-xe*.33,G.rotation.x=C?1.44:.057+xe*(U?1.36:.81),se.rotation.x=C?0:-(Z.rotation.x+G.rotation.x)*(.96-.45*xe)}h&&(h.visible=!C,h.rotation.z=.093*z,h.position.y=.211+.013*f*Math.sin(m*2))}return T}function Kf(i){let e=De(i),t=De(e),n=De(e),r=[4212048,8],s=[4079942,5],o=[5399404,8,0,.8];F(t,0,.38,0,2.14,.18,4.31,r,.077),F(t,0,1.88,.18,2.128,.121,2.81,r,.056),F(t,0,.828,-1.053,2.089,.593,.57,r,.102),F(t,0,1.129,-1.061,2.072,.083,.54,yt,.039),F(t,0,.682,0,.351,.433,1.83,r,.064),de(t,0,.998,-.429,.019,.29,we),je(t,0,1.141,-.429,.047,.066,.056,yt);for(let l of[-1,1]){let c=l*.519;F(t,c,.698,.224,.71,.24,.87,s,.11),F(t,c,1.112,.551,.72,.932,.193,s,.083).rotation.x=.132,F(t,c,1.589,.617,.459,.299,.174,r,.068),F(t,l*1.033,.789,.032,.126,.673,2.99,r,.051),F(t,l*.95,.909,.063,.151,.093,.88,yt,.041),F(t,l*1.012,1.433,.67,.092,.848,.163,yt),Xe(t,[l*1.01,1.109,-1.344],[l*.962,1.86,-.946],.064,r),Xe(t,[l*1.01,1.109,1.57],[l*.96,1.86,1.388],.087,r),F(t,l*1.148,1.165,-.77,.25,.135,.11,Jt,.042),F(n,l*1.064,.854,-.15,.019,.046,.26,we);for(let u of[-1,1]){let h=de(n,l*.947,.44,u*1.421,.441,.272,yt,.441,20);h.rotation.z=ne/2,de(n,l*1.095,.44,u*1.421,.272,.044,we,.272,16).rotation.z=ne/2}F(n,l*.723,.824,-2.262,.505,.188,.052,_n,.025),F(n,l*.723,.814,2.201,.51,.187,.041,Hi)}F(n,0,.711,-1.804,2.12,.642,.94,o,.134),F(n,0,.71,1.803,2.12,.642,.834,o,.134),F(n,0,.91,1.375,2.02,.315,.38,s,.057),F(t,0,1.674,-.895,.424,.158,.046,yt,.022),F(t,0,1.673,-.868,.396,.127,.019,Jt,.009),de(t,0,1.805,-.91,.013,.129,we);for(let l of[-1,1]){let c=-.521+.13*l;de(t,c,1.076,-.734,.119,.052,yt,.119,20).rotation.x=ne/2,en(t,c,1.076,-.699,.101,.005,[10016998,-1,.87]),Xe(t,[c,1.076,-.688],[c+.053,1.144,-.687],.005,Hi);for(let u=0;u<12;u++)F(t,c+.084*Math.sin(u*ne/6),1.076+.084*Math.cos(u*ne/6),-.692,.006,.012,.007,_n)}F(t,0,.925,-.733,.348,.331,.089,yt,.014),F(t,0,.969,-.68,.301,.157,.021,[4416624,8,.95]);for(let l=-3;l<=3;l++)de(t,l*.044,.841,-.668,.017,.041,l===0?Hi:we).rotation.x=ne/2;for(let l=0;l<5;l++)F(t,.555,1.039+l*.019,-.739,.614,.012,.115,yt);let a=De(e,-.515,1.133,-.473);a.rotation.x=-.37,en(a,0,0,0,.269,.029,yt),je(a,0,0,0,.103,.071,.061,r);for(let l=0;l<3;l++)Xe(a,[0,0,0],[.263*Math.sin(l*2.094),-.263*Math.cos(l*2.094),0],.024,we);return Mt(t),Mt(n),Mt(a),{root:e,wheel:a}}async function jf(i){let e=new tl({canvas:he("view"),antialias:!1,powerPreference:"high-performance",alpha:!1}),t=new Ts,n=new Bt(67,1,.04,92);t.background=new Je(2373957);let r=new Bt(66,1,.13,16),s=new Gr({side:hn}),o=new ln(512,512,{depthTexture:new or(512,512,zi)});Dt.shadow.value=o.depthTexture,await Pf(_=>i(.1+_*.34));let a=()=>new Promise(requestAnimationFrame);await a();let l=$f(t);i(.63),await a();let c=Kf(t),u=xl(t,!0),h=xl(t),f=xl(t,!0);f.root.visible=!1,Object.assign(l,{scene:t,camera:n,vehicle:c,foe:u,friend:h,echo:f});let p=new Ht(new ar(76,38,19),new Yt({uniforms:{cloud:Dt.sky,lightning:Dt.lightning},side:Zt,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D cloud; uniform float lightning; varying vec2 v;void main(){gl_FragColor=vec4(texture2D(cloud,v).rgb*(.84+lightning),1.);}"}));p.rotation.y=Math.PI/2+.52,p.renderOrder=-2,t.add(p);let g=new Lt,x=[];for(let _=0;_<1150;_++){let w=ae()*32-16,P=ae()*13,U=ae()*17+9.4;x.push(w,P,U,w+.04,P-.3,U+.012)}g.setAttribute("position",new pt(x,3));let d=new Es(g,new Vr({transparent:!0,opacity:.175,color:11193583,depthWrite:!1}));t.add(d),Lf();let m=l.geo.children.filter(_=>_.isMesh);for(let _ of m)_.geometry.computeBoundingBox();let T=new Lt,A=new Float32Array(1260);for(let _=0;_<A.length;_++)A[_]=ae()*12-6;T.setAttribute("position",new Ot(A,3));let v=new Cs(T,new Hr({size:.019,color:14669252,opacity:.39,transparent:!0,depthWrite:!1}));t.add(v);let M=0,E=0,C=1,R=0,y=0;return l.draw=(_,w,P,U,z,Y)=>{w>0&&++R>45&&(y>1.92?C=Math.max(.65,C-.08):y<1.17&&(C=Math.min(1,C+.04)),R=0,y=0),y+=Math.min(.1,w);let W=innerWidth/innerHeight,Z=n.position;ct.gentle&&(Dt.lightning.value=0);let G=Z.z>8.3;p.position.copy(Z),p.visible=G||Z.z>2&&Math.abs(Z.x)<3.47,d.visible=G&&!Y&&ct.quality>0,d.position.y=-(_*8%5);let se=Z.z>22,re=Z.z<8.5&&Math.abs(Z.x)<11.35;for(let X of m){let te=X.geometry.boundingBox,ve=re&&te.min.y>Z.y+5.25,ce=te.max.y<(re?Z.y-5.3:Math.min(-.2,Z.y-5.3)),Le=re&&te.min.z>11.94&&Math.abs(Z.x)>3.4,Ne=G&&te.max.y<-.23,Ze=te.min.z>28&&(!se||te.min.z>Z.z+63),bt=Z.z>41&&te.max.z<8.5;X.visible=!(ve||ce||Ze||bt||Ne||Le)}for(let X of[h.root,u.root,f.root]){if(!X.visible&&X!==f.root)continue;let te=X.position;for(let ve of X.children)ve.visible=Y||Math.abs(te.y+1.5-Z.y)<4.5}let xe=Math.min(devicePixelRatio,[768,1152,1584][ct.quality]/Math.max(innerWidth,innerHeight))*C,le=Math.floor(innerWidth*xe),Be=Math.floor(innerHeight*xe);(M!==le||E!==Be)&&(M=le,E=Be,e.setSize(M,E,!1)),n.aspect=W,n.fov=Y?72:U?54:69,n.updateProjectionMatrix(),v.visible=!Y,v.position.copy(n.position),v.rotation.y=_*.032,v.position.y+=Math.sin(_*.51)*.37,Dt.drive.value=Y?1:0,Dt.time.value=_,Dt.power.value=z,Dt.beam.value=P,l.lights.visible=z>.4,r.position.copy(n.position),r.quaternion.copy(n.quaternion),r.updateMatrixWorld(),Dt.lightMatrix.value.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Dt.shade.value=P>.12&&ct.quality>0?1:0;for(let X of l.mirrors)X.visible=X.position.distanceTo(Z)<5.4&&Math.abs(X.position.y-Z.y)<2.06;if(Dt.shade.value){p.visible=d.visible=!1;for(let X of l.mirrors)X.visible=!1;v.visible=!1,t.overrideMaterial=s,e.setRenderTarget(o),e.render(t,r),e.setRenderTarget(null),t.overrideMaterial=null,p.visible=G||Z.z>2&&Math.abs(Z.x)<3.47,d.visible=G&&!Y&&ct.quality>0;for(let X of l.mirrors)X.visible=X.position.distanceTo(Z)<5.4&&Math.abs(X.position.y-Z.y)<2.06;v.visible=!Y}e.render(t,n)},i(.93),await a(),l}function Qf(i,e,t){let n={},r=[0,0],s=null,o=null,a={KeyE:"use",KeyR:"record",KeyF:"lamp",KeyC:"crouch",KeyI:"bag",Escape:"pause",Space:"use"};for(let f of Object.keys(i))he(f).onclick=()=>i[f]();he("prompt").onclick=i.use,window.onkeydown=f=>{!e()||f.repeat||(n[f.code]=1,a[f.code]&&(f.preventDefault(),i[a[f.code]]()))},window.onkeyup=f=>delete n[f.code];let l=he("view"),c=he("joystick");l.onpointerdown=f=>{!e()||s||(s=[f.pointerId,f.clientX,f.clientY],l.setPointerCapture(f.pointerId))},l.onpointermove=f=>{if(!e()||s?.[0]!==f.pointerId)return;let p=(.65+ct.sensitivity*.029)/Math.max(300,innerHeight);t((f.clientX-s[1])*p,(s[2]-f.clientY)*p),s[1]=f.clientX,s[2]=f.clientY},l.onlostpointercapture=l.onpointerup=l.onpointercancel=f=>{f.pointerId===s?.[0]&&(s=null)};function u(f){if(f.pointerId!==o)return;let p=c.getBoundingClientRect(),g=p.width/2,x=f.clientX-p.x-g,d=f.clientY-p.y-g,m=Math.max(g*.68,Math.hypot(x,d));r=[x/m,d/m],he("thumb").style.transform="translate("+r[0]*80+"%,"+r[1]*80+"%)"}c.onpointerdown=f=>{o===null&&(o=f.pointerId,c.setPointerCapture(o),u(f))},c.onpointermove=u;function h(){o=null,r=[0,0],he("thumb").style.transform=""}c.onlostpointercapture=c.onpointerup=c.onpointercancel=f=>{f.pointerId===o&&h()},document.addEventListener("contextmenu",f=>f.preventDefault());for(let f of["gesturestart","gesturechange","gestureend"])document.addEventListener(f,p=>p.preventDefault(),{passive:!1});return{reset(){n={},h(),s=null},read(f){let p=(g,x)=>(n[g]||0)-(n[x]||0);return t(p("ArrowRight","ArrowLeft")*f*1.94,p("ArrowUp","ArrowDown")*f*1.68),[p("KeyD","KeyA")+r[0],p("KeyW","KeyS")-r[1],n.ShiftLeft||n.ShiftRight]}}}var vl,vi=0,Mi,to=0,ph=1,io=[],gh={phase:0},Ce,rn,j,Ie,Wt="menu",Ut=0,Dn=0,xh=0,_l=1.6,Si=!1,Un=!1,vr=!0,At=!1,Gi=1,yl=!1,Xt=null,rs=null,bi=0,Ml="",no=0,yh="",vh=0,_h=0,Mr=0,mh=!1,nd=!1,Xi=()=>Wt==="play",Vn=(i,e)=>he(i).hidden=!e;function dn(i){Wt=i,Th.reset(),["menu","panel","loading"].includes(i)&&es(0,i,j,0,!1,!1),i!=="panel"&&(Dn=0);for(let e of["hud","menu","loading","finder","skip","sub","blind","overlay"])Vn(e,!1);Vn("hud",Xi()),Vn("loading",Wt==="loading"),Vn("skip",["intro","ending","parting"].includes(Wt)),Wt==="menu"&&(Yc(),he("view").style.filter="",he("vignette").style.background=""),Xi()&&(he("view").style.filter="",Vn("blind",!!Xt),so())}function qi(){dn("play"),ah()}function ei(i,e=2.7){yh=i,vh=Ut+e}function ss(i,e=4.2){Ml=i,no=Ut+e}function ti(...i){io=i.slice(1).map(e=>[e,e==="portraitReply"?1.65:3.75]),ss(i[0],3.9)}function Mh(i){if(Vn("sub",!!i&&ct.subtitles),!i||he("sub").dataset.line===qe(i))return;let e=he("sub");e.dataset.line=qe(i);let[t,n]=qe(i).split(" \u2014 ");if(e.textContent="",n){let r=document.createElement("b");r.textContent=t,e.append(r)}e.append(document.createTextNode(n||t))}function br(){dn("menu")}function bh(i,e=!1){Zc(i,e,()=>{ll(),j&&so()})}function id(i=!1){fn(i?"end":"credits",(i?Pn("after"):"")+Pn("credit")+Pn("with"),[["menu",br]])}function rd(){if(!Xi())return;!Xt&&Ie.stage!==13&&rn.state!=="chasing"&&Sl(),At&&(ns(),ts()),dn("panel");let i=()=>fn("pause",Pn("obj"+Ie.stage),[["resume",qi],["bag",bl],["help",()=>fn("help",Pn("guide")+Pn("keys"),[["back",i]])],["settings",()=>bh(i)],["retry",()=>ro(!0)],["menu",br]]);i()}function bl(){At&&(ns(),ts()),dn("panel");let i=Ie.items.map(qe).join(" \xB7 ");fn("bag",Pn("obj"+Ie.stage)+"<p>"+qe("inventory")+" \u2022 "+(i||qe("empty"))+"</p>",[...Ie.notes.map(e=>[e,()=>Wi(e,bl)]),...In("tape")?.length?[["tape",()=>Gf(bl)]]:[],["resume",qi]])}function Wi(i,e=qi){dn("panel"),fn(i,Nf(i),[["close",e]])}function Sl(){Ie.position={...j},Ie.chapter=qc(Ie.stage),Ie.swings=Ce.layout.doors.map(e=>e.sign),Ie.doors=Ce.layout.doors.map(e=>!!e.open);let i=In("game");i&&i.stage!==Ie.stage&&Kn("backup",i),Kn("game",Ie)||ei("nosave")}function yn(i){io=[],no=vh=0,Ie.stage=i,i===3&&ti("fuseFound","fuseReply"),i===8&&ti("letterReply"),i===9&&(ti("atticWhisper"),Ye("hiss",j)),i===10&&ti("counts"),i===12&&ti("lastFilm"),Mr=0,bi=0,i===5&&(Ye("knock",{x:0,y:3.6,z:5}),ti("chat3","portraitReply","portraitEnd")),i===6&&(Ce.foe.root.visible=!1,ss("panic"),Ye("hiss",Ce.friend.root.position)),i===7&&(rn.reset(7),ti("alone","aloneReply")),i===13&&(Sn(Ce.layout.doors.find(e=>e.id==="gate"),!0,null,"slam",Ye),ss("vow"),rn.final(),Ye("ghost",Ce.foe.root.position));for(let e of Ce.layout.doors)e.id==="entry"&&(e.locked=i>=7&&i<13,(i===7||i===13)&&Sn(e,i===13,null,"slam",Ye)),e.id==="attic"&&(e.locked=i<9),e.id==="vault"&&(e.locked=i<11);Sl(),so()}function Sh(i){i||(Kn("tape",null),Kn("backup",null),Kn("game",null)),ts(),Ie=i||{stage:0,items:[],notes:[],base:null,position:{x:0,y:0,z:24.27,yaw:0,pitch:.16}},j={...Ie.position},_l=1.62,Si=Un=At=yl=!1,vr=!0,Gi=1,bi=_h=Mr=0,yh=Ml="",Xt=rs=Mi=null,vi=0,io=[],gh.phase=0,vl.reset();for(let[e,t]of Ce.layout.doors.entries())wr(t,Ie.doors?.[e]??t.defaultOpen,Ie.swings?.[e]),t.locked=!1;for(let e of Ce.items)(e.slide||e.cupboard)&&(e.slide&&(e.slide.position.z=0),e.out=!1);Qn(Ce.friend,1.71,0,23,ne),i&&i.stage>1&&i.stage<=6&&Qn(Ce.friend,1.45,0,7.26,ne),Qn(Ce.vehicle,-1.88,0,25.61),Ce.vehicle.root.rotation.y=0,rn.reset(Ie.stage),yn(Ie.stage),Ce.friend.root.visible=Ie.stage<7;for(let e of Ce.layout.doors)wi(e,j.x,j.z,.235)&&Math.abs(e.y-1.35-j.y)<.65&&(e.open&&wr(e,!0,-e.sign),wi(e,j.x,j.z,.235)&&wr(e,!1));if(Ce.layout.hit(j.x,j.z,j.y))e:for(let e=.12;e<2;e+=.12)for(let t=0;t<24;t++){let n=j.x+e*Math.sin(t*ne/12),r=j.z+e*Math.cos(t*ne/12);if(!Ce.layout.hit(n,r,j.y)&&Math.abs(ho(n,r,j.y)-j.y)<.17){j.x=n,j.z=r;break e}}wh(.5),i||ei(matchMedia("(pointer:coarse)").matches?"tip":"tipPC",6),qi()}async function ro(i=!1){if(!mh){mh=!0,dn("loading"),he("progress").value=0,he("issue").textContent="";try{let e=ah();if(!Ce){Ce=await jf(n=>he("progress").value=n);let{layout:t}=Ce;for(let n of t.doors)n.defaultOpen=n.open;t.add(0,-1.88,25.61,2.18,4.52,"tall"),rn=Xf(Ce),vl=kf(Ce)}await e,he("progress").value=1,i&&In("game")?Sh(In("game")):(j={x:0,y:0,z:120,yaw:0,pitch:0},Ce.marks.visible=!1,vl.reset(),Ce.friend.startle=0,Ce.foe.root.visible=!1,Ce.friend.root.visible=!0,dn("intro")),nd=!0,xh=performance.now()}catch(e){console.error(e),he("issue").textContent=qe("loadfail");let t=document.createElement("button");t.textContent=qe("back"),t.onclick=br,he("issue").append(t)}finally{mh=!1}}}function sd(){dn("panel"),id(!0)}function od(){Ce.friend.root.visible=!1,Ce.vehicle.root.position.set(-1.88,0,25.61),j.x=0,j.z=6.49,j.y=0,j.yaw=0,j.pitch=0,At=!1,Si=!1,yn(7),qi()}function ed(){At=!1,Un=!1;let i=Ce.friend;Qn(i,1.21,0,7.47,ne),i.root.rotation.y=Math.atan2(.77-i.root.position.x,6.42-i.root.position.z),i.behavior="afraid",Ce.echo.root.visible=!1,dn("parting")}function Nx(){Ce.echo.root.visible=!1,Ce.inGlass=!1,dn("attack"),Ye("scream",Ce.foe.root.position)}function Fx(){dn("panel");let i="";function e(){let t='<h2 dir="ltr">'+(i||"\u2014 \u2014 \u2014")+"</h2>";fn("dial",t,[..."1234567890"].map(n=>[n,()=>{if(i+=n,i.length<3){e();return}if(i==="417"){let r=Ce.items.find(s=>s.id==="vault");r.locked=!1,Sn(r,!0,j,"hand",Ye),yn(11)}else ei("wrong"),rn.hear(j,10),Ye("knock",j);qi()}]).concat([["back",qi]]))}e()}function Ox(){if(!Xi())return;if(Xt){Xt=null,to=j.yaw,Ye("creep",j);return}if(Mi)return;let i=rs;if(!i)return;if(i.hide){At&&ns(),rs=null,rn.hide(j,Un,vr),Xt=Mi=i,vi=0,to=j.yaw,Ye("creep",i),At=Si=!1,he("blind").className=i.hide,j.yaw=i.yaw,j.pitch=0,Vn("blind",!0);return}let{id:e}=i,t=Ie.stage;if(e==="friend"){t===6&&j.z>5.3&&Hn(j)===0?ed():ti(t===6?"panic":"chat"+(t<2?0:t<4?1:t===4?2:3));return}if(rn.hear(j,7),e==="entry"&&t===6){ed();return}if(i.leaf){if(!Cl(i,j))return;if(e==="entry"&&i.locked){Ye("locked",i),ei("sealed");return}if(e==="attic"&&t===8)i.locked=!1,Sn(i,!0,j,"hand",Ye),yn(9);else if(e==="vault"&&t===10){Fx();return}else if(i.locked){Ye("locked",i),ei(i.id==="vault"?"needCode":"locked");return}else{if(i.motion)return;if(i.open&&wi(i,j.x,j.z,.26,0)){ei("stepBack");return}Sn(i,!i.open,j,"hand",Ye)}e==="gate"&&t===0&&(yn(1),ti("chat0","gateReply","gateEnd")),e==="entry"&&t===1&&(yn(2),ss("chat1"));return}Ye("click",i),e==="cabinet"?(i.out=!i.out,Ye("door",i),i.out&&!Ie.notes.includes("rule")&&(Ie.notes.push("rule"),Sl(),Wi("rule"))):e==="drawer"?(i.out=!i.out,i.item==="fuse"&&t===2?(Ie.items.includes("fuse")||Ie.items.push("fuse"),yn(3),ei("fuse")):i.item==="key"&&t===7?(Ie.items.push("key"),Ie.notes.push("letter"),yn(8),Wi("letter")):i.item==="key"&&t>=8&&Wi("letter")):e==="breaker"?t===3?(Ie.items=Ie.items.filter(n=>n!=="fuse"),yn(4),Ye("static"),ti("chat2","stepsReply","stepsEnd")):ei(t<3?"needFuse":"on"):e==="salon"||e==="dining"?t===4?(Ie.base=e,yn(5)):t===12&&e===Ie.base?(yn(13),At=!1):ei(t<4?"needPower":Ie.base||"ready"):e==="tv"?(Ye("static",i),ss("static"),Mr=2):e==="press"?(Ie.notes.includes(e)||(Ie.notes.push(e),Sl()),Wi(e)):e==="portrait"||e==="plate"?Ie.notes.includes(e)?Wi(e):e==="portrait"&&t<5?(dn("panel"),fn("portrait",Pn("still"),[["back",qi]])):(At||ts(),At=!0,ei("recordhint")):e==="reel"&&t>=11&&(t===11&&(Ie.notes.push(e),Ie.items.push(e),yn(12)),Wi(e))}function Bx(){let{camera:i,items:e,friend:t,layout:n}=Ce,r=i.getWorldDirection($n()),s=i.position,o=null,a=0;function l(c,u=c){if(c.leaf&&!Cl(c,j)||c.hide&&((j.x-c.x)*Math.sin(c.yaw)-(j.z-c.z)*Math.cos(c.yaw)<.055||Math.abs(j.y-c.block.l*3.6)>.29))return;let h=$n(u.x,u.y,u.z).sub(s),f=h.length();if(f>c.range||f<.04)return;let p=r.dot(h.normalize()),g=p-f*.038+(c.leaf&&!c.open?.065:0)-(c.leaf&&c.open?.082:0);p<(c.leaf?f<.93?.22:.74:c.hide?.8:.83)||g<=a||n.see(j,{x:u.x,y:j.y,z:u.z},c.block)&&(o=c,a=g)}for(let c of e)c.leaf&&(c.twin&&l(c,lo(c,.82,!0)),l(c,lo(c,.82)),l(c,lo(c,.42)),c.open&&Math.hypot(j.x-c.x,j.z-c.z)<.55&&!(c.id==="entry"&&Ie.stage===6))||c.id==="vault"&&Ie.stage<10&&j.z>5||l(c);if(t.root.visible){let c=t.root.position;l({id:"friend",x:c.x,y:c.y+1.36,z:c.z,range:3.2})}rs=o}function zx(){let i=rs;if(Xt)return qe("leave");if(Mi||!i)return"";let{stage:e}=Ie;return i.id==="friend"||e===6&&i.id==="entry"?qe("talk"):i.leaf&&i.id==="attic"&&e===8?qe("unlock")+" \xB7 "+qe("attic"):i.leaf&&i.id==="vault"&&e===10?qe("enterCode"):i.leaf&&i.motion?qe("movingDoor"):i.leaf&&i.locked?qe("padlock")+" \xB7 "+qe(i.id):i.leaf?i.open?qe("shut"):qe("open")+" \xB7 "+qe(i.id):i.cupboard&&i.out?qe("shut"):i.slide&&i.out?qe("push"):i.rig?qe(e===12&&Ie.base===i.id?"splice":e>=5?Ie.base:"setup"):i.id==="breaker"&&e>=4?qe("on"):qe(i.id)}function wh(i){let{stage:e}=Ie;for(let t of Ce.items)t.leaf&&Dh(t,i,[j,...[Ce.friend,Ce.foe].filter(n=>n.root.visible).map(n=>n.root.position)]),t.cupboard&&(t.cupboard.rotation.y+=((t.out?-2.94:0)-t.cupboard.rotation.y)*Math.min(1,i*6)),t.slide&&(t.slide.position.z+=((t.out?.42:0)-t.slide.position.z)*Math.min(1,i*9)),t.rig&&(t.rig.visible=t.id===Ie.base);Ce.switch.rotation.x+=((e>=4?-.76:.76)-Ce.switch.rotation.x)*Math.min(1,i*7),Ce.screen.visible=Mr>1.1,Ce.screen.visible&&(Mr-=i,Ce.screen.scale.y=.74+Math.random()*.23),Ce.marks.visible=At&&e>=9}var td="";function so(){if(!Ie)return;let i=Ie.stage,e=qe("ch"+qc(i));e!==he("chapter").textContent&&(he("chapter").textContent=e);let t=qe("obj"+i)+(i===12?" \xB7 "+qe(Ie.base):"");t!==td&&(he("task").textContent=t,td=t);for(let[n,r]of[["record",At],["lamp",vr],["sprint",Si],["crouch",Un]])he(n).classList.toggle("on",r)}function kx(i){if(Vn("finder",At),!At){bi=0;return}_h+=i,he("rec").textContent="\u25CF "+qe("recording"),he("counter").textContent=new Date(_h*1e3).toISOString().slice(11,19);let e=rs?.id;e==="portrait"&&Ie.stage===5||e==="plate"&&Ie.stage===9?(bi+=i,he("prompt").textContent=qe("recording")+" "+Math.min(100,Math.floor(bi*64))+"%",bi>1.56&&(Ie.notes.push(e),yn(Ie.stage+1),ns(),At=!1,Wi(e))):bi=0}function Vx(i){let{camera:e,layout:t,friend:n,foe:r}=Ce,s=Ie.stage,[o,a,l]=Th.read(i);vi=Math.min(1,Math.max(0,vi+i*(Xt?2.45:-2.95))),!vi&&!Xt&&Mi&&(Mi=null,Vn("blind",!1)),he("blind").style.opacity=vi;let c=Math.max(1,Math.hypot(a,o)),u=!Mi&&Math.hypot(a,o)>.13,h=(Si||l)&&!Un&&!yl&&u;h?(Gi-=i*.148,Gi<=0&&(yl=!0,Si=!1,so())):(Gi=Math.min(1,Gi+i*.116),Gi>.34&&(yl=!1)),he("stamina").style.opacity=Gi>=1?0:1,he("stamina").firstElementChild.style.width=Math.max(0,Gi*100)+"%";let f=u?h?5.39:Un?1.38:2.79:0,p=Math.cos(j.yaw),g=Math.sin(j.yaw);if(f){let C={...j};t.move(j,(g*a+p*o)*i*f/c,(-p*a+g*o)*i*f/c);let R=It(j,C);f=R/Math.max(.001,i),co(gh,R,f)&&(Qr(j,"player",f),rn.hear(j,Un?1.6:h?12:4.7))}let x=vi*vi*(3-2*vi);_l+=((Un?.97:1.605)-_l)*Math.min(1,i*11);let d=Math.cos(gh.phase*2*ne)*Math.min(1,f*.55)*(ct.gentle?.25:1);e.position.set(j.x,j.y+_l+.019*d,j.z);let m=j.yaw;if(Mi){let C=Mi,R=C.yaw,y=C.hide==="wardrobe"?.224:.122,_=$n(C.x+Math.sin(R)*y,j.y+(C.hide==="bed"?.234:1.474),C.z-Math.cos(R)*y);e.position.lerp(_,x),Xt&&(m=to+Math.atan2(Math.sin(j.yaw-to),Math.cos(j.yaw-to))*x)}if(e.rotation.set(j.pitch,-m,.007*d+.016*Math.sin(x*ne),"YXZ"),s===13&&j.z>23.54){dn("ending");return}if(wh(i),Ut>=no&&io.length&&ss(...io.shift()),n.speaking=Ut<no&&/^(chat.|gateEnd|fuseReply|stepsEnd|portraitEnd|panic)$/.test(Ml),s<7&&rn.friend(i,Ut,j,s,!1),s===5){let C=At&&Hn(j)===0&&j.z<-3&&Math.hypot(j.x+1.75,j.z+3)<4;if(r.root.visible=C,C){let R=Math.min(1,bi/1.26);Qn(r,-1.75,-.25,-3.18,ne-.88*(1-R)),r.animate(Ut,i,0,!1,.68,"stalking")}Mr===0&&j.z<4&&(Mr=1,Ye("knock",{x:0,y:3.6,z:-5}))}else s>=7&&rn.tick(i,Ut,j,Un,vr,!!Xt,s,Nx);if(!Xi())return;let T=vl.tick(i,Ut,j,s,At,Xt,f,rn.state);ct.gentle&&(T.lamps=Math.max(.82,T.lamps),T.beam=1),Bx();let A=zx();he("prompt").textContent!==A&&(he("prompt").textContent=A),he("notice").textContent=vh>Ut?qe(yh):"",Mh(Ut<no?Ml:""),kx(i),so();let v=rn.state==="chasing"||rn.state==="attacking",M=At&&(r.root.visible&&It(j,r.root.position)<6||Ce.marks.visible&&Hn(j)===2);he("view").style.filter=At?"saturate(.25) contrast(1.27) brightness("+(M&&!ct.gentle?1.3+Math.sin(Ut*41)*.32:1.25)+")":"",he("vignette").style.background=v?"radial-gradient(transparent 46%,rgba(112,8,2,"+(.34+.1*Math.sin(Ut*9))+"))":"";let E=(s<4?0:s>=7?.29:.81)*T.lamps;ph+=((Xt?0:vr?1:At?.55:0)-ph)*Math.min(1,i*16),Ce.draw(Ut,i,ph*T.beam,At,E,!1),At&&Hf(i),es(i,Wt,j,f,v,s>6,{...T,hidden:!!Xt})}function Hx(i,e){let t=Dn,{camera:n,vehicle:r,friend:s,foe:o}=Ce,a=e?14:27,l=e?25+t*5:25+95*Math.pow(1-t/a,1.326);if(t>=a){e?sd():Sh();return}let c=e?ne:0;j.z=l,j.x=-1.85+Math.sin(l*.09)*.15,j.yaw=c;let u=r.root;u.position.set(j.x,0,l),u.rotation.y=c,r.wheel.rotation.z=.057*Math.sin(t*.917);let h=e?-1:1;Qn(s,j.x-.52*h,-.129,l+.083*h,c+ne),s.speaking=e?t>3.5&&t<7:Math.floor(t/4.5)%2===1,s.animate(t,i,0,!0,e?.84:.19,"driving"),n.position.set(j.x+.49*h,1.48+Math.sin(t*8)*.005,l+.229*h);let f=e?.66*Math.max(0,Math.sin(t*.642)):.12+.88*Math.max(0,Math.sin((t-2)*.563))*Math.min(1,(27-t)/6);if(n.rotation.set(-.164+.036*Math.cos(t*.591)+(e?0:.32*Math.max(0,(t-21)/6)),c+f,.012*Math.cos(t*.83),"YXZ"),e&&t>10){o.root.visible||Ye("hiss"),Qn(o,j.x+.032,-.446,l-1.189,0),o.animate(t,i,0);let p=Math.min(1,(t-10)*.9);n.position.x+=.487*p,n.rotation.y=ne+.25+(ne-.25)*p,n.rotation.x=.136*p}else o.root.visible=!1;Vn("finder",!e||t>7),he("rec").textContent="\u25CF "+qe("recording"),he("counter").textContent=new Date((e?18e4:0)+t*1e3).toISOString().slice(11,19),Mh((e?"out":"intro")+(e?Math.min(3,Math.floor(t/3.5)):Math.floor(t/4.5))),he("view").style.filter="brightness("+Math.min(1,t*1.8,(a-t)*1.46)+")",Ce.draw(Ut,i,.09,!1,0,!0),es(i,Wt,j,0,!1,!1)}function ad(i){requestAnimationFrame(ad);let e=Math.max(.001,Math.min(.09,(i-xh)/1e3||.016));if(xh=i,!nd||["menu","loading","panel"].includes(Wt))return;if(Ut+=e,Dn+=e,Xi()){Vx(e);return}if(Wt==="intro"||Wt==="ending"){Hx(e,Wt==="ending");return}let{camera:t,friend:n,foe:r}=Ce;if(Wt==="parting"){if(n.speaking=Dn<3.4||Dn>6.8,Mh("go"+Math.min(2,Math.floor(Dn/3.4))),Dn>10.2){od();return}Dn>5.5?(Sn(Ce.layout.doors.find(c=>c.id==="entry"),!0,{x:0,z:7},"hand",Ye),rn.friend(e,Ut,j,6,!0)):n.animate(Ut,e,0,!1,.81),wh(e);let s=n.root.position,o=Dn,a=Math.max(0,Math.min(1,(o-5.3)/1.8));t.position.set(.61+Math.sin(.36*o)*.28-.83*a,1.579+.014*Math.sin(o*2.7),6.34+Math.min(o,5)*.055-a*.54),t.lookAt(s.x,s.y+1.52-.29*a,s.z),he("view").style.filter="brightness("+Math.max(0,Math.min(1,o*3,(10.2-o)*1.5))+")",Ce.draw(Ut,e,.29,!1,.45,!1);let l=t.position;es(e,Wt,{x:l.x,y:l.y-1.5,z:l.z,yaw:Math.atan2(s.x-l.x,l.z-s.z)},0,!1,!1)}if(Wt==="attack"){if(Dn>1.45){dn("panel"),fn("dead",Pn("advice"),[["retry",()=>ro(!0)],["menu",br]]);return}let s=r.root.position;r.root.rotation.y=Math.atan2(j.x-s.x,j.z-s.z),r.animate(Ut,e,0,!1,1,"attacking");let o=r.head.localToWorld($n(0,.045,.02)),a=r.root.rotation.y,l=$n(Math.sin(a),-.09,Math.cos(a));t.position.copy(o).addScaledVector(l,.373+.46*Math.exp(-Dn*6)),t.lookAt(o),ct.gentle||t.rotateZ(Math.sin(Ut*47)*.025),he("view").style.filter="brightness("+Math.min(1,(1.45-Dn)*3)+")",es(e,Wt,j,0,!0,!0),Ce.draw(Ut,e,.73,!1,0,!1)}}var Th=Qf({pause:rd,bag:bl,use:Ox,lamp(){vr=!vr,Ye("click")},record(){Xt||(At?ns():ts(),At=!At,Ye("static"),bi=0)},crouch(){Un=!Un,Si=!1},sprint(){Si=!Si,Un=!1}},Xi,(i,e)=>{j.yaw+=i,j.pitch=Math.max(-1.25,Math.min(1.23,j.pitch+e)),Xt&&(j.yaw=Xt.yaw+Math.max(-.89,Math.min(.89,j.yaw-Xt.yaw)),j.pitch=Math.max(-.38,Math.min(.46,j.pitch)))});he("new").onclick=()=>In("game")?fn("new",Pn("confirm"),[["restart",()=>ro()],["back",br]]):ro();he("continue").onclick=()=>ro(!0);he("settings").onclick=()=>bh(br);he("language").onclick=()=>bh(br,!0);he("credits").onclick=()=>id();he("audio").onclick=()=>{ct.mute=!ct.mute,Kn("prefs",ct),rl(),ll()};he("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{}};document.documentElement.requestFullscreen||Vn("full",!1);he("skip").onclick=()=>{Wt==="intro"?Sh():Wt==="parting"?od():Wt==="ending"&&sd()};document.addEventListener("visibilitychange",()=>{document.hidden&&Xi()&&rd()});window.addEventListener("blur",()=>Th.reset());rl();Yc();Ff();requestAnimationFrame(ad);"serviceWorker"in navigator&&location.protocol!=="file:"&&location.hostname!=="appassets.androidplatform.net"&&navigator.serviceWorker.register("./sw.js").catch(console.warn);location.hostname==="appassets.androidplatform.net"?he("version").classList.add("ready"):"serviceWorker"in navigator&&navigator.serviceWorker.ready.then(()=>{he("version").classList.add("ready"),he("version").title=qe("offline")});})();
