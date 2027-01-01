var Stage3D=(()=>{var zc=Object.defineProperty;var dm=Object.getOwnPropertyDescriptor;var pm=Object.getOwnPropertyNames;var mm=Object.prototype.hasOwnProperty;var gm=(i,e)=>{for(var t in e)zc(i,t,{get:e[t],enumerable:!0})},_m=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of pm(e))!mm.call(i,s)&&s!==t&&zc(i,s,{get:()=>e[s],enumerable:!(n=dm(e,s))||n.enumerable});return i};var xm=i=>_m(zc({},"__esModule",{value:!0}),i);var C1={};gm(C1,{S:()=>Br,at:()=>M1,ballSkin:()=>g1,boot:()=>o1,frame:()=>S1,ground:()=>T1,headOf:()=>w1,info:()=>R1,resize:()=>x1,sprite:()=>E1});var Jf=0,Ih=1,$f=2;var ws=1,Kf=2,Sr=3,ji=0,qt=1,Tt=2,As=0,Mr=1,Es=2,Lh=3,Dh=4,Qf=5;var Rs=100,jf=101,ed=102,td=103,nd=104,id=200,sd=201,rd=202,ad=203,Nh=204,Uh=205,od=206,ld=207,cd=208,hd=209,ud=210,fd=211,dd=212,pd=213,md=214,Go=0,Ho=1,Wo=2,rr=3,Xo=4,qo=5,Yo=6,Zo=7,bl=0,gd=1,_d=2,Dn=0,Fh=1,Oh=2,Bh=3,br=4,zh=5,kh=6,Vh=7,gh="attached",xd="detached",Gh=300,Ri=301,es=302,Na=303,Ua=304,Ti=1e3,si=1001,Jo=1002,Dt=1003,Tl=1004;var Hh=1005;var Qt=1006,vd=1007;var Cs=1008;var gn=1009,Wh=1010,Xh=1011,Tr=1012,wl=1013,Jn=1014,_n=1015,wn=1016,Al=1017,El=1018,Ps=1020,qh=35902,Yh=35899,Zh=1021,Jh=1022,Nn=1023,ri=1026,oi=1027,Rl=1028,Cl=1029,ts=1030,Pl=1031;var Il=1033,Fa=33776,Oa=33777,Ba=33778,za=33779,Ll=35840,Dl=35841,Nl=35842,Ul=35843,Fl=36196,Ol=37492,Bl=37496,zl=37488,kl=37489,ka=37490,Vl=37491,Gl=37808,Hl=37809,Wl=37810,Xl=37811,ql=37812,Yl=37813,Zl=37814,Jl=37815,$l=37816,Kl=37817,Ql=37818,jl=37819,ec=37820,tc=37821,nc=36492,ic=36494,sc=36495,rc=36283,ac=36284,Va=36285,oc=36286;var Qr=2300,$o=2301,ko=2302,_h=2303,xh=2400,vh=2401,yh=2402;var yd=3200,wr=3201;var Ga=0,Sd=1,Ci="",Bt="srgb",jr="srgb-linear",ea="linear",St="srgb";var Vo=7680;var Md=519,bd=512,Td=513,wd=514,$h=515,Ad=516,Ed=517,Kh=518,Qh=519,Rd=35044,jh=35048;var eu="300 es",Cn=2e3,ar=2001;function vm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var ym={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ym.Float16Array=Float16Array);function Sm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ta(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Cd(){let i=ta("canvas");return i.style.display="block",i}var tf={},or=null;function tu(...i){let e="THREE."+i.shift();or?or("log",e,...i):console.log(e,...i)}function Pd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ke(...i){i=Pd(i);let e="THREE."+i.shift();if(or)or("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function We(...i){i=Pd(i);let e="THREE."+i.shift();if(or)or("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Pn(...i){let e=i.join(" ");e in tf||(tf[e]=!0,ke(...i))}function Id(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ld={[Go]:Go,[Wo]:Yo,[Xo]:Xo,[rr]:qo,[Ho]:Ho,[Yo]:Wo,[Zo]:Zo,[qo]:rr},ai=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var kc=Math.PI/180,na=180/Math.PI;function Is(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function at(i,e,t){return Math.max(e,Math.min(t,i))}function Mm(i,e){return(i%e+e)%e}function Vc(i,e,t){return(1-t)*i+t*e}function lc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function nu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function bm(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=nu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Tm(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=nu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ce=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Nt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],m=n[s+3],f=r[a+0],p=r[a+1],d=r[a+2],v=r[a+3];if(m!==v||l!==f||c!==p||u!==d){let h=l*f+c*p+u*d+m*v;h<0&&(f=-f,p=-p,d=-d,v=-v,h=-h);let g=1-o;if(h<.9995){let S=Math.acos(h),T=Math.sin(S);g=Math.sin(g*S)/T,o=Math.sin(o*S)/T,l=l*g+f*o,c=c*g+p*o,u=u*g+d*o,m=m*g+v*o}else{l=l*g+f*o,c=c*g+p*o,u=u*g+d*o,m=m*g+v*o;let S=1/Math.sqrt(l*l+c*c+u*u+m*m);l*=S,c*=S,u*=S,m*=S}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=m}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],m=r[a],f=r[a+1],p=r[a+2],d=r[a+3];return e[t]=o*d+u*m+l*p-c*f,e[t+1]=l*d+u*f+c*m-o*p,e[t+2]=c*d+u*p+o*f-l*m,e[t+3]=u*d-o*m-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),m=o(r/2),f=l(n/2),p=l(s/2),d=l(r/2);switch(a){case"XYZ":this._x=f*u*m+c*p*d,this._y=c*p*m-f*u*d,this._z=c*u*d+f*p*m,this._w=c*u*m-f*p*d;break;case"YXZ":this._x=f*u*m+c*p*d,this._y=c*p*m-f*u*d,this._z=c*u*d-f*p*m,this._w=c*u*m+f*p*d;break;case"ZXY":this._x=f*u*m-c*p*d,this._y=c*p*m+f*u*d,this._z=c*u*d+f*p*m,this._w=c*u*m-f*p*d;break;case"ZYX":this._x=f*u*m-c*p*d,this._y=c*p*m+f*u*d,this._z=c*u*d-f*p*m,this._w=c*u*m+f*p*d;break;case"YZX":this._x=f*u*m+c*p*d,this._y=c*p*m+f*u*d,this._z=c*u*d-f*p*m,this._w=c*u*m-f*p*d;break;case"XZY":this._x=f*u*m-c*p*d,this._y=c*p*m-f*u*d,this._z=c*u*d+f*p*m,this._w=c*u*m+f*p*d;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],m=t[10],f=n+o+m;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>m){let p=2*Math.sqrt(1+n-o-m);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>m){let p=2*Math.sqrt(1+o-n-m);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+m-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(nf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(nf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),m=2*(r*n-a*t);return this.x=t+l*c+a*m-o*u,this.y=n+l*u+o*c-r*m,this.z=s+l*m+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Gc.copy(this).projectOnVector(e),this.sub(Gc)}reflect(e){return this.sub(Gc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gc=new P,nf=new Nt,$e=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],m=n[7],f=n[2],p=n[5],d=n[8],v=s[0],h=s[3],g=s[6],S=s[1],T=s[4],x=s[7],b=s[2],y=s[5],_=s[8];return r[0]=a*v+o*S+l*b,r[3]=a*h+o*T+l*y,r[6]=a*g+o*x+l*_,r[1]=c*v+u*S+m*b,r[4]=c*h+u*T+m*y,r[7]=c*g+u*x+m*_,r[2]=f*v+p*S+d*b,r[5]=f*h+p*T+d*y,r[8]=f*g+p*x+d*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],m=u*a-o*c,f=o*l-u*r,p=c*r-a*l,d=t*m+n*f+s*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/d;return e[0]=m*v,e[1]=(s*c-u*n)*v,e[2]=(o*n-s*a)*v,e[3]=f*v,e[4]=(u*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=p*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Pn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Hc.makeScale(e,t)),this}rotate(e){return Pn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Hc.makeRotation(-e)),this}translate(e,t){return Pn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Hc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Hc=new $e,sf=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rf=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wm(){let i={enabled:!0,workingColorSpace:jr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===St&&(s.r=bi(s.r),s.g=bi(s.g),s.b=bi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===St&&(s.r=sr(s.r),s.g=sr(s.g),s.b=sr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ci?ea:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[jr]:{primaries:e,whitePoint:n,transfer:ea,toXYZ:sf,fromXYZ:rf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Bt},outputColorSpaceConfig:{drawingBufferColorSpace:Bt}},[Bt]:{primaries:e,whitePoint:n,transfer:St,toXYZ:sf,fromXYZ:rf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Bt}}}),i}var ft=wm();function bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function sr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ws,Ko=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ws===void 0&&(Ws=ta("canvas")),Ws.width=e.width,Ws.height=e.height;let s=Ws.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ws}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ta("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=bi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(bi(t[n]/255)*255):t[n]=bi(t[n]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Am=0,lr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=Is(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Wc(s[a].image)):r.push(Wc(s[a]))}else r=Wc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Wc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ko.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}var Em=0,Xc=new P,Xt=class i extends ai{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=si,s=si,r=Qt,a=Cs,o=Nn,l=gn,c=i.DEFAULT_ANISOTROPY,u=Ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=Is(),this.name="",this.source=new lr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xc).x}get height(){return this.source.getSize(Xc).y}get depth(){return this.source.getSize(Xc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ti:e.x=e.x-Math.floor(e.x);break;case si:e.x=e.x<0?0:1;break;case Jo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ti:e.y=e.y-Math.floor(e.y);break;case si:e.y=e.y<0?0:1;break;case Jo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=Gh;Xt.DEFAULT_ANISOTROPY=1;var mt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=at(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],m=l[8],f=l[1],p=l[5],d=l[9],v=l[2],h=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(m-v)<.01&&Math.abs(d-h)<.01){if(Math.abs(u+f)<.1&&Math.abs(m+v)<.1&&Math.abs(d+h)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,x=(p+1)/2,b=(g+1)/2,y=(u+f)/4,_=(m+v)/4,M=(d+h)/4;return T>x&&T>b?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=y/n,r=_/n):x>b?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=y/s,r=M/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=_/r,s=M/r),this.set(n,s,r,t),this}let S=Math.sqrt((h-d)*(h-d)+(m-v)*(m-v)+(f-u)*(f-u));return Math.abs(S)<.001&&(S=1),this.x=(h-d)/S,this.y=(m-v)/S,this.z=(f-u)/S,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qo=class extends ai{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Xt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new lr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},fn=class extends Qo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ia=class extends Xt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var jo=class extends Xt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Xe=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,u,m,f,p,d,v,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,m,f,p,d,v,h)}set(e,t,n,s,r,a,o,l,c,u,m,f,p,d,v,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=m,g[14]=f,g[3]=p,g[7]=d,g[11]=v,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Xs.setFromMatrixColumn(e,0).length(),r=1/Xs.setFromMatrixColumn(e,1).length(),a=1/Xs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){let f=a*u,p=a*m,d=o*u,v=o*m;t[0]=l*u,t[4]=-l*m,t[8]=c,t[1]=p+d*c,t[5]=f-v*c,t[9]=-o*l,t[2]=v-f*c,t[6]=d+p*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*u,p=l*m,d=c*u,v=c*m;t[0]=f+v*o,t[4]=d*o-p,t[8]=a*c,t[1]=a*m,t[5]=a*u,t[9]=-o,t[2]=p*o-d,t[6]=v+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*u,p=l*m,d=c*u,v=c*m;t[0]=f-v*o,t[4]=-a*m,t[8]=d+p*o,t[1]=p+d*o,t[5]=a*u,t[9]=v-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*u,p=a*m,d=o*u,v=o*m;t[0]=l*u,t[4]=d*c-p,t[8]=f*c+v,t[1]=l*m,t[5]=v*c+f,t[9]=p*c-d,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,p=a*c,d=o*l,v=o*c;t[0]=l*u,t[4]=v-f*m,t[8]=d*m+p,t[1]=m,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*m+d,t[10]=f-v*m}else if(e.order==="XZY"){let f=a*l,p=a*c,d=o*l,v=o*c;t[0]=l*u,t[4]=-m,t[8]=c*u,t[1]=f*m+v,t[5]=a*u,t[9]=p*m-d,t[2]=d*m-p,t[6]=o*u,t[10]=v*m+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Rm,e,Cm)}lookAt(e,t,n){let s=this.elements;return vn.subVectors(e,t),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),ki.crossVectors(n,vn),ki.lengthSq()===0&&(Math.abs(n.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),ki.crossVectors(n,vn)),ki.normalize(),ao.crossVectors(vn,ki),s[0]=ki.x,s[4]=ao.x,s[8]=vn.x,s[1]=ki.y,s[5]=ao.y,s[9]=vn.y,s[2]=ki.z,s[6]=ao.z,s[10]=vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],m=n[5],f=n[9],p=n[13],d=n[2],v=n[6],h=n[10],g=n[14],S=n[3],T=n[7],x=n[11],b=n[15],y=s[0],_=s[4],M=s[8],E=s[12],R=s[1],N=s[5],U=s[9],L=s[13],B=s[2],V=s[6],z=s[10],k=s[14],X=s[3],q=s[7],J=s[11],le=s[15];return r[0]=a*y+o*R+l*B+c*X,r[4]=a*_+o*N+l*V+c*q,r[8]=a*M+o*U+l*z+c*J,r[12]=a*E+o*L+l*k+c*le,r[1]=u*y+m*R+f*B+p*X,r[5]=u*_+m*N+f*V+p*q,r[9]=u*M+m*U+f*z+p*J,r[13]=u*E+m*L+f*k+p*le,r[2]=d*y+v*R+h*B+g*X,r[6]=d*_+v*N+h*V+g*q,r[10]=d*M+v*U+h*z+g*J,r[14]=d*E+v*L+h*k+g*le,r[3]=S*y+T*R+x*B+b*X,r[7]=S*_+T*N+x*V+b*q,r[11]=S*M+T*U+x*z+b*J,r[15]=S*E+T*L+x*k+b*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],m=e[6],f=e[10],p=e[14],d=e[3],v=e[7],h=e[11],g=e[15],S=l*p-c*f,T=o*p-c*m,x=o*f-l*m,b=a*p-c*u,y=a*f-l*u,_=a*m-o*u;return t*(v*S-h*T+g*x)-n*(d*S-h*b+g*y)+s*(d*T-v*b+g*_)-r*(d*x-v*y+h*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],m=e[9],f=e[10],p=e[11],d=e[12],v=e[13],h=e[14],g=e[15],S=t*o-n*a,T=t*l-s*a,x=t*c-r*a,b=n*l-s*o,y=n*c-r*o,_=s*c-r*l,M=u*v-m*d,E=u*h-f*d,R=u*g-p*d,N=m*h-f*v,U=m*g-p*v,L=f*g-p*h,B=S*L-T*U+x*N+b*R-y*E+_*M;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/B;return e[0]=(o*L-l*U+c*N)*V,e[1]=(s*U-n*L-r*N)*V,e[2]=(v*_-h*y+g*b)*V,e[3]=(f*y-m*_-p*b)*V,e[4]=(l*R-a*L-c*E)*V,e[5]=(t*L-s*R+r*E)*V,e[6]=(h*x-d*_-g*T)*V,e[7]=(u*_-f*x+p*T)*V,e[8]=(a*U-o*R+c*M)*V,e[9]=(n*R-t*U-r*M)*V,e[10]=(d*y-v*x+g*S)*V,e[11]=(m*x-u*y-p*S)*V,e[12]=(o*E-a*N-l*M)*V,e[13]=(t*N-n*E+s*M)*V,e[14]=(v*T-d*b-h*S)*V,e[15]=(u*b-m*T+f*S)*V,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,m=o+o,f=r*c,p=r*u,d=r*m,v=a*u,h=a*m,g=o*m,S=l*c,T=l*u,x=l*m,b=n.x,y=n.y,_=n.z;return s[0]=(1-(v+g))*b,s[1]=(p+x)*b,s[2]=(d-T)*b,s[3]=0,s[4]=(p-x)*y,s[5]=(1-(f+g))*y,s[6]=(h+S)*y,s[7]=0,s[8]=(d+T)*_,s[9]=(h-S)*_,s[10]=(1-(f+v))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Xs.set(s[0],s[1],s[2]).length(),o=Xs.set(s[4],s[5],s[6]).length(),l=Xs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Vn.copy(this);let c=1/a,u=1/o,m=1/l;return Vn.elements[0]*=c,Vn.elements[1]*=c,Vn.elements[2]*=c,Vn.elements[4]*=u,Vn.elements[5]*=u,Vn.elements[6]*=u,Vn.elements[8]*=m,Vn.elements[9]*=m,Vn.elements[10]*=m,t.setFromRotationMatrix(Vn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Cn,l=!1){let c=this.elements,u=2*r/(t-e),m=2*r/(n-s),f=(t+e)/(t-e),p=(n+s)/(n-s),d,v;if(l)d=r/(a-r),v=a*r/(a-r);else if(o===Cn)d=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===ar)d=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=m,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Cn,l=!1){let c=this.elements,u=2/(t-e),m=2/(n-s),f=-(t+e)/(t-e),p=-(n+s)/(n-s),d,v;if(l)d=1/(a-r),v=a/(a-r);else if(o===Cn)d=-2/(a-r),v=-(a+r)/(a-r);else if(o===ar)d=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=m,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Xs=new P,Vn=new Xe,Rm=new P(0,0,0),Cm=new P(1,1,1),ki=new P,ao=new P,vn=new P,af=new Xe,of=new Nt,ln=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],m=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-m,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-at(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return af.makeRotationFromQuaternion(e),this.setFromRotationMatrix(af,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return of.setFromEuler(this),this.setFromQuaternion(of,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ln.DEFAULT_ORDER="XYZ";var cr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Pm=0,lf=new P,qs=new Nt,xi=new Xe,oo=new P,kr=new P,Im=new P,Lm=new Nt,cf=new P(1,0,0),hf=new P(0,1,0),uf=new P(0,0,1),ff={type:"added"},Dm={type:"removed"},Ys={type:"childadded",child:null},qc={type:"childremoved",child:null},Yc=!0,Zc=!0,zt=class i extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=Is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new ln,n=new Nt,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xe},normalMatrix:{value:new $e}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=Yc,this.matrixWorldAutoUpdate=Zc,this.matrixWorldNeedsUpdate=!1,this.layers=new cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qs.setFromAxisAngle(e,t),this.quaternion.multiply(qs),this}rotateOnWorldAxis(e,t){return qs.setFromAxisAngle(e,t),this.quaternion.premultiply(qs),this}rotateX(e){return this.rotateOnAxis(cf,e)}rotateY(e){return this.rotateOnAxis(hf,e)}rotateZ(e){return this.rotateOnAxis(uf,e)}translateOnAxis(e,t){return lf.copy(e).applyQuaternion(this.quaternion),this.position.add(lf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cf,e)}translateY(e){return this.translateOnAxis(hf,e)}translateZ(e){return this.translateOnAxis(uf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?oo.copy(e):oo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(kr,oo,this.up):xi.lookAt(oo,kr,this.up),this.quaternion.setFromRotationMatrix(xi),s&&(xi.extractRotation(s.matrixWorld),qs.setFromRotationMatrix(xi),this.quaternion.premultiply(qs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(We("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ff),Ys.child=e,this.dispatchEvent(Ys),Ys.child=null):We("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Dm),qc.child=e,this.dispatchEvent(qc),qc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ff),Ys.child=e,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,e,Im),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,Lm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let m=l[c];r(e.shapes,m)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),m=a(e.shapes),f=a(e.skeletons),p=a(e.animations),d=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),m.length>0&&(n.shapes=m),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),d.length>0&&(n.nodes=d)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Pn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Pn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Pn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Pn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zc=e}};zt.DEFAULT_UP=new P(0,1,0);var Ht=class extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Nm={type:"move"},hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let h=t.getJointPose(v,n),g=this._getHandJoint(c,v);h!==null&&(g.matrix.fromArray(h.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=h.radius),g.visible=h!==null}let u=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],f=u.position.distanceTo(m.position),p=.02,d=.005;c.inputState.pinching&&f>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Nm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ht;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Dd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gn={h:0,s:0,l:0},ps={h:0,s:0,l:0};function Jc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ue=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ft.workingColorSpace){if(e=Mm(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Jc(a,r,e+1/3),this.g=Jc(a,r,e),this.b=Jc(a,r,e-1/3)}return ft.colorSpaceToWorking(this,s),this}setStyle(e,t=Bt){function n(r){r!==void 0&&parseFloat(r)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bt){let n=Dd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bi(e.r),this.g=bi(e.g),this.b=bi(e.b),this}copyLinearToSRGB(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bt){return ft.workingToColorSpace(on.copy(this),e),Math.round(at(on.r*255,0,255))*65536+Math.round(at(on.g*255,0,255))*256+Math.round(at(on.b*255,0,255))}getHexString(e=Bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(on.copy(this),t);let n=on.r,s=on.g,r=on.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let m=a-o;switch(c=u<=.5?m/(a+o):m/(2-a-o),a){case n:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-n)/m+2;break;case r:l=(n-s)/m+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=Bt){ft.workingToColorSpace(on.copy(this),e);let t=on.r,n=on.g,s=on.b;return e!==Bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Gn),this.setHSL(Gn.h+e,Gn.s+t,Gn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Gn),e.getHSL(ps),Gn.s===0&&(Gn.h=ps.h),ps.s===0&&(ps.h=Gn.h);let n=Vc(Gn.h,ps.h,t),s=Vc(Gn.s,ps.s,t),r=Vc(Gn.l,ps.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new Ue;Ue.NAMES=Dd;var sa=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ue(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},wi=class extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ln,this.environmentIntensity=1,this.environmentRotation=new ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Hn=new P,vi=new P,$c=new P,yi=new P,Zs=new P,Js=new P,df=new P,Kc=new P,Qc=new P,jc=new P,eh=new mt,th=new mt,nh=new mt,ra=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Hn.subVectors(e,t),s.cross(Hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Hn.subVectors(s,t),vi.subVectors(n,t),$c.subVectors(e,t);let a=Hn.dot(Hn),o=Hn.dot(vi),l=Hn.dot($c),c=vi.dot(vi),u=vi.dot($c),m=a*c-o*o;if(m===0)return r.set(0,0,0),null;let f=1/m,p=(c*l-o*u)*f,d=(a*u-o*l)*f;return r.set(1-p-d,d,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,yi.x),l.addScaledVector(a,yi.y),l.addScaledVector(o,yi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return eh.setScalar(0),th.setScalar(0),nh.setScalar(0),eh.fromBufferAttribute(e,t),th.fromBufferAttribute(e,n),nh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(eh,r.x),a.addScaledVector(th,r.y),a.addScaledVector(nh,r.z),a}static isFrontFacing(e,t,n,s){return Hn.subVectors(n,t),vi.subVectors(e,t),Hn.cross(vi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),Hn.cross(vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Zs.subVectors(s,n),Js.subVectors(r,n),Kc.subVectors(e,n);let l=Zs.dot(Kc),c=Js.dot(Kc);if(l<=0&&c<=0)return t.copy(n);Qc.subVectors(e,s);let u=Zs.dot(Qc),m=Js.dot(Qc);if(u>=0&&m<=u)return t.copy(s);let f=l*m-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(Zs,a);jc.subVectors(e,r);let p=Zs.dot(jc),d=Js.dot(jc);if(d>=0&&p<=d)return t.copy(r);let v=p*c-l*d;if(v<=0&&c>=0&&d<=0)return o=c/(c-d),t.copy(n).addScaledVector(Js,o);let h=u*d-p*m;if(h<=0&&m-u>=0&&p-d>=0)return df.subVectors(r,s),o=(m-u)/(m-u+(p-d)),t.copy(s).addScaledVector(df,o);let g=1/(h+v+f);return a=v*g,o=f*g,t.copy(n).addScaledVector(Zs,a).addScaledVector(Js,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xn=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Wn):Wn.fromBufferAttribute(r,a),Wn.applyMatrix4(e.matrixWorld),this.expandByPoint(Wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),lo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),lo.copy(n.boundingBox)),lo.applyMatrix4(e.matrixWorld),this.union(lo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Wn),Wn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Vr),co.subVectors(this.max,Vr),$s.subVectors(e.a,Vr),Ks.subVectors(e.b,Vr),Qs.subVectors(e.c,Vr),!ih(Um,$s,Ks,Qs,co)))return!1;Vi.subVectors(Ks,$s),Gi.subVectors(Qs,Ks),ms.subVectors($s,Qs);let t=[0,-Vi.z,Vi.y,0,-Gi.z,Gi.y,0,-ms.z,ms.y,Vi.z,0,-Vi.x,Gi.z,0,-Gi.x,ms.z,0,-ms.x,-Vi.y,Vi.x,0,-Gi.y,Gi.x,0,-ms.y,ms.x,0];return ih(t,$s,Ks,Qs,co)?(ho.crossVectors(Vi,Gi),t=[ho.x,ho.y,ho.z],ih(t,$s,Ks,Qs,co)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Si=[new P,new P,new P,new P,new P,new P,new P,new P],Wn=new P,lo=new Xn,$s=new P,Ks=new P,Qs=new P,Vi=new P,Gi=new P,ms=new P,Vr=new P,co=new P,ho=new P,gs=new P,Um=[1,0,0,0,1,0,0,0,1];function ih(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){gs.fromArray(i,r);let o=s.x*Math.abs(gs.x)+s.y*Math.abs(gs.y)+s.z*Math.abs(gs.z),l=e.dot(gs),c=t.dot(gs),u=n.dot(gs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Gt=new P,uo=new ce,Fm=0,bt=class extends ai{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Rd,this.updateRanges=[],this.gpuType=_n,this.version=0,this._normalizationScale=e!==void 0?nu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)uo.fromBufferAttribute(this,t),uo.applyMatrix3(e),this.setXY(t,uo.x,uo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):bm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Tm(e,this.array)}};var aa=class extends bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var oa=class extends bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ye=class extends bt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Om=new Xn,Gr=new P,sh=new P,mn=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Om.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gr.subVectors(e,this.center);let t=Gr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Gr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gr.copy(e.center).add(sh)),this.expandByPoint(Gr.copy(e.center).sub(sh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Bm=0,Rn=new Xe,rh=new zt,js=new P,yn=new Xn,Hr=new Xn,ni=new P,fo=new P,po=new P,_t=class i extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=Is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vm(e)?oa:aa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Rn.makeRotationFromQuaternion(e),this.applyMatrix4(Rn),this}rotateX(e){return Rn.makeRotationX(e),this.applyMatrix4(Rn),this}rotateY(e){return Rn.makeRotationY(e),this.applyMatrix4(Rn),this}rotateZ(e){return Rn.makeRotationZ(e),this.applyMatrix4(Rn),this}translate(e,t,n){return Rn.makeTranslation(e,t,n),this.applyMatrix4(Rn),this}scale(e,t,n){return Rn.makeScale(e,t,n),this.applyMatrix4(Rn),this}lookAt(e){return rh.lookAt(e),rh.updateMatrix(),this.applyMatrix4(rh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(js).negate(),this.translate(js.x,js.y,js.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ye(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(fo.addVectors(this.boundingBox.min,yn.min),po.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(fo),this.boundingBox.expandByPoint(po)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&We('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(yn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Hr.setFromBufferAttribute(o),this.morphTargetsRelative?(fo.addVectors(yn.min,Hr.min),po.addVectors(yn.max,Hr.max),yn.expandByPoint(fo),yn.expandByPoint(po)):(yn.expandByPoint(Hr.min),yn.expandByPoint(Hr.max))}yn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)ni.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ni));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)ni.fromBufferAttribute(o,c),l&&(js.fromBufferAttribute(e,c),ni.add(js)),s=Math.max(s,n.distanceToSquared(ni))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&We('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){We("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new bt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let E=0;E<n.count;E++)o[E]=new P,l[E]=new P;let u=new P,m=new P,f=new P,p=new ce,d=new ce,v=new ce,h=new P,g=new P;function S(E,R,N){c[E]=c[R]=c[N]=1,u.fromBufferAttribute(n,E),m.fromBufferAttribute(n,R),f.fromBufferAttribute(n,N),p.fromBufferAttribute(r,E),d.fromBufferAttribute(r,R),v.fromBufferAttribute(r,N),m.sub(u),f.sub(u),d.sub(p),v.sub(p);let U=1/(d.x*v.y-v.x*d.y);isFinite(U)&&(h.copy(m).multiplyScalar(v.y).addScaledVector(f,-d.y).multiplyScalar(U),g.copy(f).multiplyScalar(d.x).addScaledVector(m,-v.x).multiplyScalar(U),o[E].add(h),o[R].add(h),o[N].add(h),l[E].add(g),l[R].add(g),l[N].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let E=0,R=T.length;E<R;++E){let N=T[E],U=N.start,L=N.count;for(let B=U,V=Math.min(e.count,U+L);B<V;B+=3)S(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let x=new P,b=new P,y=new P,_=new P;function M(E){y.fromBufferAttribute(s,E),_.copy(y);let R=o[E];x.copy(R),x.sub(y.multiplyScalar(y.dot(R))).normalize(),x.lengthSq()===0&&(Math.abs(_.x)<.9?x.set(1,0,0):x.set(0,1,0),x.crossVectors(_,x).normalize()),b.crossVectors(_,R);let U=b.dot(l[E])<0?-1:1;a.setXYZW(E,x.x,x.y,x.z,U)}for(let E=0,R=n.count;E<R;++E)c[E]&&M(E);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,u=new P,m=new P;if(e)for(let f=0,p=e.count;f<p;f+=3){let d=e.getX(f+0),v=e.getX(f+1),h=e.getX(f+2);s.fromBufferAttribute(t,d),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,h),u.subVectors(a,r),m.subVectors(s,r),u.cross(m),o.fromBufferAttribute(n,d),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,h),o.add(u),l.add(u),c.add(u),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(h,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),m.subVectors(s,r),u.cross(m),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ni.fromBufferAttribute(e,t),ni.normalize(),e.setXYZ(t,ni.x,ni.y,ni.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,m=o.normalized,f=new c.constructor(l.length*u),p=0,d=0;for(let v=0,h=l.length;v<h;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*u;for(let g=0;g<u;g++)f[d++]=c[p++]}return new bt(f,u,m)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,m=c.length;u<m;u++){let f=c[u],p=e(f,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let m=0,f=c.length;m<f;m++){let p=c[m];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],m=r[c];for(let f=0,p=m.length;f<p;f++)u.push(m[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let m=a[c];this.addGroup(m.start,m.count,m.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ah=new P,zm=new P,km=new $e,Sn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ah.subVectors(n,t).cross(zm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(ah),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||km.getNormalMatrix(e),s=this.coplanarPoint(ah).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Vm=0,qn=class extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=Is(),this.name="",this.type="Material",this.blending=Mr,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nh,this.blendDst=Uh,this.blendEquation=Rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Md,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vo,this.stencilZFail=Vo,this.stencilZPass=Vo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ue().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Sn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ce().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Mi=new P,oh=new P,mo=new P,go=new P,Wi=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mi.copy(this.origin).addScaledVector(this.direction,t),Mi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){oh.copy(e).add(t).multiplyScalar(.5),mo.copy(t).sub(e).normalize(),go.copy(this.origin).sub(oh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(mo),o=go.dot(this.direction),l=-go.dot(mo),c=go.lengthSq(),u=Math.abs(1-a*a),m,f,p,d;if(u>0)if(m=a*l-o,f=a*o-l,d=r*u,m>=0)if(f>=-d)if(f<=d){let v=1/u;m*=v,f*=v,p=m*(m+a*f+2*o)+f*(a*m+f+2*l)+c}else f=r,m=Math.max(0,-(a*f+o)),p=-m*m+f*(f+2*l)+c;else f=-r,m=Math.max(0,-(a*f+o)),p=-m*m+f*(f+2*l)+c;else f<=-d?(m=Math.max(0,-(-a*r+o)),f=m>0?-r:Math.min(Math.max(-r,-l),r),p=-m*m+f*(f+2*l)+c):f<=d?(m=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(m=Math.max(0,-(a*r+o)),f=m>0?r:Math.min(Math.max(-r,-l),r),p=-m*m+f*(f+2*l)+c);else f=a>0?-r:r,m=Math.max(0,-(a*f+o)),p=-m*m+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(oh).addScaledVector(mo,f),p}intersectSphere(e,t){if(e.radius<0)return null;Mi.subVectors(e.center,this.origin);let n=Mi.dot(this.direction),s=Mi.dot(Mi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,m=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(e.min.z-f.z)*m,l=(e.max.z-f.z)*m):(o=(e.max.z-f.z)*m,l=(e.min.z-f.z)*m),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Mi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,m=e.x-a.x,f=e.y-a.y,p=e.z-a.z,d=t.x-a.x,v=t.y-a.y,h=t.z-a.z,g=n.x-a.x,S=n.y-a.y,T=n.z-a.z,x=Math.abs(l),b=Math.abs(c),y=Math.abs(u),_,M,E,R,N,U,L,B,V,z,k,X;if(x>=b&&x>=y?(E=l,U=m,V=d,X=g,l>=0?(_=c,M=u,R=f,N=p,L=v,B=h,z=S,k=T):(_=u,M=c,R=p,N=f,L=h,B=v,z=T,k=S)):b>=y?(E=c,U=f,V=v,X=S,c>=0?(_=u,M=l,R=p,N=m,L=h,B=d,z=T,k=g):(_=l,M=u,R=m,N=p,L=d,B=h,z=g,k=T)):(E=u,U=p,V=h,X=T,u>=0?(_=l,M=c,R=m,N=f,L=d,B=v,z=g,k=S):(_=c,M=l,R=f,N=m,L=v,B=d,z=S,k=g)),E===0)return null;let q=_/E,J=M/E,le=1/E,Te=R-q*U,Ge=N-J*U,Z=L-q*V,pe=B-J*V,Re=z-q*X,Be=k-J*X,ye=Re*pe-Be*Z,Oe=Te*Be-Ge*Re,wt=Z*Ge-pe*Te;if(s){if(ye<0||Oe<0||wt<0)return null}else if((ye<0||Oe<0||wt<0)&&(ye>0||Oe>0||wt>0))return null;let Pe=ye+Oe+wt;if(Pe===0)return null;let it=le*(ye*U+Oe*V+wt*X);return(Pe>0?it<0:it>0)?null:this.at(it/Pe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},In=class extends qn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},pf=new Xe,_s=new Wi,_o=new mn,mf=new P,xo=new P,vo=new P,yo=new P,gf=new P,_f=new P,xf=new P,So=new ce,Mo=new ce,bo=new ce,lh=new mt,To=new mt,vf=new P,wo=new P,nt=class extends zt{constructor(e=new _t,t=new In){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){To.setScalar(0);for(let c=0,u=a.length;c<u;c++){let m=l[c];m!==0&&(lh.fromBufferAttribute(a[c],t),o?To.addScaledVector(lh,m):To.addScaledVector(lh.sub(n),m))}n.add(To)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(r),_s.copy(e.ray).recast(e.near),!(_o.containsPoint(_s.origin)===!1&&(_s.intersectSphere(_o,mf)===null||_s.origin.distanceToSquared(mf)>(e.far-e.near)**2))&&(pf.copy(r).invert(),_s.copy(e.ray).applyMatrix4(pf),!(n.boundingBox!==null&&_s.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,_s)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,m=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,v=f.length;d<v;d++){let h=f[d],g=a[h.materialIndex],S=Math.max(h.start,p.start),T=Math.min(o.count,Math.min(h.start+h.count,p.start+p.count));for(let x=S,b=T;x<b;x+=3){let y=o.getX(x),_=o.getX(x+1),M=o.getX(x+2);s=Ao(this,g,e,n,c,u,m,y,_,M),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=h.materialIndex,t.push(s))}}else{let d=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let h=d,g=v;h<g;h+=3){let S=o.getX(h),T=o.getX(h+1),x=o.getX(h+2);s=Ao(this,a,e,n,c,u,m,S,T,x),s&&(s.faceIndex=Math.floor(h/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let d=0,v=f.length;d<v;d++){let h=f[d],g=a[h.materialIndex],S=Math.max(h.start,p.start),T=Math.min(l.count,Math.min(h.start+h.count,p.start+p.count));for(let x=S,b=T;x<b;x+=3){let y=x,_=x+1,M=x+2;s=Ao(this,g,e,n,c,u,m,y,_,M),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=h.materialIndex,t.push(s))}}else{let d=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let h=d,g=v;h<g;h+=3){let S=h,T=h+1,x=h+2;s=Ao(this,a,e,n,c,u,m,S,T,x),s&&(s.faceIndex=Math.floor(h/3),t.push(s))}}}};function Gm(i,e,t,n,s,r,a,o){let l;if(e.side===qt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ji,o),l===null)return null;wo.copy(o),wo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(wo);return c<t.near||c>t.far?null:{distance:c,point:wo.clone(),object:i}}function Ao(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,xo),i.getVertexAttribute("position",l,vo),i.getVertexAttribute("position",c,yo);let u=Gm(i,e,t,n,xo,vo,yo,vf);if(u){let m=new P;ra.getBarycoord(vf,xo,vo,yo,m),s&&(i.getVertexAttribute("uv",o,So),i.getVertexAttribute("uv",l,Mo),i.getVertexAttribute("uv",c,bo),u.uv=new ce().addScaledVector(So,m.x).addScaledVector(Mo,m.y).addScaledVector(bo,m.z)),r&&(i.getVertexAttribute("uv1",o,So),i.getVertexAttribute("uv1",l,Mo),i.getVertexAttribute("uv1",c,bo),u.uv1=new ce().addScaledVector(So,m.x).addScaledVector(Mo,m.y).addScaledVector(bo,m.z)),a&&(i.getVertexAttribute("normal",o,gf),i.getVertexAttribute("normal",l,_f),i.getVertexAttribute("normal",c,xf),u.normal=new P().addScaledVector(gf,m.x).addScaledVector(_f,m.y).addScaledVector(xf,m.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new P,materialIndex:0};ra.getNormal(xo,vo,yo,f.normal),u.face=f,u.barycoord=m}return u}var Wr=new mt,yf=new mt,Sf=new mt,Mf=new mt,Xr=new mt,Eo=new P,ch=new mn,bf=new Xe,hh=new Wi,la=class extends nt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=gh,this.bindMatrix=new Xe,this.bindMatrixInverse=new Xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Xn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Eo),this.boundingBox.expandByPoint(Eo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new mn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Eo),this.boundingSphere.expandByPoint(Eo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ch.copy(this.boundingSphere),ch.applyMatrix4(s),e.ray.intersectsSphere(ch)!==!1&&(bf.copy(s).invert(),hh.copy(e.ray).applyMatrix4(bf),!(this.boundingBox!==null&&hh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,hh)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Xr.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Xr),n.x=Xr.x,n.y=Xr.y,n.z=Xr.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new mt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===gh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===xd?this.bindMatrixInverse.copy(this.bindMatrix).invert():ke("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;yf.fromBufferAttribute(s.attributes.skinIndex,e),Sf.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Wr.copy(t),t.set(0,0,0,0)):(Wr.set(t.x,t.y,t.z,1),t.set(0,0,0)),Wr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Sf.getComponent(r);if(a!==0){let o=yf.getComponent(r);Mf.copy(Wr).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(Mf,a)}}return t.isVector4&&(t.w=Wr.w),t.applyMatrix4(this.bindMatrixInverse)}},ur=class extends zt{constructor(){super(),this.isBone=!0,this.type="Bone"}},fr=class extends Xt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Dt,u=Dt,m,f){super(null,a,o,l,c,u,s,r,m,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Tf=new Xe,Hm=new Xe,ca=class i{constructor(e=[],t=[]){this.uuid=Is(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ke("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Xe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Xe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Hm;Tf.multiplyMatrices(o,t[r]),Tf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new fr(t,e,e,Nn,_n);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(ke("Skeleton: No bone found with UUID:",r),a=new ur),this.bones.push(a),this.boneInverses.push(new Xe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Xi=class extends bt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},er=new Xe,wf=new Xe,Ro=[],Af=new Xn,Wm=new Xe,qr=new nt,Yr=new mn,Yn=class extends nt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Xi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Wm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Xn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,er),Af.copy(e.boundingBox).applyMatrix4(er),this.boundingBox.union(Af)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new mn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,er),Yr.copy(e.boundingSphere).applyMatrix4(er),this.boundingSphere.union(Yr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(qr.geometry=this.geometry,qr.material=this.material,qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yr.copy(this.boundingSphere),Yr.applyMatrix4(n),e.ray.intersectsSphere(Yr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,er),wf.multiplyMatrices(n,er),qr.matrixWorld=wf,qr.raycast(e,Ro);for(let a=0,o=Ro.length;a<o;a++){let l=Ro[a];l.instanceId=r,l.object=this,t.push(l)}Ro.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Xi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new fr(new Float32Array(s*this.count),s,this.count,Rl,_n));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},xs=new mn,Xm=new ce(.5,.5),Co=new P,qi=class{constructor(e=new Sn,t=new Sn,n=new Sn,s=new Sn,r=new Sn,a=new Sn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Cn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],m=r[5],f=r[6],p=r[7],d=r[8],v=r[9],h=r[10],g=r[11],S=r[12],T=r[13],x=r[14],b=r[15];if(s[0].setComponents(c-a,p-u,g-d,b-S).normalize(),s[1].setComponents(c+a,p+u,g+d,b+S).normalize(),s[2].setComponents(c+o,p+m,g+v,b+T).normalize(),s[3].setComponents(c-o,p-m,g-v,b-T).normalize(),n)s[4].setComponents(l,f,h,x).normalize(),s[5].setComponents(c-l,p-f,g-h,b-x).normalize();else if(s[4].setComponents(c-l,p-f,g-h,b-x).normalize(),t===Cn)s[5].setComponents(c+l,p+f,g+h,b+x).normalize();else if(t===ar)s[5].setComponents(l,f,h,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(e){xs.center.set(0,0,0);let t=Xm.distanceTo(e.center);return xs.radius=.7071067811865476+t,xs.applyMatrix4(e.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Co.x=s.normal.x>0?e.max.x:e.min.x,Co.y=s.normal.y>0?e.max.y:e.min.y,Co.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Co)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ef=new Xe,el=class i{constructor(){this.coordinateSystem=Cn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Ef.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new qi),n[s].setFromProjectionMatrix(Ef,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new qi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var tl=class extends qn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},nl=new P,il=new P,Rf=new Xe,Zr=new Wi,Po=new mn,uh=new P,Cf=new P,sl=class extends zt{constructor(e=new _t,t=new tl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)nl.fromBufferAttribute(t,s-1),il.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=nl.distanceTo(il);e.setAttribute("lineDistance",new Ye(n,1))}else ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Po.copy(n.boundingSphere),Po.applyMatrix4(s),Po.radius+=r,e.ray.intersectsSphere(Po)===!1)return;Rf.copy(s).invert(),Zr.copy(e.ray).applyMatrix4(Rf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let p=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let v=p,h=d-1;v<h;v+=c){let g=u.getX(v),S=u.getX(v+1),T=Io(this,e,Zr,l,g,S,v);T&&t.push(T)}if(this.isLineLoop){let v=u.getX(d-1),h=u.getX(p),g=Io(this,e,Zr,l,v,h,d-1);g&&t.push(g)}}else{let p=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let v=p,h=d-1;v<h;v+=c){let g=Io(this,e,Zr,l,v,v+1,v);g&&t.push(g)}if(this.isLineLoop){let v=Io(this,e,Zr,l,d-1,p,d-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Io(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(nl.fromBufferAttribute(o,s),il.fromBufferAttribute(o,r),t.distanceSqToSegment(nl,il,uh,Cf)>n)return;uh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(uh);if(!(c<e.near||c>e.far))return{distance:c,point:Cf.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Pf=new P,If=new P,ha=class extends sl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Pf.fromBufferAttribute(t,s),If.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Pf.distanceTo(If);e.setAttribute("lineDistance",new Ye(n,1))}else ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var dr=class extends qn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Lf=new Xe,Sh=new Wi,Lo=new mn,Do=new P,pr=class extends zt{constructor(e=new _t,t=new dr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Lo.copy(n.boundingSphere),Lo.applyMatrix4(s),Lo.radius+=r,e.ray.intersectsSphere(Lo)===!1)return;Lf.copy(s).invert(),Sh.copy(e.ray).applyMatrix4(Lf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,m=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let d=f,v=p;d<v;d++){let h=c.getX(d);Do.fromBufferAttribute(m,h),Df(Do,h,l,s,e,t,this)}}else{let f=Math.max(0,a.start),p=Math.min(m.count,a.start+a.count);for(let d=f,v=p;d<v;d++)Do.fromBufferAttribute(m,d),Df(Do,d,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Df(i,e,t,n,s,r,a){let o=Sh.distanceSqToPoint(i);if(o<t){let l=new P;Sh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ua=class extends Xt{constructor(e=[],t=Ri,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ys=class extends Xt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ai=class extends Xt{constructor(e,t,n=Jn,s,r,a,o=Dt,l=Dt,c,u=ri,m=1){if(u!==ri&&u!==oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:m};super(f,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new lr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},fa=class extends Ai{constructor(e,t=Jn,n=Ri,s,r,a=Dt,o=Dt,l,c=ri){let u={width:e,height:e,depth:1},m=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},da=class extends Xt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ln=class i extends _t{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],m=[],f=0,p=0;d("z","y","x",-1,-1,n,t,e,a,r,0),d("z","y","x",1,-1,n,t,-e,a,r,1),d("x","z","y",1,1,e,n,t,s,a,2),d("x","z","y",1,-1,e,n,-t,s,a,3),d("x","y","z",1,-1,e,t,n,s,r,4),d("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ye(c,3)),this.setAttribute("normal",new Ye(u,3)),this.setAttribute("uv",new Ye(m,2));function d(v,h,g,S,T,x,b,y,_,M,E){let R=x/_,N=b/M,U=x/2,L=b/2,B=y/2,V=_+1,z=M+1,k=0,X=0,q=new P;for(let J=0;J<z;J++){let le=J*N-L;for(let Te=0;Te<V;Te++){let Ge=Te*R-U;q[v]=Ge*S,q[h]=le*T,q[g]=B,c.push(q.x,q.y,q.z),q[v]=0,q[h]=0,q[g]=y>0?1:-1,u.push(q.x,q.y,q.z),m.push(Te/_),m.push(1-J/M),k+=1}}for(let J=0;J<M;J++)for(let le=0;le<_;le++){let Te=f+le+V*J,Ge=f+le+V*(J+1),Z=f+(le+1)+V*(J+1),pe=f+(le+1)+V*J;l.push(Te,Ge,pe),l.push(Ge,Z,pe),X+=6}o.addGroup(p,X,E),p+=X,f+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var mr=class i extends _t{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new P,u=new ce;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let m=0,f=3;m<=t;m++,f+=3){let p=n+m/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,l.push(u.x,u.y)}for(let m=1;m<=t;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new Ye(a,3)),this.setAttribute("normal",new Ye(o,3)),this.setAttribute("uv",new Ye(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Zn=class i extends _t{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],m=[],f=[],p=[],d=0,v=[],h=n/2,g=0;S(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new Ye(m,3)),this.setAttribute("normal",new Ye(f,3)),this.setAttribute("uv",new Ye(p,2));function S(){let x=new P,b=new P,y=0,_=(t-e)/n;for(let M=0;M<=r;M++){let E=[],R=M/r,N=R*(t-e)+e;for(let U=0;U<=s;U++){let L=U/s,B=L*l+o,V=Math.sin(B),z=Math.cos(B);b.x=N*V,b.y=-R*n+h,b.z=N*z,m.push(b.x,b.y,b.z),x.set(V,_,z).normalize(),f.push(x.x,x.y,x.z),p.push(L,1-R),E.push(d++)}v.push(E)}for(let M=0;M<s;M++)for(let E=0;E<r;E++){let R=v[E][M],N=v[E+1][M],U=v[E+1][M+1],L=v[E][M+1];(e>0||E!==0)&&(u.push(R,N,L),y+=3),(t>0||E!==r-1)&&(u.push(N,U,L),y+=3)}c.addGroup(g,y,0),g+=y}function T(x){let b=d,y=new ce,_=new P,M=0,E=x===!0?e:t,R=x===!0?1:-1;for(let U=1;U<=s;U++)m.push(0,h*R,0),f.push(0,R,0),p.push(.5,.5),d++;let N=d;for(let U=0;U<=s;U++){let B=U/s*l+o,V=Math.cos(B),z=Math.sin(B);_.x=E*z,_.y=h*R,_.z=E*V,m.push(_.x,_.y,_.z),f.push(0,R,0),y.x=V*.5+.5,y.y=z*.5*R+.5,p.push(y.x,y.y),d++}for(let U=0;U<s;U++){let L=b+U,B=N+U;x===!0?u.push(B,B+1,L):u.push(B+1,B,L),M+=3}c.addGroup(g,M,x===!0?1:2),g+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},pa=class i extends Zn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],f=n[s+1]-u,p=(a-u)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ce:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,s=[],r=[],a=[],o=new P,l=new Xe;for(let p=0;p<=e;p++){let d=p/e;s[p]=this.getTangentAt(d,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),m=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),m<=c&&(c=m,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos(at(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,d))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(at(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let d=1;d<=e;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],p*d)),a[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},gr=class extends Mn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ce){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),m=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*u-p*m+this.aX,c=f*m+p*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},rl=class extends gr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function iu(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,m){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+m)+(l-o)/m;f*=u,p*=u,s(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Nf=new P,Uf=new P,fh=new iu,dh=new iu,ph=new iu,_r=class extends Mn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Uf.subVectors(s[0],s[1]).add(s[0]),c=Uf);let m=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Nf.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Nf),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(m),p),v=Math.pow(m.distanceToSquared(f),p),h=Math.pow(f.distanceToSquared(u),p);v<1e-4&&(v=1),d<1e-4&&(d=v),h<1e-4&&(h=v),fh.initNonuniformCatmullRom(c.x,m.x,f.x,u.x,d,v,h),dh.initNonuniformCatmullRom(c.y,m.y,f.y,u.y,d,v,h),ph.initNonuniformCatmullRom(c.z,m.z,f.z,u.z,d,v,h)}else this.curveType==="catmullrom"&&(fh.initCatmullRom(c.x,m.x,f.x,u.x,this.tension),dh.initCatmullRom(c.y,m.y,f.y,u.y,this.tension),ph.initCatmullRom(c.z,m.z,f.z,u.z,this.tension));return n.set(fh.calc(l),dh.calc(l),ph.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ff(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function qm(i,e){let t=1-i;return t*t*e}function Ym(i,e){return 2*(1-i)*i*e}function Zm(i,e){return i*i*e}function $r(i,e,t,n){return qm(i,e)+Ym(i,t)+Zm(i,n)}function Jm(i,e){let t=1-i;return t*t*t*e}function $m(i,e){let t=1-i;return 3*t*t*i*e}function Km(i,e){return 3*(1-i)*i*i*e}function Qm(i,e){return i*i*i*e}function Kr(i,e,t,n,s){return Jm(i,e)+$m(i,t)+Km(i,n)+Qm(i,s)}var ma=class extends Mn{constructor(e=new ce,t=new ce,n=new ce,s=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ce){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Kr(e,s.x,r.x,a.x,o.x),Kr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},al=class extends Mn{constructor(e=new P,t=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Kr(e,s.x,r.x,a.x,o.x),Kr(e,s.y,r.y,a.y,o.y),Kr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ga=class extends Mn{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ol=class extends Mn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_a=class extends Mn{constructor(e=new ce,t=new ce,n=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ce){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set($r(e,s.x,r.x,a.x),$r(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xa=class extends Mn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set($r(e,s.x,r.x,a.x),$r(e,s.y,r.y,a.y),$r(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},va=class extends Mn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],m=s[a>s.length-3?s.length-1:a+2];return n.set(Ff(o,l.x,c.x,u.x,m.x),Ff(o,l.y,c.y,u.y,m.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ce().fromArray(s))}return this}},ll=Object.freeze({__proto__:null,ArcCurve:rl,CatmullRomCurve3:_r,CubicBezierCurve:ma,CubicBezierCurve3:al,EllipseCurve:gr,LineCurve:ga,LineCurve3:ol,QuadraticBezierCurve:_a,QuadraticBezierCurve3:xa,SplineCurve:va}),cl=class extends Mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ll[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ll[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ya=class extends cl{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ga(this.currentPoint.clone(),new ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new _a(this.currentPoint.clone(),new ce(e,t),new ce(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new ma(this.currentPoint.clone(),new ce(e,t),new ce(n,s),new ce(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new va(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new gr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let m=c.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Yi=class extends ya{constructor(e){super(e),this.uuid=Is(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ya().fromJSON(s))}return this}};function jm(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Nd(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=s0(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let u=o,m=l;for(let f=t;f<s;f+=t){let p=i[f],d=i[f+1];p<o&&(o=p),d<l&&(l=d),p>u&&(u=p),d>m&&(m=d)}c=Math.max(u-o,m-l),c=c!==0?32767/c:0}return Sa(r,a,t,o,l,c,0),a}function Nd(i,e,t,n,s){let r;if(s===m0(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Of(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Of(a/n|0,i[a],i[a+1],r);return r&&xr(r,r.next)&&(ba(r),r=r.next),r}function Ss(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(xr(t,t.next)||Lt(t.prev,t,t.next)===0)){if(ba(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Sa(i,e,t,n,s,r,a){if(!i)return;!a&&r&&c0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?t0(i,n,s,r):e0(i)){e.push(l.i,i.i,c.i),ba(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=n0(Ss(i),e),Sa(i,e,t,n,s,r,2)):a===2&&i0(i,e,t,n,s,r):Sa(Ss(i),e,t,n,s,r,1);break}}}function e0(i){let e=i.prev,t=i,n=i.next;if(Lt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(s,r,a),m=Math.min(o,l,c),f=Math.max(s,r,a),p=Math.max(o,l,c),d=n.next;for(;d!==e;){if(d.x>=u&&d.x<=f&&d.y>=m&&d.y<=p&&Jr(s,o,r,l,a,c,d.x,d.y)&&Lt(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function t0(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Lt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,m=r.y,f=a.y,p=Math.min(o,l,c),d=Math.min(u,m,f),v=Math.max(o,l,c),h=Math.max(u,m,f),g=Mh(p,d,e,t,n),S=Mh(v,h,e,t,n),T=i.prevZ,x=i.nextZ;for(;T&&T.z>=g&&x&&x.z<=S;){if(T.x>=p&&T.x<=v&&T.y>=d&&T.y<=h&&T!==s&&T!==a&&Jr(o,u,l,m,c,f,T.x,T.y)&&Lt(T.prev,T,T.next)>=0||(T=T.prevZ,x.x>=p&&x.x<=v&&x.y>=d&&x.y<=h&&x!==s&&x!==a&&Jr(o,u,l,m,c,f,x.x,x.y)&&Lt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;T&&T.z>=g;){if(T.x>=p&&T.x<=v&&T.y>=d&&T.y<=h&&T!==s&&T!==a&&Jr(o,u,l,m,c,f,T.x,T.y)&&Lt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;x&&x.z<=S;){if(x.x>=p&&x.x<=v&&x.y>=d&&x.y<=h&&x!==s&&x!==a&&Jr(o,u,l,m,c,f,x.x,x.y)&&Lt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function n0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!xr(n,s)&&Fd(n,t,t.next,s)&&Ma(n,s)&&Ma(s,n)&&(e.push(n.i,t.i,s.i),ba(t),ba(t.next),t=i=s),t=t.next}while(t!==i);return Ss(t)}function i0(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&f0(a,o)){let l=Od(a,o);a=Ss(a,a.next),l=Ss(l,l.next),Sa(a,e,t,n,s,r,0),Sa(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function s0(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Nd(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(u0(c))}s.sort(r0);for(let r=0;r<s.length;r++)t=a0(s[r],t);return t}function r0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function a0(i,e){let t=o0(i,e);if(!t)return e;let n=Od(t,i);return Ss(n,n.next),Ss(t,t.next)}function o0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(xr(i,t))return t;do{if(xr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let m=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(m<=n&&m>r&&(r=m,a=t.x<t.next.x?t:t.next,m===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Ud(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let m=Math.abs(s-t.y)/(n-t.x);Ma(t,i)&&(m<u||m===u&&(t.x>a.x||t.x===a.x&&l0(a,t)))&&(a=t,u=m)}t=t.next}while(t!==o);return a}function l0(i,e){return Lt(i.prev,i,e.prev)<0&&Lt(e.next,i,i.next)<0}function c0(i,e,t,n){let s=i;do s.z===0&&(s.z=Mh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,h0(s)}function h0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Mh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function u0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ud(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Jr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Ud(i,e,t,n,s,r,a,o)}function f0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!d0(i,e)&&(Ma(i,e)&&Ma(e,i)&&p0(i,e)&&(Lt(i.prev,i,e.prev)||Lt(i,e.prev,e))||xr(i,e)&&Lt(i.prev,i,i.next)>0&&Lt(e.prev,e,e.next)>0)}function Lt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function xr(i,e){return i.x===e.x&&i.y===e.y}function Fd(i,e,t,n){let s=Uo(Lt(i,e,t)),r=Uo(Lt(i,e,n)),a=Uo(Lt(t,n,i)),o=Uo(Lt(t,n,e));return!!(s!==r&&a!==o||s===0&&No(i,t,e)||r===0&&No(i,n,e)||a===0&&No(t,i,n)||o===0&&No(t,e,n))}function No(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Uo(i){return i>0?1:i<0?-1:0}function d0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Fd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ma(i,e){return Lt(i.prev,i,i.next)<0?Lt(i,e,i.next)>=0&&Lt(i,i.prev,e)>=0:Lt(i,e,i.prev)<0||Lt(i,i.next,e)<0}function p0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Od(i,e){let t=bh(i.i,i.x,i.y),n=bh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Of(i,e,t,n){let s=bh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ba(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function bh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function m0(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Th=class{static triangulate(e,t,n=2){return jm(e,t,n)}},vs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Bf(e),zf(n,e);let a=e.length;t.forEach(Bf);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,zf(n,t[l]);let o=Th.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Bf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function zf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ms=class i extends _t{constructor(e=new Yi([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Ye(s,3)),this.setAttribute("uv",new Ye(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,m=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,d=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,h=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:g0,T,x=!1,b,y,_,M;if(g){T=g.getSpacedPoints(u),x=!0,f=!1;let ee=g.isCatmullRomCurve3?g.closed:!1;b=g.computeFrenetFrames(u,ee),y=new P,_=new P,M=new P}f||(h=0,p=0,d=0,v=0);let E=o.extractPoints(c),R=E.shape,N=E.holes;!vs.isClockWise(R)&&(R=R.reverse());for(let ee=0,he=N.length;ee<he;ee++){let te=N[ee];vs.isClockWise(te)&&(N[ee]=te.reverse())}function L(ee){let te=10000000000000001e-36,ie=ee[0];for(let se=1;se<=ee.length;se++){let Ee=se%ee.length,Ce=ee[Ee],tt=Ce.x-ie.x,me=Ce.y-ie.y,Qe=tt*tt+me*me,D=Math.max(Math.abs(Ce.x),Math.abs(Ce.y),Math.abs(ie.x),Math.abs(ie.y)),pt=te*D*D;if(Qe<=pt){ee.splice(Ee,1),se--;continue}ie=Ce}}L(R),N.forEach(L);let B=N.length,V=R;for(let ee=0;ee<B;ee++){let he=N[ee];R=R.concat(he)}function z(ee,he,te){return he||We("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(he,te)}let k=R.length;function X(ee,he,te){let ie,se,Ee,Ce=ee.x-he.x,tt=ee.y-he.y,me=te.x-ee.x,Qe=te.y-ee.y,D=Ce*Ce+tt*tt,pt=Ce*Qe-tt*me;if(Math.abs(pt)>Number.EPSILON){let Ze=Math.sqrt(D),vt=Math.sqrt(me*me+Qe*Qe),fe=he.x-tt/Ze,Ft=he.y+Ce/Ze,He=te.x-Qe/vt,Ke=te.y+me/vt,C=((He-fe)*Qe-(Ke-Ft)*me)/(Ce*Qe-tt*me);ie=fe+Ce*C-ee.x,se=Ft+tt*C-ee.y;let w=ie*ie+se*se;if(w<=2)return new ce(ie,se);Ee=Math.sqrt(w/2)}else{let Ze=!1;Ce>Number.EPSILON?me>Number.EPSILON&&(Ze=!0):Ce<-Number.EPSILON?me<-Number.EPSILON&&(Ze=!0):Math.sign(tt)===Math.sign(Qe)&&(Ze=!0),Ze?(ie=-tt,se=Ce,Ee=Math.sqrt(D)):(ie=Ce,se=tt,Ee=Math.sqrt(D/2))}return new ce(ie/Ee,se/Ee)}let q=[];for(let ee=0,he=V.length,te=he-1,ie=ee+1;ee<he;ee++,te++,ie++)te===he&&(te=0),ie===he&&(ie=0),q[ee]=X(V[ee],V[te],V[ie]);let J=[],le,Te=q.concat();for(let ee=0,he=B;ee<he;ee++){let te=N[ee];le=[];for(let ie=0,se=te.length,Ee=se-1,Ce=ie+1;ie<se;ie++,Ee++,Ce++)Ee===se&&(Ee=0),Ce===se&&(Ce=0),le[ie]=X(te[ie],te[Ee],te[Ce]);J.push(le),Te=Te.concat(le)}let Ge;if(h===0)Ge=vs.triangulateShape(V,N);else{let ee=[],he=[];for(let te=0;te<h;te++){let ie=te/h,se=p*Math.cos(ie*Math.PI/2),Ee=d*Math.sin(ie*Math.PI/2)+v;for(let Ce=0,tt=V.length;Ce<tt;Ce++){let me=z(V[Ce],q[Ce],Ee);Oe(me.x,me.y,-se),ie===0&&ee.push(me)}for(let Ce=0,tt=B;Ce<tt;Ce++){let me=N[Ce];le=J[Ce];let Qe=[];for(let D=0,pt=me.length;D<pt;D++){let Ze=z(me[D],le[D],Ee);Oe(Ze.x,Ze.y,-se),ie===0&&Qe.push(Ze)}ie===0&&he.push(Qe)}}Ge=vs.triangulateShape(ee,he)}let Z=Ge.length,pe=d+v;for(let ee=0;ee<k;ee++){let he=f?z(R[ee],Te[ee],pe):R[ee];x?(_.copy(b.normals[0]).multiplyScalar(he.x),y.copy(b.binormals[0]).multiplyScalar(he.y),M.copy(T[0]).add(_).add(y),Oe(M.x,M.y,M.z)):Oe(he.x,he.y,0)}for(let ee=1;ee<=u;ee++)for(let he=0;he<k;he++){let te=f?z(R[he],Te[he],pe):R[he];x?(_.copy(b.normals[ee]).multiplyScalar(te.x),y.copy(b.binormals[ee]).multiplyScalar(te.y),M.copy(T[ee]).add(_).add(y),Oe(M.x,M.y,M.z)):Oe(te.x,te.y,m/u*ee)}for(let ee=h-1;ee>=0;ee--){let he=ee/h,te=p*Math.cos(he*Math.PI/2),ie=d*Math.sin(he*Math.PI/2)+v;for(let se=0,Ee=V.length;se<Ee;se++){let Ce=z(V[se],q[se],ie);Oe(Ce.x,Ce.y,m+te)}for(let se=0,Ee=N.length;se<Ee;se++){let Ce=N[se];le=J[se];for(let tt=0,me=Ce.length;tt<me;tt++){let Qe=z(Ce[tt],le[tt],ie);x?Oe(Qe.x,Qe.y+T[u-1].y,T[u-1].x+te):Oe(Qe.x,Qe.y,m+te)}}}Re(),Be();function Re(){let ee=s.length/3;if(f){let he=0,te=k*he;for(let ie=0;ie<Z;ie++){let se=Ge[ie];wt(se[2]+te,se[1]+te,se[0]+te)}he=u+h*2,te=k*he;for(let ie=0;ie<Z;ie++){let se=Ge[ie];wt(se[0]+te,se[1]+te,se[2]+te)}}else{for(let he=0;he<Z;he++){let te=Ge[he];wt(te[2],te[1],te[0])}for(let he=0;he<Z;he++){let te=Ge[he];wt(te[0]+k*u,te[1]+k*u,te[2]+k*u)}}n.addGroup(ee,s.length/3-ee,0)}function Be(){let ee=s.length/3,he=0;ye(V,he),he+=V.length;for(let te=0,ie=N.length;te<ie;te++){let se=N[te];ye(se,he),he+=se.length}n.addGroup(ee,s.length/3-ee,1)}function ye(ee,he){let te=ee.length;for(;--te>=0;){let ie=te,se=te-1;se<0&&(se=ee.length-1);for(let Ee=0,Ce=u+h*2;Ee<Ce;Ee++){let tt=k*Ee,me=k*(Ee+1),Qe=he+ie+tt,D=he+se+tt,pt=he+se+me,Ze=he+ie+me;Pe(Qe,D,pt,Ze)}}}function Oe(ee,he,te){l.push(ee),l.push(he),l.push(te)}function wt(ee,he,te){it(ee),it(he),it(te);let ie=s.length/3,se=S.generateTopUV(n,s,ie-3,ie-2,ie-1);j(se[0]),j(se[1]),j(se[2])}function Pe(ee,he,te,ie){it(ee),it(he),it(ie),it(he),it(te),it(ie);let se=s.length/3,Ee=S.generateSideWallUV(n,s,se-6,se-3,se-2,se-1);j(Ee[0]),j(Ee[1]),j(Ee[3]),j(Ee[1]),j(Ee[2]),j(Ee[3])}function it(ee){s.push(l[ee*3+0]),s.push(l[ee*3+1]),s.push(l[ee*3+2])}function j(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return _0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ll[s.type]().fromJSON(s)),new i(n,e.options)}},g0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new ce(r,a),new ce(o,l),new ce(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],m=e[n*3+2],f=e[s*3],p=e[s*3+1],d=e[s*3+2],v=e[r*3],h=e[r*3+1],g=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new ce(a,1-l),new ce(c,1-m),new ce(f,1-d),new ce(v,1-g)]:[new ce(o,1-l),new ce(u,1-m),new ce(p,1-d),new ce(h,1-g)]}};function _0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ta=class i extends _t{constructor(e=[new ce(0,-.5),new ce(.5,0),new ce(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=at(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,m=new P,f=new ce,p=new P,d=new P,v=new P,h=0,g=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:h=e[S+1].x-e[S].x,g=e[S+1].y-e[S].y,p.x=g*1,p.y=-h,p.z=g*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:h=e[S+1].x-e[S].x,g=e[S+1].y-e[S].y,p.x=g*1,p.y=-h,p.z=g*0,d.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(d)}for(let S=0;S<=t;S++){let T=n+S*u*s,x=Math.sin(T),b=Math.cos(T);for(let y=0;y<=e.length-1;y++){m.x=e[y].x*x,m.y=e[y].y,m.z=e[y].x*b,a.push(m.x,m.y,m.z),f.x=S/t,f.y=y/(e.length-1),o.push(f.x,f.y);let _=l[3*y+0]*x,M=l[3*y+1],E=l[3*y+0]*b;c.push(_,M,E)}}for(let S=0;S<t;S++)for(let T=0;T<e.length-1;T++){let x=T+S*e.length,b=x,y=x+e.length,_=x+e.length+1,M=x+1;r.push(b,y,M),r.push(_,M,y)}this.setIndex(r),this.setAttribute("position",new Ye(a,3)),this.setAttribute("uv",new Ye(o,2)),this.setAttribute("normal",new Ye(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var bn=class i extends _t{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,m=e/o,f=t/l,p=[],d=[],v=[],h=[];for(let g=0;g<u;g++){let S=g*f-a;for(let T=0;T<c;T++){let x=T*m-r;d.push(x,-S,0),v.push(0,0,1),h.push(T/o),h.push(1-g/l)}}for(let g=0;g<l;g++)for(let S=0;S<o;S++){let T=S+c*g,x=S+c*(g+1),b=S+1+c*(g+1),y=S+1+c*g;p.push(T,x,y),p.push(x,b,y)}this.setIndex(p),this.setAttribute("position",new Ye(d,3)),this.setAttribute("normal",new Ye(v,3)),this.setAttribute("uv",new Ye(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var cn=class i extends _t{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],m=new P,f=new P,p=[],d=[],v=[],h=[];for(let g=0;g<=n;g++){let S=[],T=g/n,x=a+T*o,b=e*Math.cos(x),y=Math.sqrt(e*e-b*b),_=0;g===0&&a===0?_=.5/t:g===n&&l===Math.PI&&(_=-.5/t);for(let M=0;M<=t;M++){let E=M/t,R=s+E*r;m.x=-y*Math.cos(R),m.y=b,m.z=y*Math.sin(R),d.push(m.x,m.y,m.z),f.copy(m).normalize(),v.push(f.x,f.y,f.z),h.push(E+_,1-T),S.push(c++)}u.push(S)}for(let g=0;g<n;g++)for(let S=0;S<t;S++){let T=u[g][S+1],x=u[g][S],b=u[g+1][S],y=u[g+1][S+1];(g!==0||a>0)&&p.push(T,x,y),(g!==n-1||l<Math.PI)&&p.push(x,b,y)}this.setIndex(p),this.setAttribute("position",new Ye(d,3)),this.setAttribute("normal",new Ye(v,3)),this.setAttribute("uv",new Ye(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Zi=class i extends _t{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],m=[],f=new P,p=new P,d=new P;for(let v=0;v<=n;v++){let h=a+v/n*o;for(let g=0;g<=s;g++){let S=g/s*r;p.x=(e+t*Math.cos(h))*Math.cos(S),p.y=(e+t*Math.cos(h))*Math.sin(S),p.z=t*Math.sin(h),c.push(p.x,p.y,p.z),f.x=e*Math.cos(S),f.y=e*Math.sin(S),d.subVectors(p,f).normalize(),u.push(d.x,d.y,d.z),m.push(g/s),m.push(v/n)}}for(let v=1;v<=n;v++)for(let h=1;h<=s;h++){let g=(s+1)*v+h-1,S=(s+1)*(v-1)+h-1,T=(s+1)*(v-1)+h,x=(s+1)*v+h;l.push(g,S,x),l.push(S,T,x)}this.setIndex(l),this.setAttribute("position",new Ye(c,3)),this.setAttribute("normal",new Ye(u,3)),this.setAttribute("uv",new Ye(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var wa=class i extends _t{constructor(e=new xa(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,l=new P,c=new ce,u=new P,m=[],f=[],p=[],d=[];v(),this.setIndex(d),this.setAttribute("position",new Ye(m,3)),this.setAttribute("normal",new Ye(f,3)),this.setAttribute("uv",new Ye(p,2));function v(){for(let T=0;T<t;T++)h(T);h(r===!1?t:0),S(),g()}function h(T){u=e.getPointAt(T/t,u);let x=a.normals[T],b=a.binormals[T];for(let y=0;y<=s;y++){let _=y/s*Math.PI*2,M=Math.sin(_),E=-Math.cos(_);l.x=E*x.x+M*b.x,l.y=E*x.y+M*b.y,l.z=E*x.z+M*b.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,m.push(o.x,o.y,o.z)}}function g(){for(let T=1;T<=t;T++)for(let x=1;x<=s;x++){let b=(s+1)*(T-1)+(x-1),y=(s+1)*T+(x-1),_=(s+1)*T+x,M=(s+1)*(T-1)+x;d.push(b,y,M),d.push(y,_,M)}}function S(){for(let T=0;T<=t;T++)for(let x=0;x<=s;x++)c.x=T/t,c.y=x/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ll[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Ls(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(kf(s))s.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(kf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function hn(i){let e={};for(let t=0;t<i.length;t++){let n=Ls(i[t]);for(let s in n)e[s]=n[s]}return e}function kf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function x0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function su(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}var Bd={clone:Ls,merge:hn},v0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,y0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jt=class extends qn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=v0,this.fragmentShader=y0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ls(e.uniforms),this.uniformsGroups=x0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ue().setHex(s.value);break;case"v2":this.uniforms[n].value=new ce().fromArray(s.value);break;case"v3":this.uniforms[n].value=new P().fromArray(s.value);break;case"v4":this.uniforms[n].value=new mt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new $e().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Xe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},hl=class extends jt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},et=class extends qn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ga,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Aa=class extends et{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ce(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return at(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Pn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Pn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ea=class extends qn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ga,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=bl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ei=class extends qn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ul=class extends qn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function tr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Fo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ji=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},fl=class extends Ji{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xh,endingEnd:xh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case vh:r=e,o=2*t-n;break;case yh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case vh:a=e,l=2*n-t;break;case yh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,m=this._offsetNext,f=this._weightPrev,p=this._weightNext,d=(n-t)/(s-t),v=d*d,h=v*d,g=-f*h+2*f*v-f*d,S=(1+f)*h+(-1.5-2*f)*v+(-.5+f)*d+1,T=(-1-p)*h+(1.5+p)*v+.5*d,x=p*h-p*v;for(let b=0;b!==o;++b)r[b]=g*a[u+b]+S*a[c+b]+T*a[l+b]+x*a[m+b];return r}},dl=class extends Ji{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),m=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*m+a[l+f]*u;return r}},pl=class extends Ji{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ml=class extends Ji{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,m=this.outTangents;if(!u||!m){let d=(n-t)/(s-t),v=1-d;for(let h=0;h!==o;++h)r[h]=a[c+h]*v+a[l+h]*d;return r}let f=o*2,p=e-1;for(let d=0;d!==o;++d){let v=a[c+d],h=a[l+d],g=p*f+d*2,S=m[g],T=m[g+1],x=e*f+d*2,b=u[x],y=u[x+1],_=M0(n,t,S,b,s);r[d]=zd(_,v,T,y,h)}return r}};function zd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function S0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function M0(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=zd(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=S0(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Tn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=tr(t,this.TimeBufferType),this.values=tr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:tr(e.times,Array),values:tr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Fo(e.settings)&&(n.settings={inTangents:tr(e.settings.inTangents,Array),outTangents:tr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ml(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Qr:t=this.InterpolantFactoryMethodDiscrete;break;case $o:t=this.InterpolantFactoryMethodLinear;break;case ko:t=this.InterpolantFactoryMethodSmooth;break;case _h:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qr;case this.InterpolantFactoryMethodLinear:return $o;case this.InterpolantFactoryMethodSmooth:return ko;case this.InterpolantFactoryMethodBezier:return _h}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Fo(this.settings)&&(Vf(this.settings.inTangents,e),Vf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Fo(this.settings)&&(Gf(this.settings.inTangents,e),Gf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(We("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(We("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){We("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){We("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Sm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){We("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ko,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let m=o*n,f=m-n,p=m+n;for(let d=0;d!==n;++d){let v=t[m+d];if(v!==t[f+d]||v!==t[p+d]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let m=o*n,f=a*n;for(let p=0;p!==n;++p)t[f+p]=t[m+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Fo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Vf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Gf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Tn.prototype.ValueTypeName="";Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=$o;var $i=class extends Tn{constructor(e,t,n){super(e,t,n)}};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=Qr;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var gl=class extends Tn{constructor(e,t,n,s){super(e,t,n,s)}};gl.prototype.ValueTypeName="color";var _l=class extends Tn{constructor(e,t,n,s){super(e,t,n,s)}};_l.prototype.ValueTypeName="number";var xl=class extends Ji{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)Nt.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ra=class extends Tn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new xl(this.times,this.values,this.getValueSize(),e)}};Ra.prototype.ValueTypeName="quaternion";Ra.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends Tn{constructor(e,t,n){super(e,t,n)}};Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Qr;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var vl=class extends Tn{constructor(e,t,n,s){super(e,t,n,s)}};vl.prototype.ValueTypeName="vector";var yl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,m){return c.push(u,m),this},this.removeHandler=function(u){let m=c.indexOf(u);return m!==-1&&c.splice(m,2),this},this.getHandler=function(u){for(let m=0,f=c.length;m<f;m+=2){let p=c[m],d=c[m+1];if(p.global&&(p.lastIndex=0),p.test(u))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},kd=new yl,Sl=class{constructor(e){this.manager=e!==void 0?e:kd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Sl.DEFAULT_MATERIAL_NAME="__DEFAULT";var bs=class extends zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ca=class extends bs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},mh=new Xe,Hf=new P,Wf=new P,vr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=gn,this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qi,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Hf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hf),Wf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){mh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(mh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ar||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(mh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Oo=new P,Bo=new Nt,ii=new P,Pa=class extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=Cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Oo,Bo,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oo,Bo,ii.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Oo,Bo,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oo,Bo,ii.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Hi=new P,Xf=new ce,qf=new ce,Kt=class extends Pa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=na*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(kc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return na*2*Math.atan(Math.tan(kc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z)}getViewSize(e,t){return this.getViewBounds(e,Xf,qf),t.subVectors(qf,Xf)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(kc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},wh=class extends vr{constructor(){super(new Kt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=na*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ia=class extends bs{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new wh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Ah=class extends vr{constructor(){super(new Kt(90,1,.5,500)),this.isPointLightShadow=!0}},La=class extends bs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ah}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ts=class extends Pa{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Eh=class extends vr{constructor(){super(new Ts(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qi=class extends bs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.shadow=new Eh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var nr=-90,ir=1,yr=class extends zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Kt(nr,ir,e,t);s.layers=this.layers,this.add(s);let r=new Kt(nr,ir,e,t);r.layers=this.layers,this.add(r);let a=new Kt(nr,ir,e,t);a.layers=this.layers,this.add(a);let o=new Kt(nr,ir,e,t);o.layers=this.layers,this.add(o);let l=new Kt(nr,ir,e,t);l.layers=this.layers,this.add(l);let c=new Kt(nr,ir,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Cn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ar)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,m=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;e.isWebGLRenderer===!0?h=e.state.buffers.depth.getReversed():h=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(m,f,p),e.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Ml=class extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ru="\\[\\]\\.:\\/",b0=new RegExp("["+ru+"]","g"),au="[^"+ru+"]",T0="[^"+ru.replace("\\.","")+"]",w0=/((?:WC+[\/:])*)/.source.replace("WC",au),A0=/(WCOD+)?/.source.replace("WCOD",T0),E0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",au),R0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",au),C0=new RegExp("^"+w0+A0+E0+R0+"$"),P0=["material","materials","bones","map"],zo=["__proto__","constructor","prototype"],Rh=class{constructor(e,t,n){let s=n||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Pt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(b0,"")}static parseTrackName(e){let t=C0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);P0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(zo.includes(n)||zo.includes(t.objectIndex)||zo.includes(s)||zo.includes(r)){We("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){We("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){We("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){We("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){We("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){We("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;We("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){We("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=Rh;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var I1=new Float32Array(1);var Yf=new Xe,Da=class{constructor(e,t,n=0,s=1/0){this.ray=new Wi(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new cr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):We("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Yf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yf),this}intersectObject(e,t=!0,n=[]){return Ch(e,this,n,t),n.sort(Zf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Ch(e[s],this,n,t);return n.sort(Zf),n}};function Zf(i,e){return i.distance-e.distance}function Ch(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Ch(r[a],e,t,!0)}}var Ph=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function ou(i,e,t,n){let s=I0(n);switch(t){case Zh:return i*e;case Rl:return i*e/s.components*s.byteLength;case Cl:return i*e/s.components*s.byteLength;case ts:return i*e*2/s.components*s.byteLength;case Pl:return i*e*2/s.components*s.byteLength;case Jh:return i*e*3/s.components*s.byteLength;case Nn:return i*e*4/s.components*s.byteLength;case Il:return i*e*4/s.components*s.byteLength;case Fa:case Oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ba:case za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Dl:case Ul:return Math.max(i,16)*Math.max(e,8)/4;case Ll:case Nl:return Math.max(i,8)*Math.max(e,8)/2;case Fl:case Ol:case zl:case kl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Bl:case ka:case Vl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Gl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Hl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Wl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ql:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Yl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Zl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Jl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case $l:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ql:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case jl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ec:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case tc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case nc:case ic:case sc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case rc:case ac:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Va:case oc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function I0(i){switch(i){case gn:case Wh:return{byteLength:1,components:1};case Tr:case Xh:case wn:return{byteLength:2,components:1};case Al:case El:return{byteLength:2,components:4};case Jn:case wl:case _n:return{byteLength:4,components:1};case qh:case Yh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function lp(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function D0(i){let e=new WeakMap;function t(l,c){let u=l.array,m=l.usage,f=u.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,u,m),l.onUploadCallback();let d;if(u instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)d=i.HALF_FLOAT;else if(u instanceof Uint16Array)d=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)d=i.SHORT;else if(u instanceof Uint32Array)d=i.UNSIGNED_INT;else if(u instanceof Int32Array)d=i.INT;else if(u instanceof Int8Array)d=i.BYTE;else if(u instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:d,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,u){let m=c.array,f=c.updateRanges;if(i.bindBuffer(u,l),f.length===0)i.bufferSubData(u,0,m);else{f.sort(s);let p=0;for(let d=1;d<f.length;d++){let v=f[p],h=f[d];h.start<=v.start+v.count+1?v.count=Math.max(v.count,h.start+h.count-v.start):(++p,f[p]=h)}f.length=p+1;for(let d=0,v=f.length;d<v;d++){let h=f[d];i.bufferSubData(u,h.start*m.BYTES_PER_ELEMENT,m,h.start,h.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let m=e.get(l);(!m||m.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var N0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,U0=`#ifdef USE_ALPHAHASH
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
#endif`,F0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,O0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,B0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,z0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,k0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,V0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,G0=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,H0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,W0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,X0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,q0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Y0=`#ifdef USE_IRIDESCENCE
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
#endif`,Z0=`#ifdef USE_BUMPMAP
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
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Q0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,j0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,ig=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,sg=`vec3 transformedNormal = objectNormal;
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
#endif`,rg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ag=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,og=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cg="gl_FragColor = linearToOutputTexel( gl_FragColor );",hg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ug=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,fg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,dg=`#ifdef USE_ENVMAP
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
#endif`,pg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,gg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_g=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Sg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,wg=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Ag=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Ig=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Lg=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Dg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ng=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ug=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Fg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Og=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hg=`#if defined( USE_POINTS_UV )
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
#endif`,Wg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jg=`#ifdef USE_MORPHTARGETS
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
#endif`,$g=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Qg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,n_=`#ifdef USE_NORMALMAP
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
#endif`,i_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,s_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,r_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,a_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,o_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,l_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,c_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,h_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,u_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,f_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,d_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,p_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,m_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,g_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,__=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,x_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,v_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,y_=`#ifdef USE_SKINNING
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
#endif`,S_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,M_=`#ifdef USE_SKINNING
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
#endif`,b_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,T_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,w_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,A_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,E_=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,R_=`#ifdef USE_TRANSMISSION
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
#endif`,C_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,P_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,I_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,L_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,D_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,N_=`uniform sampler2D t2D;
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
}`,U_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z_=`#include <common>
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
}`,k_=`#if DEPTH_PACKING == 3200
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
}`,V_=`#define DISTANCE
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
}`,G_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,H_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,W_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X_=`uniform float scale;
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
}`,q_=`uniform vec3 diffuse;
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
}`,Y_=`#include <common>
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
}`,Z_=`uniform vec3 diffuse;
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
}`,J_=`#define LAMBERT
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
}`,$_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,K_=`#define MATCAP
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
}`,Q_=`#define MATCAP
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
}`,j_=`#define NORMAL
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
}`,ex=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,tx=`#define PHONG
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
}`,nx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,ix=`#define STANDARD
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
}`,sx=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,rx=`#define TOON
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
}`,ax=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,ox=`uniform float size;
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
}`,lx=`uniform vec3 diffuse;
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
}`,cx=`#include <common>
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
}`,hx=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,ux=`uniform float rotation;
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
}`,fx=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:N0,alphahash_pars_fragment:U0,alphamap_fragment:F0,alphamap_pars_fragment:O0,alphatest_fragment:B0,alphatest_pars_fragment:z0,aomap_fragment:k0,aomap_pars_fragment:V0,batching_pars_vertex:G0,batching_vertex:H0,begin_vertex:W0,beginnormal_vertex:X0,bsdfs:q0,iridescence_fragment:Y0,bumpmap_pars_fragment:Z0,clipping_planes_fragment:J0,clipping_planes_pars_fragment:$0,clipping_planes_pars_vertex:K0,clipping_planes_vertex:Q0,color_fragment:j0,color_pars_fragment:eg,color_pars_vertex:tg,color_vertex:ng,common:ig,defaultnormal_vertex:sg,displacementmap_pars_vertex:rg,displacementmap_vertex:ag,emissivemap_fragment:og,emissivemap_pars_fragment:lg,colorspace_fragment:cg,colorspace_pars_fragment:hg,envmap_fragment:ug,envmap_common_pars_fragment:fg,envmap_pars_fragment:dg,envmap_pars_vertex:pg,envmap_physical_pars_fragment:wg,envmap_vertex:mg,fog_vertex:gg,fog_pars_vertex:_g,fog_fragment:xg,fog_pars_fragment:vg,gradientmap_pars_fragment:yg,lightmap_pars_fragment:Sg,lights_lambert_fragment:Mg,lights_lambert_pars_fragment:bg,lights_pars_begin:Tg,lights_toon_fragment:Ag,lights_toon_pars_fragment:Eg,lights_phong_fragment:Rg,lights_phong_pars_fragment:Cg,lights_physical_fragment:Pg,lights_physical_pars_fragment:Ig,lights_fragment_begin:Lg,lights_fragment_maps:Dg,lights_fragment_end:Ng,lightprobes_pars_fragment:Ug,logdepthbuf_fragment:Fg,logdepthbuf_pars_fragment:Og,logdepthbuf_pars_vertex:Bg,logdepthbuf_vertex:zg,map_fragment:kg,map_pars_fragment:Vg,map_particle_fragment:Gg,map_particle_pars_fragment:Hg,metalnessmap_fragment:Wg,metalnessmap_pars_fragment:Xg,morphinstance_vertex:qg,morphcolor_vertex:Yg,morphnormal_vertex:Zg,morphtarget_pars_vertex:Jg,morphtarget_vertex:$g,normal_fragment_begin:Kg,normal_fragment_maps:Qg,normal_pars_fragment:jg,normal_pars_vertex:e_,normal_vertex:t_,normalmap_pars_fragment:n_,clearcoat_normal_fragment_begin:i_,clearcoat_normal_fragment_maps:s_,clearcoat_pars_fragment:r_,iridescence_pars_fragment:a_,opaque_fragment:o_,packing:l_,premultiplied_alpha_fragment:c_,project_vertex:h_,dithering_fragment:u_,dithering_pars_fragment:f_,roughnessmap_fragment:d_,roughnessmap_pars_fragment:p_,shadowmap_pars_fragment:m_,shadowmap_pars_vertex:g_,shadowmap_vertex:__,shadowmask_pars_fragment:x_,skinbase_vertex:v_,skinning_pars_vertex:y_,skinning_vertex:S_,skinnormal_vertex:M_,specularmap_fragment:b_,specularmap_pars_fragment:T_,tonemapping_fragment:w_,tonemapping_pars_fragment:A_,transmission_fragment:E_,transmission_pars_fragment:R_,uv_pars_fragment:C_,uv_pars_vertex:P_,uv_vertex:I_,worldpos_vertex:L_,background_vert:D_,background_frag:N_,backgroundCube_vert:U_,backgroundCube_frag:F_,cube_vert:O_,cube_frag:B_,depth_vert:z_,depth_frag:k_,distance_vert:V_,distance_frag:G_,equirect_vert:H_,equirect_frag:W_,linedashed_vert:X_,linedashed_frag:q_,meshbasic_vert:Y_,meshbasic_frag:Z_,meshlambert_vert:J_,meshlambert_frag:$_,meshmatcap_vert:K_,meshmatcap_frag:Q_,meshnormal_vert:j_,meshnormal_frag:ex,meshphong_vert:tx,meshphong_frag:nx,meshphysical_vert:ix,meshphysical_frag:sx,meshtoon_vert:rx,meshtoon_frag:ax,points_vert:ox,points_frag:lx,shadow_vert:cx,shadow_frag:hx,sprite_vert:ux,sprite_frag:fx},Xa=class extends fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ua(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ln(5,5,5),r=new jt({name:"CubemapFromEquirect",uniforms:Ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qt,blending:As});r.uniforms.tEquirect.value=t;let a=new nt(s,r),o=t.minFilter;return t.minFilter===Cs&&(t.minFilter=Qt),new yr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},uc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new yr(1,10,null),this._boxMesh=new nt(new Ln(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ri||e.mapping===es?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function fc(i,e,t){return new Xa(i,{minFilter:Cs,generateMipmaps:e,type:wn,colorSpace:jr,depthBuffer:t})}function Rr(i,e,t){return new jt({name:i,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:t,side:qt,blending:As,depthTest:!1,depthWrite:!1})}function Vd(i){return Rr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Gd(i){return Rr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var dx=256,Hd=256,px=512,hu=class{constructor(e){this._cubeMapGenerator=new uc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(lc(6/r),16),dx),o=Math.min(2*a,Hd),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=fc(a,!1,!1),n.texture.minFilter=Qt);let m=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=mx());let f=this._blurMaterial.uniforms;return f.envMap.value=m.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(m.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ri||e.mapping===es?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(lc(s),Hd),px);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=fc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function mx(){return Rr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var we={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},ci={basic:{uniforms:hn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:hn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ue(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:hn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:hn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:hn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Ue(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:hn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:hn([we.points,we.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:hn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:hn([we.common,we.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:hn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:hn([we.sprite,we.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:hn([we.common,we.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:hn([we.lights,we.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};ci.physical={uniforms:hn([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var cc={r:0,b:0,g:0},gx=new Xe,cp=new $e;cp.set(-1,0,0,0,1,0,0,0,1);function _x(i,e,t,n,s,r){let a=new Ue(0),o=s===!0?0:1,l,c,u=null,m=0,f=null,p=new WeakMap,d=null;function v(b){let y=b.isScene===!0?b.background:null;if(y&&y.isTexture){let _=y.mapping;(_===Ri||_===es||_===Na||_===Ua)&&b.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=h(b):y=e.get(y)}return y}function h(b){let y=b.background,_=p.get(b);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},p.set(b,_));let M=b.backgroundBlurriness;if(_.texture!==y||_.version!==y.pmremVersion||_.blurriness!==M){let E=y.image;if(!(E&&(y.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;d===null&&(d=new hu(i)),_.renderTarget=d.fromTexture(y,M,_.renderTarget),_.texture!==y&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),y.addEventListener("dispose",_.onTextureDispose),_.texture=y),_.version=y.pmremVersion,_.blurriness=M}return _.renderTarget.texture}function g(b){let y=!1,_=v(b);_===null?T(a,o):_&&_.isColor&&(T(_,1),y=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(b,y){let _=v(y);_&&_.isCubeTexture?(c===void 0&&(c=new nt(new Ln(1,1,1),new jt({name:"BackgroundCubeMaterial",uniforms:Ls(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(gx.makeRotationFromEuler(y.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(cp),c.material.toneMapped=ft.getTransfer(_.colorSpace)!==St,(u!==_||m!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,m=_.version,f=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new nt(new bn(2,2),new jt({name:"BackgroundMaterial",uniforms:Ls(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ft.getTransfer(_.colorSpace)!==St,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||m!==_.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,m=_.version,f=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function T(b,y){b.getRGB(cc,su(i)),t.buffers.color.setClear(cc.r,cc.g,cc.b,y,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),o=y,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,T(a,o)},render:g,addToRenderList:S,dispose:x}}function xx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(N,U,L,B,V){let z=!1,k=m(N,B,L,U);r!==k&&(r=k,c(r.object)),z=p(N,B,L,V),z&&d(N,B,L,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,x(N,U,L,B),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function u(N){return i.deleteVertexArray(N)}function m(N,U,L,B){let V=B.wireframe===!0,z=n[U.id];z===void 0&&(z={},n[U.id]=z);let k=N.isInstancedMesh===!0?N.id:0,X=z[k];X===void 0&&(X={},z[k]=X);let q=X[L.id];q===void 0&&(q={},X[L.id]=q);let J=q[V];return J===void 0&&(J=f(l()),q[V]=J),J}function f(N){let U=[],L=[],B=[];for(let V=0;V<t;V++)U[V]=0,L[V]=0,B[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:L,attributeDivisors:B,object:N,attributes:{},index:null}}function p(N,U,L,B){let V=r.attributes,z=U.attributes,k=0,X=L.getAttributes();for(let q in X)if(X[q].location>=0){let le=V[q],Te=z[q];if(Te===void 0&&(q==="instanceMatrix"&&N.instanceMatrix&&(Te=N.instanceMatrix),q==="instanceColor"&&N.instanceColor&&(Te=N.instanceColor)),le===void 0||le.attribute!==Te||Te&&le.data!==Te.data)return!0;k++}return r.attributesNum!==k||r.index!==B}function d(N,U,L,B){let V={},z=U.attributes,k=0,X=L.getAttributes();for(let q in X)if(X[q].location>=0){let le=z[q];le===void 0&&(q==="instanceMatrix"&&N.instanceMatrix&&(le=N.instanceMatrix),q==="instanceColor"&&N.instanceColor&&(le=N.instanceColor));let Te={};Te.attribute=le,le&&le.data&&(Te.data=le.data),V[q]=Te,k++}r.attributes=V,r.attributesNum=k,r.index=B}function v(){let N=r.newAttributes;for(let U=0,L=N.length;U<L;U++)N[U]=0}function h(N){g(N,0)}function g(N,U){let L=r.newAttributes,B=r.enabledAttributes,V=r.attributeDivisors;L[N]=1,B[N]===0&&(i.enableVertexAttribArray(N),B[N]=1),V[N]!==U&&(i.vertexAttribDivisor(N,U),V[N]=U)}function S(){let N=r.newAttributes,U=r.enabledAttributes;for(let L=0,B=U.length;L<B;L++)U[L]!==N[L]&&(i.disableVertexAttribArray(L),U[L]=0)}function T(N,U,L,B,V,z,k){k===!0?i.vertexAttribIPointer(N,U,L,V,z):i.vertexAttribPointer(N,U,L,B,V,z)}function x(N,U,L,B){v();let V=B.attributes,z=L.getAttributes(),k=U.defaultAttributeValues;for(let X in z){let q=z[X];if(q.location>=0){let J=V[X];if(J===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(J=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(J=N.instanceColor)),J!==void 0){let le=J.normalized,Te=J.itemSize,Ge=e.get(J);if(Ge===void 0)continue;let Z=Ge.buffer,pe=Ge.type,Re=Ge.bytesPerElement,Be=pe===i.INT||pe===i.UNSIGNED_INT||J.gpuType===wl;if(J.isInterleavedBufferAttribute){let ye=J.data,Oe=ye.isInterleavedBuffer===!0?ye.stride:ye.itemSize,wt=J.offset;if(ye.isInstancedInterleavedBuffer||ye.isInstancedBufferAttribute){for(let Pe=0;Pe<q.locationSize;Pe++)g(q.location+Pe,ye.meshPerAttribute);N.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let Pe=0;Pe<q.locationSize;Pe++)h(q.location+Pe);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Pe=0;Pe<q.locationSize;Pe++)T(q.location+Pe,Te/q.locationSize,pe,le,Oe*Re,(wt+Te/q.locationSize*Pe)*Re,Be)}else{if(J.isInstancedBufferAttribute){for(let ye=0;ye<q.locationSize;ye++)g(q.location+ye,J.meshPerAttribute);N.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ye=0;ye<q.locationSize;ye++)h(q.location+ye);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let ye=0;ye<q.locationSize;ye++)T(q.location+ye,Te/q.locationSize,pe,le,Te*Re,Te/q.locationSize*ye*Re,Be)}}else if(k!==void 0){let le=k[X];if(le!==void 0)switch(le.length){case 2:i.vertexAttrib2fv(q.location,le);break;case 3:i.vertexAttrib3fv(q.location,le);break;case 4:i.vertexAttrib4fv(q.location,le);break;default:i.vertexAttrib1fv(q.location,le)}}}}S()}function b(){E();for(let N in n){let U=n[N];for(let L in U){let B=U[L];for(let V in B){let z=B[V];for(let k in z)u(z[k].object),delete z[k];delete B[V]}}delete n[N]}}function y(N){if(n[N.id]===void 0)return;let U=n[N.id];for(let L in U){let B=U[L];for(let V in B){let z=B[V];for(let k in z)u(z[k].object),delete z[k];delete B[V]}}delete n[N.id]}function _(N){for(let U in n){let L=n[U];for(let B in L){let V=L[B];if(V[N.id]===void 0)continue;let z=V[N.id];for(let k in z)u(z[k].object),delete z[k];delete V[N.id]}}}function M(N){for(let U in n){let L=n[U],B=N.isInstancedMesh===!0?N.id:0,V=L[B];if(V!==void 0){for(let z in V){let k=V[z];for(let X in k)u(k[X].object),delete k[X];delete V[z]}delete L[B],Object.keys(L).length===0&&delete n[U]}}}function E(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:R,dispose:b,releaseStatesOfGeometry:y,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:h,disableUnusedAttributes:S}}function vx(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let p=0;p<u;p++)f+=c[p];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function yx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Nn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let M=_===wn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==gn&&_!==_n&&!M&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(ke("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&m===!1;t.reversedDepthBuffer===!0&&m===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&m===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),h=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:m,maxTextures:p,maxVertexTextures:d,maxTextureSize:v,maxCubemapSize:h,maxAttributes:g,maxVertexUniforms:S,maxVaryings:T,maxFragmentUniforms:x,maxSamples:b,samples:y}}function Sx(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Sn,o=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,f){let p=m.length!==0||f||n!==0||s;return s=f,n=m.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,f){t=u(m,f,0)},this.setState=function(m,f,p){let d=m.clippingPlanes,v=m.clipIntersection,h=m.clipShadows,g=i.get(m);if(!s||d===null||d.length===0||r&&!h)r?u(null):c();else{let S=r?0:n,T=S*4,x=g.clippingState||null;l.value=x,x=u(d,f,T,p);for(let b=0;b!==T;++b)x[b]=t[b];g.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(m,f,p,d){let v=m!==null?m.length:0,h=null;if(v!==0){if(h=l.value,d!==!0||h===null){let g=p+v*4,S=f.matrixWorldInverse;o.getNormalMatrix(S),(h===null||h.length<g)&&(h=new Float32Array(g));for(let T=0,x=p;T!==v;++T,x+=4)a.copy(m[T]).applyMatrix4(S,o),a.normal.toArray(h,x),h[x+3]=a.constant}l.value=h,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,h}}var Wd=256,Mx=3,bx=20,hp=256,up=16,Tx=3,wx=new P,Ax=new Ue,Er=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new uc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=wx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let m=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,d=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(Ax));let h=new yr(n,s,u);return h.position.copy(o),h.update(l,e),l.autoClear=m,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=d,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Wd,lc(e))}_fromTexture(e,t){e.mapping===Ri||e.mapping===es?this._setSize(e.image.length===0?Wd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=fc(e,!1,!1),n=Math.log2(e)-Mx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=fc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Ex(),this._integrationMaterial=Rx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/up);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Tx)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(hp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Cx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Ex(){return Rr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Rx(){return Rr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:up}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Cx(){return Rr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${bx}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Px(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===Na||p===Ua)if(e.has(f)){let d=e.get(f).texture;return o(d,f.mapping)}else{let d=f.image;if(d&&d.height>0){let v=new Xa(d.height);return v.fromEquirectangularTexture(i,f),e.set(f,v),f.addEventListener("dispose",c),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,d=p===Na||p===Ua,v=p===Ri||p===es;if(d||v){let h=t.get(f),g=h!==void 0?h.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Er(i)),h=d?n.fromEquirectangular(f,h):n.fromCubemap(f,h),h.texture.pmremVersion=f.pmremVersion,t.set(f,h),h.texture;if(h!==void 0)return h.texture;{let S=f.image;return d&&S&&S.height>0||v&&S&&l(S)?(n===null&&(n=new Er(i)),h=d?n.fromEquirectangular(f):n.fromCubemap(f),h.texture.pmremVersion=f.pmremVersion,t.set(f,h),f.addEventListener("dispose",u),h.texture):null}}}return f}function o(f,p){return p===Na?f.mapping=Ri:p===Ua&&(f.mapping=es),f}function l(f){let p=0,d=6;for(let v=0;v<d;v++)f[v]!==void 0&&p++;return p===d}function c(f){let p=f.target;p.removeEventListener("dispose",c);let d=e.get(p);d!==void 0&&(e.delete(p),d.dispose())}function u(f){let p=f.target;p.removeEventListener("dispose",u);let d=t.get(p);d!==void 0&&(t.delete(p),d.dispose())}function m(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function Ix(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Pn("WebGLRenderer: "+n+" extension not supported."),s}}}function Lx(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(d=>delete s[d]);function o(d){l(d.target)}function l(d){d.index!==null&&e.remove(d.index);for(let h in d.attributes)e.remove(d.attributes[h]);d.removeEventListener("dispose",o),delete s[d.id],a.unregister(d);let v=r.get(d);v&&(e.remove(v),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function c(d,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function u(d){let v=d.attributes;for(let h in v)e.update(v[h],i.ARRAY_BUFFER)}function m(d){let v=d.index,h=d.attributes.position,g=0;if(h===void 0)return;let S=v!==null?v.count:h.count-1,T=h.count>=65535?oa:aa,x=new T(Math.ceil(S/3)*6,1),b=x.array;if(v!==null){let _=v.array;g=v.version;for(let M=0,E=0;M<S;M+=3){let R=_[M+0],N=_[M+1],U=_[M+2];b[E++]=R,b[E++]=N,b[E++]=N,b[E++]=U,b[E++]=U,b[E++]=R}}else{g=h.version;for(let _=0,M=0;_<S;_+=3){let E=_+0,R=_+1,N=_+2;b[M++]=E,b[M++]=R,b[M++]=R,b[M++]=N,b[M++]=N,b[M++]=E}}x.version=g;let y=r.get(d);y&&e.remove(y),r.set(d,x)}function f(d){let v=r.get(d);if(v){let h=d.index;h!==null&&v.version<h.version&&m(d)}else m(d);return r.get(d)}function p(){for(let d in s){let v=s[d].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:f,dispose:p}}function Dx(i,e,t){let n;function s(m){n=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function l(m,f){i.drawElements(n,f,r,m*a),t.update(f,n,1)}function c(m,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,m*a,p),t.update(f,n,p))}function u(m,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,m,0,p);let v=0;for(let h=0;h<p;h++)v+=f[h];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Nx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:We("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ux(i,e,t){let n=new WeakMap,s=new mt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==m){let E=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,h=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],T=0;p===!0&&(T=1),d===!0&&(T=2),v===!0&&(T=3);let x=o.attributes.position.count*T,b=1;x>e.maxTextureSize&&(b=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let y=new Float32Array(x*b*4*m),_=new ia(y,x,b,m);_.type=_n,_.needsUpdate=!0;let M=T*4;for(let R=0;R<m;R++){let N=h[R],U=g[R],L=S[R],B=x*b*4*R;for(let V=0;V<N.count;V++){let z=V*M;p===!0&&(s.fromBufferAttribute(N,V),y[B+z+0]=s.x,y[B+z+1]=s.y,y[B+z+2]=s.z,y[B+z+3]=0),d===!0&&(s.fromBufferAttribute(U,V),y[B+z+4]=s.x,y[B+z+5]=s.y,y[B+z+6]=s.z,y[B+z+7]=0),v===!0&&(s.fromBufferAttribute(L,V),y[B+z+8]=s.x,y[B+z+9]=s.y,y[B+z+10]=s.z,y[B+z+11]=L.itemSize===4?s.w:1)}}f={count:m,texture:_,size:new ce(x,b)},n.set(o,f),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let d=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Fx(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,m=c.geometry,f=e.get(c,m);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return f}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var Ox={[Fh]:"LINEAR_TONE_MAPPING",[Oh]:"REINHARD_TONE_MAPPING",[Bh]:"CINEON_TONE_MAPPING",[br]:"ACES_FILMIC_TONE_MAPPING",[kh]:"AGX_TONE_MAPPING",[Vh]:"NEUTRAL_TONE_MAPPING",[zh]:"CUSTOM_TONE_MAPPING"};function Bx(i,e,t,n,s,r){let a=new fn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new _t;u.setAttribute("position",new Ye([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ye([0,2,0,0,2,0],2));let m=new hl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new nt(u,m),p=new Ts(-1,1,1,-1,0,1),d=null,v=null,h=!1,g,S=null,T=[],x=!1,b=performance.now();this.setSize=function(y,_){a.setSize(y,_),o!==null&&o.setSize(y,_),l!==null&&l.setSize(y,_);for(let M=0;M<T.length;M++){let E=T[M];E.setSize&&E.setSize(y,_)}},this.setEffects=function(y){T=y,x=T.length>0&&T[0].isRenderPass===!0;let _=a.width,M=a.height;T.length>0&&o===null&&(o=new fn(_,M,{type:wn,depthBuffer:!1,stencilBuffer:!1}),l=new fn(_,M,{type:wn,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&T.some(R=>R.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new Ai(_,M),r===!0&&(c.format=oi,c.type=Ps)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let R=0;R<T.length;R++){let N=T[R];N.setSize&&N.setSize(_,M),E&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(y,_){if(h||y.toneMapping===Dn&&T.length===0)return!1;if(S=_,_!==null){let M=_.width,E=_.height;(a.width!==M||a.height!==E)&&this.setSize(M,E)}return x===!1&&y.setRenderTarget(a),g=y.toneMapping,y.toneMapping=Dn,!0},this.hasRenderPass=function(){return x},this.end=function(y){y.toneMapping=g,h=!0;let _=performance.now(),M=(_-b)/1e3;b=_;let E=a,R=o;for(let N=0;N<T.length;N++){let U=T[N];U.enabled!==!1&&(U.render(y,R,E,M),U.needsSwap!==!1&&(E=R,R=R===o?l:o))}if(d!==y.outputColorSpace||v!==y.toneMapping){d=y.outputColorSpace,v=y.toneMapping,m.defines={},ft.getTransfer(d)===St&&(m.defines.SRGB_TRANSFER="");let N=Ox[v];N&&(m.defines[N]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=E.texture,y.setRenderTarget(S),y.render(f,p),S=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),m.dispose()}}var fp=new Xt,dp=new Ai(1,1),pp=new fa(1),mp=new ia,gp=new jo,_p=new ua,Xd=[],qd=[],Yd=new Float32Array(16),Zd=new Float32Array(9),Jd=new Float32Array(4);function Cr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Xd[s];if(r===void 0&&(r=new Float32Array(s),Xd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Yt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function pc(i,e){let t=qd[e];t===void 0&&(t=new Int32Array(e),qd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function zx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2fv(this.addr,e),Zt(t,e)}}function Vx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;i.uniform3fv(this.addr,e),Zt(t,e)}}function Gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4fv(this.addr,e),Zt(t,e)}}function Hx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;Jd.set(n),i.uniformMatrix2fv(this.addr,!1,Jd),Zt(t,n)}}function Wx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;Zd.set(n),i.uniformMatrix3fv(this.addr,!1,Zd),Zt(t,n)}}function Xx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;Yd.set(n),i.uniformMatrix4fv(this.addr,!1,Yd),Zt(t,n)}}function qx(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Yx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2iv(this.addr,e),Zt(t,e)}}function Zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3iv(this.addr,e),Zt(t,e)}}function Jx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4iv(this.addr,e),Zt(t,e)}}function $x(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2uiv(this.addr,e),Zt(t,e)}}function Qx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3uiv(this.addr,e),Zt(t,e)}}function jx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4uiv(this.addr,e),Zt(t,e)}}function mc(i){return i.version===0&&(i.compareFunction=Qh,i.needsUpdate=!0),i}function ev(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=mc(dp):r=fp,t.setTexture2D(e||r,s)}function tv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||gp,s)}function nv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=mc(pp):r=_p,t.setTextureCube(e||r,s)}function iv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||mp,s)}function sv(i){switch(i){case 5126:return zx;case 35664:return kx;case 35665:return Vx;case 35666:return Gx;case 35674:return Hx;case 35675:return Wx;case 35676:return Xx;case 5124:case 35670:return qx;case 35667:case 35671:return Yx;case 35668:case 35672:return Zx;case 35669:case 35673:return Jx;case 5125:return $x;case 36294:return Kx;case 36295:return Qx;case 36296:return jx;case 35678:case 36198:case 36298:case 36306:case 35682:return ev;case 35679:case 36299:case 36307:return tv;case 35680:case 36300:case 36308:case 36293:return nv;case 36289:case 36303:case 36311:case 36292:return iv}}function rv(i,e){i.uniform1fv(this.addr,e)}function av(i,e){let t=Cr(e,this.size,2);i.uniform2fv(this.addr,t)}function ov(i,e){let t=Cr(e,this.size,3);i.uniform3fv(this.addr,t)}function lv(i,e){let t=Cr(e,this.size,4);i.uniform4fv(this.addr,t)}function cv(i,e){let t=Cr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function hv(i,e){let t=Cr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function uv(i,e){let t=Cr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function fv(i,e){i.uniform1iv(this.addr,e)}function dv(i,e){i.uniform2iv(this.addr,e)}function pv(i,e){i.uniform3iv(this.addr,e)}function mv(i,e){i.uniform4iv(this.addr,e)}function gv(i,e){i.uniform1uiv(this.addr,e)}function _v(i,e){i.uniform2uiv(this.addr,e)}function xv(i,e){i.uniform3uiv(this.addr,e)}function vv(i,e){i.uniform4uiv(this.addr,e)}function yv(i,e,t){let n=this.cache,s=e.length,r=pc(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=mc(dp):a=fp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Sv(i,e,t){let n=this.cache,s=e.length,r=pc(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||gp,r[a])}function Mv(i,e,t){let n=this.cache,s=e.length,r=pc(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=mc(pp):a=_p;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function bv(i,e,t){let n=this.cache,s=e.length,r=pc(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||mp,r[a])}function Tv(i){switch(i){case 5126:return rv;case 35664:return av;case 35665:return ov;case 35666:return lv;case 35674:return cv;case 35675:return hv;case 35676:return uv;case 5124:case 35670:return fv;case 35667:case 35671:return dv;case 35668:case 35672:return pv;case 35669:case 35673:return mv;case 5125:return gv;case 36294:return _v;case 36295:return xv;case 36296:return vv;case 35678:case 36198:case 36298:case 36306:case 35682:return yv;case 35679:case 36299:case 36307:return Sv;case 35680:case 36300:case 36308:case 36293:return Mv;case 36289:case 36303:case 36311:case 36292:return bv}}var uu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=sv(t.type)}},fu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Tv(t.type)}},du=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},lu=/(\w+)(\])?(\[|\.)?/g;function $d(i,e){i.seq.push(e),i.map[e.id]=e}function wv(i,e,t){let n=i.name,s=n.length;for(lu.lastIndex=0;;){let r=lu.exec(n),a=lu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){$d(t,c===void 0?new uu(o,i,e):new fu(o,i,e));break}else{let m=t.map[o];m===void 0&&(m=new du(o),$d(t,m)),t=m}}}var Ar=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);wv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Kd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Av=37297,Ev=0;function Rv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Qd=new $e;function Cv(i){ft._getMatrix(Qd,ft.workingColorSpace,i);let e=`mat3( ${Qd.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(i)){case ea:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function jd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Rv(i.getShaderSource(e),o)}else return r}function Pv(i,e){let t=Cv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Iv={[Fh]:"Linear",[Oh]:"Reinhard",[Bh]:"Cineon",[br]:"ACESFilmic",[kh]:"AgX",[Vh]:"Neutral",[zh]:"Custom"};function Lv(i,e){let t=Iv[e];return t===void 0?(ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var hc=new P;function Dv(){ft.getLuminanceCoefficients(hc);let i=hc.x.toFixed(4),e=hc.y.toFixed(4),t=hc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Nv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wa).join(`
`)}function Uv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Fv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Wa(i){return i!==""}function ep(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function tp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ov=/^[ \t]*#include +<([\w\d./]+)>/gm;function pu(i){return i.replace(Ov,Bv)}function Bv(i,e){let t=ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return pu(t)}var zv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function np(i){return i.replace(zv,kv)}function kv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ip(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Vv={[ws]:"SHADOWMAP_TYPE_PCF",[Sr]:"SHADOWMAP_TYPE_VSM"};function Gv(i){return Vv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Hv={[es]:"ENVMAP_MODE_REFRACTION"};function Wv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Hv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Xv={[bl]:"ENVMAP_BLENDING_MULTIPLY",[gd]:"ENVMAP_BLENDING_MIX",[_d]:"ENVMAP_BLENDING_ADD"};function qv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Xv[i.combine]||"ENVMAP_BLENDING_NONE"}function Yv(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Gv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Wv(t),m=qv(t),f=Nv(t),p=Uv(r),d=s.createProgram(),v,h,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Wa).join(`
`),v.length>0&&(v+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Wa).join(`
`),h.length>0&&(h+=`
`)):(v=[ip(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wa).join(`
`),h=[ip(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+m:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Dn?"#define TONE_MAPPING":"",t.toneMapping!==Dn?ot.tonemapping_pars_fragment:"",t.toneMapping!==Dn?Lv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,Pv("linearToOutputTexel",t.outputColorSpace),Dv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wa).join(`
`)),a=pu(a),a=ep(a,t),a=tp(a,t),o=pu(o),o=ep(o,t),o=tp(o,t),a=np(a),o=np(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,h=["#define varying in",t.glslVersion===eu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===eu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let S=g+v+a,T=g+h+o,x=Kd(s,s.VERTEX_SHADER,S),b=Kd(s,s.FRAGMENT_SHADER,T);s.attachShader(d,x),s.attachShader(d,b),t.index0AttributeName!==void 0?s.bindAttribLocation(d,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function y(R){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(d)||"",U=s.getShaderInfoLog(x)||"",L=s.getShaderInfoLog(b)||"",B=N.trim(),V=U.trim(),z=L.trim(),k=!0,X=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,x,b);else{let q=jd(s,x,"vertex"),J=jd(s,b,"fragment");We("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+q+`
`+J)}else B!==""?ke("WebGLProgram: Program Info Log:",B):(V===""||z==="")&&(X=!1);X&&(R.diagnostics={runnable:k,programLog:B,vertexShader:{log:V,prefix:v},fragmentShader:{log:z,prefix:h}})}s.deleteShader(x),s.deleteShader(b),_=new Ar(s,d),M=Fv(s,d)}let _;this.getUniforms=function(){return _===void 0&&y(this),_};let M;this.getAttributes=function(){return M===void 0&&y(this),M};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(d,Av)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ev++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=x,this.fragmentShader=b,this}var Zv=0,mu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new gu(e),t.set(e,n)),n}},gu=class{constructor(e){this.id=Zv++,this.code=e,this.usedTimes=0}};function Jv(i){return i===ts||i===ka||i===Va}function $v(i,e,t,n,s,r){let a=new cr,o=new mu,l=new Set,c=[],u=new Map,m=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function d(_,M,E,R,N,U){let L=R.fog,B=N.geometry,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,k=e.get(_.envMap||V,z),X=f[_.type],q=n.precision;_.precision!==null&&(q=n.getMaxPrecision(_.precision),q!==_.precision&&ke("WebGLProgram.getParameters:",_.precision,"not supported, using",q,"instead."));let J=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,le=J!==void 0?J.length:0,Te=0;B.morphAttributes.position!==void 0&&(Te=1),B.morphAttributes.normal!==void 0&&(Te=2),B.morphAttributes.color!==void 0&&(Te=3);let Ge,Z,pe,Re;if(X){let be=ci[X];Ge=be.vertexShader,Z=be.fragmentShader}else{Ge=_.vertexShader,Z=_.fragmentShader;let be=o.getVertexShaderStage(_),rt=o.getFragmentShaderStage(_);o.update(_,be,rt),pe=be.id,Re=rt.id}let Be=i.getRenderTarget(),ye=i.state.buffers.depth.getReversed(),Oe=N.isInstancedMesh===!0,wt=N.isBatchedMesh===!0,Pe=!!_.map,it=!!_.matcap,j=!!k,ee=j&&k.isPMREMTexture===!0,he=!!_.aoMap,te=!!_.lightMap,ie=!!_.bumpMap&&_.wireframe===!1,se=!!_.normalMap,Ee=!!_.displacementMap,Ce=!!_.emissiveMap,tt=!!_.metalnessMap,me=!!_.roughnessMap,Qe=_.anisotropy>0,D=_.clearcoat>0,pt=_.diffuseRoughness>0,Ze=_.dispersion>0,vt=_.retroreflectivity>0,fe=_.iridescence>0,Ft=_.sheen>0,He=_.transmission>0,Ke=Qe&&!!_.anisotropyMap,C=D&&!!_.clearcoatMap,w=D&&!!_.clearcoatNormalMap,G=D&&!!_.clearcoatRoughnessMap,re=pt&&!!_.diffuseRoughnessMap,ne=fe&&!!_.iridescenceMap,de=fe&&!!_.iridescenceThicknessMap,_e=Ft&&!!_.sheenColorMap,K=Ft&&!!_.sheenRoughnessMap,Q=!!_.specularMap,ge=!!_.specularColorMap,Ie=!!_.specularIntensityMap,I=He&&!!_.transmissionMap,$=He&&!!_.thicknessMap,ae=!!_.gradientMap,ue=!!_.alphaMap,Se=_.alphaTest>0,Me=!!_.alphaHash,qe=!!_.extensions,oe=Dn;_.toneMapped&&(Be===null||Be.isXRRenderTarget===!0)&&(oe=i.toneMapping);let st=ee?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Fe={shaderID:X,shaderType:_.type,shaderName:_.name,vertexShader:Ge,fragmentShader:Z,defines:_.defines,customVertexShaderID:pe,customFragmentShaderID:Re,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:q,batching:wt,batchingColor:wt&&N._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&N.instanceColor!==null,instancingMorph:Oe&&N.morphTexture!==null,outputColorSpace:Be===null?i.outputColorSpace:Be.isXRRenderTarget===!0?Be.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Pe,matcap:it,envMap:j,envMapMode:j&&k.mapping,envMapPMREM:ee,envMapMaxLod:ee?st.length-1:null,envMapSize:ee?st[0].width:null,aoMap:he,lightMap:te,bumpMap:ie,normalMap:se,displacementMap:Ee,emissiveMap:Ce,normalMapObjectSpace:se&&_.normalMapType===Sd,normalMapTangentSpace:se&&_.normalMapType===Ga,packedNormalMap:se&&_.normalMapType===Ga&&Jv(_.normalMap.format),metalnessMap:tt,roughnessMap:me,anisotropy:Qe,anisotropyMap:Ke,clearcoat:D,clearcoatMap:C,clearcoatNormalMap:w,clearcoatRoughnessMap:G,diffuseRoughness:pt,diffuseRoughnessMap:re,dispersion:Ze,retroreflection:vt,iridescence:fe,iridescenceMap:ne,iridescenceThicknessMap:de,sheen:Ft,sheenColorMap:_e,sheenRoughnessMap:K,specularMap:Q,specularColorMap:ge,specularIntensityMap:Ie,transmission:He,transmissionMap:I,thicknessMap:$,gradientMap:ae,opaque:_.transparent===!1&&_.blending===Mr&&_.alphaToCoverage===!1,alphaMap:ue,alphaTest:Se,alphaHash:Me,combine:_.combine,mapUv:Pe&&p(_.map.channel),aoMapUv:he&&p(_.aoMap.channel),lightMapUv:te&&p(_.lightMap.channel),bumpMapUv:ie&&p(_.bumpMap.channel),normalMapUv:se&&p(_.normalMap.channel),displacementMapUv:Ee&&p(_.displacementMap.channel),emissiveMapUv:Ce&&p(_.emissiveMap.channel),metalnessMapUv:tt&&p(_.metalnessMap.channel),roughnessMapUv:me&&p(_.roughnessMap.channel),anisotropyMapUv:Ke&&p(_.anisotropyMap.channel),clearcoatMapUv:C&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:de&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:K&&p(_.sheenRoughnessMap.channel),specularMapUv:Q&&p(_.specularMap.channel),specularColorMapUv:ge&&p(_.specularColorMap.channel),specularIntensityMapUv:Ie&&p(_.specularIntensityMap.channel),transmissionMapUv:I&&p(_.transmissionMap.channel),thicknessMapUv:$&&p(_.thicknessMap.channel),alphaMapUv:ue&&p(_.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(se||Qe),vertexNormals:!!B.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!B.attributes.uv&&(Pe||ue),fog:!!L,useFog:_.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||B.attributes.normal===void 0&&se===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:ye,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:Te,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(be=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:oe,decodeVideoTexture:Pe&&_.map.isVideoTexture===!0&&ft.getTransfer(_.map.colorSpace)===St,decodeVideoTextureEmissive:Ce&&_.emissiveMap.isVideoTexture===!0&&ft.getTransfer(_.emissiveMap.colorSpace)===St,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Tt,flipSided:_.side===qt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:qe&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&_.extensions.multiDraw===!0||wt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Fe.vertexUv1s=l.has(1),Fe.vertexUv2s=l.has(2),Fe.vertexUv3s=l.has(3),l.clear(),Fe}function v(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let E in _.defines)M.push(E),M.push(_.defines[E]);return _.isRawShaderMaterial===!1&&(h(M,_),g(M,_)),M.push(_.customProgramCacheKey),M.join()}function h(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function g(_,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function S(_){let M=f[_.type],E;if(M){let R=ci[M];E=Bd.clone(R.uniforms)}else E=_.uniforms;return E}function T(_,M){let E=u.get(M);return E!==void 0?++E.usedTimes:(E=new Yv(i,M,_,s),c.push(E),u.set(M,E)),E}function x(_){if(--_.usedTimes===0){let M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function b(_){o.remove(_)}function y(){o.dispose()}return{getParameters:d,getProgramCacheKey:v,getUniforms:S,acquireProgram:T,releaseProgram:x,releaseShaderCache:b,programs:c,dispose:y}}function Kv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Qv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function sp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function rp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,d,v,h,g){let S=i[e];return S===void 0?(S={id:f.id,object:f,geometry:p,material:d,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:h,group:g},i[e]=S):(S.id=f.id,S.object=f,S.geometry=p,S.material=d,S.materialVariant=a(f),S.groupOrder=v,S.renderOrder=f.renderOrder,S.z=h,S.group=g),e++,S}function l(f,p,d,v,h,g,S){S.reversedDepth===!0&&(h=-h);let T=o(f,p,d,v,h,g);d.transmission>0?n.push(T):d.transparent===!0?s.push(T):t.push(T)}function c(f,p,d,v,h,g){let S=o(f,p,d,v,h,g);d.transmission>0?n.unshift(S):d.transparent===!0?s.unshift(S):t.unshift(S)}function u(f,p){t.length>1&&t.sort(f||Qv),n.length>1&&n.sort(p||sp),s.length>1&&s.sort(p||sp)}function m(){for(let f=e,p=i.length;f<p;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:m,sort:u}}function jv(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new rp,i.set(n,[a])):s>=r.length?(a=new rp,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function ey(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new Ue};break;case"SpotLight":t={position:new P,direction:new P,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function ty(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var ny=0;function iy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function sy(i){let e=new ey,t=ty(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new P,r=new Xe,a=new Xe;function o(c){let u=0,m=0,f=0,p=0,d=0,v=0,h=0,g=0,S=0,T=0,x=0,b=0,y=0,_=0,M=0,E=0;c.sort(iy);for(let N=0,U=c.length;N<U;N++){let L=c[N],B=L.color,V=L.intensity,z=L.distance,k=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===ts?k=L.shadow.map.texture:k=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=B.r*V,m+=B.g*V,f+=B.b*V;else if(L.isSunLight){let X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let q=L.shadow,J=t.get(L);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[d]=J,n.sunShadowMap[d]=k;let le=q.getViewportCount();for(let Te=0;Te<le;Te++)n.sunShadowMatrix[v+Te]=q.getMatrix(Te),n.sunShadowCascade[v+Te]=q._cascadeData[Te];v+=le,d++}n.sun[p]=X,p++}else if(L.isDirectionalLight){let X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let q=L.shadow,J=t.get(L);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize=q.mapSize,n.directionalShadow[h]=J,n.directionalShadowMap[h]=k,n.directionalShadowMatrix[h]=L.shadow.matrix,b++}n.directional[h]=X,h++}else if(L.isSpotLight){let X=e.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(B).multiplyScalar(V),X.distance=z,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,n.spot[S]=X;let q=L.shadow;if(L.map&&(n.spotLightMap[M]=L.map,M++,q.updateMatrices(L),L.castShadow&&E++),n.spotLightMatrix[S]=q.matrix,L.castShadow){let J=t.get(L);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize=q.mapSize,n.spotShadow[S]=J,n.spotShadowMap[S]=k,_++}S++}else if(L.isRectAreaLight){let X=e.get(L);X.color.copy(B).multiplyScalar(V),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),n.rectArea[T]=X,T++}else if(L.isPointLight){let X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),X.distance=L.distance,X.decay=L.decay,L.castShadow){let q=L.shadow,J=t.get(L);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize=q.mapSize,J.shadowCameraNear=q.camera.near,J.shadowCameraFar=q.camera.far,n.pointShadow[g]=J,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=L.shadow.matrix,y++}n.point[g]=X,g++}else if(L.isHemisphereLight){let X=e.get(L);X.skyColor.copy(L.color).multiplyScalar(V),X.groundColor.copy(L.groundColor).multiplyScalar(V),n.hemi[x]=X,x++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=m,n.ambient[2]=f;let R=n.hash;(R.sunLength!==p||R.directionalLength!==h||R.pointLength!==g||R.spotLength!==S||R.rectAreaLength!==T||R.hemiLength!==x||R.numSunShadows!==d||R.numDirectionalShadows!==b||R.numPointShadows!==y||R.numSpotShadows!==_||R.numSpotMaps!==M)&&(n.sun.length=p,n.directional.length=h,n.spot.length=S,n.rectArea.length=T,n.point.length=g,n.hemi.length=x,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+M-E,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=E,R.sunLength=p,R.directionalLength=h,R.pointLength=g,R.spotLength=S,R.rectAreaLength=T,R.hemiLength=x,R.numSunShadows=d,R.numDirectionalShadows=b,R.numPointShadows=y,R.numSpotShadows=_,R.numSpotMaps=M,n.version=ny++)}function l(c,u){let m=0,f=0,p=0,d=0,v=0,h=0,g=u.matrixWorldInverse;for(let S=0,T=c.length;S<T;S++){let x=c[S];if(x.isSunLight){let b=n.sun[m];b.direction.setFromMatrixPosition(x.matrixWorld),b.direction.transformDirection(g),m++}else if(x.isDirectionalLight){let b=n.directional[f];b.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),f++}else if(x.isSpotLight){let b=n.spot[d];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),d++}else if(x.isRectAreaLight){let b=n.rectArea[v];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(g),a.identity(),r.copy(x.matrixWorld),r.premultiply(g),a.extractRotation(r),b.halfWidth.set(x.width*.5,0,0),b.halfHeight.set(0,x.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),v++}else if(x.isPointLight){let b=n.point[p];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(g),p++}else if(x.isHemisphereLight){let b=n.hemi[h];b.direction.setFromMatrixPosition(x.matrixWorld),b.direction.transformDirection(g),h++}}}return{setup:o,setupView:l,state:n}}function ap(i){let e=new sy(i),t=[],n=[],s=[];function r(m){u.camera=m,t.length=0,n.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):t.push(m)}function o(m){n.push(m)}function l(){e.setup(t),s.sort((m,f)=>m.priority-f.priority||m.id-f.id)}function c(m){e.setupView(t,m)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function ry(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new ap(i),e.set(s,[o])):r>=a.length?(o=new ap(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var ay=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,oy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ly=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],cy=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],op=new Xe,Ha=new P,cu=new P;function hy(i,e,t){let n=new qi,s=new ce,r=new ce,a=new mt,o=new Ei,l=new ul,c={},u=t.maxTextureSize,m={[ji]:qt,[qt]:ji,[Tt]:Tt},f=new jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:ay,fragmentShader:oy}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let d=new _t;d.setAttribute("position",new bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new nt(d,f),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ws;let g=this.type;this.render=function(y,_,M){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||y.length===0)return;this.type===Kf&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ws);let E=i.getRenderTarget(),R=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),U=i.state;U.setBlending(As),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let L=g!==this.type;L&&_.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(V=>V.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,V=y.length;B<V;B++){let z=y[B],k=z.shadow;if(k===void 0){ke("WebGLShadowMap:",z,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let X=k.getFrameExtents();s.multiply(X),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/X.x),s.x=r.x*X.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/X.y),s.y=r.y*X.y,k.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=q,k.map===null||L===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Sr){if(z.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new fn(s.x,s.y,{format:ts,type:wn,minFilter:Qt,magFilter:Qt,generateMipmaps:!1}),k.map.texture.name=z.name+".shadowMap",k.map.depthTexture=new Ai(s.x,s.y,_n),k.map.depthTexture.name=z.name+".shadowMapDepth",k.map.depthTexture.format=ri,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Dt,k.map.depthTexture.magFilter=Dt}else z.isPointLight?(k.map=new Xa(s.x),k.map.depthTexture=new fa(s.x,Jn)):(k.map=new fn(s.x,s.y),k.map.depthTexture=new Ai(s.x,s.y,Jn)),k.map.depthTexture.name=z.name+".shadowMap",k.map.depthTexture.format=ri,this.type===ws?(k.map.depthTexture.compareFunction=q?Kh:$h,k.map.depthTexture.minFilter=Qt,k.map.depthTexture.magFilter=Qt):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Dt,k.map.depthTexture.magFilter=Dt);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let J=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();z.isPointLight!==!0&&k.updateMatrices(z,M);let le=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:M.layers;for(let Te=0;Te<J;Te++){let Ge=k.getCamera(Te);if(z.isPointLight){let Z=k.camera,pe=k.matrix,Re=z.distance||Z.far;Re!==Z.far&&(Z.far=Re,Z.updateProjectionMatrix()),Ha.setFromMatrixPosition(z.matrixWorld),Z.position.copy(Ha),cu.copy(Z.position),cu.add(ly[Te]),Z.up.copy(cy[Te]),Z.lookAt(cu),Z.updateMatrixWorld(),pe.makeTranslation(-Ha.x,-Ha.y,-Ha.z),op.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),k._frustum.setFromProjectionMatrix(op,Z.coordinateSystem,Z.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,Te),i.clear();else{Te===0&&(i.setRenderTarget(k.map),i.clear());let Z=k.getViewport(Te);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),U.viewport(a)}n=k.getFrustum(Te),x(_,M,Ge,z,le,this.type)}k.isPointLightShadow!==!0&&this.type===Sr&&S(k,M),k.needsUpdate=!1}g=this.type,h.needsUpdate=!1,i.setRenderTarget(E,R,N)};function S(y,_){let M=e.update(v);f.defines.VSM_SAMPLES!==y.blurSamples&&(f.defines.VSM_SAMPLES=y.blurSamples,p.defines.VSM_SAMPLES=y.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),y.mapPass===null?y.mapPass=new fn(s.x,s.y,{format:ts,type:wn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),f.uniforms.shadow_pass.value=y.map.depthTexture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(_,null,M,f,v,null),p.uniforms.shadow_pass.value=y.mapPass.texture,p.uniforms.resolution.value.set(y.map.width,y.map.height),p.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(_,null,M,p,v,null)}function T(y,_,M,E){let R=null,N=M.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(N!==void 0)R=N;else if(R=M.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let U=R.uuid,L=_.uuid,B=c[U];B===void 0&&(B={},c[U]=B);let V=B[L];V===void 0&&(V=R.clone(),B[L]=V,_.addEventListener("dispose",b)),R=V}if(R.visible=_.visible,R.wireframe=_.wireframe,E===Sr?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:m[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let U=i.properties.get(R);U.light=M}return R}function x(y,_,M,E,R,N){if(y.visible===!1)return;if(y.layers.test(R)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&N===Sr)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,y.matrixWorld);let B=e.update(y),V=y.material;if(Array.isArray(V)){let z=B.groups;for(let k=0,X=z.length;k<X;k++){let q=z[k],J=V[q.materialIndex];if(J&&J.visible){let le=T(y,J,E,N);y.onBeforeShadow(i,y,_,M,B,le,q),i.renderBufferDirect(M,null,B,le,y,q),y.onAfterShadow(i,y,_,M,B,le,q)}}}else if(V.visible){let z=T(y,V,E,N);y.onBeforeShadow(i,y,_,M,B,z,null),i.renderBufferDirect(M,null,B,z,y,null),y.onAfterShadow(i,y,_,M,B,z,null)}}let L=y.children;for(let B=0,V=L.length;B<V;B++)x(L[B],_,M,E,R,N)}function b(y){y.target.removeEventListener("dispose",b);for(let M in c){let E=c[M],R=y.target.uuid;R in E&&(E[R].dispose(),delete E[R])}}}function uy(i,e){function t(){let I=!1,$=new mt,ae=null,ue=new mt(0,0,0,0);return{setMask:function(Se){ae!==Se&&!I&&(i.colorMask(Se,Se,Se,Se),ae=Se)},setLocked:function(Se){I=Se},setClear:function(Se,Me,qe,oe,st){st===!0&&(Se*=oe,Me*=oe,qe*=oe),$.set(Se,Me,qe,oe),ue.equals($)===!1&&(i.clearColor(Se,Me,qe,oe),ue.copy($))},reset:function(){I=!1,ae=null,ue.set(-1,0,0,0)}}}function n(){let I=!1,$=!1,ae=null,ue=null,Se=null;return{setReversed:function(Me){if($!==Me){let qe=e.get("EXT_clip_control");Me?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),$=Me;let oe=Se;Se=null,this.setClear(oe)}},getReversed:function(){return $},setTest:function(Me){Me?ye(i.DEPTH_TEST):Oe(i.DEPTH_TEST)},setMask:function(Me){ae!==Me&&!I&&(i.depthMask(Me),ae=Me)},setFunc:function(Me){if($&&(Me=Ld[Me]),ue!==Me){switch(Me){case Go:i.depthFunc(i.NEVER);break;case Ho:i.depthFunc(i.ALWAYS);break;case Wo:i.depthFunc(i.LESS);break;case rr:i.depthFunc(i.LEQUAL);break;case Xo:i.depthFunc(i.EQUAL);break;case qo:i.depthFunc(i.GEQUAL);break;case Yo:i.depthFunc(i.GREATER);break;case Zo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ue=Me}},setLocked:function(Me){I=Me},setClear:function(Me){Se!==Me&&(Se=Me,$&&(Me=1-Me),i.clearDepth(Me))},reset:function(){I=!1,ae=null,ue=null,Se=null,$=!1}}}function s(){let I=!1,$=null,ae=null,ue=null,Se=null,Me=null,qe=null,oe=null,st=null;return{setTest:function(Fe){I||(Fe?ye(i.STENCIL_TEST):Oe(i.STENCIL_TEST))},setMask:function(Fe){$!==Fe&&!I&&(i.stencilMask(Fe),$=Fe)},setFunc:function(Fe,be,rt){(ae!==Fe||ue!==be||Se!==rt)&&(i.stencilFunc(Fe,be,rt),ae=Fe,ue=be,Se=rt)},setOp:function(Fe,be,rt){(Me!==Fe||qe!==be||oe!==rt)&&(i.stencilOp(Fe,be,rt),Me=Fe,qe=be,oe=rt)},setLocked:function(Fe){I=Fe},setClear:function(Fe){st!==Fe&&(i.clearStencil(Fe),st=Fe)},reset:function(){I=!1,$=null,ae=null,ue=null,Se=null,Me=null,qe=null,oe=null,st=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,u={},m={},f={},p=new WeakMap,d=[],v=null,h=!1,g=null,S=null,T=null,x=null,b=null,y=null,_=null,M=new Ue(0,0,0),E=0,R=!1,N=null,U=null,L=null,B=null,V=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,X=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(q)[1]),k=X>=1):q.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),k=X>=2);let J=null,le={},Te=i.getParameter(i.SCISSOR_BOX),Ge=i.getParameter(i.VIEWPORT),Z=new mt().fromArray(Te),pe=new mt().fromArray(Ge);function Re(I,$,ae,ue){let Se=new Uint8Array(4),Me=i.createTexture();i.bindTexture(I,Me),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qe=0;qe<ae;qe++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,ue,0,i.RGBA,i.UNSIGNED_BYTE,Se):i.texImage2D($+qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Se);return Me}let Be={};Be[i.TEXTURE_2D]=Re(i.TEXTURE_2D,i.TEXTURE_2D,1),Be[i.TEXTURE_CUBE_MAP]=Re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Be[i.TEXTURE_2D_ARRAY]=Re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Be[i.TEXTURE_3D]=Re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ye(i.DEPTH_TEST),a.setFunc(rr),se(!1),Ee(Ih),ye(i.CULL_FACE),te(As);function ye(I){u[I]!==!0&&(i.enable(I),u[I]=!0)}function Oe(I){u[I]!==!1&&(i.disable(I),u[I]=!1)}function wt(I,$){return I===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===$&&f[i.READ_FRAMEBUFFER]===$?!1:(i.bindFramebuffer(i.FRAMEBUFFER,$),f[i.DRAW_FRAMEBUFFER]=$,f[i.READ_FRAMEBUFFER]=$,!0):f[I]===$?!1:(i.bindFramebuffer(I,$),f[I]=$,!0)}function Pe(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),f[I]||null}function it(I,$){let ae=d,ue=!1;if(I){ae=p.get($),ae===void 0&&(ae=[],p.set($,ae));let Se=I.textures;if(ae.length!==Se.length||ae[0]!==i.COLOR_ATTACHMENT0){for(let Me=0,qe=Se.length;Me<qe;Me++)ae[Me]=i.COLOR_ATTACHMENT0+Me;ae.length=Se.length,ue=!0}}else ae[0]!==i.BACK&&(ae[0]=i.BACK,ue=!0);ue&&i.drawBuffers(ae)}function j(I){return v!==I?(i.useProgram(I),v=I,!0):!1}let ee={[Rs]:i.FUNC_ADD,[jf]:i.FUNC_SUBTRACT,[ed]:i.FUNC_REVERSE_SUBTRACT};ee[td]=i.MIN,ee[nd]=i.MAX;let he={[id]:i.ZERO,[sd]:i.ONE,[rd]:i.SRC_COLOR,[Nh]:i.SRC_ALPHA,[ud]:i.SRC_ALPHA_SATURATE,[cd]:i.DST_COLOR,[od]:i.DST_ALPHA,[ad]:i.ONE_MINUS_SRC_COLOR,[Uh]:i.ONE_MINUS_SRC_ALPHA,[hd]:i.ONE_MINUS_DST_COLOR,[ld]:i.ONE_MINUS_DST_ALPHA,[fd]:i.CONSTANT_COLOR,[dd]:i.ONE_MINUS_CONSTANT_COLOR,[pd]:i.CONSTANT_ALPHA,[md]:i.ONE_MINUS_CONSTANT_ALPHA};function te(I,$,ae,ue,Se,Me,qe,oe,st,Fe){if(I===As){h===!0&&(Oe(i.BLEND),h=!1);return}if(h===!1&&(ye(i.BLEND),h=!0),I!==Qf){if(I!==g||Fe!==R){if((S!==Rs||b!==Rs)&&(i.blendEquation(i.FUNC_ADD),S=Rs,b=Rs),Fe)switch(I){case Mr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Es:i.blendFunc(i.ONE,i.ONE);break;case Lh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:We("WebGLState: Invalid blending: ",I);break}else switch(I){case Mr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Lh:We("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dh:We("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:We("WebGLState: Invalid blending: ",I);break}T=null,x=null,y=null,_=null,M.set(0,0,0),E=0,g=I,R=Fe}return}Se=Se||$,Me=Me||ae,qe=qe||ue,($!==S||Se!==b)&&(i.blendEquationSeparate(ee[$],ee[Se]),S=$,b=Se),(ae!==T||ue!==x||Me!==y||qe!==_)&&(i.blendFuncSeparate(he[ae],he[ue],he[Me],he[qe]),T=ae,x=ue,y=Me,_=qe),(oe.equals(M)===!1||st!==E)&&(i.blendColor(oe.r,oe.g,oe.b,st),M.copy(oe),E=st),g=I,R=!1}function ie(I,$){I.side===Tt?Oe(i.CULL_FACE):ye(i.CULL_FACE);let ae=I.side===qt;$&&(ae=!ae),se(ae),I.blending===Mr&&I.transparent===!1?te(As):te(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let ue=I.stencilWrite;o.setTest(ue),ue&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),tt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ye(i.SAMPLE_ALPHA_TO_COVERAGE):Oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function se(I){N!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),N=I)}function Ee(I){I!==Jf?(ye(i.CULL_FACE),I!==U&&(I===Ih?i.cullFace(i.BACK):I===$f?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Oe(i.CULL_FACE),U=I}function Ce(I){I!==L&&(k&&i.lineWidth(I),L=I)}function tt(I,$,ae){I?(ye(i.POLYGON_OFFSET_FILL),(B!==$||V!==ae)&&(B=$,V=ae,a.getReversed()&&($=-$,ae=-ae),i.polygonOffset($,ae))):Oe(i.POLYGON_OFFSET_FILL)}function me(I){I?ye(i.SCISSOR_TEST):Oe(i.SCISSOR_TEST)}function Qe(I){I===void 0&&(I=i.TEXTURE0+z-1),J!==I&&(i.activeTexture(I),J=I)}function D(I,$,ae){ae===void 0&&(J===null?ae=i.TEXTURE0+z-1:ae=J);let ue=le[ae];ue===void 0&&(ue={type:void 0,texture:void 0},le[ae]=ue),(ue.type!==I||ue.texture!==$)&&(J!==ae&&(i.activeTexture(ae),J=ae),i.bindTexture(I,$||Be[I]),ue.type=I,ue.texture=$)}function pt(){let I=le[J];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Ze(){try{i.compressedTexImage2D(...arguments)}catch(I){We("WebGLState:",I)}}function vt(){try{i.compressedTexImage3D(...arguments)}catch(I){We("WebGLState:",I)}}function fe(){try{i.texSubImage2D(...arguments)}catch(I){We("WebGLState:",I)}}function Ft(){try{i.texSubImage3D(...arguments)}catch(I){We("WebGLState:",I)}}function He(){try{i.compressedTexSubImage2D(...arguments)}catch(I){We("WebGLState:",I)}}function Ke(){try{i.compressedTexSubImage3D(...arguments)}catch(I){We("WebGLState:",I)}}function C(){try{i.texStorage2D(...arguments)}catch(I){We("WebGLState:",I)}}function w(){try{i.texStorage3D(...arguments)}catch(I){We("WebGLState:",I)}}function G(){try{i.texImage2D(...arguments)}catch(I){We("WebGLState:",I)}}function re(){try{i.texImage3D(...arguments)}catch(I){We("WebGLState:",I)}}function ne(I){return m[I]!==void 0?m[I]:i.getParameter(I)}function de(I,$){m[I]!==$&&(i.pixelStorei(I,$),m[I]=$)}function _e(I){Z.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),Z.copy(I))}function K(I){pe.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),pe.copy(I))}function Q(I,$){let ae=c.get($);ae===void 0&&(ae=new WeakMap,c.set($,ae));let ue=ae.get(I);ue===void 0&&(ue=i.getUniformBlockIndex($,I.name),i.uniformBlockBinding($,ue,ue),ae.set(I,ue))}function ge(I,$,ae){let Se=c.get($).get(I);l[Se]!==ae&&(i.bindBufferBase(i.UNIFORM_BUFFER,Se,ae),l[Se]=ae)}function Ie(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},m={},J=null,le={},f={},l={},p=new WeakMap,d=[],v=null,h=!1,g=null,S=null,T=null,x=null,b=null,y=null,_=null,M=new Ue(0,0,0),E=0,R=!1,N=null,U=null,L=null,B=null,V=null,Z.set(0,0,i.canvas.width,i.canvas.height),pe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ye,disable:Oe,bindFramebuffer:wt,getBoundFramebuffer:Pe,drawBuffers:it,useProgram:j,setBlending:te,setMaterial:ie,setFlipSided:se,setCullFace:Ee,setLineWidth:Ce,setPolygonOffset:tt,setScissorTest:me,activeTexture:Qe,bindTexture:D,unbindTexture:pt,compressedTexImage2D:Ze,compressedTexImage3D:vt,texImage2D:G,texImage3D:re,pixelStorei:de,getParameter:ne,updateUBOMapping:Q,uniformBlockBinding:ge,texStorage2D:C,texStorage3D:w,texSubImage2D:fe,texSubImage3D:Ft,compressedTexSubImage2D:He,compressedTexSubImage3D:Ke,scissor:_e,viewport:K,reset:Ie}}function fy(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ce,u=new WeakMap,m=new Set,f,p=new WeakMap,d=new Set,v=new FinalizationRegistry(C=>d.delete(C)),h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,w){return h?new OffscreenCanvas(C,w):ta("canvas")}function S(C,w,G){let re=1,ne=Ke(C);if((ne.width>G||ne.height>G)&&(re=G/Math.max(ne.width,ne.height)),re<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let de=Math.floor(re*ne.width),_e=Math.floor(re*ne.height);f===void 0&&(f=g(de,_e));let K=w?g(de,_e):f;return K.width=de,K.height=_e,K.getContext("2d").drawImage(C,0,0,de,_e),ke("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+de+"x"+_e+")."),K}else return"data"in C&&ke("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),C;return C}function T(C){return C.type===_n&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function x(C){i.generateMipmap(C)}function b(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(C,w,G,re,ne,de=!1){if(C!==null){if(i[C]!==void 0)return i[C];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let _e;re&&(_e=e.get("EXT_texture_norm16"),_e||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=w;if(w===i.RED&&(G===i.FLOAT&&(K=i.R32F),G===i.HALF_FLOAT&&(K=i.R16F),G===i.UNSIGNED_BYTE&&(K=i.R8),G===i.UNSIGNED_SHORT&&_e&&(K=_e.R16_EXT),G===i.SHORT&&_e&&(K=_e.R16_SNORM_EXT)),w===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.R8UI),G===i.UNSIGNED_SHORT&&(K=i.R16UI),G===i.UNSIGNED_INT&&(K=i.R32UI),G===i.BYTE&&(K=i.R8I),G===i.SHORT&&(K=i.R16I),G===i.INT&&(K=i.R32I)),w===i.RG&&(G===i.FLOAT&&(K=i.RG32F),G===i.HALF_FLOAT&&(K=i.RG16F),G===i.UNSIGNED_BYTE&&(K=i.RG8),G===i.UNSIGNED_SHORT&&_e&&(K=_e.RG16_EXT),G===i.SHORT&&_e&&(K=_e.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RG8UI),G===i.UNSIGNED_SHORT&&(K=i.RG16UI),G===i.UNSIGNED_INT&&(K=i.RG32UI),G===i.BYTE&&(K=i.RG8I),G===i.SHORT&&(K=i.RG16I),G===i.INT&&(K=i.RG32I)),w===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RGB8UI),G===i.UNSIGNED_SHORT&&(K=i.RGB16UI),G===i.UNSIGNED_INT&&(K=i.RGB32UI),G===i.BYTE&&(K=i.RGB8I),G===i.SHORT&&(K=i.RGB16I),G===i.INT&&(K=i.RGB32I)),w===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),G===i.UNSIGNED_INT&&(K=i.RGBA32UI),G===i.BYTE&&(K=i.RGBA8I),G===i.SHORT&&(K=i.RGBA16I),G===i.INT&&(K=i.RGBA32I)),w===i.RGB&&(G===i.UNSIGNED_SHORT&&_e&&(K=_e.RGB16_EXT),G===i.SHORT&&_e&&(K=_e.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),w===i.RGBA){let Q=de?ea:ft.getTransfer(ne);G===i.FLOAT&&(K=i.RGBA32F),G===i.HALF_FLOAT&&(K=i.RGBA16F),G===i.UNSIGNED_BYTE&&(K=Q===St?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&_e&&(K=_e.RGBA16_EXT),G===i.SHORT&&_e&&(K=_e.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function _(C,w){let G;return C?w===null||w===Jn||w===Ps?G=i.DEPTH24_STENCIL8:w===_n?G=i.DEPTH32F_STENCIL8:w===Tr&&(G=i.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Jn||w===Ps?G=i.DEPTH_COMPONENT24:w===_n?G=i.DEPTH_COMPONENT32F:w===Tr&&(G=i.DEPTH_COMPONENT16),G}function M(C,w){return T(C)===!0||C.isFramebufferTexture&&C.minFilter!==Dt&&C.minFilter!==Qt?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function E(C){let w=new WeakRef(C);n.get(C).__ref=w,d.add(w),v.register(C,w,w)}function R(C){let w=n.get(C).__ref;w!==void 0&&(d.delete(w),v.unregister(w))}function N(C){L(C.target)}function U(C){B(C.target)}function L(C){C.removeEventListener("dispose",N),R(C),z(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&m.delete(C)}function B(C){C.removeEventListener("dispose",U),R(C),X(C)}function V(){for(let C of d){let w=C.deref();w!==void 0&&(w.isRenderTarget===!0?B(w):L(w))}d.clear(),m.clear()}function z(C){let w=n.get(C);if(w.__webglInit===void 0)return;let G=C.source,re=p.get(G);if(re){let ne=re[w.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&k(C),Object.keys(re).length===0&&p.delete(G)}n.remove(C)}function k(C){let w=n.get(C);i.deleteTexture(w.__webglTexture);let G=C.source,re=p.get(G);delete re[w.__cacheKey],a.memory.textures--}function X(C){let w=n.get(C);w.__depthDisposeCallback&&w.__depthDisposeCallback();let G=C.depthTexture;if(G&&G.renderTarget===C&&L(G),C.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(w.__webglFramebuffer[ne]))for(let de=0;de<w.__webglFramebuffer[ne].length;de++)i.deleteFramebuffer(w.__webglFramebuffer[ne][de]);else i.deleteFramebuffer(w.__webglFramebuffer[ne]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ne])}else{if(Array.isArray(w.__webglFramebuffer))for(let ne=0;ne<w.__webglFramebuffer.length;ne++)i.deleteFramebuffer(w.__webglFramebuffer[ne]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ne=0;ne<w.__webglColorRenderbuffer.length;ne++)w.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ne]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let re=C.textures;for(let ne=0,de=re.length;ne<de;ne++){let _e=n.get(re[ne]);_e.__webglTexture&&(i.deleteTexture(_e.__webglTexture),a.memory.textures--),n.remove(re[ne])}n.remove(C)}let q=0;function J(){q=0}function le(){return q}function Te(C){q=C}function Ge(){let C=q;return C>=s.maxTextures&&ke("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,C}function Z(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.mipmapsAutoUpdate),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function pe(C,w){let G=n.get(C);if(C.isVideoTexture&&Ft(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){let re=C.image;if(re===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{te(G,C,w);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+w)}function Re(C,w){let G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){te(G,C,w);return}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+w)}function Be(C,w){let G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){te(G,C,w);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+w)}function ye(C,w){let G=n.get(C);if(C.version>0&&G.__version!==C.version){ie(G,C,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+w)}let Oe={[Ti]:i.REPEAT,[si]:i.CLAMP_TO_EDGE,[Jo]:i.MIRRORED_REPEAT},wt={[Dt]:i.NEAREST,[Tl]:i.NEAREST_MIPMAP_NEAREST,[Hh]:i.NEAREST_MIPMAP_LINEAR,[Qt]:i.LINEAR,[vd]:i.LINEAR_MIPMAP_NEAREST,[Cs]:i.LINEAR_MIPMAP_LINEAR},Pe={[bd]:i.NEVER,[Qh]:i.ALWAYS,[Td]:i.LESS,[$h]:i.LEQUAL,[wd]:i.EQUAL,[Kh]:i.GEQUAL,[Ad]:i.GREATER,[Ed]:i.NOTEQUAL};function it(C,w){let G=w.magFilter,re=w.minFilter;if(w.type===_n&&w.format!==ri&&w.format!==oi&&e.has("OES_texture_float_linear")===!1&&((G!==Dt||re!==Dt&&re!==Tl)&&Pn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Dt,re=re!==Dt&&re!==Qt&&w.mipmaps.length>0?Tl:Dt),i.texParameteri(C,i.TEXTURE_WRAP_S,Oe[w.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Oe[w.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Oe[w.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,wt[G]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,wt[re]),w.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Pe[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Dt||w.minFilter!==Hh&&w.minFilter!==Cs||w.type===_n&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let ne=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function j(C,w){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",N),E(w));let re=w.source,ne=p.get(re);ne===void 0&&(ne={},p.set(re,ne));let de=Z(w);if(de!==C.__cacheKey){ne[de]===void 0&&(ne[de]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),ne[de].usedTimes++;let _e=ne[C.__cacheKey];_e!==void 0&&(ne[C.__cacheKey].usedTimes--,_e.usedTimes===0&&k(w)),C.__cacheKey=de,C.__webglTexture=ne[de].texture}return G}function ee(C,w,G){return Math.floor(Math.floor(C/G)/w)}function he(C,w,G,re){let de=C.updateRanges;if(de.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,G,re,w.data);else{de.sort((Ie,I)=>Ie.start-I.start);let _e=0;for(let Ie=1;Ie<de.length;Ie++){let I=de[_e],$=de[Ie],ae=I.start+I.count,ue=ee($.start,w.width,4),Se=ee(I.start,w.width,4);$.start<=ae+1&&ue===Se&&ee($.start+$.count-1,w.width,4)===ue?I.count=Math.max(I.count,$.start+$.count-I.start):(++_e,de[_e]=$)}de.length=_e+1;let K=t.getParameter(i.UNPACK_ROW_LENGTH),Q=t.getParameter(i.UNPACK_SKIP_PIXELS),ge=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Ie=0,I=de.length;Ie<I;Ie++){let $=de[Ie],ae=Math.floor($.start/4),ue=Math.ceil($.count/4),Se=ae%w.width,Me=Math.floor(ae/w.width),qe=ue,oe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(i.UNPACK_SKIP_ROWS,Me),t.texSubImage2D(i.TEXTURE_2D,0,Se,Me,qe,oe,G,re,w.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,K),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(i.UNPACK_SKIP_ROWS,ge)}}function te(C,w,G){let re=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(re=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(re=i.TEXTURE_3D);let ne=j(C,w),de=w.source;t.bindTexture(re,C.__webglTexture,i.TEXTURE0+G);let _e=n.get(de);if(de.version!==_e.__version||ne===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let oe=ft.getPrimaries(ft.workingColorSpace),st=w.colorSpace===Ci?null:ft.getPrimaries(w.colorSpace),Fe=w.colorSpace===Ci||oe===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let Q=S(w.image,!1,s.maxTextureSize);Q=He(w,Q);let ge=r.convert(w.format,w.colorSpace),Ie=r.convert(w.type),I=y(w.internalFormat,ge,Ie,w.normalized,w.colorSpace,w.isVideoTexture);it(re,w);let $,ae=w.mipmaps,ue=w.isVideoTexture!==!0,Se=_e.__version===void 0||ne===!0,Me=de.dataReady,qe=M(w,Q);if(w.isDepthTexture)I=_(w.format===oi,w.type),Se&&(ue?t.texStorage2D(i.TEXTURE_2D,1,I,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,I,Q.width,Q.height,0,ge,Ie,null));else if(w.isDataTexture)if(ae.length>0){ue&&Se&&t.texStorage2D(i.TEXTURE_2D,qe,I,ae[0].width,ae[0].height);for(let oe=0,st=ae.length;oe<st;oe++)$=ae[oe],ue?Me&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,$.width,$.height,ge,Ie,$.data):t.texImage2D(i.TEXTURE_2D,oe,I,$.width,$.height,0,ge,Ie,$.data);w.generateMipmaps=!1}else ue?(Se&&t.texStorage2D(i.TEXTURE_2D,qe,I,Q.width,Q.height),Me&&he(w,Q,ge,Ie)):t.texImage2D(i.TEXTURE_2D,0,I,Q.width,Q.height,0,ge,Ie,Q.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ue&&Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,qe,I,ae[0].width,ae[0].height,Q.depth);for(let oe=0,st=ae.length;oe<st;oe++)if($=ae[oe],w.format!==Nn)if(ge!==null)if(ue){if(Me)if(w.layerUpdates.size>0){let Fe=ou($.width,$.height,w.format,w.type);for(let be of w.layerUpdates){let rt=$.data.subarray(be*Fe/$.data.BYTES_PER_ELEMENT,(be+1)*Fe/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,be,$.width,$.height,1,ge,rt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,$.width,$.height,Q.depth,ge,$.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,I,$.width,$.height,Q.depth,0,$.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?Me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,$.width,$.height,Q.depth,ge,Ie,$.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,I,$.width,$.height,Q.depth,0,ge,Ie,$.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ue&&Se&&t.texStorage2D(i.TEXTURE_2D,qe,I,ae[0].width,ae[0].height);for(let oe=0,st=ae.length;oe<st;oe++)$=ae[oe],w.format!==Nn?ge!==null?ue?Me&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,$.width,$.height,ge,$.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,I,$.width,$.height,0,$.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?Me&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,$.width,$.height,ge,Ie,$.data):t.texImage2D(i.TEXTURE_2D,oe,I,$.width,$.height,0,ge,Ie,$.data)}else if(w.isDataArrayTexture)if(ue){if(Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,qe,I,Q.width,Q.height,Q.depth),Me)if(w.layerUpdates.size>0){let oe=ou(Q.width,Q.height,w.format,w.type);for(let st of w.layerUpdates){let Fe=Q.data.subarray(st*oe/Q.data.BYTES_PER_ELEMENT,(st+1)*oe/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,st,Q.width,Q.height,1,ge,Ie,Fe)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ge,Ie,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,I,Q.width,Q.height,Q.depth,0,ge,Ie,Q.data);else if(w.isData3DTexture)ue?(Se&&t.texStorage3D(i.TEXTURE_3D,qe,I,Q.width,Q.height,Q.depth),Me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ge,Ie,Q.data)):t.texImage3D(i.TEXTURE_3D,0,I,Q.width,Q.height,Q.depth,0,ge,Ie,Q.data);else if(w.isFramebufferTexture){if(Se)if(ue)t.texStorage2D(i.TEXTURE_2D,qe,I,Q.width,Q.height);else{let oe=Q.width,st=Q.height;for(let Fe=0;Fe<qe;Fe++)t.texImage2D(i.TEXTURE_2D,Fe,I,oe,st,0,ge,Ie,null),oe>>=1,st>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let oe=i.canvas;if(oe.getAttribute("content")!=="drawable"&&oe.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==oe){oe.appendChild(Q),m.add(w),oe.onpaint=rt=>{let Vt=rt.changedElements;for(let zn of m)Vt.includes(zn.image)&&(zn.needsUpdate=!0)},oe.requestPaint();return}let st;try{st=oe.getElementImageDefaultSize(Q)}catch(rt){if(rt.name!=="InvalidStateError")throw rt;oe.requestPaint();return}let Fe=Math.ceil(st.width),be=Math.ceil(st.height);if(Fe===0||be===0)return;(Se||C.__width!==Fe||C.__height!==be)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Fe,be,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Fe,C.__height=be),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:Fe,height:be}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ae.length>0){if(ue&&Se){let oe=Ke(ae[0]);t.texStorage2D(i.TEXTURE_2D,qe,I,oe.width,oe.height)}for(let oe=0,st=ae.length;oe<st;oe++)$=ae[oe],ue?Me&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,ge,Ie,$):t.texImage2D(i.TEXTURE_2D,oe,I,ge,Ie,$);w.generateMipmaps=!1}else if(ue){if(Se){let oe=Ke(Q);t.texStorage2D(i.TEXTURE_2D,qe,I,oe.width,oe.height)}Me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge,Ie,Q)}else t.texImage2D(i.TEXTURE_2D,0,I,ge,Ie,Q);T(w)&&w.mipmapsAutoUpdate===!0&&x(re),_e.__version=de.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function ie(C,w,G){if(w.image.length!==6)return;let re=j(C,w),ne=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+G);let de=n.get(ne);if(ne.version!==de.__version||re===!0){t.activeTexture(i.TEXTURE0+G);let _e=ft.getPrimaries(ft.workingColorSpace),K=w.colorSpace===Ci?null:ft.getPrimaries(w.colorSpace),Q=w.colorSpace===Ci||_e===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ge=w.isCompressedTexture||w.image[0].isCompressedTexture,Ie=w.image[0]&&w.image[0].isDataTexture,I=[];for(let be=0;be<6;be++)!ge&&!Ie?I[be]=S(w.image[be],!0,s.maxCubemapSize):I[be]=Ie?w.image[be].image:w.image[be],I[be]=He(w,I[be]);let $=I[0],ae=r.convert(w.format,w.colorSpace),ue=r.convert(w.type),Se=y(w.internalFormat,ae,ue,w.normalized,w.colorSpace),Me=w.isVideoTexture!==!0,qe=de.__version===void 0||re===!0,oe=ne.dataReady,st=M(w,$);it(i.TEXTURE_CUBE_MAP,w);let Fe;if(w.isDepthTexture){if(Se=_(w.format===oi,w.type),qe)if(Me)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Se,$.width,$.height);else for(let be=0;be<6;be++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Se,$.width,$.height,0,ae,ue,null)}else if(ge){Me&&qe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,st,Se,$.width,$.height);for(let be=0;be<6;be++){Fe=I[be].mipmaps;for(let rt=0;rt<Fe.length;rt++){let Vt=Fe[rt];w.format!==Nn?ae!==null?Me?oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,rt,0,0,Vt.width,Vt.height,ae,Vt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,rt,Se,Vt.width,Vt.height,0,Vt.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Me?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,rt,0,0,Vt.width,Vt.height,ae,ue,Vt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,rt,Se,Vt.width,Vt.height,0,ae,ue,Vt.data)}}}else{if(Fe=w.mipmaps,Me&&qe){Fe.length>0&&st++;let be=Ke(I[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,st,Se,be.width,be.height)}for(let be=0;be<6;be++)if(Ie){Me?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,I[be].width,I[be].height,ae,ue,I[be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Se,I[be].width,I[be].height,0,ae,ue,I[be].data);for(let rt=0;rt<Fe.length;rt++){let zn=Fe[rt].image[be].image;Me?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,rt+1,0,0,zn.width,zn.height,ae,ue,zn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,rt+1,Se,zn.width,zn.height,0,ae,ue,zn.data)}}else{Me?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,ae,ue,I[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Se,ae,ue,I[be]);for(let rt=0;rt<Fe.length;rt++){let Vt=Fe[rt];Me?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,rt+1,0,0,ae,ue,Vt.image[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,rt+1,Se,ae,ue,Vt.image[be])}}}T(w)&&w.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),de.__version=ne.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function se(C,w,G,re,ne,de){let _e=r.convert(G.format,G.colorSpace),K=r.convert(G.type),Q=y(G.internalFormat,_e,K,G.normalized,G.colorSpace),ge=n.get(w),Ie=n.get(G);if(Ie.__renderTarget=w,!ge.__hasExternalTextures){let I=Math.max(1,w.width>>de),$=Math.max(1,w.height>>de);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,de,Q,I,$,w.depth,0,_e,K,null):t.texImage2D(ne,de,Q,I,$,0,_e,K,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),fe(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,ne,Ie.__webglTexture,0,vt(w)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,re,ne,Ie.__webglTexture,de),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ee(C,w,G){if(i.bindRenderbuffer(i.RENDERBUFFER,C),w.depthBuffer){let re=w.depthTexture,ne=re&&re.isDepthTexture?re.type:null,de=_(w.stencilBuffer,ne),_e=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;fe(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt(w),de,w.width,w.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt(w),de,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,de,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,C)}else{let re=w.textures;for(let ne=0;ne<re.length;ne++){let de=re[ne],_e=r.convert(de.format,de.colorSpace),K=r.convert(de.type),Q=y(de.internalFormat,_e,K,de.normalized,de.colorSpace);fe(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt(w),Q,w.width,w.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt(w),Q,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Q,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ce(C,w,G){let re=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=n.get(w.depthTexture);ne.__renderTarget=w;let de=re?w.depthTexture.image[0]:w.depthTexture.image;(!ne.__webglTexture||de.width!==w.width||de.height!==w.height)&&(de.width=w.width,de.height=w.height,w.depthTexture.needsUpdate=!0),re?ye(w.depthTexture,0):pe(w.depthTexture,0);let _e=ne.__webglTexture,K=vt(w),Q=re?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,ge=w.depthTexture.format===oi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===ri)fe(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,Q,_e,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ge,Q,_e,0);else if(w.depthTexture.format===oi)fe(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,Q,_e,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ge,Q,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function tt(C){let w=n.get(C),G=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){let re=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),re){let ne=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,re.removeEventListener("dispose",ne)};re.addEventListener("dispose",ne),w.__depthDisposeCallback=ne}w.__boundDepthTexture=re}if(C.depthTexture&&!w.__autoAllocateDepthBuffer)if(G)for(let re=0;re<6;re++)Ce(w.__webglFramebuffer[re],C,re);else C.texture.mipmaps.length>0?Ce(w.__webglFramebuffer[0],C,0):Ce(w.__webglFramebuffer,C,0);else if(G){w.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[re]),w.__webglDepthbuffer[re]===void 0)w.__webglDepthbuffer[re]=i.createRenderbuffer(),Ee(w.__webglDepthbuffer[re],C,!1);else{let ne=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=w.__webglDepthbuffer[re];i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,de)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Ee(w.__webglDepthbuffer,C,!1);else{let ne=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,de)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function me(C,w,G){let re=n.get(C);w!==void 0&&se(re.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&tt(C)}function Qe(C){let w=C.texture,G=n.get(C),re=n.get(w);C.addEventListener("dispose",U),E(C);let ne=C.textures,de=C.isWebGLCubeRenderTarget===!0,_e=ne.length>1;if(_e||(re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture()),re.__version=w.version,a.memory.textures++),de){G.__webglFramebuffer=[];for(let K=0;K<6;K++)if(w.mipmaps.length>0){G.__webglFramebuffer[K]=[];for(let Q=0;Q<w.mipmaps.length;Q++)G.__webglFramebuffer[K][Q]=i.createFramebuffer()}else G.__webglFramebuffer[K]=i.createFramebuffer()}else{if(w.mipmaps.length>0){G.__webglFramebuffer=[];for(let K=0;K<w.mipmaps.length;K++)G.__webglFramebuffer[K]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(_e)for(let K=0,Q=ne.length;K<Q;K++){let ge=n.get(ne[K]);ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&fe(C)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let K=0;K<ne.length;K++){let Q=ne[K];G.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[K]);let ge=r.convert(Q.format,Q.colorSpace),Ie=r.convert(Q.type),I=y(Q.internalFormat,ge,Ie,Q.normalized,Q.colorSpace,C.isXRRenderTarget===!0),$=vt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,I,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,G.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Ee(G.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(de){t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture),it(i.TEXTURE_CUBE_MAP,w);for(let K=0;K<6;K++)if(w.mipmaps.length>0)for(let Q=0;Q<w.mipmaps.length;Q++)se(G.__webglFramebuffer[K][Q],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Q);else se(G.__webglFramebuffer[K],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);T(w)?x(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let K=0,Q=ne.length;K<Q;K++){let ge=ne[K],Ie=n.get(ge),I=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(I=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(I,Ie.__webglTexture),it(I,ge),se(G.__webglFramebuffer,C,ge,i.COLOR_ATTACHMENT0+K,I,0),T(ge)&&x(I)}t.unbindTexture()}else{let K=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(K=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,re.__webglTexture),it(K,w),w.mipmaps.length>0)for(let Q=0;Q<w.mipmaps.length;Q++)se(G.__webglFramebuffer[Q],C,w,i.COLOR_ATTACHMENT0,K,Q);else se(G.__webglFramebuffer,C,w,i.COLOR_ATTACHMENT0,K,0);T(w)?x(K):w.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&tt(C)}function D(C){let w=C.textures;for(let G=0,re=w.length;G<re;G++){let ne=w[G];if(T(ne)&&ne.mipmapsAutoUpdate===!0){let de=b(C),_e=n.get(ne).__webglTexture;t.bindTexture(de,_e),x(de),t.unbindTexture()}}}let pt=[];function Ze(C){if(C.samples>0){if(fe(C)===!1){let w=C.textures,G=C.width,re=C.height,ne=i.COLOR_BUFFER_BIT,de=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=n.get(C),K=w.length>1;if(K)for(let ge=0;ge<w.length;ge++)t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let ge=0;ge<w.length;ge++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_e.__webglColorRenderbuffer[ge]);let Ie=n.get(w[ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ie,0)}i.blitFramebuffer(0,0,G,re,0,0,G,re,ne,i.NEAREST),l===!0&&(pt.length=0,pt.push(i.COLOR_ATTACHMENT0+ge),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&pt.push(de),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let ge=0;ge<w.length;ge++){t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,_e.__webglColorRenderbuffer[ge]);let Ie=n.get(w[ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,Ie,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let w=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function vt(C){return Math.min(s.maxSamples,C.samples)}function fe(C){let w=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ft(C){let w=a.render.frame;u.get(C)!==w&&(u.set(C,w),C.update())}function He(C,w){let G=C.colorSpace,re=C.format,ne=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==jr&&G!==Ci&&(ft.getTransfer(G)===St?(re!==Nn||ne!==gn)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):We("WebGLTextures: Unsupported texture color space:",G)),w}function Ke(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Ge,this.resetTextureUnits=J,this.getTextureUnits=le,this.setTextureUnits=Te,this.setTexture2D=pe,this.setTexture2DArray=Re,this.setTexture3D=Be,this.setTextureCube=ye,this.rebindTextures=me,this.setupRenderTarget=Qe,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=Ze,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=se,this.useMultisampledRTT=fe,this.dispose=V}function dy(i,e){function t(n,s=Ci){let r,a=ft.getTransfer(s);if(n===gn)return i.UNSIGNED_BYTE;if(n===Al)return i.UNSIGNED_SHORT_4_4_4_4;if(n===El)return i.UNSIGNED_SHORT_5_5_5_1;if(n===qh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Yh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Wh)return i.BYTE;if(n===Xh)return i.SHORT;if(n===Tr)return i.UNSIGNED_SHORT;if(n===wl)return i.INT;if(n===Jn)return i.UNSIGNED_INT;if(n===_n)return i.FLOAT;if(n===wn)return i.HALF_FLOAT;if(n===Zh)return i.ALPHA;if(n===Jh)return i.RGB;if(n===Nn)return i.RGBA;if(n===ri)return i.DEPTH_COMPONENT;if(n===oi)return i.DEPTH_STENCIL;if(n===Rl)return i.RED;if(n===Cl)return i.RED_INTEGER;if(n===ts)return i.RG;if(n===Pl)return i.RG_INTEGER;if(n===Il)return i.RGBA_INTEGER;if(n===Fa||n===Oa||n===Ba||n===za)if(a===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Fa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Fa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===za)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ll||n===Dl||n===Nl||n===Ul)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ll)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Dl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Nl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ul)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===ka||n===Vl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Fl||n===Ol)return a===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Bl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===zl)return r.COMPRESSED_R11_EAC;if(n===kl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ka)return r.COMPRESSED_RG11_EAC;if(n===Vl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Gl||n===Hl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Jl||n===$l||n===Kl||n===Ql||n===jl||n===ec||n===tc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Gl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Hl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Wl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Xl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ql)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Yl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Zl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Jl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$l)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Kl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ql)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ec)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===tc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===nc||n===ic||n===sc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===nc)return a===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ic)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===sc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===rc||n===ac||n===Va||n===oc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===rc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Va)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===oc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ps?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var py=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,my=`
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

}`,_u=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new da(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new jt({vertexShader:py,fragmentShader:my,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nt(new bn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xu=class extends ai{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,m=null,f=null,p=null,d=null,v=typeof XRWebGLBinding<"u",h=new _u,g={},S=t.getContextAttributes(),T=null,x=null,b=[],y=[],_=new ce,M=null,E=null,R=new Kt;R.viewport=new mt;let N=new Kt;N.viewport=new mt;let U=[R,N],L=new Ml,B=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let pe=b[Z];return pe===void 0&&(pe=new hr,b[Z]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(Z){let pe=b[Z];return pe===void 0&&(pe=new hr,b[Z]=pe),pe.getGripSpace()},this.getHand=function(Z){let pe=b[Z];return pe===void 0&&(pe=new hr,b[Z]=pe),pe.getHandSpace()};function z(Z){let pe=y.indexOf(Z.inputSource);if(pe===-1)return;let Re=b[pe];Re!==void 0&&(Re.update(Z.inputSource,Z.frame,c||a),Re.dispatchEvent({type:Z.type,data:Z.inputSource}))}function k(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",X);for(let Z=0;Z<b.length;Z++){let pe=y[Z];pe!==null&&(y[Z]=null,b[Z].disconnect(pe))}B=null,V=null,h.reset();for(let Z in g)delete g[Z];if(e.setRenderTarget(T),p=null,f=null,m=null,s=null,x=null,Ge.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(_.width,_.height,!1),E!==null){let Z=E.camera;Z.fov=E.fov,Z.zoom=E.zoom,Z.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return m===null&&v&&(m=new XRWebGLBinding(s,t)),m},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",k),s.addEventListener("inputsourceschange",X),S.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,Be=null,ye=null;S.depth&&(ye=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=S.stencil?oi:ri,Be=S.stencil?Ps:Jn);let Oe={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};m=this.getBinding(),f=m.createProjectionLayer(Oe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new fn(f.textureWidth,f.textureHeight,{format:Nn,type:gn,depthTexture:new Ai(f.textureWidth,f.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Re={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Re),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new fn(p.framebufferWidth,p.framebufferHeight,{format:Nn,type:gn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ge.setContext(s),Ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function X(Z){for(let pe=0;pe<Z.removed.length;pe++){let Re=Z.removed[pe],Be=y.indexOf(Re);Be>=0&&(y[Be]=null,b[Be].disconnect(Re))}for(let pe=0;pe<Z.added.length;pe++){let Re=Z.added[pe],Be=y.indexOf(Re);if(Be===-1){for(let Oe=0;Oe<b.length;Oe++)if(Oe>=y.length){y.push(Re),Be=Oe;break}else if(y[Oe]===null){y[Oe]=Re,Be=Oe;break}if(Be===-1)break}let ye=b[Be];ye&&ye.connect(Re)}}function q(Z,pe){pe===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(pe.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let pe=Z.near,Re=Z.far;h.texture!==null&&(h.depthNear>0&&(pe=h.depthNear),h.depthFar>0&&(Re=h.depthFar)),L.near=N.near=R.near=pe,L.far=N.far=R.far=Re,(B!==L.near||V!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),B=L.near,V=L.far),L.layers.mask=Z.layers.mask|6,R.layers.mask=L.layers.mask&-5,N.layers.mask=L.layers.mask&-3;let Be=Z.parent,ye=L.cameras;q(L,Be);for(let Oe=0;Oe<ye.length;Oe++)q(ye[Oe],Be);L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),E===null&&Z.isPerspectiveCamera&&(E={camera:Z,fov:Z.fov,zoom:Z.zoom}),J(Z,L,Be)};function J(Z,pe,Re){Re===null?Z.matrix.copy(pe.matrixWorld):(Z.matrix.copy(Re.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(pe.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(pe.projectionMatrix),Z.projectionMatrixInverse.copy(pe.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=na*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(L)},this.getCameraTexture=function(Z){return g[Z]};let le=null;function Te(Z,pe){if(u=pe.getViewerPose(c||a),d=pe,u!==null){let Re=u.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let Be=!1;Re.length!==L.cameras.length&&(L.cameras.length=0,Be=!0);for(let Pe=0;Pe<Re.length;Pe++){let it=Re[Pe],j=null;if(p!==null)j=p.getViewport(it);else{let he=m.getViewSubImage(f,it);j=he.viewport,Pe===0&&(e.setRenderTargetTextures(x,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(x))}let ee=U[Pe];ee===void 0&&(ee=new Kt,ee.layers.enable(Pe),ee.viewport=new mt,U[Pe]=ee),ee.matrix.fromArray(it.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(it.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(j.x,j.y,j.width,j.height),Pe===0&&(L.matrix.copy(ee.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Be===!0&&L.cameras.push(ee)}let ye=s.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){m=n.getBinding();let Pe=m.getDepthInformation(Re[0]);Pe&&Pe.isValid&&Pe.texture&&h.init(Pe,s.renderState)}if(ye&&ye.includes("camera-access")&&v){e.state.unbindTexture(),m=n.getBinding();for(let Pe=0;Pe<Re.length;Pe++){let it=Re[Pe].camera;if(it){let j=g[it];j||(j=new da,g[it]=j);let ee=m.getCameraImage(it);j.sourceTexture=ee}}}}for(let Re=0;Re<b.length;Re++){let Be=y[Re],ye=b[Re];Be!==null&&ye!==void 0&&ye.update(Be,pe,c||a)}le&&le(Z,pe),pe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pe}),d=null}let Ge=new lp;Ge.setAnimationLoop(Te),this.setAnimationLoop=function(Z){le=Z},this.dispose=function(){}}},gy=new Xe,xp=new $e;xp.set(-1,0,0,0,1,0,0,0,1);function _y(i,e){function t(h,g){h.matrixAutoUpdate===!0&&h.updateMatrix(),g.value.copy(h.matrix)}function n(h,g){g.color.getRGB(h.fogColor.value,su(i)),g.isFog?(h.fogNear.value=g.near,h.fogFar.value=g.far):g.isFogExp2&&(h.fogDensity.value=g.density)}function s(h,g,S,T,x){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(h,g):g.isMeshLambertMaterial?(r(h,g),g.envMap&&(h.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(h,g),m(h,g)):g.isMeshPhongMaterial?(r(h,g),u(h,g),g.envMap&&(h.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(h,g),f(h,g),g.isMeshPhysicalMaterial&&p(h,g,x)):g.isMeshMatcapMaterial?(r(h,g),d(h,g)):g.isMeshDepthMaterial?r(h,g):g.isMeshDistanceMaterial?(r(h,g),v(h,g)):g.isMeshNormalMaterial?r(h,g):g.isLineBasicMaterial?(a(h,g),g.isLineDashedMaterial&&o(h,g)):g.isPointsMaterial?l(h,g,S,T):g.isSpriteMaterial?c(h,g):g.isShadowMaterial?(h.color.value.copy(g.color),h.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(h,g){h.opacity.value=g.opacity,g.color&&h.diffuse.value.copy(g.color),g.emissive&&h.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(h.map.value=g.map,t(g.map,h.mapTransform)),g.alphaMap&&(h.alphaMap.value=g.alphaMap,t(g.alphaMap,h.alphaMapTransform)),g.bumpMap&&(h.bumpMap.value=g.bumpMap,t(g.bumpMap,h.bumpMapTransform),h.bumpScale.value=g.bumpScale,g.side===qt&&(h.bumpScale.value*=-1)),g.normalMap&&(h.normalMap.value=g.normalMap,t(g.normalMap,h.normalMapTransform),h.normalScale.value.copy(g.normalScale),g.side===qt&&h.normalScale.value.negate()),g.displacementMap&&(h.displacementMap.value=g.displacementMap,t(g.displacementMap,h.displacementMapTransform),h.displacementScale.value=g.displacementScale,h.displacementBias.value=g.displacementBias),g.emissiveMap&&(h.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,h.emissiveMapTransform)),g.specularMap&&(h.specularMap.value=g.specularMap,t(g.specularMap,h.specularMapTransform)),g.alphaTest>0&&(h.alphaTest.value=g.alphaTest);let S=e.get(g),T=S.envMap,x=S.envMapRotation;T&&(h.envMap.value=T,h.envMapRotation.value.setFromMatrix4(gy.makeRotationFromEuler(x)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&h.envMapRotation.value.premultiply(xp),h.reflectivity.value=g.reflectivity,h.ior.value=g.ior,h.refractionRatio.value=g.refractionRatio),g.lightMap&&(h.lightMap.value=g.lightMap,h.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,h.lightMapTransform)),g.aoMap&&(h.aoMap.value=g.aoMap,h.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,h.aoMapTransform))}function a(h,g){h.diffuse.value.copy(g.color),h.opacity.value=g.opacity,g.map&&(h.map.value=g.map,t(g.map,h.mapTransform))}function o(h,g){h.dashSize.value=g.dashSize,h.totalSize.value=g.dashSize+g.gapSize,h.scale.value=g.scale}function l(h,g,S,T){h.diffuse.value.copy(g.color),h.opacity.value=g.opacity,h.size.value=g.size*S,h.scale.value=T*.5,g.map&&(h.map.value=g.map,t(g.map,h.uvTransform)),g.alphaMap&&(h.alphaMap.value=g.alphaMap,t(g.alphaMap,h.alphaMapTransform)),g.alphaTest>0&&(h.alphaTest.value=g.alphaTest)}function c(h,g){h.diffuse.value.copy(g.color),h.opacity.value=g.opacity,h.rotation.value=g.rotation,g.map&&(h.map.value=g.map,t(g.map,h.mapTransform)),g.alphaMap&&(h.alphaMap.value=g.alphaMap,t(g.alphaMap,h.alphaMapTransform)),g.alphaTest>0&&(h.alphaTest.value=g.alphaTest)}function u(h,g){h.specular.value.copy(g.specular),h.shininess.value=Math.max(g.shininess,1e-4)}function m(h,g){g.gradientMap&&(h.gradientMap.value=g.gradientMap)}function f(h,g){h.metalness.value=g.metalness,g.metalnessMap&&(h.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,h.metalnessMapTransform)),h.roughness.value=g.roughness,g.roughnessMap&&(h.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,h.roughnessMapTransform)),g.envMap&&(h.envMapIntensity.value=g.envMapIntensity)}function p(h,g,S){h.ior.value=g.ior,g.diffuseRoughness>0&&(h.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(h.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,h.diffuseRoughnessMapTransform))),g.sheen>0&&(h.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),h.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(h.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,h.sheenColorMapTransform)),g.sheenRoughnessMap&&(h.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,h.sheenRoughnessMapTransform))),g.clearcoat>0&&(h.clearcoat.value=g.clearcoat,h.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(h.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,h.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(h.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===qt&&h.clearcoatNormalScale.value.negate())),g.dispersion>0&&(h.dispersion.value=g.dispersion),g.retroreflectivity>0&&(h.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(h.iridescence.value=g.iridescence,h.iridescenceIOR.value=g.iridescenceIOR,h.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,h.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(h.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,h.iridescenceMapTransform)),g.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),g.transmission>0&&(h.transmission.value=g.transmission,h.transmissionSamplerMap.value=S.texture,h.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(h.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,h.transmissionMapTransform)),h.thickness.value=g.thickness,g.thicknessMap&&(h.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=g.attenuationDistance,h.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(h.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(h.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=g.specularIntensity,h.specularColor.value.copy(g.specularColor),g.specularColorMap&&(h.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,h.specularColorMapTransform)),g.specularIntensityMap&&(h.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,h.specularIntensityMapTransform))}function d(h,g){g.matcap&&(h.matcap.value=g.matcap)}function v(h,g){let S=e.get(g).light;h.referencePosition.value.setFromMatrixPosition(S.matrixWorld),h.nearDistance.value=S.shadow.camera.near,h.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function xy(i,e,t,n){let s={},r={};function a(S,T){let x=T.program;n.uniformBlockBinding(S,x,s[S.id])}function o(S,T){let x=s[S.id];x===void 0&&(d(S),x=l(S),s[S.id]=x,S.addEventListener("dispose",h));let b=T.program;n.updateUBOMapping(S,b);let y=e.render.frame;r[S.id]!==y&&(c(S),r[S.id]=y)}function l(S){let T=i.createBuffer(),x=S.__size,b=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,x,b),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(S){let T=s[S.id],x=S.uniforms,b=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let y=0,_=x.length;y<_;y++){let M=x[y];if(Array.isArray(M))for(let E=0,R=M.length;E<R;E++)u(M[E],y,E,b);else u(M,y,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(S,T,x,b){if(f(S,T,x,b)===!0){let y=S.__offset,_=S.value;if(Array.isArray(_)){let M=0;for(let E=0;E<_.length;E++){let R=_[E],N=v(R,!0);m(R,S.__data,M),M+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else m(_,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,S.__data)}}function m(S,T,x){typeof S=="number"||typeof S=="boolean"?T[x]=S:S.isMatrix3?(T[x]=S.elements[0],T[x+1]=S.elements[1],T[x+2]=S.elements[2],T[x+3]=0,T[x+4]=S.elements[3],T[x+5]=S.elements[4],T[x+6]=S.elements[5],T[x+7]=0,T[x+8]=S.elements[6],T[x+9]=S.elements[7],T[x+10]=S.elements[8],T[x+11]=0):ArrayBuffer.isView(S)?T.set(S.subarray(0,T.length-x),x):S.toArray(T,x)}function f(S,T,x,b){let y=S.value,_=T+"_"+x;if(Array.isArray(y)){b[_]===void 0&&(b[_]=[]);let M=b[_],E=!1;for(let R=0;R<y.length;R++)p(y[R],M,R)===!0&&(E=!0);return E}return p(y,b,_)}function p(S,T,x){if(T[x]===void 0)return typeof S=="number"||typeof S=="boolean"?T[x]=S:ArrayBuffer.isView(S)?T[x]=S.slice():T[x]=S.clone(),!0;{let b=T[x];if(typeof S=="number"||typeof S=="boolean"){if(b!==S)return T[x]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(b.equals(S)===!1)return b.copy(S),!0}}return!1}function d(S){let T=S.uniforms,x=0,b=16;for(let _=0,M=T.length;_<M;_++){let E=Array.isArray(T[_])?T[_]:[T[_]];for(let R=0,N=E.length;R<N;R++){let U=E[R],L=Array.isArray(U.value)?U.value:[U.value],B=Array.isArray(T[_])||Array.isArray(U.value),V=x;for(let k=0,X=L.length;k<X;k++){let q=L[k],J=v(q,B),le=x%b,Te=le%J.boundary,Ge=le+Te;x+=Te,Ge!==0&&b-Ge<J.storage&&(x+=b-Ge),k===0&&(V=x),x+=J.storage}let z=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new z((x-V)/Float32Array.BYTES_PER_ELEMENT),U.__offset=V}}let y=x%b;return y>0&&(x+=b-y),S.__size=x,S.__cache={},this}function v(S,T){let x={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(x.boundary=4,x.storage=4):S.isVector2?(x.boundary=8,x.storage=8):S.isVector3||S.isColor?(x.boundary=16,x.storage=12):S.isVector4?(x.boundary=16,x.storage=16):S.isMatrix3?(x.boundary=16,x.storage=48):S.isMatrix4?(x.boundary=16,x.storage=64):S.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(x.boundary=16,x.storage=S.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",S),T===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function h(S){let T=S.target;T.removeEventListener("dispose",h),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:g}}var vy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),li=null;function yy(){return li===null&&(li=new fr(vy,16,16,ts,wn),li.name="DFG_LUT",li.minFilter=Qt,li.magFilter=Qt,li.wrapS=si,li.wrapT=si,li.generateMipmaps=!1,li.needsUpdate=!0),li}var dc=class{constructor(e={}){let{canvas:t=Cd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:f=!1,outputBufferType:p=gn}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let v=p,h=new Set([Il,Pl,Cl]),g=new Set([gn,Jn,Tr,Ps,Al,El]),S=new Uint32Array(4),T=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,y=null,_=[],M=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Dn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,U=null,L=null,B=null,V=null;this._outputColorSpace=Bt;let z=0,k=0,X=null,q=-1,J=null,le=new mt,Te=new mt,Ge=null,Z=new Ue(0),pe=0,Re=t.width,Be=t.height,ye=1,Oe=null,wt=null,Pe=new mt(0,0,Re,Be),it=new mt(0,0,Re,Be),j=!1,ee=new qi,he=new el,te=!1,ie=!1,se=new Xe,Ee=new P,Ce=new mt,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},me=!1;function Qe(){return X===null?ye:1}let D=n;function pt(A,F){return t.getContext(A,F)}let Ze,vt,fe,Ft,He,Ke,C,w,G,re,ne,de,_e,K,Q,ge,Ie,I,$,ae,ue,Se,Me;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",st,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",be,!1),D===null){let F="webgl2";if(D=pt(F,A),D===null)throw pt(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qe()}catch(A){throw t.removeEventListener("webglcontextlost",st,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",be,!1),We("WebGLRenderer: "+A.message),A}function qe(){Ze=new Ix(D),Ze.init(),ue=new dy(D,Ze),vt=new yx(D,Ze,e,ue),fe=new uy(D,Ze),vt.reversedDepthBuffer&&f&&fe.buffers.depth.setReversed(!0),L=D.createFramebuffer(),B=D.createFramebuffer(),V=D.createFramebuffer(),Ft=new Nx(D),He=new Kv,Ke=new fy(D,Ze,fe,He,vt,ue,Ft),C=new Px(R),w=new D0(D),Se=new xx(D,w),G=new Lx(D,w,Ft,Se),re=new Fx(D,G,w,Se,Ft),I=new Ux(D,vt,Ke),Q=new Sx(He),ne=new $v(R,C,Ze,vt,Se,Q),de=new _y(R,He),_e=new jv,K=new ry(Ze),Ie=new _x(R,C,fe,re,d,l),ge=new hy(R,re,vt),Me=new xy(D,Ft,vt,fe),$=new vx(D,Ze,Ft),ae=new Dx(D,Ze,Ft),Ft.programs=ne.programs,R.capabilities=vt,R.extensions=Ze,R.properties=He,R.renderLists=_e,R.shadowMap=ge,R.state=fe,R.info=Ft}v!==gn&&(E=new Bx(v,t.width,t.height,o,s,r));let oe=new xu(R,D);this.xr=oe,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let A=Ze.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Ze.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(A){A===void 0||A===ye||(ye=A,this.setSize(Re,Be,!1))},this.getSize=function(A){return A.set(Re,Be)},this.setSize=function(A,F,Y=!0){if(oe.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}Re=A,Be=F,t.width=Math.floor(A*ye),t.height=Math.floor(F*ye),Y===!0&&(t.style.width=A+"px",t.style.height=F+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(Re*ye,Be*ye).floor()},this.setDrawingBufferSize=function(A,F,Y){Re=A,Be=F,ye=Y,t.width=Math.floor(A*Y),t.height=Math.floor(F*Y),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,A,F)},this.setEffects=function(A){if(v===gn){We("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let F=0;F<A.length;F++)if(A[F].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(le)},this.getViewport=function(A){return A.copy(Pe)},this.setViewport=function(A,F,Y,H){A.isVector4?Pe.set(A.x,A.y,A.z,A.w):Pe.set(A,F,Y,H),fe.viewport(le.copy(Pe).multiplyScalar(Qe()).round())},this.getScissor=function(A){return A.copy(it)},this.setScissor=function(A,F,Y,H){A.isVector4?it.set(A.x,A.y,A.z,A.w):it.set(A,F,Y,H),fe.scissor(Te.copy(it).multiplyScalar(Qe()).round())},this.getScissorTest=function(){return j},this.setScissorTest=function(A){fe.setScissorTest(j=A)},this.setOpaqueSort=function(A){Oe=A},this.setTransparentSort=function(A){wt=A},this.getClearColor=function(A){return A.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(A=!0,F=!0,Y=!0){let H=0;if(A){let W=!1;if(X!==null){let xe=X.texture.format;W=h.has(xe)}if(W){let xe=X.texture.type,Le=g.has(xe),ve=Ie.getClearColor(),Ae=Ie.getClearAlpha(),ze=ve.r,Je=ve.g,ut=ve.b;Le?(S[0]=ze,S[1]=Je,S[2]=ut,S[3]=Ae,D.clearBufferuiv(D.COLOR,0,S)):(T[0]=ze,T[1]=Je,T[2]=ut,T[3]=Ae,D.clearBufferiv(D.COLOR,0,T))}else H|=D.COLOR_BUFFER_BIT}F&&(H|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(H|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&D.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),U=A},this.dispose=function(){t.removeEventListener("webglcontextlost",st,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",be,!1),E!==null&&E.dispose(),Ie.dispose(),_e.dispose(),K.dispose(),Ke.dispose(),He.dispose(),C.dispose(),re.dispose(),G.dispose(),Se.dispose(),Me.dispose(),ne.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Xu),oe.removeEventListener("sessionend",qu),us.stop()};function st(A){A.preventDefault(),tu("WebGLRenderer: Context Lost."),N=!0}function Fe(){tu("WebGLRenderer: Context Restored."),N=!1;let A=Ft.autoReset,F=ge.enabled,Y=ge.autoUpdate,H=ge.needsUpdate,W=ge.type;qe(),Ft.autoReset=A,ge.enabled=F,ge.autoUpdate=Y,ge.needsUpdate=H,ge.type=W}function be(A){We("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function rt(A){let F=A.target;F.removeEventListener("dispose",rt),Vt(F)}function Vt(A){zn(A),He.remove(A)}function zn(A){let F=He.get(A).programs;F!==void 0&&(F.forEach(function(Y){ne.releaseProgram(Y)}),(A.isShaderMaterial||A.isNodeMaterial)&&ne.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,Y,H,W,xe){F===null&&(F=tt);let Le=W.isMesh&&W.matrixWorld.determinantAffine()<0,ve=hm(A,F,Y,H,W);fe.setMaterial(H,Le);let Ae=Y.index,ze=1;if(H.wireframe===!0){if(Ae=G.getWireframeAttribute(Y),Ae===void 0)return;ze=2}let Je=Y.drawRange,ut=Y.attributes.position,Ne=Je.start*ze,ct=(Je.start+Je.count)*ze;xe!==null&&(Ne=Math.max(Ne,xe.start*ze),ct=Math.min(ct,(xe.start+xe.count)*ze)),Ae!==null?(Ne=Math.max(Ne,0),ct=Math.min(ct,Ae.count)):ut!=null&&(Ne=Math.max(Ne,0),ct=Math.min(ct,ut.count));let Ot=ct-Ne;if(Ot<0||Ot===1/0)return;Se.setup(W,H,ve,Y,Ae);let At,Mt=$;if(Ae!==null&&(At=w.get(Ae),Mt=ae,Mt.setIndex(At)),W.isMesh)H.wireframe===!0?(fe.setLineWidth(H.wireframeLinewidth*Qe()),Mt.setMode(D.LINES)):Mt.setMode(D.TRIANGLES);else if(W.isLine){let sn=H.linewidth;sn===void 0&&(sn=1),fe.setLineWidth(sn*Qe()),W.isLineSegments?Mt.setMode(D.LINES):W.isLineLoop?Mt.setMode(D.LINE_LOOP):Mt.setMode(D.LINE_STRIP)}else W.isPoints?Mt.setMode(D.POINTS):W.isSprite&&Mt.setMode(D.TRIANGLES);if(W.isBatchedMesh)if(Ze.get("WEBGL_multi_draw"))Mt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let sn=W._multiDrawStarts,De=W._multiDrawCounts,un=W._multiDrawCount,yt=Ae?w.get(Ae).bytesPerElement:1,fs=He.get(H).currentProgram.getUniforms();for(let rn=0;rn<un;rn++)fs.setValue(D,"_gl_DrawID",rn),Mt.render(sn[rn]/yt,De[rn])}else if(W.isInstancedMesh)Mt.renderInstances(Ne,Ot,W.count);else if(Y.isInstancedBufferGeometry){let sn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,De=Math.min(Y.instanceCount,sn);Mt.renderInstances(Ne,Ot,De)}else Mt.render(Ne,Ot)};function Wu(A,F,Y,H){U!==null&&A.isNodeMaterial&&U.setObject(H,A),te===!0&&Q.setState(A,Y,!1),A.transparent===!0&&A.side===Tt&&A.forceSinglePass===!1?(A.side=qt,A.needsUpdate=!0,zr(A,F,H),A.side=ji,A.needsUpdate=!0,zr(A,F,H),A.side=Tt):zr(A,F,H)}this.compile=function(A,F,Y=null){Y===null&&(Y=A),U!==null&&U.renderStart(A,F,Y),y=K.get(Y),y.init(F),M.push(y),Y.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(y.pushLight(W),W.castShadow&&y.pushShadow(W))}),A!==Y&&A.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(y.pushLight(W),W.castShadow&&y.pushShadow(W))}),y.setupLights(),U!==null&&U.updateLights(y.state.lightsArray),ie=this.localClippingEnabled,te=Q.init(this.clippingPlanes,ie),te===!0&&Q.setGlobalState(this.clippingPlanes,F),U!==null&&ge.render(y.state.shadowsArray,Y,F);let H=new Set;return A.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let xe=W.material;if(xe)if(Array.isArray(xe))for(let Le=0;Le<xe.length;Le++){let ve=xe[Le];Wu(ve,Y,F,W),H.add(ve)}else Wu(xe,Y,F,W),H.add(xe)}),y=M.pop(),U!==null&&U.renderEnd(),H},this.compileAsync=function(A,F,Y=null){let H=this.compile(A,F,Y);return new Promise(W=>{function xe(){if(H.forEach(function(Le){let Ae=He.get(Le).currentProgram;(Ae===void 0||Ae.isReady())&&H.delete(Le)}),H.size===0){W(A);return}setTimeout(xe,10)}Ze.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let Oc=null;function lm(A){Oc&&Oc(A)}function Xu(){us.stop()}function qu(){us.start()}let us=new lp;us.setAnimationLoop(lm),typeof self<"u"&&us.setContext(self),this.setAnimationLoop=function(A){Oc=A,oe.setAnimationLoop(A),A===null?us.stop():us.start()},oe.addEventListener("sessionstart",Xu),oe.addEventListener("sessionend",qu),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){We("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;U!==null&&U.renderStart(A,F);let Y=oe.enabled===!0&&oe.isPresenting===!0,H=E!==null&&(X===null||Y)&&E.begin(R,X);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(F),F=oe.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,F,X),y=K.get(A,M.length),y.init(F),y.state.textureUnits=Ke.getTextureUnits(),M.push(y),se.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?he.setFromArrayCamera(F):ee.setFromProjectionMatrix(se,Cn,F.reversedDepth),ie=this.localClippingEnabled,te=Q.init(this.clippingPlanes,ie),b=_e.get(A,_.length),b.init(),_.push(b),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let Le=R.xr.getDepthSensingMesh();Le!==null&&Bc(Le,F,-1/0,R.sortObjects)}Bc(A,F,0,R.sortObjects),b.finish(),U!==null&&U.updateLights(y.state.lightsArray),R.sortObjects===!0&&b.sort(Oe,wt),me=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,me&&Ie.addToRenderList(b,A),this.info.autoReset===!0&&this.info.reset(),te===!0&&Q.beginShadows();let W=y.state.shadowsArray;if(ge.render(W,A,F),te===!0&&Q.endShadows(),(H&&E.hasRenderPass())===!1){let Le=b.opaque,ve=b.transmissive;if(y.setupLights(),F.isArrayCamera){let Ae=F.cameras;if(ve.length>0)for(let ze=0,Je=Ae.length;ze<Je;ze++){let ut=Ae[ze];Zu(Le,ve,A,ut)}me&&Ie.render(A);for(let ze=0,Je=Ae.length;ze<Je;ze++){let ut=Ae[ze];Yu(b,A,ut,ut.viewport)}}else ve.length>0&&Zu(Le,ve,A,F),me&&Ie.render(A),Yu(b,A,F)}X!==null&&k===0&&(Ke.updateMultisampleRenderTarget(X),Ke.updateRenderTargetMipmap(X)),H&&E.end(R),A.isScene===!0&&A.onAfterRender(R,A,F),Se.resetDefaultState(),q=-1,J=null,M.pop(),M.length>0?(y=M[M.length-1],Ke.setTextureUnits(y.state.textureUnits),te===!0&&Q.setGlobalState(R.clippingPlanes,y.state.camera)):y=null,_.pop(),_.length>0?b=_[_.length-1]:b=null,U!==null&&U.renderEnd()};function Bc(A,F,Y,H){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)Y=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)y.pushLight(A),A.castShadow&&y.pushShadow(A);else if(A.isSprite){let Le=F.isArrayCamera?he:ee;if(!A.frustumCulled||A.intersectsFrustum(Le)){H&&Ce.setFromMatrixPosition(A.matrixWorld).applyMatrix4(se);let ve=re.update(A),Ae=A.material;Ae.visible&&b.push(A,ve,Ae,Y,Ce.z,null,F)}}else if(A.isMesh||A.isLine||A.isPoints){let Le=F.isArrayCamera?he:ee;if(!A.frustumCulled||A.intersectsFrustum(Le)){let ve=re.update(A),Ae=A.material;if(H&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ce.copy(A.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Ce.copy(ve.boundingSphere.center)),Ce.applyMatrix4(A.matrixWorld).applyMatrix4(se)),Array.isArray(Ae)){let ze=ve.groups;for(let Je=0,ut=ze.length;Je<ut;Je++){let Ne=ze[Je],ct=Ae[Ne.materialIndex];ct&&ct.visible&&b.push(A,ve,ct,Y,Ce.z,Ne,F)}}else Ae.visible&&b.push(A,ve,Ae,Y,Ce.z,null,F)}}}let xe=A.children;for(let Le=0,ve=xe.length;Le<ve;Le++)Bc(xe[Le],F,Y,H)}function Yu(A,F,Y,H){let{opaque:W,transmissive:xe,transparent:Le}=A;y.setupLightsView(Y),te===!0&&Q.setGlobalState(R.clippingPlanes,Y),H&&fe.viewport(le.copy(H)),W.length>0&&so(W,F,Y),xe.length>0&&so(xe,F,Y),Le.length>0&&so(Le,F,Y),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function Zu(A,F,Y,H){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[H.id]===void 0){let Ne=Ze.has("EXT_color_buffer_half_float")||Ze.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[H.id]=new fn(1,1,{generateMipmaps:!0,type:Ne?wn:gn,minFilter:Cs,samples:Math.max(4,vt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ft.workingColorSpace})}let xe=y.state.transmissionRenderTarget[H.id],Le=H.viewport||le;xe.setSize(Le.z*R.transmissionResolutionScale,Le.w*R.transmissionResolutionScale);let ve=R.getRenderTarget(),Ae=R.getActiveCubeFace(),ze=R.getActiveMipmapLevel();R.setRenderTarget(xe),R.getClearColor(Z),pe=R.getClearAlpha(),pe<1&&R.setClearColor(16777215,.5),R.clear(),me&&Ie.render(Y);let Je=R.toneMapping;R.toneMapping=Dn;let ut=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),y.setupLightsView(H),te===!0&&Q.setGlobalState(R.clippingPlanes,H),so(A,Y,H),Ke.updateMultisampleRenderTarget(xe),Ke.updateRenderTargetMipmap(xe),Ze.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let ct=0,Ot=F.length;ct<Ot;ct++){let At=F[ct],{object:Mt,geometry:sn,material:De,group:un}=At;if(De.side===Tt&&Mt.layers.test(H.layers)){let yt=De.side;De.side=qt,De.needsUpdate=!0,Ju(Mt,Y,H,sn,De,un),De.side=yt,De.needsUpdate=!0,Ne=!0}}Ne===!0&&(Ke.updateMultisampleRenderTarget(xe),Ke.updateRenderTargetMipmap(xe))}R.setRenderTarget(ve,Ae,ze),R.setClearColor(Z,pe),ut!==void 0&&(H.viewport=ut),R.toneMapping=Je}function so(A,F,Y){let H=F.isScene===!0?F.overrideMaterial:null;for(let W=0,xe=A.length;W<xe;W++){let Le=A[W],{object:ve,geometry:Ae,group:ze}=Le,Je=Le.material;Je.allowOverride===!0&&H!==null&&(Je=H),ve.layers.test(Y.layers)&&Ju(ve,F,Y,Ae,Je,ze)}}function Ju(A,F,Y,H,W,xe){U!==null&&W.isNodeMaterial&&U.setObject(A,W),A.onBeforeRender(R,F,Y,H,W,xe),A.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),W.onBeforeRender(R,F,Y,H,A,xe),W.transparent===!0&&W.side===Tt&&W.forceSinglePass===!1?(W.side=qt,W.needsUpdate=!0,R.renderBufferDirect(Y,F,H,W,A,xe),W.side=ji,W.needsUpdate=!0,R.renderBufferDirect(Y,F,H,W,A,xe),W.side=Tt):R.renderBufferDirect(Y,F,H,W,A,xe),A.onAfterRender(R,F,Y,H,W,xe)}function $u(A){let F=0;for(let Y of A)Y.texture!==null&&F++;return F}function zr(A,F,Y){F.isScene!==!0&&(F=tt);let H=He.get(A),W=y.state.lights,xe=y.state.shadowsArray,Le=W.state.version,ve=ne.getParameters(A,W.state,xe,F,Y,y.state.lightProbeGridArray),Ae=ne.getProgramCacheKey(ve),ze=H.programs;H.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?F.environment:null,H.fog=F.fog;let Je=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;H.envMap=C.get(A.envMap||H.environment,Je),H.envMapRotation=H.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,ze===void 0&&(A.addEventListener("dispose",rt),ze=new Map,H.programs=ze,H.programVariants=new Map);let ut=ze.get(Ae);if(ut!==void 0){if(H.currentProgram===ut&&H.lightsStateVersion===Le)return Qu(A,ve),ut}else ve.uniforms=ne.getUniforms(A),U!==null&&A.isNodeMaterial&&U.build(A,Y,ve),A.onBeforeCompile(ve,R),ut=ne.acquireProgram(ve,Ae),ze.set(Ae,ut),H.uniforms=ve.uniforms;let Ne=H.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ne.clippingPlanes=Q.uniform),Qu(A,ve),H.needsLights=fm(A),H.lightsStateVersion=Le,H.needsLights&&(Ne.ambientLightColor.value=W.state.ambient,Ne.sunLights.value=W.state.sun,Ne.sunLightShadows.value=W.state.sunShadow,Ne.directionalLights.value=W.state.directional,Ne.directionalLightShadows.value=W.state.directionalShadow,Ne.spotLights.value=W.state.spot,Ne.spotLightShadows.value=W.state.spotShadow,Ne.rectAreaLights.value=W.state.rectArea,Ne.ltc_1.value=W.state.rectAreaLTC1,Ne.ltc_2.value=W.state.rectAreaLTC2,Ne.pointLights.value=W.state.point,Ne.pointLightShadows.value=W.state.pointShadow,Ne.hemisphereLights.value=W.state.hemi,Ne.sunShadowMatrix.value=W.state.sunShadowMatrix,Ne.sunShadowCascade.value=W.state.sunShadowCascade,Ne.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ne.spotLightMatrix.value=W.state.spotLightMatrix,Ne.spotLightMap.value=W.state.spotLightMap,Ne.pointShadowMatrix.value=W.state.pointShadowMatrix),H.numLightProbeGrids=$u(y.state.lightProbeGridArray),H.currentProgram=ut,H.uniformsList=null,ut}function cm(A,F,Y,H,W){let xe=He.get(A),Le=xe.currentProgram.id+","+H+","+W,ve=xe.programVariants.get(Le);return ve===void 0?(ve=zr(A,F,Y),xe.programVariants.set(Le,ve)):(xe.currentProgram=ve,xe.uniformsList=null,xe.outputColorSpace=H,xe.toneMapping=W),ve}function Ku(A){if(A.uniformsList===null){let F=A.currentProgram.getUniforms();A.uniformsList=Ar.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function Qu(A,F){let Y=He.get(A);Y.outputColorSpace=F.outputColorSpace,Y.batching=F.batching,Y.batchingColor=F.batchingColor,Y.instancing=F.instancing,Y.instancingColor=F.instancingColor,Y.instancingMorph=F.instancingMorph,Y.skinning=F.skinning,Y.morphTargets=F.morphTargets,Y.morphNormals=F.morphNormals,Y.morphColors=F.morphColors,Y.morphTargetsCount=F.morphTargetsCount,Y.numClippingPlanes=F.numClippingPlanes,Y.numIntersection=F.numClipIntersection,Y.vertexAlphas=F.vertexAlphas,Y.vertexTangents=F.vertexTangents,Y.toneMapping=F.toneMapping}function hm(A,F,Y,H,W){F.isScene!==!0&&(F=tt),Ke.resetTextureUnits();let xe=F.fog,Le=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?F.environment:null,ve=X===null?R.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:ft.workingColorSpace,Ae=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,ze=C.get(H.envMap||Le,Ae),Je=H.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ut=!!Y.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ne=!!Y.morphAttributes.position,ct=!!Y.morphAttributes.normal,Ot=!!Y.morphAttributes.color,At=Dn;H.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(At=R.toneMapping);let Mt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,sn=Mt!==void 0?Mt.length:0,De=He.get(H),un=y.state.lights;if(te===!0&&(ie===!0||A!==J)){let Ct=A===J&&H.id===q;Q.setState(H,A,Ct)}let yt=!1,fs=!1;H.version===De.__version?De.needsLights&&De.lightsStateVersion!==un.state.version||W.isBatchedMesh&&De.batching===!1||!W.isBatchedMesh&&De.batching===!0||W.isBatchedMesh&&De.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&De.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&De.instancing===!1||!W.isInstancedMesh&&De.instancing===!0||W.isSkinnedMesh&&De.skinning===!1||!W.isSkinnedMesh&&De.skinning===!0||W.isInstancedMesh&&De.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&De.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&De.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&De.instancingMorph===!1&&W.morphTexture!==null||De.envMap!==ze||H.fog===!0&&De.fog!==xe||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==Q.numPlanes||De.numIntersection!==Q.numIntersection)||De.vertexAlphas!==Je||De.vertexTangents!==ut||De.morphTargets!==Ne||De.morphNormals!==ct||De.morphColors!==Ot||De.morphTargetsCount!==sn||De.numLightProbeGrids!==$u(y.state.lightProbeGridArray)?yt=!0:(De.outputColorSpace!==ve||De.toneMapping!==At)&&(fs=!0):(yt=!0,De.__version=H.version);let rn=De.currentProgram;(yt===!0||fs===!0)&&(rn=fs===!0?cm(H,F,W,ve,At):zr(H,F,W),U&&H.isNodeMaterial&&U.onUpdateProgram(H,rn,De));let ro=!1,zi=!1,ds=!1,gt=rn.getUniforms(),$t=De.uniforms;if(fe.useProgram(rn.program)&&(ro=!0,zi=!0,ds=!0),H.id!==q&&(q=H.id,zi=!0),ro||J!==A){fe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),gt.setValue(D,"projectionMatrix",A.projectionMatrix),gt.setValue(D,"viewMatrix",A.matrixWorldInverse);let Wt=gt.map.cameraPosition;Wt!==void 0&&Wt.setValue(D,Ee.setFromMatrixPosition(A.matrixWorld)),vt.logarithmicDepthBuffer&&gt.setValue(D,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&gt.setValue(D,"isOrthographic",A.isOrthographicCamera===!0),J!==A&&(J=A,zi=!0,ds=!0)}if(De.needsLights&&(un.state.sunShadowMap.length>0&&gt.setValue(D,"sunShadowMap",un.state.sunShadowMap,Ke),un.state.directionalShadowMap.length>0&&gt.setValue(D,"directionalShadowMap",un.state.directionalShadowMap,Ke),un.state.spotShadowMap.length>0&&gt.setValue(D,"spotShadowMap",un.state.spotShadowMap,Ke),un.state.pointShadowMap.length>0&&gt.setValue(D,"pointShadowMap",un.state.pointShadowMap,Ke)),W.isSkinnedMesh){gt.setOptional(D,W,"bindMatrix"),gt.setOptional(D,W,"bindMatrixInverse");let Ct=W.skeleton;Ct&&(Ct.boneTexture===null&&Ct.computeBoneTexture(),gt.setValue(D,"boneTexture",Ct.boneTexture,Ke))}W.isBatchedMesh&&(gt.setOptional(D,W,"batchingTexture"),gt.setValue(D,"batchingTexture",W._matricesTexture,Ke),gt.setOptional(D,W,"batchingIdTexture"),gt.setValue(D,"batchingIdTexture",W._indirectTexture,Ke),gt.setOptional(D,W,"batchingColorTexture"),W._colorsTexture!==null&&gt.setValue(D,"batchingColorTexture",W._colorsTexture,Ke));let kn=Y.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&I.update(W,Y,rn),(zi||De.receiveShadow!==W.receiveShadow)&&(De.receiveShadow=W.receiveShadow,gt.setValue(D,"receiveShadow",W.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&F.environment!==null&&($t.envMapIntensity.value=F.environmentIntensity),$t.dfgLUT!==void 0&&($t.dfgLUT.value=yy()),zi){if(gt.setValue(D,"toneMappingExposure",R.toneMappingExposure),De.needsLights&&um($t,ds),xe&&H.fog===!0&&de.refreshFogUniforms($t,xe),de.refreshMaterialUniforms($t,H,ye,Be,y.state.transmissionRenderTarget[A.id]),De.needsLights&&De.numLightProbeGrids>0){let Ct=x,Wt=0;for(let ti of y.state.lightProbeGridArray)ti.texture!==null&&(Ct.textures[Wt]=ti.texture,Ct.min[Wt]=ti.boundingBox.min,Ct.max[Wt]=ti.boundingBox.max,Ct.resolution[Wt]=ti.resolution,Ct.intensity[Wt]=ti.intensity,Wt++);for(let ti in Ct)Ct[ti].length=Wt;$t.probesSH.value=Ct.textures,$t.probesMin.value=Ct.min,$t.probesMax.value=Ct.max,$t.probesResolution.value=Ct.resolution,$t.probesIntensity.value=Ct.intensity}Ar.upload(D,Ku(De),$t,Ke)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Ar.upload(D,Ku(De),$t,Ke),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&gt.setValue(D,"center",W.center),gt.setValue(D,"modelViewMatrix",W.modelViewMatrix),gt.setValue(D,"normalMatrix",W.normalMatrix),gt.setValue(D,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){let Ct=H.uniformsGroups;for(let Wt=0,ti=Ct.length;Wt<ti;Wt++){let ef=Ct[Wt];Me.update(ef,rn),Me.bind(ef,rn)}}return rn}function um(A,F){A.ambientLightColor.needsUpdate=F,A.sunLights.needsUpdate=F,A.sunLightShadows.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function fm(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(A,F,Y){let H=He.get(A);H.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),He.get(A.texture).__webglTexture=F,He.get(A.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Y,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,F){let Y=He.get(A);Y.__webglFramebuffer=F,Y.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(A,F=0,Y=0){X=A,z=F,k=Y;let H=null,W=!1,xe=!1;if(A){let ve=He.get(A);if(ve.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(D.FRAMEBUFFER,ve.__webglFramebuffer),le.copy(A.viewport),Te.copy(A.scissor),Ge=A.scissorTest,fe.viewport(le),fe.scissor(Te),fe.setScissorTest(Ge),q=-1;return}else if(ve.__webglFramebuffer===void 0)Ke.setupRenderTarget(A);else if(ve.__hasExternalTextures)Ke.rebindTextures(A,He.get(A.texture).__webglTexture,He.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Je=A.depthTexture;if(ve.__boundDepthTexture!==Je){if(Je!==null&&He.has(Je)&&(A.width!==Je.image.width||A.height!==Je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(A)}}let Ae=A.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(xe=!0);let ze=He.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ze[F])?H=ze[F][Y]:H=ze[F],W=!0):A.samples>0&&Ke.useMultisampledRTT(A)===!1?H=He.get(A).__webglMultisampledFramebuffer:Array.isArray(ze)?H=ze[Y]:H=ze,le.copy(A.viewport),Te.copy(A.scissor),Ge=A.scissorTest}else le.copy(Pe).multiplyScalar(ye).round(),Te.copy(it).multiplyScalar(ye).round(),Ge=j;if(Y!==0&&(H=L),fe.bindFramebuffer(D.FRAMEBUFFER,H)&&fe.drawBuffers(A,H),fe.viewport(le),fe.scissor(Te),fe.setScissorTest(Ge),W){let ve=He.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+F,ve.__webglTexture,Y)}else if(xe){let ve=F;for(let Ae=0;Ae<A.textures.length;Ae++){let ze=He.get(A.textures[Ae]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ae,ze.__webglTexture,Y,ve)}}else if(A!==null&&Y!==0){let ve=He.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ve.__webglTexture,Y)}q=-1};function ju(A){let F=He.get(A);return(F.__readFormat!==A.format||F.__readType!==A.type)&&(F.__readFormat=A.format,F.__readType=A.type,F.__formatReadable=vt.textureFormatReadable(A.format),F.__typeReadable=vt.textureTypeReadable(A.type)),F}this.readRenderTargetPixels=function(A,F,Y,H,W,xe,Le,ve=0){if(!(A&&A.isWebGLRenderTarget)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=He.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Le!==void 0&&(Ae=Ae[Le]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae){let ze=fe.getBoundFramebuffer(D.READ_FRAMEBUFFER);fe.bindFramebuffer(D.READ_FRAMEBUFFER,Ae);try{let Je=A.textures[ve],ut=Je.format,Ne=Je.type;A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ve);let ct=ju(Je);if(ct.__formatReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ct.__typeReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-H&&Y>=0&&Y<=A.height-W&&D.readPixels(F,Y,H,W,ue.convert(ut),ue.convert(Ne),xe)}finally{fe.bindFramebuffer(D.READ_FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(A,F,Y,H,W,xe,Le,ve=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=He.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Le!==void 0&&(Ae=Ae[Le]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae)if(F>=0&&F<=A.width-H&&Y>=0&&Y<=A.height-W){let ze=fe.getBoundFramebuffer(D.READ_FRAMEBUFFER);fe.bindFramebuffer(D.READ_FRAMEBUFFER,Ae);let Je=A.textures[ve],ut=Je.format,Ne=Je.type;A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ve);let ct=ju(Je);if(ct.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ct.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ot=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ot),D.bufferData(D.PIXEL_PACK_BUFFER,xe.byteLength,D.STREAM_READ),D.readPixels(F,Y,H,W,ue.convert(ut),ue.convert(Ne),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),fe.bindFramebuffer(D.READ_FRAMEBUFFER,ze);let At=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Id(D,At,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ot),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,xe),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Ot),D.deleteSync(At),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,F=null,Y=0){let H=Math.pow(2,-Y),W=Math.floor(A.image.width*H),xe=Math.floor(A.image.height*H),Le=F!==null?F.x:0,ve=F!==null?F.y:0;Ke.setTexture2D(A,0),fe.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,Y,0,0,Le,ve,W,xe),fe.unbindTexture()},this.copyTextureToTexture=function(A,F,Y=null,H=null,W=0,xe=0){let Le,ve,Ae,ze,Je,ut,Ne,ct,Ot,At=A.isCompressedTexture?A.mipmaps[xe]:A.image;if(Y!==null)Le=Y.max.x-Y.min.x,ve=Y.max.y-Y.min.y,Ae=Y.isBox3?Y.max.z-Y.min.z:1,ze=Y.min.x,Je=Y.min.y,ut=Y.isBox3?Y.min.z:0;else{let gt=Math.pow(2,-W);Le=Math.floor(A.width*gt),ve=Math.floor(A.height*gt),A.isDataArrayTexture?Ae=At.depth:A.isData3DTexture?Ae=Math.floor(At.depth*gt):Ae=1,ze=0,Je=0,ut=0}H!==null?(Ne=H.x,ct=H.y,Ot=H.z):(Ne=0,ct=0,Ot=0);let Mt=ue.convert(F.format),sn=ue.convert(F.type),De;F.isData3DTexture?(Ke.setTexture3D(F,0),De=D.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Ke.setTexture2DArray(F,0),De=D.TEXTURE_2D_ARRAY):(Ke.setTexture2D(F,0),De=D.TEXTURE_2D),fe.activeTexture(D.TEXTURE0),fe.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,F.flipY),fe.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),fe.pixelStorei(D.UNPACK_ALIGNMENT,F.unpackAlignment);let un=fe.getParameter(D.UNPACK_ROW_LENGTH),yt=fe.getParameter(D.UNPACK_IMAGE_HEIGHT),fs=fe.getParameter(D.UNPACK_SKIP_PIXELS),rn=fe.getParameter(D.UNPACK_SKIP_ROWS),ro=fe.getParameter(D.UNPACK_SKIP_IMAGES);fe.pixelStorei(D.UNPACK_ROW_LENGTH,At.width),fe.pixelStorei(D.UNPACK_IMAGE_HEIGHT,At.height),fe.pixelStorei(D.UNPACK_SKIP_PIXELS,ze),fe.pixelStorei(D.UNPACK_SKIP_ROWS,Je),fe.pixelStorei(D.UNPACK_SKIP_IMAGES,ut);let zi=A.isDataArrayTexture||A.isData3DTexture,ds=F.isDataArrayTexture||F.isData3DTexture;if(A.isDepthTexture){let gt=He.get(A),$t=He.get(F),kn=He.get(gt.__renderTarget),Ct=He.get($t.__renderTarget);fe.bindFramebuffer(D.READ_FRAMEBUFFER,kn.__webglFramebuffer),fe.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Wt=0;Wt<Ae;Wt++)zi&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,He.get(A).__webglTexture,W,ut+Wt),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,He.get(F).__webglTexture,xe,Ot+Wt)),D.blitFramebuffer(ze,Je,ze+Le,Je+ve,Ne,ct,Ne+Le,ct+ve,D.DEPTH_BUFFER_BIT,D.NEAREST);fe.bindFramebuffer(D.READ_FRAMEBUFFER,null),fe.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(W!==0||A.isRenderTargetTexture||He.has(A)){let gt=He.get(A),$t=He.get(F);fe.bindFramebuffer(D.READ_FRAMEBUFFER,B),fe.bindFramebuffer(D.DRAW_FRAMEBUFFER,V);for(let kn=0;kn<Ae;kn++)zi?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,gt.__webglTexture,W,ut+kn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,gt.__webglTexture,W),ds?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,$t.__webglTexture,xe,Ot+kn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,$t.__webglTexture,xe),W!==0?D.blitFramebuffer(ze,Je,ze+Le,Je+ve,Ne,ct,Ne+Le,ct+ve,D.COLOR_BUFFER_BIT,D.NEAREST):ds?D.copyTexSubImage3D(De,xe,Ne,ct,Ot+kn,ze,Je,Le,ve):D.copyTexSubImage2D(De,xe,Ne,ct,ze,Je,Le,ve);fe.bindFramebuffer(D.READ_FRAMEBUFFER,null),fe.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ds?A.isDataTexture||A.isData3DTexture?D.texSubImage3D(De,xe,Ne,ct,Ot,Le,ve,Ae,Mt,sn,At.data):F.isCompressedArrayTexture?D.compressedTexSubImage3D(De,xe,Ne,ct,Ot,At.width,At.height,Ae,Mt,At.data):D.texSubImage3D(De,xe,Ne,ct,Ot,Le,ve,Ae,Mt,sn,At):A.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,xe,Ne,ct,Le,ve,Mt,sn,At.data):A.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,xe,Ne,ct,At.width,At.height,Mt,At.data):D.texSubImage2D(D.TEXTURE_2D,xe,Ne,ct,Le,ve,Mt,sn,At);fe.pixelStorei(D.UNPACK_ROW_LENGTH,un),fe.pixelStorei(D.UNPACK_IMAGE_HEIGHT,yt),fe.pixelStorei(D.UNPACK_SKIP_PIXELS,fs),fe.pixelStorei(D.UNPACK_SKIP_ROWS,rn),fe.pixelStorei(D.UNPACK_SKIP_IMAGES,ro),xe===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&D.generateMipmap(De),fe.unbindTexture()},this.initRenderTarget=function(A){He.get(A).__webglFramebuffer===void 0&&Ke.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ke.setTextureCube(A,0):A.isData3DTexture?Ke.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ke.setTexture2DArray(A,0):Ke.setTexture2D(A,0),fe.unbindTexture()},this.resetState=function(){z=0,k=0,X=null,fe.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}};var gc=class extends wi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Ln;e.deleteAttribute("uv");let t=new et({side:qt}),n=new et,s=new La(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new nt(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Yn(e,n,6),o=new zt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new nt(e,Pr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new nt(e,Pr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new nt(e,Pr(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let m=new nt(e,Pr(43));m.position.set(-.462,8.89,14.52),m.scale.set(4.38,5.441,.088),this.add(m);let f=new nt(e,Pr(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let p=new nt(e,Pr(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Pr(i){return new Ea({color:0,emissive:16777215,emissiveIntensity:i})}var{sin:ht,cos:Un,PI:dn,atan2:$a,hypot:Ya,abs:Pi,max:Za,min:Ii,sqrt:Sy,sign:My}=Math,kt=(i,e=0,t=1)=>i<e?e:i>t?t:i,lt=(i,e,t)=>{let n=kt((t-i)/(e-i));return n*n*(3-2*n)},je=(i,e,t)=>i+(e-i)*t,$n,bp,Ns={},Ja=new Map,vp=new Map,by=!1,Ty={"<i2":Int16Array,"<u2":Uint16Array,"<u4":Uint32Array,"|i1":Int8Array,"|u1":Uint8Array},Fn=([i,e,t])=>new Ty[t](bp,i,e);async function Tp(i){$n=i.man,bp=i.bin,await Promise.all(Object.entries(i.tex).map(async([e,t])=>{let n=new Image;n.src=t,await n.decode();let s=new Xt(n);s.colorSpace=Bt,s.flipY=!0,s.anisotropy=4,s.wrapS=s.wrapT=Ti,s.needsUpdate=!0,Ns[e]=s})),by=!0}function wy(i){let e=vp.get(i);if(e)return e;let t=$n.shared[i];return e={index:new bt(Fn(t.index),1),lod:(t.lod||[t.index,t.index]).map(n=>n[0]===t.index[0]?null:new bt(Fn(n),1))},t.uv&&(e.uv=wp(t.uv)),t.skin&&(e.skinIndex=new bt(Fn(t.skin),4),e.skinWeight=new bt(Fn(t.weight),4,!0)),vp.set(i,e),e}function wp(i){let e=Fn(i),t=new Float32Array(e.length);for(let n=0;n<t.length;n++)t[n]=e[n]/4096;return new bt(t,2)}function Ay(i,e,t){let n=i+"/"+e+"/"+(t||""),s=Ja.get(n);if(s)return s;let r=$n.chars[i],a=r.parts[e];if(!a)return null;let o=wy(a.s);if(s=new _t,t&&Ja.has(i+"/"+e+"/any")){let l=Ja.get(i+"/"+e+"/any");for(let c in l.attributes)s.setAttribute(c,l.attributes[c]);s.morphAttributes=l.morphAttributes,s.morphTargetsRelative=!0}else{let l=Fn(a.pos),c=new Float32Array(l.length);for(let u=0;u<c.length;u++)c[u]=l[u]/1e4;if(s.setAttribute("position",new bt(c,3)),s.setAttribute("normal",new bt(Fn(a.nrm),3,!0)),s.setAttribute("uv",a.uv?wp(a.uv):o.uv),s.setAttribute("skinIndex",o.skinIndex),s.setAttribute("skinWeight",o.skinWeight),a.edge){let u=Fn(a.edge),m=u.length/(c.length/3),f=new Float32Array(u.length);for(let p=0;p<f.length;p++)f[p]=u[p]/1e5;s.setAttribute(m===2?"aField":"aEdge",new bt(f,m))}if(a.beard&&s.setAttribute("aBeard",new bt(Fn(a.beard),1,!0)),a.morph&&(s.morphAttributes.position=a.morph.map(u=>{let m=Fn(u),f=new Float32Array(m.length);for(let p=0;p<f.length;p++)f[p]=m[p]/2e4;return new bt(f,3)}),s.morphTargetsRelative=!0),t&&Ja.set(i+"/"+e+"/any",s),t){let u=new _t;for(let m in s.attributes)u.setAttribute(m,s.attributes[m]);u.morphAttributes=s.morphAttributes,u.morphTargetsRelative=!0,s=u}}return s.setIndex(t?new bt(Fn(r.parts.skins[t]),1):o.index),s.userData.lod=[s.index,...t?r.parts.skinLod[t].map(l=>new bt(Fn(l),1)):o.lod.map(l=>l||o.index)],s.boundingSphere=new mn(new P(0,1,0),3),Ja.set(n,s),s}function Ey(i,e){let t=i.userData.lods??={};if(t[e])return t[e];let n=new _t;for(let s in i.attributes)n.setAttribute(s,i.attributes[s]);return n.morphAttributes=i.morphAttributes,n.morphTargetsRelative=!0,n.setIndex(i.userData.lod[e]),n.boundingSphere=i.boundingSphere,t[e]=n}var pn=i=>new Ue(i);function Mu(i,e,t,n,s,r,a={}){return i.onBeforeCompile=o=>{Object.assign(o.uniforms,a),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
`+t).replace("#include <begin_vertex>",`#include <begin_vertex>
`+n),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
`+s).replace("#include <map_fragment>",`#include <map_fragment>
`+r[0]).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+(r[1]||"")).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+(r[2]||"")).replace("#include <opaque_fragment>",(r[3]||"")+`
#include <opaque_fragment>`)},i.customProgramCacheKey=()=>e,i}var Ap="float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}",Ep="{float fr=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.);outgoingLight+=diffuseColor.rgb*fr*RIMC;}";function Ry(i,e,t){let n=new et({map:Ns["skin_"+i],color:new Ue(...e),roughness:.56,envMapIntensity:.75});return Mu(n,"skin","attribute vec2 aField;attribute float aBeard;varying vec2 vF;varying float vB;varying vec3 vR;","vF=aField;vB=aBeard;vR=position;","varying vec2 vF;varying float vB;varying vec3 vR;uniform vec3 uSock,uTrim,uSleeve,uBeard;uniform vec2 uOn;float cl;"+Ap,[`cl=0.;{float b=vB*uOn.y;b=smoothstep(.10,.62,b+.22*(vn(vR.xy*700.)-.5)*step(.02,b));diffuseColor.rgb=mix(diffuseColor.rgb,uBeard*(.6+.8*vn(vR.xy*vec2(900.,260.))),b*.93);
  if(vF.x>0.){diffuseColor.rgb=uSock*(.9+.1*sin(vR.y*900.));if(vF.x<.055&&vF.x>.035)diffuseColor.rgb=uTrim;cl=1.;}
  if(vF.y>0.&&uOn.x>0.){diffuseColor.rgb=uSleeve;if(vF.y<.012||(vF.y>.13&&vF.y<.14))diffuseColor.rgb=uTrim;cl=1.;}}`,"","roughnessFactor=mix(roughnessFactor,.92,max(cl,vB*uOn.y));",Ep.replace("RIMC","vec3(.62,.36,.24)*(1.-cl)")],{uSock:{value:pn(t.sock)},uTrim:{value:pn(t.trim)},uSleeve:{value:pn(t.sleeve||"#fff")},uBeard:{value:pn(t.beard)},uOn:{value:new ce(t.sleeve?1:0,1)}})}function Cy(i){let e=new et({color:pn(i.color||"#fff"),map:i.map||null,roughness:i.rough??.82,side:Tt,envMapIntensity:.7}),t=i.edge?"attribute float aEdge;":"",n="cloth"+[!!i.edge,!!i.map,i.kind],s={torso:"float lo=pow(1.-clamp(uv.y,0.,1.),1.6);",legs:"float lo=smoothstep(.62,.36,uv.y);",robe:"float lo=smoothstep(.95,.05,position.y)*1.4;",none:"float lo=0.;"}[i.sway||"none"];return Mu(e,n,t+"uniform vec3 uSway;varying float vE;varying vec3 vR;varying vec3 vN0;varying vec2 vU;",`vE=${i.edge?"aEdge":"9."};vR=position;vN0=normal;vU=uv;{${s}transformed.xz+=lo*(uSway.xz+.010*vec2(sin(position.y*19.+uSway.y),cos(position.x*23.+uSway.y*1.3))*min(1.,length(uSway.xz)*22.));}`,"varying float vE;varying vec3 vR;varying vec3 vN0;varying vec2 vU;uniform vec3 uTrim,uSide;uniform vec4 uOpt;"+Ap,[`if(vE<0.)discard;{float w=max(fwidth(vE),.0004);
  if(uOpt.z>.5){float s=1.-smoothstep(.115,.125,vU.x);float s2=1.-smoothstep(.080,.090,vU.x);diffuseColor.rgb=mix(diffuseColor.rgb,uTrim,s);diffuseColor.rgb=mix(diffuseColor.rgb,uSide,s2);}
  float tr=(1.-smoothstep(uOpt.x-w,uOpt.x+w,vE))${i.map?"*smoothstep(1.06,1.14,vR.y)":""};diffuseColor.rgb=mix(diffuseColor.rgb,uTrim,tr*uOpt.y);
  float weave=vn(vR.xy*vec2(1500.,1500.)+vR.z*900.);diffuseColor.rgb*=.93+.11*weave;
  if(!gl_FrontFacing)diffuseColor.rgb*=.42;}`,"{vec2 q=vec2(vR.x*9.+vR.z*7.,vR.y*3.2);float a=vn(q+vn(q*1.7)*1.4),b=vn(q+vec2(.08,0.)+vn(q*1.7)*1.4),c=vn(q+vec2(0.,.08)+vn(q*1.7)*1.4);normal=normalize(normal+uOpt.w*vec3(a-b,a-c,0.)*4.);}","",Ep.replace("RIMC","vec3(.35)")],{uSway:i.uSway||{value:new P},uTrim:{value:pn(i.trim||"#fff")},uSide:{value:pn(i.side||"#fff")},uOpt:{value:new mt(i.trimW??.011,i.trimA??1,i.stripe?1:0,i.fold??.5)}}),i.edge&&(e.userData.depth=Mu(new Ei({depthPacking:wr,side:Tt}),"clothdepth","attribute float aEdge;varying float vE;","vE=aEdge;","varying float vE;",["if(vE<0.)discard;"])),e}var vu=(i,e,t=.35,n={})=>new et({map:i,color:pn(e),alphaTest:t,side:Tt,roughness:.72,envMapIntensity:.6,...n}),It=(i,e,t)=>{let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new ys(n);return s.colorSpace=Bt,s.wrapS=s.wrapT=Ti,s.anisotropy=8,s},Rp=i=>{let e=pn(i);return .3*e.r+.6*e.g+.1*e.b},yu=new Map;function Py(i,e,t){let n=i+e;if(yu.has(n))return yu.get(n);let s=It(1024,640,(r,a,o)=>{let l=pn(i).multiplyScalar(.62).getStyle(),c=Rp(i)>.45?"#14243a":"#fff6e2";r.fillStyle=i,r.fillRect(0,0,a,o);for(let m of[a*.25,a*.75]){r.fillStyle=l,r.beginPath(),r.moveTo(m-54,o),r.lineTo(m-30,o*.42),r.lineTo(m+30,o*.42),r.lineTo(m+54,o),r.fill(),r.fillStyle=t,r.fillRect(m-60,o*.42,0,0),r.strokeStyle=t,r.lineWidth=7;for(let f of[-1,1])r.beginPath(),r.moveTo(m+f*56,o),r.lineTo(m+f*32,o*.42),r.stroke()}r.globalAlpha=.1,r.fillStyle="#000";for(let m=0;m<a;m+=8)r.fillRect(m,0,1.5,o);r.globalAlpha=1,r.textAlign="center",r.lineJoin="round";let u=(m,f,p,d,v)=>{r.font=d,r.lineWidth=v,r.strokeStyle=c==="#fff6e2"?"#0e1c30":"#fff6e2",r.strokeText(m,f,p),r.fillStyle=c,r.fillText(m,f,p)};for(let m of[0,a])u("\u0627\u0644\u0628\u0631\u064A\u0645\u064A",m,o*.375,"bold 46px rim,Arial",6),u(String(e),m,o*.7,'900 190px "Arial Black",Impact,Arial',16);u(String(e),a/2,o*.66,'900 235px "Arial Black",Impact,Arial',18),u("BURAIMI",a/2,o*.255,"900 44px Arial",6);for(let m of[0,a])r.fillStyle=t,r.fillRect(m-64,o*.41,128,6)});return yu.set(n,s),s}var Iy,Ly={},Dy=()=>Iy??=It(512,128,(i,e,t)=>{i.fillStyle="#fbf6ea",i.fillRect(0,0,e,t);for(let n=0;n<16;n++){let s=n*32+16;i.strokeStyle=n%2?"#a9683c":"#2d6a72",i.lineWidth=2.4;for(let r of[30,62,94]){i.beginPath();for(let a=0;a<=8;a++){let o=a%2?5:12;i.lineTo(s+o*Un(a*dn/4),r+o*ht(a*dn/4))}i.stroke()}i.fillStyle="#c49255",i.beginPath(),i.arc(s+16,46,2.6,0,7),i.arc(s+16,78,2.6,0,7),i.fill()}i.fillStyle="#b27f4a";for(let n of[8,14,114,120])i.fillRect(0,n,e,2)}),yp=()=>Ly.m??=It(512,256,(i,e,t)=>{i.fillStyle="#8a3038",i.fillRect(0,0,e,t);for(let n=0;n<t;n+=32){i.fillStyle=n%64?"#d9a14a":"#f0dcb4",i.fillRect(0,n,e,5),i.fillStyle="#5b1c2a";for(let s=0;s<e;s+=24)i.beginPath(),i.moveTo(s,n+18),i.lineTo(s+8,n+11),i.lineTo(s+16,n+18),i.lineTo(s+8,n+25),i.fill()}}),Sp={0:"salem",1:"mazen",2:"rashid",3:"hamad",4:"nasser",5:"yusuf",6:"maryam",7:"dad"},Ny={salem:[1.95,1.62,1.42],mazen:[.68,.5,.39],rashid:[.62,.45,.36],hamad:[.68,.5,.41],nasser:[1.35,1.08,.94],yusuf:[1.02,.84,.76],maryam:[.8,.6,.48],dad:[.62,.45,.36],ath1:[1.7,1.38,1.2],ath2:[.66,.48,.38],kid1:[2,1.66,1.45],kid2:[.74,.56,.45]},_c={salem:"#2a2422",mazen:"#7a4a30",rashid:"#4a4240",nasser:"#26201f",yusuf:"#1d1a1a",ath1:"#2b2523",ath2:"#3a2d27",kid1:"#2a2422",kid2:"#4a3022"};function Uy(i){let e=+i.id||0,t=e%8,n=!i.color,s=Sp[e],r=n&&[0,3,6,7].includes(t);return i.junior?s=["kid1","kid2"][e%2]:r?s=t===6?"maryam":t===3||t===7?e<8?Sp[t]:"rashid":e===0?"salem":"mazen":(!s||["hamad","maryam","dad"].includes(s))&&(s=["ath1","ath2","mazen","nasser","rashid","yusuf","ath1","ath2","salem","nasser"][e*7%10]),{ch:s,robe:r,civil:n,id:e,i:t}}var Fy=i=>Rp(i)>.5?"#173049":"#ffe7b8",Oy=new P,Mp=new Nt,Rb=new P(1,0,0),Cb=new P(0,1,0),By=new P(0,0,1),zy=new ln,Ds=(i,e,t,n="YXZ")=>new Nt().setFromEuler(zy.set(i,e,t,n)),ns=class i{constructor(e){let t=this.look=Uy(e);this.key=i.key(e);let n=this.C=$n.chars[t.ch];this.root=new Ht;let s=n.joints;this.J=$n.bones.map((d,v)=>new P(s[v*3],s[v*3+1],s[v*3+2])),this.B={},this.idx={},this.list=$n.bones.map((d,v)=>{let h=new ur;h.name=d,this.B[d]=h,this.idx[d]=v;let g=$n.parents[v];return h.position.copy(this.J[v]),g>=0&&h.position.sub(this.J[g]),h}),$n.parents.forEach((d,v)=>d>=0&&this.list[d].add(this.list[v])),this.root.add(this.list[0]),this.root.updateMatrixWorld(!0),this.skeleton=new ca(this.list,this.J.map(d=>new Xe().makeTranslation(-d.x,-d.y,-d.z))),this.W=$n.bones.map(()=>new Nt),this.P=this.J.map(d=>d.clone()),this.uSway={value:new P},this.meshes=[],this.morphs=[],this.pose=null,this.last=null;let r=e.color?t.id===2?"#f3c06a":Fy(e.color):"#f3e6c8",a=e.color||["#f5efe0","#d9a13c","#7d3b49","#f5efe0","#2c8f88","#3a4a78","#26262f","#efe9db"][t.i],o="#f3efe6",l=e.color&&(t.i===1||t.i===5)?t.i===1?"#1d2c44":"#f2ead6":null,c=Ry(n.skin,Ny[t.ch],{sock:t.robe?"#6a4b38":o,trim:e.color||"#c96b3a",sleeve:l,beard:["hamad","dad"].includes(t.ch)?"#8f8880":_c[t.ch]||"#241d1b"}),u=t.robe?"robe":e.color?"kit":"tee";t.robe&&(c.userData.robe=1),this.add("body",c,u),this.add("eyes",new et({map:Ns.eye,alphaTest:.5,color:new Ue(1.15,1.15,1.15),roughness:.12,envMapIntensity:1.1})),this.add("teeth",new et({color:"#efe6d6",roughness:.4})),this.add("brow",vu(Ns[n.brow],["hamad","dad"].includes(t.ch)?"#a59c92":"#332a28",.22,{polygonOffset:!0,polygonOffsetFactor:-2}),null,!1),this.add("lash",vu(Ns[t.ch==="maryam"?"lashf":"lashm"],"#1a1514",.3),null,!1);let m=(d,v)=>this.add(d,Cy({uSway:this.uSway,edge:!!n.parts[d].edge,...v}));if(u==="kit")m("jersey",{map:Py(e.color,e.number??t.id+1,r),trim:r,sway:"torso",kind:1,fold:.42}),m("shorts",{color:e.color,trim:r,side:pn(e.color).multiplyScalar(.6),stripe:1,trimW:.014,sway:"legs",kind:2,fold:.7});else if(u==="tee")m("tee",{color:a,trim:pn(a).multiplyScalar(.7),trimW:.012,sway:"torso",kind:1,fold:.55}),m("pants",{color:["#28303f","#3d4a5c","#4b4034","#2d3540"][t.id%4],trim:a,stripe:t.id%2,trimW:.01,sway:"none",kind:3,fold:.8});else{let d=t.ch==="maryam"?"#22212b":t.i===7?"#e9dfc8":t.i===3?"#fbf7ee":"#f1ead9";m("robe",{color:d,trim:t.ch==="maryam"?"#3fb7a3":"#b28a57",trimW:.008,trimA:t.ch==="maryam"?1:.75,kind:4,fold:.55,rough:.78}),m("skirt",{color:d,sway:"robe",kind:5,fold:.55,edge:!1,rough:.78})}let f=t.robe?t.ch==="maryam"?"#2c2a33":null:e.color?t.id%3===1?"#ffb46b":t.id%3===2?"#c9d6e6":"#ffffff":"#d9d4cc";f&&this.add("shoes",new et({map:Ns.shoes05,color:pn(f).multiplyScalar(1),roughness:.6})),t.ch==="maryam"?m("hijab",{color:"#2f2d3a",trim:"#5fd6c0",trimW:.006,kind:6,fold:.35,sway:"none"}):t.robe&&(t.i===3||t.i===0||t.ch!=="dad")?t.i===7?m("massar",{map:yp(),kind:7,fold:.3,edge:!1}):m("kumma",{map:Dy(),kind:7,fold:0,edge:!1}):t.robe?m("massar",{map:yp(),kind:7,fold:.3,edge:!1}):n.hair&&this.add("hair",vu(Ns[n.hair],_c[t.ch]===void 0?"#fff":n.hair==="short01"||n.hair==="short02"||n.hair==="afro01"?pn(_c[t.ch]).multiplyScalar(2.6):pn(_c[t.ch]).multiplyScalar(4.5),.38));let p=e.color?{0:"#4fd9bd",4:"#f3b64e",18:"#ff7243",19:"#e2f6ff",2:"#26304a",10:r,13:r}[t.id]:null;p&&m("band",{color:p,kind:8,fold:0,edge:!1,rough:.9}),this.root.traverse(d=>{d.isMesh&&(d.frustumCulled=!1)}),this.scale=e.junior?1.02:1,this.root.scale.setScalar(this.scale)}lean={x:0,z:0,turn:0};gaze={w:0,yaw:0,pitch:0,side:0,near:0};static key(e){return[e.id,e.color||"",e.number??"",!!e.junior,!!e.medal].join()}add(e,t,n,s=!0){let r=Ay(this.look.ch,e,n);if(!r)return;let a=new la(r,t);return a.bind(this.skeleton,new Xe),a.castShadow=s,a.receiveShadow=!0,t.userData.depth&&(a.customDepthMaterial=t.userData.depth),r.morphAttributes.position&&(a.updateMorphTargets(),this.morphs.push(a)),a.name=e,this.root.add(a),this.meshes.push(a),a}dispose(){for(let e of this.meshes)e.material.dispose();this.skeleton.dispose()}target(e,t,n){let s=j=>this.J[this.idx[j]],r=Su(e),a=e.style||"",o=this.ready||0,l=kt(e.phase||0),c=+e.id||0,u=e.z||0,m=ht(l*dn),f=this.C.height,p=kt((e.speed||0)/6),d=lt(0,.17,p)*(1-.85*lt(.02,.38,u)),v=e.gait??t*(e.speed||0)*3.18+c,h=/shoot|layup|dunk|shot|charge/.test(r),g=/block|jump|rebound/.test(r),S=/defen|guard|shuffle/.test(r),T=/stepback|cross|steal|spin|behind/.test(r),x=r==="sit",b=/sad|tired|exhaust|disappoint/.test(r),y=/celebr|cheer|happy|lift/.test(r),_=r==="talk",M=(e.hand??1)<0?1:-1,E=lt(0,.18,l),R=E*(1-lt(.18,.41,l)),N=lt(.72,1,l),U=h?lt(.17,.5,l)*(1-N):g?lt(.02,.34,l)*(1-lt(.62,.98,l)):0,L=ht(t*2.2+c*1.7),B=s("thigh_l").y,V=s("upperarm_l").y,z=s("upperarm_l").x,k=0,X={},q=lt(.02,.3,u),J=.025+.05*d+.025*p;e.has&&!h&&(J+=.05),S&&(J=.17),T&&(J+=.11*m),h&&(J=je(J,.03,E)+.16*R),g&&(J+=.14*lt(0,.09,l)*(1-lt(.09,.22,l))),r==="catch"&&(J+=.06*m),b&&(J=.045),J+=.1*lt(.86,.93,l)*(1-lt(.93,1,l))*(h||g?1:0),y&&(J+=.05*Pi(ht(t*6+c)));let le=r==="stumble"?lt(0,.24,l)*(1-lt(.66,1,l)):0,Te=(1-d)*(h||g||x||T?0:1),Ge=ht(t*.62+c*2.4)*Te;J+=.36*le+.055*o*(1-d*.5)+(r==="fake"?-.04*m:0),x&&(J=B-.47),X.hip=[.022*Ge*(1-o),-J+d*(.035*p*Un(2*v)*-1)+.004*L*(1-d),(x?-.02:-.02*d)-.16*le],X.pitch=.05+.2*p*d+(e.has&&!h?.1:0)+(S?.42:0)+(T?.22*m:0)+(r==="pass"?.16*m:0)+(b?.2:0)+(h?-.05*U+.16*R:0)+(x?.04:0)+(r==="stepback"?-.18*m:0),S&&(X.pitch=.46),X.pitch+=.13*o*(1-d)-.34*le+(a==="fade"?-.24*U:0)+(r==="fake"?-.06*m:0),X.yaw=d*.1*ht(v)+(e.has&&!h&&!_?M*-.16:0),X.roll=d*.05*Un(v)-.035*Ge+.22*le*ht(l*7),X.spitch=(S?.12:0)+.05*p+(b?.22:0)+(e.has&&!h?.06:0)-(h?.05*U:0)+(y?-.08:0)+.012*L,X.syaw=-d*.3*ht(v)+(h?M*.18*U:0),X.sroll=0,r==="hesitate"&&(X.sroll=.16*ht(2*dn*l)),X.sroll+=.045*Ge+.25*le*ht(l*9+1);let Z=this.lean;X.pitch+=kt(Z.z*.021,-.17,.17),X.spitch+=kt(Z.z*.01,-.08,.08),X.roll-=kt(Z.x*.017,-.15,.15),X.hip[0]+=kt(Z.x*.006,-.06,.06),X.hip[1]-=Ii(.05,Ya(Z.x,Z.z)*.004),X.syaw+=kt(Z.turn*.045,-.3,.3),/cross|behind/.test(r)&&(X.sroll=M*.14*Un(l*dn)),X.head=[-X.pitch*.75-X.spitch*.7+(b?.5:0)+(h?-.26*E:0)+(e.has&&!h?.02:0)+(y?-.1:0),_?.1*ht(t*1.1+c):(1-d)*.12*ht(t*.55+c*2.1),_?.05*ht(t*1.7+c):0],g&&(X.head[0]-=.3*U);let pe=this.gaze;pe.w>.01&&!b&&(X.head[1]=je(X.head[1],kt(pe.yaw-X.syaw-X.yaw,-1.05,1.05),pe.w),X.head[0]=je(X.head[0],kt(-X.pitch*.75-X.spitch*.7+pe.pitch,-1.1,.7),pe.w));let Re=this.vel.x,Be=this.vel.z,ye=e.gaitRatio||(e.vx!==void 0?3.18:2.7),Oe=(j,ee)=>{let he=$a(-ht(v)*j,-Un(v)*j),te=1.42-.51*p,ie=kt((Pi(he)-te)/(dn-te)),se=ht(Ii(1,ie)*dn*.5)**2,Ee=d*(-he+(he<0?-1:1)*dn*lt(0,1,ie))/ye,Ce=he<0?-1:1,tt=S?Pi(Re)*d:0,me=S?.24+.1*tt:h||g?.13:.105+.02*(e.has?1:0),Qe=S?.05*j:h?j===M?.07:-.05:e.has?j===M?-.11:.12:_||!e.speed?j*.035:0,D=[j*me+Re*Ee*(1-.35*tt),se*d*(.09+.24*p)*(1+.4*(he>0?1:0)),Qe*(1-d)+Be*Ee],pt=d*(.75*p*lt(.55,1,Pi(he)/te)*(he>0?1:-.35)*(1-ie)+ie*.9*(he>0?1:-.2)*(1-lt(.55,1,ie)));if(x&&(D[2]=.4+.03*j,D[1]=0,D[0]=j*.13,pt=0),u>.01){let Ze=(r==="layup"||r==="dunk")&&a!=="two"&&j!==M;D[1]+=q*(Ze?.42:r==="dunk"?.16:.03),D[2]+=q*(Ze?.2:h?-.06:g?-.14:-.1),pt=je(pt,Ze?.35:.75,q)}return le&&(D[0]+=j*.1*le,D[2]+=(j===M?.26:.1)*le,pt-=.25*le),a==="fade"&&u>.01&&j===M&&(D[2]+=.16*q),X[ee]=[D[0],D[1],D[2],pt],se};Oe(1,"fl"),Oe(-1,"fr"),u>.01;let wt=j=>[j*z,V-J,0],Pe=n,it=(j,ee)=>{let he=e.has&&j===(/^(cross|spin|behind)$/.test(r)&&l<.5?-M:M),te=V-J,ie,se=[j*.55,-.75,-.6],Ee=.45,Ce=0,tt=r==="dunk"&&a==="two";if(h){let me=j===M||tt?1-lt(.8,.99,l):1-lt(.42,.62,l),Qe=[Pe[0],Pe[1],Pe[2]],D=j===M?[Qe[0]-M*0,Qe[1]-.115,Qe[2]-.075]:[Qe[0]+j*.125,Qe[1]-.02,Qe[2]-.02],pt=lt(.5,.62,l);e.has||(D[0]=j===M?M*.1:-M*.14,D[1]=te+(j===M?.52:.4),D[2]=j===M?.3+.08*pt:.26),r==="dunk"&&!e.has&&(D[1]=te+.4-.2*lt(.62,.8,l),D[2]=.45),tt&&(D[0]=j*.13,D[1]=Pe[1]-.03,D[2]=Pe[2]-.03,e.has||(D[1]=te+.42-.2*lt(.62,.8,l),D[2]=.42));let Ze=[j*(z+.1),te-.42,.12];ie=D.map((vt,fe)=>je(Ze[fe],vt,(e.has?E:1)*me)),se=[j*.35,-.6*(1-U)-.1,.9],j!==M&&(se=[j*.9,-.4,.4]),Ee=.18+.25*pt,Ce=j===M?-1.25*(1-pt)+.75*pt:0}else if(r==="stumble"){let me=le;ie=j===M?[j*je(.34,.42,me),je(te-.44,.2,me),je(.14,-.4,me)]:[j*je(.34,.62,me),te-je(.44,.02,me)+.06*ht(l*17),je(.14,.22,me)],Ee=.15,se=[j*.6,-.2,-.9]}else if(r==="fake")ie=[Pe[0]+(j===M?0:j*.13),Pe[1]-(j===M?.11:.03),Pe[2]-.05],se=[j*.75,-.6,.2],Ee=.2,Ce=j===M?-.9:0;else if(r==="lift"){let me=e.cupLift||0;ie=[j*.17,te-.28+.72*me,.27],se=[j*.9,-.3,.1],Ee=.5}else if(r==="celebrate"&&c%2){let me=lt(.1,.33,l)*(1-lt(.62,.94,l));ie=j===M?[j*.24,te-.05+.42*me,.24]:[j*.3,te-.38,.18],Ee=1.25,se=[j*.9,-.5,.1]}else if(y&&c%4===2){let me=Pi(ht(t*9+c));ie=[j*(.05+.19*me),te-.02,.36],Ee=.1,Ce=-.5,se=[j,-.3,-.1]}else if(y&&c%4===3){let me=ht(t*3.2+c);ie=[j*(.62+.03*me),te+.12+.05*me,.16],Ee=.15,se=[j*.5,-.9,-.3]}else if(y){let me=ht(t*8+j+c);ie=[j*(.3+.06*me),te+.4+.05*me,.1],Ee=.12,se=[j,-.1,.2]}else if(g)ie=[j*(.16+.05*(1-U)),je(te-.32,te+.53,U),je(.2,.16,U)],Ee=.08,se=[j*.7,-.3,.5],r==="block"&&j!==M&&(ie[1]-=.18*U,ie[0]+=j*.1);else if(/pass|catch/.test(r)){if(r==="pass"){let me=lt(0,.36,l)*(1-lt(.6,1,l));ie=[j*(.11+.05*me),te-.17+.03*me,.22+.32*me],Ce=.4*me,Ee=.12}else{let me=lt(.6,1,l);ie=[j*.125,Pe[1]-.01,Pe[2]-.02],j!==M&&(ie=[je(ie[0],j*.33,me),je(ie[1],te-.45,me),je(ie[2],.14,me)]),Ee=.3}se=[j*.9,-.55,-.2]}else if(he){let me=Za(Pe[1]+.115,.7);ie=[Pe[0],Ii(me,te-.24),Pe[2]-.05],Ce=-.15,Ee=.28,se=[j*.7,-.25,-.8]}else if(/cross|spin|behind/.test(r))ie=[j*(.27+.12*m),te-.36+.08*m,(r==="behind"?-.1:.2)*m+.12];else if(S){let me=kt(j*this.gaze.side*.5+.5),Qe=this.gaze.near;ie=[j*(.56+.02*L-.12*me*Qe),te-.24+.03*ht(t*5+j)+.3*me*Qe,.24+.12*me*Qe],Ee=.12,Ce=-.5,se=[j*.4,-.9,-.3]}else if(r==="steal")ie=j===M?[j*(.25-.2*m),te-.36,.28+.3*m]:[j*.42,te-.3,.05],Ee=.2;else if(_&&(j===M||ht(t*.7+c)>.2))ie=[j*(.23+.05*ht(t*2.3)),te-.3+.06*ht(t*3.1+j)+.03*ht(t*5.3),.3+.05*ht(t*1.9)],Ee=.35,Ce=-.25,se=[j*.45,-.9,-.4];else if(x)ie=[j*.16,.56,.34];else if(b)ie=[j*.2,te-.5,.17],r==="tired"&&!e.speed&&(ie=[j*.17,te-.47,.26]);else if(e.has){let me=this.gaze.near;ie=[j*(.36+.1*me),te-.27+.1*me,.2+.12*me],Ee=.2,Ce=-.4,se=[j*.7,-.8,-.3]}else{let me=-ht(v)*j*d,Qe=je(.545,.34,lt(.25,.8,p)),D=[j*(z+.075-.03*d),te-je(.545,.3,lt(.1,.7,p)*d)*(f/1.8),.045+.03*L*0];if(ie=[D[0]-j*.05*Za(0,me)*p,D[1]+(.05+.1*Za(0,me))*Pi(me)*p,D[2]+me*(.18+.2*p)+.04*p],Ee=.45+.5*p,se=[j*.35,-.3,-1],o>.01&&!b){let pt=o*(1-.75*d),Ze=this.recv||0;ie=ie.map((vt,fe)=>je(vt,[j*je(.25,.14,Ze),te-je(.3,.1,Ze)+.012*ht(t*2.6+c),je(.27,.38,Ze)][fe],pt)),Ee=je(Ee,.15,pt),se=[j*.7,-.6,-.5]}else Te>.5&&!_&&!b&&c%5===1&&e.still&&(ie=[j*.235,te-.47,.03],Ee=1,se=[j,-.1,-.45])}X[ee]=ie,X[ee+"e"]=se,X[ee+"c"]=[Ee,Ce]};return it(1,"hl"),it(-1,"hr"),X.face=[_?.25+.75*Pi(ht(t*9.3+c))*Pi(ht(t*2.7+c)):y?.55:h?.12:p>.7?.22:0,y?1:_?.3:b?0:.22,(t+c*.9)%4.3<.13?1:y?.25:0,S||h||g||T||p>.7?1:b?.5:0],X}feel(e,t,n,s){let r=e.speed||0,a=this.dirX*r,o=this.dirZ*r,l=this.lean,c=this.gaze,u=t>0?t:0;(!u||this.px===void 0||Ya(e.x-this.px,e.y-this.pz)>1.2)&&(this.sx=a,this.sz=o,this.yaw0=this.root.rotation.y,l.x=l.z=l.turn=0,u||(c.w=0));let m=1-Math.exp(-u*7.5),f=(a-this.sx)*7.5,p=(o-this.sz)*7.5;this.sx+=(a-this.sx)*m,this.sz+=(o-this.sz)*m;let d=1-Math.exp(-u*12),v=u&&e.action!=="spin"?$a(ht(this.root.rotation.y-this.yaw0),Un(this.root.rotation.y-this.yaw0))/u:0;this.yaw0=this.root.rotation.y,l.x+=(f*n-p*s-l.x)*d,l.z+=(f*s+p*n-l.z)*d,l.turn+=(kt(v,-9,9)-l.turn)*d,this.px=e.x,this.pz=e.y;let h=this.aim,g=0,S=0,T=0;if(h){let b=h.x-e.x,y=h.y-e.y,_=Ya(b,y);_>.25&&(S=$a(b*n-y*s,b*s+y*n),T=kt($a(this.C.height*.93+(e.z||0)-h.z,_),-.7,.6),g=1-lt(1.9,2.7,Pi(S)),c.side=je(c.side,kt(S*2.2,-1,1),d),c.near=je(c.near,h.near??0,d))}let x=u?1-Math.exp(-u*8):1;c.w+=(g-c.w)*x,c.yaw+=(kt(S,-1.5,1.5)-c.yaw)*x,c.pitch+=(T-c.pitch)*x,this.ready=(this.ready||0)+((this.alert?1:0)-(this.ready||0))*(1-Math.exp(-u*6)),this.recv=(this.recv||0)+((this.alert===2?1:0)-(this.recv||0))*(1-Math.exp(-u*12))}held(e){let t=Su(e),n=e.style||"",s=kt(e.phase||0),r=(e.hand??1)<0?1:-1,a=ht(s*dn),o=this.J[this.idx.upperarm_l].y,l=kt((e.speed||0)/6),c=/^(cross|behind|spin)$/.test(t),u=r*(c?-Un(s*dn)*.34:.34),m=kt(((e.bounce??.95)-.16)/.9),f=[u*(1+(t==="behind"?.5*a:0)),je(.13,.92,m)*(c?.8:1),je(.36,.24,c?0:.3)+.12*l-(t==="behind"?.62*a:0)];if(t==="pass")return[0,o-.15,.24+.2*lt(0,.36,s)];if(t==="fake"){let p=ht(s*dn)**.7;return f.map((d,v)=>je(je(d,[r*.07,o-.2,.28][v],Ii(1,p*2)),[r*.1,o+.2,.27][v],lt(.35,1,p)))}if(t==="catch"){let p=lt(.65,1,s);return[je(0,f[0],p),je(o-.2,f[1],p),je(.4-.13*s,f[2],p)]}if(/shoot|layup|dunk|shot|charge/.test(t)){let p=lt(0,.18,s),d=lt(.14,.5,s),v=[r*.06,o-.22,.27],h=t==="dunk"?n==="two"||n==="oop"?[r*.03,o+.6,.36+.1*d]:n==="tomahawk"?[r*.19,o+.58,je(-.16,.48,lt(.36,.56,s))]:[r*.17,o+.62,.34+.12*d]:n==="floater"?[r*.13,o+.52,.36]:t==="layup"?[r*.16,o+.56,.38]:[r*.115,o+.44,.24];if(n==="windmill"){let g=lt(.1,.56,s)*2*dn,S=ht(Ii(1,g/(2*dn))*dn);return f.map((T,x)=>je(je(je(T,v[x],p),h[x],d),[r*.4,o+.1-.52*Un(g*.5+2.2),.05-.5*ht(g*.5+2.2)][x],S*.85))}return n==="oop"&&s<.5?h:f.map((g,S)=>je(je(g,v[S],p),h[S],d))}return f}update(e,t,n,s,r){let a=this.root;a.position.set(e.x,e.z||0,e.y),a.rotation.set(0,s,0),e.action==="spin"&&(a.rotation.y-=((e.hand??1)<0?-1:1)*2*dn*lt(0,1,e.phase||0));let o=Un(a.rotation.y),l=ht(a.rotation.y),c=e.vx,u=e.vy,m=e.speed||0;if(!(Number.isFinite(c)&&Ya(c,u)>.1))c=ht(s),u=Un(s);else{let _=Ya(c,u);c/=_,u/=_}this.dirX=c,this.dirZ=u,this.vel={x:c*o-u*l,z:c*l+u*o},this.feel(e,n,o,l);let f=Su(e),p=f+(e.has?1:0);p!==this.was?(this.was=p,this.since=0):this.since=(this.since??9)+n;let d=lt(0,.2,this.since),v=this.pose&&n>0,h=[0,1,.3];if((e.has||/shoot|layup|dunk|catch/.test(f))&&(h=this.held(e)),e.has&&this.ballLocal&&v&&this.hadBall){let _=1-Math.exp(-n*je(15,60,d));h=h.map((M,E)=>je(this.ballLocal[E],M,_))}this.hadBall=!!e.has,this.ballLocal=h;let g=this.target(e,t,h),S=v?1-Math.exp(-n*je(11,24,d)):1,T=this.pose;if(T&&S<1)for(let _ in g)if(_==="fl"||_==="fr"){let M=1-Math.exp(-n*je(18,75,d));for(let E=0;E<4;E++)g[_][E]=je(T[_][E],g[_][E],M)}else if(Array.isArray(g[_])){let M=(_==="hl"||_==="hr")&&e.has?1-Math.exp(-n*je(20,55,d)):S;for(let E=0;E<g[_].length;E++)g[_][E]=je(T[_][E],g[_][E],M)}else g[_]=je(T[_],g[_],S);this.pose=g;let x=this.uSway.value,b=-this.vel.x*m*.006,y=-this.vel.z*m*.007-.003;x.x+=(b-x.x)*Ii(1,n*9||1),x.z+=(y-x.z)*Ii(1,n*9||1),x.y=t*7+(e.gait||0)*2,this.solve(g),a.updateMatrixWorld(!0);for(let _ of this.morphs)_.morphTargetInfluences[0]=g.face[0],_.morphTargetInfluences[1]=g.face[1],_.morphTargetInfluences[2]=g.face[2],_.morphTargetInfluences[3]=g.face[3]}lod(e){if(this.level!==e){this.level=e;for(let t of this.meshes){t.userData.full??=t.geometry;let n=t.userData.full;t.geometry=e?Ey(n,e):n,(t.name==="teeth"||t.name==="lash")&&(t.visible=!e)}}}heldWorld(e){let t=this.ballLocal;return this.root.localToWorld(e.set(t[0],t[1],t[2]))}solve(e){let{J:t,P:n,W:s,idx:r}=this,a=v=>r[v],o=$n.parents,l=(v,h)=>{let g=a(v),S=o[g];s[g].copy(h),S>=0&&n[g].copy(t[g]).sub(t[S]).applyQuaternion(s[S]).add(n[S])};l("Root",Mp.identity());let c=a("pelvis");s[c].copy(Ds(e.pitch*.55,e.yaw,e.roll)),n[c].copy(t[c]),n[c].x+=e.hip[0],n[c].y+=e.hip[1],n[c].z+=e.hip[2]-e.pitch*.1;let u=s[c],m=["spine_01","spine_02","spine_03"],f=u.clone();m.forEach((v,h)=>{f.multiply(Ds((e.pitch*.45+e.spitch)/3,e.syaw/3,e.sroll/3)),l(v,f)});let p=f.clone();l("neck_01",f.clone().multiply(Ds(e.head[0]*.4,e.head[1]*.4,e.head[2]*.4))),l("head",f.clone().multiply(Ds(e.head[0],e.head[1],e.head[2])));for(let[v,h]of[["l",1],["r",-1]]){let g=e["h"+v],S=kt((g[1]-n[a("spine_03")].y-.1)/.55);l("clavicle_"+v,p.clone().multiply(Ds(0,-h*.12*kt(g[2]/.6),h*.42*S)));let T=e["h"+v+"e"],x=e["h"+v+"c"];this.limb("upperarm_"+v,"lowerarm_"+v,"hand_"+v,g,T);let b=a("hand_"+v),y=a("lowerarm_"+v);s[b].copy(s[y]);let _=Oy.copy(t[b]).sub(t[y]).normalize().clone(),M=new P().crossVectors(_,By).normalize();{let L=new P().subVectors(t[a("middle_01_"+v)],t[b]).normalize(),B=new P().subVectors(t[a("pinky_01_"+v)],t[a("index_01_"+v)]);B.addScaledVector(L,-B.dot(L)).normalize(),s[b].multiply(new Nt().setFromAxisAngle(B,x[1]*h))}for(let L of["thumb","index","middle","ring","pinky"])for(let B=1;B<4;B++){let V=L+"_0"+B+"_"+v,z=a(V),k=o[z],X=new P().subVectors(t[a("middle_01_"+v)],t[b]).normalize(),q=new P().crossVectors(X,new P().subVectors(t[a("index_01_"+v)],t[a("pinky_01_"+v)])).normalize(),J=new P().crossVectors(X,q),le=L==="thumb"?x[0]*.35:x[0]*(B===1?.75:1)*(1+.12*"xindexmiddleringpinky".indexOf(L)/20);n[z].copy(t[z]).sub(t[k]).applyQuaternion(s[k]).add(n[k]),s[z].copy(s[k]).multiply(Mp.setFromAxisAngle(J,le*h))}let E=e["f"+v],R=a("foot_"+v),N=[E[0],E[1]+t[R].y+Za(0,ht(E[3]))*.13,E[2]+t[R].z-.02-(1-Un(E[3]))*.05];this.limb("thigh_"+v,"calf_"+v,"foot_"+v,N,[h*.16,.1,1],1),s[R].copy(Ds(E[3],h*.14,0));let U=a("ball_"+v);n[U].copy(t[U]).sub(t[R]).applyQuaternion(s[R]).add(n[R]),s[U].copy(Ds(E[3]>0?E[3]*.35:E[3],h*.14,0))}let d=new Nt;this.list.forEach((v,h)=>{let g=o[h];if(g<0){v.quaternion.identity();return}v.quaternion.copy(d.copy(s[g]).invert()).multiply(s[h]),h===c&&v.position.copy(n[h]).sub(n[g])})}limb(e,t,n,s,r,a){let{J:o,P:l,W:c,idx:u}=this,m=u[e],f=u[t],p=u[n],d=$n.parents[m];l[m].copy(o[m]).sub(o[d]).applyQuaternion(c[d]).add(l[d]);let v=l[m],h=o[m].distanceTo(o[f]),g=o[f].distanceTo(o[p]),S=new P(s[0],s[1],s[2]).sub(v),T=S.length(),x=(h+g)*.997;T>x&&(S.multiplyScalar(x/T),T=x),T<.12&&(S.setLength(.12),T=.12);let b=S.clone().normalize(),y=new P(r[0],r[1],r[2]);y.addScaledVector(b,-y.dot(b)).normalize();let _=(h*h-g*g+T*T)/(2*T),M=Sy(Za(0,h*h-_*_)),E=v.clone().addScaledVector(b,_).addScaledVector(y,M),R=v.clone().add(S),N=(q,J)=>{let le=q.clone().normalize(),Te=new P().crossVectors(J,le).normalize(),Ge=new P().crossVectors(le,Te);return new Xe().makeBasis(Te,Ge,le)},U=new P().subVectors(o[f],o[m]),L=new P().subVectors(o[p],o[f]),B=a?new P(0,0,1):new P(My(o[m].x)*.12,-.25,-1).normalize(),V=N(new P().subVectors(E,v),y),z=N(new P().subVectors(R,E),y),k=N(U,B),X=N(L,B);c[m].setFromRotationMatrix(V.multiply(k.transpose())),l[f].copy(E),c[f].setFromRotationMatrix(z.multiply(X.transpose())),l[p].copy(R)}},ky={};function Vy(i,e,t,n){if(!i?.image)return n.setRGB(1,1,1);let s=ky[i.uuid]??=(()=>{let c=document.createElement("canvas");c.width=c.height=64;let u=c.getContext("2d",{willReadFrequently:!0});return u.drawImage(i.image,0,0,64,64),u.getImageData(0,0,64,64).data})(),r=(e.getX(t)%1+1)%1,a=(e.getY(t)%1+1)%1,o=(Ii(63,r*64|0)+64*Ii(63,(i.flipY?1-a:a)*64|0))*4;return n.setRGB(s[o]/255,s[o+1]/255,s[o+2]/255,Bt)}function bu(i,e){let t=new ns({...i,number:0}),n=[],s=[],r=[],a=[],o=[],l=new P,c=new Ue,u=[e,"cheer"].map(f=>(t.pose=null,t.update({...i,x:0,y:0,z:0,speed:0,phase:.4,action:f,hand:1},f==="cheer"?.2:1,0,0),t.skeleton.update(),t.meshes.map(p=>{if(/eyes|teeth|lash|brow/.test(p.name))return null;let d=p.geometry,v=d.userData.lod[2],h=[];for(let g=0;g<v.count;g++){let S=v.getX(g);l.fromBufferAttribute(d.attributes.position,S),p.applyBoneTransform(S,l),h.push(l.x,l.y,l.z)}return h})));t.meshes.forEach((f,p)=>{let d=u[0][p],v=u[1][p];if(!d)return;let h=f.geometry,g=h.userData.lod[2],S=h.attributes.aEdge,T=/jersey|tee|robe|skirt|shorts/.test(f.name),x=f.material.color;for(let b=0;b<g.count;b+=3)if(!(S&&S.getX(g.getX(b))<0&&S.getX(g.getX(b+1))<0))for(let y=0;y<3;y++){let _=b+y,M=g.getX(_);n.push(d[_*3],d[_*3+1],d[_*3+2]),s.push(v[_*3],v[_*3+1],v[_*3+2]),f.name==="jersey"?c.setRGB(1,1,1):Vy(f.material.map,h.attributes.uv,M,c).multiply(x),a.push(c.r,c.g,c.b),o.push(T?1:0)}});let m=new _t;return m.setAttribute("position",new Ye(n,3)),m.setAttribute("aCheer",new Ye(s,3)),m.setAttribute("aSkin",new Ye(a,3)),m.setAttribute("aCloth",new Ye(o,1)),m.computeVertexNormals(),t.dispose(),m}var Su=i=>i.style==="floater"&&i.action==="shoot"?"layup":i.action||"",Cp=i=>{let e=Un(i),t=ht(i);return $a(22*e+24*t,40*t-13*e)};var xc=new Ue,hi=new P,Us=new P,Pp=new $e,On=i=>()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,ui=class{constructor(){this.b=new Map}bag(e){let t=this.b.get(e);return t||this.b.set(e,t={p:[],n:[],u:[],c:[],i:[]}),t}vert(e,t,n,s,r,a,o,l,c,u){return e.p.push(t,n,s),e.n.push(r,a,o),e.u.push(l,c),e.c.push(u.r,u.g,u.b),e.p.length/3-1}quad(e,t,n,s,r,a="#fff",o){let l=this.bag(e);xc.set(a),hi.set(n[0]-t[0],n[1]-t[1],n[2]-t[2]),Us.set(r[0]-t[0],r[1]-t[1],r[2]-t[2]);let c=hi.length(),u=Us.length();hi.cross(Us).normalize();let m=o?[[o[0],o[1]],[o[2],o[1]],[o[2],o[3]],[o[0],o[3]]]:[[0,0],[c,0],[c,u],[0,u]],f=l.p.length/3;[t,n,s,r].forEach((p,d)=>this.vert(l,p[0],p[1],p[2],hi.x,hi.y,hi.z,m[d][0]+(o?0:t[0]*.37),m[d][1]+(o?0:t[1]),xc)),l.i.push(f,f+1,f+2,f,f+2,f+3)}box(e,t,n,s,r,a,o,l="#fff",c=0,u){let m=Math.cos(c),f=Math.sin(c),p=r/2,d=o/2,v=(h,g,S)=>[t+h*m+S*f,n+g,s-h*f+S*m];this.quad(e,v(-p,0,d),v(p,0,d),v(p,a,d),v(-p,a,d),l),this.quad(e,v(p,0,-d),v(-p,0,-d),v(-p,a,-d),v(p,a,-d),l),this.quad(e,v(p,0,d),v(p,0,-d),v(p,a,-d),v(p,a,d),l),this.quad(e,v(-p,0,-d),v(-p,0,d),v(-p,a,d),v(-p,a,-d),l),this.quad(e,v(-p,a,d),v(p,a,d),v(p,a,-d),v(-p,a,-d),u||l),n>.3&&this.quad(e,v(-p,0,-d),v(p,0,-d),v(p,0,d),v(-p,0,d),l)}geo(e,t,n=0,s=0,r=0,a={}){let o=this.bag(e),l=new Xe().compose(new P(n,s,r),new Nt().setFromEuler(new ln(a.rx||0,a.ry||0,a.rz||0,"YXZ")),new P(...a.s||[1,1,1])),c=o.p.length/3,u=t.attributes.position,m=t.attributes.normal,f=t.attributes.uv;Pp.getNormalMatrix(l),xc.set(a.col||"#fff");let p=a.uv||[1,1];for(let d=0;d<u.count;d++)hi.fromBufferAttribute(u,d).applyMatrix4(l),Us.fromBufferAttribute(m,d).applyMatrix3(Pp).normalize(),this.vert(o,hi.x,hi.y,hi.z,Us.x,Us.y,Us.z,f?f.getX(d)*p[0]:0,f?f.getY(d)*p[1]:0,xc);if(t.index)for(let d=0;d<t.index.count;d++)o.i.push(c+t.index.getX(d));else for(let d=0;d<u.count;d++)o.i.push(c+d)}cyl(e,t,n,s,r,a,o,l,c={}){this.geo(e,new Zn(a,r,o,c.seg||14,1,!!c.open),t,n+o/2,s,{col:l,uv:[r*6.28,o],...c})}rod(e,t,n,s,r,a=8){let o=new P(...t),l=new P(...n),c=l.clone().sub(o),u=c.length(),m=new Zn(s,s,u,a);m.applyQuaternion(new Nt().setFromUnitVectors(new P(0,1,0),c.normalize())),o.add(l).multiplyScalar(.5),this.geo(e,m,o.x,o.y,o.z,{col:r})}finish(e){for(let[t,n]of this.b){let s=new _t;s.setAttribute("position",new Ye(n.p,3)),s.setAttribute("normal",new Ye(n.n,3)),s.setAttribute("uv",new Ye(n.u,2)),s.setAttribute("color",new Ye(n.c,3)),s.setIndex(n.i);let r=new nt(s,t),a=t.userData;r.castShadow=a.cast!==!1,r.receiveShadow=a.receive!==!1,r.renderOrder=a.order||0,r.matrixAutoUpdate=!1,e.add(r)}this.b.clear()}};var{sin:Et,cos:Jt,PI:Ve,max:vc,min:Op,abs:Ir,floor:en,hypot:Nb}=Math,Lr=Ve*2,Fs={value:0},wc={value:1},Qa={value:0},Ac={value:0},Ec=[{value:0},{value:0}],O={},Tu={};async function Bp(i){await Promise.all(Object.entries(i).map(async([t,n])=>{let s=new Image;s.src=n,await s.decode();let r=new Xt(s);r.wrapS=r.wrapT=Ti,r.anisotropy=8,t.endsWith("_d")&&(r.colorSpace=Bt),r.needsUpdate=!0,Tu[t]=r}));let e=(t,n,s,r=1,a={})=>{let o=Tu[t+"_d"].clone(),l=Tu[t+"_n"].clone();for(let c of[o,l])c.repeat.set(n,n),c.needsUpdate=!0;return new et({map:o,normalMap:l,normalScale:new ce(r,r),roughness:s,vertexColors:!0,...a})};O.plaster=e("plaster",.34,.93,1.2),O.adobe=e("adobe",.4,.95,1.5),O.paving=e("paving",.28,.86),O.herring=e("paver2",.42,.88,1.3),O.sand=e("sand",.12,.98,1.2),O.asphalt=e("asphalt",.2,.93),O.wood=e("wood",.55,.68,.8),O.plank=e("wood",.2,.5,.5),O.paint=new et({vertexColors:!0,roughness:.62}),O.metal=new et({vertexColors:!0,roughness:.42,metalness:.75}),O.pole=new et({vertexColors:!0,roughness:.42,metalness:.75}),O.pole.userData.cast=!1,O.gloss=new et({vertexColors:!0,roughness:.22,metalness:.2}),O.cloth=new et({vertexColors:!0,roughness:.9,side:Tt}),O.glow=new et({vertexColors:!0,emissive:"#fff",roughness:.5}),O.glow.userData.cast=!1,O.glow.onBeforeCompile=t=>{t.uniforms.uNight=Qa,t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform float uNight;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance=vColor.rgb*(.12+3.2*uNight);")},O.led=new In({vertexColors:!0,toneMapped:!1}),O.led.userData={cast:!1}}var Di=[],Dr=i=>(Di.push(i),i),Nr="#26303f";var Ka,is={win:[0,0,.25,.5],arch:[.25,0,.5,.5],door:[.5,0,.75,.5],lattice:[.75,0,1,.5],shop:[0,.5,.5,1],kit:[.5,.5,1,1]};function Rc(){if(Ka)return Ka;let i=e=>It(1024,1024,(t,n,s)=>{let r=On(7),a=(f,p,d,v,h)=>{t.fillStyle=h,t.fillRect(f,p,d,v)};a(0,0,n,s,e?"#000":"#6d4a35");let o=(f,p)=>{let[d,v,h,g]=is[f];t.save(),t.beginPath(),t.rect(d*n,(1-g)*s,(h-d)*n,(g-v)*s),t.clip(),t.translate(d*n,(1-g)*s),p((h-d)*n,(g-v)*s),t.restore()},l=(f,p,d,v)=>{if(e){let h=t.createLinearGradient(0,p,0,p+v);h.addColorStop(0,"#ffc56e"),h.addColorStop(1,"#e07a2c"),t.fillStyle=h}else{let h=t.createLinearGradient(f,p,f+d,p+v);h.addColorStop(0,"#7fb0bd"),h.addColorStop(.45,"#2f5566"),h.addColorStop(.5,"#5b8b9b"),h.addColorStop(1,"#1d3a4a"),t.fillStyle=h}t.fillRect(f,p,d,v)},c=e?"#000":"#4e2f22",u=e?"#000":"#8a5a38";o("win",(f,p)=>{a(0,0,f,p,e?"#000":"#e9dcc2"),l(22,22,f-44,p-44);for(let d=0;d<=3;d++)a(22+d*(f-52)/3,22,9,p-44,c);for(let d=0;d<=5;d++)a(22,22+d*(p-52)/5,f-44,6,c);e||a(12,p-30,f-24,14,"#fff4dc")}),o("arch",(f,p)=>{a(0,0,f,p,e?"#000":"#f0dfbe"),t.beginPath(),t.moveTo(24,p-20),t.lineTo(24,f*.5),t.arc(f/2,f*.5,f/2-24,Ve,0),t.lineTo(f-24,p-20),t.closePath(),t.save(),t.clip(),l(0,0,f,p);for(let d=-6;d<16;d++)t.strokeStyle=c,t.lineWidth=5,t.beginPath(),t.moveTo(d*34,0),t.lineTo(d*34+p,p),t.moveTo(d*34+f,0),t.lineTo(d*34+f-p,p),t.stroke();t.restore(),t.strokeStyle=u,t.lineWidth=11,t.stroke()}),o("door",(f,p)=>{a(0,0,f,p,e?"#000":"#e6cfa4"),a(18,18,f-36,p-18,c);for(let d of[0,1])for(let v=0;v<4;v++){let h=30+d*(f/2-20),g=34+v*118,S=f/2-44;if(a(h,g,S,102,u),!e){t.strokeStyle="#d6a052",t.lineWidth=4,t.strokeRect(h+9,g+9,S-18,84),t.beginPath(),t.moveTo(h+S/2,g+16),t.lineTo(h+S-14,g+51),t.lineTo(h+S/2,g+86),t.lineTo(h+14,g+51),t.closePath(),t.stroke(),t.fillStyle="#f3c264";for(let T of[14,S-14])for(let x of[14,88])t.beginPath(),t.arc(h+T,g+x,5,0,7),t.fill()}}if(!e){a(f/2-5,18,10,p,"#2d1a14"),t.strokeStyle="#ffd27c",t.lineWidth=6;for(let d of[-1,1])t.beginPath(),t.arc(f/2+d*22,p*.55,11,0,7),t.stroke()}}),o("lattice",(f,p)=>{a(0,0,f,p,c);for(let d=0;d<9;d++)for(let v=0;v<18;v++){let h=d*28+16,g=v*28+16;t.fillStyle=e?r()<.8?"#ff9d45":"#8b4a18":"#20303a",t.beginPath();for(let S=0;S<8;S++){let T=S%2?5:11;t.lineTo(h+T*Jt(S*Ve/4),g+T*Et(S*Ve/4))}t.fill()}});let m=(f,p,d,v)=>{l(0,0,f,p),e&&(t.globalAlpha=.75);for(let h=0;h<3;h++){let g=p*(.34+.28*h);if(v)for(let S=0;S<5;S++){let T=50+S*104,x=d[(S+h)%d.length];t.fillStyle=x,t.beginPath(),t.moveTo(T-16,g-104),t.lineTo(T+16,g-104),t.lineTo(T+42,g-82),t.lineTo(T+30,g-60),t.lineTo(T+26,g-14),t.lineTo(T-26,g-14),t.lineTo(T-30,g-60),t.lineTo(T-42,g-82),t.fill(),t.fillStyle="#fff",t.font="900 34px Arial",t.textAlign="center",t.fillText(String([7,11,23,8,4][S]),T,g-40)}else for(let S=0;S<17;S++){let T=38+r()*44;a(12+S*29,g-T,24,T,d[en(r()*d.length)]),a(12+S*29,g-T*.6,24,8,"#fff3d2")}e||a(0,g,f,12,"#6e4129")}t.globalAlpha=1;for(let h=0;h<=3;h++)a(h*(f-14)/3,0,14,p,e?"#000":"#1d2a36");a(0,0,f,14,e?"#000":"#1d2a36"),a(0,p-26,f,26,e?"#000":"#a04c32")};o("shop",(f,p)=>m(f,p,["#e2643c","#f2b84e","#4f9d8c","#d8d5b4","#b34252","#77a94f"])),o("kit",(f,p)=>m(f,p,["#13878a","#c8443a","#e8b13e","#31507c"],!0))});return Ka=new et({map:i(!1),emissiveMap:i(!0),emissive:"#fff",roughness:.5,vertexColors:!0}),Ka.onBeforeCompile=e=>{e.uniforms.uNight=Qa,e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform float uNight;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance*=uNight*1.5;`)},Ka}var Sc=i=>is[i],Du,Mc,zp,kp,Eu;function yc(i,e){return i.onBeforeCompile=t=>{t.uniforms.uT=Fs,t.uniforms.uG=wc,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
uniform float uT,uG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 #ifdef USE_INSTANCING
 float ph=instanceMatrix[3].x*.7+instanceMatrix[3].z*1.3+float(gl_InstanceID)*.37;
 #else
 float ph=0.;
 #endif
 float w=${e};transformed.y+=sin(uT*1.7+ph)*.10*uG*w;transformed.x+=sin(uT*1.1+ph*1.7)*.12*uG*w;transformed.z+=cos(uT*1.4+ph)*.08*uG*w;`)},i}function Gy(){if(Mc)return;let i=It(512,256,(s,r,a)=>{s.clearRect(0,0,r,a);for(let o of[-1,1])for(let l=0;l<54;l++){let c=l/54,u=c*r*.95+6,m=(.24+.76*Et(Op(1,c*1.25+.08)*Ve)**.6)*a*.47,f=s.createLinearGradient(u,a/2,u+60,a/2+o*m);f.addColorStop(0,"#2e4f27"),f.addColorStop(.6,"#5b7f35"),f.addColorStop(1,"#a7b45a"),s.fillStyle=f,s.beginPath(),s.moveTo(u-5,a/2),s.quadraticCurveTo(u+22,a/2+o*m*.5,u+62,a/2+o*m),s.quadraticCurveTo(u+34,a/2+o*m*.42,u+8,a/2),s.fill()}s.fillStyle="#8f8a45",s.beginPath(),s.moveTo(0,a/2-7),s.lineTo(r,a/2-1),s.lineTo(r,a/2+1),s.lineTo(0,a/2+7),s.fill()});Mc=yc(new et({map:i,alphaTest:.4,side:Tt,roughness:.75}),"uv.x*uv.x"),Mc.userData.depth=yc(new Ei({map:i,alphaTest:.4,depthPacking:wr,side:Tt}),"uv.x*uv.x");let e=Du=new bn(1,1,9,2),t=e.attributes.position;for(let s=0;s<t.count;s++){let r=t.getX(s)+.5,a=t.getY(s),o=1.05*r;t.setXYZ(s,2.6*Et(o)/1.05*1.02,2.6*((Jt(o)-1)*1.15+.28*r)-Ir(a)*.5*(.4+r*.5),a*1.25*(1-.15*r))}e.computeVertexNormals(),zp=new et({map:It(256,256,(s,r,a)=>{let o=On(3);s.fillStyle="#7a5a41",s.fillRect(0,0,r,a);for(let l=-1;l<9;l++)for(let c=0;c<7;c++){let u=c*r/6+(l%2?r/12:0),m=l*a/8;s.fillStyle=["#a27c57","#8a6546","#94704f"][en(o()*3)],s.beginPath(),s.moveTo(u-20,m+28),s.lineTo(u,m-4),s.lineTo(u+20,m+28),s.fill(),s.strokeStyle="#3f2c20",s.lineWidth=3,s.stroke()}}),roughness:.95}),kp=new et({color:"#b5622a",roughness:.6});let n=It(256,256,(s,r,a)=>{let o=On(12);s.clearRect(0,0,r,a);for(let l=0;l<150;l++){let c=20+o()*216,u=a-o()*215*Et(c/r*Ve)-4;s.save(),s.translate(c,u),s.rotate(o()*6),s.fillStyle=["#31542a","#47702f","#678a3a","#8fa54c"][en(o()*4)],s.beginPath(),s.ellipse(0,0,5+o()*6,13+o()*10,0,0,7),s.fill(),s.restore()}for(let l=0;l<26;l++)s.fillStyle=o()<.5?"#e6467a":"#ff8f9e",s.beginPath(),s.arc(40+o()*176,a-60-o()*110,6+o()*4,0,7),s.fill()});Eu=yc(new et({map:n,alphaTest:.45,side:Tt,roughness:.85}),"uv.y*.5"),Eu.userData.depth=yc(new Ei({map:n,alphaTest:.45,depthPacking:wr,side:Tt}),"uv.y*.5")}function wu(i,e,t,n,s=!0){if(!n.length)return;let r=new Yn(e,t,n.length);return n.forEach((a,o)=>r.setMatrixAt(o,a)),r.castShadow=s,r.receiveShadow=!0,t.userData.depth&&(r.customDepthMaterial=t.userData.depth),r.frustumCulled=!1,i.add(r),r}var Au=(i,e,t,n=0,s=0,r=0,a=1,o=a,l=a)=>new Xe().compose(new P(i,e,t),new Nt().setFromEuler(new ln(n,s,r,"YXZ")),new P(a,o,l));function Nu(i,e,t,n){Gy();let s=[],r=[],a=[],o=9,l=[];for(let[c,u,m=1]of e){let f=6.2*m,p=(n()-.5)*.9*m,d=(n()-.5)*.6*m,v=[];for(let y=0;y<=o;y++){let _=y/o;v.push(new P(c+p*_*_,f*_,u+d*_*_))}let h=new wa(new _r(v),o,.17,9),g=h.attributes.position,S=h.attributes.uv;for(let y=0;y<g.count;y++){let _=v[Op(o,en(y/10))],M=y/g.count,E=(1.25-.4*M+(M<.1?(.1-M)*6:0))*(.85+.15*m);g.setX(y,_.x+(g.getX(y)-_.x)*E),g.setZ(y,_.z+(g.getZ(y)-_.z)*E),S.setXY(y,S.getY(y)*1,S.getX(y)*f*.55)}h.computeVertexNormals(),l.push(h);let T=c+p,x=u+d,b=24;for(let y=0;y<b;y++){let _=y/b;s.push(Au(T,f-.05,x,0,y*2.4+n()*.4,.72-_*1.25+(n()-.5)*.16,(.92+n()*.26)*(.8+.2*m)))}for(let y=0;y<5;y++)r.push(Au(T+.42*Jt(y*1.26),f-.55-n()*.2,x+.42*Et(y*1.26),0,n()*3,0,.1,.24,.1))}for(let c of l){let u=new nt(c,zp);u.castShadow=u.receiveShadow=!0,i.add(u)}wu(i,Du,Mc,s),wu(i,new cn(1,8,6),kp,r);for(let[c,u,m=1,f=0]of t)for(let p=0;p<3;p++)a.push(Au(c+(n()-.5)*.2,f+.42*m,u+(n()-.5)*.2,0,p*1.05+n()*.5,0,1.25*m,.9*m,1));wu(i,new bn(1,1),Eu,a)}var Ip=["#f7ead2","#f1dcb8","#f9f1e2","#eac79c","#f3e2c8","#e8bf92"],Uu={};function ss(i,e,t="#ffe8bd",n=1024,s=192){let r=i+e+n;return Uu[r]??=(()=>{let a=new et({map:It(n,s,o=>{o.fillStyle=e,o.fillRect(0,0,n,s),o.fillStyle="#0002";for(let l=0;l<n;l+=22)o.fillRect(l,0,8,s);o.strokeStyle="#e8b35c",o.lineWidth=9,o.strokeRect(10,10,n-20,s-20),o.fillStyle=t,o.textAlign="center",o.textBaseline="middle",o.font="bold "+s*.56+"px rim,Arial",o.fillText(i,n/2,s*.52,n-150),o.fillStyle="#e8b35c";for(let l of[52,n-52]){o.beginPath();for(let c=0;c<16;c++){let u=c%2?13:24;o.lineTo(l+u*Jt(c*Ve/8),s/2+u*Et(c*Ve/8))}o.fill()}}),roughness:.55,emissive:"#fff",emissiveIntensity:1});return a.emissiveMap=a.map,a.onBeforeCompile=o=>{o.uniforms.uNight=Qa,o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
uniform float uNight;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance*=uNight*.75;`)},a})()}function Li(i,e,t,n,s,r,a={}){let o=a.d||4.6,l=a.col||Ip[en(r()*Ip.length)],c=a.adobe?O.adobe:O.plaster,u=Rc(),m=e+n/2,f=a.trim||"#fff8ea",p=a.band||["#b4714a","#8d5a45","#c98d57"][en(r()*3)];i.box(c,m,0,t-o/2,n,s,o,l,0,"#d9b68c"),i.box(c,m,0,t-o/2,n+.1,.55,o+.1,p),i.box(c,m,s-.42,t-o/2,n+.16,.16,o+.16,f);for(let[S,T,x,b]of[[m,t-.09,n,.18],[m,t-o+.09,n,.18],[e+.09,t-o/2,.18,o],[e+n-.09,t-o/2,.18,o]])i.box(c,S,s,T,x,.5,b,l);let d=vc(3,en(n/.85));for(let S=0;S<d;S++){let T=e+(S+.5)*n/d;i.box(c,T,s+.5,t-.09,n/d*.56,.24,.18,f),i.box(c,T,s+.74,t-.09,n/d*.26,.16,.18,f)}for(let S of[e+.13,e+n-.13])i.box(c,S,0,t+.04,.26,s+.2,.12,f);let v=(S,T,x,b,y,_=.05)=>{let M=Sc(S);i.box(c,T,x-.09,t+_/2,b+.26,y+.2,_+.06,f),i.quad(u,[T-b/2,x,t+_+.035],[T+b/2,x,t+_+.035],[T+b/2,x+y,t+_+.035],[T-b/2,x+y,t+_+.035],"#fff",M)},h=a.shop;if(h){let S=Sc(h==="kit"?"kit":"shop");i.box(O.paint,m,0,t+.03,n-.3,2.75,.12,Nr);let T=vc(1,Math.round((n-1.6)/2.3)),x=(n-1.7-.2*T)/T;for(let M=0;M<T;M++){let E=e+.35+M*(x+.2);i.quad(u,[E,.35,t+.11],[E+x,.35,t+.11],[E+x,2.35,t+.11],[E,2.35,t+.11],"#fff",S)}let b=Sc("door"),y=e+n-1.28;i.quad(u,[y,.02,t+.11],[y+1,.02,t+.11],[y+1,2.35,t+.11],[y,2.35,t+.11],"#fff",b);let _=ss(a.sign||"\u0633\u0648\u0642 \u0627\u0644\u0628\u0631\u064A\u0645\u064A",a.bg||"#1b5a60");i.box(O.paint,m,2.72,t+.1,n-.2,.86,.18,Nr),i.quad(_,[e+.2,2.78,t+.2],[e+n-.2,2.78,t+.2],[e+n-.2,3.52,t+.2],[e+.2,3.52,t+.2],"#fff",[0,0,1,1]),Vp(i,e+.15,t+.1,n-.3,2.66,a.awn||"#c94f37")}else a.door!==!1&&(v("door",e+n*.28,.02,1.25,2.35,.08),i.box(c,e+n*.28,0,t+.35,1.9,.14,.7,f));let g=vc(1,en(s/3.1));for(let S=0;S<g;S++){if(h&&S===0)continue;let T=vc(1,en(n/2.1));for(let x=0;x<T;x++){let b=e+(x+.5)*n/T;if(S===0&&!h&&a.door!==!1&&Ir(b-e-n*.28)<1.4)continue;let y=r()<.55?"arch":r()<.6?"lattice":"win";v(y,b,S*3.05+1,1.02,1.5),y==="win"&&r()<.6&&(i.box(O.paint,b+0,S*3.05+.38,t+.25,.86,.52,.34,"#e9e4d8"),i.cyl(O.paint,b-.12,S*3.05+.64,t+.43,.19,.19,.02,"#47515c",{rx:Ve/2,seg:16}))}}if(r()<.7){let S=e+.9+r()*(n-1.8),T=t-o*.6;for(let[x,b]of[[-.4,-.4],[.4,-.4],[-.4,.4],[.4,.4]])i.box(O.metal,S+x,s,T+b,.06,.9,.06,"#56606a");i.cyl(O.paint,S,s+.9,T,.58,.58,1.05,r()<.5?"#f5f1e6":"#d9c9a7",{seg:18}),i.cyl(O.paint,S,s+1.95,T,.58,.2,.2,"#cfc4ae",{seg:18})}if(r()<.55){let S=e+n-1,T=t-1.3;i.rod(O.metal,[S,s,T],[S,s+1,T],.035,"#8b939a"),i.geo(O.paint,new cn(.52,16,6,0,Lr,0,1),S,s+.72,T+.12,{col:"#e4e2da",rx:1.15,ry:.5})}}var Hy={};function Vp(i,e,t,n,s,r,a=1.05){let o=Hy[r]??=new et({map:It(256,64,(m,f,p)=>{for(let d=0;d<8;d++)m.fillStyle=d%2?"#fff1d4":r,m.fillRect(d*32,0,32,p);m.fillStyle="#0003",m.fillRect(0,0,f,5)}),roughness:.9,side:Tt,vertexColors:!0}),l=n/1.6;i.quad(o,[e,s-.42,t+a],[e+n,s-.42,t+a],[e+n,s,t],[e,s,t],"#fff",[0,.2,l,1]);let c=en(n/.4);for(let u=0;u<c;u++){let m=e+u*n/c,f=m+n/c;i.quad(o,[m+.02,s-.64,t+a],[f-.02,s-.64,t+a],[f,s-.42,t+a],[m,s-.42,t+a],u%2?"#efe3cc":"#e0d6c4",[u/c*l,0,(u+1)/c*l,.2])}for(let u of[e+.06,e+n-.06])i.rod(O.metal,[u,s-.95,t],[u,s-.42,t+a],.02,"#3b3f47")}function Gp(i,e,t,n=0){let s=Jt(n),r=Et(n),a=(o,l)=>[e+o*s+l*r,t-o*r+l*s];for(let o of[-.78,.78]){let[l,c]=a(o,0);i.box(O.metal,l,0,c,.07,.46,.48,"#343c49",n);let[u,m]=a(o,-.22);i.box(O.metal,u,.4,m,.07,.52,.05,"#343c49",n)}for(let o=0;o<4;o++){let[l,c]=a(0,-.2+o*.135);i.box(O.wood,l,.45,c,1.95,.045,.115,"#d28c55",n)}for(let o=0;o<3;o++){let[l,c]=a(0,-.25);i.box(O.wood,l,.58+o*.13,c,1.95,.105,.035,"#c67f49",n)}}function Tc(i,e,t,n=1.5,s=.62,r="#c9774f"){i.box(O.plaster,e,0,t,n,.46,s,r),i.box(O.plaster,e,.42,t,n+.1,.07,s+.1,"#f3dcb0"),i.box(O.sand,e,.44,t,n-.1,.06,s-.1,"#5d3c2b")}function Ru(i,e,t,n=1,s){i.cyl(O.metal,e,0,t,.16,.12,.4,"#2b3644"),i.cyl(O.metal,e,.4,t,.07,.05,4.4,"#2b3644"),i.rod(O.metal,[e,4.75,t],[e+n*.95,5,t],.04,"#2b3644"),i.box(O.metal,e+n*1.05,4.93,t,.62,.1,.26,"#2b3644"),i.box(O.glow,e+n*1.05,4.895,t,.52,.035,.2,"#ffe2a0"),s.push([e+n*1.05,4.85,t])}function Wy(i,e,t,n){i.cyl(O.pole,e,0,t,.2,.16,.6,"#33404f"),i.cyl(O.pole,e,.6,t,.11,.07,7.6,"#4a5868");let s=e<0?1:-1,r=t<0?1:-1;i.box(O.pole,e+s*.1,8.1,t,.14,.12,1.7,"#33404f");for(let a of[-.6,0,.6])i.box(O.pole,e+s*.22,7.95,t+a,.3,.42,.46,"#2a3441"),i.box(O.glow,e+s*.38,7.99,t+a,.03,.34,.38,"#fff4d6"),n.push([e+s*.45,8.15,t+a,1.5])}function bc(i,e,t,n,s){i.box(O.wood,e,0,t,.92,.62,.66,"#b5703f"),i.box(O.wood,e,.62,t,.98,.05,.72,"#dba066");for(let r=0;r<16;r++)i.geo(O.gloss,new cn(.085,8,6),e-.36+s()*.72,.7+s()*.05,t-.24+s()*.48,{col:n})}function Cu(i,e,t,n){i.cyl(O.metal,e,0,t,.03,.03,2.4,"#dcd6c8");for(let s=0;s<10;s++){let r=s*Lr/10,a=r+Lr/10;i.quad(O.cloth,[e+1.3*Jt(a),2.12,t+1.3*Et(a)],[e+1.3*Jt(r),2.12,t+1.3*Et(r)],[e,2.62,t],[e,2.62,t],s%2?"#fff0d0":n)}}function Pu(i,e,t){i.cyl(O.metal,e,0,t,.24,.05,.05,"#39424d"),i.cyl(O.metal,e,0,t,.035,.035,.72,"#39424d"),i.cyl(O.wood,e,.72,t,.42,.42,.04,"#d99a5c",{seg:22});for(let n of[-1,1]){i.cyl(O.wood,e+n*.72,.4,t+.1,.2,.2,.05,"#a5613a");for(let s=0;s<3;s++)i.rod(O.metal,[e+n*.72+.13*Jt(s*2.1),.4,t+.1+.13*Et(s*2.1)],[e+n*.72+.19*Jt(s*2.1),0,t+.1+.19*Et(s*2.1)],.014,"#39424d")}for(let[n,s]of[[-.14,.05],[.15,-.08]])i.cyl(O.gloss,e+n,.76,t+s,.035,.045,.1,"#fdf6e6",{seg:12}),i.cyl(O.gloss,e+n,.855,t+s,.04,.04,.004,"#9c5a30",{seg:12})}function Iu(i){let e=new ui,t=new Ht,n=new Yi;n.moveTo(-2.1,.42),n.lineTo(-2.12,.88),n.quadraticCurveTo(-2,1.02,-1.55,1.06),n.lineTo(-.95,1.52),n.quadraticCurveTo(.1,1.66,.75,1.5),n.lineTo(1.3,1.06),n.quadraticCurveTo(2.05,.98,2.12,.78),n.lineTo(2.12,.42),n.lineTo(-2.1,.42),e.geo(O.gloss,new Ms(n,{depth:1.6,bevelEnabled:!0,bevelSize:.07,bevelThickness:.09,bevelSegments:3}),0,0,-.8,{col:i});for(let s of[-.905,.905]){e.quad(O.gloss,s>0?[-1.28,1.08,s]:[1.02,1.08,s],s>0?[1.02,1.08,s]:[-1.28,1.08,s],s>0?[.66,1.42,s]:[-.86,1.42,s],s>0?[-.86,1.42,s]:[.66,1.42,s],"#182635");for(let r of[-1.32,1.32])e.cyl(O.paint,r,.34-.12,s*.95,.34,.34,.24,"#15181d",{rx:Ve/2,seg:18}),e.cyl(O.metal,r,.34-.13,s*1,.2,.2,.26,"#c2c8cd",{rx:Ve/2,seg:12})}e.quad(O.gloss,[1.36,1.1,.72],[1.36,1.1,-.72],[.86,1.5,-.62],[.86,1.5,.62],"#22364a"),e.quad(O.gloss,[-1.62,1.1,-.72],[-1.62,1.1,.72],[-1.06,1.5,.62],[-1.06,1.5,-.62],"#22364a");for(let s of[-.6,.6])e.box(O.glow,2.17,.68,s,.05,.14,.34,"#fff1c4"),e.box(O.glow,-2.15,.74,s,.05,.13,.3,"#ff4030");return e.finish(t),t}function Xy(i,e,t,n){let s="#d99d68",r="#e8b885";i.box(O.adobe,e,0,t-1.6,13,4.4,3.2,s);for(let o=0;o<16;o++)i.box(O.adobe,e-6.1+o*.82,4.4,t-.15,.5,.62,.3,r);for(let o of[-6.5,6.5]){i.cyl(O.adobe,e+o,0,t-1,2.35,1.95,6.2,s,{seg:28,uv:[13,6]}),i.cyl(O.adobe,e+o,6.2,t-1,2.1,2.1,.25,r,{seg:28,uv:[13,1]});for(let l=0;l<14;l++){let c=l*Lr/14;i.box(O.adobe,e+o+1.9*Jt(c),6.45,t-1+1.9*Et(c),.5,.62,.32,r,-c+Ve/2)}for(let l=0;l<5;l++){let c=.35+l*.6;i.box(O.paint,e+o+2.03*Jt(c),4.7,t-1+2.03*Et(c),.16,.75,.16,"#3a2620",-c+Ve/2)}i.rod(O.metal,[e+o,6.4,t-1],[e+o,9.2,t-1],.04,"#d8d4c8")}let a=Sc("door");i.box(O.adobe,e,0,t+.12,3.6,4.1,.35,r),i.quad(Rc(),[e-1.15,.02,t+.32],[e+1.15,.02,t+.32],[e+1.15,3.1,t+.32],[e-1.15,3.1,t+.32],"#fff",a);for(let o of[-4,-2.7,2.7,4])i.box(O.paint,e+o,2.4,t+.01,.2,.9,.06,"#3a2620")}var Hp=new Zi(.235,.0115,10,44),Lp,Dp;function Wp(i,e,t){let n=new Ht,s=new ui,r=e?"#123c63":["#1f6f72","#a24a3a","#2f6b50","#3a4a7c","#2b5a88","#6c426a"][t]||"#1f6f72",a=e?"#202b3b":"#33404e";s.box(O.paint,2.55,0,0,1.15,.95,1.05,r),s.box(O.metal,2.55,0,0,1.75,.12,1.3,"#1b2430"),s.box(O.paint,2.55,.5,0,1.16,.1,1.06,"#f2a64e"),s.box(O.paint,2.05,.95,0,.32,1.7,.44,r),s.rod(O.metal,[2.25,.9,0],[2.05,2.75,0],.13,a,14),s.rod(O.metal,[2.05,2.7,0],[.5,3.45,0],.1,a,12),s.rod(O.metal,[2.62,.9,0],[1.7,3.05,0],.055,a);for(let f of[-.42,.42])s.rod(O.metal,[1.1,3.16,0],[.5,3,f],.035,a),s.rod(O.metal,[1.1,3.3,0],[.5,3.8,f],.035,a);s.box(O.metal,.36,3,0,.2,.12,.18,"#d2491f"),s.box(O.paint,.5,2.86,0,.07,.07,1.84,r),s.finish(n);let o=n.children.slice();n.userData.fade=f=>{let p=n.userData.f??1,d=p+(f-p)*.16;if(!(Ir(d-p)<.002)){n.userData.f=d;for(let v of o){let h=v.userData.solid??=v.material,g=v.userData.ghost??=Object.assign(h.clone(),{transparent:!0,depthWrite:!1});g.opacity=d,v.material=d>.97?h:g}}},Lp??=new Aa({map:It(1024,600,(f,p,d)=>{f.clearRect(0,0,p,d),f.fillStyle="rgba(214,236,242,.30)",f.fillRect(0,0,p,d);let v=f.createLinearGradient(0,0,p,d);v.addColorStop(.2,"#fff0"),v.addColorStop(.3,"#ffffff55"),v.addColorStop(.42,"#fff0"),v.addColorStop(.5,"#ffffff30"),v.addColorStop(.56,"#fff0"),f.fillStyle=v,f.fillRect(0,0,p,d),f.strokeStyle="#fff",f.lineWidth=30,f.strokeRect(15,15,p-30,d-30),f.strokeStyle="#e0532c",f.lineWidth=17,f.strokeRect(p/2-168,d-300,336,254)}),transparent:!0,roughness:.08,metalness:0,side:Tt,envMapIntensity:1.5,depthWrite:!1});let l=new nt(new Ln(.035,1.06,1.82),Lp);l.position.set(.46,3.43,0),l.castShadow=!0,l.renderOrder=3,n.add(l);for(let[f,p,d,v]of[[2.9,0,.05,1.86],[3.96,0,.05,1.86],[3.43,-.91,1.1,.04],[3.43,.91,1.1,.04]]){let h=new nt(new Ln(.06,d,v),Jy());h.position.set(.46,f,p),n.add(h)}let c=new nt(Hp,Zy());c.rotation.x=Ve/2,c.scale.setScalar(.98),c.position.set(0,3.05,0),c.castShadow=!0,n.add(c),Dp??=[0,1].map(f=>{let p=new et({map:It(512,256,(d,v,h)=>{d.clearRect(0,0,v,h),d.strokeStyle="#fff",d.lineWidth=7,d.lineCap="round";for(let g=-4;g<16;g++)for(let S of[-1,1]){d.beginPath();for(let T=0;T<=16;T++){let x=T/16;d.lineTo((g+.5+S*x*2)*v/12,x*h)}d.stroke()}d.lineWidth=8,d.beginPath(),d.moveTo(0,h-4),d.lineTo(v,h-4),d.stroke()}),alphaTest:.35,side:Tt,roughness:.9,emissive:"#fff",emissiveIntensity:.08});return p.onBeforeCompile=d=>{d.uniforms.uN=Ec[f],d.uniforms.uT=Fs,d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
uniform float uN,uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float q=1.-uv.y;transformed.xz*=1.-.45*uN*q*(1.-q)*sin(q*6.+uT*14.);transformed.y-=q*uN*.20-uN*uN*.12*q*sin(uT*22.);transformed.x+=q*(.05*uN*sin(uT*17.)+.012*sin(uT*2.));`)},p});let u=new Zn(.228,.125,.44,24,8,!0),m=new nt(u,Dp[i>0?1:0]);return m.position.y=2.825,m.castShadow=!0,m.frustumCulled=!1,n.add(m),n.position.set(i*12.4,0,0),i<0&&(n.rotation.y=Ve),n}var qy,Yy,Zy=()=>qy??=new et({color:"#ee4b1c",roughness:.35,metalness:.35}),Jy=()=>Yy??=new et({color:"#e9edf0",roughness:.4,metalness:.5});function Xp(i,{paint:e,line:t,key:n}){i.strokeStyle=t,i.lineWidth=.06;let s=(r,a,o,l=0,c=Lr)=>{i.beginPath(),i.arc(r,a,o,l,c),i.stroke()};for(let r of[-1,1]){i.save(),i.scale(r,1),i.fillStyle=e,i.fillRect(8.2,-2.45,5.8,4.9),n&&n(i),i.strokeRect(8.2,-2.45,5.8,4.9);for(let o=0;o<4;o++)for(let l of[-1,1])i.beginPath(),i.moveTo(9.25+o*.94,l*2.45),i.lineTo(9.25+o*.94,l*2.72),i.stroke();s(8.2,0,1.8,Ve/2,Ve*1.5),i.setLineDash([.3,.26]),s(8.2,0,1.8,-Ve/2,Ve/2),i.setLineDash([]),s(12.4,0,1.25,Ve/2,Ve*1.5);let a=Math.asin(6.59/6.75);i.beginPath(),i.moveTo(14,6.59),i.lineTo(12.4-6.75*Jt(a),6.59),i.arc(12.4,0,6.75,Ve-a,Ve+a),i.lineTo(14,-6.59),i.stroke(),i.restore()}i.strokeRect(-14,-7.5,28,15),i.beginPath(),i.moveTo(0,-7.5),i.lineTo(0,7.5),i.stroke()}function Fu(i,e,t){i.fillStyle=t,i.beginPath(),i.arc(0,0,e,0,7),i.fill(),i.strokeStyle="#1b2634",i.lineWidth=e*.055,i.stroke(),i.beginPath(),i.moveTo(-e,0),i.lineTo(e,0),i.moveTo(0,-e),i.lineTo(0,e),i.stroke();for(let n of[-1,1])i.beginPath(),i.arc(n*e*1.35,0,e*.95,n>0?Ve*.72:-Ve*.28,n>0?Ve*1.28:Ve*.28),i.stroke()}var Lu=["\u062D\u0645\u0627\u0633\u0629","\u0633\u0648\u0642 \u0627\u0644\u0628\u0631\u064A\u0645\u064A","\u0627\u0644\u062E\u0636\u0631\u0627\u0621","\u0633\u0627\u062D\u0629 \u0627\u0644\u062E\u0646\u062F\u0642","\u0635\u0639\u0631\u0627\u0621","\u062D\u0627\u0631\u0629 \u0627\u0644\u0642\u0627\u0636\u064A"];function $y(i,{area:e,restored:t},n){let s=t?["#1f7a7e","#b4543f","#2f7a58","#3b4f8c","#2867a3","#70456e"][e]:"#8a9d97",r=t?["#e2653a","#2a7d85","#efa23f","#ee7040","#f0b040","#3f9b90"][e]:"#b98068",a=t?["#154c57","#5e2c2e","#1c4a3c","#26305a","#17406a","#43294a"][e]:"#71817e",o=30.1,l=17.1,c=n/o,u=Math.round(l*c),m=On(565),f=Dr(It(n,u,v=>{v.scale(c,c),v.translate(o/2,l/2),v.fillStyle=a,v.fillRect(-o/2,-l/2,o,l),v.fillStyle=s,v.fillRect(-14,-7.5,28,15),Xp(v,{paint:r,line:"#fff6de",key:h=>{h.save(),h.globalAlpha=.16,h.strokeStyle="#fff",h.lineWidth=.05;for(let g=0;g<6;g++)h.beginPath(),h.arc(14,0,1+g*1.1,Ve/2,Ve*1.5),h.stroke();h.restore()}}),v.fillStyle=a,v.beginPath(),v.arc(0,0,1.9,0,7),v.fill(),v.strokeStyle="#fff6de",v.stroke(),v.strokeStyle="#f3b25e",v.lineWidth=.035,v.beginPath(),v.arc(0,0,1.7,0,7),v.stroke(),v.fillStyle="#f6c274",v.beginPath();for(let h=0;h<16;h++){let g=h%2?1.02:1.55;v.lineTo(g*Jt(h*Ve/8),g*Et(h*Ve/8))}if(v.fill(),Fu(v,.9,r),t){v.fillStyle="#ffe0a0",v.textAlign="center",v.textBaseline="middle",v.save(),v.scale(.01,.01),v.font="bold 62px rim,Arial";for(let h of[-7.98,7.98])v.fillText(Lu[e]+"   \u25C6   \u0641\u0648\u0642 \u0627\u0644\u0633\u0644\u0629   \u25C6   "+Lu[e],0,h*100);v.restore();for(let h of[-7.98,7.98])for(let g of[-1,1])for(let S=0;S<9;S++){v.strokeStyle=S%3?"#ffffff50":"#ffb95e",v.lineWidth=.08;let T=g*(5.6+S*.85);v.beginPath(),v.moveTo(T,h-.22),v.lineTo(T+g*.22,h),v.lineTo(T,h+.22),v.stroke()}}for(let h=0;h<260;h++)v.strokeStyle=h%2?"#1a13241c":"#ffffff18",v.lineWidth=.012+m()*.02,v.beginPath(),v.arc((h%2?10:-10)+(m()-.5)*8,(m()-.5)*11,.2+m()*.5,m()*6,m()*2+6),v.stroke();for(let h=0;h<40;h++){let g=(m()-.5)*28,S=(m()-.5)*15,T=v.createRadialGradient(g,S,0,g,S,1.5+m()*3);T.addColorStop(0,h%2?"#ffffff12":"#0a102016"),T.addColorStop(1,"#0000"),v.fillStyle=T,v.fillRect(g-5,S-5,10,10)}v.fillStyle="#0e1a2420";for(let h=-15;h<=15;h+=.5)v.fillRect(h,-l/2,.012,l);for(let h=-8.5;h<=8.5;h+=.5)v.fillRect(-o/2,h,o,.012);for(let h=0;h<9e3;h++)v.fillStyle=m()<.5?"#00000014":"#ffffff14",v.fillRect((m()-.5)*o,(m()-.5)*l,.03,.03);if(!t){let h=(g,S,T,x,b)=>{for(let y=0;y<x;y++){let _=.08+m()*.16;T+=(m()-.5)*.95;let M=g+_*Jt(T),E=S+_*Et(T);for(let[R,N]of[[2.2,"#d8d2c030"],[1,"#20262ae0"]])v.strokeStyle=N,v.lineWidth=b*R*(1-y/x*.7),v.beginPath(),v.moveTo(g,S),v.lineTo(M,E),v.stroke();g=M,S=E,x>8&&m()<.14&&h(g,S,T+(m()<.5?-1:1)*(.6+m()*.6),en(x*.4),b*.6)}};v.lineCap="round";for(let g=0;g<15;g++)h((m()-.5)*27,(m()-.5)*14,m()*6.3,10+en(m()*16),.022+m()*.016)}if(!t)for(let h=0;h<30;h++){let g=(m()-.5)*28,S=(m()-.5)*15;v.save(),v.translate(g,S),v.scale(1,.6);let T=v.createRadialGradient(0,0,0,0,0,1.2);T.addColorStop(0,"#d9bd9430"),T.addColorStop(1,"#d9bd9400"),v.fillStyle=T,v.scale(2+m()*2,1),v.fillRect(-2,-2,4,4),v.restore()}})),p=qp(new et({map:f,roughness:.62,envMapIntensity:.9}),"wet"),d=new nt(new bn(o,l),p);return d.rotation.x=-Ve/2,d.position.y=.012,d.receiveShadow=!0,i.add(d),Di.push(p,d.geometry),d}var Cc={value:null},Ou={value:0},Pc={value:new ce(1,1)};function qp(i,e){return i.onBeforeCompile=t=>{t.uniforms.uMir=Cc,t.uniforms.uMOn=Ou,t.uniforms.uScr=Pc,t.uniforms.uWet=Ac,t.uniforms.uT=Fs,t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uMir;uniform float uMOn,uWet,uT;uniform vec2 uScr;float hh(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}`).replace("#include <roughnessmap_fragment>",e==="wood"?"float roughnessFactor=.24+.10*ns(vMapUv*90.);":"float pud=smoothstep(.46,.60,ns(vMapUv*vec2(11.,7.))*.7+ns(vMapUv*vec2(37.,23.))*.3)*uWet;float roughnessFactor=mix(roughness,.34,uWet);roughnessFactor=mix(roughnessFactor,.05,pud);diffuseColor.rgb*=1.-.38*uWet-.12*pud;").replace("#include <opaque_fragment>",`if(uMOn>.5){vec2 q=gl_FragCoord.xy/uScr;vec3 a=vec3(0.);float w=0.;for(int i=-2;i<=2;i++)for(int j=-1;j<=1;j++){vec2 o=vec2(float(j)*.0016,float(i)*.0032);vec4 t=texture2D(uMir,q+o);a+=t.rgb*t.a;w+=t.a;}w/=15.;a/=15.;float k=${e==="wood"?".40":"(.10+.75*pud)*uWet"};float fr=.35+.65*pow(1.-saturate(dot(normal,normalize(vViewPosition))),2.);outgoingLight=mix(outgoingLight,a/max(w,.001),w*k*fr*1.25);}
  #include <opaque_fragment>`)},i.customProgramCacheKey=()=>"refl"+e,i}function Ky(i,e){let s=e/36,r=Math.round(21*s),a=On(23425),o=Dr(It(e,r,u=>{u.scale(s,s),u.translate(36/2,21/2),u.fillStyle="#10304c",u.fillRect(-36/2,-21/2,36,21),u.save(),u.beginPath(),u.rect(-15.4,-8.9,30.8,17.8),u.clip();for(let m=-60;m<60;m++)for(let f=-9+a()*2;f<10;f++){u.fillStyle="hsl("+(28+a()*7)+" "+(52+a()*10)+"% "+(58+a()*13)+"%)",u.fillRect(f*2,m*.152,2,.152),u.fillStyle="#5b301a38",u.fillRect(f*2,m*.152,2,.01),u.fillRect(f*2,m*.152,.012,.152),u.fillStyle="#8a4f2618";for(let p=0;p<3;p++)u.fillRect(f*2+a(),m*.152+a()*.14,.3+a()*.9,.006)}u.restore(),u.fillStyle="#10304c";for(let[m,f,p,d]of[[-15.4,-8.9,30.8,1.4],[-15.4,7.5,30.8,1.4],[-15.4,-8.9,1.4,17.8],[14,-8.9,1.4,17.8]])u.fillRect(m,f,p,d);Xp(u,{paint:"#0e7c7b",line:"#fffaf0"}),u.fillStyle="#10304c",u.beginPath(),u.arc(0,0,1.85,0,7),u.fill(),u.strokeStyle="#fffaf0",u.lineWidth=.06,u.stroke(),u.strokeStyle="#f5a344",u.lineWidth=.05,u.beginPath(),u.arc(0,0,1.62,0,7),u.stroke(),Fu(u,1.05,"#ef8a3c"),u.save(),u.scale(.01,.01),u.textAlign="center",u.textBaseline="middle",u.fillStyle="#ffe6b5",u.font="bold 88px rim,Arial",u.fillText("\u062F\u0648\u0631\u064A \u0627\u0644\u062D\u0648\u0627\u064A\u0631    \u25C6    \u0627\u0644\u0628\u0631\u064A\u0645\u064A",0,822),u.font="900 84px Arial",u.fillText("B U R A I M I    H O O P S",0,-820);for(let m of[-1,1])u.save(),u.translate(m*1472,0),u.rotate(-m*Ve/2),u.font="900 92px Arial",u.fillText("ABOVE THE RIM",0,0),u.restore();u.restore()})),l=qp(new et({map:o,roughness:.3,envMapIntensity:.5}),"wood"),c=new nt(new bn(36,21),l);return c.rotation.x=-Ve/2,c.position.y=.012,c.receiveShadow=!0,i.add(c),Di.push(l,c.geometry),c}function Yp(i){i.traverse(e=>{e.isMesh&&!e.userData.keep&&([Du,Hp].includes(e.geometry)||e.geometry.dispose(),e.isInstancedMesh&&e.dispose())}),i.clear();for(let e of Di)e.dispose();Di.length=0}function Zp(i,e,t){let n=On(99+e.area*7),s=new ui,r=[],{area:a,culture:o,restored:l}=e,c={glow:r,cars:[]},u=["#e9c79a","#deb088","#d8c79a","#e2b98a","#d6c6ae","#dcb8a2"][a];s.quad(O.sand,[-90,-.05,60],[90,-.05,60],[90,-.05,-70],[-90,-.05,-70],"#efc794"),s.quad(O.paving,[-18.2,0,11.4],[18.2,0,11.4],[18.2,0,-11.9],[-18.2,0,-11.9],u),s.quad(O.herring,[-34,-.012,-10.2],[42,-.012,-10.2],[42,-.012,-13.2],[-34,-.012,-13.2],"#d9a67c");for(let[h,g,S,T]of[[-60,60,12.6,18.2],[-25,-19.4,-60,60],[19.2,24.6,-60,60]])s.quad(O.asphalt,[h,-.02+(S>0&&h<-50?.004:0),T],[g,-.02+(h<-50?.004:0),T],[g,-.02+(h<-50?.004:0),S],[h,-.02+(h<-50?.004:0),S],"#8c8d94");for(let h=-18;h<19;h++)h%2&&s.box(O.paint,h*2.4,-.03,15.4,1.3,.035,.12,"#f3e7cb");for(let h=-18;h<18;h++)s.box(O.paint,h+.5,0,11.55,.99,.15,.3,h%2?"#f0b23f":"#2c343f"),s.box(O.paint,18.3,0,h*.64+.3,.3,.15,.62,h%2?"#f0b23f":"#2c343f");c.floor=$y(i,e,t);let m=[[0,6.2,4.1,{shop:1,sign:"\u0643\u0631\u0643 \u0627\u0644\u062D\u0627\u0631\u0629",bg:"#1d4d5c",awn:"#d0503a"}],[6.5,6.9,4.4,{shop:1,sign:"\u0628\u0642\u0627\u0644\u0629 \u0627\u0644\u0648\u0627\u062D\u0629",bg:"#1c6a5a",awn:"#2f8d80"}],[13.7,5.4,7.4,a===1?{shop:"kit",sign:"\u0633\u0648\u0642 \u0627\u0644\u0628\u0631\u064A\u0645\u064A",bg:"#7a3038"}:{}]];for(let[h,g,S,T]of m)Li(s,h,-13.1,g,S,n,T);for(let h=0;h<4;h++)Li(s,20.5+h*5.8,-13.1,5.6,n()<.5?7.2:4.2,n,a===1?{shop:1,sign:["\u0639\u0637\u0648\u0631 \u0627\u0644\u0648\u0627\u062D\u0629","\u0630\u0647\u0628 \u0627\u0644\u0628\u0631\u064A\u0645\u064A","\u062A\u0648\u0627\u0628\u0644 \u0627\u0644\u0633\u0648\u0642","\u0645\u062E\u0628\u0632 \u0627\u0644\u0641\u062C\u0631"][h],bg:["#6b2f45","#7a5a24","#8a4326","#30505f"][h],awn:["#8e3b58","#c59336","#c25a2e","#3a7f86"][h]}:{});a===3?Xy(s,-7.6,-15.4,n):a!==2&&(Li(s,-6,-13.1,5.6,4.3,n,a===1?{shop:1,sign:"\u0633\u0648\u0642 \u0627\u0644\u0628\u0631\u064A\u0645\u064A",bg:"#8a3b2c"}:{}),s.box(O.plaster,-12.2,0,-12.8,12,1.7,.32,"#f0cf9c"),s.box(O.plaster,-12.2,1.7,-12.8,12.1,.12,.44,"#fff3da"));for(let h=-6;h<9;h++)Li(s,h*6.2-3,-23-n()*2,6,4.2+n()*5.2,n,{door:!1});for(let h=-5;h<9;h++)Li(s,h*7.6,-34-n()*4,7.2,5+n()*7,n,{door:!1});let f=new ui;for(let h=0;h<8;h++)Li(f,h*6.2-26,0,5.9,h<1?3.9:4+n()*4,n,{});let p=new Ht;f.finish(p),p.rotation.y=Ve/2,p.position.set(-26.5,0,0),p.updateMatrixWorld(),p.children.forEach(h=>h.matrixAutoUpdate=!1),i.add(p),a===3&&s.box(O.adobe,-17.5,0,-12.6,3,1.8,.5,"#d99d68");for(let h=-8;h<9;h+=4)Gp(s,h,10.5,Ve);for(let h of[-10.4,-6,-2,2,6,10.4])Tc(s,h,10.85);let d=[-10.4,-6,-2,2,6,10.4].flatMap(h=>[[h-.4,10.85,.8,.42],[h+.4,10.85,.75,.42]]);for(let[h,g]of[[-15.6,-8.8],[-15.6,9.2],[16.4,-9.2]])Wy(s,h,g,r);for(let h of[-9,9])Ru(s,h,-11.1,1,r);for(let h of[-1,1])for(let g=0;g<3;g++){let S=h*(4.2+g*3.6);s.rod(O.metal,[S-1.7,0,-9.2],[S-1.7,1.05,-9.2],.035,"#30404e"),s.rod(O.metal,[S+1.7,0,-9.2],[S+1.7,1.05,-9.2],.035,"#30404e");for(let T of[.35,.7,1.05])s.rod(O.metal,[S-1.7,T,-9.2],[S+1.7,T,-9.2],.022,"#30404e");if(o>=36){let T=[["\u062F\u0648\u0631\u064A \u0627\u0644\u062D\u0648\u0627\u064A\u0631","#c8482f"],["\u0641\u0648\u0642 \u0627\u0644\u0633\u0644\u0629","#15586a"],["\u0643\u0631\u0643 \u0627\u0644\u062D\u0627\u0631\u0629","#8a3a40"]][g];s.quad(ss(T[0],T[1]),[S-1.62,.1,-9.12],[S+1.62,.1,-9.12],[S+1.62,.98,-9.12],[S-1.62,.98,-9.12],"#fff",[0,0,1,1]),s.quad(ss(T[0],T[1]),[S+1.62,.1,-9.16],[S-1.62,.1,-9.16],[S-1.62,.98,-9.16],[S+1.62,.98,-9.16],"#fff",[0,0,1,1])}}for(let h of[1.3,4.9])Pu(s,h,-11.5);Cu(s,3.1,-11.4,"#d9603a");for(let h=0;h<5;h++)bc(s,7.2+h*1.12,-12.3,["#f2703c","#f5b93f","#8fae46","#cc3f33","#e0d04e"][h],n);if(a===1)for(let h=0;h<4;h++){let g=-6.5+h*3;Cu(s,-17.1,g,["#c9482f","#2f8d80","#d08a2c","#6b3a6d"][h]),bc(s,-17.3,g,["#cb4e39","#df9131","#749839","#f9c248"][h],n),bc(s,-16.5,g,["#f9c248","#749839","#cb4e39","#df9131"][h],n)}if(a===2)for(let h=-14;h<=14;h+=4)Tc(s,h,-10.4,2,.7,"#b98a5a"),d.push([h-.5,-10.4,1,.42],[h+.5,-10.4,1,.42]);if(o>=56){let h=["#fff0cf","#f0753c","#1f9f95"];for(let[g,S]of[[-15,-1],[1,15.2]]){let T=null;for(let x=0;x<=26;x++){let b=x/26,y=g+(S-g)*b,_=4.6-1.1*Et(b*Ve);T&&(s.rod(O.paint,T,[y,_,-10],.012,"#40332c",4),s.quad(O.cloth,[T[0]+.05,T[1]-.02,-10],[y-.05,_-.02,-10],[(y+T[0])/2,_-.4,-10],[(y+T[0])/2,_-.4,-10],h[x%3])),T=[y,_,-10]}for(let x of[g,S])s.cyl(O.wood,x,0,-10,.06,.05,4.7,"#8a5a38")}}for(let h=0;h<9;h++)d.push([-16.5+n()*2,-11.5+n()*.6,.9+n()*.5]);let v=[[-16.9,-5,.95],[-11,-11.2,1.05],[-4.6,-11.4,.9],[6.3,-11.9,1.25],[17.2,-6.6,1],[-17.2,5.2,.9],[19,-10.9,1.1],[25.6,-4,1],[25.8,6,.95],[-19,-10.4,1.15]];if(a===2)for(let h=0;h<16;h++)v.push([-17+h*1.15+n(),-13.5-n()*6,.85+n()*.6]);for(let h=0;h<8;h++)v.push([-17+h*5+n(),19.6+n()*1.5,.55]);for(let h=0;h<9;h++)v.push([-30+h*8+n()*3,-20-n()*1.2,1.2+n()*.4]);for(let[h,g]of v.slice(0,6))s.box(O.plaster,h,0,g,1.5,.34,1.5,"#c98058"),s.box(O.plaster,h,.3,g,1.6,.08,1.6,"#f5dcae"),d.push([h,g,.8,.3]);Nu(i,v,d,n),s.finish(i);for(let h of[-1,1])i.add(Wp(h,!1,a));for(let h=0;h<3;h++){let g=Iu(["#d9d4c6","#c4472f","#2f6273"][h]);i.add(g),c.cars.push({g,z:h%2?16.8:13.9,v:h%2?-5.4:5.8,o:h*25})}return c}function Jp(i,e,t){let n=On(311+e.area*13),s=new ui,r=[],{area:a,culture:o}=e,l=["#137973","#bd4937","#408661","#ad6236","#126687","#754556"][a],c=[["\u0628\u064A\u062A \u0633\u0627\u0644\u0645","\u0643\u0631\u0643 \u0627\u0644\u062D\u0627\u0631\u0629"],["\u0645\u062A\u062C\u0631 \u0627\u0644\u0641\u0631\u064A\u0642","\u0631\u0643\u0646 \u0627\u0644\u0634\u0627\u064A"],["\u0645\u062E\u0632\u0646 \u0627\u0644\u062A\u0645\u0631","\u062A\u062F\u0631\u064A\u0628 \u0627\u0644\u062A\u0645\u0631\u064A\u0631"],["\u0645\u0639\u0631\u0636 \u0627\u0644\u062D\u0627\u0631\u0629","\u0645\u0643\u062A\u0628 \u0627\u0644\u0641\u0639\u0627\u0644\u064A\u0627\u062A"],["\u0635\u0627\u0644\u0629 \u0635\u0639\u0631\u0627\u0621","\u0648\u0631\u0634\u0629 \u0627\u0644\u062F\u0631\u0627\u062C\u0627\u062A"],["\u0635\u0641 \u0627\u0644\u0646\u0634\u0627\u0637","\u0627\u0644\u0645\u0643\u062A\u0628\u0629"]][a];s.quad(O.sand,[-90,-.05,60],[90,-.05,60],[90,-.05,-70],[-90,-.05,-70],"#efc794"),s.quad(O.herring,[-46,0,7.7],[46,0,7.7],[46,0,-7.3],[-46,0,-7.3],["#f0d3ae","#e8bd9b","#e6d2a6","#ecc9a0","#ddd2bf","#ead0bb"][a]),s.quad(O.asphalt,[-60,-.02,16],[60,-.02,16],[60,-.02,9.4],[-60,-.02,9.4],"#8c8d94");let u=Dr(It(256,64,(x,b,y)=>{x.fillStyle=l,x.fillRect(0,0,b,y);for(let _=0;_<4;_++){let M=_*64+32;x.fillStyle="#ffdf9f",x.beginPath(),x.moveTo(M-26,32),x.lineTo(M,8),x.lineTo(M+26,32),x.lineTo(M,56),x.fill(),x.fillStyle=l,x.beginPath(),x.moveTo(M-13,32),x.lineTo(M,20),x.lineTo(M+13,32),x.lineTo(M,44),x.fill()}x.fillStyle="#fff2d0",x.fillRect(0,0,b,4),x.fillRect(0,y-4,b,4)})),m=new et({map:u,roughness:.45,vertexColors:!0});m.userData.cast=!1,Di.push(m);for(let x of[-2.3,2.3])s.quad(m,[-46,.012,x+.24],[46,.012,x+.24],[46,.012,x-.24],[-46,.012,x-.24],"#fff",[0,0,48,1]);let f=Dr(It(1024,1024,(x,b)=>{x.translate(b/2,b/2),x.fillStyle=l,x.beginPath(),x.arc(0,0,506,0,7),x.fill();for(let[y,_,M]of[[496,14,"#ffdf9f"],[440,5,"#fff2d0"],[300,5,"#ffdf9f"]])x.strokeStyle=M,x.lineWidth=_,x.beginPath(),x.arc(0,0,y,0,7),x.stroke();for(let y=0;y<24;y++)x.save(),x.rotate(y*Lr/24),x.fillStyle=y%2?"#ffdf9f":"#e88c4a",x.beginPath(),x.moveTo(0,-432),x.lineTo(34,-370),x.lineTo(0,-308),x.lineTo(-34,-370),x.fill(),x.restore();x.fillStyle="#fff3d2",x.textAlign="center",x.textBaseline="middle",x.font="bold 74px rim,Arial",x.fillText("\u0627\u0644\u0628\u0631\u064A\u0645\u064A",0,-100),x.font="bold 128px rim,Arial",x.fillText(Lu[a],0,45,520)})),p=new et({map:f,roughness:.5,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-2}),d=new nt(new mr(2.4,64),p);d.rotation.x=-Ve/2,d.position.y=.02,d.receiveShadow=!0,i.add(d),Di.push(p);let v=Rc(),h=-7.2;[-8,7].forEach((x,b)=>{let y=a===1&&!b,_=a===0&&!b,M=["#1a5d63","#7d352c"][b],E=11.4,R=x-E/2,N=[["#f8ecd6","#efc894"],["#f0d2a6","#f6e8cf"],["#f4e4c0","#e9c795"],["#e4b27d","#f3d9ae"],["#efe6d8","#dfcbb0"],["#f5e2cf","#e8c0a0"]][a][b],U=5.4+b*.9;s.box(a===3?O.adobe:O.plaster,x,0,h-2.6,E,U,5.2,N),s.box(O.plaster,x,0,h-2.6,E+.12,.6,5.32,"#b87850"),s.box(O.plaster,x,U-.6,h-2.6,E+.2,.16,5.4,"#fff7e6");for(let z=0;z<13;z++){let k=R+(z+.5)*E/13;s.box(O.plaster,k,U,h-.12,.52,.42,.24,"#fff7e6"),s.box(O.plaster,k,U+.42,h-.12,.26,.2,.24,"#fff7e6")}for(let z of[-E/2+.2,-1.75,1.75,E/2-.2])s.box(O.plaster,x+z,0,h+.1,.36,U-.6,.24,"#fff7e6");let L=new Yi;L.moveTo(-1.55,0),L.lineTo(-1.55,2.3),L.absarc(0,2.3,1.55,Ve,0,!0),L.lineTo(1.55,0),L.lineTo(1.12,0),L.lineTo(1.12,2.2),L.absarc(0,2.2,1.12,0,Ve,!1),L.lineTo(-1.12,0),s.geo(O.plaster,new Ms(L,{depth:.4,bevelEnabled:!1,curveSegments:20}),x,0,h,{col:"#ffe9c0"}),s.quad(v,[x-1.12,.02,h+.06],[x+1.12,.02,h+.06],[x+1.12,2.3,h+.06],[x-1.12,2.3,h+.06],"#fff",is.door);let B=new mr(1.12,20,0,Ve),V=B.attributes.uv;for(let z=0;z<V.count;z++)V.setXY(z,.75+V.getX(z)*.25,V.getY(z)*.5);s.geo(v,B,x,2.25,h+.06),s.box(O.plaster,x,0,h+.55,3.2,.12,.9,"#f1d3a0"),$p(s,c[b],M,x,U-1.55,h+.2,4.6,.95);for(let z of[-1,1]){let k=x+z*3.65;s.box(O.plaster,k,.55,h+.05,3.1,2.35,.22,"#fff7e6"),s.quad(v,[k-1.4,.7,h+.18],[k+1.4,.7,h+.18],[k+1.4,2.6,h+.18],[k-1.4,2.6,h+.18],"#fff",_?is.arch.map((X,q)=>X):y||a===4?is.kit:is.shop),Vp(s,k-1.65,h+.16,3.3,3.25,b?"#c94f37":l,1),Tc(s,k,h+.62,2.7,.55),s.rod(O.metal,[k+1.75*z,3,h],[k+1.75*z,3,h+.5],.02,Nr),s.geo(O.glow,new cn(.15,12,10),k+1.75*z,2.78,h+.5,{col:"#ffc66b",s:[1,1.4,1]}),r.push([k+1.75*z,2.78,h+.5,.6])}if(U>5)for(let z of[-3.65,3.65])s.quad(v,[x+z-.55,3.55,h+.02],[x+z+.55,3.55,h+.02],[x+z+.55,4.75,h+.02],[x+z-.55,4.75,h+.02],"#fff",is.lattice)});for(let[x,b,y]of[[-31.8,5.6,4.4],[-25.8,5.6,7.2],[-19.9,6,4.2],[-2.2,3.4,4],[12.9,6.2,7.1],[19.3,5.8,4.3],[25.3,6,6.8]])Li(s,x,h,b,y,n);for(let x=-6;x<8;x++)Li(s,x*6.4-3,-15-n()*2,6.1,6+n()*5,n,{door:!1});for(let x=-5;x<8;x++)Li(s,x*7.8,-27-n()*4,7.2,7+n()*7,n,{door:!1});for(let x of[-13.4,-1.4,13.4])Ru(s,x,-6.2,1,r);for(let x of[-11,0,11])Ru(s,x,7.5,1,r);for(let x=-12;x<=12;x+=6)Gp(s,x,7.35,Ve);let g=[];for(let x=-15;x<=15;x+=6)Tc(s,x,7.55,2.2),g.push([x-.6,7.55,.85,.42],[x+.6,7.55,.85,.42]);for(let x of[-8,7])for(let b of[-1,1])for(let y of[-.8,0,.8])g.push([x+b*3.65+y,h+.62,.7,.42]);s.box(O.plaster,0,0,8.4,92,.55,.3,"#eac08c"),s.box(O.plaster,0,.55,8.4,92,.08,.4,"#fff1d6"),Pu(s,2.4,-5.6),Pu(s,11.9,-5.2),Cu(s,11.9,-5.6,"#c94f37");for(let x=0;x<4;x++)bc(s,-3.6+x*1.05,-6.55,["#7c3b20","#a8622d","#f2b03e","#8fae46"][x],n);if(o>=16){for(let x=-10;x<11;x++)if(s.rod(O.paint,[x*4.4-2.2,5.5,-6.9],[x*4.4,5.2,8.2],.01,"#40332c",4),o>=16)for(let b=1;b<9;b++){let y=b/9;s.quad(O.cloth,[x*4.4-2.2+2.2*y,5.5-.3*y-.5*Et(y*Ve),-6.9+15.1*y-.17],[x*4.4-2.2+2.2*y,5.5-.3*y-.5*Et(y*Ve),-6.9+15.1*y+.17],[x*4.4-2.2+2.2*y,5.1-.3*y-.5*Et(y*Ve),-6.9+15.1*y],[x*4.4-2.2+2.2*y,5.1-.3*y-.5*Et(y*Ve),-6.9+15.1*y],["#fff0cf","#f0753c","#1f9f95"][b%3])}}let S=[[-14.2,-5.4,.95],[-2.9,-5.5,.8],[3.1,-6.3,1.1],[14.6,-5.5,1],[-20,6,.8],[19.4,6.4,.85]];for(let x=0;x<12;x++)S.push([-34+x*6.4+n()*2,17.5+n()*2,.5]);for(let x=0;x<8;x++)S.push([-28+x*8+n()*2,-13.2,1.35+n()*.3]);if(a===2)for(let x=0;x<9;x++)S.push([-30+x*7+n()*3,-13.6,1.2+n()*.5]);for(let[x,b]of S.slice(0,6))s.cyl(O.plaster,x,0,b,.85,.85,.38,"#c98058",{seg:20}),s.cyl(O.plaster,x,.36,b,.92,.92,.07,"#f5dcae",{seg:20}),g.push([x,b,.8,.34]);if(a===4){let x=Iu("#c4472f");x.position.set(17,0,-4.6),x.rotation.y=.3,i.add(x)}Nu(i,S,g,n),s.finish(i);let T=[];for(let x=0;x<2;x++){let b=Iu(["#e4dfd2","#2f6273"][x]);i.add(b),T.push({g:b,z:x?14.4:11.2,v:x?-5:5.6,o:x*30})}return{glow:r,cars:T}}function $p(i,e,t,n,s,r,a,o){i.box(O.wood,n,s-.05,r-.03,a+.16,o+.1,.12,"#6b4029"),i.quad(ss(e,t),[n-a/2,s,r+.05],[n+a/2,s,r+.05],[n+a/2,s+o,r+.05],[n-a/2,s+o,r+.05],"#fff",[0,0,1,1])}function Kp(i,e,t){let n=new ui,s=[],r=On(9),a={glow:[],cars:[],seats:s,floor:Ky(i,t)};n.box(O.paint,0,-.6,0,90,.58,70,"#0d1c2e");let o=["#14707a","#0f4a68","#d9683a","#205a80"],l=11,c=(f,p,d)=>{let v=Jt(f),h=Et(f),g=(x,b)=>[x*v+b*h,-x*h+b*v];for(let x=0;x<l;x++){let b=d+x*.88,y=.35+x*.46,[_,M]=g(0,-b);n.box(O.paint,_,-.05,M,p+x*1.2,y+.05,.9,"#28384d",f);let E=en((p+x*1.2)/.62);for(let R=0;R<E;R++){let N=(R-(E-1)/2)*.62;if(Ir(Ir(N)-p*.24)<.6)continue;let[U,L]=g(N,-b),B=o[(en((N+40)/6.4)+(x>>2))%4];n.box(O.paint,U,y,L,.5,.38,.42,B,f);let[V,z]=g(N,-b-.24);n.box(O.paint,V,y+.3,z,.5,.5,.07,B,f),x>0&&s.push([U,y+0,L,f])}}let[S,T]=g(0,-d-l*.88-.6);n.box(O.paint,S,0,T,p+16,16,.6,"#16253a",f);for(let x=-3;x<=3;x++){let[b,y]=g(x*p/6.4,-d-l*.88-.25),_=[["\u062D\u0645\u0627\u0633\u0629","#1f7a7e"],["\u0633\u0648\u0642 \u0627\u0644\u0628\u0631\u064A\u0645\u064A","#b4543f"],["\u0627\u0644\u062E\u0636\u0631\u0627\u0621","#2f7a58"],["\u0633\u0627\u062D\u0629 \u0627\u0644\u062E\u0646\u062F\u0642","#3b4f8c"],["\u0635\u0639\u0631\u0627\u0621","#2867a3"],["\u062D\u0627\u0631\u0629 \u0627\u0644\u0642\u0627\u0636\u064A","#70456e"],["\u0627\u0644\u0628\u0631\u064A\u0645\u064A","#c98d2f"]][x+3],M=(E,R)=>[b+E*v,R,y-E*h];n.quad(ss(_[0],_[1],"#fff3d4",512,384),M(-1.5,8.3),M(1.5,8.3),M(1.5,10.5),M(-1.5,10.5),"#fff",[0,0,1,1])}};c(0,33,11.6),c(Ve/2,19,17.6),c(-Ve/2,19,17.6);let u=Dr(It(2048,128,(f,p,d)=>{f.fillStyle="#071426",f.fillRect(0,0,p,d);let v=f.createLinearGradient(0,0,p,0);v.addColorStop(0,"#0c5a63"),v.addColorStop(.5,"#12304f"),v.addColorStop(1,"#0c5a63"),f.fillStyle=v,f.fillRect(0,10,p,d-20),f.textBaseline="middle",f.fillStyle="#8dfbe6",f.font="bold 80px rim,Arial",f.fillText("\u0641\u0648\u0642 \u0627\u0644\u0633\u0644\u0629",60,66),f.fillStyle="#ffb25e",f.font="italic 900 74px Arial",f.fillText("ABOVE THE RIM",440,68),f.fillStyle="#fff2cf",f.font="bold 78px rim,Arial",f.fillText("\u062F\u0648\u0631\u064A \u0627\u0644\u062D\u0648\u0627\u064A\u0631",1180,66),f.fillStyle="#8dfbe6",f.font="italic 900 74px Arial",f.fillText("BURAIMI",1660,68)})),m=new In({map:u,vertexColors:!0});m.userData.cast=!1,Di.push(m),a.led=u;for(let f=-1;f<=1;f++)n.box(O.paint,f*10.3,0,-9.95,10.1,1.02,.22,"#0a1626"),n.quad(m,[f*10.3-5,.08,-9.83],[f*10.3+5,.08,-9.83],[f*10.3+5,.96,-9.83],[f*10.3-5,.96,-9.83],"#d8d8d8",[0,0,1,1]);for(let f of[-1,1]){n.box(O.paint,f*16.6,0,0,.22,1.02,12,"#0a1626");let p=[f*16.48,.08,f*5.9],d=[f*16.48,.08,-f*5.9];n.quad(m,(f>0,d),p,[p[0],.96,p[2]],[d[0],.96,d[2]],"#d8d8d8",[0,0,1.2,1])}n.box(O.wood,0,0,-9.05,5.2,.78,.62,"#8a5636"),n.quad(ss("\u0637\u0627\u0648\u0644\u0629 \u0627\u0644\u062A\u062D\u0643\u064A\u0645","#103a58"),[-2.5,.06,-8.72],[2.5,.06,-8.72],[2.5,.7,-8.72],[-2.5,.7,-8.72],"#fff",[0,0,1,1]);for(let f of[-1,1])for(let p=0;p<7;p++){let d=f*(4+p*.75);n.box(O.paint,d,.42,-9.05,.56,.07,.5,f<0?"#13878a":"#b5423c"),n.box(O.paint,d,.5,-9.28,.56,.5,.06,f<0?"#13878a":"#b5423c");for(let v of[-.22,.22])n.rod(O.metal,[d+v,0,-8.85],[d+v,.44,-8.85],.016,"#c9ced2",5)}for(let f of[-9,9])n.box(O.paint,f,7.2,-20.2,9.4,4.3,.5,"#0b1626"),n.quad(m,[f-4.5,7.35,-19.9],[f+4.5,7.35,-19.9],[f+4.5,8.1,-19.9],[f-4.5,8.1,-19.9],"#fff",[0,0,.62,1]),n.quad(ss("\u0627\u0644\u0628\u0631\u064A\u0645\u064A  \u25C6  \u0627\u0644\u062D\u0648\u0627\u064A\u0631","#0e4f5c","#8dfbe6",1024,340),[f-4.5,8.2,-19.9],[f+4.5,8.2,-19.9],[f+4.5,11.3,-19.9],[f-4.5,11.3,-19.9],"#fff",[0,0,1,1]);n.finish(i);for(let f of[-1,1])i.add(Wp(f,!0,0));return a}var Np=[["\u0645\u062C\u0644\u0633 \u0627\u0644\u0628\u064A\u062A","#f3dcb4","#d9a673","#8f2f38","#efad52"],["\u0643\u0631\u0643 \u0627\u0644\u062D\u0627\u0631\u0629","#8fbfae","#d6b88c","#1b5a60","#ffb94d"],["\u0641\u0646\u0627\u064A\u0644 \u0627\u0644\u0641\u0631\u064A\u0642","#dbe5da","#b9c3c6","#193956","#ff6c3d"],["\u0634\u0627\u064A \u0639\u0644\u0649 \u0627\u0644\u062C\u0645\u0631","#f0cda2","#c98a5e","#863c35","#f6bc51"],["\u062A\u0645\u0648\u0631 \u0627\u0644\u0648\u0627\u062D\u0629","#e8cd90","#c39a68","#355f48","#b8cc68"],["\u0645\u0631\u0643\u0632 \u0627\u0644\u062A\u062F\u0631\u064A\u0628","#bcd0d4","#7c97a6","#1b4d69","#f4ac40"],["\u062D\u0635\u0646 \u0627\u0644\u062E\u0646\u062F\u0642","#eab87f","#cb925f","#72393a","#feb550"],["\u062F\u0648\u0631\u064A \u0627\u0644\u062D\u0648\u0627\u064A\u0631","#c8e0d6","#8bab9f","#1d524e","#e6af49"],["\u0635\u0627\u0644\u0629 \u0627\u0644\u0644\u064A\u0627\u0642\u0629","#b9c4d2","#6d7a92","#282d4a","#fa7750"],["\u062F\u0631\u0627\u062C\u0627\u062A \u0627\u0644\u0628\u0631\u064A\u0645\u064A","#e0cfb0","#a88468","#3d4651","#fba746"],["\u0641\u0635\u0644 \u0627\u0644\u0631\u064A\u0627\u0636\u0629","#efe6cb","#b3c6b2","#275d53","#cd8d37"],["\u0645\u0643\u062A\u0628\u0629 \u0627\u0644\u062D\u0627\u0631\u0629","#c0d8cb","#8aa49f","#5a3134","#ffbf64"]];function Qp(i,e){let t=e.room||0,[n,s,r,a,o]=Np[t]||Np[0],l=new ui,c=On(40+t),u=Rc(),m=[],f=[5,8].includes(t);l.box(O.paint,0,-.5,0,60,.1,60,"#13202f"),l.box(f?O.paint:O.plank,.1,-.25,-.1,13.6,.25,9.9,f?"#7d8a94":t===1||t===3?"#b98a62":"#c99a68",0,f?"#97a3ab":void 0),l.box(O.wood,.1,-.42,-.1,13.9,.2,10.2,"#6b4029"),l.box(t===6?O.adobe:O.plaster,.1,0,-5.12,13.8,3.7,.24,s),l.box(t===6?O.adobe:O.plaster,-6.82,0,-.1,.24,3.7,10,s);for(let[x,b,y]of[[0,.22,"#6b4029"],[1.02,.09,o],[3.52,.18,a]])l.box(O.wood,.1,x,-4.97,13.6,b,.08,y),l.box(O.wood,-6.68,x,-.1,.08,b,9.8,y);for(let x=0;x<3;x++){let b=-3.2+x*3;l.box(O.wood,-6.69,1.12,b,.14,1.96,1.75,"#7a4a30"),l.quad(u,[-6.6,1.2,b+.78],[-6.6,1.2,b-.78],[-6.6,3,b-.78],[-6.6,3,b+.78],"#fff",is.arch);for(let y of[-1,1])for(let _=0;_<3;_++)l.box(O.cloth,-6.52+.03*(_%2),.95,b+y*(.92+_*.09),.05,2.2,.1,_%2?a:o)}$p(l,n,a,0,2.72,-4.93,3.6,.68);for(let x of[-4.1,4.1])l.rod(O.metal,[x,3.7,-3.6],[x,3,-3.6],.012,Nr,5),l.geo(O.metal,new pa(.34,.3,20,1,!0),x,2.98,-3.6,{col:"#c8893d"}),l.geo(O.glow,new cn(.12,12,10),x,2.84,-3.6,{col:"#ffcf7a"}),m.push([x,2.8,-3.6,.9]);let p=Dr(It(1024,672,(x,b,y)=>{if(x.fillStyle=a,x.fillRect(0,0,b,y),f){x.strokeStyle="#fff3d8",x.lineWidth=10,x.strokeRect(20,20,b-40,y-40),x.beginPath(),x.moveTo(b/2,20),x.lineTo(b/2,y-20),x.stroke(),x.beginPath(),x.arc(b/2,y/2,130,0,7),x.stroke(),x.save(),x.translate(b/2,y/2),Fu(x,84,"#ea7a3c"),x.restore();return}for(let[M,E,R]of[[14,12,o],[34,5,"#fff0cf"],[86,7,o]])x.strokeStyle=R,x.lineWidth=E,x.strokeRect(M,M,b-2*M,y-2*M);let _=(M,E,R,N)=>{x.fillStyle=N,x.beginPath();for(let U=0;U<16;U++){let L=U%2?R*.55:R;x.lineTo(M+L*Jt(U*Ve/8),E+L*Et(U*Ve/8))}x.fill()};for(let M=62;M<b-40;M+=36)for(let E of[60,y-60])_(M,E,13,(M/36|0)%2?"#fff0cf":o);for(let M=62;M<y-40;M+=36)for(let E of[60,b-60])_(E,M,13,(M/36|0)%2?"#fff0cf":o);for(let M=0;M<3;M++){let E=b*(.25+.25*M);_(E,y/2,132,o),_(E,y/2,116,"#1b2738"),_(E,y/2,84,"#fff0cf"),_(E,y/2,62,a),_(E,y/2,34,o)}for(let M=130;M<b-100;M+=48)for(let E=130;E<y-100;E+=48)Ir(E-y/2)>130&&_(M,E,12,"#ffffff30");for(let M=0;M<9e3;M++)x.fillStyle=M%2?"#0000000e":"#ffffff0c",x.fillRect(c()*b,c()*y,3,2)})),d=new et({map:p,roughness:f?.35:.97}),v=new nt(new Ln(8.6,.03,5.6),d);v.position.y=.012,v.receiveShadow=!0,i.add(v),Di.push(d);let h=["#af453e","#efad52","#236176","#338b85","#fff0cc","#c06749","#81c5ae"],g=()=>h[en(c()*7)];for(let x=0;x<6;x++){let b=-3.9+x*1.3;if(b>3.4)break;l.box(O.wood,-6.15,0,b,.86,.24,1.24,"#7a4a30"),l.box(O.cloth,-6.13,.24,b,.84,.2,1.22,a),l.box(O.cloth,-6.5,.44,b,.18,.52,1.2,o),l.box(O.cloth,-6.36,.46,b,.14,.36,.5,x%2?"#fff0cf":a)}let S=(x,b,y)=>{l.box(O.wood,x,0,-4.8,b,2.5,.06,"#6b4029");for(let _ of[-b/2,b/2])l.box(O.wood,x+_,0,-4.62,.07,2.5,.42,"#7d4c31");for(let _=0;_<4;_++){let M=.1+_*.62;l.box(O.wood,x,M,-4.62,b,.05,.42,"#8f5a3a"),y(M+.05,_)}},T=(x,b)=>{l.box(O.wood,x,0,-4.25,b,.88,.75,"#8a5636");for(let y=0;y<en(b/.8);y++)l.box(O.wood,x-b/2+.45+y*.8,.14,-3.86,.62,.6,.03,a);l.box(O.gloss,x,.88,-4.22,b+.12,.06,.88,"#f0dcb8")};for(let x=0;x<3;x++){let b=-4+x*4;if(t===0){for(let _=0;_<4;_++){let M=b-1.35+_*.9;l.box(O.wood,M,0,-4.45,.88,.24,.8,"#7a4a30"),l.box(O.cloth,M,.24,-4.42,.86,.2,.78,a),l.box(O.cloth,M,.44,-4.8,.84,.5,.16,o),l.box(O.cloth,M,.46,-4.66,.46,.34,.14,_%2?"#fff0cf":a,.1)}let y=["\u0627\u0644\u0648\u0627\u062D\u0629","\u0627\u0644\u0628\u0631\u064A\u0645\u064A","\u0627\u0644\u062E\u0646\u062F\u0642"][x];x!==1&&Up(l,b,1.35,y,x)}else if(t===1||t===3)if(x===1){T(b,3.7);for(let y=0;y<3;y++)l.cyl(O.gloss,b-1.2+y*.6,.94,-4.2,.16,.12,.26,["#c8893d","#d9d4c8","#b4632e"][y],{seg:18}),l.geo(O.gloss,new cn(.13,14,10),b-1.2+y*.6,1.24,-4.2,{col:["#c8893d","#d9d4c8","#b4632e"][y]}),l.rod(O.gloss,[b-1.08+y*.6,1.08,-4.1],[b-.92+y*.6,1.26,-4],.018,"#c8893d",6);for(let y=0;y<8;y++)l.cyl(O.gloss,b+.6+y%4*.18,.94,-4.35+en(y/4)*.2,.045,.06,.11,"#fdf6e6",{seg:12})}else S(b,3.4,y=>{for(let _=0;_<11;_++){let M=g();c()<.6?l.cyl(O.gloss,b-1.45+_*.29,y,-4.6,.09,.09,.24+c()*.14,M,{seg:12}):l.box(O.paint,b-1.45+_*.29,y,-4.6,.2,.3+c()*.1,.22,M)}});else if(t===2){l.rod(O.metal,[b-1.7,2.35,-4.55],[b+1.7,2.35,-4.55],.025,"#c9ced2");for(let y=0;y<5;y++)e1(l,b-1.35+y*.68,1.95,-4.55,h[(y+x)%7],[7,11,23,8,4,3,10][(y+x*2)%7]);l.box(O.wood,b,0,-4.4,3.4,.5,.6,"#8a5636");for(let y=0;y<5;y++)l.box(O.cloth,b-1.3+y*.65,.5,-4.4,.5,.12+c()*.16,.42,g())}else if(t===4)S(b,3.4,(y,_)=>{for(let M=0;M<5;M++){let E=b-1.3+M*.65;l.cyl(O.wood,E,y,-4.6,.2,.26,.2,"#c08a55",{seg:14});for(let R=0;R<7;R++)l.geo(O.gloss,new cn(.055,7,5),E+(c()-.5)*.3,y+.23,-4.6+(c()-.5)*.26,{col:["#6b2f1b","#a45a26","#3d1d14","#d39a3a"][(M+_)%4],s:[1.3,.8,.8]})}});else if(t===11||t===10&&x!==1)S(b,3.4,y=>{for(let _=-1.6;_<1.5;){let M=.05+c()*.07,E=.32+c()*.18;l.box(O.paint,b+_,y,-4.62,M,E,.28,g()),_+=M+.012}});else if(t===5||t===8){l.box(O.metal,b,.1,-4.5,3.2,.06,.5,"#2c3645"),l.box(O.metal,b,.75,-4.5,3.2,.06,.5,"#2c3645");for(let y of[-1.6,1.6])l.box(O.metal,b+y,0,-4.5,.08,1.1,.5,"#2c3645");for(let y=0;y<2;y++)for(let _=0;_<6;_++)if(t===5)l.geo(O.paint,new cn(.12,14,10),b-1.3+_*.52,.28+y*.65,-4.5,{col:"#e0702f"});else{l.rod(O.metal,[b-1.4+_*.52,.27+y*.65,-4.66],[b-1.4+_*.52,.27+y*.65,-4.34],.02,"#cfd4d8",6);for(let M of[-.13,.13])l.cyl(O.paint,b-1.4+_*.52,.27+y*.65-.04,-4.5+M,.1,.1,.08,"#1d232c",{rx:Ve/2,seg:12})}if(t===8){l.box(O.wood,b,1.3,-4.95,3.4,1.75,.05,"#6b4029");let y=new nt(new bn(3.2,1.6),jy());y.position.set(b,2.18,-4.9),y.userData.keep=1,i.add(y)}else Up(l,b,1.5,["01","02","03"][x],x)}else if(t===9)Fp(l,b,-4.3,h[x*2]),Fp(l,b,-4.86,h[x+1],1.35);else{l.box(O.wood,b,1.15,-4.94,3.4,1.5,.06,"#7a4a30"),l.quad(ss(["\u0627\u0644\u062F\u0641\u0627\u0639","\u062E\u0637\u0629 \u0627\u0644\u0644\u0639\u0628","\u0627\u0644\u0647\u062C\u0648\u0645"][x],t===7?"#a8713f":"#234f47","#fff3d4",1024,448),[b-1.6,1.22,-4.9],[b+1.6,1.22,-4.9],[b+1.6,2.58,-4.9],[b-1.6,2.58,-4.9],"#fff",[0,0,1,1]),T(b,3.3);for(let y=0;y<4;y++)l.box(O.paint,b-1.2+y*.7,.94,-4.2,.34,.04+c()*.16,.26,g(),c()*.6)}}for(let[x,b]of[[-6.1,3.9],[6.4,-4.3]])l.cyl(O.plaster,x,0,b,.24,.34,.5,"#c96f45",{seg:18}),l.cyl(O.plaster,x,.46,b,.36,.36,.07,"#f0c98c",{seg:18});if(Nu(i,[],[[-6.1,3.9,1.3,.5],[6.4,-4.3,1.3,.5]],c),l.box(O.cloth,0,0,4.1,1.9,.03,.95,"#1b2f45"),l.box(O.wood,0,-.42,5.2,2.3,.18,.7,"#8a5636"),[0,1,3].includes(t)){l.cyl(O.wood,2.9,0,1.7,.5,.62,.34,"#7a4a30",{seg:24}),l.cyl(O.gloss,2.9,.34,1.7,.5,.5,.03,"#c8893d",{seg:24}),l.cyl(O.gloss,2.9,.37,1.7,.09,.05,.26,"#d6a14c");for(let x=0;x<4;x++)l.cyl(O.gloss,2.9+.28*Jt(x*1.6),.37,1.7+.28*Et(x*1.6),.03,.045,.07,"#fdf6e6",{seg:10})}return l.finish(i),{glow:m,cars:[]}}var Qy,jy=()=>Qy??=new et({color:"#b9cbd4",roughness:.05,metalness:.95});function Up(i,e,t,n,s){i.box(O.wood,e,t,-4.94,2.5,1.25,.07,"#6b4029");let r=Uu["pic"+n]??=new et({map:It(512,256,(a,o,l)=>{let c=a.createLinearGradient(0,0,0,l);c.addColorStop(0,"#5aa6b8"),c.addColorStop(.65,"#ffd493"),a.fillStyle=c,a.fillRect(0,0,o,l),a.fillStyle="#fff3c4",a.beginPath(),a.arc(o*.7,l*.42,26,0,7),a.fill();for(let[u,m]of[[.5,"#b8745a"],[.66,"#8d4d49"]]){a.fillStyle=m,a.beginPath(),a.moveTo(0,l);for(let f=0;f<=16;f++)a.lineTo(f*o/16,l*(u+.12*Et(f*1.7+u*9+s)));a.lineTo(o,l),a.fill()}a.fillStyle="#3c2b2c";for(let u=0;u<14;u++)a.fillRect(u*38,l*.82-u*37%30,32,l);a.fillStyle="#fff3d4",a.font="bold 46px rim,Arial",a.textAlign="center",a.fillText(n,o/2,l*.95)}),roughness:.6});i.quad(r,[e-1.16,t+.08,-4.9],[e+1.16,t+.08,-4.9],[e+1.16,t+1.17,-4.9],[e-1.16,t+1.17,-4.9],"#fff",[0,0,1,1])}function e1(i,e,t,n,s,r){let a=new Yi;a.moveTo(-.1,.3),a.lineTo(-.2,.26),a.lineTo(-.17,.1),a.lineTo(-.24,0),a.lineTo(-.23,-.42),a.lineTo(.23,-.42),a.lineTo(.24,0),a.lineTo(.17,.1),a.lineTo(.2,.26),a.lineTo(.1,.3),a.quadraticCurveTo(0,.14,-.1,.3),i.geo(O.cloth,new Ms(a,{depth:.07,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:2}),e,t,n,{col:s});let o="n"+r,l=Uu[o]??=new et({map:It(128,128,c=>{c.clearRect(0,0,128,128),c.fillStyle="#fff",c.strokeStyle="#13243a",c.lineWidth=10,c.font="900 92px Arial",c.textAlign="center",c.textBaseline="middle",c.strokeText(r,64,68),c.fillText(r,64,68)}),transparent:!0,roughness:.8});i.quad(l,[e-.15,t-.24,n+.1],[e+.15,t-.24,n+.1],[e+.15,t+.06,n+.1],[e-.15,t+.06,n+.1],"#fff",[0,0,1,1]),i.rod(O.metal,[e,t+.28,n+.03],[e,t+.4,n],.008,"#c9ced2",4)}function Fp(i,e,t,n,s=0){for(let a of[-.52,.52]){i.geo(O.paint,new Zi(.33,.022,8,30),e+a,s+.35,t,{col:"#1a1f27"});for(let o=0;o<6;o++){let l=o*Ve/6;i.rod(O.metal,[e+a-.31*Jt(l),s+.35-.31*Et(l),t],[e+a+.31*Jt(l),s+.35+.31*Et(l),t],.004,"#ccd2d6",3)}}let r=(a,o,l,c,u=.018)=>i.rod(O.gloss,[e+a,s+o,t],[e+l,s+c,t],u,n);r(-.52,.35,-.16,.78),r(-.16,.78,.36,.8),r(.36,.8,-.05,.34),r(-.05,.34,-.16,.78),r(-.52,.35,-.05,.34),r(.52,.35,.33,.95),i.rod(O.paint,[e+.33,s+.95,t-.24],[e+.33,s+.95,t+.24],.016,Nr),i.box(O.paint,e-.18,s+.86,t,.26,.05,.14,Nr)}var{sin:Os,cos:Ic,PI:jp,max:t1,min:Ob}=Math,fi=i=>new Ue(i),n1={day:{top:"#2f7fc4",mid:"#8cc4e2",low:"#f3e3c4",sun:"#fff3dc",si:3.6,env:.85,hemi:.6,ground:"#d9ab78",fog:"#e9d6b8",m:["#b9a294","#a08373"],exp:1.08},dusk:{top:"#33649f",mid:"#e7a47c",low:"#ffd79a",sun:"#ffcf9c",si:4,env:.95,hemi:.7,ground:"#d79a68",fog:"#f0b98a",m:["#b0798a","#8a5a6b"],exp:1.18},night:{top:"#070f26",mid:"#1b2b52",low:"#5a4a6a",sun:"#ffe6bf",si:1.55,env:.5,hemi:.5,ground:"#2f2b40",fog:"#2a2f4e",m:["#2b3052","#1f2442"],exp:1.02}},i1=i=>{if(i>=19||i<5)return new P(-.62,.78,-.3).normalize();let t=(i-12)*jp/14;return new P(-Os(t)*.95-.12,t1(.4,Ic(t)*1.05),.5-.3*Math.abs(Os(t))).normalize()},Lc=class{constructor(e){this.u={top:{value:fi("#000")},mid:{value:fi("#000")},low:{value:fi("#000")},gnd:{value:fi("#000")},sun:{value:new P(0,1,0)},sc:{value:fi("#fff")},cl:{value:.5},st:{value:0},t:{value:0}};let t=new jt({uniforms:this.u,side:qt,depthWrite:!1,fog:!1,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w*.99999;}",fragmentShader:`varying vec3 d;uniform vec3 top,mid,low,gnd,sun,sc;uniform float cl,st,t;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){float a=0.,k=.5;for(int i=0;i<5;i++){a+=k*n(p);p=p*2.03+7.;k*=.5;}return a;}
void main(){vec3 v=normalize(d);float y=v.y;vec3 c=mix(low,mid,smoothstep(-.01,.20,y));c=mix(c,top,smoothstep(.12,.72,y));
 float s=max(dot(v,sun),0.);c+=sc*(pow(s,900.)*6.*(1.-st)+pow(s,24.)*.28+pow(s,5.)*.13)*(1.-.8*st);
 if(y>.01){vec2 p=v.xz/(y+.16)*1.2+vec2(t*.006,0.);float q=fb(p),w=fb(p+sun.xz*.16);float a=smoothstep(.62-cl*.38,.92-cl*.24,q)*smoothstep(.01,.2,y);vec3 k=mix(mix(low,vec3(1.),.6),mix(mid,top,.35)*.75,clamp((w-q)*3.+q-.2,0.,1.));k=mix(k,mix(mid,top,.5)*1.3,st);c=mix(c,k,a*(.9-.55*st));}
 if(st>.01&&y>.02){vec2 g=floor(v.xz/(y+.35)*150.);float r=h(g);c+=vec3(.9,.95,1.)*step(.9965,r)*st*(.5+.5*sin(t*2.+r*900.))*smoothstep(.02,.3,y);}
 c=mix(gnd,c,smoothstep(-.03,.0,y));gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`});this.dome=new nt(new cn(400,48,24),t),this.dome.frustumCulled=!1,this.dome.renderOrder=-10,this.group=new Ht,this.group.add(this.dome),e.add(this.group),this.range=[0,1].map(n=>{let s=On(71+n*9),r=[330,250][n],a=220,o=[],l=[],c=[],u=p=>{let d=0,v=1;for(let[h,g]of[[3,1],[7,.55],[13,.34],[29,.17],[61,.09]])d+=g*Math.abs(Os(p*h+n*2.3+h*.7))*v;return d};for(let p=0;p<=a;p++){let d=p/a*jp*2,v=(n?14:27)*u(d)*(.8+.3*Os(d*2+n))+3;o.push(r*Ic(d),-6,r*Os(d),r*Ic(d),v*.55,r*Os(d),r*Ic(d),v,r*Os(d));let h=.86+s()*.22;if(l.push(.98,.98,.98,h,h,h,h*1.06,h*1.04,h),p<a){let g=p*3;c.push(g,g+1,g+3,g+1,g+4,g+3,g+1,g+2,g+4,g+2,g+5,g+4)}}let m=new _t;m.setAttribute("position",new Ye(o,3)),m.setAttribute("color",new Ye(l,3)),m.setIndex(c);let f=new nt(m,new In({vertexColors:!0,side:Tt,fog:!1}));return f.frustumCulled=!1,this.group.add(f),f})}set(e,t){let n=e>=19||e<5,s={...n1[n?"night":e>=16||e<8?"dusk":"day"]},r=this.u,a=[0,.55,.35,.8][t]||0,o=fi(n?"#2a3048":"#a9aeb2"),l=(c,u)=>fi(c).lerp(t===2?fi(n?"#4a3b3c":"#e2b27a"):o,u);return r.top.value=l(s.top,a),r.mid.value=l(s.mid,a*.9),r.low.value=l(s.low,a*.7),r.gnd.value=fi(s.ground),r.sun.value.copy(i1(e)),r.sc.value=fi(s.sun).multiplyScalar(1-a),r.cl.value=[.42,.85,.5,1][t],r.st.value=n?1-a:0,this.range.forEach((c,u)=>{c.material.color.copy(l(s.m[u],a*.8)).lerp(r.low.value,u?.12:.38)}),{...s,night:n,fogC:l(s.fog,a*.7),si:s.si*(n?1:[1,.55,.72,.38][t]),dir:r.sun.value,env:s.env*[1,1.12,1.05,1][t]}}};var{sin:as,cos:Bs,tan:em,atan2:Hb,hypot:rm,PI:ei,max:Nc,min:hs,abs:ku,floor:Qn}=Math,io=(i,e=0,t=1)=>hs(t,Nc(e,i)),s1=i=>(i=io(i),i*i*(3-2*i)),Br={on:!1,scale:1.1},dt,xt,tn,Ui,Rt,jn,Kn,am,An,En,pi,Ut,Oi,Fi,Vs,cs,zs,Or,os,Bi,ks,no,Uc,Vu,ja,di,mi={},Gu="",Dc="",r1=0,nn=2,Bn=1,gi=1,Ni=1,_i,a1=(i,e)=>[(22*i+24*e)/1192,(40*e-13*i)/1192];async function o1(i,e){di=i,dt=new dc({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance"}),dt.shadowMap.enabled=!0,dt.shadowMap.type=ws,dt.toneMapping=br,dt.setClearColor(0,0),await Promise.all([Tp(e),Bp(e.env)]),xt=new wi,xt.fog=new sa("#fff",40,230),tn=new Kt(26,1,.4,700),Ui=new Lc(xt),Vu=new Er(dt),Uc=Vu.fromScene(new gc,.04).texture,Kn=new Ca("#fff","#a87",.4),Rt=new Qi("#fff",3),Rt.castShadow=!0,Rt.shadow.bias=-4e-4,Rt.shadow.normalBias=.03,jn=new Qi("#9fc6ff",.5),xt.add(Kn,Rt,Rt.target,jn,jn.target),am=[0,1].map(s=>{let r=new Ia("#ffe9bd",0,46,.95,.85,1.1);return r.position.set(s?15.6:-15.6,8.2,8.8),r.target.position.set(s?6:-6,0,0),xt.add(r,r.target),r.visible=!1,r}),An=new Ht,En=new Ht,pi=new Ht,xt.add(An,En,pi),Ut=new nt(new cn(.121,32,22),new et({map:Hu(),roughness:.62,envMapIntensity:.8})),Ut.castShadow=!0,En.add(Ut);let t=It(128,128,(s,r)=>{let a=s.createRadialGradient(64,64,2,64,64,63);a.addColorStop(0,"#fff"),a.addColorStop(.35,"#ffffff90"),a.addColorStop(1,"#fff0"),s.fillStyle=a,s.fillRect(0,0,r,r)}),n=new bn(1,1);n.rotateX(-ei/2),Oi=new Yn(n,new In({map:t,color:"#0a0f1c",transparent:!0,opacity:.62,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}),64),Oi.frustumCulled=!1,Oi.renderOrder=1,pi.add(Oi),Fi=new pr(new _t,new dr({map:t,size:1.9,transparent:!0,blending:Es,depthWrite:!1,color:"#ffd28a",fog:!1})),Fi.frustumCulled=!1,pi.add(Fi),Vs=new Yn(n,new In({map:t,color:"#ffb55e",transparent:!0,opacity:.34,blending:Es,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),40),Vs.frustumCulled=!1,pi.add(Vs),cs=new nt(n,new jt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,uniforms:{e:{value:-1},t:{value:0},col:{value:new Ue("#54ffd8")},pw:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform float e,t,pw;uniform vec3 col;float b(float r,float a,float w){float f=fwidth(r)*1.2;return smoothstep(a-w-f,a-w,r)*(1.-smoothstep(a+w,a+w+f,r));}void main(){float r=length(u),g=atan(u.x,u.y)/6.2832+.5;float k=b(r,.62,.028);vec3 c=col;float q=e<0.?0.:b(r,.78,.022)*(g<e?1.:.22);float p=pw*b(r,.92,.03)*(.5+.5*sin(g*50.+t*9.));float glow=.16*(1.-smoothstep(.1,.62,r));c=mix(c,vec3(1.,.72,.25),p/(k+q+p+.001));gl_FragColor=vec4(c,clamp(k*.95+q*.8+p+glow,0.,1.));}"})),cs.scale.setScalar(1.75),cs.renderOrder=2,pi.add(cs),l1(),c1(n),di.addEventListener("webglcontextlost",s=>{s.preventDefault(),Br.on=!1,di.style.display="none"}),Br.on=!0}var Hu=(i="#d9682b",e="#1c1512",t=!0)=>It(1024,512,(n,s,r)=>{n.fillStyle=i,n.fillRect(0,0,s,r);for(let o=0;o<15e3;o++){let l=o*769.13%s,c=(o*331.7+o*o*.013)%r;n.fillStyle=o%2?t?"#8e35121f":"#0000001c":t?"#ffb06a2e":"#ffffff1c",n.fillRect(l,c,3,3)}n.strokeStyle=e,n.lineWidth=11;let a=o=>{n.beginPath();for(let l=0;l<=128;l++)n.lineTo(l/128*s,o(l/128));n.stroke()};a(()=>r/2);for(let o of[0,.25,.5,.75,1])o%.5===0&&(n.beginPath(),n.moveTo(o*s,0),n.lineTo(o*s,r),n.stroke());a(o=>r/2+r*.29*Bs(o*4*ei)),a(o=>r/2-r*.29*Bs(o*4*ei))});function l1(){let e=new Float32Array(15600),t=()=>Math.random();for(let o=0;o<2600;o++){let l=t()*44-22,c=t()*16,u=t()*36-18;e.set([l,c,u,l,c+.55,u],o*6)}let n=new _t;n.setAttribute("position",new bt(e,3)),zs=new ha(n,new jt({transparent:!0,depthWrite:!1,uniforms:{t:Fs,o:{value:new P}},vertexShader:"uniform float t;uniform vec3 o;varying float a;void main(){vec3 p=position;float top=p.y;p.y=mod(p.y-t*15.,16.);p.x+=(p.y)*.08;a=.32*smoothstep(0.,2.,p.y);gl_Position=projectionMatrix*viewMatrix*vec4(p+vec3(o.x,0.,o.z),1.);}",fragmentShader:"varying float a;void main(){gl_FragColor=vec4(.82,.9,1.,a);}"})),zs.frustumCulled=!1,zs.visible=!1,pi.add(zs);let s=420,r=new Float32Array(s*3);for(let o=0;o<s;o++)r.set([t()*40-20,t()*7,t()*34-17],o*3);let a=new _t;a.setAttribute("position",new bt(r,3)),Or=new pr(a,new jt({transparent:!0,depthWrite:!1,blending:Es,uniforms:{t:Fs,o:zs.material.uniforms.o,w:wc,c:{value:new Ue("#ffdca0")},px:{value:1}},vertexShader:"uniform float t,w,px;uniform vec3 o;varying float a;void main(){vec3 p=position;p.x=mod(p.x+20.+t*w*(.25+fract(p.z*7.)*.5)*w,40.)-20.;p.y+=sin(t*.6+p.x)*.3;a=.35+.3*sin(t+p.z*9.);vec4 q=viewMatrix*vec4(p+vec3(o.x,0.,o.z),1.);gl_Position=projectionMatrix*q;gl_PointSize=px*(1.+fract(p.z*3.)*2.);}",fragmentShader:"uniform vec3 c;varying float a;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(c,a*.45*smoothstep(.5,.1,r));}"})),Or.frustumCulled=!1,pi.add(Or)}function c1(i){Bi=document.createElement("canvas"),Bi.width=Bi.height=4,ks=new ys(Bi),ks.colorSpace=Bt,ks.generateMipmaps=!1,ks.minFilter=Qt,os=new nt(i,new jt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,uniforms:{m:{value:ks},r:Pc},vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D m;uniform vec2 r;void main(){gl_FragColor=texture2D(m,gl_FragCoord.xy/r);if(gl_FragColor.a<.01)discard;}"})),os.scale.set(44,1,34),os.position.y=.02,os.renderOrder=2,os.visible=!1,pi.add(os)}var h1,u1,xn=[],tm=[{id:8,color:"#ffffff"},{id:12},{id:11},{id:14},{id:9,color:"#ffffff"}],f1=()=>{let i=new et({vertexColors:!0,roughness:.9,side:Tt});return i.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aCheer,aSkin,aTint;attribute float aCloth,aHype;`).replace("#include <begin_vertex>","vec3 transformed=mix(position,aCheer,aHype);").replace("#include <color_vertex>",`#include <color_vertex>
vColor.rgb=mix(aSkin,aSkin*aTint,aCloth);`)},i.customProgramCacheKey=()=>"crowd",i},nm,Fc=class{constructor(e,t){nm??=f1();let n=t?h1??=tm.map(o=>bu(o,"sit")):u1??=tm.map(o=>bu(o,"idle"));this.sets=[];let s=new Nt,r=new P(0,1,0),a=new Ue;n.forEach((o,l)=>{let c=e.filter(d=>d.v===l);if(!c.length)return;let u=new _t;for(let d in o.attributes)u.setAttribute(d,o.attributes[d]);let m=new Float32Array(c.length*3),f=new Xi(new Float32Array(c.length),1);f.setUsage(jh);let p=new Yn(u,nm,c.length);c.forEach((d,v)=>{a.set(d.tint),m.set([a.r,a.g,a.b],v*3)}),u.setAttribute("aTint",new Xi(m,3)),u.setAttribute("aHype",f),u.setAttribute("color",o.attributes.aSkin),p.frustumCulled=!1,p.receiveShadow=!t,p.userData.keep=1,this.sets.push({o:p,L:c,hy:f,h:u}),En.parent.add(p)}),this.q=s,this.Y=r,this.m=new Xe,this.v=new P,this.s=new P,this.place()}place(){for(let{o:e,L:t}of this.sets)t.forEach((n,s)=>e.setMatrixAt(s,this.m.compose(this.v.set(n.x,n.y+(n.z||0),n.d),this.q.setFromAxisAngle(this.Y,n.ry),this.s.setScalar(n.s||1.05)))),e.instanceMatrix.needsUpdate=!0}tick(e,t,n){for(let{L:s,hy:r}of this.sets)s.forEach((a,o)=>{let l=e(a);r.array[o]+=(l-r.array[o])*hs(1,t*9)}),r.needsUpdate=!0;n&&this.place()}free(){for(let{o:e,h:t}of this.sets){e.removeFromParent(),e.dispose();for(let n of["aTint","aHype"])t.deleteAttribute(n)}}};function d1(i){let e=[i.zone,i.venue,i.zone==="room"?i.room:i.area,i.zone==="room"||i.venue?0:[i.culture>=16,i.culture>=36,i.culture>=56].join(),i.restored,nn>2].join("|");if(e!==Gu){Gu=e;for(let u of xn)u.free();xn=[],Yp(An);let r=hs(dt.capabilities.maxTextureSize,nn>2?4096:nn>1?3072:2048),a=hs(i.area);mi=i.venue?Kp(An,i,r):i.zone==="room"?Qp(An,i):i.zone==="lane"?Jp(An,i,r):Zp(An,i,r);for(let u of An.children.slice())u.isGroup&&u.children.length&&u.position.x&&ku(ku(u.position.x)-12.4)<.01&&(u.userData.hoop=1);if(i.venue){let u=0,m=[90,170,420,640][nn],f=mi.seats,p=f.length/m,d=[];for(let v=0;v<m;v++){let h=f[Qn((v+.5*as(v*91.7)*.9+.5)*p)%f.length];d.push({x:h[0],y:h[1]-.02,d:h[2]+.02,ry:h[3],v:[0,1,2,0,4,1,3,0][v*5%8],tint:["#13878a","#c8443a","#f2ead8","#e8b13e","#31507c","#5fae95","#d8d2c4"][(v*7+(v>>3))%7],side:h[0]>4?1:h[0]<-4?0:v%2,ph:v*.618%1,s:.98+.1*(v*.37%1)})}xn.push(new Fc(d,!0))}Dc="";let o=mi.glow;Fi.geometry.dispose(),Fi.geometry=new _t,Fi.geometry.setAttribute("position",new Ye(o.flatMap(u=>u.slice(0,3)),3));let l=new Xe,c=0;if(i.zone!=="room"&&!i.venue)for(let u of o)u[1]<6&&c<40&&Vs.setMatrixAt(c++,l.makeScale(6.5,1,6.5).setPosition(u[0],.03,u[2]+.4));Vs.count=c,Vs.instanceMatrix.needsUpdate=!0}let t=[i.zone,i.venue,i.hour,i.weather,nn].join("|");if(t===Dc)return;Dc=t;let n=i.venue||i.zone==="room",s=Ui.set(i.hour,i.weather);if(Ui.group.visible=!n,An.visible=!0,Qa.value=n?i.venue||s.night?1:.15:s.night?1:i.hour>=17?.35:0,Ac.value=!n&&i.weather===3?1:0,wc.value=i.weather===2?2.2:1,dt.toneMappingExposure=n?1.02:s.exp,Rt.shadow.mapSize.setScalar(nn>2?3072:nn>1?2048:1024),Rt.shadow.map?.dispose(),Rt.shadow.map=null,Rt.shadow.radius=2.2,Rt.castShadow=nn>0,ja&&(ja.dispose(),ja=null),i.venue)xt.environment=Uc,xt.environmentIntensity=.42,xt.background=new Ue("#0a1424"),xt.fog.color.set("#0c1829"),xt.fog.near=40,xt.fog.far=95,Rt.color.set("#fff6e4"),Rt.intensity=2.9,mi.dir=new P(-.28,1,.3).normalize(),jn.color.set("#9cc4ff"),jn.intensity=.7,Kn.color.set("#dce9ff"),Kn.groundColor.set("#8a5f3c"),Kn.intensity=.5;else if(i.zone==="room")xt.environment=Uc,xt.environmentIntensity=.5,xt.background=new Ue("#0f1b2a"),xt.fog.near=60,xt.fog.far=200,xt.fog.color.set("#0f1b2a"),Rt.color.set(s.night?"#ffd9a0":"#fff0d6"),Rt.intensity=s.night?1.9:2.7,mi.dir=new P(.5,.95,.62).normalize(),jn.color.set("#ffc98a"),jn.intensity=.5,Kn.color.set("#fff"),Kn.groundColor.set("#b07a4c"),Kn.intensity=.5;else{xt.background=null;let r=Ui.group.parent,a=new wi;a.add(Ui.group),dt.toneMapping=Dn,ja=Vu.fromScene(a,.02,1,900).texture,dt.toneMapping=br,r.add(Ui.group),xt.environment=ja,xt.environmentIntensity=s.env,xt.fog.color.copy(s.fogC),xt.fog.near=i.weather===2?26:i.weather===3?34:48,xt.fog.far=i.weather===2?120:i.weather===3?160:250,Rt.color.set(s.sun),Rt.intensity=s.si,mi.dir=s.dir.clone(),jn.color.set(s.night?"#7ea6ff":"#a9cdf5"),jn.intensity=s.night?.55:.35,Kn.color.copy(Ui.u.mid.value),Kn.groundColor.set(s.ground),Kn.intensity=s.hemi}for(let r of am){let a=!n&&s.night&&i.zone==="court";r.visible=a,r.intensity=a?42:0}Fi.visible=n?!0:s.night||i.hour>=17,Fi.material.opacity=n?.35:s.night?.8:.3,Fi.material.size=i.venue?2.6:1.9,Vs.visible=!n&&s.night,zs.visible=!n&&i.weather===3&&nn>0,Or.visible=!n&&i.weather!==3&&nn>1,Or.material.uniforms.c.value.set(s.night?"#9fc4ff":"#ffdfa6")}var Gs=new Map,Hs=0;function p1(i,e){let t=ns.key(i),n=e[t]=(e[t]||0)+1,s=t+"#"+n,r=Gs.get(s);return r||(r=new ns(i),r.root.scale.multiplyScalar(Br.scale),Gs.set(s,r),En.add(r.root)),r.stamp=Hs,r}function m1(){for(let[i,e]of Gs)e.stamp!==Hs&&(e.root.visible=!1,(Hs-e.stamp>600||Gs.size>34)&&(e.root.removeFromParent(),e.dispose(),Gs.delete(i)))}var Ur={t:9,v:new P},eo=!1;var ls=new P,Bu=new P,im=0;function g1(i,e){if(!Ut||i===im)return;im=i;let[,,t,n]=e[i];Ut.material.map?.dispose(),Ut.material.map=i?Hu(t,n,!1):Hu(),Ut.material.needsUpdate=!0}function _1(i,e,t){if(Ut.visible=!!(i||e),!Ut.visible){eo=!1;return}if(Bu.copy(Ut.position),e)e.heldWorld(Ut.position),Ur.v.copy(Ut.position),Ur.t=0,eo=!0;else{Ur.t+=t,ls.set(i.x,Nc(.12,i.z),i.y);let a=eo?s1(Ur.t/.14):1;eo&&Ur.v.distanceTo(ls)>2.2&&(eo=!1),Ut.position.lerpVectors(Ur.v,ls,a)}let n=Ut.position.x-Bu.x,s=Ut.position.z-Bu.z,r=rm(n,s);r>.002&&r<2&&(ls.set(s/r,0,-n/r),Ut.rotateOnWorldAxis(ls,e?1.5:i&&i.z>.3?-7*t*60*.02/(r*8+.2)*r*8:r*8))}var Wb={p:0,yaw:0,t:new P,d:20,f:26};function x1(i,e,t,n){dt&&(n!==nn&&(nn=n,Gu="",Dc=""),!(i===Bn&&e===gi&&t===Ni)&&(Bn=i,gi=e,Ni=t,dt.setPixelRatio(1),dt.setSize(Qn(i*t),Qn(e*t),!1),Pc.value.set(Qn(i*t),Qn(e*t)),no?.dispose(),no=null,tn.aspect=i/e))}var v1=.541;function y1(i,e,t){let n=t.ball,s=t.people.find(a=>a.has),r=(n||s)&&t.zone==="court"&&e.number!==void 0&&t.people.length>1;if(i.aim=null,i.alert=0,t.heads?.get(e)===void 0)if(r)if(/shoot|layup|dunk|charge/.test(e.action||"")||n&&n.shooter===e&&e.dir)i.aim={x:12.4*(e.dir||1),y:0,z:3.05};else if(e.has){let a=null,o=3.2;for(let c of t.people)if(c.team!==e.team&&c!==e){let u=Math.hypot(c.x-e.x,c.y-e.y);u<o&&(o=u,a=c)}let l=a?io((3.2-o)/1.9):0;i.aim={x:e.x+Math.cos(0)*(e.dir||1)*6,y:e.y*.6,z:1.5,near:l},e.dir||(i.aim=null)}else{let a=s||n,o=Math.hypot(a.x-e.x,a.y-e.y);i.aim={x:a.x,y:a.y,z:s?1.15:n.z,near:io((3.4-o)/2)},e.dir&&!e.lock&&(s?s.team===e.team:n.mode==="pass"&&n.last?.team===e.team)&&(i.alert=n&&n.target===e?2:1)}else t.focus&&e!==t.focus&&Math.hypot(t.focus.x-e.x,t.focus.y-e.y)<4.5&&(i.aim={x:t.focus.x,y:t.focus.y,z:1.6})}function S1(i){Hs++,r1+=i.dt,i.still||(Fs.value=i.t%1e3,Ui.u.t.value=i.t%1e3),cs.material.uniforms.t.value=i.t,i={zone:"court",venue:!1,...i},d1(i);let e=Bn<gi,t=e?38:24,n=Bn/i.cam.k/46.6,[s,r]=a1(i.cam.x,i.cam.y+(i.lift??56)),a=io(8+n*.8,12,i.zone==="room"?30:27),o=v1,l=s,c=i.ty??1.12,u=r,m=n*(i.zoom||(i.zone==="court"?.87:.92)),f=t;if(i.shot){let E=i.shot;a=E.pitch,o=E.yaw??o,l=E.x,c=E.y,u=E.z,m=E.width,f=E.fov||f}tn.fov=f;let p=2*Math.atan(em(f*ei/360)*Bn/gi),d=m/2/em(p/2),v=a*ei/180;if(tn.position.set(l+as(o)*Bs(v)*d,c+as(v)*d,u+Bs(o)*Bs(v)*d),tn.up.set(0,1,0),tn.lookAt(l,c,u),i.shot?.dx){let E=i.shot.dx*m;tn.position.x+=Bs(o)*E,tn.position.z-=as(o)*E}tn.near=Nc(.3,d*(i.shot?.near||.08)),tn.updateProjectionMatrix(),tn.updateMatrixWorld(!0);let h=Bn/m;for(let E of An.children)if(E.userData.fade){let R=1;if(i.focus){let N=E.position.x+Math.sign(E.position.x)*2.2,U=i.focus.x,L=i.focus.y,B=tn.position.x-U,V=tn.position.z-L,z=((N-U)*B-L*V)/(B*B+V*V);z>0&&z<.9&&Math.hypot(U+B*z-N,L+V*z)<1.25&&(R=.2)}E.userData.fade(R)}let g=io(m*.62+3,6,nn>1?24:19),S=Rt.shadow.camera;ku(S.right-g)>.6&&(Object.assign(S,{left:-g,right:g,top:g,bottom:-g,near:1,far:90}),S.updateProjectionMatrix());let T=2*g/Rt.shadow.mapSize.x*8;Rt.target.position.set(Math.round(l/T)*T,0,Math.round(u/T)*T),Rt.position.copy(Rt.target.position).addScaledVector(mi.dir,42),jn.target.position.copy(Rt.target.position),jn.position.set(l+as(o+.9)*20,9,u+Bs(o+.9)*20),zs.material.uniforms.o.value.set(l,0,u),Or.material.uniforms.px.value=Ni*Nc(1.2,h*.03);let x={},b=new Xe,y=0,_=null;for(let E of i.people){let R=p1(E,x),N=i.heads?.get(E)??Cp(E.face||0);R.root.visible=!0,y1(R,E,i),R.update(E,i.t,R.fresh===Hs-1?i.dt:0,N),R.fresh=Hs,R.lod(nn>1&&h*1.8>(nn>2?230:330)?0:1),E.has&&(_=R);for(let U of R.meshes)U.name!=="brow"&&U.name!=="lash"&&(U.castShadow=nn>1||U.name!=="eyes");if(y<64){let U=E.z||0,L=1.15+U*.9;Oi.setMatrixAt(y++,b.makeScale(L,1,L).setPosition(E.x,.024,E.y))}E.cupLift!=null&&om(R,E.cupLift),R.p=E}if(_i&&!i.people.some(E=>E.cupLift!=null)&&(_i.visible=!1),m1(),_1(i.ball,_,i.dt),Ut.visible&&y<64){let E=Ut.position,R=.42+E.y*.12;Oi.setMatrixAt(y++,b.makeScale(R,1,R).setPosition(E.x,.026,E.z))}if(Oi.count=y,Oi.instanceMatrix.needsUpdate=!0,Oi.material.opacity=i.venue?.5:.6,cs.visible=!!i.focus,i.focus){cs.position.set(i.focus.x,.03,i.focus.y);let E=cs.material.uniforms;E.e.value=i.energy??-1,E.pw.value=i.focus.power>0?1:0}if(Ec[0].value=i.net?.[0]||0,Ec[1].value=i.net?.[1]||0,i.venue&&xn[0]){let E=i.event,R=E?i.clock-E.at:9;xn[0].tick(N=>E&&R>N.ph*.4&&R<(E.big?2.6:1.5)+N.ph*.7&&N.side===0==(E.team===0)?.72+.28*as(i.t*9+N.ph*20):i.hype&&N.ph<i.hype?.5+.3*as(i.t*6+N.ph*30):0,i.dt)}else if(i.fans){let E=i.fans.length;(!xn[0]||xn[0].n!==E)&&(xn[0]?.free(),xn=E?[Object.assign(new Fc(i.fans.map((R,N)=>({x:R.x,y:0,d:R.y>0?9.5:-8.75,ry:R.y>0?ei:0,v:[0,1,2,4,1,3][N%6],tint:R.color||["#e9ddc3","#4f8f9c","#c7803c","#7f9c6c"][N%4],i:N,z:0,s:1.08})),!1),{n:E})]:[]),xn[0]?.tick(R=>{let N=i.fans[R.i];return R.z=N.z,N.action==="cheer"?.8+.2*as(i.t*8+R.i*2):0},i.dt,!0)}else!i.venue&&xn[0]&&(xn[0].free(),xn=[]);for(let E of mi.cars||[]){let R=((i.t*E.v+E.o)%84+84)%84-42;E.g.position.set(R,0,E.z),E.g.rotation.y=E.v<0?ei:0}mi.led&&!i.still&&(mi.led.offset.x=i.t*.012%1);let M=nn>1&&(i.venue||Ac.value>0)&&i.zone==="court";if(Ou.value=M?1:0,M){no??=new fn(Qn(Bn*Ni*.5),Qn(gi*Ni*.5),{type:wn}),Cc.value=null;let E=An.children.filter(z=>z.userData.hoop),R=[],N=[pi,Ui.group,...xn.flatMap(z=>z.sets.map(k=>k.o))];for(let z of E)En.add(z);for(let z of[An,...N])R.push([z,z.visible]),z.visible=!1;En.scale.y=-1,En.updateMatrixWorld(!0);let U=xt.background,L=Rt.castShadow,B=xt.fog;xt.background=null,xt.fog=null,dt.shadowMap.autoUpdate=!1,Rt.castShadow=!1;let V=[];for(let z of Gs.values())z.root.visible&&z.level===0&&(V.push(z),z.lod(1));dt.setRenderTarget(no),dt.clear(),dt.render(xt,tn),dt.setRenderTarget(null),En.scale.y=1,En.updateMatrixWorld(!0);for(let z of E)An.add(z);for(let z of V)z.lod(0);xt.background=U,xt.fog=B,Rt.castShadow=L,dt.shadowMap.autoUpdate=!0;for(let[z,k]of R)z.visible=k;Cc.value=no.texture}if(i.under){let E=Qn(Bn*hs(1,Ni)),R=Qn(gi*hs(1,Ni));(Bi.width!==E||Bi.height!==R)&&(Bi.width=E,Bi.height=R,ks.dispose());let N=Bi.getContext("2d");N.setTransform(1,0,0,1,0,0),N.clearRect(0,0,E,R),N.scale(E/Bn,R/gi),i.under(N),ks.needsUpdate=!0,os.visible=!0}else os.visible=!1;dt.setViewport(0,0,Qn(Bn*Ni),Qn(gi*Ni)),dt.render(xt,tn)}function M1(i,e,t=0){return ls.set(i,t,e).project(tn),[(ls.x+1)/2*Bn,(1-ls.y)/2*gi]}var sm=new Da,b1=new Sn(new P(0,1,0),0);function T1(i,e){sm.setFromCamera({x:i/Bn*2-1,y:1-e/gi*2},tn);let t=sm.ray.intersectPlane(b1,new P);return t?{x:t.x,y:t.z}:null}var w1=i=>{for(let e of Gs.values())if(e.p===i&&e.stamp===Hs)return e.C.height*Br.scale*(i.junior?1.02:1)+(i.z||0);return 2+(i.z||0)};function A1(){let i=new Ht,e=new et({color:"#ffc53d",metalness:1,roughness:.18,envMapIntensity:1.6}),t=[[0,0],[.1,0],[.1,.035],[.05,.05],[.022,.1],[.02,.15],[.05,.17],[.1,.24],[.125,.34],[.13,.42],[.12,.42],[.11,.34],[.08,.25],[0,.2]].map(s=>new ce(...s));i.add(new nt(new Ta(t,40),e));for(let s of[-1,1]){let r=new nt(new Zi(.075,.012,10,28,ei*1.15),e);r.position.set(s*.13,.33,0),r.rotation.z=s>0?-ei*.58:ei*.42,i.add(r)}let n=new nt(new Zn(.11,.125,.09,28),new et({color:"#14253a",roughness:.35}));return n.position.y=-.045,i.add(n),i.scale.setScalar(1.15),i.traverse(s=>{s.castShadow=!0}),En.add(i),i}function om(i,e){_i??=A1(),_i.visible=!0;let t=i.J[i.idx.upperarm_l].y;i.root.localToWorld(_i.position.set(0,t-.36+.72*e,.27)),_i.rotation.y=i.root.rotation.y}var rs,Fr,zu,to=new Map;function E1(i,e,t){if(!Br.on)return!1;if(!rs){rs=new wi,rs.environment=Uc,rs.environmentIntensity=.6,Fr=new Ts(-1,1,1,-1,.1,30),zu=new Qi("#fff0da",2.6),zu.position.set(-2,4,5);let S=new Qi("#8fc0ff",1.1);S.position.set(4,2,-3),rs.add(zu,S)}let n=ns.key(e),s=to.get(n);if(!s&&(s=new ns(e),to.set(n,s),to.size>14)){let[S,T]=to.entries().next().value;T.dispose(),to.delete(S)}let r=i.getTransform(),a=rm(r.a,r.b),o=112,l=142,c=1.36*40,u=hs(di.width,Math.ceil(o*a)),m=hs(di.height,Math.ceil(l*a));if(u<4||m<4)return!0;s.pose=null,s.update({...e,x:0,y:0,z:0},t,0,(()=>{let S=e.face??1.57;return ei/2-S})()),s.lod(m>330?0:1);let f=[s.root];e.cupLift!=null&&(om(s,e.cupLift),f.push(_i)),e.has&&(s.heldWorld(Ut.position),f.push(Ut),Ut.visible=!0);for(let S of f)rs.add(S);let p=118/c,d=-24/c,v=o/2/c;Object.assign(Fr,{left:-v,right:v,top:(p-d)/2,bottom:-(p-d)/2}),Fr.position.set(0,(p+d)/2+1.2,8),Fr.lookAt(0,(p+d)/2,0),Fr.updateProjectionMatrix();let h=dt.toneMappingExposure;dt.toneMappingExposure=1.05,dt.setViewport(0,di.height-m,u,m),dt.setScissor(0,di.height-m,u,m),dt.setScissorTest(!0);let g=dt.shadowMap.enabled;return dt.shadowMap.autoUpdate=!1,dt.clear(),dt.render(rs,Fr),dt.shadowMap.autoUpdate=!0,dt.setScissorTest(!1),dt.toneMappingExposure=h,dt.setViewport(0,0,di.width,di.height),i.drawImage(di,0,0,u,m,-o/2,-118-(e.z||0)*40,o,l),rs.remove(s.root),f.includes(_i)&&(En.add(_i),_i.visible=!1),f.includes(Ut)&&En.add(Ut),!0}var R1=()=>({...dt.info.render,prog:dt.info.programs.length});return xm(C1);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
