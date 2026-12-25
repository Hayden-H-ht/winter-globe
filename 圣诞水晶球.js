/*
The MIT License

Copyright © 2010-2025 three.js authors
Copyright (C) 2016-2024, by Arseny Kapoulkine (meshoptimizer)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

*/
(()=>{var hm=Object.defineProperty;var um=(s,e,t)=>e in s?hm(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var so=(s,e,t)=>um(s,typeof e!="symbol"?e+"":e,t);var Ef=0,hh=1,Rf=2;var uh=1,ac=2,pi=3,ni=0,gn=1,lt=2,Bi=0,vs=1,Sn=2,fh=3,dh=4,Cf=5,$i=100,If=101,Pf=102,Lf=103,Df=104,Uf=200,Ff=201,Nf=202,Of=203,Fo=204,No=205,Bf=206,kf=207,zf=208,Hf=209,Vf=210,Gf=211,Wf=212,Xf=213,qf=214,oc=0,cc=1,lc=2,ys=3,hc=4,uc=5,fc=6,dc=7,ka=0,jf=1,Yf=2,ki=0,Kf=1,Jf=2,Zf=3,Qf=4,$f=5,ed=6,td=7,Ql="attached",nd="detached",ph=300,Fs=301,Ns=302,pc=303,mc=304,za=306,xn=1e3,ci=1001,dr=1002,Xt=1003,gc=1004;var Os=1005;var Mt=1006,Rr=1007;var Ot=1008;var si=1009,mh=1010,gh=1011,Cr=1012,bc=1013,as=1014,Xn=1015,Ir=1016,xc=1017,_c=1018,Pr=1020,bh=35902,xh=35899,_h=1021,vh=1022,Pn=1023,pr=1026,Lr=1027,Dr=1028,vc=1029,yh=1030,yc=1031;var Mc=1033,Ha=33776,Va=33777,Ga=33778,Wa=33779,Sc=35840,wc=35841,Tc=35842,Ac=35843,Ec=36196,Rc=37492,Cc=37496,Ic=37808,Pc=37809,Lc=37810,Dc=37811,Uc=37812,Fc=37813,Nc=37814,Oc=37815,Bc=37816,kc=37817,zc=37818,Hc=37819,Vc=37820,Gc=37821,Wc=36492,Xc=36494,qc=36495,jc=36283,Yc=36284,Kc=36285,Jc=36286;var Ms=2300,Ss=2301,Uo=2302,$l=2400,eh=2401,th=2402,id=2500;var Mh=0,Xa=1,Ur=2,sd=3200,rd=3201;var qa=0,ad=1,ri="",Ut="srgb",Ht="srgb-linear",pa="linear",dt="srgb";var _s=7680;var nh=519,od=512,cd=513,ld=514,Sh=515,hd=516,ud=517,fd=518,dd=519,Oo=35044,Zc=35048;var wh="300 es",ei=2e3,ma=2001;var Ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ku=1234567,ha=Math.PI/180,ws=180/Math.PI;function ti(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[s&255]+rn[s>>8&255]+rn[s>>16&255]+rn[s>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[t&63|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function Ye(s,e,t){return Math.max(e,Math.min(t,s))}function Th(s,e){return(s%e+e)%e}function fm(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function dm(s,e,t){return s!==e?(t-s)/(e-s):0}function ua(s,e,t){return(1-t)*s+t*e}function pm(s,e,t,n){return ua(s,e,1-Math.exp(-t*n))}function mm(s,e=1){return e-Math.abs(Th(s,e*2)-e)}function gm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function bm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function xm(s,e){return s+Math.floor(Math.random()*(e-s+1))}function _m(s,e){return s+Math.random()*(e-s)}function vm(s){return s*(.5-Math.random())}function ym(s){s!==void 0&&(ku=s);let e=ku+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Mm(s){return s*ha}function Sm(s){return s*ws}function wm(s){return(s&s-1)===0&&s!==0}function Tm(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Am(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Em(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),b=a((n-e)/2);switch(i){case"XYX":s.set(o*h,l*u,l*f,o*c);break;case"YZY":s.set(l*f,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*f,o*h,o*c);break;case"XZX":s.set(o*h,l*b,l*d,o*c);break;case"YXY":s.set(l*d,o*h,l*b,o*c);break;case"ZYZ":s.set(l*b,l*d,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function $n(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ft(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var He={DEG2RAD:ha,RAD2DEG:ws,generateUUID:ti,clamp:Ye,euclideanModulo:Th,mapLinear:fm,inverseLerp:dm,lerp:ua,damp:pm,pingpong:mm,smoothstep:gm,smootherstep:bm,randInt:xm,randFloat:_m,randFloatSpread:vm,seededRandom:ym,degToRad:Mm,radToDeg:Sm,isPowerOfTwo:wm,ceilPowerOfTwo:Tm,floorPowerOfTwo:Am,setQuaternionFromProperEuler:Em,normalize:ft,denormalize:$n},ae=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=r[a+0],d=r[a+1],b=r[a+2],_=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=d,e[t+2]=b,e[t+3]=_;return}if(u!==_||l!==f||c!==d||h!==b){let g=1-o,p=l*f+c*d+h*b+u*_,m=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let M=Math.sqrt(v),S=Math.atan2(M,p*m);g=Math.sin(g*S)/M,o=Math.sin(o*S)/M}let x=o*m;if(l=l*g+f*x,c=c*g+d*x,h=h*g+b*x,u=u*g+_*x,g===1-o){let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],f=r[a+1],d=r[a+2],b=r[a+3];return e[t]=o*b+h*u+l*d-c*f,e[t+1]=l*b+h*f+c*u-o*d,e[t+2]=c*b+h*d+o*f-l*u,e[t+3]=h*b-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),f=l(n/2),d=l(i/2),b=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*b,this._y=c*d*u-f*h*b,this._z=c*h*b+f*d*u,this._w=c*h*u-f*d*b;break;case"YXZ":this._x=f*h*u+c*d*b,this._y=c*d*u-f*h*b,this._z=c*h*b-f*d*u,this._w=c*h*u+f*d*b;break;case"ZXY":this._x=f*h*u-c*d*b,this._y=c*d*u+f*h*b,this._z=c*h*b+f*d*u,this._w=c*h*u-f*d*b;break;case"ZYX":this._x=f*h*u-c*d*b,this._y=c*d*u+f*h*b,this._z=c*h*b-f*d*u,this._w=c*h*u+f*d*b;break;case"YZX":this._x=f*h*u+c*d*b,this._y=c*d*u+f*h*b,this._z=c*h*b-f*d*u,this._w=c*h*u-f*d*b;break;case"XZY":this._x=f*h*u-c*d*b,this._y=c*d*u-f*h*b,this._z=c*h*b+f*d*u,this._w=c*h*u+f*d*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-i)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yl.copy(this).projectOnVector(e),this.sub(yl)}reflect(e){return this.sub(yl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yl=new L,zu=new yt,je=class s{constructor(e,t,n,i,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],b=n[8],_=i[0],g=i[3],p=i[6],m=i[1],v=i[4],x=i[7],M=i[2],S=i[5],T=i[8];return r[0]=a*_+o*m+l*M,r[3]=a*g+o*v+l*S,r[6]=a*p+o*x+l*T,r[1]=c*_+h*m+u*M,r[4]=c*g+h*v+u*S,r[7]=c*p+h*x+u*T,r[2]=f*_+d*m+b*M,r[5]=f*g+d*v+b*S,r[8]=f*p+d*x+b*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,b=t*u+n*f+i*d;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/b;return e[0]=u*_,e[1]=(i*c-h*n)*_,e[2]=(o*n-i*a)*_,e[3]=f*_,e[4]=(h*t-i*l)*_,e[5]=(i*r-o*t)*_,e[6]=d*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ml.makeScale(e,t)),this}rotate(e){return this.premultiply(Ml.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ml.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ml=new je;function Ah(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function mr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function pd(){let s=mr("canvas");return s.style.display="block",s}var Hu={};function gr(s){s in Hu||(Hu[s]=!0,console.warn(s))}function md(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Vu=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gu=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rm(){let s={enabled:!0,workingColorSpace:Ht,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===dt&&(i.r=Ri(i.r),i.g=Ri(i.g),i.b=Ri(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===dt&&(i.r=fr(i.r),i.g=fr(i.g),i.b=fr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ri?pa:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return gr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return gr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ht]:{primaries:e,whitePoint:n,transfer:pa,toXYZ:Vu,fromXYZ:Gu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:e,whitePoint:n,transfer:dt,toXYZ:Vu,fromXYZ:Gu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),s}var $e=Rm();function Ri(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function fr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ys,Bo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ys===void 0&&(Ys=mr("canvas")),Ys.width=e.width,Ys.height=e.height;let i=Ys.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Ys}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=mr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Ri(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ri(t[n]/255)*255):t[n]=Ri(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Cm=0,br=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=ti(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Sl(i[a].image)):r.push(Sl(i[a]))}else r=Sl(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Sl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Bo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Im=0,wl=new L,Dt=class s extends Ci{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=ci,i=ci,r=Mt,a=Ot,o=Pn,l=si,c=s.DEFAULT_ANISOTROPY,h=ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=ti(),this.name="",this.source=new br(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(wl).x}get height(){return this.source.getSize(wl).y}get depth(){return this.source.getSize(wl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ph)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xn:e.x=e.x-Math.floor(e.x);break;case ci:e.x=e.x<0?0:1;break;case dr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xn:e.y=e.y-Math.floor(e.y);break;case ci:e.y=e.y<0?0:1;break;case dr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Dt.DEFAULT_IMAGE=null;Dt.DEFAULT_MAPPING=ph;Dt.DEFAULT_ANISOTROPY=1;var tt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],b=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(b-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(b+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,x=(d+1)/2,M=(p+1)/2,S=(h+f)/4,T=(u+_)/4,A=(b+g)/4;return v>x&&v>M?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=S/n,r=T/n):x>M?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=S/i,r=A/i):M<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(M),n=T/r,i=A/r),this.set(n,i,r,t),this}let m=Math.sqrt((g-b)*(g-b)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(m)<.001&&(m=1),this.x=(g-b)/m,this.y=(u-_)/m,this.z=(f-h)/m,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ko=class extends Ci{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new tt(0,0,e,t),this.scissorTest=!1,this.viewport=new tt(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new Dt(i);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Mt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new br(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qt=class extends ko{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ga=class extends Dt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var zo=class extends Dt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Kt=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Jn):Jn.fromBufferAttribute(r,a),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ro.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ro.copy(n.boundingBox)),ro.applyMatrix4(e.matrixWorld),this.union(ro)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter($r),ao.subVectors(this.max,$r),Ks.subVectors(e.a,$r),Js.subVectors(e.b,$r),Zs.subVectors(e.c,$r),ji.subVectors(Js,Ks),Yi.subVectors(Zs,Js),ms.subVectors(Ks,Zs);let t=[0,-ji.z,ji.y,0,-Yi.z,Yi.y,0,-ms.z,ms.y,ji.z,0,-ji.x,Yi.z,0,-Yi.x,ms.z,0,-ms.x,-ji.y,ji.x,0,-Yi.y,Yi.x,0,-ms.y,ms.x,0];return!Tl(t,Ks,Js,Zs,ao)||(t=[1,0,0,0,1,0,0,0,1],!Tl(t,Ks,Js,Zs,ao))?!1:(oo.crossVectors(ji,Yi),t=[oo.x,oo.y,oo.z],Tl(t,Ks,Js,Zs,ao))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},yi=[new L,new L,new L,new L,new L,new L,new L,new L],Jn=new L,ro=new Kt,Ks=new L,Js=new L,Zs=new L,ji=new L,Yi=new L,ms=new L,$r=new L,ao=new L,oo=new L,gs=new L;function Tl(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){gs.fromArray(s,r);let o=i.x*Math.abs(gs.x)+i.y*Math.abs(gs.y)+i.z*Math.abs(gs.z),l=e.dot(gs),c=t.dot(gs),h=n.dot(gs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Pm=new Kt,ea=new L,Al=new L,Ft=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Pm.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ea.subVectors(e,this.center);let t=ea.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ea,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Al.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ea.copy(e.center).add(Al)),this.expandByPoint(ea.copy(e.center).sub(Al))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Mi=new L,El=new L,co=new L,Ki=new L,Rl=new L,lo=new L,Cl=new L,es=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mi.copy(this.origin).addScaledVector(this.direction,t),Mi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){El.copy(e).add(t).multiplyScalar(.5),co.copy(t).sub(e).normalize(),Ki.copy(this.origin).sub(El);let r=e.distanceTo(t)*.5,a=-this.direction.dot(co),o=Ki.dot(this.direction),l=-Ki.dot(co),c=Ki.lengthSq(),h=Math.abs(1-a*a),u,f,d,b;if(h>0)if(u=a*l-o,f=a*o-l,b=r*h,u>=0)if(f>=-b)if(f<=b){let _=1/h;u*=_,f*=_,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-b?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=b?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(El).addScaledVector(co,f),d}intersectSphere(e,t){Mi.subVectors(e.center,this.origin);let n=Mi.dot(this.direction),i=Mi.dot(Mi)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Mi)!==null}intersectTriangle(e,t,n,i,r){Rl.subVectors(t,e),lo.subVectors(n,e),Cl.crossVectors(Rl,lo);let a=this.direction.dot(Cl),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ki.subVectors(this.origin,e);let l=o*this.direction.dot(lo.crossVectors(Ki,lo));if(l<0)return null;let c=o*this.direction.dot(Rl.cross(Ki));if(c<0||l+c>a)return null;let h=-o*Ki.dot(Cl);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ge=class s{constructor(e,t,n,i,r,a,o,l,c,h,u,f,d,b,_,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,h,u,f,d,b,_,g)}set(e,t,n,i,r,a,o,l,c,h,u,f,d,b,_,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=b,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Qs.setFromMatrixColumn(e,0).length(),r=1/Qs.setFromMatrixColumn(e,1).length(),a=1/Qs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*u,b=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+b*c,t[5]=f-_*c,t[9]=-o*l,t[2]=_-f*c,t[6]=b+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,b=c*h,_=c*u;t[0]=f+_*o,t[4]=b*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-b,t[6]=_+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,b=c*h,_=c*u;t[0]=f-_*o,t[4]=-a*u,t[8]=b+d*o,t[1]=d+b*o,t[5]=a*h,t[9]=_-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,d=a*u,b=o*h,_=o*u;t[0]=l*h,t[4]=b*c-d,t[8]=f*c+_,t[1]=l*u,t[5]=_*c+f,t[9]=d*c-b,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,b=o*l,_=o*c;t[0]=l*h,t[4]=_-f*u,t[8]=b*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+b,t[10]=f-_*u}else if(e.order==="XZY"){let f=a*l,d=a*c,b=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+_,t[5]=a*h,t[9]=d*u-b,t[2]=b*u-d,t[6]=o*h,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Lm,e,Dm)}lookAt(e,t,n){let i=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Ji.crossVectors(n,Rn),Ji.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Ji.crossVectors(n,Rn)),Ji.normalize(),ho.crossVectors(Rn,Ji),i[0]=Ji.x,i[4]=ho.x,i[8]=Rn.x,i[1]=Ji.y,i[5]=ho.y,i[9]=Rn.y,i[2]=Ji.z,i[6]=ho.z,i[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],b=n[2],_=n[6],g=n[10],p=n[14],m=n[3],v=n[7],x=n[11],M=n[15],S=i[0],T=i[4],A=i[8],w=i[12],y=i[1],R=i[5],I=i[9],D=i[13],U=i[2],N=i[6],O=i[10],H=i[14],z=i[3],K=i[7],Z=i[11],le=i[15];return r[0]=a*S+o*y+l*U+c*z,r[4]=a*T+o*R+l*N+c*K,r[8]=a*A+o*I+l*O+c*Z,r[12]=a*w+o*D+l*H+c*le,r[1]=h*S+u*y+f*U+d*z,r[5]=h*T+u*R+f*N+d*K,r[9]=h*A+u*I+f*O+d*Z,r[13]=h*w+u*D+f*H+d*le,r[2]=b*S+_*y+g*U+p*z,r[6]=b*T+_*R+g*N+p*K,r[10]=b*A+_*I+g*O+p*Z,r[14]=b*w+_*D+g*H+p*le,r[3]=m*S+v*y+x*U+M*z,r[7]=m*T+v*R+x*N+M*K,r[11]=m*A+v*I+x*O+M*Z,r[15]=m*w+v*D+x*H+M*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],b=e[3],_=e[7],g=e[11],p=e[15];return b*(+r*l*u-i*c*u-r*o*f+n*c*f+i*o*d-n*l*d)+_*(+t*l*d-t*c*f+r*a*f-i*a*d+i*c*h-r*l*h)+g*(+t*c*u-t*o*d-r*a*u+n*a*d+r*o*h-n*c*h)+p*(-i*o*h-t*l*u+t*o*f+i*a*u-n*a*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],b=e[12],_=e[13],g=e[14],p=e[15],m=u*g*c-_*f*c+_*l*d-o*g*d-u*l*p+o*f*p,v=b*f*c-h*g*c-b*l*d+a*g*d+h*l*p-a*f*p,x=h*_*c-b*u*c+b*o*d-a*_*d-h*o*p+a*u*p,M=b*u*l-h*_*l-b*o*f+a*_*f+h*o*g-a*u*g,S=t*m+n*v+i*x+r*M;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/S;return e[0]=m*T,e[1]=(_*f*r-u*g*r-_*i*d+n*g*d+u*i*p-n*f*p)*T,e[2]=(o*g*r-_*l*r+_*i*c-n*g*c-o*i*p+n*l*p)*T,e[3]=(u*l*r-o*f*r-u*i*c+n*f*c+o*i*d-n*l*d)*T,e[4]=v*T,e[5]=(h*g*r-b*f*r+b*i*d-t*g*d-h*i*p+t*f*p)*T,e[6]=(b*l*r-a*g*r-b*i*c+t*g*c+a*i*p-t*l*p)*T,e[7]=(a*f*r-h*l*r+h*i*c-t*f*c-a*i*d+t*l*d)*T,e[8]=x*T,e[9]=(b*u*r-h*_*r-b*n*d+t*_*d+h*n*p-t*u*p)*T,e[10]=(a*_*r-b*o*r+b*n*c-t*_*c-a*n*p+t*o*p)*T,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*d-t*o*d)*T,e[12]=M*T,e[13]=(h*_*i-b*u*i+b*n*f-t*_*f-h*n*g+t*u*g)*T,e[14]=(b*o*i-a*_*i-b*n*l+t*_*l+a*n*g-t*o*g)*T,e[15]=(a*u*i-h*o*i+h*n*l-t*u*l-a*n*f+t*o*f)*T,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,b=r*u,_=a*h,g=a*u,p=o*u,m=l*c,v=l*h,x=l*u,M=n.x,S=n.y,T=n.z;return i[0]=(1-(_+p))*M,i[1]=(d+x)*M,i[2]=(b-v)*M,i[3]=0,i[4]=(d-x)*S,i[5]=(1-(f+p))*S,i[6]=(g+m)*S,i[7]=0,i[8]=(b+v)*T,i[9]=(g-m)*T,i[10]=(1-(f+_))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Qs.set(i[0],i[1],i[2]).length(),a=Qs.set(i[4],i[5],i[6]).length(),o=Qs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Zn.copy(this);let c=1/r,h=1/a,u=1/o;return Zn.elements[0]*=c,Zn.elements[1]*=c,Zn.elements[2]*=c,Zn.elements[4]*=h,Zn.elements[5]*=h,Zn.elements[6]*=h,Zn.elements[8]*=u,Zn.elements[9]*=u,Zn.elements[10]*=u,t.setFromRotationMatrix(Zn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=ei,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),b,_;if(l)b=r/(a-r),_=a*r/(a-r);else if(o===ei)b=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===ma)b=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=b,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=ei,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),b,_;if(l)b=1/(a-r),_=a/(a-r);else if(o===ei)b=-2/(a-r),_=-(a+r)/(a-r);else if(o===ma)b=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=b,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Qs=new L,Zn=new Ge,Lm=new L(0,0,0),Dm=new L(1,1,1),Ji=new L,ho=new L,Rn=new L,Wu=new Ge,Xu=new yt,$t=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Wu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xu.setFromEuler(this),this.setFromQuaternion(Xu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$t.DEFAULT_ORDER="XYZ";var xr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Um=0,qu=new L,$s=new yt,Si=new Ge,uo=new L,ta=new L,Fm=new L,Nm=new yt,ju=new L(1,0,0),Yu=new L(0,1,0),Ku=new L(0,0,1),Ju={type:"added"},Om={type:"removed"},er={type:"childadded",child:null},Il={type:"childremoved",child:null},ct=class s extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new L,t=new $t,n=new yt,i=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ge},normalMatrix:{value:new je}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.multiply($s),this}rotateOnWorldAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.premultiply($s),this}rotateX(e){return this.rotateOnAxis(ju,e)}rotateY(e){return this.rotateOnAxis(Yu,e)}rotateZ(e){return this.rotateOnAxis(Ku,e)}translateOnAxis(e,t){return qu.copy(e).applyQuaternion(this.quaternion),this.position.add(qu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ju,e)}translateY(e){return this.translateOnAxis(Yu,e)}translateZ(e){return this.translateOnAxis(Ku,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?uo.copy(e):uo.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(ta,uo,this.up):Si.lookAt(uo,ta,this.up),this.quaternion.setFromRotationMatrix(Si),i&&(Si.extractRotation(i.matrixWorld),$s.setFromRotationMatrix(Si),this.quaternion.premultiply($s.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ju),er.child=e,this.dispatchEvent(er),er.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Om),Il.child=e,this.dispatchEvent(Il),Il.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Si.multiply(e.parent.matrixWorld)),e.applyMatrix4(Si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ju),er.child=e,this.dispatchEvent(er),er.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,e,Fm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,Nm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),b=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),b.length>0&&(n.nodes=b)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};ct.DEFAULT_UP=new L(0,1,0);ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qn=new L,wi=new L,Pl=new L,Ti=new L,tr=new L,nr=new L,Zu=new L,Ll=new L,Dl=new L,Ul=new L,Fl=new tt,Nl=new tt,Ol=new tt,Ei=class s{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Qn.subVectors(e,t),i.cross(Qn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Qn.subVectors(i,t),wi.subVectors(n,t),Pl.subVectors(e,t);let a=Qn.dot(Qn),o=Qn.dot(wi),l=Qn.dot(Pl),c=wi.dot(wi),h=wi.dot(Pl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,b=(a*h-o*l)*f;return r.set(1-d-b,b,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ti)===null?!1:Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,Ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ti.x),l.addScaledVector(a,Ti.y),l.addScaledVector(o,Ti.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return Fl.setScalar(0),Nl.setScalar(0),Ol.setScalar(0),Fl.fromBufferAttribute(e,t),Nl.fromBufferAttribute(e,n),Ol.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Fl,r.x),a.addScaledVector(Nl,r.y),a.addScaledVector(Ol,r.z),a}static isFrontFacing(e,t,n,i){return Qn.subVectors(n,t),wi.subVectors(e,t),Qn.cross(wi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qn.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),Qn.cross(wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;tr.subVectors(i,n),nr.subVectors(r,n),Ll.subVectors(e,n);let l=tr.dot(Ll),c=nr.dot(Ll);if(l<=0&&c<=0)return t.copy(n);Dl.subVectors(e,i);let h=tr.dot(Dl),u=nr.dot(Dl);if(h>=0&&u<=h)return t.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(tr,a);Ul.subVectors(e,r);let d=tr.dot(Ul),b=nr.dot(Ul);if(b>=0&&d<=b)return t.copy(r);let _=d*c-l*b;if(_<=0&&c>=0&&b<=0)return o=c/(c-b),t.copy(n).addScaledVector(nr,o);let g=h*b-d*u;if(g<=0&&u-h>=0&&d-b>=0)return Zu.subVectors(r,i),o=(u-h)/(u-h+(d-b)),t.copy(i).addScaledVector(Zu,o);let p=1/(g+_+f);return a=_*p,o=f*p,t.copy(n).addScaledVector(tr,a).addScaledVector(nr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},gd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zi={h:0,s:0,l:0},fo={h:0,s:0,l:0};function Bl(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var ce=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=$e.workingColorSpace){return this.r=e,this.g=t,this.b=n,$e.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=$e.workingColorSpace){if(e=Th(e,1),t=Ye(t,0,1),n=Ye(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Bl(a,r,e+1/3),this.g=Bl(a,r,e),this.b=Bl(a,r,e-1/3)}return $e.colorSpaceToWorking(this,i),this}setStyle(e,t=Ut){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){let n=gd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ri(e.r),this.g=Ri(e.g),this.b=Ri(e.b),this}copyLinearToSRGB(e){return this.r=fr(e.r),this.g=fr(e.g),this.b=fr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return $e.workingToColorSpace(an.copy(this),e),Math.round(Ye(an.r*255,0,255))*65536+Math.round(Ye(an.g*255,0,255))*256+Math.round(Ye(an.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.workingToColorSpace(an.copy(this),t);let n=an.r,i=an.g,r=an.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=$e.workingColorSpace){return $e.workingToColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=Ut){$e.workingToColorSpace(an.copy(this),e);let t=an.r,n=an.g,i=an.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Zi),this.setHSL(Zi.h+e,Zi.s+t,Zi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Zi),e.getHSL(fo);let n=ua(Zi.h,fo.h,t),i=ua(Zi.s,fo.s,t),r=ua(Zi.l,fo.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new ce;ce.NAMES=gd;var Bm=0,en=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=ti(),this.name="",this.type="Material",this.blending=vs,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fo,this.blendDst=No,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ce(0,0,0),this.blendAlpha=0,this.depthFunc=ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_s,this.stencilZFail=_s,this.stencilZPass=_s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==vs&&(n.blending=this.blending),this.side!==ni&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Fo&&(n.blendSrc=this.blendSrc),this.blendDst!==No&&(n.blendDst=this.blendDst),this.blendEquation!==$i&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ys&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_s&&(n.stencilFail=this.stencilFail),this.stencilZFail!==_s&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==_s&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Nt=class extends en{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $t,this.combine=ka,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var zt=new L,po=new ae,km=0,nt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:km++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Oo,this.updateRanges=[],this.gpuType=Xn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)po.fromBufferAttribute(this,t),po.applyMatrix3(e),this.setXY(t,po.x,po.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=$n(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=$n(t,this.array)),t}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=$n(t,this.array)),t}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=$n(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=$n(t,this.array)),t}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array),r=ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Oo&&(e.usage=this.usage),e}};var ba=class extends nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var xa=class extends nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ue=class extends nt{constructor(e,t,n){super(new Float32Array(e),t,n)}},zm=0,Vn=new Ge,kl=new ct,ir=new L,Cn=new Kt,na=new Kt,Yt=new L,Xe=class s extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ah(e)?xa:ba)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Vn.makeRotationFromQuaternion(e),this.applyMatrix4(Vn),this}rotateX(e){return Vn.makeRotationX(e),this.applyMatrix4(Vn),this}rotateY(e){return Vn.makeRotationY(e),this.applyMatrix4(Vn),this}rotateZ(e){return Vn.makeRotationZ(e),this.applyMatrix4(Vn),this}translate(e,t,n){return Vn.makeTranslation(e,t,n),this.applyMatrix4(Vn),this}scale(e,t,n){return Vn.makeScale(e,t,n),this.applyMatrix4(Vn),this}lookAt(e){return kl.lookAt(e),kl.updateMatrix(),this.applyMatrix4(kl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ue(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ft);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];na.setFromBufferAttribute(o),this.morphTargetsRelative?(Yt.addVectors(Cn.min,na.min),Cn.expandByPoint(Yt),Yt.addVectors(Cn.max,na.max),Cn.expandByPoint(Yt)):(Cn.expandByPoint(na.min),Cn.expandByPoint(na.max))}Cn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Yt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Yt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Yt.fromBufferAttribute(o,c),l&&(ir.fromBufferAttribute(e,c),Yt.add(ir)),i=Math.max(i,n.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new nt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let A=0;A<n.count;A++)o[A]=new L,l[A]=new L;let c=new L,h=new L,u=new L,f=new ae,d=new ae,b=new ae,_=new L,g=new L;function p(A,w,y){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,y),f.fromBufferAttribute(r,A),d.fromBufferAttribute(r,w),b.fromBufferAttribute(r,y),h.sub(c),u.sub(c),d.sub(f),b.sub(f);let R=1/(d.x*b.y-b.x*d.y);isFinite(R)&&(_.copy(h).multiplyScalar(b.y).addScaledVector(u,-d.y).multiplyScalar(R),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-b.x).multiplyScalar(R),o[A].add(_),o[w].add(_),o[y].add(_),l[A].add(g),l[w].add(g),l[y].add(g))}let m=this.groups;m.length===0&&(m=[{start:0,count:e.count}]);for(let A=0,w=m.length;A<w;++A){let y=m[A],R=y.start,I=y.count;for(let D=R,U=R+I;D<U;D+=3)p(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let v=new L,x=new L,M=new L,S=new L;function T(A){M.fromBufferAttribute(i,A),S.copy(M);let w=o[A];v.copy(w),v.sub(M.multiplyScalar(M.dot(w))).normalize(),x.crossVectors(S,w);let R=x.dot(l[A])<0?-1:1;a.setXYZW(A,v.x,v.y,v.z,R)}for(let A=0,w=m.length;A<w;++A){let y=m[A],R=y.start,I=y.count;for(let D=R,U=R+I;D<U;D+=3)T(e.getX(D+0)),T(e.getX(D+1)),T(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(e)for(let f=0,d=e.count;f<d;f+=3){let b=e.getX(f+0),_=e.getX(f+1),g=e.getX(f+2);i.fromBufferAttribute(t,b),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,b),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(b,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,b=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*h;for(let p=0;p<h;p++)f[b++]=c[d++]}return new nt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qu=new Ge,bs=new es,mo=new Ft,$u=new L,go=new L,bo=new L,xo=new L,zl=new L,_o=new L,ef=new L,vo=new L,et=class extends ct{constructor(e=new Xe,t=new Nt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){_o.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(zl.fromBufferAttribute(u,e),a?_o.addScaledVector(zl,h):_o.addScaledVector(zl.sub(t),h))}t.add(_o)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mo.copy(n.boundingSphere),mo.applyMatrix4(r),bs.copy(e.ray).recast(e.near),!(mo.containsPoint(bs.origin)===!1&&(bs.intersectSphere(mo,$u)===null||bs.origin.distanceToSquared($u)>(e.far-e.near)**2))&&(Qu.copy(r).invert(),bs.copy(e.ray).applyMatrix4(Qu),!(n.boundingBox!==null&&bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,bs)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let b=0,_=f.length;b<_;b++){let g=f[b],p=a[g.materialIndex],m=Math.max(g.start,d.start),v=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let x=m,M=v;x<M;x+=3){let S=o.getX(x),T=o.getX(x+1),A=o.getX(x+2);i=yo(this,p,e,n,c,h,u,S,T,A),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let b=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let g=b,p=_;g<p;g+=3){let m=o.getX(g),v=o.getX(g+1),x=o.getX(g+2);i=yo(this,a,e,n,c,h,u,m,v,x),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let b=0,_=f.length;b<_;b++){let g=f[b],p=a[g.materialIndex],m=Math.max(g.start,d.start),v=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let x=m,M=v;x<M;x+=3){let S=x,T=x+1,A=x+2;i=yo(this,p,e,n,c,h,u,S,T,A),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let b=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let g=b,p=_;g<p;g+=3){let m=g,v=g+1,x=g+2;i=yo(this,a,e,n,c,h,u,m,v,x),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function Hm(s,e,t,n,i,r,a,o){let l;if(e.side===gn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===ni,o),l===null)return null;vo.copy(o),vo.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(vo);return c<t.near||c>t.far?null:{distance:c,point:vo.clone(),object:s}}function yo(s,e,t,n,i,r,a,o,l,c){s.getVertexPosition(o,go),s.getVertexPosition(l,bo),s.getVertexPosition(c,xo);let h=Hm(s,e,t,n,go,bo,xo,ef);if(h){let u=new L;Ei.getBarycoord(ef,go,bo,xo,u),i&&(h.uv=Ei.getInterpolatedAttribute(i,o,l,c,u,new ae)),r&&(h.uv1=Ei.getInterpolatedAttribute(r,o,l,c,u,new ae)),a&&(h.normal=Ei.getInterpolatedAttribute(a,o,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new L,materialIndex:0};Ei.getNormal(go,bo,xo,f.normal),h.face=f,h.barycoord=u}return h}var on=class s extends Xe{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;b("z","y","x",-1,-1,n,t,e,a,r,0),b("z","y","x",1,-1,n,t,-e,a,r,1),b("x","z","y",1,1,e,n,t,i,a,2),b("x","z","y",1,-1,e,n,-t,i,a,3),b("x","y","z",1,-1,e,t,n,i,r,4),b("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Ue(c,3)),this.setAttribute("normal",new Ue(h,3)),this.setAttribute("uv",new Ue(u,2));function b(_,g,p,m,v,x,M,S,T,A,w){let y=x/T,R=M/A,I=x/2,D=M/2,U=S/2,N=T+1,O=A+1,H=0,z=0,K=new L;for(let Z=0;Z<O;Z++){let le=Z*R-D;for(let me=0;me<N;me++){let he=me*y-I;K[_]=he*m,K[g]=le*v,K[p]=U,c.push(K.x,K.y,K.z),K[_]=0,K[g]=0,K[p]=S>0?1:-1,h.push(K.x,K.y,K.z),u.push(me/T),u.push(1-Z/A),H+=1}}for(let Z=0;Z<A;Z++)for(let le=0;le<T;le++){let me=f+le+N*Z,he=f+le+N*(Z+1),De=f+(le+1)+N*(Z+1),Ce=f+(le+1)+N*Z;l.push(me,he,Ce),l.push(he,De,Ce),z+=6}o.addGroup(d,z,w),d+=z,f+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Bs(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function cn(s){let e={};for(let t=0;t<s.length;t++){let n=Bs(s[t]);for(let i in n)e[i]=n[i]}return e}function Vm(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Eh(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:$e.workingColorSpace}var bd={clone:Bs,merge:cn},Gm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ot=class extends en{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gm,this.fragmentShader=Wm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Bs(e.uniforms),this.uniformsGroups=Vm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ii=class extends ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Qi=new L,tf=new ae,nf=new ae,Lt=class extends Ii{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ws*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ha*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ws*2*Math.atan(Math.tan(ha*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z)}getViewSize(e,t){return this.getViewBounds(e,tf,nf),t.subVectors(nf,tf)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ha*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},sr=-90,rr=1,_r=class extends ct{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Lt(sr,rr,e,t);i.layers=this.layers,this.add(i);let r=new Lt(sr,rr,e,t);r.layers=this.layers,this.add(r);let a=new Lt(sr,rr,e,t);a.layers=this.layers,this.add(a);let o=new Lt(sr,rr,e,t);o.layers=this.layers,this.add(o);let l=new Lt(sr,rr,e,t);l.layers=this.layers,this.add(l);let c=new Lt(sr,rr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ei)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ma)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=b,n.texture.needsPMREMUpdate=!0}},_a=class extends Dt{constructor(e=[],t=Fs,n,i,r,a,o,l,c,h){super(e,t,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},vr=class extends Qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new _a(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new on(5,5,5),r=new ot({name:"CubemapFromEquirect",uniforms:Bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:Bi});r.uniforms.tEquirect.value=t;let a=new et(i,r),o=t.minFilter;return t.minFilter===Ot&&(t.minFilter=Mt),new _r(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},Wt=class extends ct{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xm={type:"move"},yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,n),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,b=.005;c.inputState.pinching&&f>d+b?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-b&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xm)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Wt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Pi=class extends ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $t,this.environmentIntensity=1,this.environmentRotation=new $t,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ts=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Oo,this.updateRanges=[],this.version=0,this.uuid=ti()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ti()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ti()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},mn=new L,ts=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=$n(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=$n(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=$n(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=$n(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=$n(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array),r=ft(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new nt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ns=class extends en{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ce(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ar,ia=new L,or=new L,cr=new L,lr=new ae,sa=new ae,xd=new Ge,Mo=new L,ra=new L,So=new L,sf=new ae,Hl=new ae,rf=new ae,As=class extends ct{constructor(e=new ns){if(super(),this.isSprite=!0,this.type="Sprite",ar===void 0){ar=new Xe;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ts(t,5);ar.setIndex([0,1,2,0,2,3]),ar.setAttribute("position",new ts(n,3,0,!1)),ar.setAttribute("uv",new ts(n,2,3,!1))}this.geometry=ar,this.material=e,this.center=new ae(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),or.setFromMatrixScale(this.matrixWorld),xd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),cr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&or.multiplyScalar(-cr.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;wo(Mo.set(-.5,-.5,0),cr,a,or,i,r),wo(ra.set(.5,-.5,0),cr,a,or,i,r),wo(So.set(.5,.5,0),cr,a,or,i,r),sf.set(0,0),Hl.set(1,0),rf.set(1,1);let o=e.ray.intersectTriangle(Mo,ra,So,!1,ia);if(o===null&&(wo(ra.set(-.5,.5,0),cr,a,or,i,r),Hl.set(0,1),o=e.ray.intersectTriangle(Mo,So,ra,!1,ia),o===null))return;let l=e.ray.origin.distanceTo(ia);l<e.near||l>e.far||t.push({distance:l,point:ia.clone(),uv:Ei.getInterpolation(ia,Mo,ra,So,sf,Hl,rf,new ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function wo(s,e,t,n,i,r){lr.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(sa.x=r*lr.x-i*lr.y,sa.y=i*lr.x+r*lr.y):sa.copy(lr),s.copy(e),s.x+=sa.x,s.y+=sa.y,s.applyMatrix4(xd)}var af=new L,of=new tt,cf=new tt,qm=new L,lf=new Ge,To=new L,Vl=new Ft,hf=new Ge,Gl=new es,va=class extends et{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ql,this.bindMatrix=new Ge,this.bindMatrixInverse=new Ge,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Kt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,To),this.boundingBox.expandByPoint(To)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ft),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,To),this.boundingSphere.expandByPoint(To)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vl.copy(this.boundingSphere),Vl.applyMatrix4(i),e.ray.intersectsSphere(Vl)!==!1&&(hf.copy(i).invert(),Gl.copy(e.ray).applyMatrix4(hf),!(this.boundingBox!==null&&Gl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Gl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new tt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ql?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===nd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;of.fromBufferAttribute(i.attributes.skinIndex,e),cf.fromBufferAttribute(i.attributes.skinWeight,e),af.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=cf.getComponent(r);if(a!==0){let o=of.getComponent(r);lf.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(qm.copy(af).applyMatrix4(lf),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},Mr=class extends ct{constructor(){super(),this.isBone=!0,this.type="Bone"}},is=class extends Dt{constructor(e=null,t=1,n=1,i,r,a,o,l,c=Xt,h=Xt,u,f){super(null,a,o,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},uf=new Ge,jm=new Ge,ya=class s{constructor(e=[],t=[]){this.uuid=ti(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ge)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ge;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:jm;uf.multiplyMatrices(o,t[r]),uf.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new is(t,e,e,Pn,Xn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Mr),this.bones.push(a),this.boneInverses.push(new Ge().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},Gn=class extends nt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},hr=new Ge,ff=new Ge,Ao=[],df=new Kt,Ym=new Ge,aa=new et,oa=new Ft,ii=class extends et{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Gn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Ym)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Kt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hr),df.copy(e.boundingBox).applyMatrix4(hr),this.boundingBox.union(df)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ft),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hr),oa.copy(e.boundingSphere).applyMatrix4(hr),this.boundingSphere.union(oa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(aa.geometry=this.geometry,aa.material=this.material,aa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oa.copy(this.boundingSphere),oa.applyMatrix4(n),e.ray.intersectsSphere(oa)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,hr),ff.multiplyMatrices(n,hr),aa.matrixWorld=ff,aa.raycast(e,Ao);for(let a=0,o=Ao.length;a<o;a++){let l=Ao[a];l.instanceId=r,l.object=this,t.push(l)}Ao.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Gn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new is(new Float32Array(i*this.count),i,this.count,Dr,Xn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Wl=new L,Km=new L,Jm=new je,oi=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Wl.subVectors(n,t).cross(Km.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Wl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Jm.getNormalMatrix(e),i=this.coplanarPoint(Wl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},xs=new Ft,Zm=new ae(.5,.5),Eo=new L,Sr=class{constructor(e=new oi,t=new oi,n=new oi,i=new oi,r=new oi,a=new oi){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ei,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],b=r[8],_=r[9],g=r[10],p=r[11],m=r[12],v=r[13],x=r[14],M=r[15];if(i[0].setComponents(c-a,d-h,p-b,M-m).normalize(),i[1].setComponents(c+a,d+h,p+b,M+m).normalize(),i[2].setComponents(c+o,d+u,p+_,M+v).normalize(),i[3].setComponents(c-o,d-u,p-_,M-v).normalize(),n)i[4].setComponents(l,f,g,x).normalize(),i[5].setComponents(c-l,d-f,p-g,M-x).normalize();else if(i[4].setComponents(c-l,d-f,p-g,M-x).normalize(),t===ei)i[5].setComponents(c+l,d+f,p+g,M+x).normalize();else if(t===ma)i[5].setComponents(l,f,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(e){xs.center.set(0,0,0);let t=Zm.distanceTo(e.center);return xs.radius=.7071067811865476+t,xs.applyMatrix4(e.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Eo.x=i.normal.x>0?e.max.x:e.min.x,Eo.y=i.normal.y>0?e.max.y:e.min.y,Eo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Eo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var wr=class extends en{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ho=new L,Vo=new L,pf=new Ge,ca=new es,Ro=new Ft,Xl=new L,mf=new L,Es=class extends ct{constructor(e=new Xe,t=new wr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Ho.fromBufferAttribute(t,i-1),Vo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Ho.distanceTo(Vo);e.setAttribute("lineDistance",new Ue(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ro.copy(n.boundingSphere),Ro.applyMatrix4(i),Ro.radius+=r,e.ray.intersectsSphere(Ro)===!1)return;pf.copy(i).invert(),ca.copy(e.ray).applyMatrix4(pf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),b=Math.min(h.count,a.start+a.count);for(let _=d,g=b-1;_<g;_+=c){let p=h.getX(_),m=h.getX(_+1),v=Co(this,e,ca,l,p,m,_);v&&t.push(v)}if(this.isLineLoop){let _=h.getX(b-1),g=h.getX(d),p=Co(this,e,ca,l,_,g,b-1);p&&t.push(p)}}else{let d=Math.max(0,a.start),b=Math.min(f.count,a.start+a.count);for(let _=d,g=b-1;_<g;_+=c){let p=Co(this,e,ca,l,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){let _=Co(this,e,ca,l,b-1,d,b-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Co(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if(Ho.fromBufferAttribute(o,i),Vo.fromBufferAttribute(o,r),t.distanceSqToSegment(Ho,Vo,Xl,mf)>n)return;Xl.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Xl);if(!(c<e.near||c>e.far))return{distance:c,point:mf.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var gf=new L,bf=new L,Ma=class extends Es{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)gf.fromBufferAttribute(t,i),bf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+gf.distanceTo(bf);e.setAttribute("lineDistance",new Ue(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Sa=class extends Es{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Tr=class extends en{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},xf=new Ge,ih=new es,Io=new Ft,Po=new L,In=class extends ct{constructor(e=new Xe,t=new Tr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Io.copy(n.boundingSphere),Io.applyMatrix4(i),Io.radius+=r,e.ray.intersectsSphere(Io)===!1)return;xf.copy(i).invert(),ih.copy(e.ray).applyMatrix4(xf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let b=f,_=d;b<_;b++){let g=c.getX(b);Po.fromBufferAttribute(u,g),_f(Po,g,l,i,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let b=f,_=d;b<_;b++)Po.fromBufferAttribute(u,b),_f(Po,b,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function _f(s,e,t,n,i,r,a){let o=ih.distanceSqToPoint(s);if(o<t){let l=new L;ih.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Rs=class extends Dt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Xt,this.minFilter=Xt,this.generateMipmaps=!1,this.needsUpdate=!0}};var wa=class extends Dt{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ta=class extends Dt{constructor(e,t,n=as,i,r,a,o=Xt,l=Xt,c,h=pr,u=1){if(h!==pr&&h!==Lr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new br(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Aa=class extends Dt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Ea=class s extends Xe{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new L,h=new ae;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*i;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ue(a,3)),this.setAttribute("normal",new Ue(o,3)),this.setAttribute("uv",new Ue(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Li=class s extends Xe{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],b=0,_=[],g=n/2,p=0;m(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Ue(u,3)),this.setAttribute("normal",new Ue(f,3)),this.setAttribute("uv",new Ue(d,2));function m(){let x=new L,M=new L,S=0,T=(t-e)/n;for(let A=0;A<=r;A++){let w=[],y=A/r,R=y*(t-e)+e;for(let I=0;I<=i;I++){let D=I/i,U=D*l+o,N=Math.sin(U),O=Math.cos(U);M.x=R*N,M.y=-y*n+g,M.z=R*O,u.push(M.x,M.y,M.z),x.set(N,T,O).normalize(),f.push(x.x,x.y,x.z),d.push(D,1-y),w.push(b++)}_.push(w)}for(let A=0;A<i;A++)for(let w=0;w<r;w++){let y=_[w][A],R=_[w+1][A],I=_[w+1][A+1],D=_[w][A+1];(e>0||w!==0)&&(h.push(y,R,D),S+=3),(t>0||w!==r-1)&&(h.push(R,I,D),S+=3)}c.addGroup(p,S,0),p+=S}function v(x){let M=b,S=new ae,T=new L,A=0,w=x===!0?e:t,y=x===!0?1:-1;for(let I=1;I<=i;I++)u.push(0,g*y,0),f.push(0,y,0),d.push(.5,.5),b++;let R=b;for(let I=0;I<=i;I++){let U=I/i*l+o,N=Math.cos(U),O=Math.sin(U);T.x=w*O,T.y=g*y,T.z=w*N,u.push(T.x,T.y,T.z),f.push(0,y,0),S.x=N*.5+.5,S.y=O*.5*y+.5,d.push(S.x,S.y),b++}for(let I=0;I<i;I++){let D=M+I,U=R+I;x===!0?h.push(U,U+1,D):h.push(U+1,U,D),A+=3}c.addGroup(p,A,x===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ra=class s extends Li{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Go=class s extends Xe{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new Ue(r,3)),this.setAttribute("normal",new Ue(r.slice(),3)),this.setAttribute("uv",new Ue(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(m){let v=new L,x=new L,M=new L;for(let S=0;S<t.length;S+=3)d(t[S+0],v),d(t[S+1],x),d(t[S+2],M),l(v,x,M,m)}function l(m,v,x,M){let S=M+1,T=[];for(let A=0;A<=S;A++){T[A]=[];let w=m.clone().lerp(x,A/S),y=v.clone().lerp(x,A/S),R=S-A;for(let I=0;I<=R;I++)I===0&&A===S?T[A][I]=w:T[A][I]=w.clone().lerp(y,I/R)}for(let A=0;A<S;A++)for(let w=0;w<2*(S-A)-1;w++){let y=Math.floor(w/2);w%2===0?(f(T[A][y+1]),f(T[A+1][y]),f(T[A][y])):(f(T[A][y+1]),f(T[A+1][y+1]),f(T[A+1][y]))}}function c(m){let v=new L;for(let x=0;x<r.length;x+=3)v.x=r[x+0],v.y=r[x+1],v.z=r[x+2],v.normalize().multiplyScalar(m),r[x+0]=v.x,r[x+1]=v.y,r[x+2]=v.z}function h(){let m=new L;for(let v=0;v<r.length;v+=3){m.x=r[v+0],m.y=r[v+1],m.z=r[v+2];let x=g(m)/2/Math.PI+.5,M=p(m)/Math.PI+.5;a.push(x,1-M)}b(),u()}function u(){for(let m=0;m<a.length;m+=6){let v=a[m+0],x=a[m+2],M=a[m+4],S=Math.max(v,x,M),T=Math.min(v,x,M);S>.9&&T<.1&&(v<.2&&(a[m+0]+=1),x<.2&&(a[m+2]+=1),M<.2&&(a[m+4]+=1))}}function f(m){r.push(m.x,m.y,m.z)}function d(m,v){let x=m*3;v.x=e[x+0],v.y=e[x+1],v.z=e[x+2]}function b(){let m=new L,v=new L,x=new L,M=new L,S=new ae,T=new ae,A=new ae;for(let w=0,y=0;w<r.length;w+=9,y+=6){m.set(r[w+0],r[w+1],r[w+2]),v.set(r[w+3],r[w+4],r[w+5]),x.set(r[w+6],r[w+7],r[w+8]),S.set(a[y+0],a[y+1]),T.set(a[y+2],a[y+3]),A.set(a[y+4],a[y+5]),M.copy(m).add(v).add(x).divideScalar(3);let R=g(M);_(S,y+0,m,R),_(T,y+2,v,R),_(A,y+4,x,R)}}function _(m,v,x,M){M<0&&m.x===1&&(a[v]=m.x-1),x.x===0&&x.z===0&&(a[v]=M/2/Math.PI+.5)}function g(m){return Math.atan2(m.z,-m.x)}function p(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}};var Wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],f=n[i+1]-h,d=(a-h)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=t||(a.isVector2?new ae:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,i=[],r=[],a=[],o=new L,l=new Ge;for(let d=0;d<=e;d++){let b=d/e;i[d]=this.getTangentAt(b,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let b=Math.acos(Ye(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,b))}a[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(Ye(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let b=1;b<=e;b++)r[b].applyMatrix4(l.makeRotationAxis(i[b],d*b)),a[b].crossVectors(i[b],r[b])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ca=class extends Wn{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ae){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Wo=class extends Ca{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Rh(){let s=0,e=0,t=0,n=0;function i(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,i(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var Lo=new L,ql=new Rh,jl=new Rh,Yl=new Rh,_n=class extends Wn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new L){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(Lo.subVectors(i[0],i[1]).add(i[0]),c=Lo);let u=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Lo.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Lo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,b=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),b<1e-4&&(b=_),g<1e-4&&(g=_),ql.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,b,_,g),jl.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,b,_,g),Yl.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,b,_,g)}else this.curveType==="catmullrom"&&(ql.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),jl.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Yl.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(ql.calc(l),jl.calc(l),Yl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new L().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function vf(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,o=s*s,l=s*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*s+t}function Qm(s,e){let t=1-s;return t*t*e}function $m(s,e){return 2*(1-s)*s*e}function e0(s,e){return s*s*e}function fa(s,e,t,n){return Qm(s,e)+$m(s,t)+e0(s,n)}function t0(s,e){let t=1-s;return t*t*t*e}function n0(s,e){let t=1-s;return 3*t*t*s*e}function i0(s,e){return 3*(1-s)*s*s*e}function s0(s,e){return s*s*s*e}function da(s,e,t,n,i){return t0(s,e)+n0(s,t)+i0(s,n)+s0(s,i)}var Xo=class extends Wn{constructor(e=new ae,t=new ae,n=new ae,i=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ae){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(da(e,i.x,r.x,a.x,o.x),da(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},qo=class extends Wn{constructor(e=new L,t=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new L){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(da(e,i.x,r.x,a.x,o.x),da(e,i.y,r.y,a.y,o.y),da(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},jo=class extends Wn{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yo=class extends Wn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ko=class extends Wn{constructor(e=new ae,t=new ae,n=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(fa(e,i.x,r.x,a.x),fa(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ia=class extends Wn{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(fa(e,i.x,r.x,a.x),fa(e,i.y,r.y,a.y),fa(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jo=class extends Wn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(vf(o,l.x,c.x,h.x,u.x),vf(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ae().fromArray(i))}return this}},r0=Object.freeze({__proto__:null,ArcCurve:Wo,CatmullRomCurve3:_n,CubicBezierCurve:Xo,CubicBezierCurve3:qo,EllipseCurve:Ca,LineCurve:jo,LineCurve3:Yo,QuadraticBezierCurve:Ko,QuadraticBezierCurve3:Ia,SplineCurve:Jo});var Pa=class s extends Go{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Di=class s extends Xe{constructor(e=[new ae(0,-.5),new ae(.5,0),new ae(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Ye(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new L,f=new ae,d=new L,b=new L,_=new L,g=0,p=0;for(let m=0;m<=e.length-1;m++)switch(m){case 0:g=e[m+1].x-e[m].x,p=e[m+1].y-e[m].y,d.x=p*1,d.y=-g,d.z=p*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:g=e[m+1].x-e[m].x,p=e[m+1].y-e[m].y,d.x=p*1,d.y=-g,d.z=p*0,b.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(b)}for(let m=0;m<=t;m++){let v=n+m*h*i,x=Math.sin(v),M=Math.cos(v);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*x,u.y=e[S].y,u.z=e[S].x*M,a.push(u.x,u.y,u.z),f.x=m/t,f.y=S/(e.length-1),o.push(f.x,f.y);let T=l[3*S+0]*x,A=l[3*S+1],w=l[3*S+0]*M;c.push(T,A,w)}}for(let m=0;m<t;m++)for(let v=0;v<e.length-1;v++){let x=v+m*e.length,M=x,S=x+e.length,T=x+e.length+1,A=x+1;r.push(M,S,A),r.push(T,A,S)}this.setIndex(r),this.setAttribute("position",new Ue(a,3)),this.setAttribute("uv",new Ue(o,2)),this.setAttribute("normal",new Ue(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var St=class s extends Xe{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,f=t/l,d=[],b=[],_=[],g=[];for(let p=0;p<h;p++){let m=p*f-a;for(let v=0;v<c;v++){let x=v*u-r;b.push(x,-m,0),_.push(0,0,1),g.push(v/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let m=0;m<o;m++){let v=m+c*p,x=m+c*(p+1),M=m+1+c*(p+1),S=m+1+c*p;d.push(v,x,S),d.push(x,M,S)}this.setIndex(d),this.setAttribute("position",new Ue(b,3)),this.setAttribute("normal",new Ue(_,3)),this.setAttribute("uv",new Ue(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var vn=class s extends Xe{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new L,f=new L,d=[],b=[],_=[],g=[];for(let p=0;p<=n;p++){let m=[],v=p/n,x=0;p===0&&a===0?x=.5/t:p===n&&l===Math.PI&&(x=-.5/t);for(let M=0;M<=t;M++){let S=M/t;u.x=-e*Math.cos(i+S*r)*Math.sin(a+v*o),u.y=e*Math.cos(a+v*o),u.z=e*Math.sin(i+S*r)*Math.sin(a+v*o),b.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),g.push(S+x,1-v),m.push(c++)}h.push(m)}for(let p=0;p<n;p++)for(let m=0;m<t;m++){let v=h[p][m+1],x=h[p][m],M=h[p+1][m],S=h[p+1][m+1];(p!==0||a>0)&&d.push(v,x,S),(p!==n-1||l<Math.PI)&&d.push(x,M,S)}this.setIndex(d),this.setAttribute("position",new Ue(b,3)),this.setAttribute("normal",new Ue(_,3)),this.setAttribute("uv",new Ue(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ss=class s extends Xe{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],l=[],c=[],h=new L,u=new L,f=new L;for(let d=0;d<=n;d++)for(let b=0;b<=i;b++){let _=b/i*r,g=d/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(_),u.y=(e+t*Math.cos(g))*Math.sin(_),u.z=t*Math.sin(g),o.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(b/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let b=1;b<=i;b++){let _=(i+1)*d+b-1,g=(i+1)*(d-1)+b-1,p=(i+1)*(d-1)+b,m=(i+1)*d+b;a.push(_,g,m),a.push(g,p,m)}this.setIndex(a),this.setAttribute("position",new Ue(o,3)),this.setAttribute("normal",new Ue(l,3)),this.setAttribute("uv",new Ue(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Cs=class s extends Xe{constructor(e=new Ia(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,l=new L,c=new ae,h=new L,u=[],f=[],d=[],b=[];_(),this.setIndex(b),this.setAttribute("position",new Ue(u,3)),this.setAttribute("normal",new Ue(f,3)),this.setAttribute("uv",new Ue(d,2));function _(){for(let v=0;v<t;v++)g(v);g(r===!1?t:0),m(),p()}function g(v){h=e.getPointAt(v/t,h);let x=a.normals[v],M=a.binormals[v];for(let S=0;S<=i;S++){let T=S/i*Math.PI*2,A=Math.sin(T),w=-Math.cos(T);l.x=w*x.x+A*M.x,l.y=w*x.y+A*M.y,l.z=w*x.z+A*M.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function p(){for(let v=1;v<=t;v++)for(let x=1;x<=i;x++){let M=(i+1)*(v-1)+(x-1),S=(i+1)*v+(x-1),T=(i+1)*v+x,A=(i+1)*(v-1)+x;b.push(M,S,A),b.push(S,T,A)}}function m(){for(let v=0;v<=t;v++)for(let x=0;x<=i;x++)c.x=v/t,c.y=x/i,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new r0[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Is=class extends en{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qa,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $t,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},yn=class extends Is{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ae(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ye(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},wt=class extends en{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ce(16777215),this.specular=new ce(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qa,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $t,this.combine=ka,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ps=class extends en{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qa,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $t,this.combine=ka,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Zo=class extends en{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Qo=class extends en{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Do(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function a0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function o0(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function yf(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)i[a++]=s[o+l]}return i}function _d(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}var Ui=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},$o=class extends Ui{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$l,endingEnd:$l}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case eh:r=e,o=2*t-n;break;case th:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case eh:a=e,l=2*n-t;break;case th:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,b=(n-t)/(i-t),_=b*b,g=_*b,p=-f*g+2*f*_-f*b,m=(1+f)*g+(-1.5-2*f)*_+(-.5+f)*b+1,v=(-1-d)*g+(1.5+d)*_+.5*b,x=d*g-d*_;for(let M=0;M!==o;++M)r[M]=p*a[h+M]+m*a[c+M]+v*a[l+M]+x*a[u+M];return r}},ec=class extends Ui{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},tc=class extends Ui{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Mn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Do(t,this.TimeBufferType),this.values=Do(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Do(e.times,Array),values:Do(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new $o(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ms:t=this.InterpolantFactoryMethodDiscrete;break;case Ss:t=this.InterpolantFactoryMethodLinear;break;case Uo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ms;case this.InterpolantFactoryMethodLinear:return Ss;case this.InterpolantFactoryMethodSmooth:return Uo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&a0(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Uo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let b=0;b!==n;++b){let _=t[u+b];if(_!==t[f+b]||_!==t[d+b]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Mn.prototype.ValueTypeName="";Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=Ss;var Fi=class extends Mn{constructor(e,t,n){super(e,t,n)}};Fi.prototype.ValueTypeName="bool";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=Ms;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var La=class extends Mn{constructor(e,t,n,i){super(e,t,n,i)}};La.prototype.ValueTypeName="color";var hi=class extends Mn{constructor(e,t,n,i){super(e,t,n,i)}};hi.prototype.ValueTypeName="number";var nc=class extends Ui{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)yt.slerpFlat(r,0,a,c-o,a,c,l);return r}},ui=class extends Mn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new nc(this.times,this.values,this.getValueSize(),e)}};ui.prototype.ValueTypeName="quaternion";ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Ni=class extends Mn{constructor(e,t,n){super(e,t,n)}};Ni.prototype.ValueTypeName="string";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=Ms;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var fi=class extends Mn{constructor(e,t,n,i){super(e,t,n,i)}};fi.prototype.ValueTypeName="vector";var Da=class{constructor(e="",t=-1,n=[],i=id){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=ti(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(l0(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Mn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=o0(l);l=yf(l,1,h),c=yf(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new hi(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,b,_){if(d.length!==0){let g=[],p=[];_d(d,g,p,b),g.length!==0&&_.push(new u(f,g,p))}},i=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},b;for(b=0;b<f.length;b++)if(f[b].morphTargets)for(let _=0;_<f[b].morphTargets.length;_++)d[f[b].morphTargets[_]]=-1;for(let _ in d){let g=[],p=[];for(let m=0;m!==f[b].morphTargets.length;++m){let v=f[b];g.push(v.time),p.push(v.morphTarget===_?1:0)}i.push(new hi(".morphTargetInfluence["+_+"]",g,p))}l=d.length*a}else{let d=".bones["+t[u].name+"]";n(fi,d+".position",f,"pos",i),n(ui,d+".quaternion",f,"rot",i),n(fi,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,l,i,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function c0(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return hi;case"vector":case"vector2":case"vector3":case"vector4":return fi;case"color":return La;case"quaternion":return ui;case"bool":case"boolean":return Fi;case"string":return Ni}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function l0(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=c0(s.type);if(s.times===void 0){let t=[],n=[];_d(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var li={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},ic=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],b=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return b}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},vd=new ic,di=class{constructor(e){this.manager=e!==void 0?e:vd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};di.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ai={},sh=class extends Error{constructor(e,t){super(e),this.response=t}},Ar=class extends di{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=li.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ai[e]!==void 0){Ai[e].push({onLoad:t,onProgress:n,onError:i});return}Ai[e]=[],Ai[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ai[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,b=d!==0,_=0,g=new ReadableStream({start(p){m();function m(){u.read().then(({done:v,value:x})=>{if(v)p.close();else{_+=x.byteLength;let M=new ProgressEvent("progress",{lengthComputable:b,loaded:_,total:d});for(let S=0,T=h.length;S<T;S++){let A=h[S];A.onProgress&&A.onProgress(M)}p.enqueue(x),m()}},v=>{p.error(v)})}}});return new Response(g)}else throw new sh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(b=>d.decode(b))}}}).then(c=>{li.add(`file:${e}`,c);let h=Ai[e];delete Ai[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Ai[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ai[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ur=new WeakMap,sc=class extends di{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=li.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=ur.get(a);u===void 0&&(u=[],ur.set(a,u)),u.push({onLoad:t,onError:i})}return a}let o=mr("img");function l(){h(),t&&t(this);let u=ur.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}ur.delete(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),li.remove(`image:${e}`);let f=ur.get(this)||[];for(let d=0;d<f.length;d++){let b=f[d];b.onError&&b.onError(u)}ur.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),li.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var Ua=class extends di{constructor(e){super(e)}load(e,t,n,i){let r=new Dt,a=new sc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Ls=class extends ct{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ce(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Er=class extends Ls{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Kl=new Ge,Mf=new L,Sf=new L,Fa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=si,this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sr,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Mf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Mf),Sf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sf),t.updateMatrixWorld(),Kl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Kl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},rh=class extends Fa{constructor(){super(new Lt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ws*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Na=class extends Ls{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ct.DEFAULT_UP),this.updateMatrix(),this.target=new ct,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new rh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},wf=new Ge,la=new L,Jl=new L,ah=class extends Fa{constructor(){super(new Lt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ae(4,2),this._viewportCount=6,this._viewports=[new tt(2,1,1,1),new tt(0,1,1,1),new tt(3,1,1,1),new tt(1,1,1,1),new tt(3,0,1,1),new tt(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),la.setFromMatrixPosition(e.matrixWorld),n.position.copy(la),Jl.copy(n.position),Jl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Jl),n.updateMatrixWorld(),i.makeTranslation(-la.x,-la.y,-la.z),wf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wf,n.coordinateSystem,n.reversedDepth)}},Ds=class extends Ls{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ah}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Us=class extends Ii{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},oh=class extends Fa{constructor(){super(new Us(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rs=class extends Ls{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ct.DEFAULT_UP),this.updateMatrix(),this.target=new ct,this.shadow=new oh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Oi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Zl=new WeakMap,Oa=class extends di{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=li.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{if(Zl.has(a)===!0)i&&i(Zl.get(a)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return li.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Zl.set(l,c),li.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});li.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var rc=class extends Lt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Ch="\\[\\]\\.:\\/",h0=new RegExp("["+Ch+"]","g"),Ih="[^"+Ch+"]",u0="[^"+Ch.replace("\\.","")+"]",f0=/((?:WC+[\/:])*)/.source.replace("WC",Ih),d0=/(WCOD+)?/.source.replace("WCOD",u0),p0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ih),m0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ih),g0=new RegExp("^"+f0+d0+p0+m0+"$"),b0=["material","materials","bones","map"],ch=class{constructor(e,t,n){let i=n||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},xt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(h0,"")}static parseTrackName(e){let t=g0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);b0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=ch;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nv=new Float32Array(1);var Tf=new Ge,Ba=class{constructor(e,t,n=0,i=1/0){this.ray=new es(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new xr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Tf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Tf),this}intersectObject(e,t=!0,n=[]){return lh(e,this,n,t),n.sort(Af),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)lh(e[i],this,n,t);return n.sort(Af),n}};function Af(s,e){return s.distance-e.distance}function lh(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)lh(r[a],e,t,!0)}}function Ph(s,e,t,n){let i=x0(n);switch(t){case _h:return s*e;case Dr:return s*e/i.components*i.byteLength;case vc:return s*e/i.components*i.byteLength;case yh:return s*e*2/i.components*i.byteLength;case yc:return s*e*2/i.components*i.byteLength;case vh:return s*e*3/i.components*i.byteLength;case Pn:return s*e*4/i.components*i.byteLength;case Mc:return s*e*4/i.components*i.byteLength;case Ha:case Va:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ga:case Wa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case wc:case Ac:return Math.max(s,16)*Math.max(e,8)/4;case Sc:case Tc:return Math.max(s,8)*Math.max(e,8)/2;case Ec:case Rc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Cc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ic:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Pc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Lc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Uc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Fc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Nc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Oc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Bc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case kc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case zc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Hc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Vc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Gc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Wc:case Xc:case qc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case jc:case Yc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Kc:case Jc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function x0(s){switch(s){case si:case mh:return{byteLength:1,components:1};case Cr:case gh:case Ir:return{byteLength:2,components:1};case xc:case _c:return{byteLength:2,components:4};case as:case bc:case Xn:return{byteLength:4,components:1};case bh:case xh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Wd(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function v0(s){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,b)=>d.start-b.start);let f=0;for(let d=1;d<u.length;d++){let b=u[f],_=u[d];_.start<=b.start+b.count+1?b.count=Math.max(b.count,_.start+_.count-b.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,b=u.length;d<b;d++){let _=u[d];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var y0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,M0=`#ifdef USE_ALPHAHASH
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
#endif`,S0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,w0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,T0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,A0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,E0=`#ifdef USE_AOMAP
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
#endif`,R0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,C0=`#ifdef USE_BATCHING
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
#endif`,I0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,P0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,L0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,D0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,U0=`#ifdef USE_IRIDESCENCE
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
#endif`,F0=`#ifdef USE_BUMPMAP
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
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,z0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,H0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,V0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,G0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,W0=`#define PI 3.141592653589793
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
} // validated`,X0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,q0=`vec3 transformedNormal = objectNormal;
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
#endif`,j0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Y0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,K0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,J0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Z0="gl_FragColor = linearToOutputTexel( gl_FragColor );",Q0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$0=`#ifdef USE_ENVMAP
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
#endif`,eg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`,tg=`#ifdef USE_ENVMAP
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
#endif`,ng=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ig=`#ifdef USE_ENVMAP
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
#endif`,sg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ag=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,og=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cg=`#ifdef USE_GRADIENTMAP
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
}`,lg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fg=`uniform bool receiveShadow;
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
#endif`,dg=`#ifdef USE_ENVMAP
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
#endif`,pg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xg=`PhysicalMaterial material;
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
#endif`,_g=`struct PhysicalMaterial {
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
}`,vg=`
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
#endif`,yg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Mg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ag=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Eg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ig=`#if defined( USE_POINTS_UV )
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
#endif`,Pg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ug=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ng=`#ifdef USE_MORPHTARGETS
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
#endif`,Og=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Gg=`#ifdef USE_NORMALMAP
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
#endif`,Wg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$g=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,eb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,ib=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rb=`float getShadowMask() {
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
}`,ab=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ob=`#ifdef USE_SKINNING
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
#endif`,cb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lb=`#ifdef USE_SKINNING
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
#endif`,hb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ub=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,db=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pb=`#ifdef USE_TRANSMISSION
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
#endif`,mb=`#ifdef USE_TRANSMISSION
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
#endif`,gb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_b=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yb=`uniform sampler2D t2D;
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
}`,Mb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ab=`#include <common>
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
}`,Eb=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Rb=`#define DISTANCE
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
}`,Cb=`#define DISTANCE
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
}`,Ib=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lb=`uniform float scale;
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
}`,Db=`uniform vec3 diffuse;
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
}`,Ub=`#include <common>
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
}`,Fb=`uniform vec3 diffuse;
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
}`,Nb=`#define LAMBERT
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
}`,Ob=`#define LAMBERT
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
}`,Bb=`#define MATCAP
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
}`,kb=`#define MATCAP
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
}`,zb=`#define NORMAL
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
}`,Hb=`#define NORMAL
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
}`,Vb=`#define PHONG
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
}`,Gb=`#define PHONG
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
}`,Wb=`#define STANDARD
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
}`,Xb=`#define STANDARD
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
}`,qb=`#define TOON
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
}`,jb=`#define TOON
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
}`,Yb=`uniform float size;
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
}`,Kb=`uniform vec3 diffuse;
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
}`,Jb=`#include <common>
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
}`,Zb=`uniform vec3 color;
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
}`,Qb=`uniform float rotation;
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
}`,$b=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:y0,alphahash_pars_fragment:M0,alphamap_fragment:S0,alphamap_pars_fragment:w0,alphatest_fragment:T0,alphatest_pars_fragment:A0,aomap_fragment:E0,aomap_pars_fragment:R0,batching_pars_vertex:C0,batching_vertex:I0,begin_vertex:P0,beginnormal_vertex:L0,bsdfs:D0,iridescence_fragment:U0,bumpmap_pars_fragment:F0,clipping_planes_fragment:N0,clipping_planes_pars_fragment:O0,clipping_planes_pars_vertex:B0,clipping_planes_vertex:k0,color_fragment:z0,color_pars_fragment:H0,color_pars_vertex:V0,color_vertex:G0,common:W0,cube_uv_reflection_fragment:X0,defaultnormal_vertex:q0,displacementmap_pars_vertex:j0,displacementmap_vertex:Y0,emissivemap_fragment:K0,emissivemap_pars_fragment:J0,colorspace_fragment:Z0,colorspace_pars_fragment:Q0,envmap_fragment:$0,envmap_common_pars_fragment:eg,envmap_pars_fragment:tg,envmap_pars_vertex:ng,envmap_physical_pars_fragment:dg,envmap_vertex:ig,fog_vertex:sg,fog_pars_vertex:rg,fog_fragment:ag,fog_pars_fragment:og,gradientmap_pars_fragment:cg,lightmap_pars_fragment:lg,lights_lambert_fragment:hg,lights_lambert_pars_fragment:ug,lights_pars_begin:fg,lights_toon_fragment:pg,lights_toon_pars_fragment:mg,lights_phong_fragment:gg,lights_phong_pars_fragment:bg,lights_physical_fragment:xg,lights_physical_pars_fragment:_g,lights_fragment_begin:vg,lights_fragment_maps:yg,lights_fragment_end:Mg,logdepthbuf_fragment:Sg,logdepthbuf_pars_fragment:wg,logdepthbuf_pars_vertex:Tg,logdepthbuf_vertex:Ag,map_fragment:Eg,map_pars_fragment:Rg,map_particle_fragment:Cg,map_particle_pars_fragment:Ig,metalnessmap_fragment:Pg,metalnessmap_pars_fragment:Lg,morphinstance_vertex:Dg,morphcolor_vertex:Ug,morphnormal_vertex:Fg,morphtarget_pars_vertex:Ng,morphtarget_vertex:Og,normal_fragment_begin:Bg,normal_fragment_maps:kg,normal_pars_fragment:zg,normal_pars_vertex:Hg,normal_vertex:Vg,normalmap_pars_fragment:Gg,clearcoat_normal_fragment_begin:Wg,clearcoat_normal_fragment_maps:Xg,clearcoat_pars_fragment:qg,iridescence_pars_fragment:jg,opaque_fragment:Yg,packing:Kg,premultiplied_alpha_fragment:Jg,project_vertex:Zg,dithering_fragment:Qg,dithering_pars_fragment:$g,roughnessmap_fragment:eb,roughnessmap_pars_fragment:tb,shadowmap_pars_fragment:nb,shadowmap_pars_vertex:ib,shadowmap_vertex:sb,shadowmask_pars_fragment:rb,skinbase_vertex:ab,skinning_pars_vertex:ob,skinning_vertex:cb,skinnormal_vertex:lb,specularmap_fragment:hb,specularmap_pars_fragment:ub,tonemapping_fragment:fb,tonemapping_pars_fragment:db,transmission_fragment:pb,transmission_pars_fragment:mb,uv_pars_fragment:gb,uv_pars_vertex:bb,uv_vertex:xb,worldpos_vertex:_b,background_vert:vb,background_frag:yb,backgroundCube_vert:Mb,backgroundCube_frag:Sb,cube_vert:wb,cube_frag:Tb,depth_vert:Ab,depth_frag:Eb,distanceRGBA_vert:Rb,distanceRGBA_frag:Cb,equirect_vert:Ib,equirect_frag:Pb,linedashed_vert:Lb,linedashed_frag:Db,meshbasic_vert:Ub,meshbasic_frag:Fb,meshlambert_vert:Nb,meshlambert_frag:Ob,meshmatcap_vert:Bb,meshmatcap_frag:kb,meshnormal_vert:zb,meshnormal_frag:Hb,meshphong_vert:Vb,meshphong_frag:Gb,meshphysical_vert:Wb,meshphysical_frag:Xb,meshtoon_vert:qb,meshtoon_frag:jb,points_vert:Yb,points_frag:Kb,shadow_vert:Jb,shadow_frag:Zb,sprite_vert:Qb,sprite_frag:$b},_e={common:{diffuse:{value:new ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new ce(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},mi={basic:{uniforms:cn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:cn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new ce(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:cn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:cn([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:cn([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new ce(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:cn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:cn([_e.points,_e.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:cn([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:cn([_e.common,_e.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:cn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:cn([_e.sprite,_e.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:cn([_e.common,_e.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:cn([_e.lights,_e.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};mi.physical={uniforms:cn([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new ce(0)},specularColor:{value:new ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var Qc={r:0,b:0,g:0},ks=new $t,ex=new Ge;function tx(s,e,t,n,i,r,a){let o=new ce(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function b(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?t:e).get(x)),x}function _(v){let x=!1,M=b(v);M===null?p(o,l):M&&M.isColor&&(p(M,1),x=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(v,x){let M=b(x);M&&(M.isCubeTexture||M.mapping===za)?(h===void 0&&(h=new et(new on(1,1,1),new ot({name:"BackgroundCubeMaterial",uniforms:Bs(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ks.copy(x.backgroundRotation),ks.x*=-1,ks.y*=-1,ks.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ks.y*=-1,ks.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ex.makeRotationFromEuler(ks)),h.material.toneMapped=$e.getTransfer(M.colorSpace)!==dt,(u!==M||f!==M.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,d=s.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new et(new St(2,2),new ot({name:"BackgroundMaterial",uniforms:Bs(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=$e.getTransfer(M.colorSpace)!==dt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=M,f=M.version,d=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,x){v.getRGB(Qc,Eh(s)),n.buffers.color.setClear(Qc.r,Qc.g,Qc.b,x,a)}function m(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,x=1){o.set(v),l=x,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(o,l)},render:_,addToRenderList:g,dispose:m}}function nx(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,a=!1;function o(y,R,I,D,U){let N=!1,O=u(D,I,R);r!==O&&(r=O,c(r.object)),N=d(y,D,I,U),N&&b(y,D,I,U),U!==null&&e.update(U,s.ELEMENT_ARRAY_BUFFER),(N||a)&&(a=!1,x(y,R,I,D),U!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return s.createVertexArray()}function c(y){return s.bindVertexArray(y)}function h(y){return s.deleteVertexArray(y)}function u(y,R,I){let D=I.wireframe===!0,U=n[y.id];U===void 0&&(U={},n[y.id]=U);let N=U[R.id];N===void 0&&(N={},U[R.id]=N);let O=N[D];return O===void 0&&(O=f(l()),N[D]=O),O}function f(y){let R=[],I=[],D=[];for(let U=0;U<t;U++)R[U]=0,I[U]=0,D[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:I,attributeDivisors:D,object:y,attributes:{},index:null}}function d(y,R,I,D){let U=r.attributes,N=R.attributes,O=0,H=I.getAttributes();for(let z in H)if(H[z].location>=0){let Z=U[z],le=N[z];if(le===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(le=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(le=y.instanceColor)),Z===void 0||Z.attribute!==le||le&&Z.data!==le.data)return!0;O++}return r.attributesNum!==O||r.index!==D}function b(y,R,I,D){let U={},N=R.attributes,O=0,H=I.getAttributes();for(let z in H)if(H[z].location>=0){let Z=N[z];Z===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(Z=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(Z=y.instanceColor));let le={};le.attribute=Z,Z&&Z.data&&(le.data=Z.data),U[z]=le,O++}r.attributes=U,r.attributesNum=O,r.index=D}function _(){let y=r.newAttributes;for(let R=0,I=y.length;R<I;R++)y[R]=0}function g(y){p(y,0)}function p(y,R){let I=r.newAttributes,D=r.enabledAttributes,U=r.attributeDivisors;I[y]=1,D[y]===0&&(s.enableVertexAttribArray(y),D[y]=1),U[y]!==R&&(s.vertexAttribDivisor(y,R),U[y]=R)}function m(){let y=r.newAttributes,R=r.enabledAttributes;for(let I=0,D=R.length;I<D;I++)R[I]!==y[I]&&(s.disableVertexAttribArray(I),R[I]=0)}function v(y,R,I,D,U,N,O){O===!0?s.vertexAttribIPointer(y,R,I,U,N):s.vertexAttribPointer(y,R,I,D,U,N)}function x(y,R,I,D){_();let U=D.attributes,N=I.getAttributes(),O=R.defaultAttributeValues;for(let H in N){let z=N[H];if(z.location>=0){let K=U[H];if(K===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(K=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(K=y.instanceColor)),K!==void 0){let Z=K.normalized,le=K.itemSize,me=e.get(K);if(me===void 0)continue;let he=me.buffer,De=me.type,Ce=me.bytesPerElement,X=De===s.INT||De===s.UNSIGNED_INT||K.gpuType===bc;if(K.isInterleavedBufferAttribute){let J=K.data,be=J.stride,Ie=K.offset;if(J.isInstancedInterleavedBuffer){for(let de=0;de<z.locationSize;de++)p(z.location+de,J.meshPerAttribute);y.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let de=0;de<z.locationSize;de++)g(z.location+de);s.bindBuffer(s.ARRAY_BUFFER,he);for(let de=0;de<z.locationSize;de++)v(z.location+de,le/z.locationSize,De,Z,be*Ce,(Ie+le/z.locationSize*de)*Ce,X)}else{if(K.isInstancedBufferAttribute){for(let J=0;J<z.locationSize;J++)p(z.location+J,K.meshPerAttribute);y.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let J=0;J<z.locationSize;J++)g(z.location+J);s.bindBuffer(s.ARRAY_BUFFER,he);for(let J=0;J<z.locationSize;J++)v(z.location+J,le/z.locationSize,De,Z,le*Ce,le/z.locationSize*J*Ce,X)}}else if(O!==void 0){let Z=O[H];if(Z!==void 0)switch(Z.length){case 2:s.vertexAttrib2fv(z.location,Z);break;case 3:s.vertexAttrib3fv(z.location,Z);break;case 4:s.vertexAttrib4fv(z.location,Z);break;default:s.vertexAttrib1fv(z.location,Z)}}}}m()}function M(){A();for(let y in n){let R=n[y];for(let I in R){let D=R[I];for(let U in D)h(D[U].object),delete D[U];delete R[I]}delete n[y]}}function S(y){if(n[y.id]===void 0)return;let R=n[y.id];for(let I in R){let D=R[I];for(let U in D)h(D[U].object),delete D[U];delete R[I]}delete n[y.id]}function T(y){for(let R in n){let I=n[R];if(I[y.id]===void 0)continue;let D=I[y.id];for(let U in D)h(D[U].object),delete D[U];delete I[y.id]}}function A(){w(),a=!0,r!==i&&(r=i,c(r.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:A,resetDefaultState:w,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:g,disableUnusedAttributes:m}}function ix(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let b=0;b<u;b++)d+=h[b];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let b=0;b<c.length;b++)a(c[b],h[b],f[b]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let b=0;for(let _=0;_<u;_++)b+=h[_]*f[_];t.update(b,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function sx(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(T){return!(T!==Pn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let A=T===Ir&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==si&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Xn&&!A)}function l(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),b=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),m=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),M=b>0,S=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:b,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:m,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:M,maxSamples:S}}function rx(s){let e=this,t=null,n=0,i=!1,r=!1,a=new oi,o=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let b=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,p=s.get(u);if(!i||b===null||b.length===0||r&&!g)r?h(null):c();else{let m=r?0:n,v=m*4,x=p.clippingState||null;l.value=x,x=h(b,f,v,d);for(let M=0;M!==v;++M)x[M]=t[M];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=m}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,b){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=l.value,b!==!0||g===null){let p=d+_*4,m=f.matrixWorldInverse;o.getNormalMatrix(m),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,x=d;v!==_;++v,x+=4)a.copy(u[v]).applyMatrix4(m,o),a.normal.toArray(g,x),g[x+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function ax(s){let e=new WeakMap;function t(a,o){return o===pc?a.mapping=Fs:o===mc&&(a.mapping=Ns),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===pc||o===mc)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new vr(l.height);return c.fromEquirectangularTexture(s,a),e.set(a,c),a.addEventListener("dispose",i),t(c.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Nr=4,yd=[.125,.215,.35,.446,.526,.582],Vs=20,Lh=new Us,Md=new ce,Dh=null,Uh=0,Fh=0,Nh=!1,Hs=(1+Math.sqrt(5))/2,Fr=1/Hs,Sd=[new L(-Hs,Fr,0),new L(Hs,Fr,0),new L(-Fr,0,Hs),new L(Fr,0,Hs),new L(0,Hs,-Fr),new L(0,Hs,Fr),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],ox=new L,tl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=ox}=r;Dh=this._renderer.getRenderTarget(),Uh=this._renderer.getActiveCubeFace(),Fh=this._renderer.getActiveMipmapLevel(),Nh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ad(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Td(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Dh,Uh,Fh),this._renderer.xr.enabled=Nh,e.scissorTest=!1,$c(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Fs||e.mapping===Ns?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Dh=this._renderer.getRenderTarget(),Uh=this._renderer.getActiveCubeFace(),Fh=this._renderer.getActiveMipmapLevel(),Nh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Mt,minFilter:Mt,generateMipmaps:!1,type:Ir,format:Pn,colorSpace:Ht,depthBuffer:!1},i=wd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=cx(r)),this._blurMaterial=lx(r,e,t)}return i}_compileMaterial(e){let t=new et(this._lodPlanes[0],e);this._renderer.compile(t,Lh)}_sceneToCubeUV(e,t,n,i,r){let l=new Lt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Md),u.toneMapping=ki,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let _=new Nt({name:"PMREM.Background",side:gn,depthWrite:!1,depthTest:!1}),g=new et(new on,_),p=!1,m=e.background;m?m.isColor&&(_.color.copy(m),e.background=null,p=!0):(_.color.copy(Md),p=!0);for(let v=0;v<6;v++){let x=v%3;x===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[v],r.y,r.z)):x===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[v]));let M=this._cubeSize;$c(i,x*M,v>2?M:0,M,M),u.setRenderTarget(i),p&&u.render(g,l),u.render(e,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Fs||e.mapping===Ns;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ad()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Td());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new et(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;$c(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Lh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Sd[(i-r-1)%Sd.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new et(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,b=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Vs-1),_=r/b,g=isFinite(r)?1+Math.floor(h*_):Vs;g>Vs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Vs}`);let p=[],m=0;for(let T=0;T<Vs;++T){let A=T/_,w=Math.exp(-A*A/2);p.push(w),T===0?m+=w:T<g&&(m+=2*w)}for(let T=0;T<p.length;T++)p[T]=p[T]/m;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:v}=this;f.dTheta.value=b,f.mipInt.value=v-n;let x=this._sizeLods[i],M=3*x*(i>v-Nr?i-v+Nr:0),S=4*(this._cubeSize-x);$c(t,M,S,3*x,2*x),l.setRenderTarget(t),l.render(u,Lh)}};function cx(s){let e=[],t=[],n=[],i=s,r=s-Nr+1+yd.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);t.push(o);let l=1/o;a>s-Nr?l=yd[a-s+Nr-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,b=6,_=3,g=2,p=1,m=new Float32Array(_*b*d),v=new Float32Array(g*b*d),x=new Float32Array(p*b*d);for(let S=0;S<d;S++){let T=S%3*2/3-1,A=S>2?0:-1,w=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];m.set(w,_*b*S),v.set(f,g*b*S);let y=[S,S,S,S,S,S];x.set(y,p*b*S)}let M=new Xe;M.setAttribute("position",new nt(m,_)),M.setAttribute("uv",new nt(v,g)),M.setAttribute("faceIndex",new nt(x,p)),e.push(M),i>Nr&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function wd(s,e,t){let n=new Qt(s,e,t);return n.texture.mapping=za,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function $c(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function lx(s,e,t){let n=new Float32Array(Vs),i=new L(0,1,0);return new ot({name:"SphericalGaussianBlur",defines:{n:Vs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:qh(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Td(){return new ot({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qh(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Ad(){return new ot({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function qh(){return`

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
	`}function hx(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===pc||l===mc,h=l===Fs||l===Ns;if(c||h){let u=e.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new tl(s)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return c&&d&&d.height>0||h&&d&&i(d)?(t===null&&(t=new tl(s)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function ux(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&gr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function fx(s,e,t,n){let i={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let b in f.attributes)e.remove(f.attributes[b]);f.removeEventListener("dispose",a),delete i[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)e.update(f[d],s.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,b=u.attributes.position,_=0;if(d!==null){let m=d.array;_=d.version;for(let v=0,x=m.length;v<x;v+=3){let M=m[v+0],S=m[v+1],T=m[v+2];f.push(M,S,S,T,T,M)}}else if(b!==void 0){let m=b.array;_=b.version;for(let v=0,x=m.length/3-1;v<x;v+=3){let M=v+0,S=v+1,T=v+2;f.push(M,S,S,T,T,M)}}else return;let g=new(Ah(f)?xa:ba)(f,1);g.version=_;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function dx(s,e,t){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){s.drawElements(n,d,r,f*a),t.update(d,n,1)}function c(f,d,b){b!==0&&(s.drawElementsInstanced(n,d,r,f*a,b),t.update(d,n,b))}function h(f,d,b){if(b===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,b);let g=0;for(let p=0;p<b;p++)g+=d[p];t.update(g,n,1)}function u(f,d,b,_){if(b===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,b);let p=0;for(let m=0;m<b;m++)p+=d[m]*_[m];t.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function px(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function mx(s,e,t){let n=new WeakMap,i=new tt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let w=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,b=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],m=o.morphAttributes.color||[],v=0;d===!0&&(v=1),b===!0&&(v=2),_===!0&&(v=3);let x=o.attributes.position.count*v,M=1;x>e.maxTextureSize&&(M=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let S=new Float32Array(x*M*4*u),T=new ga(S,x,M,u);T.type=Xn,T.needsUpdate=!0;let A=v*4;for(let y=0;y<u;y++){let R=g[y],I=p[y],D=m[y],U=x*M*4*y;for(let N=0;N<R.count;N++){let O=N*A;d===!0&&(i.fromBufferAttribute(R,N),S[U+O+0]=i.x,S[U+O+1]=i.y,S[U+O+2]=i.z,S[U+O+3]=0),b===!0&&(i.fromBufferAttribute(I,N),S[U+O+4]=i.x,S[U+O+5]=i.y,S[U+O+6]=i.z,S[U+O+7]=0),_===!0&&(i.fromBufferAttribute(D,N),S[U+O+8]=i.x,S[U+O+9]=i.y,S[U+O+10]=i.z,S[U+O+11]=D.itemSize===4?i.w:1)}}f={count:u,texture:T,size:new ae(x,M)},n.set(o,f),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let b=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",b),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function gx(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function a(){i=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Xd=new Dt,Ed=new Ta(1,1),qd=new ga,jd=new zo,Yd=new _a,Rd=[],Cd=[],Id=new Float32Array(16),Pd=new Float32Array(9),Ld=new Float32Array(4);function Br(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Rd[i];if(r===void 0&&(r=new Float32Array(i),Rd[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function qt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function jt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function il(s,e){let t=Cd[e];t===void 0&&(t=new Int32Array(e),Cd[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function bx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function xx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;s.uniform2fv(this.addr,e),jt(t,e)}}function _x(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;s.uniform3fv(this.addr,e),jt(t,e)}}function vx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;s.uniform4fv(this.addr,e),jt(t,e)}}function yx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(qt(t,n))return;Ld.set(n),s.uniformMatrix2fv(this.addr,!1,Ld),jt(t,n)}}function Mx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(qt(t,n))return;Pd.set(n),s.uniformMatrix3fv(this.addr,!1,Pd),jt(t,n)}}function Sx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(qt(t,n))return;Id.set(n),s.uniformMatrix4fv(this.addr,!1,Id),jt(t,n)}}function wx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Tx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;s.uniform2iv(this.addr,e),jt(t,e)}}function Ax(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;s.uniform3iv(this.addr,e),jt(t,e)}}function Ex(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;s.uniform4iv(this.addr,e),jt(t,e)}}function Rx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Cx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;s.uniform2uiv(this.addr,e),jt(t,e)}}function Ix(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;s.uniform3uiv(this.addr,e),jt(t,e)}}function Px(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;s.uniform4uiv(this.addr,e),jt(t,e)}}function Lx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Ed.compareFunction=Sh,r=Ed):r=Xd,t.setTexture2D(e||r,i)}function Dx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||jd,i)}function Ux(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Yd,i)}function Fx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||qd,i)}function Nx(s){switch(s){case 5126:return bx;case 35664:return xx;case 35665:return _x;case 35666:return vx;case 35674:return yx;case 35675:return Mx;case 35676:return Sx;case 5124:case 35670:return wx;case 35667:case 35671:return Tx;case 35668:case 35672:return Ax;case 35669:case 35673:return Ex;case 5125:return Rx;case 36294:return Cx;case 36295:return Ix;case 36296:return Px;case 35678:case 36198:case 36298:case 36306:case 35682:return Lx;case 35679:case 36299:case 36307:return Dx;case 35680:case 36300:case 36308:case 36293:return Ux;case 36289:case 36303:case 36311:case 36292:return Fx}}function Ox(s,e){s.uniform1fv(this.addr,e)}function Bx(s,e){let t=Br(e,this.size,2);s.uniform2fv(this.addr,t)}function kx(s,e){let t=Br(e,this.size,3);s.uniform3fv(this.addr,t)}function zx(s,e){let t=Br(e,this.size,4);s.uniform4fv(this.addr,t)}function Hx(s,e){let t=Br(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Vx(s,e){let t=Br(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Gx(s,e){let t=Br(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Wx(s,e){s.uniform1iv(this.addr,e)}function Xx(s,e){s.uniform2iv(this.addr,e)}function qx(s,e){s.uniform3iv(this.addr,e)}function jx(s,e){s.uniform4iv(this.addr,e)}function Yx(s,e){s.uniform1uiv(this.addr,e)}function Kx(s,e){s.uniform2uiv(this.addr,e)}function Jx(s,e){s.uniform3uiv(this.addr,e)}function Zx(s,e){s.uniform4uiv(this.addr,e)}function Qx(s,e,t){let n=this.cache,i=e.length,r=il(t,i);qt(n,r)||(s.uniform1iv(this.addr,r),jt(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Xd,r[a])}function $x(s,e,t){let n=this.cache,i=e.length,r=il(t,i);qt(n,r)||(s.uniform1iv(this.addr,r),jt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||jd,r[a])}function e1(s,e,t){let n=this.cache,i=e.length,r=il(t,i);qt(n,r)||(s.uniform1iv(this.addr,r),jt(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Yd,r[a])}function t1(s,e,t){let n=this.cache,i=e.length,r=il(t,i);qt(n,r)||(s.uniform1iv(this.addr,r),jt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||qd,r[a])}function n1(s){switch(s){case 5126:return Ox;case 35664:return Bx;case 35665:return kx;case 35666:return zx;case 35674:return Hx;case 35675:return Vx;case 35676:return Gx;case 5124:case 35670:return Wx;case 35667:case 35671:return Xx;case 35668:case 35672:return qx;case 35669:case 35673:return jx;case 5125:return Yx;case 36294:return Kx;case 36295:return Jx;case 36296:return Zx;case 35678:case 36198:case 36298:case 36306:case 35682:return Qx;case 35679:case 36299:case 36307:return $x;case 35680:case 36300:case 36308:case 36293:return e1;case 36289:case 36303:case 36311:case 36292:return t1}}var Bh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Nx(t.type)}},kh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=n1(t.type)}},zh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},Oh=/(\w+)(\])?(\[|\.)?/g;function Dd(s,e){s.seq.push(e),s.map[e.id]=e}function i1(s,e,t){let n=s.name,i=n.length;for(Oh.lastIndex=0;;){let r=Oh.exec(n),a=Oh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Dd(t,c===void 0?new Bh(o,s,e):new kh(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new zh(o),Dd(t,u)),t=u}}}var Or=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);i1(r,a,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Ud(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var s1=37297,r1=0;function a1(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Fd=new je;function o1(s){$e._getMatrix(Fd,$e.workingColorSpace,s);let e=`mat3( ${Fd.elements.map(t=>t.toFixed(4))} )`;switch($e.getTransfer(s)){case pa:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Nd(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+a1(s.getShaderSource(e),o)}else return r}function c1(s,e){let t=o1(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function l1(s,e){let t;switch(e){case Kf:t="Linear";break;case Jf:t="Reinhard";break;case Zf:t="Cineon";break;case Qf:t="ACESFilmic";break;case ed:t="AgX";break;case td:t="Neutral";break;case $f:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var el=new L;function h1(){$e.getLuminanceCoefficients(el);let s=el.x.toFixed(4),e=el.y.toFixed(4),t=el.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function u1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ja).join(`
`)}function f1(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function d1(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function ja(s){return s!==""}function Od(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Bd(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var p1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hh(s){return s.replace(p1,g1)}var m1=new Map;function g1(s,e){let t=Ke[e];if(t===void 0){let n=m1.get(e);if(n!==void 0)t=Ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Hh(t)}var b1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kd(s){return s.replace(b1,x1)}function x1(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function zd(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function _1(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===uh?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===ac?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===pi&&(e="SHADOWMAP_TYPE_VSM"),e}function v1(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Fs:case Ns:e="ENVMAP_TYPE_CUBE";break;case za:e="ENVMAP_TYPE_CUBE_UV";break}return e}function y1(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ns:e="ENVMAP_MODE_REFRACTION";break}return e}function M1(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case ka:e="ENVMAP_BLENDING_MULTIPLY";break;case jf:e="ENVMAP_BLENDING_MIX";break;case Yf:e="ENVMAP_BLENDING_ADD";break}return e}function S1(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function w1(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=_1(t),c=v1(t),h=y1(t),u=M1(t),f=S1(t),d=u1(t),b=f1(r),_=i.createProgram(),g,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b].filter(ja).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b].filter(ja).join(`
`),p.length>0&&(p+=`
`)):(g=[zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ja).join(`
`),p=[zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ki?"#define TONE_MAPPING":"",t.toneMapping!==ki?Ke.tonemapping_pars_fragment:"",t.toneMapping!==ki?l1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,c1("linearToOutputTexel",t.outputColorSpace),h1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ja).join(`
`)),a=Hh(a),a=Od(a,t),a=Bd(a,t),o=Hh(o),o=Od(o,t),o=Bd(o,t),a=kd(a),o=kd(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===wh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=m+g+a,x=m+p+o,M=Ud(i,i.VERTEX_SHADER,v),S=Ud(i,i.FRAGMENT_SHADER,x);i.attachShader(_,M),i.attachShader(_,S),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function T(R){if(s.debug.checkShaderErrors){let I=i.getProgramInfoLog(_)||"",D=i.getShaderInfoLog(M)||"",U=i.getShaderInfoLog(S)||"",N=I.trim(),O=D.trim(),H=U.trim(),z=!0,K=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,M,S);else{let Z=Nd(i,M,"vertex"),le=Nd(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+N+`
`+Z+`
`+le)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(O===""||H==="")&&(K=!1);K&&(R.diagnostics={runnable:z,programLog:N,vertexShader:{log:O,prefix:g},fragmentShader:{log:H,prefix:p}})}i.deleteShader(M),i.deleteShader(S),A=new Or(i,_),w=d1(i,_)}let A;this.getUniforms=function(){return A===void 0&&T(this),A};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(_,s1)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=r1++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=S,this}var T1=0,Vh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Gh(e),t.set(e,n)),n}},Gh=class{constructor(e){this.id=T1++,this.code=e,this.usedTimes=0}};function A1(s,e,t,n,i,r,a){let o=new xr,l=new Vh,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,y,R,I,D){let U=I.fog,N=D.geometry,O=w.isMeshStandardMaterial?I.environment:null,H=(w.isMeshStandardMaterial?t:e).get(w.envMap||O),z=H&&H.mapping===za?H.image.height:null,K=b[w.type];w.precision!==null&&(d=i.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let Z=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,le=Z!==void 0?Z.length:0,me=0;N.morphAttributes.position!==void 0&&(me=1),N.morphAttributes.normal!==void 0&&(me=2),N.morphAttributes.color!==void 0&&(me=3);let he,De,Ce,X;if(K){let rt=mi[K];he=rt.vertexShader,De=rt.fragmentShader}else he=w.vertexShader,De=w.fragmentShader,l.update(w),Ce=l.getVertexShaderID(w),X=l.getFragmentShaderID(w);let J=s.getRenderTarget(),be=s.state.buffers.depth.getReversed(),Ie=D.isInstancedMesh===!0,de=D.isBatchedMesh===!0,ze=!!w.map,st=!!w.matcap,F=!!H,it=!!w.aoMap,Be=!!w.lightMap,Ne=!!w.bumpMap,Se=!!w.normalMap,ut=!!w.displacementMap,we=!!w.emissiveMap,qe=!!w.metalnessMap,It=!!w.roughnessMap,pt=w.anisotropy>0,P=w.clearcoat>0,E=w.dispersion>0,V=w.iridescence>0,Y=w.sheen>0,te=w.transmission>0,k=pt&&!!w.anisotropyMap,ne=P&&!!w.clearcoatMap,Q=P&&!!w.clearcoatNormalMap,re=P&&!!w.clearcoatRoughnessMap,ge=V&&!!w.iridescenceMap,ee=V&&!!w.iridescenceThicknessMap,ue=Y&&!!w.sheenColorMap,Pe=Y&&!!w.sheenRoughnessMap,Re=!!w.specularMap,fe=!!w.specularColorMap,xe=!!w.specularIntensityMap,B=te&&!!w.transmissionMap,ie=te&&!!w.thicknessMap,pe=!!w.gradientMap,Me=!!w.alphaMap,se=w.alphaTest>0,$=!!w.alphaHash,Ee=!!w.extensions,We=ki;w.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(We=s.toneMapping);let mt={shaderID:K,shaderType:w.type,shaderName:w.name,vertexShader:he,fragmentShader:De,defines:w.defines,customVertexShaderID:Ce,customFragmentShaderID:X,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:de,batchingColor:de&&D._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&D.instanceColor!==null,instancingMorph:Ie&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:J===null?s.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Ht,alphaToCoverage:!!w.alphaToCoverage,map:ze,matcap:st,envMap:F,envMapMode:F&&H.mapping,envMapCubeUVHeight:z,aoMap:it,lightMap:Be,bumpMap:Ne,normalMap:Se,displacementMap:f&&ut,emissiveMap:we,normalMapObjectSpace:Se&&w.normalMapType===ad,normalMapTangentSpace:Se&&w.normalMapType===qa,metalnessMap:qe,roughnessMap:It,anisotropy:pt,anisotropyMap:k,clearcoat:P,clearcoatMap:ne,clearcoatNormalMap:Q,clearcoatRoughnessMap:re,dispersion:E,iridescence:V,iridescenceMap:ge,iridescenceThicknessMap:ee,sheen:Y,sheenColorMap:ue,sheenRoughnessMap:Pe,specularMap:Re,specularColorMap:fe,specularIntensityMap:xe,transmission:te,transmissionMap:B,thicknessMap:ie,gradientMap:pe,opaque:w.transparent===!1&&w.blending===vs&&w.alphaToCoverage===!1,alphaMap:Me,alphaTest:se,alphaHash:$,combine:w.combine,mapUv:ze&&_(w.map.channel),aoMapUv:it&&_(w.aoMap.channel),lightMapUv:Be&&_(w.lightMap.channel),bumpMapUv:Ne&&_(w.bumpMap.channel),normalMapUv:Se&&_(w.normalMap.channel),displacementMapUv:ut&&_(w.displacementMap.channel),emissiveMapUv:we&&_(w.emissiveMap.channel),metalnessMapUv:qe&&_(w.metalnessMap.channel),roughnessMapUv:It&&_(w.roughnessMap.channel),anisotropyMapUv:k&&_(w.anisotropyMap.channel),clearcoatMapUv:ne&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:Q&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:ge&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&_(w.sheenRoughnessMap.channel),specularMapUv:Re&&_(w.specularMap.channel),specularColorMapUv:fe&&_(w.specularColorMap.channel),specularIntensityMapUv:xe&&_(w.specularIntensityMap.channel),transmissionMapUv:B&&_(w.transmissionMap.channel),thicknessMapUv:ie&&_(w.thicknessMap.channel),alphaMapUv:Me&&_(w.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Se||pt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!N.attributes.uv&&(ze||Me),fog:!!U,useFog:w.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:be,skinning:D.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:me,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:We,decodeVideoTexture:ze&&w.map.isVideoTexture===!0&&$e.getTransfer(w.map.colorSpace)===dt,decodeVideoTextureEmissive:we&&w.emissiveMap.isVideoTexture===!0&&$e.getTransfer(w.emissiveMap.colorSpace)===dt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===lt,flipSided:w.side===gn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ee&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ee&&w.extensions.multiDraw===!0||de)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return mt.vertexUv1s=c.has(1),mt.vertexUv2s=c.has(2),mt.vertexUv3s=c.has(3),c.clear(),mt}function p(w){let y=[];if(w.shaderID?y.push(w.shaderID):(y.push(w.customVertexShaderID),y.push(w.customFragmentShaderID)),w.defines!==void 0)for(let R in w.defines)y.push(R),y.push(w.defines[R]);return w.isRawShaderMaterial===!1&&(m(y,w),v(y,w),y.push(s.outputColorSpace)),y.push(w.customProgramCacheKey),y.join()}function m(w,y){w.push(y.precision),w.push(y.outputColorSpace),w.push(y.envMapMode),w.push(y.envMapCubeUVHeight),w.push(y.mapUv),w.push(y.alphaMapUv),w.push(y.lightMapUv),w.push(y.aoMapUv),w.push(y.bumpMapUv),w.push(y.normalMapUv),w.push(y.displacementMapUv),w.push(y.emissiveMapUv),w.push(y.metalnessMapUv),w.push(y.roughnessMapUv),w.push(y.anisotropyMapUv),w.push(y.clearcoatMapUv),w.push(y.clearcoatNormalMapUv),w.push(y.clearcoatRoughnessMapUv),w.push(y.iridescenceMapUv),w.push(y.iridescenceThicknessMapUv),w.push(y.sheenColorMapUv),w.push(y.sheenRoughnessMapUv),w.push(y.specularMapUv),w.push(y.specularColorMapUv),w.push(y.specularIntensityMapUv),w.push(y.transmissionMapUv),w.push(y.thicknessMapUv),w.push(y.combine),w.push(y.fogExp2),w.push(y.sizeAttenuation),w.push(y.morphTargetsCount),w.push(y.morphAttributeCount),w.push(y.numDirLights),w.push(y.numPointLights),w.push(y.numSpotLights),w.push(y.numSpotLightMaps),w.push(y.numHemiLights),w.push(y.numRectAreaLights),w.push(y.numDirLightShadows),w.push(y.numPointLightShadows),w.push(y.numSpotLightShadows),w.push(y.numSpotLightShadowsWithMaps),w.push(y.numLightProbes),w.push(y.shadowMapType),w.push(y.toneMapping),w.push(y.numClippingPlanes),w.push(y.numClipIntersection),w.push(y.depthPacking)}function v(w,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),w.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),w.push(o.mask)}function x(w){let y=b[w.type],R;if(y){let I=mi[y];R=bd.clone(I.uniforms)}else R=w.uniforms;return R}function M(w,y){let R;for(let I=0,D=h.length;I<D;I++){let U=h[I];if(U.cacheKey===y){R=U,++R.usedTimes;break}}return R===void 0&&(R=new w1(s,y,w,r),h.push(R)),R}function S(w){if(--w.usedTimes===0){let y=h.indexOf(w);h[y]=h[h.length-1],h.pop(),w.destroy()}}function T(w){l.remove(w)}function A(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:x,acquireProgram:M,releaseProgram:S,releaseShaderCache:T,programs:h,dispose:A}}function E1(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function R1(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Hd(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Vd(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u,f,d,b,_,g){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:b,renderOrder:u.renderOrder,z:_,group:g},s[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=b,p.renderOrder=u.renderOrder,p.z=_,p.group=g),e++,p}function o(u,f,d,b,_,g){let p=a(u,f,d,b,_,g);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):t.push(p)}function l(u,f,d,b,_,g){let p=a(u,f,d,b,_,g);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||R1),n.length>1&&n.sort(f||Hd),i.length>1&&i.sort(f||Hd)}function h(){for(let u=e,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function C1(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new Vd,s.set(n,[a])):i>=r.length?(a=new Vd,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function I1(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new ce};break;case"SpotLight":t={position:new L,direction:new L,color:new ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new ce,groundColor:new ce};break;case"RectAreaLight":t={color:new ce,position:new L,halfWidth:new L,halfHeight:new L};break}return s[e.id]=t,t}}}function P1(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var L1=0;function D1(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function U1(s){let e=new I1,t=P1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let i=new L,r=new Ge,a=new Ge;function o(c){let h=0,u=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,b=0,_=0,g=0,p=0,m=0,v=0,x=0,M=0,S=0,T=0;c.sort(D1);for(let w=0,y=c.length;w<y;w++){let R=c[w],I=R.color,D=R.intensity,U=R.distance,N=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=I.r*D,u+=I.g*D,f+=I.b*D;else if(R.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(R.sh.coefficients[O],D);T++}else if(R.isDirectionalLight){let O=e.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let H=R.shadow,z=t.get(R);z.shadowIntensity=H.intensity,z.shadowBias=H.bias,z.shadowNormalBias=H.normalBias,z.shadowRadius=H.radius,z.shadowMapSize=H.mapSize,n.directionalShadow[d]=z,n.directionalShadowMap[d]=N,n.directionalShadowMatrix[d]=R.shadow.matrix,m++}n.directional[d]=O,d++}else if(R.isSpotLight){let O=e.get(R);O.position.setFromMatrixPosition(R.matrixWorld),O.color.copy(I).multiplyScalar(D),O.distance=U,O.coneCos=Math.cos(R.angle),O.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),O.decay=R.decay,n.spot[_]=O;let H=R.shadow;if(R.map&&(n.spotLightMap[M]=R.map,M++,H.updateMatrices(R),R.castShadow&&S++),n.spotLightMatrix[_]=H.matrix,R.castShadow){let z=t.get(R);z.shadowIntensity=H.intensity,z.shadowBias=H.bias,z.shadowNormalBias=H.normalBias,z.shadowRadius=H.radius,z.shadowMapSize=H.mapSize,n.spotShadow[_]=z,n.spotShadowMap[_]=N,x++}_++}else if(R.isRectAreaLight){let O=e.get(R);O.color.copy(I).multiplyScalar(D),O.halfWidth.set(R.width*.5,0,0),O.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=O,g++}else if(R.isPointLight){let O=e.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),O.distance=R.distance,O.decay=R.decay,R.castShadow){let H=R.shadow,z=t.get(R);z.shadowIntensity=H.intensity,z.shadowBias=H.bias,z.shadowNormalBias=H.normalBias,z.shadowRadius=H.radius,z.shadowMapSize=H.mapSize,z.shadowCameraNear=H.camera.near,z.shadowCameraFar=H.camera.far,n.pointShadow[b]=z,n.pointShadowMap[b]=N,n.pointShadowMatrix[b]=R.shadow.matrix,v++}n.point[b]=O,b++}else if(R.isHemisphereLight){let O=e.get(R);O.skyColor.copy(R.color).multiplyScalar(D),O.groundColor.copy(R.groundColor).multiplyScalar(D),n.hemi[p]=O,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_e.LTC_FLOAT_1,n.rectAreaLTC2=_e.LTC_FLOAT_2):(n.rectAreaLTC1=_e.LTC_HALF_1,n.rectAreaLTC2=_e.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let A=n.hash;(A.directionalLength!==d||A.pointLength!==b||A.spotLength!==_||A.rectAreaLength!==g||A.hemiLength!==p||A.numDirectionalShadows!==m||A.numPointShadows!==v||A.numSpotShadows!==x||A.numSpotMaps!==M||A.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=g,n.point.length=b,n.hemi.length=p,n.directionalShadow.length=m,n.directionalShadowMap.length=m,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=m,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+M-S,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=T,A.directionalLength=d,A.pointLength=b,A.spotLength=_,A.rectAreaLength=g,A.hemiLength=p,A.numDirectionalShadows=m,A.numPointShadows=v,A.numSpotShadows=x,A.numSpotMaps=M,A.numLightProbes=T,n.version=L1++)}function l(c,h){let u=0,f=0,d=0,b=0,_=0,g=h.matrixWorldInverse;for(let p=0,m=c.length;p<m;p++){let v=c[p];if(v.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),u++}else if(v.isSpotLight){let x=n.spot[d];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),d++}else if(v.isRectAreaLight){let x=n.rectArea[b];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),b++}else if(v.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(g),_++}}}return{setup:o,setupView:l,state:n}}function Gd(s){let e=new U1(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function F1(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new Gd(s),e.set(i,[o])):r>=a.length?(o=new Gd(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var N1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,O1=`uniform sampler2D shadow_pass;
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
}`;function B1(s,e,t){let n=new Sr,i=new ae,r=new ae,a=new tt,o=new Zo({depthPacking:rd}),l=new Qo,c={},h=t.maxTextureSize,u={[ni]:gn,[gn]:ni,[lt]:lt},f=new ot({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:N1,fragmentShader:O1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let b=new Xe;b.setAttribute("position",new nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new et(b,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uh;let p=this.type;this.render=function(S,T,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let w=s.getRenderTarget(),y=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),I=s.state;I.setBlending(Bi),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let D=p!==pi&&this.type===pi,U=p===pi&&this.type!==pi;for(let N=0,O=S.length;N<O;N++){let H=S[N],z=H.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);let K=z.getFrameExtents();if(i.multiply(K),r.copy(z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/K.x),i.x=r.x*K.x,z.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/K.y),i.y=r.y*K.y,z.mapSize.y=r.y)),z.map===null||D===!0||U===!0){let le=this.type!==pi?{minFilter:Xt,magFilter:Xt}:{};z.map!==null&&z.map.dispose(),z.map=new Qt(i.x,i.y,le),z.map.texture.name=H.name+".shadowMap",z.camera.updateProjectionMatrix()}s.setRenderTarget(z.map),s.clear();let Z=z.getViewportCount();for(let le=0;le<Z;le++){let me=z.getViewport(le);a.set(r.x*me.x,r.y*me.y,r.x*me.z,r.y*me.w),I.viewport(a),z.updateMatrices(H,le),n=z.getFrustum(),x(T,A,z.camera,H,this.type)}z.isPointLightShadow!==!0&&this.type===pi&&m(z,A),z.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(w,y,R)};function m(S,T){let A=e.update(_);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Qt(i.x,i.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(T,null,A,f,_,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(T,null,A,d,_,null)}function v(S,T,A,w){let y=null,R=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)y=R;else if(y=A.isPointLight===!0?l:o,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let I=y.uuid,D=T.uuid,U=c[I];U===void 0&&(U={},c[I]=U);let N=U[D];N===void 0&&(N=y.clone(),U[D]=N,T.addEventListener("dispose",M)),y=N}if(y.visible=T.visible,y.wireframe=T.wireframe,w===pi?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:u[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,A.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let I=s.properties.get(y);I.light=A}return y}function x(S,T,A,w,y){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&y===pi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);let D=e.update(S),U=S.material;if(Array.isArray(U)){let N=D.groups;for(let O=0,H=N.length;O<H;O++){let z=N[O],K=U[z.materialIndex];if(K&&K.visible){let Z=v(S,K,w,y);S.onBeforeShadow(s,S,T,A,D,Z,z),s.renderBufferDirect(A,null,D,Z,S,z),S.onAfterShadow(s,S,T,A,D,Z,z)}}}else if(U.visible){let N=v(S,U,w,y);S.onBeforeShadow(s,S,T,A,D,N,null),s.renderBufferDirect(A,null,D,N,S,null),S.onAfterShadow(s,S,T,A,D,N,null)}}let I=S.children;for(let D=0,U=I.length;D<U;D++)x(I[D],T,A,w,y)}function M(S){S.target.removeEventListener("dispose",M);for(let A in c){let w=c[A],y=S.target.uuid;y in w&&(w[y].dispose(),delete w[y])}}}var k1={[oc]:cc,[lc]:fc,[hc]:dc,[ys]:uc,[cc]:oc,[fc]:lc,[dc]:hc,[uc]:ys};function z1(s,e){function t(){let B=!1,ie=new tt,pe=null,Me=new tt(0,0,0,0);return{setMask:function(se){pe!==se&&!B&&(s.colorMask(se,se,se,se),pe=se)},setLocked:function(se){B=se},setClear:function(se,$,Ee,We,mt){mt===!0&&(se*=We,$*=We,Ee*=We),ie.set(se,$,Ee,We),Me.equals(ie)===!1&&(s.clearColor(se,$,Ee,We),Me.copy(ie))},reset:function(){B=!1,pe=null,Me.set(-1,0,0,0)}}}function n(){let B=!1,ie=!1,pe=null,Me=null,se=null;return{setReversed:function($){if(ie!==$){let Ee=e.get("EXT_clip_control");$?Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.ZERO_TO_ONE_EXT):Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.NEGATIVE_ONE_TO_ONE_EXT),ie=$;let We=se;se=null,this.setClear(We)}},getReversed:function(){return ie},setTest:function($){$?J(s.DEPTH_TEST):be(s.DEPTH_TEST)},setMask:function($){pe!==$&&!B&&(s.depthMask($),pe=$)},setFunc:function($){if(ie&&($=k1[$]),Me!==$){switch($){case oc:s.depthFunc(s.NEVER);break;case cc:s.depthFunc(s.ALWAYS);break;case lc:s.depthFunc(s.LESS);break;case ys:s.depthFunc(s.LEQUAL);break;case hc:s.depthFunc(s.EQUAL);break;case uc:s.depthFunc(s.GEQUAL);break;case fc:s.depthFunc(s.GREATER);break;case dc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Me=$}},setLocked:function($){B=$},setClear:function($){se!==$&&(ie&&($=1-$),s.clearDepth($),se=$)},reset:function(){B=!1,pe=null,Me=null,se=null,ie=!1}}}function i(){let B=!1,ie=null,pe=null,Me=null,se=null,$=null,Ee=null,We=null,mt=null;return{setTest:function(rt){B||(rt?J(s.STENCIL_TEST):be(s.STENCIL_TEST))},setMask:function(rt){ie!==rt&&!B&&(s.stencilMask(rt),ie=rt)},setFunc:function(rt,Nn,Tn){(pe!==rt||Me!==Nn||se!==Tn)&&(s.stencilFunc(rt,Nn,Tn),pe=rt,Me=Nn,se=Tn)},setOp:function(rt,Nn,Tn){($!==rt||Ee!==Nn||We!==Tn)&&(s.stencilOp(rt,Nn,Tn),$=rt,Ee=Nn,We=Tn)},setLocked:function(rt){B=rt},setClear:function(rt){mt!==rt&&(s.clearStencil(rt),mt=rt)},reset:function(){B=!1,ie=null,pe=null,Me=null,se=null,$=null,Ee=null,We=null,mt=null}}}let r=new t,a=new n,o=new i,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],b=null,_=!1,g=null,p=null,m=null,v=null,x=null,M=null,S=null,T=new ce(0,0,0),A=0,w=!1,y=null,R=null,I=null,D=null,U=null,N=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,H=0,z=s.getParameter(s.VERSION);z.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(z)[1]),O=H>=1):z.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),O=H>=2);let K=null,Z={},le=s.getParameter(s.SCISSOR_BOX),me=s.getParameter(s.VIEWPORT),he=new tt().fromArray(le),De=new tt().fromArray(me);function Ce(B,ie,pe,Me){let se=new Uint8Array(4),$=s.createTexture();s.bindTexture(B,$),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ee=0;Ee<pe;Ee++)B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?s.texImage3D(ie,0,s.RGBA,1,1,Me,0,s.RGBA,s.UNSIGNED_BYTE,se):s.texImage2D(ie+Ee,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,se);return $}let X={};X[s.TEXTURE_2D]=Ce(s.TEXTURE_2D,s.TEXTURE_2D,1),X[s.TEXTURE_CUBE_MAP]=Ce(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[s.TEXTURE_2D_ARRAY]=Ce(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),X[s.TEXTURE_3D]=Ce(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(s.DEPTH_TEST),a.setFunc(ys),Ne(!1),Se(hh),J(s.CULL_FACE),it(Bi);function J(B){h[B]!==!0&&(s.enable(B),h[B]=!0)}function be(B){h[B]!==!1&&(s.disable(B),h[B]=!1)}function Ie(B,ie){return u[B]!==ie?(s.bindFramebuffer(B,ie),u[B]=ie,B===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ie),B===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ie),!0):!1}function de(B,ie){let pe=d,Me=!1;if(B){pe=f.get(ie),pe===void 0&&(pe=[],f.set(ie,pe));let se=B.textures;if(pe.length!==se.length||pe[0]!==s.COLOR_ATTACHMENT0){for(let $=0,Ee=se.length;$<Ee;$++)pe[$]=s.COLOR_ATTACHMENT0+$;pe.length=se.length,Me=!0}}else pe[0]!==s.BACK&&(pe[0]=s.BACK,Me=!0);Me&&s.drawBuffers(pe)}function ze(B){return b!==B?(s.useProgram(B),b=B,!0):!1}let st={[$i]:s.FUNC_ADD,[If]:s.FUNC_SUBTRACT,[Pf]:s.FUNC_REVERSE_SUBTRACT};st[Lf]=s.MIN,st[Df]=s.MAX;let F={[Uf]:s.ZERO,[Ff]:s.ONE,[Nf]:s.SRC_COLOR,[Fo]:s.SRC_ALPHA,[Vf]:s.SRC_ALPHA_SATURATE,[zf]:s.DST_COLOR,[Bf]:s.DST_ALPHA,[Of]:s.ONE_MINUS_SRC_COLOR,[No]:s.ONE_MINUS_SRC_ALPHA,[Hf]:s.ONE_MINUS_DST_COLOR,[kf]:s.ONE_MINUS_DST_ALPHA,[Gf]:s.CONSTANT_COLOR,[Wf]:s.ONE_MINUS_CONSTANT_COLOR,[Xf]:s.CONSTANT_ALPHA,[qf]:s.ONE_MINUS_CONSTANT_ALPHA};function it(B,ie,pe,Me,se,$,Ee,We,mt,rt){if(B===Bi){_===!0&&(be(s.BLEND),_=!1);return}if(_===!1&&(J(s.BLEND),_=!0),B!==Cf){if(B!==g||rt!==w){if((p!==$i||x!==$i)&&(s.blendEquation(s.FUNC_ADD),p=$i,x=$i),rt)switch(B){case vs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Sn:s.blendFunc(s.ONE,s.ONE);break;case fh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case dh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case vs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Sn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case fh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}m=null,v=null,M=null,S=null,T.set(0,0,0),A=0,g=B,w=rt}return}se=se||ie,$=$||pe,Ee=Ee||Me,(ie!==p||se!==x)&&(s.blendEquationSeparate(st[ie],st[se]),p=ie,x=se),(pe!==m||Me!==v||$!==M||Ee!==S)&&(s.blendFuncSeparate(F[pe],F[Me],F[$],F[Ee]),m=pe,v=Me,M=$,S=Ee),(We.equals(T)===!1||mt!==A)&&(s.blendColor(We.r,We.g,We.b,mt),T.copy(We),A=mt),g=B,w=!1}function Be(B,ie){B.side===lt?be(s.CULL_FACE):J(s.CULL_FACE);let pe=B.side===gn;ie&&(pe=!pe),Ne(pe),B.blending===vs&&B.transparent===!1?it(Bi):it(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let Me=B.stencilWrite;o.setTest(Me),Me&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),we(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?J(s.SAMPLE_ALPHA_TO_COVERAGE):be(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(B){y!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),y=B)}function Se(B){B!==Ef?(J(s.CULL_FACE),B!==R&&(B===hh?s.cullFace(s.BACK):B===Rf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):be(s.CULL_FACE),R=B}function ut(B){B!==I&&(O&&s.lineWidth(B),I=B)}function we(B,ie,pe){B?(J(s.POLYGON_OFFSET_FILL),(D!==ie||U!==pe)&&(s.polygonOffset(ie,pe),D=ie,U=pe)):be(s.POLYGON_OFFSET_FILL)}function qe(B){B?J(s.SCISSOR_TEST):be(s.SCISSOR_TEST)}function It(B){B===void 0&&(B=s.TEXTURE0+N-1),K!==B&&(s.activeTexture(B),K=B)}function pt(B,ie,pe){pe===void 0&&(K===null?pe=s.TEXTURE0+N-1:pe=K);let Me=Z[pe];Me===void 0&&(Me={type:void 0,texture:void 0},Z[pe]=Me),(Me.type!==B||Me.texture!==ie)&&(K!==pe&&(s.activeTexture(pe),K=pe),s.bindTexture(B,ie||X[B]),Me.type=B,Me.texture=ie)}function P(){let B=Z[K];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function E(){try{s.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function V(){try{s.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Y(){try{s.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function te(){try{s.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function k(){try{s.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ne(){try{s.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Q(){try{s.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function re(){try{s.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ge(){try{s.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ee(){try{s.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ue(B){he.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),he.copy(B))}function Pe(B){De.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),De.copy(B))}function Re(B,ie){let pe=c.get(ie);pe===void 0&&(pe=new WeakMap,c.set(ie,pe));let Me=pe.get(B);Me===void 0&&(Me=s.getUniformBlockIndex(ie,B.name),pe.set(B,Me))}function fe(B,ie){let Me=c.get(ie).get(B);l.get(ie)!==Me&&(s.uniformBlockBinding(ie,Me,B.__bindingPointIndex),l.set(ie,Me))}function xe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},K=null,Z={},u={},f=new WeakMap,d=[],b=null,_=!1,g=null,p=null,m=null,v=null,x=null,M=null,S=null,T=new ce(0,0,0),A=0,w=!1,y=null,R=null,I=null,D=null,U=null,he.set(0,0,s.canvas.width,s.canvas.height),De.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:J,disable:be,bindFramebuffer:Ie,drawBuffers:de,useProgram:ze,setBlending:it,setMaterial:Be,setFlipSided:Ne,setCullFace:Se,setLineWidth:ut,setPolygonOffset:we,setScissorTest:qe,activeTexture:It,bindTexture:pt,unbindTexture:P,compressedTexImage2D:E,compressedTexImage3D:V,texImage2D:ge,texImage3D:ee,updateUBOMapping:Re,uniformBlockBinding:fe,texStorage2D:Q,texStorage3D:re,texSubImage2D:Y,texSubImage3D:te,compressedTexSubImage2D:k,compressedTexSubImage3D:ne,scissor:ue,viewport:Pe,reset:xe}}function H1(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ae,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(P,E){return d?new OffscreenCanvas(P,E):mr("canvas")}function _(P,E,V){let Y=1,te=pt(P);if((te.width>V||te.height>V)&&(Y=V/Math.max(te.width,te.height)),Y<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let k=Math.floor(Y*te.width),ne=Math.floor(Y*te.height);u===void 0&&(u=b(k,ne));let Q=E?b(k,ne):u;return Q.width=k,Q.height=ne,Q.getContext("2d").drawImage(P,0,0,k,ne),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+k+"x"+ne+")."),Q}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){s.generateMipmap(P)}function m(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(P,E,V,Y,te=!1){if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let k=E;if(E===s.RED&&(V===s.FLOAT&&(k=s.R32F),V===s.HALF_FLOAT&&(k=s.R16F),V===s.UNSIGNED_BYTE&&(k=s.R8)),E===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(k=s.R8UI),V===s.UNSIGNED_SHORT&&(k=s.R16UI),V===s.UNSIGNED_INT&&(k=s.R32UI),V===s.BYTE&&(k=s.R8I),V===s.SHORT&&(k=s.R16I),V===s.INT&&(k=s.R32I)),E===s.RG&&(V===s.FLOAT&&(k=s.RG32F),V===s.HALF_FLOAT&&(k=s.RG16F),V===s.UNSIGNED_BYTE&&(k=s.RG8)),E===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(k=s.RG8UI),V===s.UNSIGNED_SHORT&&(k=s.RG16UI),V===s.UNSIGNED_INT&&(k=s.RG32UI),V===s.BYTE&&(k=s.RG8I),V===s.SHORT&&(k=s.RG16I),V===s.INT&&(k=s.RG32I)),E===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(k=s.RGB8UI),V===s.UNSIGNED_SHORT&&(k=s.RGB16UI),V===s.UNSIGNED_INT&&(k=s.RGB32UI),V===s.BYTE&&(k=s.RGB8I),V===s.SHORT&&(k=s.RGB16I),V===s.INT&&(k=s.RGB32I)),E===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(k=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(k=s.RGBA16UI),V===s.UNSIGNED_INT&&(k=s.RGBA32UI),V===s.BYTE&&(k=s.RGBA8I),V===s.SHORT&&(k=s.RGBA16I),V===s.INT&&(k=s.RGBA32I)),E===s.RGB&&(V===s.UNSIGNED_INT_5_9_9_9_REV&&(k=s.RGB9_E5),V===s.UNSIGNED_INT_10F_11F_11F_REV&&(k=s.R11F_G11F_B10F)),E===s.RGBA){let ne=te?pa:$e.getTransfer(Y);V===s.FLOAT&&(k=s.RGBA32F),V===s.HALF_FLOAT&&(k=s.RGBA16F),V===s.UNSIGNED_BYTE&&(k=ne===dt?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT_4_4_4_4&&(k=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(k=s.RGB5_A1)}return(k===s.R16F||k===s.R32F||k===s.RG16F||k===s.RG32F||k===s.RGBA16F||k===s.RGBA32F)&&e.get("EXT_color_buffer_float"),k}function x(P,E){let V;return P?E===null||E===as||E===Pr?V=s.DEPTH24_STENCIL8:E===Xn?V=s.DEPTH32F_STENCIL8:E===Cr&&(V=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===as||E===Pr?V=s.DEPTH_COMPONENT24:E===Xn?V=s.DEPTH_COMPONENT32F:E===Cr&&(V=s.DEPTH_COMPONENT16),V}function M(P,E){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==Xt&&P.minFilter!==Mt?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function S(P){let E=P.target;E.removeEventListener("dispose",S),A(E),E.isVideoTexture&&h.delete(E)}function T(P){let E=P.target;E.removeEventListener("dispose",T),y(E)}function A(P){let E=n.get(P);if(E.__webglInit===void 0)return;let V=P.source,Y=f.get(V);if(Y){let te=Y[E.__cacheKey];te.usedTimes--,te.usedTimes===0&&w(P),Object.keys(Y).length===0&&f.delete(V)}n.remove(P)}function w(P){let E=n.get(P);s.deleteTexture(E.__webglTexture);let V=P.source,Y=f.get(V);delete Y[E.__cacheKey],a.memory.textures--}function y(P){let E=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(E.__webglFramebuffer[Y]))for(let te=0;te<E.__webglFramebuffer[Y].length;te++)s.deleteFramebuffer(E.__webglFramebuffer[Y][te]);else s.deleteFramebuffer(E.__webglFramebuffer[Y]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[Y])}else{if(Array.isArray(E.__webglFramebuffer))for(let Y=0;Y<E.__webglFramebuffer.length;Y++)s.deleteFramebuffer(E.__webglFramebuffer[Y]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Y=0;Y<E.__webglColorRenderbuffer.length;Y++)E.__webglColorRenderbuffer[Y]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[Y]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let V=P.textures;for(let Y=0,te=V.length;Y<te;Y++){let k=n.get(V[Y]);k.__webglTexture&&(s.deleteTexture(k.__webglTexture),a.memory.textures--),n.remove(V[Y])}n.remove(P)}let R=0;function I(){R=0}function D(){let P=R;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),R+=1,P}function U(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function N(P,E){let V=n.get(P);if(P.isVideoTexture&&qe(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&V.__version!==P.version){let Y=P.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(V,P,E);return}}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+E)}function O(P,E){let V=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){X(V,P,E);return}t.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+E)}function H(P,E){let V=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){X(V,P,E);return}t.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+E)}function z(P,E){let V=n.get(P);if(P.version>0&&V.__version!==P.version){J(V,P,E);return}t.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+E)}let K={[xn]:s.REPEAT,[ci]:s.CLAMP_TO_EDGE,[dr]:s.MIRRORED_REPEAT},Z={[Xt]:s.NEAREST,[gc]:s.NEAREST_MIPMAP_NEAREST,[Os]:s.NEAREST_MIPMAP_LINEAR,[Mt]:s.LINEAR,[Rr]:s.LINEAR_MIPMAP_NEAREST,[Ot]:s.LINEAR_MIPMAP_LINEAR},le={[od]:s.NEVER,[dd]:s.ALWAYS,[cd]:s.LESS,[Sh]:s.LEQUAL,[ld]:s.EQUAL,[fd]:s.GEQUAL,[hd]:s.GREATER,[ud]:s.NOTEQUAL};function me(P,E){if(E.type===Xn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Mt||E.magFilter===Rr||E.magFilter===Os||E.magFilter===Ot||E.minFilter===Mt||E.minFilter===Rr||E.minFilter===Os||E.minFilter===Ot)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,K[E.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,K[E.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,K[E.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,Z[E.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,Z[E.minFilter]),E.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,le[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Xt||E.minFilter!==Os&&E.minFilter!==Ot||E.type===Xn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");s.texParameterf(P,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function he(P,E){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",S));let Y=E.source,te=f.get(Y);te===void 0&&(te={},f.set(Y,te));let k=U(E);if(k!==P.__cacheKey){te[k]===void 0&&(te[k]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,V=!0),te[k].usedTimes++;let ne=te[P.__cacheKey];ne!==void 0&&(te[P.__cacheKey].usedTimes--,ne.usedTimes===0&&w(E)),P.__cacheKey=k,P.__webglTexture=te[k].texture}return V}function De(P,E,V){return Math.floor(Math.floor(P/V)/E)}function Ce(P,E,V,Y){let k=P.updateRanges;if(k.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,V,Y,E.data);else{k.sort((ee,ue)=>ee.start-ue.start);let ne=0;for(let ee=1;ee<k.length;ee++){let ue=k[ne],Pe=k[ee],Re=ue.start+ue.count,fe=De(Pe.start,E.width,4),xe=De(ue.start,E.width,4);Pe.start<=Re+1&&fe===xe&&De(Pe.start+Pe.count-1,E.width,4)===fe?ue.count=Math.max(ue.count,Pe.start+Pe.count-ue.start):(++ne,k[ne]=Pe)}k.length=ne+1;let Q=s.getParameter(s.UNPACK_ROW_LENGTH),re=s.getParameter(s.UNPACK_SKIP_PIXELS),ge=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let ee=0,ue=k.length;ee<ue;ee++){let Pe=k[ee],Re=Math.floor(Pe.start/4),fe=Math.ceil(Pe.count/4),xe=Re%E.width,B=Math.floor(Re/E.width),ie=fe,pe=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,xe),s.pixelStorei(s.UNPACK_SKIP_ROWS,B),t.texSubImage2D(s.TEXTURE_2D,0,xe,B,ie,pe,V,Y,E.data)}P.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,Q),s.pixelStorei(s.UNPACK_SKIP_PIXELS,re),s.pixelStorei(s.UNPACK_SKIP_ROWS,ge)}}function X(P,E,V){let Y=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Y=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Y=s.TEXTURE_3D);let te=he(P,E),k=E.source;t.bindTexture(Y,P.__webglTexture,s.TEXTURE0+V);let ne=n.get(k);if(k.version!==ne.__version||te===!0){t.activeTexture(s.TEXTURE0+V);let Q=$e.getPrimaries($e.workingColorSpace),re=E.colorSpace===ri?null:$e.getPrimaries(E.colorSpace),ge=E.colorSpace===ri||Q===re?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let ee=_(E.image,!1,i.maxTextureSize);ee=It(E,ee);let ue=r.convert(E.format,E.colorSpace),Pe=r.convert(E.type),Re=v(E.internalFormat,ue,Pe,E.colorSpace,E.isVideoTexture);me(Y,E);let fe,xe=E.mipmaps,B=E.isVideoTexture!==!0,ie=ne.__version===void 0||te===!0,pe=k.dataReady,Me=M(E,ee);if(E.isDepthTexture)Re=x(E.format===Lr,E.type),ie&&(B?t.texStorage2D(s.TEXTURE_2D,1,Re,ee.width,ee.height):t.texImage2D(s.TEXTURE_2D,0,Re,ee.width,ee.height,0,ue,Pe,null));else if(E.isDataTexture)if(xe.length>0){B&&ie&&t.texStorage2D(s.TEXTURE_2D,Me,Re,xe[0].width,xe[0].height);for(let se=0,$=xe.length;se<$;se++)fe=xe[se],B?pe&&t.texSubImage2D(s.TEXTURE_2D,se,0,0,fe.width,fe.height,ue,Pe,fe.data):t.texImage2D(s.TEXTURE_2D,se,Re,fe.width,fe.height,0,ue,Pe,fe.data);E.generateMipmaps=!1}else B?(ie&&t.texStorage2D(s.TEXTURE_2D,Me,Re,ee.width,ee.height),pe&&Ce(E,ee,ue,Pe)):t.texImage2D(s.TEXTURE_2D,0,Re,ee.width,ee.height,0,ue,Pe,ee.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){B&&ie&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Me,Re,xe[0].width,xe[0].height,ee.depth);for(let se=0,$=xe.length;se<$;se++)if(fe=xe[se],E.format!==Pn)if(ue!==null)if(B){if(pe)if(E.layerUpdates.size>0){let Ee=Ph(fe.width,fe.height,E.format,E.type);for(let We of E.layerUpdates){let mt=fe.data.subarray(We*Ee/fe.data.BYTES_PER_ELEMENT,(We+1)*Ee/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,se,0,0,We,fe.width,fe.height,1,ue,mt)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,se,0,0,0,fe.width,fe.height,ee.depth,ue,fe.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,se,Re,fe.width,fe.height,ee.depth,0,fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?pe&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,se,0,0,0,fe.width,fe.height,ee.depth,ue,Pe,fe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,se,Re,fe.width,fe.height,ee.depth,0,ue,Pe,fe.data)}else{B&&ie&&t.texStorage2D(s.TEXTURE_2D,Me,Re,xe[0].width,xe[0].height);for(let se=0,$=xe.length;se<$;se++)fe=xe[se],E.format!==Pn?ue!==null?B?pe&&t.compressedTexSubImage2D(s.TEXTURE_2D,se,0,0,fe.width,fe.height,ue,fe.data):t.compressedTexImage2D(s.TEXTURE_2D,se,Re,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?pe&&t.texSubImage2D(s.TEXTURE_2D,se,0,0,fe.width,fe.height,ue,Pe,fe.data):t.texImage2D(s.TEXTURE_2D,se,Re,fe.width,fe.height,0,ue,Pe,fe.data)}else if(E.isDataArrayTexture)if(B){if(ie&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Me,Re,ee.width,ee.height,ee.depth),pe)if(E.layerUpdates.size>0){let se=Ph(ee.width,ee.height,E.format,E.type);for(let $ of E.layerUpdates){let Ee=ee.data.subarray($*se/ee.data.BYTES_PER_ELEMENT,($+1)*se/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,$,ee.width,ee.height,1,ue,Pe,Ee)}E.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ue,Pe,ee.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Re,ee.width,ee.height,ee.depth,0,ue,Pe,ee.data);else if(E.isData3DTexture)B?(ie&&t.texStorage3D(s.TEXTURE_3D,Me,Re,ee.width,ee.height,ee.depth),pe&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ue,Pe,ee.data)):t.texImage3D(s.TEXTURE_3D,0,Re,ee.width,ee.height,ee.depth,0,ue,Pe,ee.data);else if(E.isFramebufferTexture){if(ie)if(B)t.texStorage2D(s.TEXTURE_2D,Me,Re,ee.width,ee.height);else{let se=ee.width,$=ee.height;for(let Ee=0;Ee<Me;Ee++)t.texImage2D(s.TEXTURE_2D,Ee,Re,se,$,0,ue,Pe,null),se>>=1,$>>=1}}else if(xe.length>0){if(B&&ie){let se=pt(xe[0]);t.texStorage2D(s.TEXTURE_2D,Me,Re,se.width,se.height)}for(let se=0,$=xe.length;se<$;se++)fe=xe[se],B?pe&&t.texSubImage2D(s.TEXTURE_2D,se,0,0,ue,Pe,fe):t.texImage2D(s.TEXTURE_2D,se,Re,ue,Pe,fe);E.generateMipmaps=!1}else if(B){if(ie){let se=pt(ee);t.texStorage2D(s.TEXTURE_2D,Me,Re,se.width,se.height)}pe&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ue,Pe,ee)}else t.texImage2D(s.TEXTURE_2D,0,Re,ue,Pe,ee);g(E)&&p(Y),ne.__version=k.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function J(P,E,V){if(E.image.length!==6)return;let Y=he(P,E),te=E.source;t.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+V);let k=n.get(te);if(te.version!==k.__version||Y===!0){t.activeTexture(s.TEXTURE0+V);let ne=$e.getPrimaries($e.workingColorSpace),Q=E.colorSpace===ri?null:$e.getPrimaries(E.colorSpace),re=E.colorSpace===ri||ne===Q?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let ge=E.isCompressedTexture||E.image[0].isCompressedTexture,ee=E.image[0]&&E.image[0].isDataTexture,ue=[];for(let $=0;$<6;$++)!ge&&!ee?ue[$]=_(E.image[$],!0,i.maxCubemapSize):ue[$]=ee?E.image[$].image:E.image[$],ue[$]=It(E,ue[$]);let Pe=ue[0],Re=r.convert(E.format,E.colorSpace),fe=r.convert(E.type),xe=v(E.internalFormat,Re,fe,E.colorSpace),B=E.isVideoTexture!==!0,ie=k.__version===void 0||Y===!0,pe=te.dataReady,Me=M(E,Pe);me(s.TEXTURE_CUBE_MAP,E);let se;if(ge){B&&ie&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Me,xe,Pe.width,Pe.height);for(let $=0;$<6;$++){se=ue[$].mipmaps;for(let Ee=0;Ee<se.length;Ee++){let We=se[Ee];E.format!==Pn?Re!==null?B?pe&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ee,0,0,We.width,We.height,Re,We.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ee,xe,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?pe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ee,0,0,We.width,We.height,Re,fe,We.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ee,xe,We.width,We.height,0,Re,fe,We.data)}}}else{if(se=E.mipmaps,B&&ie){se.length>0&&Me++;let $=pt(ue[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Me,xe,$.width,$.height)}for(let $=0;$<6;$++)if(ee){B?pe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,ue[$].width,ue[$].height,Re,fe,ue[$].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,xe,ue[$].width,ue[$].height,0,Re,fe,ue[$].data);for(let Ee=0;Ee<se.length;Ee++){let mt=se[Ee].image[$].image;B?pe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ee+1,0,0,mt.width,mt.height,Re,fe,mt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ee+1,xe,mt.width,mt.height,0,Re,fe,mt.data)}}else{B?pe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Re,fe,ue[$]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,xe,Re,fe,ue[$]);for(let Ee=0;Ee<se.length;Ee++){let We=se[Ee];B?pe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ee+1,0,0,Re,fe,We.image[$]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ee+1,xe,Re,fe,We.image[$])}}}g(E)&&p(s.TEXTURE_CUBE_MAP),k.__version=te.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function be(P,E,V,Y,te,k){let ne=r.convert(V.format,V.colorSpace),Q=r.convert(V.type),re=v(V.internalFormat,ne,Q,V.colorSpace),ge=n.get(E),ee=n.get(V);if(ee.__renderTarget=E,!ge.__hasExternalTextures){let ue=Math.max(1,E.width>>k),Pe=Math.max(1,E.height>>k);te===s.TEXTURE_3D||te===s.TEXTURE_2D_ARRAY?t.texImage3D(te,k,re,ue,Pe,E.depth,0,ne,Q,null):t.texImage2D(te,k,re,ue,Pe,0,ne,Q,null)}t.bindFramebuffer(s.FRAMEBUFFER,P),we(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Y,te,ee.__webglTexture,0,ut(E)):(te===s.TEXTURE_2D||te>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Y,te,ee.__webglTexture,k),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ie(P,E,V){if(s.bindRenderbuffer(s.RENDERBUFFER,P),E.depthBuffer){let Y=E.depthTexture,te=Y&&Y.isDepthTexture?Y.type:null,k=x(E.stencilBuffer,te),ne=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=ut(E);we(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Q,k,E.width,E.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,Q,k,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,k,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ne,s.RENDERBUFFER,P)}else{let Y=E.textures;for(let te=0;te<Y.length;te++){let k=Y[te],ne=r.convert(k.format,k.colorSpace),Q=r.convert(k.type),re=v(k.internalFormat,ne,Q,k.colorSpace),ge=ut(E);V&&we(E)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ge,re,E.width,E.height):we(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ge,re,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,re,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function de(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(E.depthTexture);Y.__renderTarget=E,(!Y.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),N(E.depthTexture,0);let te=Y.__webglTexture,k=ut(E);if(E.depthTexture.format===pr)we(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,te,0,k):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,te,0);else if(E.depthTexture.format===Lr)we(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,te,0,k):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function ze(P){let E=n.get(P),V=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let Y=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Y){let te=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Y.removeEventListener("dispose",te)};Y.addEventListener("dispose",te),E.__depthDisposeCallback=te}E.__boundDepthTexture=Y}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let Y=P.texture.mipmaps;Y&&Y.length>0?de(E.__webglFramebuffer[0],P):de(E.__webglFramebuffer,P)}else if(V){E.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[Y]),E.__webglDepthbuffer[Y]===void 0)E.__webglDepthbuffer[Y]=s.createRenderbuffer(),Ie(E.__webglDepthbuffer[Y],P,!1);else{let te=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,k=E.__webglDepthbuffer[Y];s.bindRenderbuffer(s.RENDERBUFFER,k),s.framebufferRenderbuffer(s.FRAMEBUFFER,te,s.RENDERBUFFER,k)}}else{let Y=P.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),Ie(E.__webglDepthbuffer,P,!1);else{let te=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,k=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,k),s.framebufferRenderbuffer(s.FRAMEBUFFER,te,s.RENDERBUFFER,k)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function st(P,E,V){let Y=n.get(P);E!==void 0&&be(Y.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&ze(P)}function F(P){let E=P.texture,V=n.get(P),Y=n.get(E);P.addEventListener("dispose",T);let te=P.textures,k=P.isWebGLCubeRenderTarget===!0,ne=te.length>1;if(ne||(Y.__webglTexture===void 0&&(Y.__webglTexture=s.createTexture()),Y.__version=E.version,a.memory.textures++),k){V.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer[Q]=[];for(let re=0;re<E.mipmaps.length;re++)V.__webglFramebuffer[Q][re]=s.createFramebuffer()}else V.__webglFramebuffer[Q]=s.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer=[];for(let Q=0;Q<E.mipmaps.length;Q++)V.__webglFramebuffer[Q]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(ne)for(let Q=0,re=te.length;Q<re;Q++){let ge=n.get(te[Q]);ge.__webglTexture===void 0&&(ge.__webglTexture=s.createTexture(),a.memory.textures++)}if(P.samples>0&&we(P)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Q=0;Q<te.length;Q++){let re=te[Q];V.__webglColorRenderbuffer[Q]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[Q]);let ge=r.convert(re.format,re.colorSpace),ee=r.convert(re.type),ue=v(re.internalFormat,ge,ee,re.colorSpace,P.isXRRenderTarget===!0),Pe=ut(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,Pe,ue,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Q,s.RENDERBUFFER,V.__webglColorRenderbuffer[Q])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),Ie(V.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(k){t.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture),me(s.TEXTURE_CUBE_MAP,E);for(let Q=0;Q<6;Q++)if(E.mipmaps&&E.mipmaps.length>0)for(let re=0;re<E.mipmaps.length;re++)be(V.__webglFramebuffer[Q][re],P,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,re);else be(V.__webglFramebuffer[Q],P,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);g(E)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ne){for(let Q=0,re=te.length;Q<re;Q++){let ge=te[Q],ee=n.get(ge),ue=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ue=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ue,ee.__webglTexture),me(ue,ge),be(V.__webglFramebuffer,P,ge,s.COLOR_ATTACHMENT0+Q,ue,0),g(ge)&&p(ue)}t.unbindTexture()}else{let Q=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Q=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Q,Y.__webglTexture),me(Q,E),E.mipmaps&&E.mipmaps.length>0)for(let re=0;re<E.mipmaps.length;re++)be(V.__webglFramebuffer[re],P,E,s.COLOR_ATTACHMENT0,Q,re);else be(V.__webglFramebuffer,P,E,s.COLOR_ATTACHMENT0,Q,0);g(E)&&p(Q),t.unbindTexture()}P.depthBuffer&&ze(P)}function it(P){let E=P.textures;for(let V=0,Y=E.length;V<Y;V++){let te=E[V];if(g(te)){let k=m(P),ne=n.get(te).__webglTexture;t.bindTexture(k,ne),p(k),t.unbindTexture()}}}let Be=[],Ne=[];function Se(P){if(P.samples>0){if(we(P)===!1){let E=P.textures,V=P.width,Y=P.height,te=s.COLOR_BUFFER_BIT,k=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ne=n.get(P),Q=E.length>1;if(Q)for(let ge=0;ge<E.length;ge++)t.bindFramebuffer(s.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ne.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ne.__webglMultisampledFramebuffer);let re=P.texture.mipmaps;re&&re.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ne.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ne.__webglFramebuffer);for(let ge=0;ge<E.length;ge++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(te|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(te|=s.STENCIL_BUFFER_BIT)),Q){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ne.__webglColorRenderbuffer[ge]);let ee=n.get(E[ge]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ee,0)}s.blitFramebuffer(0,0,V,Y,0,0,V,Y,te,s.NEAREST),l===!0&&(Be.length=0,Ne.length=0,Be.push(s.COLOR_ATTACHMENT0+ge),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Be.push(k),Ne.push(k),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Ne)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Be))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Q)for(let ge=0;ge<E.length;ge++){t.bindFramebuffer(s.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.RENDERBUFFER,ne.__webglColorRenderbuffer[ge]);let ee=n.get(E[ge]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ne.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.TEXTURE_2D,ee,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ne.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let E=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function ut(P){return Math.min(i.maxSamples,P.samples)}function we(P){let E=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function qe(P){let E=a.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function It(P,E){let V=P.colorSpace,Y=P.format,te=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==Ht&&V!==ri&&($e.getTransfer(V)===dt?(Y!==Pn||te!==si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),E}function pt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=I,this.setTexture2D=N,this.setTexture2DArray=O,this.setTexture3D=H,this.setTextureCube=z,this.rebindTextures=st,this.setupRenderTarget=F,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=be,this.useMultisampledRTT=we}function V1(s,e){function t(n,i=ri){let r,a=$e.getTransfer(i);if(n===si)return s.UNSIGNED_BYTE;if(n===xc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===_c)return s.UNSIGNED_SHORT_5_5_5_1;if(n===bh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===xh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===mh)return s.BYTE;if(n===gh)return s.SHORT;if(n===Cr)return s.UNSIGNED_SHORT;if(n===bc)return s.INT;if(n===as)return s.UNSIGNED_INT;if(n===Xn)return s.FLOAT;if(n===Ir)return s.HALF_FLOAT;if(n===_h)return s.ALPHA;if(n===vh)return s.RGB;if(n===Pn)return s.RGBA;if(n===pr)return s.DEPTH_COMPONENT;if(n===Lr)return s.DEPTH_STENCIL;if(n===Dr)return s.RED;if(n===vc)return s.RED_INTEGER;if(n===yh)return s.RG;if(n===yc)return s.RG_INTEGER;if(n===Mc)return s.RGBA_INTEGER;if(n===Ha||n===Va||n===Ga||n===Wa)if(a===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ha)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ha)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Va)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Sc||n===wc||n===Tc||n===Ac)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Sc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Tc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ac)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ec||n===Rc||n===Cc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ec||n===Rc)return a===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Cc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ic||n===Pc||n===Lc||n===Dc||n===Uc||n===Fc||n===Nc||n===Oc||n===Bc||n===kc||n===zc||n===Hc||n===Vc||n===Gc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ic)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Lc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Dc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Uc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Nc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Oc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===kc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Hc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wc||n===Xc||n===qc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Wc)return a===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jc||n===Yc||n===Kc||n===Jc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===jc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Kc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Jc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Pr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var G1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,W1=`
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

}`,Wh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Aa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ot({vertexShader:G1,fragmentShader:W1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new et(new St(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xh=class extends Ci{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,b=null,_=typeof XRWebGLBinding<"u",g=new Wh,p={},m=t.getContextAttributes(),v=null,x=null,M=[],S=[],T=new ae,A=null,w=new Lt;w.viewport=new tt;let y=new Lt;y.viewport=new tt;let R=[w,y],I=new rc,D=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let J=M[X];return J===void 0&&(J=new yr,M[X]=J),J.getTargetRaySpace()},this.getControllerGrip=function(X){let J=M[X];return J===void 0&&(J=new yr,M[X]=J),J.getGripSpace()},this.getHand=function(X){let J=M[X];return J===void 0&&(J=new yr,M[X]=J),J.getHandSpace()};function N(X){let J=S.indexOf(X.inputSource);if(J===-1)return;let be=M[J];be!==void 0&&(be.update(X.inputSource,X.frame,c||a),be.dispatchEvent({type:X.type,data:X.inputSource}))}function O(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",H);for(let X=0;X<M.length;X++){let J=S[X];J!==null&&(S[X]=null,M[X].disconnect(J))}D=null,U=null,g.reset();for(let X in p)delete p[X];e.setRenderTarget(v),d=null,f=null,u=null,i=null,x=null,Ce.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return b},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(v=e.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",O),i.addEventListener("inputsourceschange",H),m.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(T),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Ie=null,de=null;m.depth&&(de=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=m.stencil?Lr:pr,Ie=m.stencil?Pr:as);let ze={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(ze),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new Qt(f.textureWidth,f.textureHeight,{format:Pn,type:si,depthTexture:new Ta(f.textureWidth,f.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let be={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,be),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Qt(d.framebufferWidth,d.framebufferHeight,{format:Pn,type:si,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Ce.setContext(i),Ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function H(X){for(let J=0;J<X.removed.length;J++){let be=X.removed[J],Ie=S.indexOf(be);Ie>=0&&(S[Ie]=null,M[Ie].disconnect(be))}for(let J=0;J<X.added.length;J++){let be=X.added[J],Ie=S.indexOf(be);if(Ie===-1){for(let ze=0;ze<M.length;ze++)if(ze>=S.length){S.push(be),Ie=ze;break}else if(S[ze]===null){S[ze]=be,Ie=ze;break}if(Ie===-1)break}let de=M[Ie];de&&de.connect(be)}}let z=new L,K=new L;function Z(X,J,be){z.setFromMatrixPosition(J.matrixWorld),K.setFromMatrixPosition(be.matrixWorld);let Ie=z.distanceTo(K),de=J.projectionMatrix.elements,ze=be.projectionMatrix.elements,st=de[14]/(de[10]-1),F=de[14]/(de[10]+1),it=(de[9]+1)/de[5],Be=(de[9]-1)/de[5],Ne=(de[8]-1)/de[0],Se=(ze[8]+1)/ze[0],ut=st*Ne,we=st*Se,qe=Ie/(-Ne+Se),It=qe*-Ne;if(J.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(It),X.translateZ(qe),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),de[10]===-1)X.projectionMatrix.copy(J.projectionMatrix),X.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let pt=st+qe,P=F+qe,E=ut-It,V=we+(Ie-It),Y=it*F/P*pt,te=Be*F/P*pt;X.projectionMatrix.makePerspective(E,V,Y,te,pt,P),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function le(X,J){J===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(J.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let J=X.near,be=X.far;g.texture!==null&&(g.depthNear>0&&(J=g.depthNear),g.depthFar>0&&(be=g.depthFar)),I.near=y.near=w.near=J,I.far=y.far=w.far=be,(D!==I.near||U!==I.far)&&(i.updateRenderState({depthNear:I.near,depthFar:I.far}),D=I.near,U=I.far),I.layers.mask=X.layers.mask|6,w.layers.mask=I.layers.mask&3,y.layers.mask=I.layers.mask&5;let Ie=X.parent,de=I.cameras;le(I,Ie);for(let ze=0;ze<de.length;ze++)le(de[ze],Ie);de.length===2?Z(I,w,y):I.projectionMatrix.copy(w.projectionMatrix),me(X,I,Ie)};function me(X,J,be){be===null?X.matrix.copy(J.matrixWorld):(X.matrix.copy(be.matrixWorld),X.matrix.invert(),X.matrix.multiply(J.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(J.projectionMatrix),X.projectionMatrixInverse.copy(J.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=ws*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(X){return p[X]};let he=null;function De(X,J){if(h=J.getViewerPose(c||a),b=J,h!==null){let be=h.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let Ie=!1;be.length!==I.cameras.length&&(I.cameras.length=0,Ie=!0);for(let F=0;F<be.length;F++){let it=be[F],Be=null;if(d!==null)Be=d.getViewport(it);else{let Se=u.getViewSubImage(f,it);Be=Se.viewport,F===0&&(e.setRenderTargetTextures(x,Se.colorTexture,Se.depthStencilTexture),e.setRenderTarget(x))}let Ne=R[F];Ne===void 0&&(Ne=new Lt,Ne.layers.enable(F),Ne.viewport=new tt,R[F]=Ne),Ne.matrix.fromArray(it.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(it.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(Be.x,Be.y,Be.width,Be.height),F===0&&(I.matrix.copy(Ne.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ie===!0&&I.cameras.push(Ne)}let de=i.enabledFeatures;if(de&&de.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let F=u.getDepthInformation(be[0]);F&&F.isValid&&F.texture&&g.init(F,i.renderState)}if(de&&de.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let F=0;F<be.length;F++){let it=be[F].camera;if(it){let Be=p[it];Be||(Be=new Aa,p[it]=Be);let Ne=u.getCameraImage(it);Be.sourceTexture=Ne}}}}for(let be=0;be<M.length;be++){let Ie=S[be],de=M[be];Ie!==null&&de!==void 0&&de.update(Ie,J,c||a)}he&&he(X,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),b=null}let Ce=new Wd;Ce.setAnimationLoop(De),this.setAnimationLoop=function(X){he=X},this.dispose=function(){}}},zs=new $t,X1=new Ge;function q1(s,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Eh(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,m,v,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,x)):p.isMeshMatcapMaterial?(r(g,p),b(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,m,v):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===gn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===gn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let m=e.get(p),v=m.envMap,x=m.envMapRotation;v&&(g.envMap.value=v,zs.copy(x),zs.x*=-1,zs.y*=-1,zs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(zs.y*=-1,zs.z*=-1),g.envMapRotation.value.setFromMatrix4(X1.makeRotationFromEuler(zs)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,m,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*m,g.scale.value=v*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,m){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===gn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=m.texture,g.transmissionSamplerSize.value.set(m.width,m.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function b(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let m=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(m.matrixWorld),g.nearDistance.value=m.shadow.camera.near,g.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function j1(s,e,t,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(m,v){let x=v.program;n.uniformBlockBinding(m,x)}function c(m,v){let x=i[m.id];x===void 0&&(b(m),x=h(m),i[m.id]=x,m.addEventListener("dispose",g));let M=v.program;n.updateUBOMapping(m,M);let S=e.render.frame;r[m.id]!==S&&(f(m),r[m.id]=S)}function h(m){let v=u();m.__bindingPointIndex=v;let x=s.createBuffer(),M=m.__size,S=m.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,M,S),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,x),x}function u(){for(let m=0;m<o;m++)if(a.indexOf(m)===-1)return a.push(m),m;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(m){let v=i[m.id],x=m.uniforms,M=m.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let S=0,T=x.length;S<T;S++){let A=Array.isArray(x[S])?x[S]:[x[S]];for(let w=0,y=A.length;w<y;w++){let R=A[w];if(d(R,S,w,M)===!0){let I=R.__offset,D=Array.isArray(R.value)?R.value:[R.value],U=0;for(let N=0;N<D.length;N++){let O=D[N],H=_(O);typeof O=="number"||typeof O=="boolean"?(R.__data[0]=O,s.bufferSubData(s.UNIFORM_BUFFER,I+U,R.__data)):O.isMatrix3?(R.__data[0]=O.elements[0],R.__data[1]=O.elements[1],R.__data[2]=O.elements[2],R.__data[3]=0,R.__data[4]=O.elements[3],R.__data[5]=O.elements[4],R.__data[6]=O.elements[5],R.__data[7]=0,R.__data[8]=O.elements[6],R.__data[9]=O.elements[7],R.__data[10]=O.elements[8],R.__data[11]=0):(O.toArray(R.__data,U),U+=H.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,I,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(m,v,x,M){let S=m.value,T=v+"_"+x;if(M[T]===void 0)return typeof S=="number"||typeof S=="boolean"?M[T]=S:M[T]=S.clone(),!0;{let A=M[T];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return M[T]=S,!0}else if(A.equals(S)===!1)return A.copy(S),!0}return!1}function b(m){let v=m.uniforms,x=0,M=16;for(let T=0,A=v.length;T<A;T++){let w=Array.isArray(v[T])?v[T]:[v[T]];for(let y=0,R=w.length;y<R;y++){let I=w[y],D=Array.isArray(I.value)?I.value:[I.value];for(let U=0,N=D.length;U<N;U++){let O=D[U],H=_(O),z=x%M,K=z%H.boundary,Z=z+K;x+=K,Z!==0&&M-Z<H.storage&&(x+=M-Z),I.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=x,x+=H.storage}}}let S=x%M;return S>0&&(x+=M-S),m.__size=x,m.__cache={},this}function _(m){let v={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(v.boundary=4,v.storage=4):m.isVector2?(v.boundary=8,v.storage=8):m.isVector3||m.isColor?(v.boundary=16,v.storage=12):m.isVector4?(v.boundary=16,v.storage=16):m.isMatrix3?(v.boundary=48,v.storage=48):m.isMatrix4?(v.boundary=64,v.storage=64):m.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",m),v}function g(m){let v=m.target;v.removeEventListener("dispose",g);let x=a.indexOf(v.__bindingPointIndex);a.splice(x,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function p(){for(let m in i)s.deleteBuffer(i[m]);a=[],i={},r={}}return{bind:l,update:c,dispose:p}}var nl=class{constructor(e={}){let{canvas:t=pd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let b=new Uint32Array(4),_=new Int32Array(4),g=null,p=null,m=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,M=!1;this._outputColorSpace=Ut;let S=0,T=0,A=null,w=-1,y=null,R=new tt,I=new tt,D=null,U=new ce(0),N=0,O=t.width,H=t.height,z=1,K=null,Z=null,le=new tt(0,0,O,H),me=new tt(0,0,O,H),he=!1,De=new Sr,Ce=!1,X=!1,J=new Ge,be=new L,Ie=new tt,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ze=!1;function st(){return A===null?z:1}let F=n;function it(C,G){return t.getContext(C,G)}try{let C={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",se,!1),F===null){let G="webgl2";if(F=it(G,C),F===null)throw it(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Be,Ne,Se,ut,we,qe,It,pt,P,E,V,Y,te,k,ne,Q,re,ge,ee,ue,Pe,Re,fe,xe;function B(){Be=new ux(F),Be.init(),Re=new V1(F,Be),Ne=new sx(F,Be,e,Re),Se=new z1(F,Be),Ne.reversedDepthBuffer&&f&&Se.buffers.depth.setReversed(!0),ut=new px(F),we=new E1,qe=new H1(F,Be,Se,we,Ne,Re,ut),It=new ax(x),pt=new hx(x),P=new v0(F),fe=new nx(F,P),E=new fx(F,P,ut,fe),V=new gx(F,E,P,ut),ee=new mx(F,Ne,qe),Q=new rx(we),Y=new A1(x,It,pt,Be,Ne,fe,Q),te=new q1(x,we),k=new C1,ne=new F1(Be),ge=new tx(x,It,pt,Se,V,d,l),re=new B1(x,V,Ne),xe=new j1(F,ut,Ne,Se),ue=new ix(F,Be,ut),Pe=new dx(F,Be,ut),ut.programs=Y.programs,x.capabilities=Ne,x.extensions=Be,x.properties=we,x.renderLists=k,x.shadowMap=re,x.state=Se,x.info=ut}B();let ie=new Xh(x,F);this.xr=ie,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let C=Be.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Be.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(C){C!==void 0&&(z=C,this.setSize(O,H,!1))},this.getSize=function(C){return C.set(O,H)},this.setSize=function(C,G,q=!0){if(ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=C,H=G,t.width=Math.floor(C*z),t.height=Math.floor(G*z),q===!0&&(t.style.width=C+"px",t.style.height=G+"px"),this.setViewport(0,0,C,G)},this.getDrawingBufferSize=function(C){return C.set(O*z,H*z).floor()},this.setDrawingBufferSize=function(C,G,q){O=C,H=G,z=q,t.width=Math.floor(C*q),t.height=Math.floor(G*q),this.setViewport(0,0,C,G)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(le)},this.setViewport=function(C,G,q,j){C.isVector4?le.set(C.x,C.y,C.z,C.w):le.set(C,G,q,j),Se.viewport(R.copy(le).multiplyScalar(z).round())},this.getScissor=function(C){return C.copy(me)},this.setScissor=function(C,G,q,j){C.isVector4?me.set(C.x,C.y,C.z,C.w):me.set(C,G,q,j),Se.scissor(I.copy(me).multiplyScalar(z).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(C){Se.setScissorTest(he=C)},this.setOpaqueSort=function(C){K=C},this.setTransparentSort=function(C){Z=C},this.getClearColor=function(C){return C.copy(ge.getClearColor())},this.setClearColor=function(){ge.setClearColor(...arguments)},this.getClearAlpha=function(){return ge.getClearAlpha()},this.setClearAlpha=function(){ge.setClearAlpha(...arguments)},this.clear=function(C=!0,G=!0,q=!0){let j=0;if(C){let W=!1;if(A!==null){let oe=A.texture.format;W=oe===Mc||oe===yc||oe===vc}if(W){let oe=A.texture.type,ve=oe===si||oe===as||oe===Cr||oe===Pr||oe===xc||oe===_c,Le=ge.getClearColor(),Te=ge.getClearAlpha(),ke=Le.r,Ve=Le.g,Fe=Le.b;ve?(b[0]=ke,b[1]=Ve,b[2]=Fe,b[3]=Te,F.clearBufferuiv(F.COLOR,0,b)):(_[0]=ke,_[1]=Ve,_[2]=Fe,_[3]=Te,F.clearBufferiv(F.COLOR,0,_))}else j|=F.COLOR_BUFFER_BIT}G&&(j|=F.DEPTH_BUFFER_BIT),q&&(j|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",se,!1),ge.dispose(),k.dispose(),ne.dispose(),we.dispose(),It.dispose(),pt.dispose(),V.dispose(),fe.dispose(),xe.dispose(),Y.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",Tn),ie.removeEventListener("sessionend",Zr),On.stop()};function pe(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Me(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let C=ut.autoReset,G=re.enabled,q=re.autoUpdate,j=re.needsUpdate,W=re.type;B(),ut.autoReset=C,re.enabled=G,re.autoUpdate=q,re.needsUpdate=j,re.type=W}function se(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function $(C){let G=C.target;G.removeEventListener("dispose",$),Ee(G)}function Ee(C){We(C),we.remove(C)}function We(C){let G=we.get(C).programs;G!==void 0&&(G.forEach(function(q){Y.releaseProgram(q)}),C.isShaderMaterial&&Y.releaseShaderCache(C))}this.renderBufferDirect=function(C,G,q,j,W,oe){G===null&&(G=de);let ve=W.isMesh&&W.matrixWorld.determinant()<0,Le=sm(C,G,q,j,W);Se.setMaterial(j,ve);let Te=q.index,ke=1;if(j.wireframe===!0){if(Te=E.getWireframeAttribute(q),Te===void 0)return;ke=2}let Ve=q.drawRange,Fe=q.attributes.position,Qe=Ve.start*ke,gt=(Ve.start+Ve.count)*ke;oe!==null&&(Qe=Math.max(Qe,oe.start*ke),gt=Math.min(gt,(oe.start+oe.count)*ke)),Te!==null?(Qe=Math.max(Qe,0),gt=Math.min(gt,Te.count)):Fe!=null&&(Qe=Math.max(Qe,0),gt=Math.min(gt,Fe.count));let Pt=gt-Qe;if(Pt<0||Pt===1/0)return;fe.setup(W,j,Le,q,Te);let vt,bt=ue;if(Te!==null&&(vt=P.get(Te),bt=Pe,bt.setIndex(vt)),W.isMesh)j.wireframe===!0?(Se.setLineWidth(j.wireframeLinewidth*st()),bt.setMode(F.LINES)):bt.setMode(F.TRIANGLES);else if(W.isLine){let Oe=j.linewidth;Oe===void 0&&(Oe=1),Se.setLineWidth(Oe*st()),W.isLineSegments?bt.setMode(F.LINES):W.isLineLoop?bt.setMode(F.LINE_LOOP):bt.setMode(F.LINE_STRIP)}else W.isPoints?bt.setMode(F.POINTS):W.isSprite&&bt.setMode(F.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)gr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),bt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(Be.get("WEBGL_multi_draw"))bt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Oe=W._multiDrawStarts,Tt=W._multiDrawCounts,at=W._multiDrawCount,An=Te?P.get(Te).bytesPerElement:1,js=we.get(j).currentProgram.getUniforms();for(let En=0;En<at;En++)js.setValue(F,"_gl_DrawID",En),bt.render(Oe[En]/An,Tt[En])}else if(W.isInstancedMesh)bt.renderInstances(Qe,Pt,W.count);else if(q.isInstancedBufferGeometry){let Oe=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Tt=Math.min(q.instanceCount,Oe);bt.renderInstances(Qe,Pt,Tt)}else bt.render(Qe,Pt)};function mt(C,G,q){C.transparent===!0&&C.side===lt&&C.forceSinglePass===!1?(C.side=gn,C.needsUpdate=!0,ds(C,G,q),C.side=ni,C.needsUpdate=!0,ds(C,G,q),C.side=lt):ds(C,G,q)}this.compile=function(C,G,q=null){q===null&&(q=C),p=ne.get(q),p.init(G),v.push(p),q.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),C!==q&&C.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights();let j=new Set;return C.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let oe=W.material;if(oe)if(Array.isArray(oe))for(let ve=0;ve<oe.length;ve++){let Le=oe[ve];mt(Le,q,W),j.add(Le)}else mt(oe,q,W),j.add(oe)}),p=v.pop(),j},this.compileAsync=function(C,G,q=null){let j=this.compile(C,G,q);return new Promise(W=>{function oe(){if(j.forEach(function(ve){we.get(ve).currentProgram.isReady()&&j.delete(ve)}),j.size===0){W(C);return}setTimeout(oe,10)}Be.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let rt=null;function Nn(C){rt&&rt(C)}function Tn(){On.stop()}function Zr(){On.start()}let On=new Wd;On.setAnimationLoop(Nn),typeof self<"u"&&On.setContext(self),this.setAnimationLoop=function(C){rt=C,ie.setAnimationLoop(C),C===null?On.stop():On.start()},ie.addEventListener("sessionstart",Tn),ie.addEventListener("sessionend",Zr),this.render=function(C,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(G),G=ie.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,G,A),p=ne.get(C,v.length),p.init(G),v.push(p),J.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),De.setFromProjectionMatrix(J,ei,G.reversedDepth),X=this.localClippingEnabled,Ce=Q.init(this.clippingPlanes,X),g=k.get(C,m.length),g.init(),m.push(g),ie.enabled===!0&&ie.isPresenting===!0){let oe=x.xr.getDepthSensingMesh();oe!==null&&Gt(oe,G,-1/0,x.sortObjects)}Gt(C,G,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(K,Z),ze=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,ze&&ge.addToRenderList(g,C),this.info.render.frame++,Ce===!0&&Q.beginShadows();let q=p.state.shadowsArray;re.render(q,C,G),Ce===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=g.opaque,W=g.transmissive;if(p.setupLights(),G.isArrayCamera){let oe=G.cameras;if(W.length>0)for(let ve=0,Le=oe.length;ve<Le;ve++){let Te=oe[ve];kn(j,W,C,Te)}ze&&ge.render(C);for(let ve=0,Le=oe.length;ve<Le;ve++){let Te=oe[ve];Bn(g,C,Te,Te.viewport)}}else W.length>0&&kn(j,W,C,G),ze&&ge.render(C),Bn(g,C,G);A!==null&&T===0&&(qe.updateMultisampleRenderTarget(A),qe.updateRenderTargetMipmap(A)),C.isScene===!0&&C.onAfterRender(x,C,G),fe.resetDefaultState(),w=-1,y=null,v.pop(),v.length>0?(p=v[v.length-1],Ce===!0&&Q.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,m.pop(),m.length>0?g=m[m.length-1]:g=null};function Gt(C,G,q,j){if(C.visible===!1)return;if(C.layers.test(G.layers)){if(C.isGroup)q=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(G);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||De.intersectsSprite(C)){j&&Ie.setFromMatrixPosition(C.matrixWorld).applyMatrix4(J);let ve=V.update(C),Le=C.material;Le.visible&&g.push(C,ve,Le,q,Ie.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||De.intersectsObject(C))){let ve=V.update(C),Le=C.material;if(j&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ie.copy(C.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Ie.copy(ve.boundingSphere.center)),Ie.applyMatrix4(C.matrixWorld).applyMatrix4(J)),Array.isArray(Le)){let Te=ve.groups;for(let ke=0,Ve=Te.length;ke<Ve;ke++){let Fe=Te[ke],Qe=Le[Fe.materialIndex];Qe&&Qe.visible&&g.push(C,ve,Qe,q,Ie.z,Fe)}}else Le.visible&&g.push(C,ve,Le,q,Ie.z,null)}}let oe=C.children;for(let ve=0,Le=oe.length;ve<Le;ve++)Gt(oe[ve],G,q,j)}function Bn(C,G,q,j){let W=C.opaque,oe=C.transmissive,ve=C.transparent;p.setupLightsView(q),Ce===!0&&Q.setGlobalState(x.clippingPlanes,q),j&&Se.viewport(R.copy(j)),W.length>0&&qi(W,G,q),oe.length>0&&qi(oe,G,q),ve.length>0&&qi(ve,G,q),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function kn(C,G,q,j){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new Qt(1,1,{generateMipmaps:!0,type:Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float")?Ir:si,minFilter:Ot,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$e.workingColorSpace}));let oe=p.state.transmissionRenderTarget[j.id],ve=j.viewport||R;oe.setSize(ve.z*x.transmissionResolutionScale,ve.w*x.transmissionResolutionScale);let Le=x.getRenderTarget(),Te=x.getActiveCubeFace(),ke=x.getActiveMipmapLevel();x.setRenderTarget(oe),x.getClearColor(U),N=x.getClearAlpha(),N<1&&x.setClearColor(16777215,.5),x.clear(),ze&&ge.render(q);let Ve=x.toneMapping;x.toneMapping=ki;let Fe=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),Ce===!0&&Q.setGlobalState(x.clippingPlanes,j),qi(C,q,j),qe.updateMultisampleRenderTarget(oe),qe.updateRenderTargetMipmap(oe),Be.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let gt=0,Pt=G.length;gt<Pt;gt++){let vt=G[gt],bt=vt.object,Oe=vt.geometry,Tt=vt.material,at=vt.group;if(Tt.side===lt&&bt.layers.test(j.layers)){let An=Tt.side;Tt.side=gn,Tt.needsUpdate=!0,ai(bt,q,j,Oe,Tt,at),Tt.side=An,Tt.needsUpdate=!0,Qe=!0}}Qe===!0&&(qe.updateMultisampleRenderTarget(oe),qe.updateRenderTargetMipmap(oe))}x.setRenderTarget(Le,Te,ke),x.setClearColor(U,N),Fe!==void 0&&(j.viewport=Fe),x.toneMapping=Ve}function qi(C,G,q){let j=G.isScene===!0?G.overrideMaterial:null;for(let W=0,oe=C.length;W<oe;W++){let ve=C[W],Le=ve.object,Te=ve.geometry,ke=ve.group,Ve=ve.material;Ve.allowOverride===!0&&j!==null&&(Ve=j),Le.layers.test(q.layers)&&ai(Le,G,q,Te,Ve,ke)}}function ai(C,G,q,j,W,oe){C.onBeforeRender(x,G,q,j,W,oe),C.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),W.onBeforeRender(x,G,q,j,C,oe),W.transparent===!0&&W.side===lt&&W.forceSinglePass===!1?(W.side=gn,W.needsUpdate=!0,x.renderBufferDirect(q,G,j,W,C,oe),W.side=ni,W.needsUpdate=!0,x.renderBufferDirect(q,G,j,W,C,oe),W.side=lt):x.renderBufferDirect(q,G,j,W,C,oe),C.onAfterRender(x,G,q,j,W,oe)}function ds(C,G,q){G.isScene!==!0&&(G=de);let j=we.get(C),W=p.state.lights,oe=p.state.shadowsArray,ve=W.state.version,Le=Y.getParameters(C,W.state,oe,G,q),Te=Y.getProgramCacheKey(Le),ke=j.programs;j.environment=C.isMeshStandardMaterial?G.environment:null,j.fog=G.fog,j.envMap=(C.isMeshStandardMaterial?pt:It).get(C.envMap||j.environment),j.envMapRotation=j.environment!==null&&C.envMap===null?G.environmentRotation:C.envMapRotation,ke===void 0&&(C.addEventListener("dispose",$),ke=new Map,j.programs=ke);let Ve=ke.get(Te);if(Ve!==void 0){if(j.currentProgram===Ve&&j.lightsStateVersion===ve)return Bu(C,Le),Ve}else Le.uniforms=Y.getUniforms(C),C.onBeforeCompile(Le,x),Ve=Y.acquireProgram(Le,Te),ke.set(Te,Ve),j.uniforms=Le.uniforms;let Fe=j.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Fe.clippingPlanes=Q.uniform),Bu(C,Le),j.needsLights=am(C),j.lightsStateVersion=ve,j.needsLights&&(Fe.ambientLightColor.value=W.state.ambient,Fe.lightProbe.value=W.state.probe,Fe.directionalLights.value=W.state.directional,Fe.directionalLightShadows.value=W.state.directionalShadow,Fe.spotLights.value=W.state.spot,Fe.spotLightShadows.value=W.state.spotShadow,Fe.rectAreaLights.value=W.state.rectArea,Fe.ltc_1.value=W.state.rectAreaLTC1,Fe.ltc_2.value=W.state.rectAreaLTC2,Fe.pointLights.value=W.state.point,Fe.pointLightShadows.value=W.state.pointShadow,Fe.hemisphereLights.value=W.state.hemi,Fe.directionalShadowMap.value=W.state.directionalShadowMap,Fe.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Fe.spotShadowMap.value=W.state.spotShadowMap,Fe.spotLightMatrix.value=W.state.spotLightMatrix,Fe.spotLightMap.value=W.state.spotLightMap,Fe.pointShadowMap.value=W.state.pointShadowMap,Fe.pointShadowMatrix.value=W.state.pointShadowMatrix),j.currentProgram=Ve,j.uniformsList=null,Ve}function Ou(C){if(C.uniformsList===null){let G=C.currentProgram.getUniforms();C.uniformsList=Or.seqWithValue(G.seq,C.uniforms)}return C.uniformsList}function Bu(C,G){let q=we.get(C);q.outputColorSpace=G.outputColorSpace,q.batching=G.batching,q.batchingColor=G.batchingColor,q.instancing=G.instancing,q.instancingColor=G.instancingColor,q.instancingMorph=G.instancingMorph,q.skinning=G.skinning,q.morphTargets=G.morphTargets,q.morphNormals=G.morphNormals,q.morphColors=G.morphColors,q.morphTargetsCount=G.morphTargetsCount,q.numClippingPlanes=G.numClippingPlanes,q.numIntersection=G.numClipIntersection,q.vertexAlphas=G.vertexAlphas,q.vertexTangents=G.vertexTangents,q.toneMapping=G.toneMapping}function sm(C,G,q,j,W){G.isScene!==!0&&(G=de),qe.resetTextureUnits();let oe=G.fog,ve=j.isMeshStandardMaterial?G.environment:null,Le=A===null?x.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ht,Te=(j.isMeshStandardMaterial?pt:It).get(j.envMap||ve),ke=j.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Ve=!!q.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Fe=!!q.morphAttributes.position,Qe=!!q.morphAttributes.normal,gt=!!q.morphAttributes.color,Pt=ki;j.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Pt=x.toneMapping);let vt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,bt=vt!==void 0?vt.length:0,Oe=we.get(j),Tt=p.state.lights;if(Ce===!0&&(X===!0||C!==y)){let pn=C===y&&j.id===w;Q.setState(j,C,pn)}let at=!1;j.version===Oe.__version?(Oe.needsLights&&Oe.lightsStateVersion!==Tt.state.version||Oe.outputColorSpace!==Le||W.isBatchedMesh&&Oe.batching===!1||!W.isBatchedMesh&&Oe.batching===!0||W.isBatchedMesh&&Oe.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Oe.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Oe.instancing===!1||!W.isInstancedMesh&&Oe.instancing===!0||W.isSkinnedMesh&&Oe.skinning===!1||!W.isSkinnedMesh&&Oe.skinning===!0||W.isInstancedMesh&&Oe.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Oe.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Oe.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Oe.instancingMorph===!1&&W.morphTexture!==null||Oe.envMap!==Te||j.fog===!0&&Oe.fog!==oe||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==Q.numPlanes||Oe.numIntersection!==Q.numIntersection)||Oe.vertexAlphas!==ke||Oe.vertexTangents!==Ve||Oe.morphTargets!==Fe||Oe.morphNormals!==Qe||Oe.morphColors!==gt||Oe.toneMapping!==Pt||Oe.morphTargetsCount!==bt)&&(at=!0):(at=!0,Oe.__version=j.version);let An=Oe.currentProgram;at===!0&&(An=ds(j,G,W));let js=!1,En=!1,Qr=!1,At=An.getUniforms(),zn=Oe.uniforms;if(Se.useProgram(An.program)&&(js=!0,En=!0,Qr=!0),j.id!==w&&(w=j.id,En=!0),js||y!==C){Se.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),At.setValue(F,"projectionMatrix",C.projectionMatrix),At.setValue(F,"viewMatrix",C.matrixWorldInverse);let bn=At.map.cameraPosition;bn!==void 0&&bn.setValue(F,be.setFromMatrixPosition(C.matrixWorld)),Ne.logarithmicDepthBuffer&&At.setValue(F,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&At.setValue(F,"isOrthographic",C.isOrthographicCamera===!0),y!==C&&(y=C,En=!0,Qr=!0)}if(W.isSkinnedMesh){At.setOptional(F,W,"bindMatrix"),At.setOptional(F,W,"bindMatrixInverse");let pn=W.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),At.setValue(F,"boneTexture",pn.boneTexture,qe))}W.isBatchedMesh&&(At.setOptional(F,W,"batchingTexture"),At.setValue(F,"batchingTexture",W._matricesTexture,qe),At.setOptional(F,W,"batchingIdTexture"),At.setValue(F,"batchingIdTexture",W._indirectTexture,qe),At.setOptional(F,W,"batchingColorTexture"),W._colorsTexture!==null&&At.setValue(F,"batchingColorTexture",W._colorsTexture,qe));let Hn=q.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&ee.update(W,q,An),(En||Oe.receiveShadow!==W.receiveShadow)&&(Oe.receiveShadow=W.receiveShadow,At.setValue(F,"receiveShadow",W.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(zn.envMap.value=Te,zn.flipEnvMap.value=Te.isCubeTexture&&Te.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&G.environment!==null&&(zn.envMapIntensity.value=G.environmentIntensity),En&&(At.setValue(F,"toneMappingExposure",x.toneMappingExposure),Oe.needsLights&&rm(zn,Qr),oe&&j.fog===!0&&te.refreshFogUniforms(zn,oe),te.refreshMaterialUniforms(zn,j,z,H,p.state.transmissionRenderTarget[C.id]),Or.upload(F,Ou(Oe),zn,qe)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Or.upload(F,Ou(Oe),zn,qe),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&At.setValue(F,"center",W.center),At.setValue(F,"modelViewMatrix",W.modelViewMatrix),At.setValue(F,"normalMatrix",W.normalMatrix),At.setValue(F,"modelMatrix",W.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let pn=j.uniformsGroups;for(let bn=0,vl=pn.length;bn<vl;bn++){let ps=pn[bn];xe.update(ps,An),xe.bind(ps,An)}}return An}function rm(C,G){C.ambientLightColor.needsUpdate=G,C.lightProbe.needsUpdate=G,C.directionalLights.needsUpdate=G,C.directionalLightShadows.needsUpdate=G,C.pointLights.needsUpdate=G,C.pointLightShadows.needsUpdate=G,C.spotLights.needsUpdate=G,C.spotLightShadows.needsUpdate=G,C.rectAreaLights.needsUpdate=G,C.hemisphereLights.needsUpdate=G}function am(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(C,G,q){let j=we.get(C);j.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),we.get(C.texture).__webglTexture=G,we.get(C.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:q,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,G){let q=we.get(C);q.__webglFramebuffer=G,q.__useDefaultFramebuffer=G===void 0};let om=F.createFramebuffer();this.setRenderTarget=function(C,G=0,q=0){A=C,S=G,T=q;let j=!0,W=null,oe=!1,ve=!1;if(C){let Te=we.get(C);if(Te.__useDefaultFramebuffer!==void 0)Se.bindFramebuffer(F.FRAMEBUFFER,null),j=!1;else if(Te.__webglFramebuffer===void 0)qe.setupRenderTarget(C);else if(Te.__hasExternalTextures)qe.rebindTextures(C,we.get(C.texture).__webglTexture,we.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Fe=C.depthTexture;if(Te.__boundDepthTexture!==Fe){if(Fe!==null&&we.has(Fe)&&(C.width!==Fe.image.width||C.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(C)}}let ke=C.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(ve=!0);let Ve=we.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ve[G])?W=Ve[G][q]:W=Ve[G],oe=!0):C.samples>0&&qe.useMultisampledRTT(C)===!1?W=we.get(C).__webglMultisampledFramebuffer:Array.isArray(Ve)?W=Ve[q]:W=Ve,R.copy(C.viewport),I.copy(C.scissor),D=C.scissorTest}else R.copy(le).multiplyScalar(z).floor(),I.copy(me).multiplyScalar(z).floor(),D=he;if(q!==0&&(W=om),Se.bindFramebuffer(F.FRAMEBUFFER,W)&&j&&Se.drawBuffers(C,W),Se.viewport(R),Se.scissor(I),Se.setScissorTest(D),oe){let Te=we.get(C.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+G,Te.__webglTexture,q)}else if(ve){let Te=G;for(let ke=0;ke<C.textures.length;ke++){let Ve=we.get(C.textures[ke]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+ke,Ve.__webglTexture,q,Te)}}else if(C!==null&&q!==0){let Te=we.get(C.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Te.__webglTexture,q)}w=-1},this.readRenderTargetPixels=function(C,G,q,j,W,oe,ve,Le=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=we.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ve!==void 0&&(Te=Te[ve]),Te){Se.bindFramebuffer(F.FRAMEBUFFER,Te);try{let ke=C.textures[Le],Ve=ke.format,Fe=ke.type;if(!Ne.textureFormatReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ne.textureTypeReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=C.width-j&&q>=0&&q<=C.height-W&&(C.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Le),F.readPixels(G,q,j,W,Re.convert(Ve),Re.convert(Fe),oe))}finally{let ke=A!==null?we.get(A).__webglFramebuffer:null;Se.bindFramebuffer(F.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(C,G,q,j,W,oe,ve,Le=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=we.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ve!==void 0&&(Te=Te[ve]),Te)if(G>=0&&G<=C.width-j&&q>=0&&q<=C.height-W){Se.bindFramebuffer(F.FRAMEBUFFER,Te);let ke=C.textures[Le],Ve=ke.format,Fe=ke.type;if(!Ne.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ne.textureTypeReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qe=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Qe),F.bufferData(F.PIXEL_PACK_BUFFER,oe.byteLength,F.STREAM_READ),C.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Le),F.readPixels(G,q,j,W,Re.convert(Ve),Re.convert(Fe),0);let gt=A!==null?we.get(A).__webglFramebuffer:null;Se.bindFramebuffer(F.FRAMEBUFFER,gt);let Pt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await md(F,Pt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Qe),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,oe),F.deleteBuffer(Qe),F.deleteSync(Pt),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,G=null,q=0){let j=Math.pow(2,-q),W=Math.floor(C.image.width*j),oe=Math.floor(C.image.height*j),ve=G!==null?G.x:0,Le=G!==null?G.y:0;qe.setTexture2D(C,0),F.copyTexSubImage2D(F.TEXTURE_2D,q,0,0,ve,Le,W,oe),Se.unbindTexture()};let cm=F.createFramebuffer(),lm=F.createFramebuffer();this.copyTextureToTexture=function(C,G,q=null,j=null,W=0,oe=null){oe===null&&(W!==0?(gr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),oe=W,W=0):oe=0);let ve,Le,Te,ke,Ve,Fe,Qe,gt,Pt,vt=C.isCompressedTexture?C.mipmaps[oe]:C.image;if(q!==null)ve=q.max.x-q.min.x,Le=q.max.y-q.min.y,Te=q.isBox3?q.max.z-q.min.z:1,ke=q.min.x,Ve=q.min.y,Fe=q.isBox3?q.min.z:0;else{let Hn=Math.pow(2,-W);ve=Math.floor(vt.width*Hn),Le=Math.floor(vt.height*Hn),C.isDataArrayTexture?Te=vt.depth:C.isData3DTexture?Te=Math.floor(vt.depth*Hn):Te=1,ke=0,Ve=0,Fe=0}j!==null?(Qe=j.x,gt=j.y,Pt=j.z):(Qe=0,gt=0,Pt=0);let bt=Re.convert(G.format),Oe=Re.convert(G.type),Tt;G.isData3DTexture?(qe.setTexture3D(G,0),Tt=F.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(qe.setTexture2DArray(G,0),Tt=F.TEXTURE_2D_ARRAY):(qe.setTexture2D(G,0),Tt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,G.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,G.unpackAlignment);let at=F.getParameter(F.UNPACK_ROW_LENGTH),An=F.getParameter(F.UNPACK_IMAGE_HEIGHT),js=F.getParameter(F.UNPACK_SKIP_PIXELS),En=F.getParameter(F.UNPACK_SKIP_ROWS),Qr=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,vt.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,vt.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,ke),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ve),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Fe);let At=C.isDataArrayTexture||C.isData3DTexture,zn=G.isDataArrayTexture||G.isData3DTexture;if(C.isDepthTexture){let Hn=we.get(C),pn=we.get(G),bn=we.get(Hn.__renderTarget),vl=we.get(pn.__renderTarget);Se.bindFramebuffer(F.READ_FRAMEBUFFER,bn.__webglFramebuffer),Se.bindFramebuffer(F.DRAW_FRAMEBUFFER,vl.__webglFramebuffer);for(let ps=0;ps<Te;ps++)At&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,we.get(C).__webglTexture,W,Fe+ps),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,we.get(G).__webglTexture,oe,Pt+ps)),F.blitFramebuffer(ke,Ve,ve,Le,Qe,gt,ve,Le,F.DEPTH_BUFFER_BIT,F.NEAREST);Se.bindFramebuffer(F.READ_FRAMEBUFFER,null),Se.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(W!==0||C.isRenderTargetTexture||we.has(C)){let Hn=we.get(C),pn=we.get(G);Se.bindFramebuffer(F.READ_FRAMEBUFFER,cm),Se.bindFramebuffer(F.DRAW_FRAMEBUFFER,lm);for(let bn=0;bn<Te;bn++)At?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Hn.__webglTexture,W,Fe+bn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Hn.__webglTexture,W),zn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,pn.__webglTexture,oe,Pt+bn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,pn.__webglTexture,oe),W!==0?F.blitFramebuffer(ke,Ve,ve,Le,Qe,gt,ve,Le,F.COLOR_BUFFER_BIT,F.NEAREST):zn?F.copyTexSubImage3D(Tt,oe,Qe,gt,Pt+bn,ke,Ve,ve,Le):F.copyTexSubImage2D(Tt,oe,Qe,gt,ke,Ve,ve,Le);Se.bindFramebuffer(F.READ_FRAMEBUFFER,null),Se.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else zn?C.isDataTexture||C.isData3DTexture?F.texSubImage3D(Tt,oe,Qe,gt,Pt,ve,Le,Te,bt,Oe,vt.data):G.isCompressedArrayTexture?F.compressedTexSubImage3D(Tt,oe,Qe,gt,Pt,ve,Le,Te,bt,vt.data):F.texSubImage3D(Tt,oe,Qe,gt,Pt,ve,Le,Te,bt,Oe,vt):C.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,oe,Qe,gt,ve,Le,bt,Oe,vt.data):C.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,oe,Qe,gt,vt.width,vt.height,bt,vt.data):F.texSubImage2D(F.TEXTURE_2D,oe,Qe,gt,ve,Le,bt,Oe,vt);F.pixelStorei(F.UNPACK_ROW_LENGTH,at),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,An),F.pixelStorei(F.UNPACK_SKIP_PIXELS,js),F.pixelStorei(F.UNPACK_SKIP_ROWS,En),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Qr),oe===0&&G.generateMipmaps&&F.generateMipmap(Tt),Se.unbindTexture()},this.initRenderTarget=function(C){we.get(C).__webglFramebuffer===void 0&&qe.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?qe.setTextureCube(C,0):C.isData3DTexture?qe.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?qe.setTexture2DArray(C,0):qe.setTexture2D(C,0),Se.unbindTexture()},this.resetState=function(){S=0,T=0,A=null,Se.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(e),t.unpackColorSpace=$e._getUnpackColorSpace()}};function sl(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new Xe,c=0;for(let h=0;h<s.length;++h){let u=s[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,u=[];for(let f=0;f<s.length;++f){let d=s[f].index;for(let b=0;b<d.count;++b)u.push(d.getX(b)+h);h+=s[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Kd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let _=0;_<a[h].length;++_)d.push(a[h][_][f]);let b=Kd(d);if(!b)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(b)}}return l}function Kd(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new nt(a,t,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let b=0;b<t;b++){let _=h.getComponent(f,b);o.setComponent(f+u,b,_)}}else a.set(h.array,l);l+=h.count*t}return i!==void 0&&(o.gpuType=i),o}function jh(s,e){if(e===Mh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Ur||e===Xa){let t=s.getIndex();if(t===null){let a=[],o=s.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);s.setIndex(a),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Ur)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var rl=class extends di{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new eu(t)}),this.register(function(t){return new tu(t)}),this.register(function(t){return new hu(t)}),this.register(function(t){return new uu(t)}),this.register(function(t){return new fu(t)}),this.register(function(t){return new iu(t)}),this.register(function(t){return new su(t)}),this.register(function(t){return new ru(t)}),this.register(function(t){return new au(t)}),this.register(function(t){return new $h(t)}),this.register(function(t){return new ou(t)}),this.register(function(t){return new nu(t)}),this.register(function(t){return new lu(t)}),this.register(function(t){return new cu(t)}),this.register(function(t){return new Zh(t)}),this.register(function(t){return new du(t)}),this.register(function(t){return new pu(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Oi.extractUrlBase(e);a=Oi.resolveURL(c,this.path)}else a=Oi.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Ar(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===ep){try{a[Je.KHR_BINARY_GLTF]=new mu(e)}catch(u){i&&i(u);return}r=JSON.parse(a[Je.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Mu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case Je.KHR_MATERIALS_UNLIT:a[u]=new Qh;break;case Je.KHR_DRACO_MESH_COMPRESSION:a[u]=new gu(r,this.dracoLoader);break;case Je.KHR_TEXTURE_TRANSFORM:a[u]=new bu;break;case Je.KHR_MESH_QUANTIZATION:a[u]=new xu;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function Y1(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var Je={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Zh=class{constructor(e){this.parser=e,this.name=Je.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new ce(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Ht);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new rs(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ds(h),c.distance=u;break;case"spot":c=new Na(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),gi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Qh=class{constructor(){this.name=Je.KHR_MATERIALS_UNLIT}getMaterialType(){return Nt}extendParams(e,t,n){let i=[];e.color=new ce(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Ht),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Ut))}return Promise.all(i)}},$h=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},eu=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ae(o,o)}return Promise.all(r)}},tu=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},nu=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},iu=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new ce(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Ht)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Ut)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},su=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},ru=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new ce().setRGB(o[0],o[1],o[2],Ht),Promise.all(r)}},au=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},ou=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new ce().setRGB(o[0],o[1],o[2],Ht),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Ut)),Promise.all(r)}},cu=class{constructor(e){this.parser=e,this.name=Je.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},lu=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},hu=class{constructor(e){this.parser=e,this.name=Je.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},uu=class{constructor(e){this.parser=e,this.name=Je.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},fu=class{constructor(e){this.parser=e,this.name=Je.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},du=class{constructor(e){this.name=Je.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}},pu=class{constructor(e){this.name=Je.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==qn.TRIANGLES&&c.mode!==qn.TRIANGLE_STRIP&&c.mode!==qn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let b of u){let _=new Ge,g=new L,p=new yt,m=new L(1,1,1),v=new ii(b.geometry,b.material,f);for(let x=0;x<f;x++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,x),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,x),l.SCALE&&m.fromBufferAttribute(l.SCALE,x),v.setMatrixAt(x,_.compose(g,p,m));for(let x in l)if(x==="_COLOR_0"){let M=l[x];v.instanceColor=new Gn(M.array,M.itemSize,M.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&b.geometry.setAttribute(x,l[x]);ct.prototype.copy.call(v,b),this.parser.assignFinalMaterial(v),d.push(v)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},ep="glTF",Ya=12,Jd={JSON:1313821514,BIN:5130562},mu=class{constructor(e){this.name=Je.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ya),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ep)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Ya,r=new DataView(e,Ya),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===Jd.JSON){let c=new Uint8Array(e,Ya+a,o);this.content=n.decode(c)}else if(l===Jd.BIN){let c=Ya+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},gu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Je.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=vu[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=vu[h]||h.toLowerCase();if(a[h]!==void 0){let f=n.accessors[e.attributes[h]],d=kr[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(let b in d.attributes){let _=d.attributes[b],g=l[b];g!==void 0&&(_.normalized=g)}u(d)},o,c,Ht,f)})})}},bu=class{constructor(){this.name=Je.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},xu=class{constructor(){this.name=Je.KHR_MESH_QUANTIZATION}},al=class extends Ui{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-t,u=(n-t)/h,f=u*u,d=f*u,b=e*c,_=b-c,g=-2*d+3*f,p=d-f,m=1-g,v=p-f+u;for(let x=0;x!==o;x++){let M=a[_+x+o],S=a[_+x+l]*h,T=a[b+x+o],A=a[b+x]*h;r[x]=m*M+v*S+g*T+p*A}return r}},K1=new yt,_u=class extends al{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return K1.fromArray(r).normalize().toArray(r),r}},qn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},kr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Zd={9728:Xt,9729:Mt,9984:gc,9985:Rr,9986:Os,9987:Ot},Qd={33071:ci,33648:dr,10497:xn},Yh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},vu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},os={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},J1={CUBICSPLINE:void 0,LINEAR:Ss,STEP:Ms},Kh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Z1(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Is({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ni})),s.DefaultMaterial}function Gs(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function gi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Q1(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;a.push(f)}if(i){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;o.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function $1(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function e_(s){let e,t=s.extensions&&s.extensions[Je.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Jh(t.attributes):e=s.indices+":"+Jh(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Jh(s.targets[n]);return e}function Jh(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function yu(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function t_(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var n_=new Ge,Mu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Y1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?this.textureLoader=new Ua(this.options.manager):this.textureLoader=new Oa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ar(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Gs(r,o,i),gi(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Je.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(Oi.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=Yh[i.type],o=kr[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new nt(c,a,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Yh[i.type],c=kr[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,b=i.normalized===!0,_,g;if(d&&d!==u){let p=Math.floor(f/d),m="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,v=t.cache.get(m);v||(_=new c(o,p*d,i.count*d/h),v=new Ts(_,d/h),t.cache.add(m,v)),g=new ts(v,l,f%d/h,b)}else o===null?_=new c(i.count*l):_=new c(o,f,i.count*l),g=new nt(_,l,b);if(i.sparse!==void 0){let p=Yh.SCALAR,m=kr[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,M=new m(a[1],v,i.sparse.count*p),S=new c(a[2],x,i.sparse.count*l);o!==null&&(g=new nt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let T=0,A=M.length;T<A;T++){let w=M[T];if(g.setX(w,S[T*l]),l>=2&&g.setY(w,S[T*l+1]),l>=3&&g.setZ(w,S[T*l+2]),l>=4&&g.setW(w,S[T*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=b}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return h.magFilter=Zd[f.magFilter]||Mt,h.minFilter=Zd[f.minFilter]||Ot,h.wrapS=Qd[f.wrapS]||xn,h.wrapT=Qd[f.wrapT]||xn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Xt&&h.minFilter!==Mt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=i.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let b=f;t.isImageBitmapLoader===!0&&(b=function(_){let g=new Dt(_);g.needsUpdate=!0,f(g)}),t.load(Oi.resolveURL(u,r.path),b,void 0,d)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),gi(u,a),u.userData.mimeType=a.mimeType||t_(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Je.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Je.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[Je.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Tr,en.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new wr,en.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Is}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[Je.KHR_MATERIALS_UNLIT]){let u=i[Je.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new ce(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Ht),o.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Ut)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=lt);let h=r.alphaMode||Kh.OPAQUE;if(h===Kh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Kh.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Nt&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ae(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Nt&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Nt){let u=r.emissiveFactor;o.emissive=new ce().setRGB(u[0],u[1],u[2],Ht)}return r.emissiveTexture!==void 0&&a!==Nt&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Ut)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),gi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Gs(i,u,r),u})}createUniqueName(e){let t=xt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[Je.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return $d(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=e_(c),u=i[h];if(u)a.push(u.promise);else{let f;c.extensions&&c.extensions[Je.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=$d(new Xe,c,t),i[h]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?Z1(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,b=h.length;d<b;d++){let _=h[d],g=a[d],p,m=c[d];if(g.mode===qn.TRIANGLES||g.mode===qn.TRIANGLE_STRIP||g.mode===qn.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new va(_,m):new et(_,m),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===qn.TRIANGLE_STRIP?p.geometry=jh(p.geometry,Xa):g.mode===qn.TRIANGLE_FAN&&(p.geometry=jh(p.geometry,Ur));else if(g.mode===qn.LINES)p=new Ma(_,m);else if(g.mode===qn.LINE_STRIP)p=new Es(_,m);else if(g.mode===qn.LINE_LOOP)p=new Sa(_,m);else if(g.mode===qn.POINTS)p=new In(_,m);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&$1(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),gi(p,r),g.extensions&&Gs(i,p,g),t.assignFinalMaterial(p),u.push(p)}for(let d=0,b=u.length;d<b;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Gs(i,u[0],r),u[0];let f=new Wt;r.extensions&&Gs(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,b=u.length;d<b;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Lt(He.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Us(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),gi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let f=new Ge;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ya(o,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){let d=i.channels[u],b=i.samplers[d.sampler],_=d.target,g=_.node,p=i.parameters!==void 0?i.parameters[b.input]:b.input,m=i.parameters!==void 0?i.parameters[b.output]:b.output;_.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",m)),c.push(b),h.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],b=u[2],_=u[3],g=u[4],p=[];for(let v=0,x=f.length;v<x;v++){let M=f[v],S=d[v],T=b[v],A=_[v],w=g[v];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let y=n._createAnimationTracks(M,S,T,A,w);if(y)for(let R=0;R<y.length;R++)p.push(y[R])}let m=new Da(r,void 0,p);return gi(m,i),m})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,n_)});for(let d=0,b=u.length;d<b;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new Mr:c.length>1?h=new Wt:c.length===1?h=c[0]:h=new ct,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),gi(h,r),r.extensions&&Gs(n,h,r),r.matrix!==void 0){let u=new Ge;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Wt;n.name&&(r.name=i.createUniqueName(n.name)),gi(r,n),n.extensions&&Gs(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[f,d]of i.associations)(f instanceof en||f instanceof Dt)&&u.set(f,d);return h.traverse(f=>{let d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],o=e.name?e.name:e.uuid,l=[];os[r.path]===os.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(o);let c;switch(os[r.path]){case os.weights:c=hi;break;case os.rotation:c=ui;break;case os.translation:case os.scale:c=fi;break;default:switch(n.itemSize){case 1:c=hi;break;case 2:case 3:default:c=fi;break}break}let h=i.interpolation!==void 0?J1[i.interpolation]:Ss,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let b=new c(l[f]+"."+os[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),a.push(b)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=yu(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof ui?_u:al;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function i_(s,e,t){let n=e.attributes,i=new Kt;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new L(l[0],l[1],l[2]),new L(c[0],c[1],c[2])),o.normalized){let h=yu(kr[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new L,l=new L;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,b=f.max;if(d!==void 0&&b!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(b[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(b[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(b[2]))),f.normalized){let _=yu(kr[f.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new Ft;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function $d(s,e,t){let n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){s.setAttribute(o,l)})}for(let a in n){let o=vu[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return $e.workingColorSpace!==Ht&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${$e.workingColorSpace}" not supported.`),gi(s,e),i_(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Q1(s,e.targets,t):s})}var tp=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?o(e):o(s),r,a=WebAssembly.instantiate(i,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var m=new Uint8Array(p.length),v=0;v<p.length;++v){var x=p.charCodeAt(v);m[v]=x>96?x-97:x>64?x-39:x+4}for(var M=0,v=0;v<p.length;++v)m[M++]=m[v]<60?n[m[v]]:(m[v]-60)*64+m[++v];return m.buffer.slice(0,M)}function l(p,m,v,x,M,S,T){var A=p.exports.sbrk,w=x+3&-4,y=A(w*M),R=A(S.length),I=new Uint8Array(p.exports.memory.buffer);I.set(S,R);var D=m(y,x,M,R,S.length);if(D==0&&T&&T(y,w,M),v.set(I.subarray(y,y+x*M)),A(y-A(0)),D!=0)throw new Error("Malformed buffer data: "+D)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],f=0;function d(p){var m={object:new Worker(p),pending:0,requests:{}};return m.object.onmessage=function(v){var x=v.data;m.pending-=x.count,m.requests[x.id][x.action](x.value),delete m.requests[x.id]},m}function b(p){for(var m="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),v=new Blob([m],{type:"text/javascript"}),x=URL.createObjectURL(v),M=u.length;M<p;++M)u[M]=d(x);for(var M=p;M<u.length;++M)u[M].object.postMessage({});u.length=p,URL.revokeObjectURL(x)}function _(p,m,v,x,M){for(var S=u[0],T=1;T<u.length;++T)u[T].pending<S.pending&&(S=u[T]);return new Promise(function(A,w){var y=new Uint8Array(v),R=++f;S.pending+=p,S.requests[R]={resolve:A,reject:w},S.object.postMessage({id:R,count:p,size:m,source:y,mode:x,filter:M},[y.buffer])})}function g(p){var m=p.data;if(!m.id)return self.close();self.ready.then(function(v){try{var x=new Uint8Array(m.count*m.size);l(v,v.exports[m.mode],x,m.count,m.size,m.source,v.exports[m.filter]),self.postMessage({id:m.id,count:m.count,action:"resolve",value:x},[x.buffer])}catch(M){self.postMessage({id:m.id,count:m.count,action:"reject",value:M})}})}return{ready:a,supported:!0,useWorkers:function(p){b(p)},decodeVertexBuffer:function(p,m,v,x,M){l(r,r.exports.meshopt_decodeVertexBuffer,p,m,v,x,r.exports[c[M]])},decodeIndexBuffer:function(p,m,v,x){l(r,r.exports.meshopt_decodeIndexBuffer,p,m,v,x)},decodeIndexSequence:function(p,m,v,x){l(r,r.exports.meshopt_decodeIndexSequence,p,m,v,x)},decodeGltfBuffer:function(p,m,v,x,M,S){l(r,r.exports[h[M]],p,m,v,x,r.exports[c[S]])},decodeGltfBufferAsync:function(p,m,v,x,M){return u.length>0?_(p,m,v,h[x],c[M]):a.then(function(){var S=new Uint8Array(p*m);return l(r,r.exports[h[x]],S,p,m,v,r.exports[c[M]]),S})}}})();var wu=!!globalThis.matchMedia?.("(pointer: coarse)").matches,Su={};function np(s,e){wu=s,Su=e}function ip(s){let e=Su[s];return e&&delete Su[s],e}async function sp(s){let e;try{e=await fetch(s)}catch{throw Error("asset: network")}if(!e.ok)throw Error("asset: "+e.status);return e}async function ol(s){let e=typeof s=="string"?ip(s)||await(await sp(s)).arrayBuffer():s.buffer;return new rl().setMeshoptDecoder(tp).parseAsync(e,"")}async function cs(s,e=!1){let t=ip(s)||s,n=s.includes(".webp")?"image/webp":s.includes(".png")?"image/png":"image/jpeg",i=t.avif||(t instanceof ArrayBuffer?new Blob([t],{type:n}):null);if(typeof document<"u"){let a=new Image;a.src=i?URL.createObjectURL(i):t;try{await a.decode()}catch{if(t.fallback)return cs(t.fallback,e);throw Error("asset: image")}finally{i&&URL.revokeObjectURL(a.src)}return a}let r=i||await(await sp(t)).blob();try{return await createImageBitmap(r,e?{colorSpaceConversion:"none"}:{})}catch{if(t.fallback)return cs(t.fallback,e);throw Error("asset: image")}}var rp="src/delivery/Snowdrop.glb?v=2c493a3e839a";var bi=()=>new L,Ws=He.smoothstep,s_={coat:[8860,.051,.0044],muzzle:[7200,.012,.0032],custard:[6600,.015,.0037],cap:[4400,.015,.0036],cuff:[3300,.012,.0037],fawn:[15400,.015,.00235],pom:[32e3,.031,.0036],wool:[5200,.006,.0015]};function ap(s,e=""){if(s.includes("Honey brown"))return"coat";if(s.includes("Milk")&&e.startsWith("Muzzle"))return"muzzle";if(s.includes("Custard"))return"custard";if(s.includes("Vanilla velour"))return e.startsWith("Cap")?"cap":"cuff"}function*r_(s,e,t,n,i){let r=i?performance.now()+14:0,a=s.index?.array,o=s.attributes.position,l=s.attributes.normal,[c,h,u]=s_[e],f=9840231+o.count,d=()=>(f=Math.imul(f,1664525)+1013904223>>>0)/4294967296,b=bi(),_=bi(),g=bi(),p=bi(),m=bi(),v=bi(),x=bi(),M=bi(),S=bi(),T=bi(),A=a?.length||o.count,w=new Float32Array(A/3),y=he=>a?a[he]:he,R=0;for(let he=0;he<A;he+=3)b.fromBufferAttribute(o,y(he)),_.fromBufferAttribute(o,y(he+1)).sub(b),g.fromBufferAttribute(o,y(he+2)).sub(b),R+=w[he/3]=p.crossVectors(_,g).length()*.5;let I=t==="01 / Head",D=e==="coat",U=e==="fawn"?1:t.includes("Body")?.14:t.includes("Arm")?.7:1,N=c*n*U,O=Math.ceil(R*N*1.11)+200,H=new Float32Array(O*15),z=new Int8Array(O*15),K=new Uint8Array(O*15),Z=new Uint32Array(O*9),le=0;for(let he=0;he<A;he+=3){i&&he%768===0&&performance.now()>=r&&(yield,r=performance.now()+14);let De=Math.floor(w[he/3]*N+d());if(!De)continue;let Ce=y(he),X=y(he+1),J=y(he+2);b.fromBufferAttribute(o,Ce),_.fromBufferAttribute(o,X),g.fromBufferAttribute(o,J);for(let be=0;be<De;be++){let Ie=d(),de=d();Ie+de>1&&(Ie=1-Ie,de=1-de),x.copy(b).multiplyScalar(1-Ie-de).addScaledVector(_,Ie).addScaledVector(g,de),v.fromBufferAttribute(l,Ce).multiplyScalar(1-Ie-de).addScaledVector(p.fromBufferAttribute(l,X),Ie).addScaledVector(m.fromBufferAttribute(l,J),de).normalize();let{x:ze,y:st,z:F}=x,it=1,Be=1;if(I&&F>.38){let V=Math.hypot(Math.abs(ze)-.467,st+.194),Y=Math.hypot(ze/.316,(st+.34)/.228);if(it=(.17+.83*Ws(V,.123,.198))*(.18+.82*Ws(Y,.96,1.22)),Be*=.79+.21*Ws(V,.121,.215),Be*=.74+.26*Ws(Y,.98,1.27),V<.109||Y<.92)continue}if(D&&t.includes("Body")&&st>.5||D&&t.includes("Arm")&&st>1.12)continue;if(e==="fawn"&&t.startsWith("Head")&&ze>.12){let V=Math.hypot((Math.abs(F)-.282)/.095,(st+.009)/.092),Y=Math.hypot(F/.165,(st+.13)/.128);if(it*=Ws(V,.98,1.57)*(.074+.926*Ws(Y,.86,1.47)),it<.051)continue}if(e==="muzzle"){let V=Math.hypot(ze/.108,(st+.267)/.075);if(it*=.17+.83*Ws(V,.84,1.6),F<.77)continue}D&&t.startsWith("Ear")&&F>.065&&(it*=.52);let Ne=Math.sin(27*ze+18*st+6*Math.sin(7*F+5*st))*.39+Math.sin(st*69-ze*53+19*F)*.14,Se=Math.sin(13*ze-18*st+22*F)*.48+Math.sin(ze*91+F*68-st*37)*.19;M.set((I?ze*.42:.06)+Ne,-.85+Se*.54,Se+.12),M.addScaledVector(v,-M.dot(v));let ut=d(),we=h*it*(.58+.57*d()+.4*ut**6);T.set(d()-.5,d()-.5,d()-.5).multiplyScalar(.97),T.addScaledVector(v,-T.dot(v)),M.add(T);let qe=u*(.65+.68*d())*Math.sqrt(it);S.set(d()-.5,d()-.5,d()-.5).cross(v).normalize().multiplyScalar(qe);let It=(D?.743+.414*d()+.113*ut**4:.91+.17*d())*Be*(1+.13*Ne+.09*Se);if(le>=O)throw Error("Fibre allocation exceeded");let pt=le*15,P=le*5,E=le*9;for(let V=0;V<5;V++){let Y=V<2?-.054:V<4?.49:.79,te=V<2?0:V<4?.25:.94,k=(V===4?0:V<2?1:.56)*(V%2?-1:1),ne=pt+V*3;p.copy(x).addScaledVector(v,we*Y).addScaledVector(M,we*te).addScaledVector(S,k),p.toArray(H,ne),m.copy(v).addScaledVector(T,.13+.35*te).addScaledVector(M,te*.097).normalize().multiplyScalar(127).toArray(z,ne);let Q=It*(D?V<2?.51:V<4?.856:1.24:V<2?.87:V<4?.98:1.15);K[ne]=Math.min(255,142*Q),K[ne+1]=Math.min(255,(D?110+23*Q:142)*Q),K[ne+2]=Math.min(255,(D?94+28*Q:142)*Q)}if(e==="fawn"&&s.attributes.color){let V=s.attributes.color;for(let Y=0;Y<3;Y++){let te=V.getComponent(Ce,Y)*(1-Ie-de)+V.getComponent(X,Y)*Ie+V.getComponent(J,Y)*de;for(let k=0;k<5;k++){let ne=pt+3*k+Y;K[ne]=Math.min(255,K[ne]*te*(.82+k*.099))}}}Z[E]=P,Z[E+1]=P+1,Z[E+2]=P+2,Z[E+3]=P+2,Z[E+4]=P+1,Z[E+5]=P+3,Z[E+6]=P+2,Z[E+7]=P+3,Z[E+8]=P+4,le++}}for(let he=le-1;he>0;he--){let De=Math.floor(d()*(he+1))*9;for(let Ce=0;Ce<9;Ce++){let X=Z[De+Ce];Z[De+Ce]=Z[he*9+Ce],Z[he*9+Ce]=X}}let me=new Xe;me.setIndex(new nt(Z.subarray(0,le*9),1));for(let[he,De]of[["position",H],["normal",z],["color",K]])me.setAttribute(he,new nt(De.subarray(0,le*15),3,he!=="position"));return me.userData.follicles=le,me}async function Ka(s,e,t,n,i=1){let r=r_(s.geometry,e,t,i,typeof document<"u"),a=r.next();for(;!a.done;)globalThis.scheduler?.yield?await globalThis.scheduler.yield():await new Promise(u=>setTimeout(u,0)),a=r.next();let o=a.value;if(!o.index.count)return;let l=s.material,c=new Ps({color:l.color.clone().multiplyScalar(1.99),vertexColors:!0,side:lt,emissive:e==="fawn"?1181699:l.color.clone().multiplyScalar(.066)});c.customProgramCacheKey=()=>t==="01 / Head"?"velvet-head":"velvet",c.onBeforeCompile=u=>{u.vertexShader=`varying vec3 flockPos;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
flockPos=position;`),u.fragmentShader=`varying vec3 flockPos;
`+u.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
if(!gl_FrontFacing)normal=-normal;`).replace("#include <opaque_fragment>",`
        float edge=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
        outgoingLight+=vec3(.115,.097,.079)*edge*mix(.44,1.,smoothstep(-.4,.8,normal.y));
        ${t==="01 / Head"?`float brim=smoothstep(.185,.61,flockPos.y+.098*flockPos.z)
           *(1.-smoothstep(.55,.84,abs(flockPos.x)))*smoothstep(.16,.59,flockPos.z);
         outgoingLight*=1.-brim*vec3(.51,.58,.62);`:""}
        #include <opaque_fragment>`)};let h=new et(o,c);h.name="Brushed pile / "+t,s.add(h),n.push(o)}function cl(s){s.vertexShader=`varying vec3 plushNormal;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
plushNormal=normal;`),s.fragmentShader=`varying vec3 plushNormal;
   float fleeceHash(vec3 a){
     vec3 p=fract(a*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);
   }
   float napNoise(vec3 q){
     vec3 k=floor(q),u=fract(q);u=u*u*(3.-2.*u);
     return mix(mix(mix(fleeceHash(k),fleeceHash(k+vec3(1,0,0)),u.x),
       mix(fleeceHash(k+vec3(0,1,0)),fleeceHash(k+vec3(1,1,0)),u.x),u.y),
       mix(mix(fleeceHash(k+vec3(0,0,1)),fleeceHash(k+vec3(1,0,1)),u.x),
       mix(fleeceHash(k+vec3(0,1,1)),fleeceHash(k+1.),u.x),u.y),u.z);
   }
`+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
       vec3 flow=plushPos*vec3(1.,.51,1.);
       flow.x+=.013*sin(plushPos.y*21.+sin(plushPos.z*36.));
       float bundles=napNoise(flow*39.);
       float hairs=napNoise(flow*149.+bundles*1.7);
       diffuseColor.rgb*=.70+.30*bundles+.30*hairs;
       diffuseColor.rgb*=1.-.18*max(0.,-plushNormal.y);
     `)}function a_(s,e,t){if(e.startsWith("EyeLight"))return new Nt({color:16775400});let n=e.startsWith("Iris")||s.name==="Nose",i=/Coat|Brushed|wool/.test(s.name),r=s.color.clone().multiply(new ce(1.19,.91,.77)),a=new wt({color:r,vertexColors:t,side:lt,shininess:n?42:8,specular:n?6569785:1314059});if(!i)return a;let o=e.startsWith("Head"),l=e==="Body";return a.customProgramCacheKey=()=>o?"sleepy-face":l?"folded-legs":"snow-wool",a.onBeforeCompile=c=>{c.vertexShader=`varying vec3 plushPos;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
plushPos=position;`),c.fragmentShader=`varying vec3 plushPos;
`+c.fragmentShader,cl(c),c.fragmentShader=c.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight+=vec3(.156,.109,.071)*diffuseColor.rgb;
`+(o?`outgoingLight*=1.-.34*smoothstep(.075,.222,plushPos.y);
`:l?`outgoingLight*=(.64+.36*smoothstep(.0,.23,plushPos.y))*(1.-.46*smoothstep(.34,.75,plushPos.y)*smoothstep(-.12,.28,plushPos.x));
`:"")+"#include <opaque_fragment>")},a}function op(s){let e=new Wt;s.add(e);let t=[],n=[],i=[],r=[],a=[],o=new yt,l=new yt,c=new L,h=new L(0,0,1),u=new L(0,1,0),f,d,b=ol(rp).then(async({scene:g})=>{g.scale.set(.446,.446,-.446),g.position.y=-.028,e.add(g),f=g.getObjectByName("Head"),d=g.getObjectByName("Body"),c.copy(f.position),o.copy(f.quaternion),g.traverse(m=>{m.isMesh&&t.push(m)});let p=new Map;for(let m of t){let v=m.userData.name||m.name,x=m.material,M=x.name+(v.startsWith("Head")?" face":v==="Body"?" body":"");p.has(M)||p.set(M,a_(x,v,!!m.geometry.attributes.color)),m.material=p.get(M),/^(Iris|EyeLight)/.test(v)&&(m.scale.setScalar(1),(v.startsWith("Iris")?i:r).push(m)),/^(Lid|Lash)/.test(v)&&a.push(m),m.castShadow=v==="Body"||v==="Tail",/Coat|Brushed|Hand-knit/.test(x.name)&&await Ka(m,"fawn",v,n),/^(Bobble|Tassel)/.test(v)&&await Ka(m,"pom",v,n)}_(0)});function _(g,p=100,m=!1){if(!f)return;let v=(A,w)=>He.smoothstep(p,A,w),x=v(.04,.99)*(1-v(2.32,3.43)),M=v(1.41,1.52)*(1-v(1.52,1.68)),S=v(.16,.65)*(1-v(2.18,2.78))*(1-M),T=Math.sin(g*1.66)*.005;d.scale.y=1+T,f.position.copy(c),f.position.y+=.086*x+T,f.quaternion.copy(o).multiply(l.setFromAxisAngle(h,.249*x+T)).multiply(l.setFromAxisAngle(u,.116*x));for(let A of a)A.visible=S<=.09;for(let A of i)A.visible=S>.09,A.morphTargetInfluences[0]=S;for(let A of r)A.visible=S>.82;for(let A of n)A.setDrawRange(0,Math.floor(A.index.count*(m?1:.12)/9)*9)}return{root:e,ready:b,parts:t,animate:_}}var cp=[{id:"bear",label:"\u9762\u5305\u5E08",hint:"\u70B9\u6CD5\u68CD\u63A5\u9762\u5305\uFF0C\u957F\u6309\u5C0F\u718A\u8BB8\u613F",x:-2.76,y:-1.325,z:-.13,h:2.68,w:2.11,yaw:-.218,left:-.37,right:1.24},{id:"deer",label:"\u6795\u96EA\u7720\u9E7F",hint:"\u8F7B\u70B9\u5C0F\u9E7F\uFF0C\u5B83\u4F1A\u62AC\u5934\u770B\u4F60\u518D\u7761\u53BB",x:-.756,y:-.751,z:1.018,h:1.04,w:1.12,yaw:-.086,left:-.46,right:.59},{id:"house",label:"\u96EA\u5C4B",hint:"\u8F7B\u70B9\u95E8\u7A97\uFF0C\u5524\u9192\u5C0F\u5C4B",x:.76,y:-.45,z:.18,h:2.04,w:1.77,yaw:-.28,left:-.96,right:.125},{id:"lamp",label:"\u96EA\u706F",hint:"\u70B9\u4EAE\u96EA\u706F\uFF0C\u7ED9\u6781\u5149\u6362\u4E2A\u989C\u8272",x:2.592,y:-1.57,z:-.37,h:1.96,w:1.42,yaw:-.135,left:-1.15,right:.43},{id:"bells",label:"\u91D1\u94C3",hint:"\u8F7B\u70B9\u91D1\u94C3\uFF0C\u542C\u4E09\u58F0\u94C3\u54CD",x:2.027,y:-2.007,z:1.34,h:1.02,w:1.57,yaw:-.022,left:-.97,right:.55},{id:"rose",label:"\u661F\u76D8",hint:"\u8F7B\u70B9\u661F\u76D8\uFF0C\u56DE\u5230\u6B63\u9762\u6E56\u5CB8",x:.206,y:-1.802,z:1.516,h:1.16,w:1.26,yaw:-.135,left:-.38,right:.071}];var Ja=new L;function jn(s,e,t,n,i,r){let a=2*Math.PI*i/4,o=Math.max(r-2*i,0),l=Math.PI/4;Ja.copy(e),Ja[n]=0,Ja.normalize();let c=.5*a/(a+o),h=1-Ja.angleTo(s)/l;return Math.sign(Ja[t])===1?h*c:o/(a+o)+c+c*(1-h)}var ll=class s extends on{constructor(e=1,t=1,n=1,i=2,r=.1){let a=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new L,c=new L,h=new L(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,b=u.length/6,_=new L,g=.5/a;for(let p=0,m=0;p<u.length;p+=3,m+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/b)){case 0:_.set(1,0,0),d[m+0]=jn(_,c,"z","y",r,n),d[m+1]=1-jn(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),d[m+0]=1-jn(_,c,"z","y",r,n),d[m+1]=1-jn(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),d[m+0]=1-jn(_,c,"x","z",r,e),d[m+1]=jn(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),d[m+0]=1-jn(_,c,"x","z",r,e),d[m+1]=1-jn(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),d[m+0]=1-jn(_,c,"x","y",r,e),d[m+1]=1-jn(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),d[m+0]=jn(_,c,"x","y",r,e),d[m+1]=1-jn(_,c,"y","x",r,t);break}}static fromJSON(e){return new s(e.width,e.height,e.depth,e.segments,e.radius)}};var Ze=Math.PI*2,ye=(s,e,t)=>new L(s,e,t),Tu=382733;function Au(s=382733){Tu=s}var Ae=(s=0,e=1)=>s+(e-s)*((Tu=Math.imul(1664525,Tu)+1013904223>>>0)/4294967296),zi=s=>s[Math.floor(Ae()*s.length)],o_=new on,c_=new ll(1,1,1,1,.07),l_=new vn(1,16,12),h_=new Pa(1,1),u_=new vn(1,10,7),f_=new Li(1,1,1,10),d_=new Li(.012,1,1,7),Et=new wt({specular:1380378,shininess:8}),ln=new wt({specular:16768688,shininess:48}),kt=new wt({specular:7896473,shininess:16}),tn=new wt({specular:16763784,shininess:18}),Ln=new Nt,zr=new ct,p_=new ce,m_=ye(0,1,0);function ht(s,e,t,n=0,i=0,r=0){let a=new et(e,t);return a.position.set(n,i,r),s.add(a),a}function Rt(s,e=0,t=0,n=0){let i=new Wt;return s.add(i),i.position.set(e,t,n),i}var Jt=class{constructor(e){this.root=e,this.bins=new Map}place(e,t,n,i,r,a,o,l,c,h){let u=e.id+":"+t.id;this.bins.has(u)||this.bins.set(u,{geometry:e,material:t,mats:[],cols:[]});let f=this.bins.get(u);zr.position.set(i,r,a),zr.scale.set(o,l,c),h?.isQuaternion?zr.quaternion.copy(h):zr.rotation.set(...h||[0,0,0]),zr.updateMatrix(),f.mats.push(...zr.matrix.elements),f.cols.push(...p_.set(n).toArray())}box(e,t,n,i,r,a,o,l=Et,c,h=!0){this.place(h?c_:o_,l,o,e,t,n,i,r,a,c)}bead(e,t,n,i,r,a=Et,o=!1){this.place(o?l_:u_,a,r,e,t,n,i,i,i)}oval(e,t,n,i,r,a,o,l=kt,c){this.place(h_,l,o,e,t,n,i,r,a,c)}bar(e,t,n,i,r=Et,a=!1){let o=t.clone().sub(e),l=o.length();this.place(a?d_:f_,r,i,(e.x+t.x)/2,(e.y+t.y)/2,(e.z+t.z)/2,n,l,n,new yt().setFromUnitVectors(m_,o.normalize()))}finish(){for(let{geometry:e,material:t,mats:n,cols:i}of this.bins.values()){let r=new ii(e,t,n.length/16);r.instanceMatrix.array.set(n),r.instanceColor=new Gn(new Float32Array(i),3),r.castShadow=r.receiveShadow=t!==Ln,this.root.add(r)}this.bins.clear()}};function Hi(s,e,t,n,i=tn,r=40,a=!1){let o=new _n(e,a),l=i.clone();return l.color.set(n),ht(s,new Cs(o,r,t,6,a),l)}function wn(s,e,t){let n=typeof document>"u"?new OffscreenCanvas(s,e):document.createElement("canvas");n.width=s,n.height=e,t(n.getContext("2d"),s,e);let i=new wa(n);return i.colorSpace=Ut,i.anisotropy=4,i}var g_=wn(128,128,s=>{let e=s.createRadialGradient(64,64,0,64,64,64);for(let[t,n]of[[0,1],[.06,.94],[.15,.58],[.3,.23],[.6,.054],[1,0]])e.addColorStop(t,"rgba(255,255,255,"+n+")");s.fillStyle=e,s.fillRect(0,0,128,128)});function Ct(s,e,t,n,i,r,a=1){let o=new As(new ns({map:g_,color:r,depthWrite:!1,transparent:!0,opacity:a,blending:Sn}));return o.position.set(e,t,n),o.scale.setScalar(i),o.renderOrder=4,s.add(o),o}var b_=wn(128,128,s=>{let e=s.createRadialGradient(64,64,2,64,64,64);e.addColorStop(0,"#fff"),e.addColorStop(.56,"#ffffffaa"),e.addColorStop(1,"#ffffff00"),s.fillStyle=e,s.fillRect(0,0,128,128)});function Hr(s,e,t,n,i,r,a=.6,o=3286082){let l=new Nt({map:b_,transparent:!0,color:o,depthWrite:!1,opacity:a}),c=ht(s,new St(i,r),l,e,t,n);return c.rotation.x=-Math.PI/2,c}function xi(s,e,t,n,i){let r=[],a=[];for(let l of[1,-1])for(let c=0;c<10;c++){r.push(0,0,l*i*.43);for(let h of[c,c+1]){let u=h*Math.PI/5,f=h%2?i*.49:i;r.push(Math.sin(u)*f,Math.cos(u)*f,0)}for(let h of[16777151,c%2?16750086:16771668,c%2?16741894:16757015])a.push(...new ce(h).toArray())}let o=new Xe;return o.setAttribute("position",new Ue(r,3)),o.setAttribute("color",new Ue(a,3)),ht(s,o,new Nt({vertexColors:!0,side:lt}),e,t,n)}var lp="src/delivery/05-Dimples.webp?v=de610c882433";var hp="src/delivery/07-Farewell.webp?v=e02235fc4042";var up="src/delivery/06-Guitar.webp?v=603b9793e35e";var fp="src/delivery/01-Piano.webp?v=82ea19d21f3a";var dp=[lp,hp,up,fp];function pp(s){let e=[],t=[[-.686,.371,.647,.398,-.17,.178],[.009,-.041,.865,.36,.24,-.179],[-.255,.353,-.563,.38,2.898,.121],[-.784,-.037,-.669,.411,-2.66,-.145]];for(let[r,a,o,l,c,h]of t){let u=Rt(s,r,a+l*.62,o);u.rotation.y=c;let f=new Jt(u),d=ye((-.349-r)*.88,l*.49,(.107-o)*.88).applyAxisAngle(ye(0,1,0),-c);Hi(u,[ye(0,.006,0),ye(-.021,.137,-.067),d],.006,15459783,ln,14),f.bead(0,.001,0,.024,12635619,ln),f.finish();let b=Rt(u);b.rotation.z=h;let _=new Jt(b),g=ht(b,new on(1,1,.022),Et.clone());g.material.color.setHex(15660031),_.box(0,-.013,.008,.043,.067,.029,11835241,tn,[0,0,.071]),_.finish();let p=wn(1,1,()=>{}),m=ht(b,new St,new Nt({map:p}),0,0,.0125),v=ht(b,m.geometry,m.material,0,0,-.0125);v.rotation.y=Math.PI,e.push({map:p,img:m,paper:b,angle:h,reverse:v,frame:g,w:l})}function n(r,a){let{map:o,img:l,reverse:c,frame:h,w:u}=e[r],f=a.naturalWidth||a.width,d=a.naturalHeight||a.height,b=f/d,_=Math.min(1,960/Math.max(f,d)),g=o.image;o.dispose(),g.width=Math.max(1,Math.round(f*_)),g.height=Math.max(1,Math.round(d*_));let p=g.getContext("2d");p.imageSmoothingQuality="high",p.drawImage(a,0,0,g.width,g.height),o.needsUpdate=!0;let m=Math.min(u*1.053,u*.91*Math.sqrt(b),u*1.039*b),v=m/b,x=v+u*.242;h.scale.set(m+u*.111,x,1),h.position.y=-x*.5;for(let M of[l,c])M.scale.set(m,v,1),M.position.y=-v*.5-u*.065}return{ready:Promise.all(dp.map(async(r,a)=>{let o=await cs(r);n(a,o),o.close?.()})),cards:e,replace:n,originals:dp}}var mp=[{center:-.492,radius:.031185,top:.035811},{center:-.391,radius:.061985,top:.060135},{center:-.277,radius:.035035,top:.04527},{center:-.163,radius:.052745,top:.050676},{center:-.067,radius:.02079,top:.035135},{center:.045,radius:.029645,top:.042568},{center:.142,radius:.045815,top:.052703},{center:.224,radius:.02618,top:.035811},{center:.323,radius:.06391,top:.084459},{center:.438,radius:.039655,top:.042568}];var hn=26,Dn=7.8,Vi=1.52,gp=s=>Math.atan2(Math.sin(s),Math.cos(s)),Za=s=>s+Math.asin(Dn/hn*Math.sin(s)),Vr=mp.map(({center:s,radius:e,top:t})=>({center:Za(s),radius:(Za(s+e)-Za(s-e))*.5,top:t}));for(let s of[-2.27,-1.36,1.09,1.82,3.09])Vr.push({center:s,radius:.043,top:.037});function ls(s,e){let t=Math.atan(.57*(e-.5)*s.aspect.value/s.moon.value.w);return gp(s.turn.value+Za(t))}function Gr(s,e){let t=e-s.turn.value,n=Math.cos(t)+Dn/hn;return n<=.01?1/0:Math.sin(t)/n*s.moon.value.w/.57}function bp(s,e,t,n){let i=s.moon.value.w,r=n?.014:.005,a=ls(s,e),o=Dn+hn*Math.cos(a-s.turn.value),l=s.waterline.value+i*Vi/.57*(1/(Dn+hn)-1/o),c=(1-t-l)/i;return c>-.005-r&&Vr.some(({center:h,radius:u,top:f})=>Math.abs(gp(a-h))<u+.65*r&&c<f*(hn+Dn)/o+r)}function xp(s,e,t){let n=s.aspect.value,i=s.moon.value.w,r=Za(e*Math.min(.406,Math.atan((e<0?.387:.35)*.57*n/i)+t)),a=1/0,o=0;for(let{center:l,radius:c}of Vr){let h=l+Math.max(-c*.72,Math.min(c*.72,r-l));Math.abs(r-h)<a&&(o=h,a=Math.abs(r-h))}return o}var Gi=(s,e,t)=>Math.max(e,Math.min(s,t)),Eu=(s,e,t)=>s+(e-s)*t,_p=[[0,1,2],[.13,-1,0],[.34,2,5],[.55,-3,3],[.81,-2,4],[1.08,3,1],[1.41,-4,2],[1.64,4,0],[1.98,-1,5],[2.26,2,3],[2.39,-2,1],[2.71,1,4],[2.99,-3,0],[3.21,4,5],[3.44,-4,3],[3.75,3,2],[4.01,-2,5],[4.34,1,0],[4.63,-1,2],[4.86,2,4],[5.14,-3,1],[5.45,4,2],[5.67,-4,0],[5.94,3,3],[6.19,-2,4],[6.45,2,5],[6.72,-1,3],[6.88,1,2],[7.12,-4,5],[7.25,4,5],[7.48,-3,0],[7.57,3,0]],__=8,v_=[[.135,.713,.127,.206,.782,.143],[.282,.827,.096,.377,.875,.105],[.071,.805,.077,.131,.906,.085],[.241,.673,.078,.383,.726,.097]],vp=[[0,1,2,3,4,5],[0,4,5,0,3,0],[7,1,3,7,4,5],[6,2,6,4,6,5]],yp=[2,0,7,6];function Mp(s){let e=!1,t=0,n=0,i=-100,r=0,a=0,o=!1,l=0,c=0,h=-100,u=[];function f(M,S,T,A,w,y,R,I,D=!1){u.length>=24&&u.shift(),u.push({a:M,y:S,mode:T,radius:A,power:w,at:y,theme:R,instant:I,featured:D})}function d(M,S,T){let A=s.aspect.value,w=s.moon.value,y=T*Math.min(1,A*1.14),R=w.z+y*.98,I=(M-.5)*A-w.x;if(Math.abs(I)>=R)return S;let D=Math.sqrt(R*R-I*I),U=w.y-.032*s.pitch.value;return Math.abs(S-U)>=D?S:S>U&&U+D+y<.965?U+D:U-D}function b(M,S){let[T,A,w]=M,y=Math.abs(A)-1,R=s.aspect.value,I=Gi((R-.73)/.84,0,1),D=Math.sign(A)*(a%2?-1:1),U=v_[y],N=l++,O=N*2.39996+a*.371+T*.51,H=Eu(U[3],U[0],I)+.016*Math.sin(O*2.44);D>0&&(H=1-H);let z=Eu(U[5],U[2],I)*(.955+.089*Math.cos(O)),K=d(H,Eu(U[4],U[1],I)+.017*Math.sin(O),z),Z=(w+a*5)%6,le=vp[t][Z];f(ls(s,H),K,le,z,y===0?1.06:y===1?.95:.86,S,t,!1)}function _(M){e||(e=!0,n=M,i=-100,r=a=l=c=0,h=-100,u.length=0)}function g(M){e&&(e=!1,i=M)}function p(){u.length=0,t=0,e=!1,i=h=-100}function m(M,S,T,A=!1){if(_(T),!A&&T-h<.12)return;h=T;let w=A?3:t,y=A?6:t?yp[t]:[5,2,1,4,7,6,0,3][c++%8],R=Gi(1-S-.032*s.pitch.value,.59,.887);f(ls(s,Gi(M,.058,.942)),R,y,A?.151:.131,1.18,T+.035,w,!0,!0)}function v(M,S){if(!e||!vp[M])return;for(let A of u)A.retire??(A.retire=S);t=M;let T=s.aspect.value<1;for(let A of[1,-1]){let w=.5+A*(T?.222:.326);f(ls(s,w),d(w,T?.785:.717,.13),yp[M],.13,1.11,S+(A>0?.14:.53),t,A>0,!0)}}function x(M,S,T){let A=o?1.54:1;if(e)for(;;){let I=_p[r],D=n+(a*__+I[0])*A;if(D>M)break;M-D<4&&b(I,D+(a===0&&r===0?.31:.61)),++r===_p.length&&(a++,r=0)}let w=e?1:Gi(1-(M-i)/.52,0,1);if(!w){u.length=0;return}let y=s.aspect.value,R=Math.min(1,y*1.14);for(let I=u.length-1;I>=0;I--){let D=u[I],U=M-D.at,N=D.retire===void 0?0:Gi((M-D.retire)/.64,0,1);if(U>3.55||!e&&D.at>i||N===1){u.splice(I,1);continue}let O=Gr(s,D.a),H=R*D.radius;if(Math.abs(O)>.5*y+1.42*H)continue;let z=Gi(D.y+.032*s.pitch.value,s.waterline.value+.082,.977-H*.73),K=w*(1-N)*(1-N);if(!D.featured)for(let le of u){let me=M-le.at;if(!le.featured||le.retire!==void 0||me<-.12||me>1.7)continue;let he=Math.hypot(O-Gr(s,le.a),D.y-le.y),De=Gi(1.21-he/(H+R*le.radius),0,1),Ce=Gi((me+.12)/.31,0,1)*Gi((1.7-me)/.77,0,1);K*=1-.92*Ce*De}let Z=D.power*K*(o?.77:1)*(D.featured?1:T);S(D.mode,O,z,U,H,Z,D.instant,O-Math.sign(O)*.31*H,D.theme)}}return{start:_,stop:g,reset:p,aim:m,choose:v,draw:x,set reducedMotion(M){o=!!M},get active(){return e},get theme(){return t}}}var nn=Math.sin,Zt=Math.cos,Wr=Math.exp,Yn=He.smoothstep,Ru=[[[1,.59,.165],[1,.83,.44],[1,.94,.72]],[[.145,.75,1],[.64,.29,1],[.85,1,1]],[[.36,.45,1],[.97,.33,.51],[1,.67,.28]],[[.22,1,.714],[.05,.58,1],[.83,.96,1]],[[.67,.36,1],[.97,.48,.23],[1,.89,.56]],[[1,.56,.17],[.18,.768,1],[1,.964,.82]],[[1,.118,.295],[1,.547,.73],[1,.87,.58]],[[.18,.65,1],[.477,.95,1],[.96,.99,1]]],y_=[null,[[1,.495,.083],[1,.773,.231],[1,.94,.704]],[[.087,.517,1],[.159,.932,.96],[.918,.95,1]],[[1,.097,.288],[1,.378,.625],[1,.79,.456]]];function Sp(s){return()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296}function M_(s){let e=Sp(476815+s*579),t=[],n=[107,141,171,116,109,177,162,198][s];for(let i=0;i<n;i++){let r=2*(i+.5)/n-1,a=i*2.39996323+s*.273,o=Math.sqrt(1-r*r),l=o*Zt(a),c=o*nn(a),h=.86+.22*e(),u=0,f=13,d=.053,b=1.4+.65*e(),_=e()*.052,g=0,p=e()*.022,m=e()*Ze;if(s===0)h*=.56+.56*e(),d=.114,f=29,b=2.03+.79*e(),c=c*.88+.14,u=e()<.23?2:0;else if(s===1){let v=i<82,x=v?Ze*i/82:Ze*(i-82)/(n-82);l=Zt(x),c=nn(x)*(v?.62:.76);let M=v?.625:-.63,S=l;l=l*Zt(M)-c*nn(M),c=S*nn(M)+c*Zt(M),h=(v?1:.859)*(.99+.024*e()),_=v?0:.103,d=.034,u=v?0:1,f=7,p=.004}else if(s===2)u=i%4===0?2:i%3===0?0:1,u===2&&(_+=.21,h*=.436),d=.046,f=12,b*=.89;else if(s===3){let v=Math.floor(i/10)*Ze/12+.162;l=Zt(v)+(e()-.5)*.131,c=nn(v)+(e()-.5)*.108,h*=.61+.45*e(),d=.107,f=25,p=.024,u=i%10===1?2:i%3===1?1:0}else if(s===4)f=10,h*=.81,u=0,d=.038,g=.54+.49*e(),b=g+.89;else if(s===6){let v=i<106,x=v?Ze*i/106:Ze*(i-106)/56;l=nn(x)**3,c=(13*Zt(x)-5*Zt(2*x)-2*Zt(3*x)-Zt(4*x)+2)/16,h=(v?1:.6)*(.988+.027*e()),_=v?.014:.178,f=11,p=.004,u=v?i%6===0?1:0:2,d=.022,b=1.83+.294*e()}else if(s===7){let v=Math.floor(i/33)*Ze/6+.125,x=i%33,M=x-13,S=M<10?.49:.72,T=x<13?.078+x*.076:S+.038*(M%5+1),A=x<13?0:(M%10<5?-1:1)*.046*(M%5+1);l=Zt(v)*T-nn(v)*A,c=nn(v)*T+Zt(v)*A,h=1,_=.05*T,f=6,p=.003,u=x===12||x%5===1?2:x<13?0:1,d=.026,b=1.46+.36*e()}else{let v=i*Ze/n;i%3===1?(h=.65+.12*e(),l=Zt(v),c=nn(v),u=1,_+=.2):i%3===2?(h=.34+.075*e(),u=2,_+=.32):(l=Zt(v),c=nn(v),h=1.08),f=19,d=.064}t.push({x:l*h,y:c*h,color:u,gravity:d,lifetime:b,delay:_,trail:f,snap:g,scatter:p,wobble:m,seed:e()})}return t}var S_=Ru.map((s,e)=>M_(e));function w_(s,e,t){let i=new Xe,r=new nt(new Float32Array(56e3*3),3).setUsage(Zc),a=new nt(new Float32Array(56e3*4),4).setUsage(Zc);i.setAttribute("position",r),i.setAttribute("tint",a);let o=new ot({uniforms:e,transparent:!0,depthWrite:!1,blending:Sn,vertexShader:`
      uniform float height,aspect;
      attribute vec4 tint;varying vec4 v;
      void main(){
        gl_PointSize=max(1.,height*position.z*mix(.745,1.,smoothstep(.43,1.,aspect)));
        gl_Position=vec4(2.*position.x/aspect,position.y*2.-1.,.999,1.);
        v=tint;
      }`,fragmentShader:`
      varying vec4 v;
      void main(){
        vec2 q=gl_PointCoord-.5;
        float r2=dot(q,q);
        gl_FragColor=vec4(v.rgb,v.a*(.76*exp(-24.*r2)+.32*exp(-12.*r2)));
      }`}),l=new In(i,o);l.frustumCulled=!1;let c=new Pi,h=new Ii;c.add(l);let u=new Qt(1,1,{depthBuffer:!1,minFilter:Ot,generateMipmaps:!0}),f=new et(new St(2,2),new ot({uniforms:{fire:{value:u.texture},waterline:e.waterline,aspect:e.aspect,height:e.height,skyNoise:e.skyNoise,moon:e.moon},transparent:!0,depthWrite:!1,blending:Sn,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,.999,1.);}",fragmentShader:`
      uniform sampler2D fire,skyNoise;
      uniform float waterline,aspect,height;
      uniform vec4 moon;
      varying vec2 v;
      void main(){
        float depth=waterline-v.y;
        vec3 c;
        if(depth<0.){
          vec3 stars=textureLod(fire,v,0.).rgb;
          vec3 fringe=textureLod(fire,v,1.65).rgb;
          vec3 halo=textureLod(fire,v,3.36).rgb;
          c=stars+fringe*.43+halo*.62;
          c/=1.+.21*c;
        }else{
          // Frozen capillary ripples split the reflected light into short
          // horizontal streaks. Only the light animates, never the water.
          float span=depth/moon.w;
          if(span>.142)discard;
          vec2 p=vec2(v.x*aspect*29.,log(1.+span*19.)*62.);
          float bands=textureLod(skyNoise,p/256.,0.).r;
          float sparkle=textureLod(skyNoise,(p*vec2(2.9,1.71)+17.)/256.,0.).r;
          float ripple=.71*bands+.29*sparkle;
          vec2 uv=vec2(v.x+(sparkle-.5)*.018/aspect,
            waterline+.067*moon.w+span*3.66+(ripple-.5)*.184);
          float lod=clamp(log2(height*.006),1.3,4.);
          vec3 reflection=textureLod(fire,uv,lod).rgb;
          vec3 haze=textureLod(fire,uv,lod+1.5).rgb;
          c=(reflection*1.43+haze*.65)*(.175+1.06*smoothstep(.31,.84,ripple));
          c*=smoothstep(.002,.012,span)*(1.-smoothstep(.061,.141,span));
        }
        gl_FragColor=vec4(c,1.);
      }`}));f.frustumCulled=!1,f.renderOrder=-14,s.add(f);let d=0;return{dot(b,_,g,p,m){m<.007||d===56e3||(r.setXYZ(d,b,_,g),a.setXYZW(d++,p[0],p[1],p[2],m))},flush(){if(i.setDrawRange(0,d),f.visible=d>0,d){for(let p of[r,a])p.clearUpdateRanges(),p.addUpdateRange(0,d*p.itemSize),p.needsUpdate=!0;let b=e.height.value;u.setSize(Math.round(b*e.aspect.value),b);let _=t.getRenderTarget(),g=t.shadowMap.enabled;t.shadowMap.enabled=!1,t.setRenderTarget(u),t.render(c,h),t.setRenderTarget(_),t.shadowMap.enabled=g}d=0}}}function wp(s,e,t,n=!1){let{dot:i,flush:r}=w_(s,e,t),a=Mp(e),o=[1,.96,.82],l=[.38,.78,1],c=[1,.46,.117],h=[],u=0,f=-100;function d(m,v,x,M=!1,S=!1){if(x===null){a.reset(),h.length=0,u=0,f=-100,b=null,e.wake.value.set(0,-100);return}if(!M&&!n){a.aim(m,v,x);return}M&&(f=x);let T=ls(e,m);h.push({a:T,y:Math.max(.586,Math.min(.889,1-v)),born:x+(S?0:.42),mode:M?5:u++%6,ignited:S}),h.length>6&&h.shift()}let b=null;d.shore=(m,v)=>{let x=ls(e,m);b={a:x,start:v,inwards:m>.5?-1:1},e.wake.value.set(x,v)};function _(m,v,x,M,S,T,A){if(x<-.66||x>3.55)return;let w=Gr(e,m);if(Math.abs(w)>.5*e.aspect.value+M*1.6)return;let y=e.moon.value,R=w+A,I=T+.032*e.pitch.value,D=y.z+M*1.18,U=Math.abs(y.x-R),N=U<D?Math.min(I,y.y-Math.sqrt(D*D-U*U)):I;g(v,R,N,x,M,S,!1,w);let O=S*(.81*Wr(-Math.abs(x-.06)*5)+.47*Yn(x,-.09,.18)*(1-Yn(x,.32,1.81))),H=Ru[v][0],z=e.shoreGlow.value;O>Math.max(z.x,z.y,z.z)&&z.set(H[0]*O,H[1]*O,H[2]*O,m)}function g(m,v,x,M,S,T,A=!1,w=v+(v<0?1:-1)*.34*S,y=0){if(M<-.62||M>3.55)return;let R=y_[y]||Ru[m];if(!A&&M<.34)for(let U=0;U<73;U++){let N=U/72,O=M-N*.327;if(O<-.61||O>0)continue;let H=-O/.61,z=v+(w-v)*H+S*(.017*nn(H*16)+N*.068*nn(U*47)),K=x-(x-e.waterline.value-.011)*H*(.36+.64*H);i(z,K,U===0?.011:.0044,c,T*(1-N)*(.48+.47*Zt(U*28.7))*1.32),U===0&&(i(z,K,.029,c,.36*T),i(z,K,.008,o,1.5*T))}if(M<0)return;i(v,x,S*(.91+M*.39),R[0],T*.285*Wr(-M*4.3)),i(v,x,.041+M*.052,o,T*1.07*Wr(-M*10));let I=T*Yn(M,0,.125),D=S_[m];for(let U=0;U<D.length;U++){let N=D[U],O=M-N.delay;if(O<0||O>N.lifetime+.28)continue;let H=R[N.color],z=m===0?.932:m>=6?.182:m===1?.264:m===3?.679:.513,K=1-Yn(O,N.lifetime*.36,N.lifetime+.19),Z=I*K*(.77+.27*N.seed);if(Z<.004)continue;let le=H;for(let me=0;me<N.trail;me++){let he=me/N.trail,De=O-he*z;if(De<0||De>N.lifetime||N.snap&&De>N.snap)continue;let Ce=1-Wr(-2.76*De),X=N.scatter*he*nn(U+De*17+me*2),J=v+S*(Ce*N.x+.044*De*De+X+.009*nn(De*5+N.wobble)),be=x+S*(Ce*N.y-N.gravity*De*De*2.23-X*.53),Ie=.737+.263*nn(N.wobble*8+De*16+me),de=me===0&&U%9===0?o:le,ze=me===0?1.86:me===1?.84:.537*(1-he)*(1-he*.89);i(J,be,me===0?.0055+.0013*N.seed:.0043-.0015*he,de,ze*Z*Ie*Yn(De,0,.08)),me===0&&U%4===0&&i(J,be,.018,H,Z*.168)}if(N.snap&&O>N.snap){let me=O-N.snap,he=1-Wr(-2.76*N.snap),De=he*N.x+.044*N.snap*N.snap,Ce=he*N.y-N.gravity*N.snap*N.snap*2.23;for(let X=0;X<8;X++){let J=me-.016*X;if(J<0)continue;let be=X*2.4+N.wobble,Ie=.19*(1-Wr(-5*J)),de=I*(1-Yn(J,.11,.69))*(.71+.4*Zt(21*J+U));i(v+S*(De+Zt(be)*Ie),x+S*(Ce+nn(be)*Ie-.15*J*J),.0054,X%3?R[1]:R[2],de)}}}}function p(m,v){let x=v?1.37:1.61,M=m/x;if(M<0||M>1.78)return;let S=e.aspect.value,T=v?.77:1.16,A=v?.0033:.008,w=v===1?.08:v===2?-.18:0,y=v===1?1.021:v===2?.983:.968,R=(v===2?.21:v===1?.282:.372)*Math.min(1,S*.86),I=v?222:610,D=v?.52:1;for(let U=0;U<I;U++){let N=U/I,O=M-.69*N;if(O<0||O>1.02)continue;let H=S*(w+T*(.5-O)),z=y-R*(.77*O+.23*O*O),K=(1-Yn(O,.78,1.02))*Yn(O,.005,.138),Z=.0039*N*N*Zt(N*33-m),le=(1-N)**2*K*D;if(i(H,z+Z,A*(1-.85*N),N<.067?o:l,1.2*le),i(H,z+Z,A*(4.6-3.35*N),l,.119*le),U%3===0){let he=Math.sin(833.19*U)*N*(v?.017:.044)-.031*N*N;i(H+.013*N*Zt(U*7),z+he,.0026+.0022*(1-N),U%9?l:o,(1-N)*K*D*(.64+.43*nn(m*27+U)))}if(!U){i(H,z,.114*D,l,.93*K),i(H,z,.041*D,o,1.97*K),i(H,z,.014*D,o,2.1*K);for(let me=1;me<21;me++)for(let he of[-1,1])i(H+he*me*47e-5*D,z+he*me*.00167*D,.0038,o,(1-me/21)**2*K)}}}return d.draw=()=>{let m=e.aspect.value,v=e.time.value,x=e.clock.value,M=x-f,S=Math.min(1,m*.987),T=Yn(m,.69,1.39),A=M<0?1:Yn(M,3.27,4.2);e.shoreGlow.value.set(0,0,0,0);let w=b?x-b.start:1/0;if(w>5&&(b=null),n&&A>.005){let y=Math.floor((v+1.58)/4.16),R=A*(1-Yn(w,0,.41)+Yn(w,3.55,4.64));for(let I=y-1;I<=y;I++){let D=Sp(49106+I*283533142),U=I%2?1:-1,N=xp(e,U,(D()-.5)*.023),O=(U<0?.688:.747)+D()*.04+.041*(1-T),H=(U<0?.092:.119)+.024*D();_(N,[2,4,3,0,1,5][(I%6+6)%6],v+.93-I*4.16,H*S,.763*R,O,-U*.018*S)}}if(b&&A>.005){let{a:y,inwards:R}=b,I=Math.min(1,m);_(y,0,w-.68,.104*I,A*1.04,.729,.029*I*R),_(y,2,w-1.38,.075*I,A*.88,.803,.103*I*R)}for(let y=h.length-1;y>=0;y--){let R=h[y],I=x-R.born;if(I>3.55){h.splice(y,1);continue}let D=Gr(e,R.a);Math.abs(D)>m*.5+.29||g(R.mode,D,R.y,I,.147*Math.min(1,m*1.3),1.135,R.ignited)}a.draw(x,g,.42+.58*A),M>.84&&M<5&&(p(M-.91,0),p(M-1.58,1),p(M-2.02,2)),r()},d.show=a,d}function Tp(s,e,t){let n=Rt(s),i=xi(n,0,0,0,1);Ct(n,0,0,.1,4.8,16759620,.92);let r=170,a=new Float32Array(r*3),o=new Xe;o.setAttribute("position",new nt(a,3));let l=new ot({transparent:!0,blending:Sn,depthWrite:!1,depthTest:!1,uniforms:{px:{value:1}},vertexShader:`uniform float px; varying float alpha;
    void main(){alpha=position.z;gl_Position=vec4(position.xy*2.-1.,0.,1.);
      gl_PointSize=max(1.,px*alpha*(gl_VertexID%11==0?1.9:1.));}`,fragmentShader:`varying float alpha;void main(){vec2 p=gl_PointCoord-.5;
      gl_FragColor=vec4(1.,.72,.27,alpha*exp(-14.*dot(p,p)));}`}),c=new In(o,l);c.frustumCulled=!1,c.renderOrder=22,s.add(c),n.traverse(m=>{m.material&&(m.material.depthTest=!1,m.material.depthWrite=!1,m.material.transparent=!0,m.renderOrder=23)});let h=-100,u=!0,f=1,d=new ae,b=new ae,_=new ae,g=ye();function p(m){let v=m*m*(3-2*m);_.lerpVectors(d,b,v),_.x+=f*Math.sin(m*Math.PI)*.124*Math.min(1,1/e.aspect),_.y+=.063*Math.sin(m*Ze)}return(m,v)=>{let x=m.clock-m.launch,M=1.28;if(m.launch!==h&&(h=m.launch,u=h<0,u||(m.present.getWorldPosition(g).project(e),d.set(.5+.5*g.x,.5+.5*g.y),f=d.x>.5?1:-1,b.set(e.aspect>1.18?f<0?.236:.764:.5,e.aspect>1.18?.69:.787))),!u&&x>=M&&(u=!0,t(b.x,1-b.y,m.launch+M,!0,!0),m.flash=m.clock),n.visible=x>=0&&x<M,c.visible=x>=0&&x<M+.65,!c.visible)return;let S=x/M;if(n.visible){p(S),n.position.set(_.x*2-1,_.y*2-1,.4).unproject(e),n.quaternion.copy(e.quaternion),i.rotation.z=.145+Ze*S,i.rotation.y=.42*Math.sin(Ze*S);let T=2*n.position.distanceTo(e.position)*Math.tan(e.fov*Math.PI/360);n.scale.setScalar(T*Math.min(1,e.aspect)*.029*(1+.16*Math.sin(Math.PI*S))*(1-He.smoothstep(S,.89,1)))}l.uniforms.px.value=Math.min(v,v*e.aspect)*.011;for(let T=0;T<r;T++){let A=(T+.5)/r,w=S-A*.48,y=Math.sin(T*777.37);p(Math.min(1,Math.max(0,w))),a[T*3]=_.x+.043*y*A/e.aspect,a[T*3+1]=_.y+.042*Math.cos(T*49.2)*A-.064*A*A,a[T*3+2]=w<0||w>1?0:(1-A)*(.72+.28*Math.sin(54*S+T))}o.attributes.position.needsUpdate=!0}}var T_="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,.5,1.);}";function Ap(s,e){let t=new et(new St(2,2),new ot({depthTest:!1,depthWrite:!1,uniforms:s,vertexShader:T_,fragmentShader:"varying vec2 v;uniform sampler2D original;uniform vec2 pixel;"+e}));return t.frustumCulled=!1,t}function Ep(s,e){let t={...e,pixel:{value:new ae},original:{value:null},small:{value:null}},n=new Qt(1,1,{depthBuffer:!1,minFilter:Ot,generateMipmaps:!0}),i=new Ii,r=Ap(t,`
  void main(){
    vec2 d=pixel*.997;
    gl_FragColor=(texture2D(original,v-d)+texture2D(original,v+d)+texture2D(original,v+d*vec2(-1,1))+texture2D(original,v+d*vec2(1,-1)))*.25;
  }`),a=Ap(t,`

  uniform sampler2D small;uniform float aspect;
  void main(){
    vec2 p=(v-.5)*vec2(aspect,1.);
    vec3 base=texture2D(original,v).rgb;
    vec3 mid=textureLod(small,v,1.5).rgb;
    vec3 soft=textureLod(small,v,3.2).rgb;
    vec3 col=base+(max(mid-.56,vec3(0.))*.15+max(soft-.51,vec3(0.))*.09)*(1.-base*.72);
    float dist=length(p);
    col=mix(col,vec3(dot(col,vec3(.25,.58,.17))),.084)*vec3(.924,.984,1.052);
    col*=1.-.139*smoothstep(.45,1.09,dist);

    gl_FragColor=vec4(col,1.);
  }`);function o(c,h){t.original.value?.dispose();let u=new Rs(c,h);u.minFilter=u.magFilter=Mt,t.original.value=u,t.pixel.value.set(1/c,1/h),n.setSize(Math.ceil(c/4),Math.ceil(h/4)),t.small.value=n.texture}function l(){s.copyFramebufferToTexture(t.original.value),s.setRenderTarget(n),s.render(r,i),s.setRenderTarget(null),s.render(a,i)}return{resize:o,draw:l}}var Xr=class{constructor(){so(this,"positions",[]);so(this,"colors",[]);so(this,"normals",[])}twig(e,t,n,i,r,a=0){let o=t.clone().sub(e).normalize(),l=ye(o.z,0,-o.x).normalize(),c=l.clone().cross(o).negate(),h=new ce(r),u=new ce,f=ye(),d=ye(),b=ye(),_=ye(),g=ye();for(let p=0;p<i;p++){let m=p/i;f.lerpVectors(e,t,m);let v=p*2.4+a;d.copy(l).multiplyScalar(Math.cos(v)).addScaledVector(c,Math.sin(v)),b.copy(d).addScaledVector(o,-.5).normalize(),_.copy(f).addScaledVector(o,Ae(.35,1.15)*n).addScaledVector(d,(1-m*.65)*Ae(.6,1.3)*n),g.crossVectors(o,d).multiplyScalar(.125*n),u.copy(h).multiplyScalar(Ae(.55,1.55)*(1+m*.5)),this.positions.push(f.x+g.x,f.y+g.y,f.z+g.z,_.x,_.y,_.z,f.x-g.x,f.y-g.y,f.z-g.z),this.normals.push(b.x,b.y,b.z,b.x,b.y,b.z,b.x,b.y,b.z),this.colors.push(u.r,u.g,u.b,u.r*1.75,u.g*1.75,u.b*1.75,u.r,u.g,u.b)}}finish(e){let t=new Xe;for(let[i,r]of[["position",this.positions],["normal",this.normals],["color",this.colors]])t.setAttribute(i,new Ue(r,3));let n=ht(e,t,new Ps({vertexColors:!0,side:lt}));n.receiveShadow=!0,this.positions=[],this.colors=[],this.normals=[]}};function Cu(s,e,t,n,i,r,a,o,l,c){let h=l?13:8,u=a/2.52;e.bar(ye(n,i-.09,r),ye(n,i+a,r),.071*u,5452073,Et,!0);let f=(m,v,x)=>ye(n+Math.sin(m)*v,i+x,r+Math.cos(m)*v),d=[804149,1394737,476214,2182967,997166];for(let m=0;m<h;m++){let v=m/h,x=a*(.1+.9*v),M=o*(1-.917*v),S=Math.floor((l?17:10)*(1-v*.66));for(let T=0;T<S;T++){let A=Ze*(T+Ae(-.22,.22))/S+m*1.21,w=M*Ae(.77,1.06),y=u*Ae(-.055,.064),R=f(A,w,x+y+.05*u),I=f(A,.006,x+.079*u);e.bar(I,R,u*(l?.034:.061),1521958,Et,!0),t.twig(I,R,.085*u*(l?1:1.47),l?62:30,zi(d));let D=l?7:5;for(let U=0;U<D;U++){let N=U/D,O=f(A,w*(N*.8+.06),x+(.072-.11*N)*u+N*y);for(let H of[1,-1]){let z=(l?1:1.44)*(1-N*.58)*Ae(.15,.31)*u*(1-.52*v*v),K=O.clone().add(ye(Math.sin(A+H*.76)*z,u*Ae(.01,.109),Math.cos(A+H*.76)*z));t.twig(O,K,u*Ae(.041,.074)*(l?1:1.69),l?33:16,zi(d)),U%2===0&&e.bar(O,K,.024*u,1654315,Et,!0)}}if(Ae()<.79){let U=Ae(.19,.6);for(let N=0;N<5;N++){let O=U+(1-U)*(N/5),H=u*(l?1:1.2)*(1-.43*O)*Ae(.057,.14)*(1-.32*v*v),z=f(A,w*O,x+(.131-.148*O+.124*O*O)*u+O*y+Ae(-.016,.018)*u);e.oval(z.x,z.y,z.z,H,H*Ae(.277,.5),H*1.66,16513791,kt,[.09,A,0])}}}}if(!l)return;let b=[];for(let m=0;m<=280;m++){let v=m/280,x=Ze*4.7*v+.7,M=f(x,o*(1.02-.92*v),.233+v*2.09+Math.cos(5*x)*.029);if(b.push(M),m%2===0){e.bead(M.x,M.y,M.z,.0135,16772244,Ln);let S=Ct(s,M.x,M.y,M.z+.008,Ae(.149,.282),zi([16752153,16763728,16758054]),.88);c.push([S,Ae(0,Ze),Ae(1.3,3.1)])}}Hi(s,b,.006,12813093,tn,440);for(let m=0;m<10;m++){let v=m/10,x=o*(.975-.908*v),M=Math.round(12-9*v);for(let S=0;S<M;S++){let T=(S+Ae(-.15,.15))*Ze/M+m*1.86,A=.274+v*2.072+Ae(-.048,.07),w=f(T,x*Ae(.86,1.04),A),y=Ae(.046,.083)*(1-.31*v),R=zi([15074590,16125986,12060685,16750871,16765784,16761665,16721182]);e.bead(w.x,w.y,w.z,y,R,ln,!0),e.bar(w.clone().add(ye(0,y*.9,0)),w.clone().add(ye(0,y*1.32,0)),y*.27,16761687,tn),e.bead(w.x-y*.34,w.y+y*.53,w.z+y*.71,y*.13,16772046,Ln)}}for(let[m,v]of[[-.17,.73],[1.4,1.2],[-1.3,1.65],[2.6,.63],[3.7,1.47]]){let x=f(m,o*(1.104-.395*v),v),M=ye(Math.sin(m),0,Math.cos(m)),S=ye(Math.cos(m),0,-Math.sin(m));e.bar(x.clone().addScaledVector(M,-.016),x,.104,16749076),e.bar(x,x.clone().addScaledVector(M,.006),.094,16766590);let T=x.clone().addScaledVector(M,.008);e.bar(T,T.clone().addScaledVector(M,.002),.083,16549413);for(let A=0;A<9;A++){let w=Ze*A/9;e.bar(T,T.clone().addScaledVector(S,.086*Math.cos(w)).add(ye(0,Math.sin(w)*.086,0)),.004,16768400)}}for(let[m,v]of[[-.75,1.21],[.68,.51],[.31,1.77],[2.2,1.03],[-2.6,1.55]]){let x=f(m,o*(1.09-.385*v),v);xi(s,x.x,x.y,x.z,.069).rotation.y=m}for(let[m,v]of[[-.96,.57],[.7,1.4],[-.38,1.92],[2.8,1.21],[-2,.9]]){let x=f(m,o*(1.06-.37*v),v),M=x;for(let S=1;S<=19;S++){let T=Math.max(0,(S-10)*Math.PI/9),A=x.clone().add(ye(.003*S+.038*(1-Math.cos(T)),Math.min(S,10)*.016+.038*Math.sin(T),0));e.bar(M,A,.014,S%4<2?16774635:15145773,ln),M=A}}let _=i+a+.176;e.bar(ye(n,_-.26,r),ye(n,_,r),.016,15906875,tn);let g=xi(s,n,_,r,.18);return Ct(s,n,_,r+.09,.57,16749832,.87),Ct(s,n,_,r,1.22,16748582,.63),{spark:Ct(s,n,_,r+.085,.183,16772486,.9),crown:g}}var qr=7351064,$a=5317148,Iu=16758584,ul=12457761,A_=16773074,Rp=[11580104,14866377,10262180,14537153,12168113,12958652];function Qa(s,e,t,n,i,r,a,o=!1){e.box(t,n,i,r+.052,a+.052,.041,$a),e.box(t,n,i+.017,r,a,.034,16745497,Ln);for(let c of[-1,1])for(let h of[-1,1])e.box(t+c*r*.245,n+h*a*.245,i+.036,r*.42,a*.425,.009,h===-1?16763255:16769960,Ln);e.box(t,n,i+.041,.014,a,.014,qr),e.box(t,n,i+.041,r,.014,.014,qr);for(let c of[-1,1])if(e.box(t+c*(r/2+.014),n,i+.028,.028,a+.038,.051,qr),!o){e.box(t+c*(r/2+.057),n,i+.012,.05,a+.035,.024,10500123);for(let h=-1;h<=1;h++)e.box(t+c*(r/2+.057),n+h*a*.34,i+.028,.052,.011,.012,$a)}e.box(t,n-a/2-.016,i+.036,r+.105,.034,.095,qr),e.oval(t-.027,n-a/2+.002,i+.07,r*.61,.015,.032,16774637),e.box(t,n+a/2+.012,i+.036,r+.077,.028,.068,qr),e.oval(t,n+a/2+.033,i+.044,r*.68,.021,.038,16777210);let l=Ct(s,t,n,i+.098,r*2.78,16751418,.65);l.scale.y*=1.36}function Cp(s){let e=Rt(s,.797,-1.128,.086);e.rotation.y=-.16;let t=new Jt(e),n=.525,i=.426;t.box(0,.349,0,n*2-.025,.699,i*2-.025,10050886,Et,null,!1);for(let m=0;m<11;m++){let v=Math.min(.52,(1.101-m*.096)*1.13),x=.05+.096*m;if(v<=0)continue;let M=Math.max(1,Math.ceil(v*9)+m%2);for(let S of[1,-1]){for(let T=0;T<M;T++){let A=v*2/M;t.box(-v+(T+.5)*A,x,S*(i-.025),A-.002,.095,Ae(.055,.07),zi(Rp))}if(!(m>6))for(let T=0;T<4+m%2;T++){let A=i*2/(4+m%2);t.box(S*(n-.024),x,-i+(T+.5)*A,Ae(.05,.068),.094,A-.005,zi(Rp))}}}for(let m of[-1,1]){t.box(m*.496,.029,0,.102,.084,.902,9458245),t.box(0,.036,m*i,1.04,.066,.062,11827029);let v=-m*.695;t.box(m*.302,.865,0,.828,.102,1.096,qr,Et,[0,0,v]),t.box(m*.302,.935,0,.839,.105,1.102,16775935,kt,[0,0,v]);for(let S=0;S<17;S++){let T=-.547+S*.068;t.oval(m*.612,.673,T,.052,Ae(.039,.061),.069,15988479,kt,[0,0,v]),t.oval(m*.302,.949,T,.418,Ae(.036,.069),.072,16251903,kt,[0,0,v]),S%2===0&&t.bar(ye(m*.608,.649,T),ye(m*.608,Ae(.51,.605),T),Ae(.008,.018),14152447,kt,!0)}for(let S=0;S<21;S++){let T=S/20;if(t.oval(m*T*.614,1.184-T*.508,.529,.06,Ae(.044,.069),.061,16776444,kt,[0,0,v]),t.oval(m*T*.614,1.19-T*.508,-.529,.064,.057,.061,16185343,kt),S%2===0){let A=1.064-T*.51;t.bead(m*T*.614,A,.545,.016,16768867,Ln),Ct(e,m*T*.614,A,.556,.118,16749844,.93)}}t.box(m*.305,.835,.532,.82,.052,.058,8989972,Et,[0,0,v]);let x=Rt(e,m*n,.007,0);x.rotation.y=m*Math.PI/2;let M=new Jt(x);Qa(x,M,0,.342,0,.222,.259),M.finish(),Qa(e,t,.31*m,.318,i+.01,.166,.204)}t.oval(0,1.185,0,.1,.079,.588,16776959),Qa(e,t,0,.803,i+.011,.144,.175,!0);let r=Rt(e,0,0,-i-.009);r.rotation.y=Math.PI;let a=new Jt(r);Qa(r,a,0,.796,0,.147,.154,!0);for(let m of[-1,1])Qa(r,a,m*.217,.316,0,.193,.266);a.finish();for(let m=0;m<6;m++){let v=.835+m*.083;t.box(.325,v,-.195,.184,.082,.194,8077360);for(let x=0;x<2;x++)t.box(.28+x*.094,v,-.102,.089,.078,.03,m%2?12085578:13997682)}t.box(.325,1.296,-.195,.231,.057,.229,$a),t.oval(.325,1.331,-.19,.148,.053,.15,16250367),t.oval(0,.366,.459,.137,.138,.035,$a,Et),t.box(0,.2,.458,.272,.367,.068,$a),t.box(0,.203,.492,.209,.355,.021,16767616,Ln);let o=Rt(e,-.106,.204,.504),l=new Jt(o);l.box(.106,0,.009,.213,.358,.019,7809815);for(let m=-2;m<=2;m++)l.box(.106+m*.04,0,.021,.037,.345,.014,m%2?9905692:11547673);l.bead(.172,-.002,.049,.018,Iu,ln),l.bead(.172,-.002,.03,.016,8142352,tn);for(let m of[-1,1])t.box(.122*m,.248,.514,.018,.394,.018,14647608),l.box(.106,m*.12,.028,.201,.018,.012,7613722),l.box(.028,m*.115,.036,.048,.012,.009,15645543,tn),l.bead(.047,m*.115,.04,.006,16763489,tn);l.finish();for(let m=0;m<22;m++){let v=m/22*Ze,x=.089*Math.cos(v),M=.492+.089*Math.sin(v);t.bead(x,M,.522,.029,zi([1333046,2318900,1063466])),m%3===0&&t.bead(x,M,.549,.014,m%2?ul:Iu,ln)}for(let m of[-1,1])t.oval(.032*m,.577,.562,.045,.024,.023,ul,Et,[0,0,m*.47]);for(let m=0;m<3;m++)t.box(0,.056-m*.027,.555+m*.079,.361+m*.056,.052,.119,8868162),t.oval(-.117,.081-m*.026,.556+m*.079,.091,.013,.063,16183791);let c=new Ds(16756577,.41,1.35,1.8);c.position.set(0,.48,1.015),e.add(c),t.finish(),Hr(s,.787,-1.091,.162,1.82,1.55,.54);let h=[],u=[];e.traverse(m=>{m.isSprite&&h.push([m,m.material.opacity]),m.isInstancedMesh&&m.material===Ln&&(m.material=Ln.clone(),u.push(m.material))});let f=Ct(e,.024,.201,.561,.916,16756043,0),d=wn(96,96,m=>{let v=m.createRadialGradient(48,48,0,48,48,47);v.addColorStop(0,"#ffffffdb"),v.addColorStop(.5,"#ffffff69"),v.addColorStop(1,"#ffffff00"),m.fillStyle=v,m.fillRect(0,0,96,96)}),b=Array.from({length:11},()=>{let m=new As(new ns({color:11782367,transparent:!0,depthWrite:!1,map:d}));return e.add(m),m.renderOrder=3,m}),_=new ce(2311831),g=new ce(16772031);function p(m,v,x){o.rotation.y=-1.45*x,f.material.opacity=x*.97,c.intensity=.294+.463*x+.053*Math.cos(m*3.187);for(let M=0;M<u.length;M++)u[M].color.lerpColors(_,g,.67+.31*x+.041*Math.sin(m*2.05+M));for(let M=0;M<h.length;M++){let[S,T]=h[M];S.material.opacity=T*(.73+.51*x+.091*Math.sin(3*m+M*1.12))}for(let M=0;M<b.length;M++){let S=(m*.277+M/b.length)%1,T=b[M];T.position.set(.325+.23*S*S+.054*S*Math.sin(v*1.76-S*8.2),1.361+S*.552,-.195+.057*S*Math.sin(9*S+m)),T.material.opacity=(.109+.21*x)*Math.sin(Math.PI*S)**1.2,T.scale.setScalar(.047+.241*S)}}return{house:e,animate:p}}function hl(s,e,t,n,i,r,a,o,l){let c=Rt(s,e,-1.101,t);c.rotation.y=l;let h=new Jt(c);h.box(0,i*.429,0,n,i*.856,r,a),h.box(0,i*.86,0,n*.963,.004,r*.936,16768373,Ln);let u=Rt(c,0,i*.94,-.5*r),f=new Jt(u);f.box(0,0,.5*r,n+.018,i*.185,r+.018,a),h.box(0,i*.425,0,n*.147,i*.86,r+.024,o,tn),f.box(0,0,.5*r,n*.147,i*.199,r+.028,o,tn),h.box(0,i*.425,0,n+.023,i*.865,r*.172,o,tn),f.box(0,0,.5*r,n+.029,i*.218,r*.172,o,tn);for(let _ of[1,-1]){let g=[ye(0,i*1.11,0),ye(_*n*.27,i*1.36,0),ye(_*n*.31,i*1.19,0),ye(0,i*1.113,0)];Hi(u,g.map(p=>p.add(ye(0,-i*.94,r*.5))),n*.029,o,tn,22)}f.bead(0,i*.211,r*.5,.029,o,tn),h.finish(),f.finish(),Hr(s,e,-1.088,t,n*1.96,r*1.9,.42);let d=Rt(c,0,i,0);xi(d,0,0,0,n*.251),Ct(d,0,0,.031,n*2.1,16757540,.98);let b=Ct(c,0,i,.084,n*2.43,16756009,0);return{g:c,w:n,h:i,d:r,animate(_){let g=He.smoothstep(_,0,.49)*(1-He.smoothstep(_,1.86,2.56));u.rotation.x=-1.931*g,d.visible=g>.05,b.material.opacity=g,d.rotation.set(0,_*3.69,.21*Math.cos(_*5)),d.position.set(.046*Math.sin(4*_),i+(.258+.043*Math.sin(_*6))*g,.033),d.scale.setScalar(g)}}}function Ip(s,e){let n=[];n.push(hl(s,-.238,.925,.401,.236,.28,14355240,Iu,.05)),n.push(hl(s,-.54,.648,.285,.319,.257,16760626,ul,-.16)),n.push(hl(s,.046,1.08,.208,.17,.206,550219,A_,-.15)),n.push(hl(s,-.107,.651,.24,.348,.24,16576727,ul,.23));for(let[i,r]of[[-1.468,2],[1.97,6],[-2.74,5]])for(let a=0;a<r;a++){let o=i+a*.273,l=1.343*Math.sin(o),c=1.343*Math.cos(o);if(e.box(l,-1.1+.181,c,.077,.39,.08,9389347,Et,[0,o,0]),e.oval(l,-1.1+.38,c,.067,.027,.069,16775679),a){let h=o-.1365;for(let u of[.123,.285])e.box(1.327*Math.sin(h),-1.1+u,1.327*Math.cos(h),.362,.043,.046,8468769,Et,[0,h,0]);e.oval(1.327*Math.sin(h),-1.1+.317,1.327*Math.cos(h),.185,.019,.038,16775679,kt,[0,h,0])}}for(let[i,r]of[[1.148,.768],[.295,.857]]){e.bar(ye(i,-1.1,r),ye(i,-1.1+.362,r),.018,2171692,ln),e.bar(ye(i,-1.1,r),ye(i,-1.1+.12,r),.05,2367789,Et,!0),e.box(i,-1.1+.376,r,.068,.112,.068,16765012,Ln);for(let a of[-1,1])for(let o of[-1,1])e.bar(ye(i+.034*a,-1.1+.32,r+.034*o),ye(i+.04*a,-1.1+.44,r+.04*o),.007,1578530);e.bar(ye(i,-1.1+.441,r),ye(i,-1.1+.51,r),.082,1381922,Et,!0),e.box(i,-1.1+.313,r,.102,.022,.101,1579047),e.oval(i,-1.1+.483,r,.057,.023,.058,16775935),Ct(s,i,-1.1+.38,r+.044,.48,16752168,1.2)}return n}function E_(){let s=wn(2048,256,(e,t,n)=>{let i=e.createImageData(t,n),r=i.data,a=new Map;function o(l,c,h){a.has(h)||a.set(h,Float32Array.from({length:h*256},()=>Ae(-1,1)));let u=a.get(h),f=Math.floor(l),d=Math.floor(c),b=(f+h)%h,_=(b+1)%h,g=(d&255)*h,p=(d+1&255)*h,m=l-f,v=c-d;return m*=m*(3-2*m),v*=v*(3-2*v),(u[g+b]*(1-m)+u[g+_]*m)*(1-v)+(u[p+b]*(1-m)+u[p+_]*m)*v}for(let l=0;l<t;l++){let c=l/t,h=c*Ze,u=5*Math.sin(7*h)+2.2*Math.cos(18*h)+1.17*Math.sin(31*h);for(let f=0;f<n;f++){let d=4*(f*t+l),b=f+u+11*o(c*12,f*.021,12)+2*o(c*37,f*.064,37),_=b+.77*o(c*105,b*.14,105),g=Math.sin(_*.54+1.4*o(c*26,_*.088,26)),p=o(c*92,_*.69,92),m=1+.155*g-.26*Math.pow(.5+.5*g,10)+.22*o(c*18,b*.125,18)+.15*p+.06*Math.sin(_*2.55)+Ae(-.053,.053);r[d]=128*m,r[d+1]=68*m+5,r[d+2]=45*m+11,r[d+3]=255}}e.putImageData(i,0,0)});return s.wrapS=xn,new wt({map:s,bumpMap:s,bumpScale:.012,specular:6503473,shininess:38})}var fl=1.496,Lu=-1.785,Pu=.135,dl=12,Pp=s=>(s+2.29)*.99;function R_(s,e){let t=[],n=[],i=[],r=[],a=[[-1,-.003,.21],[-.9,.009,.54],[-.69,.021,.99],[-.33,.038,1.34],[0,.045,1.7],[.28,.04,1.42],[.68,.023,1.1],[.91,.01,.58],[1,-.003,.24]],o=[[-1,-.004,.25],[-.84,.014,.75],[-.49,.037,1.41],[-.17,.03,1.1],[0,.022,.77],[.17,.034,1.23],[.52,.043,1.66],[.86,.016,.8],[1,-.004,.21]];for(let u=0;u<dl;u++){let f=Pu+u*Ze/dl;for(let d of[-1,1]){let b=function(_,g,p=o,m=1){let v=new _n(_.map(([M,S])=>ye(M,S,0))),x=(_.length-1)*5;for(let M=0;M<=x;M++){let S=M/x,T=v.getPoint(S),A=v.getTangent(S),w=Math.pow(Math.sin(Math.PI*S),.61),y=p===o?.02+.98*w:.29+.68*w+.27*S;for(let R=0;R<p.length;R++){let[I,D,U]=p[R],N=I*y*g,O=f+d*(T.x-A.y*N)/fl,H=Lu+T.y+A.x*N,z=fl+D*m*(.45+.55*y),K=t.length/3;if(t.push(z*Math.sin(O),H,z*Math.cos(O)),i.push(O/Ze,Pp(H)),r.push(U*1.28,U*1.63,U*1.64),M&&R){let Z=K-p.length;d===-1?n.push(Z-1,Z,K,K,K-1,Z-1):n.push(Z-1,K,Z,Z-1,K-1,K)}}}};b([[.006,-.146],[.131,-.129],[.263,-.086],[.335,.011],[.32,.098],[.252,.139],[.171,.116],[.143,.06],[.171,.009],[.232,.005],[.259,.044],[.235,.074],[.207,.058]],.035,a),b([[.015,-.136],[.045,-.055],[.033,.065],[.002,.158]],.035),b([[.042,-.115],[.105,-.027],[.097,.066]],.032),b([[.058,-.12],[.165,-.074],[.228,-.048]],.031),b([[.196,-.128],[.305,-.115],[.386,-.046]],.034),b([[.368,.007],[.367,.089],[.314,.159]],.026),b([[.046,.156],[.103,.113],[.14,.141]],.022,o,.77)}}let l=new Xe;l.setIndex(n);for(let[u,f,d]of[["position",t,3],["color",r,3],["uv",i,2]])l.setAttribute(u,new Ue(f,d));l.computeVertexNormals();let c=e.clone();c.vertexColors=!0,c.specular.set(6898739),c.shininess=25;let h=ht(s,l,c);h.castShadow=h.receiveShadow=!0}function C_(s,e,t,n){let i=Rt(s,1.542*Math.sin(e),Lu,1.542*Math.cos(e));i.rotation.y=e;let r=ht(i,new Li(.178,.194,.058,64),n);r.rotation.x=Math.PI/2;let a=new wt({color:1517883,specular:6845840,shininess:57});ht(i,new vn(.16,48,28),a,0,0,.021).scale.z=.205;for(let[d,b,_]of[[.177,.011,.032],[.151,.004,.04]])ht(i,new ss(d,b,8,64),t,0,0,_);let o=[],l=[];for(let d=0;d<16;d++){let b=_=>{let g=_%2?.042:_%4?.093:.14;return[Math.sin(_*Math.PI/8)*g,Math.cos(_*Math.PI/8)*g,.054]};o.push(0,0,.091,...b(d+1),...b(d));for(let _ of[16772020,d%2?8933412:16767622,d%2?12351282:16772527])l.push(...new ce(_).toArray())}let c=new Xe;c.setAttribute("position",new Ue(o,3)),c.setAttribute("color",new Ue(l,3)),c.computeVertexNormals();let h=ht(i,c,new wt({vertexColors:!0,shininess:50,specular:16768926})),u=new ii(new on(1,1,1),t,60),f=new ct;for(let d=0;d<60;d++){let b=d*Ze/60;f.position.set(.14*Math.sin(b),.14*Math.cos(b),.041),f.rotation.z=-b,f.scale.set(d%5?.0014:.003,d%5?.008:.019,.006),f.updateMatrix(),u.setMatrixAt(d,f.matrix)}return i.add(u),ht(i,new vn(.012,22,12),t,0,0,.087),{mount:i,rotor:h}}function Lp(s,e){let t=E_(),n=new wt({color:14855268,specular:16769709,shininess:32}),i=new wt({color:3152162,specular:7357748,shininess:26}),r=t.clone();r.color.set(9594460),r.specular.set(2365216);function a(u,f){let d=new Di(u.map(([_,g])=>new ae(_,g)),192);if(f.map)for(let _=0;_<d.attributes.uv.count;_++)d.attributes.uv.setY(_,Pp(d.attributes.position.getY(_)));let b=ht(s,d,f);return b.receiveShadow=!0,b}function o(u,f,d,b){let _=ht(s,new ss(u,d,10,192),b,0,f,0);return _.rotation.x=Math.PI/2,_}a([[.001,-2.285],[1.52,-2.285],[1.613,-2.236],[1.628,-2.219],[1.621,-2.198],[1.663,-2.177],[1.677,-2.145],[1.666,-2.115],[1.626,-2.091],[1.565,-2.064],[1.555,-2.049],[1.56,-2.03],[1.54,-2.015],[1.51,-2.006],[1.49,-1.967]],t),a([[fl,-2.003],[fl,-1.572]],r),a([[1.49,-1.602],[1.516,-1.574],[1.553,-1.559],[1.578,-1.535],[1.569,-1.514],[1.546,-1.502],[1.55,-1.476],[1.586,-1.452],[1.601,-1.419],[1.593,-1.379],[1.567,-1.348],[1.529,-1.32],[.001,-1.31]],t);for(let[u,f,d,b]of[[1.625,-2.214,.011,n],[1.637,-2.195,.012,i],[1.65,-2.105,.009,i],[1.572,-2.065,.012,n],[1.54,-2.017,.014,i],[1.514,-1.993,.012,n],[1.504,-1.96,.01,t],[1.504,-1.61,.01,t],[1.514,-1.577,.012,n],[1.559,-1.554,.009,i],[1.56,-1.497,.013,i],[1.56,-1.47,.009,n],[1.557,-1.333,.014,n],[1.527,-1.312,.012,i]])o(u,f,d,b);R_(s,t);let l=Array.from({length:4},(u,f)=>C_(s,Pu+f*Ze/4,n,i));a([[1.486,-1.339],[1.532,-1.333],[1.552,-1.32],[1.55,-1.306],[1.539,-1.298],[1.535,-1.29],[1.515,-1.288],[1.508,-1.304]],n),o(1.548,-1.303,.004,i),o(1.534,-1.293,.005,n);for(let u=0;u<dl*24;u++){let f=u*Ze/(dl*24)+Pu;for(let d of[-1.977,-1.594])e.bead(1.509*Math.sin(f),d,1.509*Math.cos(f),.0115,13605983,ln);u%24===12&&e.bead(1.51*Math.sin(f),Lu,1.51*Math.cos(f),.021,14789989,ln)}let c=a([[0,-1.313],[1.45,-1.313],[1.521,-1.297],[1.564,-1.242],[1.52,-1.165],[1.398,-1.119],[1.21,-1.098],[.34,-1.097],[0,-1.097]],kt);c.castShadow=!1;let h=new vn(1,18,10);for(let u=0;u<111;u++){let f=Ae(0,Ze),d=Ae(1.16,1.476);e.place(h,kt,16054271,d*Math.sin(f),-1.154-(d-1.13)*.147,d*Math.cos(f),Ae(.089,.214),Ae(.036,.084),Ae(.082,.157),[0,f,0])}for(let u=0;u<200;u++){let f=Ae(0,Ze);e.bead(1.543*Math.sin(f),Ae(-1.34,-1.286),1.543*Math.cos(f),Ae(.002,.014),16772814,ln)}return Hr(s,-.454,-1.087,.04,2.22,1.63,.54),Hr(s,.31,-1.085,.73,1.23,.56,.18,15114355),l}function Dp(s){let e=919335,t=()=>((e=Math.imul(e,1664525)+1013904223)>>>0)/4294967296,n=new Uint8Array(256*256);for(let f=0;f<n.length;f++)n[f]=t()*256;let i=new is(n,256,256,Dr);i.magFilter=Mt,i.minFilter=Ot,i.generateMipmaps=!0,i.wrapS=i.wrapT=xn,i.needsUpdate=!0,s.skyNoise={value:i};let r=512,a=new Float32Array(r*r),o=new Float32Array(r*r),l=new Uint8Array(r*r*4);function c(f,d){let b=Math.floor(f),_=Math.floor(d),g=f-b,p=d-_,m=b&255,v=b+1&255,x=(_&255)*256,M=(_+1&255)*256;return((n[x+m]*(1-g)+n[x+v]*g)*(1-p)+(n[M+m]*(1-g)+n[M+v]*g)*p)/255}let h=[[-.31,.43,.32,.26],[-.57,.13,.27,.41],[-.11,.15,.21,.14],[.3,.34,.19,.17],[.43,.1,.21,.18],[.74,.26,.12,.115],[.61,-.12,.13,.16],[.18,-.12,.1,.1],[-.48,-.26,.16,.157]];for(let f=0;f<r;f++)for(let d=0;d<r;d++){let b=d/r*2-1,_=f/r*2-1,g=d+f*r,p=c(d/57,f/57)*.43+c(d/19,f/19)*.29+c(d/7,f/7)*.161+t()*.119-.5,m=2;for(let[x,M,S,T]of h)m=Math.min(m,((b-x)/S)**2+((_-M)/T)**2);let v=1-He.smoothstep(m+p*2.13,.59,1.46);a[g]=.87-.29*v+p*.5,o[g]=p*(v?.93:1.51)-.51*v}for(let f=0;f<3800;f++){let d=t()*r,b=t()*r,_=1+t()**6*11,g=1.67*_;for(let p=Math.max(0,Math.floor(b-g));p<Math.min(r,b+g);p++)for(let m=Math.max(0,Math.floor(d-g));m<Math.min(r,d+g);m++){let v=Math.hypot(m-d,p-b)/_,x=m+r*p,M=Math.exp(-((v-1)**2)*27);o[x]+=_*.206*(.67*M-1.42*Math.max(0,1-v*v)),a[x]+=.103*M-.037*Math.max(0,1-v)}}for(let f=0;f<r*r;f++)l[f*4]=Math.min(255,a[f]*255),l[f*4+1]=He.clamp(128+(o[f-1]-o[f+1])*94,0,255),l[f*4+2]=He.clamp(128+(o[f-r]-o[f+r])*94,0,255),l[f*4+3]=255;let u=new is(l,r,r);u.magFilter=Mt,u.minFilter=Ot,u.generateMipmaps=!0,u.needsUpdate=!0,s.waterline={value:0},s.shoreGlow={value:new tt},s.wake={value:new ae(0,-100)},s.lunar={value:u},s.moon={value:new tt},s.phase={value:.94}}function Up(s,e){let t=s.aspect.value,n=.62+.38*He.smoothstep(t,.48,1.4),i=s.turn.value,r=s.moon.value,a=Math.atan(Math.min(.56,.312*t)*.57/n),o=Math.atan2(Math.sin(-a-i),Math.cos(-a-i));r.x=Math.abs(o)<1.48?Math.tan(o)*n/.57:10+t,r.y=.82+.035*(1-n)+.032*s.pitch.value,r.z=Math.min(.055,.074*t),r.w=n,s.waterline.value=.414+.251*(1-n)+.032*s.pitch.value,s.phase.value=He.lerp(e.lastPhase,[.94,-.05,-1.03,-2.29,2.38][e.moonIndex],He.smoothstep(e.clock-e.moon,0,1.83))}var Fp=`
varying vec2 v;
uniform float aspect,turn,pitch,phase,height;
uniform float waterline;
uniform vec3 lampTint;
uniform vec4 moon;
uniform sampler2D lunar,skyNoise;
float mist(vec2 uv){return texture2D(skyNoise,(uv+.5)/256.).r;}
float veils(vec2 p){
  mat2 r=mat2(1.62,1.20,-1.20,1.62);
  float a=mist(p)*.52;p=r*p;
  a+=.267*mist(p);p=r*p;
  return a+.14*mist(p)+.073*mist(r*p);
}
vec3 stars(vec2 pos,float freq,float threshold){
  vec2 cell=floor(pos*freq);
  float rank=hash(cell);
  vec2 center=.16+.68*vec2(hash(cell+89.),hash(cell-31.));
  vec2 d=abs(fract(pos*freq)-center);
  float r=length(d);
  float blink=.75+.15*cos(rank*3541.);
  float g=exp(-r*47.)+.127*exp(-r*11.);
  if(freq<25.)g+=.42*exp(-min(d.x,d.y)*168.-r*11.);
  vec3 frost=mix(vec3(.62,.79,1.),vec3(1.,.87,.69),pow(hash(cell+73.),3.));
  return frost*g*blink*smoothstep(threshold,1.,rank);
}
vec3 northern(float az,float y,float layer){
  float drift=layer*17.44;
  float a=az+(y-.75)*(.042+.058*sin(3.*az))+.012*layer;
  float meander=.067*sin(8.*a+.071*sin(drift))+.038*cos(18.*a-1.+layer)+.014*sin(36.*a+.39*layer);
  float fold=.009*sin(a*47.+.22*sin(drift))+.005*cos(a*78.+.39*layer);
  float road=.715+meander+fold+layer*.055;
  float h=y-road;
  float spot=.61+.23*sin(az*17.+drift*.26)+.14*cos(az*7.-drift);
  float silk=.35+.33*mist(vec2(a*123.+drift,layer*6.+drift*.22))+.27*mist(vec2(a*342.-drift,y*1.4+8.*layer));
  silk+=.17*mist(vec2(a*916.+drift,y*.9));
  float lift=.117+.105*mist(vec2(a*19.+drift*.14,drift*.34));
  float ray=exp(-max(0.,h)*1.8/lift)*smoothstep(-.023,.041,h);
  float lip=exp(-abs(h-.009)*46.)*smoothstep(-.022,.004,h);
  float air=exp(-abs(h-.046)*10.5);
  vec3 emerald=mix(vec3(.022,.463,.39),vec3(.067,.315,.492),lampTint.b);
  emerald=mix(emerald,vec3(.52,.19,.49),lampTint.b*lampTint.r*1.4);
  vec3 color=mix(emerald,vec3(.30,.157,.485),smoothstep(.056,.18,h));
  return ((color*(ray+lip*.48)+vec3(.05,.125,.133)*air)*silk*spot)
    *(1.-layer*.49);
}
vec3 moonlight(vec3 col,vec2 p){
  vec2 q=(p-moon.xy)/moon.z;
  float r=length(q);
  col+=vec3(.113,.227,.35)*exp(-r*.62)+vec3(.121,.199,.24)*exp(-max(0.,r-1.)*1.9);
  col+=vec3(.017,.025,.036)*exp(-abs(r-3.82)*2.8);
  if(r<1.094){
    vec3 tex=textureLod(lunar,q*.5+.5,clamp(log2(256./(moon.z*height)),0.,6.)).rgb;
    vec3 N=normalize(vec3(q+(.5-tex.gb)*.44,sqrt(max(0.,1.-r*r))));
    vec3 L=vec3(-sin(phase)*.946,-sin(phase)*.325,cos(phase));
    float lambert=dot(N,L),d=smoothstep(-.036,.11,lambert);
    vec3 glow=vec3(.962,.983,1.)*pow(max(lambert,0.),.24)*.937+.117;
    vec3 shade=vec3(.116,.192,.324)+vec3(.06,.078,.088)*(1.-N.z);
    vec3 disc=mix(shade,glow,d)*(.27+.893*tex.r);
    float aa=max(.008,.8/(height*moon.z));
    col=mix(col,disc,1.-smoothstep(1.-aa,1.+aa,r));
  }
  return col;
}

void main(){
  vec2 p=vec2((v.x-.5)*aspect,v.y);
  float angle=atan(.57*p.x/moon.w);
  float az=turn+angle;
  az=atan(sin(az),cos(az));
  float y=p.y-pitch*.032;
  float horizon=waterline-pitch*.032;
  vec2 plane=vec2(az*1.75,y);
  float milky=exp(-abs(y-.82-.305*cos(az*4.-.92))*9.);
  float cloud=veils(vec2(az*7.,y*5.6));
  vec3 col=mix(vec3(.013,.031,.088),vec3(.123,.298,.498),1.-smoothstep(.42,1.,y+.091*(cloud-.5)));
  col+=vec3(.118,.142,.188)*exp(-abs(y-horizon-.086)*8.);
  col+=vec3(.044,.063,.105)*(cloud-.35)*2.;
  col+=vec3(.068,.089,.135)*milky*veils(plane*vec2(29.,57.));
  col+=stars(plane,17.,.87)*1.54+stars(plane,51.,.61)*.931+stars(plane,116.,.66)*(.35+.69*milky);
  col+=(northern(az,y,0.)+northern(az+.19,y,1.))*.48;
  float atmosphericHaze=exp(-abs(y-(horizon+.061))*30.);
  col=mix(col,vec3(.105,.205,.286),atmosphericHaze*.12);
  col=moonlight(col,p);
  gl_FragColor=vec4(col+hash(gl_FragCoord.xy)*.004,1.);
}`;var Np="src/delivery/relief.webp?v=93b9e7a3c3ec";var Op="src/delivery/crags.webp?v=2540b8849321";var Du=24,I_=Math.PI*2/Du;function P_(s,e,t,n){let i=new St(1,1,t,n),r=i.attributes.position,a=i.attributes.uv;for(let o=0;o<r.count;o++){let l=a.getX(o)/Du,c=1-a.getY(o),h=He.lerp(s,e,c),u=l*Math.PI*2;r.setXYZ(o,Math.sin(u)*h,0,-Math.cos(u)*h),a.setXY(o,l,c)}return i.computeBoundingBox(),i.boundingBox.max.y=s*.28,i.boundingBox.min.y=-3,i.boundingSphere=i.boundingBox.getBoundingSphere(new Ft),i}async function Bp(s){let[e,t]=await Promise.all([Np,Op].map(async i=>{let r=new Dt(await cs(i,!0));return r.needsUpdate=!0,r}));for(let i of[e,t])i.flipY=!1,i.colorSpace=ri,i.wrapS=xn;e.minFilter=Mt,e.generateMipmaps=!1,t.anisotropy=4,[[81,58,85,64],[61,39,170,127],[43,30,170,85]].forEach(([i,r,a,o],l)=>{let c=P_(i,r,a,o),h=new ot({uniforms:{relief:{value:e},crags:{value:t},layer:{value:l},lens:{value:new L(Dn,hn,Vi)}},side:lt,vertexShader:`
        uniform sampler2D relief;
        uniform float layer;
        uniform vec3 lens;
        varying vec2 st;
        varying float altitude;
        void main(){
          float a=atan(-modelMatrix[2].x,modelMatrix[2].z);
          float u=.5+a/6.2831853+uv.x;
          vec2 address=vec2(u+.5/4080.,(layer*128.+.5+127.*uv.y)/384.);
          float height=texture2D(relief,address).r*805.8;
          float distance=length(position.xz)+lens.x;
          // Heights are stored in the units of the original cylindrical lens.
          float y=height*(.57/1480.)*distance+lens.z*(1.-distance/(lens.x+lens.y));
          altitude=y;
          st=vec2(u+.5/8160.,(layer+.008+.984*uv.y)/3.);
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position.x,y,position.z,1.);
        }`,fragmentShader:`
        uniform sampler2D crags;
        varying vec2 st;
        varying float altitude;
        void main(){
          if(altitude<0.)discard;
          vec3 rock=texture2D(crags,st,-.34).rgb;
          rock*=vec3(.84,.88,.945);
          vec3 blue=mix(vec3(.15,.273,.47),rock,.81+.19*smoothstep(.6,4.5,altitude));
          gl_FragColor=vec4(blue,1.);
        }`});for(let u=0;u<Du;u++){let f=new et(c,h);f.rotation.y=-u*I_,f.name="Alpine relief "+l+" / "+u,s.add(f)}})}var Yr=2*Math.PI,un=Math.sin,Kn=Math.cos,jr=He.smoothstep,pl=(s,e)=>[e*un(s),-e*Kn(s)],L_=(s,e)=>Math.atan2(un(s-e),Kn(s-e)),Xs=s=>hn+.135*un(s*24)+.052*Kn(s*61)+.038*un(s*104);function ml(s,e){let t=e-Xs(s),n=1+.63*jr(Math.abs(s),.62,1.18),i=.87+.225*un(s*13+1.3)+.13*Kn(s*27-.74)+.082*un(s*67),r=.02*un(83*s+2*t)+.015*un(117*s-5*t);return-.08+.188*jr(t,-.19,.17)+r+(.17+.044*un(21*s))*jr(t,.12,.91)+.243*jr(t,.94,1.83)+n*i*(.3*jr(t,1.65,3.8)+.86*jr(t,3.2,6.95))}function D_(s){let e=[],t=[];for(let i=0;i<5;i++){let r=.052+.166*i,a=.178-.027*i,o=[];for(let l=0;l<14;l++){let c=Yr*l/14+i*1.56,h=a*(l%2?.65:1)*s(.87,1.12);o.push([un(c)*h,r+(l%2?.064:0)+s(-.039,.029),Kn(c)*h])}for(let l=0;l<o.length;l++){e.push(...o[l],...o[(l+1)%o.length],0,r+.389-.027*i,0);let c=s(.79,1.21);t.push(.51*c,.57*c,.71*c,.56*c,.62*c,.75*c,1.6*c,1.43*c,1.22*c)}}for(let i=0;i<4;i++){let r=i*Yr/4,a=(i+1)*Yr/4;e.push(.021*Kn(r),-.14,.021*un(r),.021*Kn(a),-.14,.021*un(a),0,.29,0),t.push(.35,.36,.38,.35,.36,.38,.62,.62,.63)}let n=new Xe;return n.setAttribute("position",new Ue(e,3)),n.setAttribute("color",new Ue(t,3)),n.computeVertexNormals(),n}var kp=`
  uniform float clock;
  uniform vec2 wake;
  uniform vec4 shoreGlow;
  float gap(float a){return abs(atan(sin(a),cos(a)));}
  float lightUp(float az){
    float d=gap(az-wake.x);
    float k=clock-wake.y-d*3.63;
    return smoothstep(0.,.42,k)*(1.-smoothstep(1.34,3.9,k))*exp(-d*3.52);
  }
`;function U_(s){let e={clock:s.clock,wake:s.wake,shoreGlow:s.shoreGlow};return{material:new ot({uniforms:e,vertexColors:!0,side:lt,vertexShader:`
      varying vec3 tint;
      varying vec3 wp;
      varying float lamp;
      ${kp}
      void main(){
        vec3 c=color;
        vec3 n=normal;
        vec4 p=vec4(position,1.);
        #ifdef USE_INSTANCING
          p=instanceMatrix*p;
          mat3 m=mat3(instanceMatrix);
          n/=vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2]));
          n=normalize(m*n);
          c*=instanceColor;
        #endif
        wp=p.xyz;
        vec3 radial=normalize(vec3(-wp.x,.0001,-wp.z));
        vec3 west=vec3(-radial.z,0.,radial.x);
        float side=dot(west,n);
        float illumination=clamp(.47*side+.85*n.y+.24*dot(n,radial),-.45,1.);
        float az=atan(wp.x,-wp.z);
        lamp=step(.798,c.r)*step(.39,c.g);
        vec3 dry=c*(.72+.46*illumination);
        float lit=lightUp(az);
        tint=mix(dry,c*(.989+lit*.67),lamp);
        tint+=vec3(.143,.061,.022)*lit*exp(-max(0.,wp.y)*1.42);
        tint+=shoreGlow.rgb*exp(-gap(az-shoreGlow.a)*10.)*.116;
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,fragmentShader:`
      varying vec3 tint;
      varying vec3 wp;
      varying float lamp;
      void main(){
        if(wp.y<-.002)discard;
        float fog=smoothstep(26.,34.,length(wp.xz))*.41;
        vec3 col=mix(tint,vec3(.255,.417,.626),fog*(1.-lamp));
        gl_FragColor=vec4(col,1.);
      }`}),uniforms:e}}function F_(s,e){let n=[-.3,.024,.126,.31,.67,.93,1.24,1.66,1.96,2.38,2.97,3.82,4.94,6.8,9.4,12.8],i=new St(1,1,2048,n.length-1),r=i.attributes.position,a=new ce,o=new Float32Array(3*r.count);for(let h=0;h<r.count;h++){let u=(h%2049/2048-.5)*Yr,f=n[Math.floor(h/2049)],d=Xs(u)+f,[b,_]=pl(u,d),g=f<.09?2044748:f<.33?7507900:f<2.01?4942226:f<3.22?2113120:1782869;a.setHex(g,Ht).multiplyScalar(.95+.069*Kn(57*u+11*f)+.06*un(231*u)),a.toArray(o,3*h),r.setXYZ(h,b,ml(u,d),_)}i.setAttribute("color",new nt(o,3)),i.computeVertexNormals();let l=i.attributes.normal;for(let h=0;h<l.count;h++)l.setXYZ(h,-l.getX(h),-l.getY(h),-l.getZ(h));let c=new et(i,e);c.name="Snow terraces",s.add(c)}function N_(){let s=new Xe,e=[-.5,0,.5,.5,0,.5,0,1,.5,-.5,0,-.5,.5,0,-.5,0,1,-.5];s.setAttribute("position",new Ue(e,3)),s.setIndex([0,1,2,3,5,4,0,2,5,0,5,3,1,4,5,1,5,2]);let t=s.toNonIndexed();return t.computeVertexNormals(),t}function O_(s,e,t,n){let i=new Xe;i.setAttribute("position",new Ue(e,3));let r=new ot({uniforms:{...t,height:n.height,moon:n.moon},depthWrite:!1,transparent:!0,blending:Sn,vertexShader:`
      uniform float height;
      uniform vec4 moon;
      varying float pulse;
      ${kp}
      void main(){
        vec4 p=viewMatrix*vec4(position,1.);
        float a=atan(position.x,-position.z);
        pulse=lightUp(a);
        gl_PointSize=clamp((.604+.232*pulse)*height*moon.w/max(.1,-p.z),2.,42.);
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`
      varying float pulse;
      void main(){
        vec2 d=gl_PointCoord-.5;
        float r=dot(d,d);
        gl_FragColor=vec4(1.,.574,.195,
           (.83*exp(-r*116.)+.364*exp(-r*19.))*(.79+pulse*1.06));
      }`});s.add(new In(i,r))}function zp(s,e){let t=118231,n=(x=0,M=1)=>x+(M-x)*((t=Math.imul(t,1664525)+1013904223>>>0)/4294967296),{material:i,uniforms:r}=U_(e),a=new on,o=N_(),l=new Ra(1,1,4),c=D_(n),h=[],u=new ct,f=new ce;F_(s,i);let d=new Map;function b(x,M,S,T,A,w,y,R,I=0,D=0){let U=x.id+":"+Math.floor(Math.atan2(M,-T)*16/Math.PI);d.has(U)||d.set(U,{shape:x,matrices:[],colors:[]});let{matrices:N,colors:O}=d.get(U);u.rotation.set(0,I,D,"YXZ"),u.position.set(M,S,T),u.scale.set(A,w,y),u.updateMatrix(),N.push(...u.matrix.elements),O.push(...f.setHex(R,Ht).toArray())}function _(x,M,S,T){let[A,w]=pl(x,M),y=S*n(.74,1.21);b(c,A,ml(x,M)-.037,w,y,S,y,T,n(0,Yr))}for(let[x,M,S,T,A]of[[6.54,2048,.39,1.01,1783899],[4.34,1670,.45,1.04,1125706],[2.91,1330,.36,.97,1323853],[2.26,937,.27,.71,1717841],[1.14,931,.28,.92,1389905],[.49,554,.26,.743,1587031]])for(let w=0;w<M;w++){let y=(w+n())*Yr/M-Math.PI;if(x<2&&Vr.some(D=>Math.abs(L_(y,D.center))<D.radius+.004))continue;let R=.82+.18*un(y*39+x)+.22*Kn(73*y+1.25*x);if(x<1.6&&n()>R+.135)continue;let I=Xs(y)+.116+x*n(.54,1.28);_(y,I,n(S,T)*(.93+.18*un(51*y+x)+.095*Kn(31*y)),A)}function g(x,M,S=-x){let[T,A]=pl(x,M),w=ml(x,M)-.021,y=Kn(S),R=un(S),I=(N,O,H)=>[T+N*y+H*R,w+O,A-N*R+H*y];return{block:(N,O,H,z,K,Z,le,me=0,he=a,De=0)=>b(he,...I(N,O,H),z,K,Z,le,S+De,me),glow:(N,O,H)=>h.push(...I(N,O,H))}}function p(x,M,S,T){let{block:A,glow:w}=g(x,M,-x+n(-.69,.734)),y=S*n(.82,1.17),R=n(.41,.56)*S,I=R*T,D=S*n(.282,.488),U=[7824998,5594482,6772580,7964052,7822933,5332079][Math.floor(n(0,6))];A(0,I*.5-.076,0,S,I+.152,y,U),A(0,I,0,S,D,y,U,0,o);let N=Math.atan2(D,S*.5);for(let H of[-1,1]){let z=-H*N,K=S*.61/Kn(N);A(H*.282*S,I+.442*D,0,K,.076*S,1.212*y,2831435,z),A(H*.282*S,I+.521*D,0,K,.095*S,1.228*y,8758480,z),A(H*.456*S,I*.49,y*.507,S*.045,I,.032,2962759)}let O=()=>n()<.52?16757326:16766604;for(let H=0;H<T;H++){let z=(.53+H)*R;for(let K of[-1,1]){let Z=K*.277*S;A(Z,z,.514*y,S*.216,S*.244,.025,2434871),n()>.22&&(A(Z,z,.539*y,S*.136,S*.176,.024,O()),A(Z,z,.566*y,.011,S*.189,.012,5322550),w(Z,z,.589*y)),n()>.32&&(A(K*.51*S,z,.13*y,.025,.197*S,.152*y,O()),w(K*.554*S,z,.13*y))}H&&A(0,H*R,y*.548,1.04*S,.029,.111*y,2763322)}A(0,.153*S,.518*y,.15*S,.306*S,.028,3353915),n()>.42&&(A(0,I+.298*D,y*.523,S*.121,S*.112,.025,O()),w(0,I+.298*D,y*.58)),n()>.23&&(A(.262*S,I+.718*D,-y*.261,.117*S,.78*D,.156*S,5259851),A(.262*S,I+1.12*D,-y*.261,.155*S,.061*S,.188*S,10467546))}function m(x,M){let{block:S,glow:T}=g(x,M,-x-.24);S(0,.421,0,.286,1.04,.302,9999770),S(0,.732,0,.336,.048,.346,3747650),S(0,.96,0,.356,.075,.36,9677514),S(0,1.222,0,.246,.539,.246,6520228,0,l,Math.PI*.25),S(0,1.48,0,.018,.19,.018,16305015),S(0,1.546,0,.092,.022,.022,16767621),T(0,1.56,0),S(0,.566,.162,.119,.125,.029,16767623),T(0,.566,.211);for(let A of[-1,1])S(.063*A,.854,.16,.045,.126,.024,16760937),S(A*.153,.854,.04,.019,.119,.048,16763506),T(.063*A,.854,.19)}function v(x){let[M,S]=pl(x,Xs(x)+.15),{block:T,glow:A}=g(x,Xs(x)+.15),w=.061-ml(x,Math.hypot(M,S));T(0,w,.273,.237,.045,.73,6642527);for(let y of[-1,1])T(.1*y,w-.037,.548,.03,.189,.03,3419707),T(.1*y,w+.054,.55,.042,.018,.046,9282493);T(.087,w+.106,.113,.019,.237,.019,1645874),T(.087,w+.238,.113,.045,.063,.045,16762709),A(.087,w+.238,.157)}for(let{center:x,radius:M,top:S}of Vr){let T=M*hn*2,A=S>.048?3:S>.037?2:1;for(let y=A-1;y>=0;y--){let R=T*(1-y*.174),I=Math.max(2,Math.round(R/.657)),D=R/I;for(let U=0;U<I;U++){let N=(U+.5-I*.5)*D,O=x+(N+n(-.048,.048))/hn,H=Xs(O)+.407+y*.712+n(-.128,.177);if(S>.08&&y===1&&U===Math.floor(I/2)){m(O,H);continue}p(O,H,Math.min(.51,D*n(.54,.805)),(y===1?n()>.32:n()<.26)?2:1),n()<.79&&_(O+.51*D/hn,H-.142,n(.241,.643),2376546)}}T>1.68&&v(x-M*.59);let w=Math.floor(T/.558);for(let y=0;y<w;y++){let R=x+M*((y+.5)*2/w-1),{block:I,glow:D}=g(R,Xs(R)+.155);I(0,.045,0,.021,.148,.021,2303797),I(0,.124,0,.041,.047,.038,16762981),D(0,.124,.034)}}for(let{shape:x,matrices:M,colors:S}of d.values()){let T=new ii(x,i,M.length/16);T.instanceMatrix.array.set(M),T.instanceColor=new Gn(new Float32Array(S),3),s.add(T)}O_(s,h,r,e)}function B_(s,e,t,n){let i=new ot({uniforms:{...s,mirror:{value:e.texture},midline:t,size:n},vertexShader:`
      varying vec3 point;
      void main(){
        point=position;
        gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec3 point;
      uniform sampler2D mirror,skyNoise;
      uniform float midline,waterline,aspect;
      uniform vec2 size;
      uniform vec4 moon,shoreGlow;
      float noise2d(vec2 p){return texture2D(skyNoise,(p+.5)/256.).r;}
      void main(){
        vec2 uv=gl_FragCoord.xy/size;
        float r=length(point.xz);
        float az=atan(point.x,-point.z);
        float d=max(.0,(waterline-uv.y)/moon.w);
        // Ripples are anchored to the water surface. Their displacement has
        // no time component, even during a foreground snow shower.
        float depth=max(0.,(1./(r+${Dn})-1./${Dn+hn})*${(Vi/.57).toFixed(5)});
        vec2 field=vec2(az*47.,log(1.+depth*21.)*23.);
        float wave=noise2d(field*vec2(.59,.264));
        float bands=noise2d(field*vec2(1.14,1.06)+wave*.61);
        float flecks=noise2d(field*vec2(3.44,2.86)+bands*.68);
        float shimmer=.55*bands+.45*flecks;
        float spread=1.-exp(-d*27.);
        vec2 delta=vec2((shimmer-.5)*(.0012+.0034*spread)/aspect,
          (.19*wave+.81*bands-.50)*(.0019+.029*spread));
        vec2 coord=vec2(uv.x,2.*midline-uv.y);
        vec3 view=texture2D(mirror,coord+delta,-.13).rgb;
        vec3 light=texture2D(mirror,coord+delta*vec2(.81,1.38),.96).rgb;
        vec3 water=mix(vec3(.035,.097,.177),vec3(.179,.342,.544),spread);
        vec3 col=mix(water,view*vec3(.82,.882,.966),.65-.49*spread);
        float gold=max(light.r-light.b*.93,0.);
        col+=vec3(1.,.547,.164)*gold*(.31+smoothstep(.36,.74,shimmer));
        col+=vec3(.045,.072,.106)*(wave-.44)+vec3(.087,.138,.174)*pow(bands,5.);
        float moonpath=exp(-abs((uv.x-.5)*aspect-moon.x)*12.);
        col+=vec3(.355,.494,.637)*moonpath*pow(shimmer,3.)*(.65+.38*flecks);
        col+=shoreGlow.rgb*exp(-abs(az-shoreGlow.w)*21.)*pow(shimmer,3.)*.89;
        float inlet=.007*sin(az*21.)+.004*cos(az*42.+1.)+.012*(noise2d(point.xz*.6)-.5);
        float frost=smoothstep(.052,.15,d+inlet);
        col=mix(col,vec3(.422,.624,.837),frost);
        gl_FragColor=vec4(col,1.);
      }`}),r=new Ea(hn+3,144);return r.rotateX(-Math.PI/2),new et(r,i)}function Hp(s,e,t,n){let i=new Pi,r=new Lt(30,1,.25,135),a=new Qt(1,1,{samples:Math.min(4,n.capabilities.maxSamples)}),o=new Qt(1,1,{minFilter:Ot,generateMipmaps:!0}),l={value:0},c={value:new ae},h=B_(t,o,l,c);i.add(h,e);let u=new vr(256,{generateMipmaps:!0,minFilter:Ot});t.alpineMirror={value:u.texture};let f=new _r(.25,135,u);f.position.y=Vi,zp(i,t),t.horizonReady=Bp(i);let d=new et(new St(2,2),new ot({depthWrite:!1,depthTest:!1,uniforms:{view:{value:a.texture},aspect:t.aspect,flare:t.flare},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`
      varying vec2 v;
      uniform sampler2D view;
      uniform float aspect,flare;
      void main(){
        vec2 p=vec2((v.x-.5)*aspect,v.y);
        vec3 c=texture2D(view,v).rgb;
        c+=vec3(.216,.109,.07)*flare*exp(-dot(p-vec2(-.29,.29),p-vec2(-.29,.29))*7.);
        gl_FragColor=vec4(c*(1.-.223*smoothstep(.45,1.24,length(p-vec2(0.,.49)))),1.);
      }`}));d.frustumCulled=!1,d.renderOrder=-100,s.add(d);let b;return()=>{let _=t.height.value,g=t.aspect.value,p=Math.round(_*g),m=t.turn.value,v=t.shoreGlow.value,x=t.lampTint.value,M=t.wake.value,S=t.clock.value-M.y,T=[p,_,m,t.pitch.value,t.phase.value,x.r,x.g,x.b,v.x,v.y,v.z,v.w,S>=0&&S<6.8?S:-1,M.x];if(b&&T.every((R,I)=>R===b[I]))return;let A=n.getRenderTarget(),w=n.shadowMap.enabled;n.shadowMap.enabled=!1;let y=t.moon.value.w/.57;if(l.value=t.waterline.value+y*Vi/(Dn+hn),r.aspect=g,r.fov=2*Math.atan(.5/y)*180/Math.PI,r.rotation.y=-m,r.updateProjectionMatrix(),r.projectionMatrix.elements[9]=1-2*l.value,r.projectionMatrixInverse.copy(r.projectionMatrix).invert(),(p!==c.value.x||_!==c.value.y)&&(c.value.set(p,_),a.setSize(p,_),o.setSize(Math.ceil(p*.72),Math.ceil(_*.72))),h.visible=!1,!b){e.visible=!1;let R=n.getClearAlpha();n.setClearAlpha(0),f.update(n,i),n.setClearAlpha(R),e.visible=!0}r.position.set(-Dn*Math.sin(m),-Vi,Dn*Math.cos(m)),n.setRenderTarget(o),n.render(i,r),h.visible=!0,r.position.y=Vi,n.setRenderTarget(a),n.render(i,r),n.setRenderTarget(A),n.shadowMap.enabled=w,b=T}}var Vp=Math.PI,hs=(...s)=>new L(...s);function eo(s,e,t=0,n=0,i=0){let r=new Wt;return r.name=e,r.position.set(t,n,i),s.add(r),r}function Wi(s,e,t=0,n=96,i=10){return new ss(s,e,i,n).rotateX(-Vp/2).translate(0,t,0)}function Un(s,e,t,n,i=n,r=i,a=32,o=20,l=null){let c=new vn(1,a,o).scale(n,i,r);return l&&c.applyMatrix4(new Ge().makeRotationFromEuler(new $t(...l))),c.translate(s,e,t)}function _i(s,e=128){return new Di(s.map(([t,n])=>new ae(t,n)),e)}function gl(s,e=5,t=24,n={}){let{axis:i,ref:r=[0,0,1],profile:a,roll:o=0}=n,l=(s.length-1)*e,c=[],h=[],u=hs(),f=hs();for(let S=0;S<=l;S++){let T=Math.min(Math.floor(S/e),s.length-2),A=S/e-T,w=s[T].map((y,R)=>{let I=s[Math.max(0,T-1)][R],D=s[T+1][R],U=s[Math.min(s.length-1,T+2)][R];return y+.5*A*(D-I+A*(2*I-5*y+4*D-U+A*(3*(y-D)+U-I)))});c.push(hs(w[0],w[1],w[2])),h.push([Math.max(w[3],6e-5),Math.max(w[4]??w[3],6e-5)])}let d=[],b=[],_=[],g=hs(),p=hs(),m=hs(...r).normalize(),v=hs(),x=new yt;for(let S=0;S<=l;S++){i?f.set(...i).normalize():f.subVectors(c[Math.min(l,S+1)],c[Math.max(0,S-1)]).normalize(),S?g.applyQuaternion(x.setFromUnitVectors(v,f)).normalize():(Math.abs(m.dot(f))>.98&&m.set(1,0,0),g.crossVectors(m,f).normalize().applyAxisAngle(f,o)),p.crossVectors(f,g).normalize(),v.copy(f);for(let T=0;T<t;T++){let A=T*Vp*2/t,w=a?a(S/l,A):1;if(u.copy(c[S]).addScaledVector(g,h[S][0]*Math.cos(A)*w).addScaledVector(p,h[S][1]*Math.sin(A)*w),d.push(u.x,u.y,u.z),b.push(T/t,S/l),S===l)continue;let y=S*t+T,R=S*t+(T+1)%t;_.push(y,R,y+t,R,R+t,y+t)}}for(let S=1;S<t-1;S++){let T=l*t;_.push(0,S+1,S,T,T+S,T+S+1)}let M=new Xe;return M.setAttribute("position",new Ue(d,3)),M.setAttribute("uv",new Ue(b,2)),M.setIndex(_),M.computeVertexNormals(),M}function to(s,e,t=30,n=9,i=!1){return new Cs(new _n(s.map(r=>hs(...r)),i),t,e,n,i)}function k_(s,e){let t=s.attributes.position,n=new ce,i=new Float32Array(t.count*3);typeof e!="function"&&n.set(e);for(let r=0;r<t.count;r++)typeof e=="function"&&e(n,t.getX(r),t.getY(r),t.getZ(r),r),n.toArray(i,r*3);return s.setAttribute("color",new nt(i,3)),s}function Uu(){let s=new Map;function e(n,i,r,a=16777215){s.has(n)||s.set(n,new Map);let o=s.get(n);o.has(r)||o.set(r,[]),r.vertexColors&&k_(i,a),o.get(r).push(i)}function t(){let n=[];for(let[i,r]of s)for(let[a,o]of r){let l=o.length===1?o[0]:sl(o),c=new et(l,a);c.castShadow=c.receiveShadow=!a.transparent&&!a.isMeshBasicMaterial,c.name=i.name+" \u2022 "+a.name,i.add(c),n.push(c)}return s.clear(),n}return{place:e,finish:t}}var{sin:dn,cos:fn,PI:Xi,exp:_l}=Math,sn=15445323,Vt=16767624,us=10111005,no=1323080,z_=463646,Kr=(s,e,t)=>new wt({name:s,vertexColors:!0,specular:e,shininess:t}),_t=Kr("Burnished brass",16565610,85),qs=Kr("Midnight enamel",6915225,78),io=Kr("Chased bronze",9786668,28),bl=Kr("First snowfall",8558012,25),xl=Kr("Beeswax",4531227,16),H_=Kr("Alpine tourmaline",8323052,73),Gp=new wt({vertexColors:!0,name:"Icicles",transparent:!0,opacity:.72,depthWrite:!1,shininess:109,specular:11258111,emissive:1056817});_t.customProgramCacheKey=()=>"polishedGold";_t.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>",`
    vec3 R=reflect(-normalize(vViewPosition),normal);
    float h=R.y+.081;
    float soft=.27+.61*smoothstep(.017,.34,abs(h))+.092*sin(16.*h)+.052*sin(36.*h);
    float streak=pow(max(0.,dot(R,normalize(vec3(-.53,.45,.83)))),31.);
    float rim=pow(max(0.,dot(R,normalize(vec3(.84,.5,-.21)))),9.);
    float bar=1.-smoothstep(.018,.14,abs(R.x+.39));
    float left=1.-smoothstep(.012,.095,abs(R.x-.646));
    float edge=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),3.);
    vec3 base=diffuseColor.rgb;
    outgoingLight*=soft;
    outgoingLight+=base*(.131+.49*bar+.296*left+.184*edge);
    outgoingLight+=vec3(1.,.868,.543)*(1.09*streak+.69*rim+.101*bar+.084*left);
    #include <opaque_fragment>`)};qs.customProgramCacheKey=()=>"enamelSilver";qs.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>",`
    vec3 R=reflect(-normalize(vViewPosition),normal);
    float lit=smoothstep(.01,.16,abs(R.y+.13));
    float bar=1.-smoothstep(.017,.135,abs(R.x+.67));
    outgoingLight+=lit*vec3(.009,.021,.047)+bar*vec3(.092,.122,.169);
    #include <opaque_fragment>`)};var fs=(s,e,t)=>[dn(s)*e,t,fn(s)*e],V_=s=>_i(s,6).rotateY(Xi/6),G_=(s,e,t,n)=>s.translate(0,n,t).rotateY(e);function W_(){let s=wn(512,1024,(e,t,n)=>{let i=11615;function r(){return((i=Math.imul(i,1664525)+1013904223)>>>0)/4294967296}let a=e.createLinearGradient(0,0,t,0);for(let[c,h]of[[0,.76],[.06,.21],[.22,.051],[.8,.057],[.94,.21],[1,.74]])a.addColorStop(c,"rgba(180,227,255,"+h+")");e.fillStyle=a,e.fillRect(0,0,t,n);let o=e.createLinearGradient(0,0,0,n);for(let[c,h]of[[0,.55],[.14,.014],[.75,.009],[1,.52]])o.addColorStop(c,"rgba(201,235,255,"+h+")");e.fillStyle=o,e.fillRect(0,0,t,n);function l(c,h,u,f){e.save(),e.translate(c,h),e.rotate(f),e.lineWidth=Math.max(1.5,u*.036),e.strokeStyle="#dffbffc9",e.lineCap="round",e.beginPath();for(let d=0;d<6;d++){e.moveTo(0,0),e.lineTo(0,u);for(let b=1;b<=3;b++){let _=u*(.186+b*.154),g=u*(.27-.029*b);e.moveTo(-g,_+g),e.lineTo(0,_),e.lineTo(g,_+g)}e.rotate(Xi/3)}e.stroke(),e.restore()}l(253,271,59,.12);for(let c of[0,1])l(c?417:95,740,56,.19),l(c?374:138,849,27,.46);for(let c=0;c<4100;c++){let h=r()*t,u=r()*n;if(Math.min(h/t,1-h/t,u/n,1-u/n)>.26*r()**1.9)continue;let d=.65+2.63*r()**4;e.fillStyle="rgba(226,253,255,"+(.11+.76*r())+")",e.fillRect(h,u,d,d*1.61)}});return new wt({name:"Etched crystal",map:s,transparent:!0,depthWrite:!1,side:lt,shininess:63,specular:11324637,emissive:462876})}function Wp(s,e,t,n){let i=eo(s,"Solstice lantern",e,t,n);i.rotation.y=.025;let{place:r,finish:a}=Uu(),o=(y,R,I=qs)=>r(i,V_(y),I,R),l=(y,R,I=_t)=>r(i,_i(y,92),I,R),c=(y,R,I,D=_t,U=20)=>r(i,to(y,R,U,8),D,I);o([[.001,.005],[.327,.005],[.362,.016],[.369,.042],[.367,.054],[.35,.065],[.34,.098],[.316,.13],[.313,.171],[.332,.174],[.329,.193],[.288,.205],[0,.204]],no);for(let[y,R,I,D]of[[.371,.046,.012,sn],[.349,.084,.007,Vt],[.318,.135,.006,sn],[.334,.17,.009,us],[.333,.192,.008,Vt]])o([[y-.007,R-I],[y,R-I*.63],[y+.001,R+I*.52],[y-.007,R+I]],D,_t);l([[.001,.201],[.218,.201],[.23,.219],[.182,.222],[.165,.244],[.145,.249],[0,.246]],us);for(let[y,R,I]of[[.215,.222,.006],[.166,.246,.005]])r(i,Wi(y,I,R),_t,Vt);let h=W_(),u=new St(.277,.591),f=u.attributes.position;for(let y=0;y<4;y++)f.setX(y,f.getX(y)*(1+f.getY(y)*.17));for(let y=0;y<6;y++){let O=function(){return _i([[.023,.18],[.031,.19],[.029,.24],[.019,.26],[.015,.289],[.014,.644],[.02,.714],[.029,.738],[.029,.765],[.021,.806]],20).translate(0,0,.286).rotateY(I)},R=y*Xi/3,I=R+Xi/6,D=ht(i,u,h,...fs(R,.245,.49));D.rotation.set(.041,R,0,"YXZ"),D.renderOrder=2;let U=(H,z,K=.258)=>[H*fn(R)+K*dn(R),z,K*fn(R)-H*dn(R)],N=O();r(i,N,qs,no);for(let[H,z]of[[.206,.032],[.239,.029],[.271,.021],[.702,.022],[.74,.031],[.768,.031]])r(i,G_(Wi(z,.0042,0,28,7),I,.286,H),_t,H===.74?Vt:sn);for(let H of[-1,1])c([U(H*.139,.579),U(H*.117,.64),U(H*.062,.68),U(H*.024,.696),U(0,.728)],.0066,Vt),c([U(H*.133,.686),U(H*.099,.715),U(H*.082,.729),U(H*.074,.708),U(H*.084,.706)],.004,sn),c([U(H*.139,.322,.246),U(H*.111,.277,.246),U(H*.06,.249,.246),U(0,.239,.246)],.0049,sn);r(i,Un(...U(0,.71),.014,.021,.014,16,14),_t,16763509),r(i,Un(...U(0,.71,.271),.007,.011,.007,16,14),H_,1216412);for(let H=-3;H<=3;H++)r(i,Un(...U(.04*H,.109,.293),.006,.008,.006,12,8),_t,sn)}o([[0,.765],[.293,.765],[.319,.782],[.324,.82],[.347,.852],[.392,.878],[.398,.898],[.374,.918],[.302,.949],[.233,.994],[.169,1.09],[.096,1.113],[.001,1.113]],no);for(let[y,R,I,D]of[[.325,.795,.008,sn],[.353,.853,.012,Vt],[.398,.883,.012,sn],[.38,.912,.006,Vt]])o([[y-.009,R-I],[y,R-I*.32],[y+.003,R],[y,R+I*.61],[y-.008,R+I]],D,_t);let d=_i([[.07,1.147],[.136,1.139],[.165,1.105],[.193,1.059],[.242,1.007],[.317,.963],[.361,.947],[.372,.934],[.37,.921],[.356,.914],[.335,.913]],108),b=d.attributes.position;for(let y=0;y<b.count;y++){let R=b.getX(y),I=b.getZ(y),D=Math.hypot(R,I),U=Math.atan2(R,I),N=He.smoothstep(D,.19,.361),O=1+N*(-.034*fn(6*U)+.012*dn(23*U));b.setXYZ(y,R*O,b.getY(y)+N*(.009*dn(U*7)+.007*fn(U*17)+.003*fn(U*49)),I*O)}d.computeVertexNormals(),bl.side=lt,bl.emissive.set(5464697),r(i,d,bl,15726591);for(let y=0;y<34;y++){let R=y*2.39996,I=.347-.014*fn(6*R);if(y%3!==2&&r(i,Un(...fs(R,I,.926+.014*fn(11*R)),.025+.013*dn(R*14),.022,.036,18,9),bl,16055295),y%2===0){let D=(U,N)=>[...fs(R,I-.005,U),N];r(i,gl([D(.911,.012),D(.879,.0085),D(.833,.0054),D(.754-.052*dn(31*R),4e-4)],3,9),Gp,13499391)}}l([[.103,1.109],[.13,1.122],[.129,1.147],[.087,1.158],[.087,1.208],[.103,1.214],[.094,1.23],[.057,1.24],[0,1.244]],no,qs);for(let[y,R,I]of[[.13,1.132,.007],[.093,1.16,.007],[.088,1.204,.005],[.098,1.223,.006]])r(i,Wi(y,I,R),_t,sn);for(let y=0;y<12;y++)r(i,Un(...fs(y*Xi/6,.086,1.181),.009,.016,.009,14,8),io,z_);r(i,Un(0,1.254,0,.045,.044,.047),_t,sn);let _=eo(i,"Swivel bail",0,1.268,0),g=(y,R,I)=>Wi(y,R,0,80,12).rotateX(Xi/2).translate(0,I,0);r(_,g(.119,.013,.107),qs,no),r(_,g(.111,.0036,.107),_t,Vt);for(let y of[-1,1])r(_,Un(y*.067,.008,0,.014,.023,.015,18,14,[0,0,-y*.496]),_t,sn);let p=_i([[0,.22],[.123,.221],[.132,.239],[.131,.423],[.13,.502],[.127,.533],[.116,.537],[.102,.509],[.069,.494],[0,.491]],91),m=p.attributes.position;for(let y=0;y<m.count;y++){let R=Math.atan2(m.getX(y),m.getZ(y));m.setY(y,m.getY(y)+He.smoothstep(m.getY(y),.499,.538)*(.013*dn(4*R)+.009*fn(7*R)))}p.computeVertexNormals(),xl.emissive.set(3414022),r(i,p,xl,(y,R,I,D)=>y.set(16760423).lerp(new ce(16772545),He.smoothstep(I,.23,.51)));for(let[y,R]of[[-.21,.07],[-.88,.11],[.716,.129],[1.72,.084],[3.43,.088],[4.79,.117]]){let I=(D,U,N)=>[...fs(y,D,U),N];r(i,gl([I(.112,.527,.004),I(.13,.509,.014),I(.131,.48,.009),I(.131,.48-R*.71,.007),I(.129,.48-R,.015),I(.131,.467-R,0)],4,12),xl,16767901)}c([[0,.493,0],[.003,.53,0],[.012,.554,0]],.0063,4006169,io,12);let v=eo(i,"Flame",0,.536,0),x=new Nt({vertexColors:!0,name:"Ember"});r(v,gl([[0,0,0,.006],[0,.025,0,.035],[0,.063,0,.041],[-.007,.1,0,.029],[.003,.135,0,.018],[.016,.167,.002,.002]],6,26),x,(y,R,I,D)=>y.set(16745236).lerp(new ce(16777194),1-He.smoothstep(I,.041,.157)));for(let y of a())y.material===Gp&&(y.renderOrder=3);let M=Ct(i,0,.601,.088,.88,16760135,.94),S=Ct(i,0,.53,0,1.54,16760662,.49),T=Ct(i,0,.14,.223,1.32,16765049,.42);T.scale.y=.525;let A=new ce,w=new ce(16777194);return(y,R,I)=>{let D=Math.max(0,dn(Math.min(1,R/.76)*Xi))*_l(-R*.86),U=.93+.099*dn(y*5.1)+.051*fn(y*8.32)+.031*fn(y*19.74);A.copy(I).lerp(w,.104);for(let N of[M,S,T])N.material.color.copy(A);M.material.opacity=.474*U+.33*D,S.material.opacity=.359*U+.36*D,T.material.opacity=.42*U+.54*D,x.color.copy(I).lerp(w,.287),xl.emissive.copy(I).multiplyScalar(.28*U),v.scale.y=U+.291*D,v.rotation.z=.083*fn(y*4.41)+.05*fn(y*7.51)+.16*D,_.rotation.x=-.134+.041*dn(1.59*y)+.38*_l(-R*1.88)*dn(11*R)}}function X_(){let s=new Wt;s.name="Spun carillon";let{place:e,finish:t}=Uu();e(s,_i([[.177,-.154],[.184,-.152],[.19,-.147],[.192,-.139],[.189,-.131],[.181,-.121],[.171,-.111],[.159,-.098],[.148,-.082],[.139,-.065],[.132,-.046],[.126,-.027],[.121,-.006],[.117,.019],[.114,.039],[.113,.055],[.11,.077],[.103,.095],[.092,.111],[.078,.127],[.059,.139],[.037,.149],[.019,.152],[.004,.153]],138),_t,sn),e(s,_i([[.003,.135],[.027,.134],[.056,.126],[.077,.109],[.096,.081],[.097,.029],[.101,-.012],[.113,-.057],[.13,-.096],[.156,-.13],[.167,-.146],[.171,-.151],[.177,-.154]],136),io,(o,l,c,h)=>o.set(3216653).lerp(new ce(11361057),He.smoothstep(-c,.023,.157)));let r=[[.18,-.151,.0065,Vt],[.185,-.127,.0031,us],[.176,-.116,.003,sn],[.157,-.094,.0027,us],[.151,-.085,.0038,Vt],[.14,-.064,.0034,sn],[.118,.022,.0032,Vt],[.115,.034,.0017,us],[.114,.049,.004,Vt],[.104,.094,.0027,us],[.046,.147,.005,Vt]];for(let[o,l,c,h]of r)e(s,Wi(o,c,l,101,8),h===us?io:_t,h);e(s,_i([[.14,-.063],[.132,-.043],[.1263,-.022],[.1213,.003],[.118,.022]],104),qs,1523017);for(let o=0;o<12;o++){let l=o*Ze/12,c=(h,u)=>fs(l+h/.128,.123-u*.236+9e-4*fn(u*74),u);for(let h=0;h<6;h++){let u=Xi*h/3,f=h%3?.024:.033,d=(b,_=0)=>c(b*dn(u)+_*fn(u),-.021+b*fn(u)-_*dn(u));e(s,to([d(.001),d(f*.57),d(f)],.00181,5,6),_t,Vt);for(let b of[-1,1])e(s,to([d(f*.48),d(f*.62,b*.0036),d(f*.773,b*.0063)],.0011,4,5),_t,sn)}e(s,Un(...c(0,-.021),.0057,.0057,.0057,12,7),_t,16772272),e(s,Un(...c(.0335,-.021),.0036,.0053,.0036,12,7),_t,Vt);for(let h of[-1,1]){let u=l+h*.067;e(s,to([[0,.052],[.074,.068],[.135,.093],[.15,.107],[.113,.121],[.048,.117],[-.03,.094],[-.011,.076],[.042,.079]].map(([d,b])=>fs(u+d*h,.115-(b-.062)*.196-.017*He.smoothstep(b,.089,.12),b)),.0019,19,6),_t,Vt)}for(let h=0;h<6;h++)e(s,Un(...fs(l+h*Ze/72,.146,-.073),.003,.003,.003,10,7),_t,Vt)}e(s,Wi(.039,.0106,0,68,11).rotateX(Xi/2).translate(0,.19,0),_t,Vt);for(let[o,l]of[[.028,.155],[.024,.164]])e(s,Wi(o,.006,l,42,8),_t,sn);let a=eo(s,"Pendulum",0,.094,0);return e(a,_i([[.006,-.249],[.012,-.201],[.009,-.19],[.006,-.137],[.009,-.041],[.011,.014]],21),io,us),e(a,Un(0,-.247,0,.044,.047,.044,44,23),_t,sn),e(a,Wi(.043,.0021,-.248,45,7),_t,Vt),e(a,Un(0,-.288,0,.012,.012,.012,21,12),_t,Vt),t(),s}function Xp(s){let e=X_(),t=e.clone(!0);s.add(e,t);let n=e.getObjectByName("Pendulum"),i=t.getObjectByName("Pendulum");return e.position.set(1.869,-2.046,1.366),t.position.set(2.188,-2.011,1.327),e.scale.setScalar(1.045),t.scale.setScalar(1.101),r=>{let a=dn(16.13*r)*_l(-r*1.86),o=dn(18.17*r+.31)*_l(-r*1.39);e.rotation.set(-.59-.11*a,-.113,-.411+.59*a),t.rotation.set(-.976+.067*a,.153,.698-.601*a),e.position.y=-2.036+.159*Math.abs(a),t.position.y=-2.005+.139*Math.abs(a),n.rotation.z=.092-.61*o,i.rotation.z=-.077+.54*o,n.rotation.x=.164+.185*o,i.rotation.x=.212-.198*o}}var qp="src/quick/winter.glb?v=5ae02b06f015";var vi={shoulder:[-.56,1.36,.065],palm:[-.384,.838,.681],anchor:[-.177,1.007,.62],arm:[-.221,-.51,0],cradle:[.134,.036,-.045],axis:[-.522,.852,.018],heel:-.234,tip:1.132};var jp=He.smoothstep,Fn=(s,e,t,n,i)=>jp(s,e,t)*(1-jp(s,n,i)),Jr=(s,e,t)=>new yt().setFromEuler(new $t(s,e,t,"ZYX")).toArray();function Fu(s,e,t,n=0,i=0,r=0,a=0,o=!0){let l=s*Math.PI/3,c=(s%6+6)%6,h=Math.sin(l*2),u=Fn(c,.82,.934,.966,1.086)+Fn(c,4.55,4.64,4.68,4.83),f=e==="Wave"?Fn(t,0,.49,1.72,2.4):0,d=e==="Stretch"?Fn(t,.28,1.14,1.91,3.2):0,b=e==="Stretch"?Fn(t,0,.27,.32,.79):0,_=e==="Doze"?Fn(t,.06,1.22,4.15,5.2):0,g=e==="Doze"?Fn(t,0,.8,4.12,4.7):0,p=e==="Wish"?Fn(t,.04,.84,.9,1.36):0,m=e==="Wish"?Fn(t,.78,1.09,1.18,1.86):0,v=e==="Wish"?Fn(t,.83,1.44,2.32,3.4):0,x=o&&e==="Offer"?Fn(t,.22,.97,1.98,3.1):0,M=o&&e==="Offer"?Fn(t,0,.23,.24,.64):0,S=_*(.24+.052*Math.cos(4.6*t))+.102*M-.047*x,T=(o?-.093:.085)*f+.13*_-.128*x,A=Math.max(u*(1-f),g,d*.95,p*.98),w={Torso:{scale:[1,1+.011*h-.012*_,1]},Neck:{rotation:Jr(-.039+.021*h+.14*i+S-.235*d+.14*b+.105*p-.41*v,.029*Math.sin(l)+.26*n+.3*a-.17*v+(o?.094:-.106)*f-.18*M,.028*Math.sin(l)+T+.087*r+.056*d*Math.sin(t*3.1))},Tail:{rotation:Jr(0,.28*Math.sin(l*2)+.57*f*Math.sin(t*11),0)}};for(let y of[-1,1]){let R=y<0?"L":"R",I=y===(o?1:-1)?f:0,D=I*Fn(t,.41,.64,.87,1.1),U=Math.max(D,A);w["Lid"+R]={scale:[1,1-.91*U,1]};let N=I*Math.sin((t-.48)*9.7);if(w["Paw"+R]={rotation:Jr(-I*1.13-.17*N-1.08*d-.27*p-.54*m+.07*_,y*(.965*I+.3*N+1.21*d+.21*m-.055*p),y*(.073*I+.31*d+.053*b+.01*h))},y<0){let[O,H,z]=vi.arm,[K,Z,le]=vi.cradle;o&&(w.PawL.rotation=Jr(O-.038*f-.665*d-.191*p-.397*m+.035*_-.509*x+.028*M,H-.014*h-.395*d+.135*p+.078*m+.047*x-.071*M,z-.081*d+.012*h+.042*x));let me=Jr(K+.012*h+.255*d+.409*x+.04*_+.06*p,Z-.104*x,le+.01*h-.047*d+.048*_-.049*x+.038*f);w.Grip={rotation:new yt().fromArray(w.PawL.rotation).invert().multiply(new yt().fromArray(me)).toArray()}}w["Heel"+R]={rotation:Jr(-(.028*f+.1*d)*(.59+.41*Math.sin(t*8+y*1.6)),.055*d*y,0)}}return w}async function j_(s,e,t,n){let i=new Map,r=new Map;s.traverse(a=>{if(!a.isMesh)return;let o=a.parent.uuid+":"+a.material.uuid;i.has(o)||i.set(o,[]),i.get(o).push(a)});for(let a of i.values()){let o=a[0],l=o.material,c=o.parent,h=o.userData.name||o.name,u=ap(l.name,h);if(!r.has(l)){let p=l.name,m=/Chain|pull/.test(p),v=p.startsWith("Bakery / "),x=l.color.clone();p.includes("Honey brown")&&x.set(14123579),p.includes("Custard")&&x.set(16767075),!v&&/Espresso|Cocoa/.test(p)&&x.set(3283483);let M=new wt({color:x,map:l.map,shininess:m?36:9,specular:m?16771778:2102552});v&&(M.side=lt,l.map?(l.map.anisotropy=4,M.color.setRGB(1.2,1.01,.86)):(M.emissive.copy(x).multiplyScalar(.16),M.color.multiply(new ce(1.17,1.04,.93)),/Vanilla velour|Folded edge/.test(p)&&M.color.multiply(new ce(.85,.758,.68)),p.includes("Toasted crust")&&M.color.multiplyScalar(1.33))),(/Honey brown|Milk|Custard/.test(p)||v)&&(v||M.emissive.copy(x).multiplyScalar(.125),p.includes("Windowpane")&&(M.defines={CHECKS:1}),M.customProgramCacheKey=()=>u?"undercoat":"cloth",M.onBeforeCompile=T=>{T.vertexShader=`varying vec3 plushPos;
`+T.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
plushPos=position;`),T.fragmentShader=`varying vec3 plushPos;
`+T.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
            vec3 fibre=fract(floor(plushPos*123.)*vec3(.108,.112,.0973));
            fibre+=dot(fibre,fibre.yzx+31.32);
            diffuseColor.rgb*=.89+.22*fract((fibre.x+fibre.y)*fibre.z);
            #ifdef CHECKS
              diffuseColor.rgb*=1.-.31*smoothstep(1.17,1.44,plushPos.y);
              diffuseColor.rgb*=.80+.20*smoothstep(.79,.94,plushPos.y);
            #endif`),u&&cl(T)}),r.set(l,M)}let f=r.get(l),d=a.some(p=>p.userData.name==="01 / Head"),b=(o.userData.name||o.name).startsWith("Baguette");if(b){let p=f;f=p.clone(),f.customProgramCacheKey=()=>"toasted-loaf-in-palm",f.onBeforeCompile=m=>{p.onBeforeCompile(m),m.uniforms.palmCenter={value:new L(...vi.palm)},m.fragmentShader=`uniform vec3 palmCenter;
`+m.fragmentShader.replace("#include <opaque_fragment>",`
          float contact=1.-smoothstep(.16,.30,distance(plushPos,palmCenter));
          outgoingLight*=1.-contact*vec3(.33,.41,.45);
          #include <opaque_fragment>`)}}if(d){let p=f;f=p.clone(),f.customProgramCacheKey=()=>"plush-with-cap",f.onBeforeCompile=m=>{p.onBeforeCompile(m),m.fragmentShader=m.fragmentShader.replace("#include <opaque_fragment>",`
          float brim=smoothstep(.23,.622,plushPos.y+.094*plushPos.z)
             *(1.-smoothstep(.55,.82,abs(plushPos.x)))*smoothstep(.16,.59,plushPos.z);
          outgoingLight*=1.-brim*vec3(.37,.44,.51);
          #include <opaque_fragment>`)}}let _=a.length===1?o.geometry:sl(a.map(p=>p.geometry));for(let p of a)c.remove(p);let g=ht(c,_,f);b||t.push(g),u&&await Ka(g,u,h,n,wu?.67:1),b&&e.push(g)}}function Yp(s,e,t,n){let i=Rt(s,e,t,n);i.rotation.y=.44;let r={},a=new yt,o=ye(),l=[],c=-1,h=[],u=[],f=ol(qp).then(async({scene:v})=>{await j_(v,h,u,l),i.add(v),v.scale.setScalar(5.26);for(let x of Object.keys(Fu(0,"Idle",0)))if(r[x]=v.getObjectByName(x),!r[x])throw Error("Missing joint "+x)}),d=Rt(i,0,.48,.54);xi(d,0,0,0,.154);let b=Ct(d,0,.02,.08,.78,16760945,.97),_=Array.from({length:11},(v,x)=>{let M=Rt(i);return xi(M,0,0,0,.028+.011*(x%3)),Ct(M,0,0,.015,.21,16764273,.8),M}),g=He.smoothstep,p=-1;function m(v,x,M){let S=x.portrait??1,T=.24+.76*g(S,.14,.88);if(T!==c){for(let Ce of l)Ce.setDrawRange(0,Math.floor(Ce.userData.follicles*T)*9);c=T}let A=x.clock,w=A-x.bear,y=A-x.launch,R=A-p;p=A;let I=R<=0||R>.32?1:1-Math.exp(-R*19),D=1-g(A-x.lookTime,1.3,2.5),U=A-x.bells,N=A-x.lamp,O=y<2.5&&x.launch>x.bear,H=x.charging||O?"Wish":x.gesture,z=x.charging?A-x.hold:O?.9+y:w,K=H==="Wish"?0:D,Z=(1-g(U,0,1.85))*Math.sin(10*U),le=g(N,0,.41)*(1-g(N,.78,1.65)),me=Fu(v,H,z,x.gaze.x*K,x.gaze.y*K,Z,le,!0);for(let[Ce,X]of Object.entries(me)){let J=r[Ce];X.scale?J.scale.lerp(o.fromArray(X.scale),I):J.quaternion.slerp(a.fromArray(X.rotation),I)}x.present=d;let he=x.charging?g(A-x.hold,.1,.9):0,De=H==="Stretch"?g(w,.38,.95)*(1-g(w,1.31,2.47)):0;d.position.y=.47+.14*(y<.18?1:he),d.rotation.z=.22+.53*he,d.scale.setScalar(he),d.visible=he>0,b.material.color.set(16760945).lerp(M,.38);for(let Ce=0;Ce<_.length;Ce++){let X=_[Ce];if(X.visible=he>0||De>0,!X.visible)continue;let J=Ce*2.4+A*2.5;if(he>0){let be=.63-.38*he;X.position.set(be*Math.cos(J),.58+.55*(1-he)+.52*be*Math.sin(J),.49+.15*Math.sin(J))}else X.position.set(.84*Math.cos(J),1.29+.61*Math.sin(J)+.12*w,.14);X.scale.setScalar(he||De),X.rotation.z=J}}return{animate:m,ready:f,loafHits:h,plushHits:u}}function Kp(s,e,t,n){let l=Yp(s,-2.76,e(-2.76,-.141)-.018,-.141);n.ready=l.ready,n.loafHits=l.loafHits,n.plushHits=l.plushHits;let c=Wp(s,2.592,e(2.592,-.37)-.012,-.37);t(-2.76,-.141,.816,.64,.95),t(-2.76+.046,-.141+.2,.639,.403,.8);for(let u of[-1,1]){let f=-2.537+u*.298,d=-.141+.477-u*.14;t(f,d,.39,.48,.92),t(f+.032,d+.076,.238,.271,.99)}t(2.592,-.37,.694,.611,.86),t(2.592,-.37,.429,.485,.79);let h=new Jt(s);for(let[u,f,d]of[[-2.76,-.141,.446],[2.592,-.37,.353]])for(let b=0;b<33;b++){let _=b*Ze/33,g=u+d*Math.sin(_),p=f+d*Math.cos(_),m=Ae(.062,.137);u===2.592&&h.oval(g,e(g,p),p,m,m*.27,m*.76,15004671,kt)}return h.finish(),(u,f,d)=>{l.animate(u,f,d),c(u,f.clock-Math.max(f.lamp,f.flash),d)}}var Y_=new wt({side:lt,vertexColors:!0,shininess:31,specular:15361643}),K_=new ce(12453930),J_=new ce(16763265),Z_=new ce(8394026);function Nu(s,e,t){let n=[],i=[],r=[],a=[-1,-.948,-.939,-.889,-.88];for(let h=-10;h<=10;h++)a.push(h*.082);a.push(.88,.889,.939,.948,1);let o=a.length;for(let h=0;h<=e;h++)for(let u=0;u<o;u++){let f=h/e,d=a[u],b=Math.abs(d),[_,g]=t(f,d),p=b>=.889&&b<=.939?J_:b>.94?Z_:K_;if(n.push(..._.toArray()),i.push(...p.clone().multiplyScalar(g).toArray()),h&&u){let m=h*o+u;r.push(m-1-o,m-1,m,m,m-o,m-1-o)}}let l=new Xe;l.setAttribute("position",new Ue(n,3)),l.setAttribute("color",new Ue(i,3)),l.setIndex(r),l.computeVertexNormals();let c=ht(s,l,Y_);c.castShadow=c.receiveShadow=!0}function Jp(s,e,t,n,i,r,a){let o=Rt(s,e,t,n);o.rotation.set(-.6,r,a,"YXZ"),o.scale.setScalar(i);for(let l of[-1,1]){let c=new _n([ye(.025,0,.01),ye(.195,.017,.109),ye(.412,.03,.156),ye(.546,.063,.087),ye(.575,.078,-.044),ye(.501,.091,-.17),ye(.339,.067,-.207),ye(.148,.027,-.122),ye(.012,0,-.044)]);Nu(o,68,(h,u)=>{let f=c.getPoint(h),d=c.getTangent(h),b=Math.sin(Math.PI*h),g=Math.sin(u*5.7+.7+l*.63+h*2)*(.032-.017*b)+.031*(1-u*u)+.043*u*Math.sin(6*h+.42*l);return f.x=l*(f.x-d.z*g-.075*u*u*b+.021*u*b)*(l===1?.95:1.03),f.y+=u*(.076+.146*b)+.02*l*b-.026*Math.sin(6*h),f.z+=d.x*g,[f,.51+.52*b+.11*Math.cos(u*6+4*h)]})}return Nu(o,56,(l,c)=>{let h=Ze*l,u=.122+.016*c*c+.006*Math.sin(8*c+h);return[ye(c*.106+.018*Math.cos(h),u*Math.cos(h),u*Math.sin(h)),.96+.16*Math.cos(c*6+h)]}),o}function Q_(s,e,t){let r=e(-2.48,1.65)+.134;Jp(s,-2.48,r,1.65,.765,.16,-.116),t(-2.48,1.65-.035,.91,.41,.85);for(let o of[1,-1])t(-2.48+.4*o,1.65+.1,.379,.359,.74);let a=[[[-2.48,r-.026,1.65],[-2.62,-2.145,1.72],[-2.84,-2.192,1.8],[-3.04,-2.124,1.79],[-3.32,-2.166,1.663],[-3.58,-2.256,1.65],[-3.85,-2.15,1.82],[-4.27,-2.265,1.639]],[[-2.48,r-.02,1.65],[-2.26,-2.146,1.751],[-2.05,-2.252,1.869],[-1.79,-2.19,1.852],[-1.395,-2.25,2.048]]];for(let[o,l]of a.entries()){let c=new _n(l.map(h=>ye(...h)));Nu(s,96,(h,u)=>{let f=h-(1-Math.abs(u))*Math.pow(h,8)*(o?.16:.076),d=c.getPoint(f),b=c.getTangent(f);b.y=0,b.normalize();let _=o?-.21-.39*Math.sin(8*f):.86*Math.sin(f*15-.7)+.23*Math.cos(22*f),g=(.118+.072*Math.sin(Math.PI*f*.7))*u;return d.x+=b.z*g*Math.cos(_),d.z-=b.x*g*Math.cos(_),d.y+=g*Math.sin(_)+.013*Math.cos(6*u+8*f),d.y=Math.max(d.y,e(d.x,d.z)+.014+.009*(1-u*u)),[d,.69+.36*Math.sin(f*12+.9)+.1*Math.cos(4*u+3*h)]});for(let h=0;h<22;h++){let u=c.getPoint(h/21);t(u.x,u.z,.284,.257,o?.36:.27)}}}function $_(s,e,t){let n=new Jt(s),i=new Xr,r=ye(1.616,-2.134,.716),a=[[3.47,-.036,.074],[3.19,.563,.096],[2.873,1.06,.115],[2.729,1.398,.085],[2.502,.169,.208],[1.877,-.591,.102],[1.665,1.056,.087]];for(let[c,h,u]of a){let f=ye(c,e(c,h)+u,h),d=f.clone().sub(r);d.y=0,d.normalize();let b=ye(-d.z,0,d.x),_=new _n([r,r.clone().lerp(f,.46).add(ye(0,.014,0)),f]);Hi(s,_.points,.021,5846310,Et,18);for(let g=0;g<15;g++){let p=g/15,m=_.getPoint(p),v=.96-.46*p;t(m.x,m.z,.33,.32,.29);for(let x of[-1,1]){let M=m.clone().addScaledVector(d,v*Ae(.176,.342)).addScaledVector(b,x*v*Ae(.125,.296));M.x<2.479&&(M.z=Math.min(M.z,.997)),M.y=Math.max(M.y+Ae(.019,.138)*v,e(M.x,M.z)+.072);let S=[410164,938048,1401681,1393203,2452566][Math.floor(Ae(0,5))];if(n.bar(m,M,.011,3298106,Et,!0),i.twig(m,M,Ae(.052,.085),64,S),Ae()<.44){let T=m.clone().lerp(M,Ae(.41,.84));T.y+=.039;let A=Math.atan2(M.x-m.x,M.z-m.z);for(let w=0;w<6;w++){let y=Ae(.019,.045),R=Ae(-.064,.062);n.oval(T.x+R*Math.sin(A),T.y+Ae(-.008,.016),T.z+R*Math.cos(A),y,y*.59,y*1.32,15201791,kt,[0,A,0])}}}}}i.finish(s);for(let[c,h,u,f]of[[1.792,-1.961,.805,5],[2.331,-1.94,.771,6],[2.822,-1.995,.894,4],[2.639,-2.015,1.292,3]])for(let d=0;d<f;d++){let b=d*2.4,_=d===0?0:.119,g=ye(c+_*Math.cos(b),h+(d===0?.078:.054*Math.sin(b)),u+_*Math.sin(b));n.bar(ye(c-.066,e(c,u)-.02,u-.086),g,.009,6898219);let p=Ae(.053,.073);n.bead(g.x,g.y,g.z,p,d%2?14225196:10291234,ln,!0),n.bead(g.x+.019,g.y+p*.73,g.z+p*.59,.011,4461611),d%3===1&&n.oval(g.x-.013,g.y+p*.9,g.z,p*.59,.016,p*.56,16055295)}for(let[c,h]of[[1.91,1.365],[2.276,1.341]]){t(c,h,.185,.142,.99);for(let u=-3;u<=3;u++){let f=c+u*.032,d=h+.041+Ae(-.032,.032);n.oval(f,e(f,d),d,.052,Ae(.014,.028),.047,12966901,kt)}}n.finish();let o=Xp(s);t(1.797,1.47,.33,.36,.94),t(2.284,1.447,.366,.361,.94);let l=Jp(s,2.014,-1.864,1.214,.447,.137,-.143);return Hi(s,[ye(1.729,-2.063,.895),ye(1.921,-1.887,1.228),ye(2.013,-1.86,1.176),ye(2.186,-1.996,.89)],.015,10947373,Et),c=>{o(c),l.rotation.z=-.143+.116*Math.sin(16*c)*Math.exp(-c*1.74),l.position.y=-1.864+.063*Math.abs(Math.sin(16*c))*Math.exp(-c*1.98)}}function Zp(s,e,t,n){let i;return{contact:wn(1024,1024,(a,o,l)=>{a.translate(o/2,l/2),a.scale(o/10,-l/10);let c=a.createRadialGradient(0,0,0,0,0,1);c.addColorStop(0,"#000"),c.addColorStop(.44,"#000a"),c.addColorStop(1,"#0000");let h=(d,b,_,g,p)=>{a.save(),a.translate(d,b),a.scale(_,g),a.globalAlpha=p,a.fillStyle=c,a.fillRect(-1,-1,2,2),a.restore()};Q_(s,e,h);let u=$_(s,e,h),f=Kp(s,e,h,t);i=d=>{u(t.clock-t.bells),f(d,t,n)}}),animate:i}}var Qp=`
float hash(vec2 p){
 vec3 p3=fract(vec3(p.xyx)*.1031);
 p3+=dot(p3,p3.yzx+33.33);
 return fract((p3.x+p3.y)*p3.z);
}
float noise(vec2 p){
 vec2 f=fract(p),i=floor(p);
 f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
float fbm(vec2 p){
 float a=.5,v=0.;
 for(int i=0;i<5;i++){
   v+=a*noise(p);p=mat2(1.68,1.22,-1.22,1.68)*p+3.17;a*=.5;
 }
 return v;
}`;async function $p(s,e,t,n,i){Dp(e),await i(82),t.moonIndex=0,t.moon=-100,t.lastPhase=.94;let r=new et(new St(2,2),new ot({uniforms:e,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:Qp+Fp}));r.frustumCulled=!1,r.renderOrder=-100;let a=Hp(s,r,e,n);await i(83);let o=new St(32,32,300,300);o.rotateX(-Math.PI/2);let l=o.attributes.position;function c(d,b){let _=Math.hypot(d,b),p=-2.265+Math.min(1,Math.max(0,(_-1.69)*1.6))*(.047*Math.cos(b*2.1+d*1.33)+.072*Math.sin(d*2.41-Math.cos(b*2.95))+.011*Math.sin(d*8.31+b*3.8)+.009*Math.sin(d*13+b*10))+(.04+.027*Math.cos(7*Math.atan2(b,d)))*Math.exp(-((_-1.69)**2)*29)+.057*Math.exp(-((d+2.291)**2+(b-.855)**2)*5)+.164*Math.exp(-((d+.361)**2+(b-1.702)**2)*3.9)+.152*Math.exp(-((d-.884)**2+(b-1.678)**2)*4.3),m=Math.hypot(d+2.55,b-.16);return-2.224+(p+2.224)*He.smoothstep(m,.69,1.08)}for(let d=0;d<l.count;d++)l.setY(d,c(l.getX(d),l.getZ(d)));o.computeVertexNormals(),await i(84);let{contact:h,animate:u}=Zp(s,c,t,e.lampTint.value),f=new ot({uniforms:{...e,contact:{value:h}},transparent:!0,vertexShader:"varying vec3 pt,n;void main(){pt=position;n=normal;gl_Position=projectionMatrix*viewMatrix*vec4(pt,1.);}",fragmentShader:`
    varying vec3 pt,n;uniform float flare;uniform sampler2D contact;uniform vec3 lampTint;
    ${Qp}
    void main(){
      vec2 p=pt.xz;float r=length(p);
      float grain=hash(floor(p*236.));
      vec3 N=normalize(n+vec3(noise(p*12.)-.5,0.,noise(p*16.)-.5)*.12);
      vec3 col=mix(vec3(.223,.424,.706),vec3(.813,.912,1.),.17+.77*dot(N,normalize(vec3(-.74,1.,.29))));
      col+=vec3(.084,.052,0.)*(fbm(p*2.2)-.46)*1.8;
      col*=.30+.7*smoothstep(1.60,2.07,r);
      col+=vec3(.012,.039,.087)*exp(-pow(length(p-vec2(-1.81,.81))*.51,2.));
      col+=vec3(.015,.023,.043)*flare;
      col+=lampTint*.22*exp(-dot(p-vec2(2.59,-.37),p-vec2(2.59,-.37))*1.33);
      col+=.034*(grain-.5)+.19*step(.999,grain);
      col*=1.-.261*smoothstep(1.64,6.,r);
      float shadow=texture2D(contact,vec2(.5)+p/10.).a;
      col*=mix(vec3(1.),vec3(.19,.31,.54),shadow);
      float depth=dot(p,normalize(cameraPosition.xz));
      gl_FragColor=vec4(col,smoothstep(-5.5,-.91,depth));
    }`});return ht(s,o,f).renderOrder=-7,{animateSnowbank(d){Up(e,t),u(d)},drawValley:a}}function em(s,e){let o=[],l=[];for(let m=0;m<=142;m++){let v=m/142,x=(1-v)*Math.acos(-1.303/2);o.push(new ae(2*Math.sin(x),2*Math.cos(x)));let M=v*Math.acos((-1.303+.014)/1.966);l.push(new ae(1.966*Math.sin(M),1.966*Math.cos(M)))}let c=l.at(-1).x,h=o[0].x,u=o.concat(l,[new ae(c+.001,-1.303-.006),new ae((c+h)/2,-1.303-.012),new ae(h-.002,-1.303-.006),o[0]]),f=new Di(u,288),d={...e,sourceGlass:{value:null},screen:{value:new ae(1,1)},lens:{value:1}};function b(m,v){d.sourceGlass.value?.dispose();let x=new Rs(m,v);x.magFilter=x.minFilter=Mt,d.sourceGlass.value=x,d.screen.value.set(m,v)}let _=new ot({transparent:!0,depthWrite:!1,uniforms:d,vertexShader:`
      varying vec3 wp,N;
      void main(){wp=position;N=normal;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,fragmentShader:`
      varying vec3 wp,N;
      uniform float time,pan,flare,lens,aspect;
      uniform vec2 screen;
      uniform sampler2D sourceGlass;
      uniform samplerCube alpineMirror;
      float square(float a){return a*a;}
      float lobes(vec2 p,vec2 center,vec2 width,float a){
        float c=cos(a),s=sin(a);
        vec2 d=mat2(c,s,-s,c)*(p-center)/width;
        return exp(-dot(d,d));
      }
      vec3 reflectWorld(vec3 d){
        float angle=atan(d.x,-d.z)+.135;
        vec3 dir=vec3(d.x*cos(.135)-d.z*sin(.135),d.y,d.z*cos(.135)+d.x*sin(.135));
        vec4 ridge=textureLod(alpineMirror,dir,1.35);
        vec3 sky=mix(vec3(.195,.338,.557),vec3(.055,.114,.243),smoothstep(.03,.75,d.y));
        sky+=vec3(.087,.391,.325)*exp(-abs(d.y-.44-.14*sin(8.*angle)-.06*sin(18.*angle))*7.);
        sky=sky*(1.-ridge.a)+ridge.rgb;
        return mix(sky,vec3(.52,.739,.979),smoothstep(.014,.28,-d.y));
      }
      void main(){
        vec3 ray=normalize(wp-cameraPosition),n=normalize(wp);
        float f=clamp(-dot(n,ray),0.,1.);
        bool rear=dot(wp,N)<0.;
        if(rear||wp.y< -1.3033)discard;
        vec2 uv=gl_FragCoord.xy/screen;
        // Enter the glass, intersect the inner sphere, then return to air.
        // A centre-plane reprojection keeps the face and photos legible.
        vec3 b=refract(ray,n,1./1.493);
        float halfB=dot(wp,b);
        float t=-halfB-sqrt(max(0.,halfB*halfB-dot(wp,wp)+1.966*1.966));
        vec3 hit=wp+b*t;
        vec3 exitRay=refract(b,normalize(hit),1.493);
        float total=1.-smoothstep(.13,.225,f);
        vec3 trace=hit+mix(exitRay,ray,total)*1.16;
        vec3 proj=(viewMatrix*vec4(trace,1.)).xyz;
        vec2 screenUV=.5-.5*proj.xy*lens/(vec2(aspect,1.)*proj.z);
        vec2 normal=(viewMatrix*vec4(n,0.)).xy;
        // Limit refraction near the rim so a roof or mountain cannot
        // stretch into a streak when seen through the curved glass.
        vec2 bend=(screenUV-uv)*vec2(aspect,1.)*.39-normal*.001;
        bend*=.004/(.004+length(bend));
        vec2 sampleUV=uv+bend/vec2(aspect,1.);
        vec3 transmitted=texture2D(sourceGlass,sampleUV).rgb;
        if(f>.31){
          vec2 pixel=1./screen;
          vec2 dx=vec2(pixel.x,0.),dy=vec2(0.,pixel.y);
          vec3 adjacent=texture2D(sourceGlass,sampleUV-dx).rgb+texture2D(sourceGlass,sampleUV+dx).rgb+
             texture2D(sourceGlass,sampleUV-dy).rgb+texture2D(sourceGlass,sampleUV+dy).rgb;
          transmitted+=clamp(transmitted-adjacent*.25,-.113,.118)*.37;
        }
        vec3 reflected=reflectWorld(reflect(ray,n));
        float fres=.038+.962*pow(1.-f,4.);
        float edge=exp(-square((f-.194)*34.));
        float lower=1.-smoothstep(-1.38,-.65,wp.y);
        vec3 tint=mix(vec3(.50,.783,1.),vec3(.98,.79,.68),lower);
        float angle=atan(normal.y,normal.x);
        float band=.69+.225*cos(5.*angle-1.)+.103*sin(12.*angle+pan);
        float caustic=exp(-square((f-.131)*44.))*.776+
                       exp(-square((f-.058)*62.))*.84+
                       exp(-square((f-.255)*39.))*.365;
        float thin=exp(-square((f-.292)*142.))*.19;
        vec3 col=transmitted*mix(vec3(.99,1.,1.),vec3(.71,.91,.996),pow(1.-f,3.));
        col=mix(col,reflected*1.08,.017+fres*.8+total*.104);
        col+=tint*(band*(caustic*.96+thin+.21*edge)+fres*.236);
        col+=vec3(.154,.303,.595)*(.019+.617*exp(-square((f-.273)*7.36)));
        col+=vec3(.293,.146,.064)*lower*lower*(.24+.16*flare);
        vec2 p=normal+vec2(.077*pan,0.);
        // Curved softboxes and fine secondary highlights on the far wall.
        float a=atan(p.y,p.x);
        float strip=exp(-pow(abs((length(p-vec2(-.02,.016))-.857)*47.),1.63))*exp(-pow(abs((a-2.433)*3.1),4.));
        float strip2=exp(-pow(abs((length(p)-.921)*111.),1.42))*exp(-pow(abs((a-.727)*3.74),4.));
        vec2 w=mat2(.78,.626,-.626,.78)*(p-vec2(.49,.649));
        w.y+=.74*w.x*w.x;
        float box=(1.-smoothstep(.132,.159,abs(w.x)))*(1.-smoothstep(.076,.093,abs(w.y)));
        float bars=smoothstep(.003,.008,abs(w.y+.007))*smoothstep(.002,.007,abs(abs(w.x)-.058));
        col+=vec3(.52,.77,1.)*(.48*strip+.65*strip2+.174*box*(.18+.82*bars)+.119*lobes(p,vec2(.48,.65),vec2(.171,.159),.68));
        col+=vec3(.769,.9,1.)*lobes(p,vec2(-.70,.478),vec2(.057,.045),-.614)*(.77+.27*flare);
        col+=vec3(.459,.606,.992)*lobes(p,vec2(-.71,.49),vec2(.18,.17),0.)*.218;
        col+=vec3(.55,.787,1.)*lobes(p,vec2(-.78,-.151),vec2(.022,.219),-.177)*.193;
        col+=vec3(.825,.955,1.)*lobes(p,vec2(.804,-.187),vec2(.016,.127),.18)*.255;
        float lip=exp(-abs(wp.y+1.266)*63.);
        col+=mix(tint,vec3(1.),.45)*lip*.305;
        gl_FragColor=vec4(col,1.);
      }`}),g=ht(s,f,_);g.name="Clear glass \u2022 34 mm double wall",g.renderOrder=8,g.onBeforeRender=(m,v,x)=>{d.lens.value=x.projectionMatrix.elements[5],m.copyFramebufferToTexture(d.sourceGlass.value)};let p=[];for(let[m,v,x,M,S]of[[-1.34,1.102,.483,11853055,.51],[.96,1.2,.297,12639999,.35],[-.718,1.68,.193,14611967,.64]]){let T=Ct(s,m,v,Math.sqrt(4-m*m-v*v)+.026,x,M,S);T.renderOrder=9,p.push([T,m,v,S])}return{glints:p,resize:b}}function ev(s,e,t,n,i,r=1,a=3){s.save(),s.translate(e,t),s.rotate(i),s.globalAlpha=r,s.strokeStyle="#e1faff",s.lineCap="round",s.lineWidth=Math.max(.52,n*.035),s.beginPath();for(let o=0;o<6;o++){s.moveTo(0,0),s.lineTo(0,n);for(let l=0;l<a;l++){let c=.26+l*(.58/a),h=n*(.238-.099*l/a);s.moveTo(-h,c*n+h*.886),s.lineTo(0,c*n),s.lineTo(h,c*n+h*.886)}s.rotate(Math.PI/3)}s.stroke(),s.restore()}function tm(s,e,t=!1){for(let n of t?[0,1,2,3]:[1]){let i=n===1,r=n===0,a=t?[5630,1480,623,22][n]:870,o=[],l=[];for(let d=0;d<a;d++)o.push(Ae(),Ae(),Ae()),l.push(Ae(),Ae(),Ae());let c=new Xe;c.setAttribute("position",new Ue(o,3)),c.setAttribute("params",new Ue(l,3));let h=wn(128,128,d=>ev(d,64,64,60,0,1,4)),u=new ot({uniforms:{...e,kind:{value:n},crystal:{value:h}},transparent:!0,depthWrite:!1,blending:Sn,vertexShader:`
      attribute vec3 params; uniform float time,storm,wind,height,kind,aspect;
      varying float alpha,spin,soft;
      void main(){
        float t=time,seed=params.z;
        float s=position.y;
        vec3 p;
        float size;
        soft=0.;
        if(kind==1.){
          float r=1.905*sqrt(position.x);
          float a=position.z*6.283+sin(seed*43.+t*.83)*.108+wind*(1.34+seed)+t*.056;
          float margin=sqrt(1.96*1.96-r*r),limit=min(1.102,margin);
          float f=fract(s-t*(.026+.047*params.y)+storm*.23+wind*.13);
          p=vec3(r*sin(a),mix(-limit,margin,f),r*cos(a));
          alpha=(.22+.71*seed)*smoothstep(0.,.113,f)*(1.-smoothstep(.9,1.,f));
          size=(.0053+.011*pow(params.x,3.))*(1.+storm*.39);
        }else{
          // Cylindrical fields remain continuous across full revolutions.
          float r=kind==0.?mix(6.8,13.,position.z):mix(2.31,6.65,position.z);
          float phi=6.2831853*position.x;
          float f=fract(s-t*(kind==0.?.012+.048*seed:.039+.081*seed)-.12*wind);
          float drift=.15*sin(t*.51+seed*12.)+.033*t*(1.+seed)+wind*.21;
          phi+=drift/r;
          float ratio=kind==0.?1.83:.85;
          p=vec3(sin(phi)*r,(f-.5)*8.*ratio-.32,cos(phi)*r);
          vec2 forward=normalize(cameraPosition.xz);
          // World space for near snow, softer parallax for distant flakes.
          if(kind==0.){
            p.xz=mat2(forward.y,-forward.x,forward.x,forward.y)*p.xz;
            p.x-=forward.x*1.1*forward.y;
            p.z+=forward.x*forward.x*1.1;
          }
          float depth=dot(p.xz,forward);
          size=(.007+pow(params.x,2.7)*(kind==0.?.029:.072))*ratio;
          alpha=(.29+.62*params.y)*(.79+.21*sin(t*1.9+seed*212.))*smoothstep(2.,2.21,length(p));
          alpha*=smoothstep(0.,.075,min(f,1.-f));
          if(kind==0.)alpha*=.85*(1.-smoothstep(-4.,-1.,depth));
          if(kind==2.){
            soft=position.z*.84;alpha*=.57;
          }
          if(kind==3.){
            alpha*=.62;size=(.19+.32*params.x)*ratio;
            alpha*=.12+.88*smoothstep(1.42,2.1,length(cross(normalize(cameraPosition),p)));
          }
        }
        spin=seed*63.+t*(.56-seed);
        if(kind==3.&&gl_VertexID==0){
          float drift=mod(t+1.,16.);
          vec2 uv=vec2(-min(2.37,aspect*2.)+.315*sin(t*1.16),2.77-.234*drift);
          p.xz=vec2(uv.x*.664+.477,3.59);
          p.y=uv.y*.664-.01;
          size=.33;alpha=.49*smoothstep(0.,.7,drift)*(1.-smoothstep(3.2,5.1,drift));spin=.27*t;
        }
        vec4 mv=viewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp(size*height*projectionMatrix[1][1]*.5/(-mv.z),1.05,183.);
      }`,fragmentShader:`
        uniform sampler2D crystal;uniform float kind;varying float alpha,spin,soft;
        void main(){
          vec2 uv=gl_PointCoord-.5;
          float d=length(uv)*2.;
          float a=mix(1.-smoothstep(.37,1.,d),exp(-d*d*4.96),soft);
          if(kind==3.)a=texture2D(crystal,mat2(cos(spin),sin(spin),-sin(spin),cos(spin))*uv+.5).a;
          gl_FragColor=vec4(.849,.937,1.,a*alpha);
        }`}),f=new In(c,u);f.frustumCulled=!1,f.renderOrder=r?-9:i?5:12,s.add(f)}}async function nm(s,e=null,t=()=>{}){let n=new nl({canvas:s,antialias:!0,alpha:!1,powerPreference:"high-performance"});n.shadowMap.enabled=!0,n.shadowMap.type=ac,n.shadowMap.autoUpdate=!1;let i=new Pi,r=new Lt(29,1,.1,65),a={};for(let k of["aspect","height","time","pan","turn","storm","wind","flare","pitch"])a[k]={value:0};Au();let o=[16756811,3727103,16736428].map(k=>new ce(k)),l=o[0].clone(),c=l.clone(),h={clock:0,bear:-100,lamp:-100,bells:-100,color:0,launch:-100,charging:!1,hold:-100,gaze:new ae,lookTime:-100,gesture:"Idle",next:0,flash:-100};a.clock={value:0},a.lampTint={value:l};let{animateSnowbank:u,drawValley:f}=await $p(i,a,h,n,t);await t(85);let d=(e?.finish??Ep)(n,a),b=Rt(i),_=new Jt(b),g=new Xr,p=[],m=Lp(b,_);await t(),h.tree=h.rose=h.gift=h.house=-100,h.doors=0,h.opened=0,h.prior=0,h.lights=0,h.box=0,Au(2663083667);let{spark:v,crown:x}=Cu(b,_,g,-.349,-1.12,.107,2.38,.837,!0,p);await t();for(let[k,ne,Q,re]of[[-1.185,-.444,1.653,.356],[.711,-.851,1.722,.377],[-.316,-1.04,1.292,.329],[1.295,-.317,.792,.215]])Cu(b,_,g,k,-1.122,ne,Q,re,!1);g.finish(b),await t(86);let M=Cp(b),S=Ip(b,_);_.finish();let T=new Er(14216703,10333918,1.19);b.add(T);function A(k,ne,Q,re,ge){let ee=new rs(k,ne);return ee.position.set(Q,re,ge),b.add(ee),b.add(ee.target),ee}let w=A(13822719,1.78,-3,6,4.2);w.castShadow=!0,Object.assign(w.shadow.camera,{near:.7,far:14,top:2.96,bottom:-3.15,left:-3,right:3}),w.shadow.mapSize.set(2048,2048),w.shadow.normalBias=.012,w.shadow.bias=-25e-5,w.shadow.radius=3,A(8503039,2.16,2,3,-4.81);let y=new rs(11587583,.65);y.position.set(-2,1,4.3),i.add(y),i.add(new Er(10210047,10047349,.412));let R=em(i,a);tm(i,a,!!e),await t(87);let I=op(b),D=pp(b);I.root.position.set(-.756,-1.099,1.018),I.root.rotation.y=-.67;let U=kt.clone();U.vertexColors=!0;let N=ht(I.root,new vn(1,64,32),U,-.038,-.08,0);N.scale.set(.509,.093,.291),N.receiveShadow=!0;let O=N.geometry.attributes.position,H=new Float32Array(3*O.count);for(let k=0;k<O.count;k++){let ne=O.getX(k),Q=Math.abs(O.getZ(k)),re=Math.hypot((ne+.074)/.85,Q/.92),ge=Math.hypot((ne-.329)/.44,(Q-.56)/.39),ee=1-He.smoothstep(Math.min(re,ge),.53,1.02);H.set([1-.79*ee,1-.72*ee,1-.52*ee],k*3)}N.geometry.setAttribute("color",new nt(H,3)),h.deer=-100;let z=87,K=[D.ready,I.ready,h.ready,a.horizonReady];D.ready=Promise.all([d.ready,...K.map(async k=>{await k,await t(++z)})]);let Z=wp(i,a,n,!!e),le=Tp(i,r,Z),me=new L;function he(k,ne,Q,re=h.clock){k==="reset"?(h.bear=h.lamp=h.bells=h.launch=h.lookTime=h.flash=-100,h.gesture="Idle",h.next=0,h.charging=!1,h.gaze.set(0,0),h.deer=h.tree=h.rose=h.gift=h.house=-100,h.doors=h.opened=h.prior=h.lights=h.box=0,h.color=0,l.copy(o[0]),c.copy(l),Z(0,0,null),h.moonIndex=0,h.moon=-100,h.lastPhase=.94):k==="house"?(h.house=re,h.prior=h.opened,h.doors=1-h.doors):k==="tree"?(h.tree=re,h.lights=(h.lights+1)%3):k==="rose"?h.rose=re:k==="gift"?(h.gift=re,h.box=h.pointBox??0):k==="deer"?re-h.deer>3.38&&(h.deer=re):k==="moon"?(h.moon=re,h.lastPhase=a.phase.value,h.moonIndex=(h.moonIndex+1)%5):k==="look"?(me.copy(st[0][1].center).project(r),h.gaze.set(Math.tanh((2*ne-1-me.x)*r.aspect*1.8),Math.tanh((2*Q-1+me.y)*2.8)),h.lookTime=re):k==="bread"?(h.bear=re,h.gesture="Offer"):k==="greet"?(h.bear=re,h.gesture="Wave"):k==="hold"?(h.charging=!0,h.hold=re,h.bear=-100):k==="cancel"?h.charging=!1:k==="launch"?(h.charging=!1,h.launch=re):k==="shore"?Z.shore(ne,re):k==="sky"||k==="wish"?Z(ne,Q,re,k==="wish"):(k==="bear"||k==="bells"||k==="lamp")&&(h[k]=re,k==="bear"&&(h.gesture=["Wave","Stretch","Doze"][h.next++%3]),k==="lamp"&&(c.copy(l),h.color=(h.color+1)%o.length))}let De=[[16761937,16749863,16773015],[5894911,7965951,12299263],[16725872,4390827,16763752]].map(k=>k.map(ne=>new ce(ne)));n.shadowMap.needsUpdate=!0;let Ce=!1,X=0,J=1;function be(k,ne,Q=1){J=Q,Ce=!1,n.setSize(k,ne,!1),R.resize(k,ne),d.resize(k,ne),a.aspect.value=r.aspect=k/ne,a.height.value=ne}function Ie(k,ne=-.13,Q=1,re=0,ge=0,ee=0,ue=0,Pe=-1,Re,fe=k,xe=k,B=0,ie=cp[0],pe=!1){let Me=e&&Pe>=0&&Pe<e.liveAt;if(Me&&Ce){d.draw(Pe,Re,!1,fe);return}Ce=Me,a.clock.value=h.clock=xe,l.lerpColors(c,o[h.color],He.smoothstep(xe-h.lamp,0,.48)),h.portrait=ie.id==="bear"?B:0;let se=Math.sin(ne),$=Math.cos(ne);I.animate(k,xe-h.deer,B>.51&&ie.id==="deer"),h.opened=He.lerp(h.prior,h.doors,He.smoothstep(xe-h.house,0,1.02)),M.animate(k,xe,h.opened),S.forEach((Gt,Bn)=>Gt.animate(Bn===h.box?xe-h.gift:99));for(let Gt of m)Gt.rotor.rotation.z=-Math.PI*2*He.smoothstep(xe-h.rose,0,1.385);D.cards.forEach(({paper:Gt,angle:Bn},kn)=>{Gt.rotation.z=Bn+.046*Math.sin(k*1.68+kn*3.03),Gt.rotation.x=.045*Math.cos(k*1.9+kn)}),a.time.value=k,a.pan.value=se,X=ne+.135,pe||(a.turn.value=Math.atan2(Math.sin(X),Math.cos(X)),a.pitch.value=ee),a.storm.value=re,a.wind.value=ge,a.flare.value=ue,u(k);let Ee=se*se,We=Math.max(5.8*(1+.063*Ee),6.85/r.aspect),mt=Math.max(ie.h,ie.w/r.aspect),rt=He.lerp(We,mt,B)/Q;r.fov=2*Math.atan(rt/21.2)*180/Math.PI;let Nn=ie.x*B,Tn=ie.z*B,Zr=He.lerp(-.244-.105*Ee,ie.y,B);r.position.set(Nn-10.6*se,Zr+.998+.105*Ee+ee+.35*B,Tn+10.6*$),r.lookAt(Nn,Zr,Tn),r.updateProjectionMatrix(),r.updateMatrixWorld(),le(h,a.height.value),Z.draw(),f();let On=xe-h.tree;for(let Gt=0;Gt<p.length;Gt++){let[Bn,kn,qi]=p[Gt],ai=Math.exp(-(((On-Gt/p.length*1.51)/.24)**2));Bn.material.opacity=.71+.34*Math.sin(k*qi+kn)+ai*1.81,Bn.material.color.copy(De[h.lights][Gt%3]),Bn.scale.setScalar((.174+.041*(1+Math.sin(kn)))*(1+ai*1.02))}x.rotation.y=Math.PI*2*He.smoothstep(On,0,1.68),x.scale.setScalar(1+.325*Math.max(0,Math.sin(On*2))*Math.exp(-On*.86)),v.material.color.copy(De[h.lights][1]);for(let[Gt,Bn,kn,qi]of R.glints){let ai=Bn-.164*se,ds=Math.sqrt(4-ai*ai-kn*kn)+.026;Gt.position.set(ai*$-ds*se,kn,ai*se+ds*$),Gt.material.opacity=qi*(1.04+.084*Math.sin(k*1.23)+ue*.29)}v.material.opacity=.743+.31*Math.sin(k*2.1)+ue*.28,n.render(i,r),d.draw(Pe,Re,!0,fe)}let de=new Ba,ze=new Ft(new L(-.756,-.741,1.018),.62),st=[["bear",-2.735,-1.085,-.092,.695],["bear",-2.69,-1.81,.03,.54],["bear",-3.181,-.699,.05,.207],["bear",-2.321,-.699,-.35,.207],["bear",-2.23,-2.035,.245,.25],["bear",-2.827,-2.035,.53,.25],["lamp",2.592,-1.22,-.37,.42],["lamp",2.592,-1.75,-.37,.438],["bells",1.869,-2.02,1.366,.355],["bells",2.188,-2,1.327,.355],["snow",0,0,0,1.98],["snow",0,-1.78,0,1.53]].map(([k,ne,Q,re,ge])=>[k,new Ft(new L(ne,Q,re),ge)]),F=new L,it=m.map(({mount:k})=>new Ft(k.position.clone(),.222)),Be=S.map(({g:k,w:ne,d:Q,h:re})=>new Kt().setFromCenterAndSize(k.position.clone().add(new L(0,.615*re,0)),new L(ne+.015,re*1.249,Q+.021))),Ne=[new Kt(new L(.212,-1.108,-.434),new L(1.366,-.402,.631)),new Kt(new L(.461,-.42,-.416),new L(1.176,-.079,.614)),new Kt(new L(1.014,-.338,-.251),new L(1.283,.227,.082))],Se=[[-.349,1.431,.107,.221],[-.349,1.069,.107,.287],[-.349,.655,.107,.462],[-.349,.156,.107,.654],[-.349,-.389,.107,.836]].map(([k,ne,Q,re])=>new Ft(new L(k,ne,Q),re)),ut=new L(...vi.axis).normalize(),we=k=>new L(...vi.anchor).addScaledVector(ut,k),qe=we(vi.tip-.058),It=we(vi.heel+.08),pt=new L,P=new L,E=new ae;function V(k,ne){let Q=h.loafHits[0]?.parent;if(!Q)return!1;pt.copy(qe).applyMatrix4(Q.matrixWorld).project(r),P.copy(It).applyMatrix4(Q.matrixWorld).project(r);let re=s.clientWidth||s.width/J,ge=s.clientHeight||s.height/J,ee=(pt.x-P.x)*re*.5,ue=(pt.y-P.y)*ge*.5;E.set((k-.5-P.x*.5)*re,(.5-ne-P.y*.5)*ge);let Pe=He.clamp((E.x*ee+E.y*ue)/Math.max(1,ee*ee+ue*ue),0,1);return Pe>.12&&Math.hypot(E.x-ee*Pe,E.y-ue*Pe)<11}function Y(k,ne,Q=!1){de.setFromCamera(new ae(k*2-1,1-ne*2),r);let re=1/0,ge=ne<.55?"sky":"snow";for(let[xe,B]of st){if(!de.ray.intersectSphere(B,F))continue;let ie=F.distanceTo(r.position);ie<re&&(ge=xe,re=ie)}let ee=a.moon.value;if(ge==="sky"&&Math.hypot((k-.5)*r.aspect-ee.x,1-ne-ee.y)<ee.z*1.19)return"moon";if(h.loafHits.length){let xe=de.intersectObjects(h.loafHits,!1)[0];if(xe&&(ge==="bear"||xe.distance<re)){let B=de.intersectObjects(h.plushHits.filter(ie=>ie.visible),!1)[0];return!B||B.distance>=xe.distance?"bread":"bear"}if(Q&&(ge==="bear"||!Number.isFinite(re))&&Math.cos(X)>.72&&V(k,ne))return"bread"}if(!Number.isFinite(re)&&bp(a,k,ne,Q))return"shore";if(ge!=="snow")return ge;let ue=D.cards.flatMap(xe=>[xe.img,xe.reverse]),Pe=de.intersectObjects(ue,!1)[0],Re=1/0,fe=(xe,B)=>B<Re?(Re=B,ge=xe,!0):!1;Pe&&fe(Math.floor(ue.indexOf(Pe.object)/2),Pe.distance);for(let xe of it)de.ray.intersectSphere(xe,F)&&F.dot(r.position)>0&&fe("rose",r.position.distanceTo(F));if(de.ray.intersectsSphere(ze)){let xe=de.intersectObjects(I.parts.filter(B=>B.visible),!1)[0];xe&&fe("deer",xe.distance)}for(let xe of Ne)de.ray.intersectBox(xe,F)&&fe("house",F.distanceTo(r.position));for(let xe=0;xe<Be.length;xe++)de.ray.intersectBox(Be[xe],F)&&fe("gift",r.position.distanceTo(F))&&(h.pointBox=xe);for(let xe of Se)de.ray.intersectSphere(xe,F)&&fe("tree",F.distanceTo(r.position)+.145);return ge}async function te(){await n.compileAsync(i,r),await t(93),a.clock.value=h.clock=12.3,u(12.3),f(),await t(94)}return{draw:Ie,resize:be,renderer:n,photos:D,pick:Y,activate:he,prime:te,fireworks:Z.show}}async function im(s,e,t,n){let i=typeof document<"u";async function r(p){if(p!=null&&t(p,p<85?"\u6B63\u5728\u642D\u5EFA\u96EA\u5C71\u4E0E\u6751\u5E84":p<92?"\u6B63\u5728\u5E03\u7F6E\u5C0F\u9E7F\u4E0E\u6728\u5C4B":"\u6B63\u5728\u70B9\u4EAE\u6E56\u7554\u706F\u706B"),i&&await new Promise(m=>requestAnimationFrame(()=>setTimeout(m,0))),n?.aborted)throw Error("aborted")}np(e.coarse,e.files),await r(80);let a=await nm(s,null,r),{draw:o,activate:l,resize:c,photos:h,pick:u,fireworks:f,renderer:d}=a;c(...e.size),f.reducedMotion=e.calm,await h.ready,await r(92),i&&await a.prime();async function b(p,m){let v=await cs(m);try{h.replace(p,v)}finally{v.close?.()}}o(12.3,-.135);let _=d.getContext(),g=_.fenceSync(_.SYNC_GPU_COMMANDS_COMPLETE,0);return g&&(_.flush(),await new Promise((p,m)=>{function v(){let x=_.clientWaitSync(g,0,0);if(x===_.TIMEOUT_EXPIRED&&!n?.aborted){setTimeout(v,16);return}_.deleteSync(g),n?.aborted?m(Error("aborted")):x===_.WAIT_FAILED||_.isContextLost()?m(Error("context lost")):p()}v()})),t(99,"\u6B63\u5728\u663E\u793A 3D \u96EA\u666F"),{draw:o,activate:l,resize:c,pick:u,replace:b,fireworks:f,dispose:()=>d.dispose()}}if(typeof document<"u")if(!document.getElementById("engine")&&document.getElementById("begin")){let s=new URL("./",location.href);s.search="?v=instant",s.hash=location.hash,location.replace(s)}else window.createWinterScene=im;else{let t=function(n){postMessage({kind:"failed",message:n.message||String(n)})},s,e;self.onmessage=async({data:{kind:n,args:i,id:r}})=>{try{if(n==="check"){if([e]=i,typeof createImageBitmap!="function"||!e.getContext("webgl2",{antialias:!0,alpha:!0,powerPreference:"high-performance"}))throw Error("unsupported");postMessage({kind:"supported"})}else if(n==="init")e.addEventListener("webglcontextlost",()=>t(Error("context lost"))),s=await im(e,i[0],(a,o)=>postMessage({kind:"progress",value:a,stage:o})),postMessage({kind:"ready"});else if(n==="draw")s.draw(...i),postMessage({kind:"frame"});else if(n==="pick")postMessage({kind:n,id:r,value:s.pick(...i)});else if(n==="sky"){let[a,...o]=i;s.fireworks[a](...o)}else n==="replace"?await s.replace(...i):s[n](...i)}catch(a){t(a)}}}})();
