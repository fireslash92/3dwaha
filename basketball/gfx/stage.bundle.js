var Stage3D=(()=>{var Fc=Object.defineProperty;var hm=Object.getOwnPropertyDescriptor;var um=Object.getOwnPropertyNames;var fm=Object.prototype.hasOwnProperty;var dm=(i,e)=>{for(var t in e)Fc(i,t,{get:e[t],enumerable:!0})},pm=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of um(e))!fm.call(i,s)&&s!==t&&Fc(i,s,{get:()=>e[s],enumerable:!(n=hm(e,s))||n.enumerable});return i};var mm=i=>pm(Fc({},"__esModule",{value:!0}),i);var w1={};dm(w1,{S:()=>Br,at:()=>x1,boot:()=>s1,frame:()=>_1,ground:()=>y1,headOf:()=>S1,info:()=>T1,resize:()=>m1,sprite:()=>b1});var Xf=0,Rh=1,qf=2;var bs=1,Yf=2,vr=3,Ki=0,Wt=1,Mt=2,Ts=0,yr=1,ws=2,Ch=3,Ph=4,Zf=5;var As=100,Jf=101,$f=102,Kf=103,Qf=104,jf=200,ed=201,td=202,nd=203,Ih=204,Lh=205,id=206,sd=207,rd=208,od=209,ad=210,ld=211,cd=212,hd=213,ud=214,ka=0,za=1,Va=2,ir=3,Ga=4,Ha=5,Wa=6,Xa=7,yl=0,fd=1,dd=2,In=0,Dh=1,Nh=2,Uh=3,Sr=4,Fh=5,Oh=6,Bh=7,dh="attached",pd="detached",kh=300,Ei=301,Qi=302,Uo=303,Fo=304,bi=1e3,ni=1001,qa=1002,It=1003,Sl=1004;var zh=1005;var Kt=1006,md=1007;var Es=1008;var pn=1009,Vh=1010,Gh=1011,Mr=1012,Ml=1013,qn=1014,mn=1015,bn=1016,bl=1017,Tl=1018,Rs=1020,Hh=35902,Wh=35899,Xh=1021,qh=1022,Ln=1023,ii=1026,ri=1027,wl=1028,Al=1029,ji=1030,El=1031;var Rl=1033,Oo=33776,Bo=33777,ko=33778,zo=33779,Cl=35840,Pl=35841,Il=35842,Ll=35843,Dl=36196,Nl=37492,Ul=37496,Fl=37488,Ol=37489,Vo=37490,Bl=37491,kl=37808,zl=37809,Vl=37810,Gl=37811,Hl=37812,Wl=37813,Xl=37814,ql=37815,Yl=37816,Zl=37817,Jl=37818,$l=37819,Kl=37820,Ql=37821,jl=36492,ec=36494,tc=36495,nc=36283,ic=36284,Go=36285,sc=36286;var Qr=2300,Ya=2301,Oa=2302,ph=2303,mh=2400,gh=2401,_h=2402;var gd=3200,br=3201;var Ho=0,_d=1,Ri="",Ut="srgb",jr="srgb-linear",eo="linear",xt="srgb";var Ba=7680;var xd=519,vd=512,yd=513,Sd=514,Yh=515,Md=516,bd=517,Zh=518,Jh=519,Td=35044,$h=35048;var Kh="300 es",En=2e3,sr=2001;function gm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var _m={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(_m.Float16Array=Float16Array);function xm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function to(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wd(){let i=to("canvas");return i.style.display="block",i}var Ku={},rr=null;function Qh(...i){let e="THREE."+i.shift();rr?rr("log",e,...i):console.log(e,...i)}function Ad(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ke(...i){i=Ad(i);let e="THREE."+i.shift();if(rr)rr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ge(...i){i=Ad(i);let e="THREE."+i.shift();if(rr)rr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Rn(...i){let e=i.join(" ");e in Ku||(Ku[e]=!0,ke(...i))}function Ed(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Rd={[ka]:ka,[Va]:Wa,[Ga]:Ga,[ir]:Ha,[za]:za,[Wa]:Va,[Xa]:Xa,[Ha]:ir},si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Oc=Math.PI/180,no=180/Math.PI;function Cs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[t&63|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function nt(i,e,t){return Math.max(e,Math.min(t,i))}function vm(i,e){return(i%e+e)%e}function Bc(i,e,t){return(1-t)*i+t*e}function rc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function jh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ym(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=jh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Sm(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=jh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var oe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Lt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],f=n[s+2],d=n[s+3],u=r[o+0],p=r[o+1],m=r[o+2],x=r[o+3];if(d!==x||l!==u||c!==p||f!==m){let h=l*u+c*p+f*m+d*x;h<0&&(u=-u,p=-p,m=-m,x=-x,h=-h);let g=1-a;if(h<.9995){let S=Math.acos(h),b=Math.sin(S);g=Math.sin(g*S)/b,a=Math.sin(a*S)/b,l=l*g+u*a,c=c*g+p*a,f=f*g+m*a,d=d*g+x*a}else{l=l*g+u*a,c=c*g+p*a,f=f*g+m*a,d=d*g+x*a;let S=1/Math.sqrt(l*l+c*c+f*f+d*d);l*=S,c*=S,f*=S,d*=S}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],f=n[s+3],d=r[o],u=r[o+1],p=r[o+2],m=r[o+3];return e[t]=a*m+f*d+l*p-c*u,e[t+1]=l*m+f*u+c*d-a*p,e[t+2]=c*m+f*p+a*u-l*d,e[t+3]=f*m-a*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),f=a(s/2),d=a(r/2),u=l(n/2),p=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=u*f*d+c*p*m,this._y=c*p*d-u*f*m,this._z=c*f*m+u*p*d,this._w=c*f*d-u*p*m;break;case"YXZ":this._x=u*f*d+c*p*m,this._y=c*p*d-u*f*m,this._z=c*f*m-u*p*d,this._w=c*f*d+u*p*m;break;case"ZXY":this._x=u*f*d-c*p*m,this._y=c*p*d+u*f*m,this._z=c*f*m+u*p*d,this._w=c*f*d-u*p*m;break;case"ZYX":this._x=u*f*d-c*p*m,this._y=c*p*d+u*f*m,this._z=c*f*m-u*p*d,this._w=c*f*d+u*p*m;break;case"YZX":this._x=u*f*d+c*p*m,this._y=c*p*d+u*f*m,this._z=c*f*m-u*p*d,this._w=c*f*d-u*p*m;break;case"XZY":this._x=u*f*d-c*p*m,this._y=c*p*d-u*f*m,this._z=c*f*m+u*p*d,this._w=c*f*d+u*p*m;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],f=t[6],d=t[10],u=n+a+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(f-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>d){let p=2*Math.sqrt(1+n-a-d);this._w=(f-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>d){let p=2*Math.sqrt(1+a-n-d);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+f)/p}else{let p=2*Math.sqrt(1+d-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,f=t._w;return this._x=n*f+o*a+s*c-r*l,this._y=s*f+o*l+r*a-n*c,this._z=r*f+o*c+n*l-s*a,this._w=o*f-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),f=Math.sin(c);l=Math.sin(l*c)/f,t=Math.sin(t*c)/f,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Qu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Qu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),f=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*f,this.y=n+l*f+a*c-r*d,this.z=s+l*d+r*f-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return kc.copy(this).projectOnVector(e),this.sub(kc)}reflect(e){return this.sub(kc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},kc=new P,Qu=new Lt,Ze=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let f=this.elements;return f[0]=e,f[1]=s,f[2]=a,f[3]=t,f[4]=r,f[5]=l,f[6]=n,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],f=n[4],d=n[7],u=n[2],p=n[5],m=n[8],x=s[0],h=s[3],g=s[6],S=s[1],b=s[4],_=s[7],M=s[2],y=s[5],v=s[8];return r[0]=o*x+a*S+l*M,r[3]=o*h+a*b+l*y,r[6]=o*g+a*_+l*v,r[1]=c*x+f*S+d*M,r[4]=c*h+f*b+d*y,r[7]=c*g+f*_+d*v,r[2]=u*x+p*S+m*M,r[5]=u*h+p*b+m*y,r[8]=u*g+p*_+m*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8];return t*o*f-t*a*c-n*r*f+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],d=f*o-a*c,u=a*l-f*r,p=c*r-o*l,m=t*d+n*u+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=d*x,e[1]=(s*c-f*n)*x,e[2]=(a*n-s*o)*x,e[3]=u*x,e[4]=(f*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=p*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Rn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(zc.makeScale(e,t)),this}rotate(e){return Rn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(zc.makeRotation(-e)),this}translate(e,t){return Rn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(zc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},zc=new Ze,ju=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ef=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mm(){let i={enabled:!0,workingColorSpace:jr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===xt&&(s.r=Mi(s.r),s.g=Mi(s.g),s.b=Mi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xt&&(s.r=nr(s.r),s.g=nr(s.g),s.b=nr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ri?eo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[jr]:{primaries:e,whitePoint:n,transfer:eo,toXYZ:ju,fromXYZ:ef,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:e,whitePoint:n,transfer:xt,toXYZ:ju,fromXYZ:ef,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),i}var ct=Mm();function Mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function nr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Gs,Za=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Gs===void 0&&(Gs=to("canvas")),Gs.width=e.width,Gs.height=e.height;let s=Gs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Gs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=to("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Mi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Mi(t[n]/255)*255):t[n]=Mi(t[n]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},bm=0,or=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=Cs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Vc(s[o].image)):r.push(Vc(s[o]))}else r=Vc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Vc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Za.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}var Tm=0,Gc=new P,Ht=class i extends si{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ni,s=ni,r=Kt,o=Es,a=Ln,l=pn,c=i.DEFAULT_ANISOTROPY,f=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=Cs(),this.name="",this.source=new or(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Gc).x}get height(){return this.source.getSize(Gc).y}get depth(){return this.source.getSize(Gc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==kh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bi:e.x=e.x-Math.floor(e.x);break;case ni:e.x=e.x<0?0:1;break;case qa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case bi:e.y=e.y-Math.floor(e.y);break;case ni:e.y=e.y<0?0:1;break;case qa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ht.DEFAULT_IMAGE=null;Ht.DEFAULT_MAPPING=kh;Ht.DEFAULT_ANISOTROPY=1;var ut=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=nt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],f=l[4],d=l[8],u=l[1],p=l[5],m=l[9],x=l[2],h=l[6],g=l[10];if(Math.abs(f-u)<.01&&Math.abs(d-x)<.01&&Math.abs(m-h)<.01){if(Math.abs(f+u)<.1&&Math.abs(d+x)<.1&&Math.abs(m+h)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,_=(p+1)/2,M=(g+1)/2,y=(f+u)/4,v=(d+x)/4,T=(m+h)/4;return b>_&&b>M?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=y/n,r=v/n):_>M?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=y/s,r=T/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=v/r,s=T/r),this.set(n,s,r,t),this}let S=Math.sqrt((h-m)*(h-m)+(d-x)*(d-x)+(u-f)*(u-f));return Math.abs(S)<.001&&(S=1),this.x=(h-m)/S,this.y=(d-x)/S,this.z=(u-f)/S,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ja=class extends si{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ht({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new or(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends Ja{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},io=class extends Ht{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=It,this.minFilter=It,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var $a=class extends Ht{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=It,this.minFilter=It,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var He=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,f,d,u,p,m,x,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,f,d,u,p,m,x,h)}set(e,t,n,s,r,o,a,l,c,f,d,u,p,m,x,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=f,g[10]=d,g[14]=u,g[3]=p,g[7]=m,g[11]=x,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Hs.setFromMatrixColumn(e,0).length(),r=1/Hs.setFromMatrixColumn(e,1).length(),o=1/Hs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=o*f,p=o*d,m=a*f,x=a*d;t[0]=l*f,t[4]=-l*d,t[8]=c,t[1]=p+m*c,t[5]=u-x*c,t[9]=-a*l,t[2]=x-u*c,t[6]=m+p*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*f,p=l*d,m=c*f,x=c*d;t[0]=u+x*a,t[4]=m*a-p,t[8]=o*c,t[1]=o*d,t[5]=o*f,t[9]=-a,t[2]=p*a-m,t[6]=x+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*f,p=l*d,m=c*f,x=c*d;t[0]=u-x*a,t[4]=-o*d,t[8]=m+p*a,t[1]=p+m*a,t[5]=o*f,t[9]=x-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*f,p=o*d,m=a*f,x=a*d;t[0]=l*f,t[4]=m*c-p,t[8]=u*c+x,t[1]=l*d,t[5]=x*c+u,t[9]=p*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,p=o*c,m=a*l,x=a*c;t[0]=l*f,t[4]=x-u*d,t[8]=m*d+p,t[1]=d,t[5]=o*f,t[9]=-a*f,t[2]=-c*f,t[6]=p*d+m,t[10]=u-x*d}else if(e.order==="XZY"){let u=o*l,p=o*c,m=a*l,x=a*c;t[0]=l*f,t[4]=-d,t[8]=c*f,t[1]=u*d+x,t[5]=o*f,t[9]=p*d-m,t[2]=m*d-p,t[6]=a*f,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wm,e,Am)}lookAt(e,t,n){let s=this.elements;return _n.subVectors(e,t),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Bi.crossVectors(n,_n),Bi.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Bi.crossVectors(n,_n)),Bi.normalize(),sa.crossVectors(_n,Bi),s[0]=Bi.x,s[4]=sa.x,s[8]=_n.x,s[1]=Bi.y,s[5]=sa.y,s[9]=_n.y,s[2]=Bi.z,s[6]=sa.z,s[10]=_n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],f=n[1],d=n[5],u=n[9],p=n[13],m=n[2],x=n[6],h=n[10],g=n[14],S=n[3],b=n[7],_=n[11],M=n[15],y=s[0],v=s[4],T=s[8],E=s[12],R=s[1],L=s[5],B=s[9],D=s[13],k=s[2],V=s[6],N=s[10],z=s[14],J=s[3],q=s[7],te=s[11],le=s[15];return r[0]=o*y+a*R+l*k+c*J,r[4]=o*v+a*L+l*V+c*q,r[8]=o*T+a*B+l*N+c*te,r[12]=o*E+a*D+l*z+c*le,r[1]=f*y+d*R+u*k+p*J,r[5]=f*v+d*L+u*V+p*q,r[9]=f*T+d*B+u*N+p*te,r[13]=f*E+d*D+u*z+p*le,r[2]=m*y+x*R+h*k+g*J,r[6]=m*v+x*L+h*V+g*q,r[10]=m*T+x*B+h*N+g*te,r[14]=m*E+x*D+h*z+g*le,r[3]=S*y+b*R+_*k+M*J,r[7]=S*v+b*L+_*V+M*q,r[11]=S*T+b*B+_*N+M*te,r[15]=S*E+b*D+_*z+M*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],f=e[2],d=e[6],u=e[10],p=e[14],m=e[3],x=e[7],h=e[11],g=e[15],S=l*p-c*u,b=a*p-c*d,_=a*u-l*d,M=o*p-c*f,y=o*u-l*f,v=o*d-a*f;return t*(x*S-h*b+g*_)-n*(m*S-h*M+g*y)+s*(m*b-x*M+g*v)-r*(m*_-x*y+h*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],f=e[10];return t*(o*f-a*c)-n*(r*f-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],d=e[9],u=e[10],p=e[11],m=e[12],x=e[13],h=e[14],g=e[15],S=t*a-n*o,b=t*l-s*o,_=t*c-r*o,M=n*l-s*a,y=n*c-r*a,v=s*c-r*l,T=f*x-d*m,E=f*h-u*m,R=f*g-p*m,L=d*h-u*x,B=d*g-p*x,D=u*g-p*h,k=S*D-b*B+_*L+M*R-y*E+v*T;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/k;return e[0]=(a*D-l*B+c*L)*V,e[1]=(s*B-n*D-r*L)*V,e[2]=(x*v-h*y+g*M)*V,e[3]=(u*y-d*v-p*M)*V,e[4]=(l*R-o*D-c*E)*V,e[5]=(t*D-s*R+r*E)*V,e[6]=(h*_-m*v-g*b)*V,e[7]=(f*v-u*_+p*b)*V,e[8]=(o*B-a*R+c*T)*V,e[9]=(n*R-t*B-r*T)*V,e[10]=(m*y-x*_+g*S)*V,e[11]=(d*_-f*y-p*S)*V,e[12]=(a*E-o*L-l*T)*V,e[13]=(t*L-n*E+s*T)*V,e[14]=(x*b-m*M-h*S)*V,e[15]=(f*M-d*b+u*S)*V,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,f=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,f*a+n,f*l-s*o,0,c*l-s*a,f*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,f=o+o,d=a+a,u=r*c,p=r*f,m=r*d,x=o*f,h=o*d,g=a*d,S=l*c,b=l*f,_=l*d,M=n.x,y=n.y,v=n.z;return s[0]=(1-(x+g))*M,s[1]=(p+_)*M,s[2]=(m-b)*M,s[3]=0,s[4]=(p-_)*y,s[5]=(1-(u+g))*y,s[6]=(h+S)*y,s[7]=0,s[8]=(m+b)*v,s[9]=(h-S)*v,s[10]=(1-(u+x))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Hs.set(s[0],s[1],s[2]).length(),a=Hs.set(s[4],s[5],s[6]).length(),l=Hs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Bn.copy(this);let c=1/o,f=1/a,d=1/l;return Bn.elements[0]*=c,Bn.elements[1]*=c,Bn.elements[2]*=c,Bn.elements[4]*=f,Bn.elements[5]*=f,Bn.elements[6]*=f,Bn.elements[8]*=d,Bn.elements[9]*=d,Bn.elements[10]*=d,t.setFromRotationMatrix(Bn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=En,l=!1){let c=this.elements,f=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),p=(n+s)/(n-s),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===En)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===sr)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=En,l=!1){let c=this.elements,f=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),p=-(n+s)/(n-s),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===En)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===sr)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Hs=new P,Bn=new He,wm=new P(0,0,0),Am=new P(1,1,1),Bi=new P,sa=new P,_n=new P,tf=new He,nf=new Lt,an=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],f=s[9],d=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-nt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,p),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return tf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nf.setFromEuler(this),this.setFromQuaternion(nf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};an.DEFAULT_ORDER="XYZ";var ar=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Em=0,sf=new P,Ws=new Lt,_i=new He,ra=new P,zr=new P,Rm=new P,Cm=new Lt,rf=new P(1,0,0),of=new P(0,1,0),af=new P(0,0,1),lf={type:"added"},Pm={type:"removed"},Xs={type:"childadded",child:null},Hc={type:"childremoved",child:null},Wc=!0,Xc=!0,Ft=class i extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=Cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new an,n=new Lt,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new He},normalMatrix:{value:new Ze}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=Wc,this.matrixWorldAutoUpdate=Xc,this.matrixWorldNeedsUpdate=!1,this.layers=new ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.multiply(Ws),this}rotateOnWorldAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.premultiply(Ws),this}rotateX(e){return this.rotateOnAxis(rf,e)}rotateY(e){return this.rotateOnAxis(of,e)}rotateZ(e){return this.rotateOnAxis(af,e)}translateOnAxis(e,t){return sf.copy(e).applyQuaternion(this.quaternion),this.position.add(sf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rf,e)}translateY(e){return this.translateOnAxis(of,e)}translateZ(e){return this.translateOnAxis(af,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ra.copy(e):ra.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(zr,ra,this.up):_i.lookAt(ra,zr,this.up),this.quaternion.setFromRotationMatrix(_i),s&&(_i.extractRotation(s.matrixWorld),Ws.setFromRotationMatrix(_i),this.quaternion.premultiply(Ws.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ge("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lf),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null):Ge("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Pm),Hc.child=e,this.dispatchEvent(Hc),Hc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_i.multiply(e.parent.matrixWorld)),e.applyMatrix4(_i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lf),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,e,Rm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,Cm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),f=o(e.images),d=o(e.shapes),u=o(e.skeletons),p=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let f=a[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Rn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Rn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Rn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Rn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xc=e}};Ft.DEFAULT_UP=new P(0,1,0);var zt=class extends Ft{constructor(){super(),this.isGroup=!0,this.type="Group"}},Im={type:"move"},lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let h=t.getJointPose(x,n),g=this._getHandJoint(c,x);h!==null&&(g.matrix.fromArray(h.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=h.radius),g.visible=h!==null}let f=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=f.position.distanceTo(d.position),p=.02,m=.005;c.inputState.pinching&&u>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Im)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new zt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Cd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kn={h:0,s:0,l:0},fs={h:0,s:0,l:0};function qc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Le=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ct.workingColorSpace){if(e=vm(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=qc(o,r,e+1/3),this.g=qc(o,r,e),this.b=qc(o,r,e-1/3)}return ct.colorSpaceToWorking(this,s),this}setStyle(e,t=Ut){function n(r){r!==void 0&&parseFloat(r)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){let n=Cd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mi(e.r),this.g=Mi(e.g),this.b=Mi(e.b),this}copyLinearToSRGB(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return ct.workingToColorSpace(on.copy(this),e),Math.round(nt(on.r*255,0,255))*65536+Math.round(nt(on.g*255,0,255))*256+Math.round(nt(on.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(on.copy(this),t);let n=on.r,s=on.g,r=on.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,f=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=f<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=Ut){ct.workingToColorSpace(on.copy(this),e);let t=on.r,n=on.g,s=on.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(kn),this.setHSL(kn.h+e,kn.s+t,kn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(kn),e.getHSL(fs),kn.s===0&&(kn.h=fs.h),fs.s===0&&(fs.h=kn.h);let n=Bc(kn.h,fs.h,t),s=Bc(kn.s,fs.s,t),r=Bc(kn.l,fs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new Le;Le.NAMES=Cd;var so=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Le(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ti=class extends Ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentIntensity=1,this.environmentRotation=new an,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},zn=new P,xi=new P,Yc=new P,vi=new P,qs=new P,Ys=new P,cf=new P,Zc=new P,Jc=new P,$c=new P,Kc=new ut,Qc=new ut,jc=new ut,ro=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),zn.subVectors(e,t),s.cross(zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){zn.subVectors(s,t),xi.subVectors(n,t),Yc.subVectors(e,t);let o=zn.dot(zn),a=zn.dot(xi),l=zn.dot(Yc),c=xi.dot(xi),f=xi.dot(Yc),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(c*l-a*f)*u,m=(o*f-a*l)*u;return r.set(1-p-m,m,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,vi.x),l.addScaledVector(o,vi.y),l.addScaledVector(a,vi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Kc.setScalar(0),Qc.setScalar(0),jc.setScalar(0),Kc.fromBufferAttribute(e,t),Qc.fromBufferAttribute(e,n),jc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Kc,r.x),o.addScaledVector(Qc,r.y),o.addScaledVector(jc,r.z),o}static isFrontFacing(e,t,n,s){return zn.subVectors(n,t),xi.subVectors(e,t),zn.cross(xi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),zn.cross(xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;qs.subVectors(s,n),Ys.subVectors(r,n),Zc.subVectors(e,n);let l=qs.dot(Zc),c=Ys.dot(Zc);if(l<=0&&c<=0)return t.copy(n);Jc.subVectors(e,s);let f=qs.dot(Jc),d=Ys.dot(Jc);if(f>=0&&d<=f)return t.copy(s);let u=l*d-f*c;if(u<=0&&l>=0&&f<=0&&l-f>0)return o=l/(l-f),t.copy(n).addScaledVector(qs,o);$c.subVectors(e,r);let p=qs.dot($c),m=Ys.dot($c);if(m>=0&&p<=m)return t.copy(r);let x=p*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(Ys,a);let h=f*m-p*d;if(h<=0&&d-f>=0&&p-m>=0)return cf.subVectors(r,s),a=(d-f)/(d-f+(p-m)),t.copy(s).addScaledVector(cf,a);let g=1/(h+x+u);return o=x*g,a=u*g,t.copy(n).addScaledVector(qs,o).addScaledVector(Ys,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Gn=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Vn):Vn.fromBufferAttribute(r,o),Vn.applyMatrix4(e.matrixWorld),this.expandByPoint(Vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),oa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),oa.copy(n.boundingBox)),oa.applyMatrix4(e.matrixWorld),this.union(oa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Vn),Vn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Vr),aa.subVectors(this.max,Vr),Zs.subVectors(e.a,Vr),Js.subVectors(e.b,Vr),$s.subVectors(e.c,Vr),!eh(Lm,Zs,Js,$s,aa)))return!1;ki.subVectors(Js,Zs),zi.subVectors($s,Js),ds.subVectors(Zs,$s);let t=[0,-ki.z,ki.y,0,-zi.z,zi.y,0,-ds.z,ds.y,ki.z,0,-ki.x,zi.z,0,-zi.x,ds.z,0,-ds.x,-ki.y,ki.x,0,-zi.y,zi.x,0,-ds.y,ds.x,0];return eh(t,Zs,Js,$s,aa)?(la.crossVectors(ki,zi),t=[la.x,la.y,la.z],eh(t,Zs,Js,$s,aa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},yi=[new P,new P,new P,new P,new P,new P,new P,new P],Vn=new P,oa=new Gn,Zs=new P,Js=new P,$s=new P,ki=new P,zi=new P,ds=new P,Vr=new P,aa=new P,la=new P,ps=new P,Lm=[1,0,0,0,1,0,0,0,1];function eh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ps.fromArray(i,r);let a=s.x*Math.abs(ps.x)+s.y*Math.abs(ps.y)+s.z*Math.abs(ps.z),l=e.dot(ps),c=t.dot(ps),f=n.dot(ps);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}var kt=new P,ca=new oe,Dm=0,St=class extends si{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Td,this.updateRanges=[],this.gpuType=mn,this.version=0,this._normalizationScale=e!==void 0?jh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ca.fromBufferAttribute(this,t),ca.applyMatrix3(e),this.setXY(t,ca.x,ca.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ym(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Sm(e,this.array)}};var oo=class extends St{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ao=class extends St{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Xe=class extends St{constructor(e,t,n){super(new Float32Array(e),t,n)}},Nm=new Gn,Gr=new P,th=new P,dn=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Nm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gr.subVectors(e,this.center);let t=Gr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Gr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(th.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gr.copy(e.center).add(th)),this.expandByPoint(Gr.copy(e.center).sub(th))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Um=0,An=new He,nh=new Ft,Ks=new P,xn=new Gn,Hr=new Gn,ei=new P,ha=new P,ua=new P,pt=class i extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=Cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(gm(e)?ao:oo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return An.makeRotationFromQuaternion(e),this.applyMatrix4(An),this}rotateX(e){return An.makeRotationX(e),this.applyMatrix4(An),this}rotateY(e){return An.makeRotationY(e),this.applyMatrix4(An),this}rotateZ(e){return An.makeRotationZ(e),this.applyMatrix4(An),this}translate(e,t,n){return An.makeTranslation(e,t,n),this.applyMatrix4(An),this}scale(e,t,n){return An.makeScale(e,t,n),this.applyMatrix4(An),this}lookAt(e){return nh.lookAt(e),nh.updateMatrix(),this.applyMatrix4(nh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xe(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(ha.addVectors(this.boundingBox.min,xn.min),ua.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(ha),this.boundingBox.expandByPoint(ua)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Hr.setFromBufferAttribute(a),this.morphTargetsRelative?(ha.addVectors(xn.min,Hr.min),ua.addVectors(xn.max,Hr.max),xn.expandByPoint(ha),xn.expandByPoint(ua)):(xn.expandByPoint(Hr.min),xn.expandByPoint(Hr.max))}xn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)ei.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ei));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)ei.fromBufferAttribute(a,c),l&&(Ks.fromBufferAttribute(e,c),ei.add(Ks)),s=Math.max(s,n.distanceToSquared(ei))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new St(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let E=0;E<n.count;E++)a[E]=new P,l[E]=new P;let f=new P,d=new P,u=new P,p=new oe,m=new oe,x=new oe,h=new P,g=new P;function S(E,R,L){c[E]=c[R]=c[L]=1,f.fromBufferAttribute(n,E),d.fromBufferAttribute(n,R),u.fromBufferAttribute(n,L),p.fromBufferAttribute(r,E),m.fromBufferAttribute(r,R),x.fromBufferAttribute(r,L),d.sub(f),u.sub(f),m.sub(p),x.sub(p);let B=1/(m.x*x.y-x.x*m.y);isFinite(B)&&(h.copy(d).multiplyScalar(x.y).addScaledVector(u,-m.y).multiplyScalar(B),g.copy(u).multiplyScalar(m.x).addScaledVector(d,-x.x).multiplyScalar(B),a[E].add(h),a[R].add(h),a[L].add(h),l[E].add(g),l[R].add(g),l[L].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let E=0,R=b.length;E<R;++E){let L=b[E],B=L.start,D=L.count;for(let k=B,V=Math.min(e.count,B+D);k<V;k+=3)S(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let _=new P,M=new P,y=new P,v=new P;function T(E){y.fromBufferAttribute(s,E),v.copy(y);let R=a[E];_.copy(R),_.sub(y.multiplyScalar(y.dot(R))).normalize(),_.lengthSq()===0&&(Math.abs(v.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(v,_).normalize()),M.crossVectors(v,R);let B=M.dot(l[E])<0?-1:1;o.setXYZW(E,_.x,_.y,_.z,B)}for(let E=0,R=n.count;E<R;++E)c[E]&&T(E);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new St(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,f=new P,d=new P;if(e)for(let u=0,p=e.count;u<p;u+=3){let m=e.getX(u+0),x=e.getX(u+1),h=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,h),f.subVectors(o,r),d.subVectors(s,r),f.cross(d),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,h),a.add(f),l.add(f),c.add(f),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(h,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),f.subVectors(o,r),d.subVectors(s,r),f.cross(d),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ei.fromBufferAttribute(e,t),ei.normalize(),e.setXYZ(t,ei.x,ei.y,ei.z)}toNonIndexed(){function e(a,l){let c=a.array,f=a.itemSize,d=a.normalized,u=new c.constructor(l.length*f),p=0,m=0;for(let x=0,h=l.length;x<h;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*f;for(let g=0;g<f;g++)u[m++]=c[p++]}return new St(u,f,d)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let f=0,d=c.length;f<d;f++){let u=c[f],p=e(u,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];f.push(p.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(t))}let r=e.morphAttributes;for(let c in r){let f=[],d=r[c];for(let u=0,p=d.length;u<p;u++)f.push(d[u].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,f=o.length;c<f;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ih=new P,Fm=new P,Om=new Ze,vn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ih.subVectors(n,t).cross(Fm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(ih),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Om.getNormalMatrix(e),s=this.coplanarPoint(ih).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Bm=0,Hn=class extends si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=Cs(),this.name="",this.type="Material",this.blending=yr,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ih,this.blendDst=Lh,this.blendEquation=As,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ba,this.stencilZFail=Ba,this.stencilZPass=Ba,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Le().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new vn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new oe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new oe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Si=new P,sh=new P,fa=new P,da=new P,Gi=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Si.copy(this.origin).addScaledVector(this.direction,t),Si.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){sh.copy(e).add(t).multiplyScalar(.5),fa.copy(t).sub(e).normalize(),da.copy(this.origin).sub(sh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(fa),a=da.dot(this.direction),l=-da.dot(fa),c=da.lengthSq(),f=Math.abs(1-o*o),d,u,p,m;if(f>0)if(d=o*l-a,u=o*a-l,m=r*f,d>=0)if(u>=-m)if(u<=m){let x=1/f;d*=x,u*=x,p=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(sh).addScaledVector(fa,u),p}intersectSphere(e,t){if(e.radius<0)return null;Si.subVectors(e.center,this.origin);let n=Si.dot(this.direction),s=Si.dot(Si)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),f>=0?(r=(e.min.y-u.y)*f,o=(e.max.y-u.y)*f):(r=(e.max.y-u.y)*f,o=(e.min.y-u.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Si)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,f=a.z,d=e.x-o.x,u=e.y-o.y,p=e.z-o.z,m=t.x-o.x,x=t.y-o.y,h=t.z-o.z,g=n.x-o.x,S=n.y-o.y,b=n.z-o.z,_=Math.abs(l),M=Math.abs(c),y=Math.abs(f),v,T,E,R,L,B,D,k,V,N,z,J;if(_>=M&&_>=y?(E=l,B=d,V=m,J=g,l>=0?(v=c,T=f,R=u,L=p,D=x,k=h,N=S,z=b):(v=f,T=c,R=p,L=u,D=h,k=x,N=b,z=S)):M>=y?(E=c,B=u,V=x,J=S,c>=0?(v=f,T=l,R=p,L=d,D=h,k=m,N=b,z=g):(v=l,T=f,R=d,L=p,D=m,k=h,N=g,z=b)):(E=f,B=p,V=h,J=b,f>=0?(v=l,T=c,R=d,L=u,D=m,k=x,N=g,z=S):(v=c,T=l,R=u,L=d,D=x,k=m,N=S,z=g)),E===0)return null;let q=v/E,te=T/E,le=1/E,Te=R-q*B,qe=L-te*B,Z=D-q*V,xe=k-te*V,$=N-q*J,De=z-te*J,he=$*xe-De*Z,ve=Te*De-qe*$,Oe=Z*qe-xe*Te;if(s){if(he<0||ve<0||Oe<0)return null}else if((he<0||ve<0||Oe<0)&&(he>0||ve>0||Oe>0))return null;let Ee=he+ve+Oe;if(Ee===0)return null;let Fe=le*(he*B+ve*V+Oe*J);return(Ee>0?Fe<0:Fe>0)?null:this.at(Fe/Ee,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Cn=class extends Hn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},hf=new He,ms=new Gi,pa=new dn,uf=new P,ma=new P,ga=new P,_a=new P,ff=new P,df=new P,pf=new P,xa=new oe,va=new oe,ya=new oe,rh=new ut,Sa=new ut,mf=new P,Ma=new P,Qe=class extends Ft{constructor(e=new pt,t=new Cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Sa.setScalar(0);for(let c=0,f=o.length;c<f;c++){let d=l[c];d!==0&&(rh.fromBufferAttribute(o[c],t),a?Sa.addScaledVector(rh,d):Sa.addScaledVector(rh.sub(n),d))}n.add(Sa)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(r),ms.copy(e.ray).recast(e.near),!(pa.containsPoint(ms.origin)===!1&&(ms.intersectSphere(pa,uf)===null||ms.origin.distanceToSquared(uf)>(e.far-e.near)**2))&&(hf.copy(r).invert(),ms.copy(e.ray).applyMatrix4(hf),!(n.boundingBox!==null&&ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ms)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let h=u[m],g=o[h.materialIndex],S=Math.max(h.start,p.start),b=Math.min(a.count,Math.min(h.start+h.count,p.start+p.count));for(let _=S,M=b;_<M;_+=3){let y=a.getX(_),v=a.getX(_+1),T=a.getX(_+2);s=ba(this,g,e,n,c,f,d,y,v,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=h.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let h=m,g=x;h<g;h+=3){let S=a.getX(h),b=a.getX(h+1),_=a.getX(h+2);s=ba(this,o,e,n,c,f,d,S,b,_),s&&(s.faceIndex=Math.floor(h/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let h=u[m],g=o[h.materialIndex],S=Math.max(h.start,p.start),b=Math.min(l.count,Math.min(h.start+h.count,p.start+p.count));for(let _=S,M=b;_<M;_+=3){let y=_,v=_+1,T=_+2;s=ba(this,g,e,n,c,f,d,y,v,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=h.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let h=m,g=x;h<g;h+=3){let S=h,b=h+1,_=h+2;s=ba(this,o,e,n,c,f,d,S,b,_),s&&(s.faceIndex=Math.floor(h/3),t.push(s))}}}};function km(i,e,t,n,s,r,o,a){let l;if(e.side===Wt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Ki,a),l===null)return null;Ma.copy(a),Ma.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ma);return c<t.near||c>t.far?null:{distance:c,point:Ma.clone(),object:i}}function ba(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,ma),i.getVertexAttribute("position",l,ga),i.getVertexAttribute("position",c,_a);let f=km(i,e,t,n,ma,ga,_a,mf);if(f){let d=new P;ro.getBarycoord(mf,ma,ga,_a,d),s&&(i.getVertexAttribute("uv",a,xa),i.getVertexAttribute("uv",l,va),i.getVertexAttribute("uv",c,ya),f.uv=new oe().addScaledVector(xa,d.x).addScaledVector(va,d.y).addScaledVector(ya,d.z)),r&&(i.getVertexAttribute("uv1",a,xa),i.getVertexAttribute("uv1",l,va),i.getVertexAttribute("uv1",c,ya),f.uv1=new oe().addScaledVector(xa,d.x).addScaledVector(va,d.y).addScaledVector(ya,d.z)),o&&(i.getVertexAttribute("normal",a,ff),i.getVertexAttribute("normal",l,df),i.getVertexAttribute("normal",c,pf),f.normal=new P().addScaledVector(ff,d.x).addScaledVector(df,d.y).addScaledVector(pf,d.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new P,materialIndex:0};ro.getNormal(ma,ga,_a,u.normal),f.face=u,f.barycoord=d}return f}var Wr=new ut,gf=new ut,_f=new ut,xf=new ut,Xr=new ut,Ta=new P,oh=new dn,vf=new He,ah=new Gi,lo=class extends Qe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=dh,this.bindMatrix=new He,this.bindMatrixInverse=new He,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Gn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ta),this.boundingBox.expandByPoint(Ta)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new dn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ta),this.boundingSphere.expandByPoint(Ta)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oh.copy(this.boundingSphere),oh.applyMatrix4(s),e.ray.intersectsSphere(oh)!==!1&&(vf.copy(s).invert(),ah.copy(e.ray).applyMatrix4(vf),!(this.boundingBox!==null&&ah.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ah)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Xr.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Xr),n.x=Xr.x,n.y=Xr.y,n.z=Xr.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ut,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===dh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===pd?this.bindMatrixInverse.copy(this.bindMatrix).invert():ke("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;gf.fromBufferAttribute(s.attributes.skinIndex,e),_f.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Wr.copy(t),t.set(0,0,0,0)):(Wr.set(t.x,t.y,t.z,1),t.set(0,0,0)),Wr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=_f.getComponent(r);if(o!==0){let a=gf.getComponent(r);xf.copy(Wr).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(xf,o)}}return t.isVector4&&(t.w=Wr.w),t.applyMatrix4(this.bindMatrixInverse)}},cr=class extends Ft{constructor(){super(),this.isBone=!0,this.type="Bone"}},hr=class extends Ht{constructor(e=null,t=1,n=1,s,r,o,a,l,c=It,f=It,d,u){super(null,o,a,l,c,f,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},yf=new He,zm=new He,co=class i{constructor(e=[],t=[]){this.uuid=Cs(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ke("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new He)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new He;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:zm;yf.multiplyMatrices(a,t[r]),yf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new hr(t,e,e,Ln,mn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(ke("Skeleton: No bone found with UUID:",r),o=new cr),this.bones.push(o),this.boneInverses.push(new He().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Hi=class extends St{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Qs=new He,Sf=new He,wa=[],Mf=new Gn,Vm=new He,qr=new Qe,Yr=new dn,Wn=class extends Qe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Hi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Vm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qs),Mf.copy(e.boundingBox).applyMatrix4(Qs),this.boundingBox.union(Mf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new dn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qs),Yr.copy(e.boundingSphere).applyMatrix4(Qs),this.boundingSphere.union(Yr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(qr.geometry=this.geometry,qr.material=this.material,qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yr.copy(this.boundingSphere),Yr.applyMatrix4(n),e.ray.intersectsSphere(Yr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Qs),Sf.multiplyMatrices(n,Qs),qr.matrixWorld=Sf,qr.raycast(e,wa);for(let o=0,a=wa.length;o<a;o++){let l=wa[o];l.instanceId=r,l.object=this,t.push(l)}wa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Hi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new hr(new Float32Array(s*this.count),s,this.count,wl,mn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},gs=new dn,Gm=new oe(.5,.5),Aa=new P,Wi=class{constructor(e=new vn,t=new vn,n=new vn,s=new vn,r=new vn,o=new vn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=En,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],f=r[4],d=r[5],u=r[6],p=r[7],m=r[8],x=r[9],h=r[10],g=r[11],S=r[12],b=r[13],_=r[14],M=r[15];if(s[0].setComponents(c-o,p-f,g-m,M-S).normalize(),s[1].setComponents(c+o,p+f,g+m,M+S).normalize(),s[2].setComponents(c+a,p+d,g+x,M+b).normalize(),s[3].setComponents(c-a,p-d,g-x,M-b).normalize(),n)s[4].setComponents(l,u,h,_).normalize(),s[5].setComponents(c-l,p-u,g-h,M-_).normalize();else if(s[4].setComponents(c-l,p-u,g-h,M-_).normalize(),t===En)s[5].setComponents(c+l,p+u,g+h,M+_).normalize();else if(t===sr)s[5].setComponents(l,u,h,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(e){gs.center.set(0,0,0);let t=Gm.distanceTo(e.center);return gs.radius=.7071067811865476+t,gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Aa.x=s.normal.x>0?e.max.x:e.min.x,Aa.y=s.normal.y>0?e.max.y:e.min.y,Aa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Aa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bf=new He,Ka=class i{constructor(){this.coordinateSystem=En,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];bf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Wi),n[s].setFromProjectionMatrix(bf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Wi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Qa=class extends Hn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ja=new P,el=new P,Tf=new He,Zr=new Gi,Ea=new dn,lh=new P,wf=new P,tl=class extends Ft{constructor(e=new pt,t=new Qa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ja.fromBufferAttribute(t,s-1),el.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ja.distanceTo(el);e.setAttribute("lineDistance",new Xe(n,1))}else ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(s),Ea.radius+=r,e.ray.intersectsSphere(Ea)===!1)return;Tf.copy(s).invert(),Zr.copy(e.ray).applyMatrix4(Tf);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,f=n.index,u=n.attributes.position;if(f!==null){let p=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=p,h=m-1;x<h;x+=c){let g=f.getX(x),S=f.getX(x+1),b=Ra(this,e,Zr,l,g,S,x);b&&t.push(b)}if(this.isLineLoop){let x=f.getX(m-1),h=f.getX(p),g=Ra(this,e,Zr,l,x,h,m-1);g&&t.push(g)}}else{let p=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let x=p,h=m-1;x<h;x+=c){let g=Ra(this,e,Zr,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=Ra(this,e,Zr,l,m-1,p,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ra(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(ja.fromBufferAttribute(a,s),el.fromBufferAttribute(a,r),t.distanceSqToSegment(ja,el,lh,wf)>n)return;lh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(lh);if(!(c<e.near||c>e.far))return{distance:c,point:wf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Af=new P,Ef=new P,ho=class extends tl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Af.fromBufferAttribute(t,s),Ef.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Af.distanceTo(Ef);e.setAttribute("lineDistance",new Xe(n,1))}else ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ur=class extends Hn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Rf=new He,xh=new Gi,Ca=new dn,Pa=new P,fr=class extends Ft{constructor(e=new pt,t=new ur){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(s),Ca.radius+=r,e.ray.intersectsSphere(Ca)===!1)return;Rf.copy(s).invert(),xh.copy(e.ray).applyMatrix4(Rf);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let m=u,x=p;m<x;m++){let h=c.getX(m);Pa.fromBufferAttribute(d,h),Cf(Pa,h,l,s,e,t,this)}}else{let u=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let m=u,x=p;m<x;m++)Pa.fromBufferAttribute(d,m),Cf(Pa,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Cf(i,e,t,n,s,r,o){let a=xh.distanceSqToPoint(i);if(a<t){let l=new P;xh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var uo=class extends Ht{constructor(e=[],t=Ei,n,s,r,o,a,l,c,f){super(e,t,n,s,r,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xs=class extends Ht{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var wi=class extends Ht{constructor(e,t,n=qn,s,r,o,a=It,l=It,c,f=ii,d=1){if(f!==ii&&f!==ri)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,o,a,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new or(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},fo=class extends wi{constructor(e,t=qn,n=Ei,s,r,o=It,a=It,l,c=ii){let f={width:e,height:e,depth:1},d=[f,f,f,f,f,f];super(e,e,t,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},po=class extends Ht{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Pn=class i extends pt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],f=[],d=[],u=0,p=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(f,3)),this.setAttribute("uv",new Xe(d,2));function m(x,h,g,S,b,_,M,y,v,T,E){let R=_/v,L=M/T,B=_/2,D=M/2,k=y/2,V=v+1,N=T+1,z=0,J=0,q=new P;for(let te=0;te<N;te++){let le=te*L-D;for(let Te=0;Te<V;Te++){let qe=Te*R-B;q[x]=qe*S,q[h]=le*b,q[g]=k,c.push(q.x,q.y,q.z),q[x]=0,q[h]=0,q[g]=y>0?1:-1,f.push(q.x,q.y,q.z),d.push(Te/v),d.push(1-te/T),z+=1}}for(let te=0;te<T;te++)for(let le=0;le<v;le++){let Te=u+le+V*te,qe=u+le+V*(te+1),Z=u+(le+1)+V*(te+1),xe=u+(le+1)+V*te;l.push(Te,qe,xe),l.push(qe,Z,xe),J+=6}a.addGroup(p,J,E),p+=J,u+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var dr=class i extends pt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new P,f=new oe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=n+d/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),f.x=(o[u]/e+1)/2,f.y=(o[u+1]/e+1)/2,l.push(f.x,f.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Xe(o,3)),this.setAttribute("normal",new Xe(a,3)),this.setAttribute("uv",new Xe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Xn=class i extends pt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],d=[],u=[],p=[],m=0,x=[],h=n/2,g=0;S(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(f),this.setAttribute("position",new Xe(d,3)),this.setAttribute("normal",new Xe(u,3)),this.setAttribute("uv",new Xe(p,2));function S(){let _=new P,M=new P,y=0,v=(t-e)/n;for(let T=0;T<=r;T++){let E=[],R=T/r,L=R*(t-e)+e;for(let B=0;B<=s;B++){let D=B/s,k=D*l+a,V=Math.sin(k),N=Math.cos(k);M.x=L*V,M.y=-R*n+h,M.z=L*N,d.push(M.x,M.y,M.z),_.set(V,v,N).normalize(),u.push(_.x,_.y,_.z),p.push(D,1-R),E.push(m++)}x.push(E)}for(let T=0;T<s;T++)for(let E=0;E<r;E++){let R=x[E][T],L=x[E+1][T],B=x[E+1][T+1],D=x[E][T+1];(e>0||E!==0)&&(f.push(R,L,D),y+=3),(t>0||E!==r-1)&&(f.push(L,B,D),y+=3)}c.addGroup(g,y,0),g+=y}function b(_){let M=m,y=new oe,v=new P,T=0,E=_===!0?e:t,R=_===!0?1:-1;for(let B=1;B<=s;B++)d.push(0,h*R,0),u.push(0,R,0),p.push(.5,.5),m++;let L=m;for(let B=0;B<=s;B++){let k=B/s*l+a,V=Math.cos(k),N=Math.sin(k);v.x=E*N,v.y=h*R,v.z=E*V,d.push(v.x,v.y,v.z),u.push(0,R,0),y.x=V*.5+.5,y.y=N*.5*R+.5,p.push(y.x,y.y),m++}for(let B=0;B<s;B++){let D=M+B,k=L+B;_===!0?f.push(k,k+1,D):f.push(k+1,k,D),T+=3}c.addGroup(g,T,_===!0?1:2),g+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},mo=class i extends Xn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let f=n[s],u=n[s+1]-f,p=(o-f)/u;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new oe:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,s=[],r=[],o=[],a=new P,l=new He;for(let p=0;p<=e;p++){let m=p/e;s[p]=this.getTangentAt(m,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);f<=c&&(c=f,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(nt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,m))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(nt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},pr=class extends yn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new oe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*f-p*d+this.aX,c=u*d+p*f+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},nl=class extends pr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function eu(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,f,d){let u=(o-r)/c-(a-r)/(c+f)+(a-o)/f,p=(a-o)/f-(l-o)/(f+d)+(l-a)/d;u*=f,p*=f,s(o,a,u,p)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Pf=new P,If=new P,ch=new eu,hh=new eu,uh=new eu,mr=class extends yn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,f;this.closed||a>0?c=s[(a-1)%r]:(If.subVectors(s[0],s[1]).add(s[0]),c=If);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(Pf.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Pf),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),p),x=Math.pow(d.distanceToSquared(u),p),h=Math.pow(u.distanceToSquared(f),p);x<1e-4&&(x=1),m<1e-4&&(m=x),h<1e-4&&(h=x),ch.initNonuniformCatmullRom(c.x,d.x,u.x,f.x,m,x,h),hh.initNonuniformCatmullRom(c.y,d.y,u.y,f.y,m,x,h),uh.initNonuniformCatmullRom(c.z,d.z,u.z,f.z,m,x,h)}else this.curveType==="catmullrom"&&(ch.initCatmullRom(c.x,d.x,u.x,f.x,this.tension),hh.initCatmullRom(c.y,d.y,u.y,f.y,this.tension),uh.initCatmullRom(c.z,d.z,u.z,f.z,this.tension));return n.set(ch.calc(l),hh.calc(l),uh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Lf(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Hm(i,e){let t=1-i;return t*t*e}function Wm(i,e){return 2*(1-i)*i*e}function Xm(i,e){return i*i*e}function $r(i,e,t,n){return Hm(i,e)+Wm(i,t)+Xm(i,n)}function qm(i,e){let t=1-i;return t*t*t*e}function Ym(i,e){let t=1-i;return 3*t*t*i*e}function Zm(i,e){return 3*(1-i)*i*i*e}function Jm(i,e){return i*i*i*e}function Kr(i,e,t,n,s){return qm(i,e)+Ym(i,t)+Zm(i,n)+Jm(i,s)}var go=class extends yn{constructor(e=new oe,t=new oe,n=new oe,s=new oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new oe){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Kr(e,s.x,r.x,o.x,a.x),Kr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},il=class extends yn{constructor(e=new P,t=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Kr(e,s.x,r.x,o.x,a.x),Kr(e,s.y,r.y,o.y,a.y),Kr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_o=class extends yn{constructor(e=new oe,t=new oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new oe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sl=class extends yn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xo=class extends yn{constructor(e=new oe,t=new oe,n=new oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new oe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set($r(e,s.x,r.x,o.x),$r(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vo=class extends yn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set($r(e,s.x,r.x,o.x),$r(e,s.y,r.y,o.y),$r(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yo=class extends yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new oe){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],f=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Lf(a,l.x,c.x,f.x,d.x),Lf(a,l.y,c.y,f.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new oe().fromArray(s))}return this}},rl=Object.freeze({__proto__:null,ArcCurve:nl,CatmullRomCurve3:mr,CubicBezierCurve:go,CubicBezierCurve3:il,EllipseCurve:pr,LineCurve:_o,LineCurve3:sl,QuadraticBezierCurve:xo,QuadraticBezierCurve3:vo,SplineCurve:yo}),ol=class extends yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let f=l[c];n&&n.equals(f)||(t.push(f),n=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new rl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},So=class extends ol{constructor(e){super(),this.type="Path",this.currentPoint=new oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new _o(this.currentPoint.clone(),new oe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new xo(this.currentPoint.clone(),new oe(e,t),new oe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new go(this.currentPoint.clone(),new oe(e,t),new oe(n,s),new oe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new yo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+c,t+f,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new pr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Xi=class extends So{constructor(e){super(e),this.uuid=Cs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new So().fromJSON(s))}return this}};function $m(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Pd(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=t0(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let f=a,d=l;for(let u=t;u<s;u+=t){let p=i[u],m=i[u+1];p<a&&(a=p),m<l&&(l=m),p>f&&(f=p),m>d&&(d=m)}c=Math.max(f-a,d-l),c=c!==0?32767/c:0}return Mo(r,o,t,a,l,c,0),o}function Pd(i,e,t,n,s){let r;if(s===f0(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Df(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Df(o/n|0,i[o],i[o+1],r);return r&&gr(r,r.next)&&(To(r),r=r.next),r}function vs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(gr(t,t.next)||Pt(t.prev,t,t.next)===0)){if(To(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Mo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&o0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Qm(i,n,s,r):Km(i)){e.push(l.i,i.i,c.i),To(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=jm(vs(i),e),Mo(i,e,t,n,s,r,2)):o===2&&e0(i,e,t,n,s,r):Mo(vs(i),e,t,n,s,r,1);break}}}function Km(i){let e=i.prev,t=i,n=i.next;if(Pt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,f=Math.min(s,r,o),d=Math.min(a,l,c),u=Math.max(s,r,o),p=Math.max(a,l,c),m=n.next;for(;m!==e;){if(m.x>=f&&m.x<=u&&m.y>=d&&m.y<=p&&Jr(s,a,r,l,o,c,m.x,m.y)&&Pt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Qm(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Pt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,f=s.y,d=r.y,u=o.y,p=Math.min(a,l,c),m=Math.min(f,d,u),x=Math.max(a,l,c),h=Math.max(f,d,u),g=vh(p,m,e,t,n),S=vh(x,h,e,t,n),b=i.prevZ,_=i.nextZ;for(;b&&b.z>=g&&_&&_.z<=S;){if(b.x>=p&&b.x<=x&&b.y>=m&&b.y<=h&&b!==s&&b!==o&&Jr(a,f,l,d,c,u,b.x,b.y)&&Pt(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=p&&_.x<=x&&_.y>=m&&_.y<=h&&_!==s&&_!==o&&Jr(a,f,l,d,c,u,_.x,_.y)&&Pt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=g;){if(b.x>=p&&b.x<=x&&b.y>=m&&b.y<=h&&b!==s&&b!==o&&Jr(a,f,l,d,c,u,b.x,b.y)&&Pt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=S;){if(_.x>=p&&_.x<=x&&_.y>=m&&_.y<=h&&_!==s&&_!==o&&Jr(a,f,l,d,c,u,_.x,_.y)&&Pt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function jm(i,e){let t=i;do{let n=t.prev,s=t.next.next;!gr(n,s)&&Ld(n,t,t.next,s)&&bo(n,s)&&bo(s,n)&&(e.push(n.i,t.i,s.i),To(t),To(t.next),t=i=s),t=t.next}while(t!==i);return vs(t)}function e0(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&c0(o,a)){let l=Dd(o,a);o=vs(o,o.next),l=vs(l,l.next),Mo(o,e,t,n,s,r,0),Mo(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function t0(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Pd(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(l0(c))}s.sort(n0);for(let r=0;r<s.length;r++)t=i0(s[r],t);return t}function n0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function i0(i,e){let t=s0(i,e);if(!t)return e;let n=Dd(t,i);return vs(n,n.next),vs(t,t.next)}function s0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(gr(i,t))return t;do{if(gr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,o=t.x<t.next.x?t:t.next,d===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,f=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Id(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);bo(t,i)&&(d<f||d===f&&(t.x>o.x||t.x===o.x&&r0(o,t)))&&(o=t,f=d)}t=t.next}while(t!==a);return o}function r0(i,e){return Pt(i.prev,i,e.prev)<0&&Pt(e.next,i,i.next)<0}function o0(i,e,t,n){let s=i;do s.z===0&&(s.z=vh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,a0(s)}function a0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function vh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function l0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Id(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Jr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Id(i,e,t,n,s,r,o,a)}function c0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!h0(i,e)&&(bo(i,e)&&bo(e,i)&&u0(i,e)&&(Pt(i.prev,i,e.prev)||Pt(i,e.prev,e))||gr(i,e)&&Pt(i.prev,i,i.next)>0&&Pt(e.prev,e,e.next)>0)}function Pt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function gr(i,e){return i.x===e.x&&i.y===e.y}function Ld(i,e,t,n){let s=La(Pt(i,e,t)),r=La(Pt(i,e,n)),o=La(Pt(t,n,i)),a=La(Pt(t,n,e));return!!(s!==r&&o!==a||s===0&&Ia(i,t,e)||r===0&&Ia(i,n,e)||o===0&&Ia(t,i,n)||a===0&&Ia(t,e,n))}function Ia(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function La(i){return i>0?1:i<0?-1:0}function h0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ld(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function bo(i,e){return Pt(i.prev,i,i.next)<0?Pt(i,e,i.next)>=0&&Pt(i,i.prev,e)>=0:Pt(i,e,i.prev)<0||Pt(i,i.next,e)<0}function u0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Dd(i,e){let t=yh(i.i,i.x,i.y),n=yh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Df(i,e,t,n){let s=yh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function To(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function yh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function f0(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Sh=class{static triangulate(e,t,n=2){return $m(e,t,n)}},_s=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Nf(e),Uf(n,e);let o=e.length;t.forEach(Nf);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Uf(n,t[l]);let a=Sh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Nf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Uf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ys=class i extends pt{constructor(e=new Xi([new oe(.5,.5),new oe(-.5,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Xe(s,3)),this.setAttribute("uv",new Xe(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,h=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:d0,b,_=!1,M,y,v,T;if(g){b=g.getSpacedPoints(f),_=!0,u=!1;let Y=g.isCatmullRomCurve3?g.closed:!1;M=g.computeFrenetFrames(f,Y),y=new P,v=new P,T=new P}u||(h=0,p=0,m=0,x=0);let E=a.extractPoints(c),R=E.shape,L=E.holes;!_s.isClockWise(R)&&(R=R.reverse());for(let Y=0,ae=L.length;Y<ae;Y++){let ne=L[Y];_s.isClockWise(ne)&&(L[Y]=ne.reverse())}function D(Y){let ne=10000000000000001e-36,Se=Y[0];for(let ue=1;ue<=Y.length;ue++){let $e=ue%Y.length,Ne=Y[$e],st=Ne.x-Se.x,at=Ne.y-Se.y,dt=st*st+at*at,O=Math.max(Math.abs(Ne.x),Math.abs(Ne.y),Math.abs(Se.x),Math.abs(Se.y)),Ot=ne*O*O;if(dt<=Ot){Y.splice($e,1),ue--;continue}Se=Ne}}D(R),L.forEach(D);let k=L.length,V=R;for(let Y=0;Y<k;Y++){let ae=L[Y];R=R.concat(ae)}function N(Y,ae,ne){return ae||Ge("ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(ae,ne)}let z=R.length;function J(Y,ae,ne){let Se,ue,$e,Ne=Y.x-ae.x,st=Y.y-ae.y,at=ne.x-Y.x,dt=ne.y-Y.y,O=Ne*Ne+st*st,Ot=Ne*dt-st*at;if(Math.abs(Ot)>Number.EPSILON){let rt=Math.sqrt(O),vt=Math.sqrt(at*at+dt*dt),fe=ae.x-st/rt,Dt=ae.y+Ne/rt,Ve=ne.x-dt/vt,Je=ne.y+at/vt,C=((Ve-fe)*dt-(Je-Dt)*at)/(Ne*dt-st*at);Se=fe+Ne*C-Y.x,ue=Dt+st*C-Y.y;let w=Se*Se+ue*ue;if(w<=2)return new oe(Se,ue);$e=Math.sqrt(w/2)}else{let rt=!1;Ne>Number.EPSILON?at>Number.EPSILON&&(rt=!0):Ne<-Number.EPSILON?at<-Number.EPSILON&&(rt=!0):Math.sign(st)===Math.sign(dt)&&(rt=!0),rt?(Se=-st,ue=Ne,$e=Math.sqrt(O)):(Se=Ne,ue=st,$e=Math.sqrt(O/2))}return new oe(Se/$e,ue/$e)}let q=[];for(let Y=0,ae=V.length,ne=ae-1,Se=Y+1;Y<ae;Y++,ne++,Se++)ne===ae&&(ne=0),Se===ae&&(Se=0),q[Y]=J(V[Y],V[ne],V[Se]);let te=[],le,Te=q.concat();for(let Y=0,ae=k;Y<ae;Y++){let ne=L[Y];le=[];for(let Se=0,ue=ne.length,$e=ue-1,Ne=Se+1;Se<ue;Se++,$e++,Ne++)$e===ue&&($e=0),Ne===ue&&(Ne=0),le[Se]=J(ne[Se],ne[$e],ne[Ne]);te.push(le),Te=Te.concat(le)}let qe;if(h===0)qe=_s.triangulateShape(V,L);else{let Y=[],ae=[];for(let ne=0;ne<h;ne++){let Se=ne/h,ue=p*Math.cos(Se*Math.PI/2),$e=m*Math.sin(Se*Math.PI/2)+x;for(let Ne=0,st=V.length;Ne<st;Ne++){let at=N(V[Ne],q[Ne],$e);ve(at.x,at.y,-ue),Se===0&&Y.push(at)}for(let Ne=0,st=k;Ne<st;Ne++){let at=L[Ne];le=te[Ne];let dt=[];for(let O=0,Ot=at.length;O<Ot;O++){let rt=N(at[O],le[O],$e);ve(rt.x,rt.y,-ue),Se===0&&dt.push(rt)}Se===0&&ae.push(dt)}}qe=_s.triangulateShape(Y,ae)}let Z=qe.length,xe=m+x;for(let Y=0;Y<z;Y++){let ae=u?N(R[Y],Te[Y],xe):R[Y];_?(v.copy(M.normals[0]).multiplyScalar(ae.x),y.copy(M.binormals[0]).multiplyScalar(ae.y),T.copy(b[0]).add(v).add(y),ve(T.x,T.y,T.z)):ve(ae.x,ae.y,0)}for(let Y=1;Y<=f;Y++)for(let ae=0;ae<z;ae++){let ne=u?N(R[ae],Te[ae],xe):R[ae];_?(v.copy(M.normals[Y]).multiplyScalar(ne.x),y.copy(M.binormals[Y]).multiplyScalar(ne.y),T.copy(b[Y]).add(v).add(y),ve(T.x,T.y,T.z)):ve(ne.x,ne.y,d/f*Y)}for(let Y=h-1;Y>=0;Y--){let ae=Y/h,ne=p*Math.cos(ae*Math.PI/2),Se=m*Math.sin(ae*Math.PI/2)+x;for(let ue=0,$e=V.length;ue<$e;ue++){let Ne=N(V[ue],q[ue],Se);ve(Ne.x,Ne.y,d+ne)}for(let ue=0,$e=L.length;ue<$e;ue++){let Ne=L[ue];le=te[ue];for(let st=0,at=Ne.length;st<at;st++){let dt=N(Ne[st],le[st],Se);_?ve(dt.x,dt.y+b[f-1].y,b[f-1].x+ne):ve(dt.x,dt.y,d+ne)}}}$(),De();function $(){let Y=s.length/3;if(u){let ae=0,ne=z*ae;for(let Se=0;Se<Z;Se++){let ue=qe[Se];Oe(ue[2]+ne,ue[1]+ne,ue[0]+ne)}ae=f+h*2,ne=z*ae;for(let Se=0;Se<Z;Se++){let ue=qe[Se];Oe(ue[0]+ne,ue[1]+ne,ue[2]+ne)}}else{for(let ae=0;ae<Z;ae++){let ne=qe[ae];Oe(ne[2],ne[1],ne[0])}for(let ae=0;ae<Z;ae++){let ne=qe[ae];Oe(ne[0]+z*f,ne[1]+z*f,ne[2]+z*f)}}n.addGroup(Y,s.length/3-Y,0)}function De(){let Y=s.length/3,ae=0;he(V,ae),ae+=V.length;for(let ne=0,Se=L.length;ne<Se;ne++){let ue=L[ne];he(ue,ae),ae+=ue.length}n.addGroup(Y,s.length/3-Y,1)}function he(Y,ae){let ne=Y.length;for(;--ne>=0;){let Se=ne,ue=ne-1;ue<0&&(ue=Y.length-1);for(let $e=0,Ne=f+h*2;$e<Ne;$e++){let st=z*$e,at=z*($e+1),dt=ae+Se+st,O=ae+ue+st,Ot=ae+ue+at,rt=ae+Se+at;Ee(dt,O,Ot,rt)}}}function ve(Y,ae,ne){l.push(Y),l.push(ae),l.push(ne)}function Oe(Y,ae,ne){Fe(Y),Fe(ae),Fe(ne);let Se=s.length/3,ue=S.generateTopUV(n,s,Se-3,Se-2,Se-1);je(ue[0]),je(ue[1]),je(ue[2])}function Ee(Y,ae,ne,Se){Fe(Y),Fe(ae),Fe(Se),Fe(ae),Fe(ne),Fe(Se);let ue=s.length/3,$e=S.generateSideWallUV(n,s,ue-6,ue-3,ue-2,ue-1);je($e[0]),je($e[1]),je($e[3]),je($e[1]),je($e[2]),je($e[3])}function Fe(Y){s.push(l[Y*3+0]),s.push(l[Y*3+1]),s.push(l[Y*3+2])}function je(Y){r.push(Y.x),r.push(Y.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return p0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new rl[s.type]().fromJSON(s)),new i(n,e.options)}},d0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],f=e[s*3+1];return[new oe(r,o),new oe(a,l),new oe(c,f)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],f=e[n*3+1],d=e[n*3+2],u=e[s*3],p=e[s*3+1],m=e[s*3+2],x=e[r*3],h=e[r*3+1],g=e[r*3+2];return Math.abs(a-f)<Math.abs(o-c)?[new oe(o,1-l),new oe(c,1-d),new oe(u,1-m),new oe(x,1-g)]:[new oe(a,1-l),new oe(f,1-d),new oe(p,1-m),new oe(h,1-g)]}};function p0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var wo=class i extends pt{constructor(e=[new oe(0,-.5),new oe(.5,0),new oe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=nt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],f=1/t,d=new P,u=new oe,p=new P,m=new P,x=new P,h=0,g=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:h=e[S+1].x-e[S].x,g=e[S+1].y-e[S].y,p.x=g*1,p.y=-h,p.z=g*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:h=e[S+1].x-e[S].x,g=e[S+1].y-e[S].y,p.x=g*1,p.y=-h,p.z=g*0,m.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(m)}for(let S=0;S<=t;S++){let b=n+S*f*s,_=Math.sin(b),M=Math.cos(b);for(let y=0;y<=e.length-1;y++){d.x=e[y].x*_,d.y=e[y].y,d.z=e[y].x*M,o.push(d.x,d.y,d.z),u.x=S/t,u.y=y/(e.length-1),a.push(u.x,u.y);let v=l[3*y+0]*_,T=l[3*y+1],E=l[3*y+0]*M;c.push(v,T,E)}}for(let S=0;S<t;S++)for(let b=0;b<e.length-1;b++){let _=b+S*e.length,M=_,y=_+e.length,v=_+e.length+1,T=_+1;r.push(M,y,T),r.push(v,T,y)}this.setIndex(r),this.setAttribute("position",new Xe(o,3)),this.setAttribute("uv",new Xe(a,2)),this.setAttribute("normal",new Xe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Sn=class i extends pt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,f=l+1,d=e/a,u=t/l,p=[],m=[],x=[],h=[];for(let g=0;g<f;g++){let S=g*u-o;for(let b=0;b<c;b++){let _=b*d-r;m.push(_,-S,0),x.push(0,0,1),h.push(b/a),h.push(1-g/l)}}for(let g=0;g<l;g++)for(let S=0;S<a;S++){let b=S+c*g,_=S+c*(g+1),M=S+1+c*(g+1),y=S+1+c*g;p.push(b,_,y),p.push(_,M,y)}this.setIndex(p),this.setAttribute("position",new Xe(m,3)),this.setAttribute("normal",new Xe(x,3)),this.setAttribute("uv",new Xe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ln=class i extends pt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,f=[],d=new P,u=new P,p=[],m=[],x=[],h=[];for(let g=0;g<=n;g++){let S=[],b=g/n,_=o+b*a,M=e*Math.cos(_),y=Math.sqrt(e*e-M*M),v=0;g===0&&o===0?v=.5/t:g===n&&l===Math.PI&&(v=-.5/t);for(let T=0;T<=t;T++){let E=T/t,R=s+E*r;d.x=-y*Math.cos(R),d.y=M,d.z=y*Math.sin(R),m.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),h.push(E+v,1-b),S.push(c++)}f.push(S)}for(let g=0;g<n;g++)for(let S=0;S<t;S++){let b=f[g][S+1],_=f[g][S],M=f[g+1][S],y=f[g+1][S+1];(g!==0||o>0)&&p.push(b,_,y),(g!==n-1||l<Math.PI)&&p.push(_,M,y)}this.setIndex(p),this.setAttribute("position",new Xe(m,3)),this.setAttribute("normal",new Xe(x,3)),this.setAttribute("uv",new Xe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var qi=class i extends pt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],f=[],d=[],u=new P,p=new P,m=new P;for(let x=0;x<=n;x++){let h=o+x/n*a;for(let g=0;g<=s;g++){let S=g/s*r;p.x=(e+t*Math.cos(h))*Math.cos(S),p.y=(e+t*Math.cos(h))*Math.sin(S),p.z=t*Math.sin(h),c.push(p.x,p.y,p.z),u.x=e*Math.cos(S),u.y=e*Math.sin(S),m.subVectors(p,u).normalize(),f.push(m.x,m.y,m.z),d.push(g/s),d.push(x/n)}}for(let x=1;x<=n;x++)for(let h=1;h<=s;h++){let g=(s+1)*x+h-1,S=(s+1)*(x-1)+h-1,b=(s+1)*(x-1)+h,_=(s+1)*x+h;l.push(g,S,_),l.push(S,b,_)}this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(f,3)),this.setAttribute("uv",new Xe(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Ao=class i extends pt{constructor(e=new vo(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new P,l=new P,c=new oe,f=new P,d=[],u=[],p=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Xe(d,3)),this.setAttribute("normal",new Xe(u,3)),this.setAttribute("uv",new Xe(p,2));function x(){for(let b=0;b<t;b++)h(b);h(r===!1?t:0),S(),g()}function h(b){f=e.getPointAt(b/t,f);let _=o.normals[b],M=o.binormals[b];for(let y=0;y<=s;y++){let v=y/s*Math.PI*2,T=Math.sin(v),E=-Math.cos(v);l.x=E*_.x+T*M.x,l.y=E*_.y+T*M.y,l.z=E*_.z+T*M.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=f.x+n*l.x,a.y=f.y+n*l.y,a.z=f.z+n*l.z,d.push(a.x,a.y,a.z)}}function g(){for(let b=1;b<=t;b++)for(let _=1;_<=s;_++){let M=(s+1)*(b-1)+(_-1),y=(s+1)*b+(_-1),v=(s+1)*b+_,T=(s+1)*(b-1)+_;m.push(M,y,T),m.push(y,v,T)}}function S(){for(let b=0;b<=t;b++)for(let _=0;_<=s;_++)c.x=b/t,c.y=_/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new rl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Ps(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Ff(s))s.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Ff(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function cn(i){let e={};for(let t=0;t<i.length;t++){let n=Ps(i[t]);for(let s in n)e[s]=n[s]}return e}function Ff(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function m0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function tu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var Nd={clone:Ps,merge:cn},g0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qt=class extends Hn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=g0,this.fragmentShader=_0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ps(e.uniforms),this.uniformsGroups=m0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Le().setHex(s.value);break;case"v2":this.uniforms[n].value=new oe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new P().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ut().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ze().fromArray(s.value);break;case"m4":this.uniforms[n].value=new He().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},al=class extends Qt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ke=class extends Hn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ho,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Eo=class extends Ke{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new oe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return nt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Rn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Rn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ro=class extends Hn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ho,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=yl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ai=class extends Hn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ll=class extends Hn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function js(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Da(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Yi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},cl=class extends Yi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mh,endingEnd:mh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case gh:r=e,a=2*t-n;break;case _h:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case gh:o=e,l=2*n-t;break;case _h:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,f=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,f=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,m=(n-t)/(s-t),x=m*m,h=x*m,g=-u*h+2*u*x-u*m,S=(1+u)*h+(-1.5-2*u)*x+(-.5+u)*m+1,b=(-1-p)*h+(1.5+p)*x+.5*m,_=p*h-p*x;for(let M=0;M!==a;++M)r[M]=g*o[f+M]+S*o[c+M]+b*o[l+M]+_*o[d+M];return r}},hl=class extends Yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,f=(n-t)/(s-t),d=1-f;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*f;return r}},ul=class extends Yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},fl=class extends Yi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,f=this.inTangents,d=this.outTangents;if(!f||!d){let m=(n-t)/(s-t),x=1-m;for(let h=0;h!==a;++h)r[h]=o[c+h]*x+o[l+h]*m;return r}let u=a*2,p=e-1;for(let m=0;m!==a;++m){let x=o[c+m],h=o[l+m],g=p*u+m*2,S=d[g],b=d[g+1],_=e*u+m*2,M=f[_],y=f[_+1],v=v0(n,t,S,M,s);r[m]=Ud(v,x,b,y,h)}return r}};function Ud(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function x0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function v0(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Ud(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=x0(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Mn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=js(t,this.TimeBufferType),this.values=js(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:js(e.times,Array),values:js(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Da(e.settings)&&(n.settings={inTangents:js(e.settings.inTangents,Array),outTangents:js(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new fl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Qr:t=this.InterpolantFactoryMethodDiscrete;break;case Ya:t=this.InterpolantFactoryMethodLinear;break;case Oa:t=this.InterpolantFactoryMethodSmooth;break;case ph:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qr;case this.InterpolantFactoryMethodLinear:return Ya;case this.InterpolantFactoryMethodSmooth:return Oa;case this.InterpolantFactoryMethodBezier:return ph}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Da(this.settings)&&(Of(this.settings.inTangents,e),Of(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Da(this.settings)&&(Bf(this.settings.inTangents,e),Bf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ge("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ge("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ge("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Ge("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&xm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ge("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Oa,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],f=e[a+1];if(c!==f&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*n,u=d-n,p=d+n;for(let m=0;m!==n;++m){let x=t[d+m];if(x!==t[u+m]||x!==t[p+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,u=o*n;for(let p=0;p!==n;++p)t[u+p]=t[d+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Da(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Of(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Bf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Mn.prototype.ValueTypeName="";Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=Ya;var Zi=class extends Mn{constructor(e,t,n){super(e,t,n)}};Zi.prototype.ValueTypeName="bool";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Qr;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var dl=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}};dl.prototype.ValueTypeName="color";var pl=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}};pl.prototype.ValueTypeName="number";var ml=class extends Yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let f=c+a;c!==f;c+=4)Lt.slerpFlat(r,0,o,c-a,o,c,l);return r}},Co=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ml(this.times,this.values,this.getValueSize(),e)}};Co.prototype.ValueTypeName="quaternion";Co.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends Mn{constructor(e,t,n){super(e,t,n)}};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Qr;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var gl=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}};gl.prototype.ValueTypeName="vector";var _l=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,d){return c.push(f,d),this},this.removeHandler=function(f){let d=c.indexOf(f);return d!==-1&&c.splice(d,2),this},this.getHandler=function(f){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],m=c[d+1];if(p.global&&(p.lastIndex=0),p.test(f))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Fd=new _l,xl=class{constructor(e){this.manager=e!==void 0?e:Fd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};xl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ss=class extends Ft{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Po=class extends Ss{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},fh=new He,kf=new P,zf=new P,_r=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.mapType=pn,this.map=null,this.mapPass=null,this.matrix=new He,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wi,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;kf.setFromMatrixPosition(e.matrixWorld),t.position.copy(kf),zf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){fh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(fh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===sr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(fh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Na=new P,Ua=new Lt,ti=new P,Io=class extends Ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new He,this.projectionMatrix=new He,this.projectionMatrixInverse=new He,this.coordinateSystem=En,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Na,Ua,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Na,Ua,ti.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Na,Ua,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Na,Ua,ti.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Vi=new P,Vf=new oe,Gf=new oe,$t=class extends Io{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=no*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Oc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return no*2*Math.atan(Math.tan(Oc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vi.x,Vi.y).multiplyScalar(-e/Vi.z),Vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vi.x,Vi.y).multiplyScalar(-e/Vi.z)}getViewSize(e,t){return this.getViewBounds(e,Vf,Gf),t.subVectors(Gf,Vf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Oc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Mh=class extends _r{constructor(){super(new $t(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=no*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Lo=class extends Ss{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Mh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},bh=class extends _r{constructor(){super(new $t(90,1,.5,500)),this.isPointLightShadow=!0}},Do=class extends Ss{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new bh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ms=class extends Io{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Th=class extends _r{constructor(){super(new Ms(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$i=class extends Ss{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.shadow=new Th}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var er=-90,tr=1,xr=class extends Ft{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $t(er,tr,e,t);s.layers=this.layers,this.add(s);let r=new $t(er,tr,e,t);r.layers=this.layers,this.add(r);let o=new $t(er,tr,e,t);o.layers=this.layers,this.add(o);let a=new $t(er,tr,e,t);a.layers=this.layers,this.add(a);let l=new $t(er,tr,e,t);l.layers=this.layers,this.add(l);let c=new $t(er,tr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===En)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===sr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,f]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;e.isWebGLRenderer===!0?h=e.state.buffers.depth.getReversed():h=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(d,u,p),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},vl=class extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var nu="\\[\\]\\.:\\/",y0=new RegExp("["+nu+"]","g"),iu="[^"+nu+"]",S0="[^"+nu.replace("\\.","")+"]",M0=/((?:WC+[\/:])*)/.source.replace("WC",iu),b0=/(WCOD+)?/.source.replace("WCOD",S0),T0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",iu),w0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",iu),A0=new RegExp("^"+M0+b0+T0+w0+"$"),E0=["material","materials","bones","map"],Fa=["__proto__","constructor","prototype"],wh=class{constructor(e,t,n){let s=n||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Rt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(y0,"")}static parseTrackName(e){let t=A0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);E0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(Fa.includes(n)||Fa.includes(t.objectIndex)||Fa.includes(s)||Fa.includes(r)){Ge("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ge("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ge("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ge("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ge("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ge("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Ge("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Ge("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=wh;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var E1=new Float32Array(1);var Hf=new He,No=class{constructor(e,t,n=0,s=1/0){this.ray=new Gi(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ar,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ge("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Hf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hf),this}intersectObject(e,t=!0,n=[]){return Ah(e,this,n,t),n.sort(Wf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Ah(e[s],this,n,t);return n.sort(Wf),n}};function Wf(i,e){return i.distance-e.distance}function Ah(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Ah(r[o],e,t,!0)}}var Eh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function su(i,e,t,n){let s=R0(n);switch(t){case Xh:return i*e;case wl:return i*e/s.components*s.byteLength;case Al:return i*e/s.components*s.byteLength;case ji:return i*e*2/s.components*s.byteLength;case El:return i*e*2/s.components*s.byteLength;case qh:return i*e*3/s.components*s.byteLength;case Ln:return i*e*4/s.components*s.byteLength;case Rl:return i*e*4/s.components*s.byteLength;case Oo:case Bo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ko:case zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pl:case Ll:return Math.max(i,16)*Math.max(e,8)/4;case Cl:case Il:return Math.max(i,8)*Math.max(e,8)/2;case Dl:case Nl:case Fl:case Ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ul:case Vo:case Bl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case kl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Vl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Gl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Wl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ql:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Jl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case $l:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Kl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ql:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case jl:case ec:case tc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case nc:case ic:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Go:case sc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function R0(i){switch(i){case pn:case Vh:return{byteLength:1,components:1};case Mr:case Gh:case bn:return{byteLength:2,components:1};case bl:case Tl:return{byteLength:2,components:4};case qn:case Ml:case mn:return{byteLength:4,components:1};case Hh:case Wh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function sp(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function P0(i){let e=new WeakMap;function t(l,c){let f=l.array,d=l.usage,u=f.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,f,d),l.onUploadCallback();let m;if(f instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)m=i.HALF_FLOAT;else if(f instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)m=i.SHORT;else if(f instanceof Uint32Array)m=i.UNSIGNED_INT;else if(f instanceof Int32Array)m=i.INT;else if(f instanceof Int8Array)m=i.BYTE;else if(f instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:p,type:m,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,f){let d=c.array,u=c.updateRanges;if(i.bindBuffer(f,l),u.length===0)i.bufferSubData(f,0,d);else{u.sort(s);let p=0;for(let m=1;m<u.length;m++){let x=u[p],h=u[m];h.start<=x.start+x.count+1?x.count=Math.max(x.count,h.start+h.count-x.start):(++p,u[p]=h)}u.length=p+1;for(let m=0,x=u.length;m<x;m++){let h=u[m];i.bufferSubData(f,h.start*d.BYTES_PER_ELEMENT,d,h.start,h.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=e.get(l);if(f===void 0)e.set(l,t(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,l,c),f.version=l.version}}return{get:r,remove:o,update:a}}var I0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,L0=`#ifdef USE_ALPHAHASH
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
#endif`,D0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,N0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,U0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,F0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,O0=`#ifdef USE_AOMAP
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
#endif`,B0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,k0=`#ifdef USE_BATCHING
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
#endif`,z0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,V0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,G0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,H0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,W0=`#ifdef USE_IRIDESCENCE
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
#endif`,X0=`#ifdef USE_BUMPMAP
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
#endif`,q0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,K0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,j0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,eg=`#define PI 3.141592653589793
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
} // validated`,tg=`vec3 transformedNormal = objectNormal;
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
#endif`,ng=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ig=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,og="gl_FragColor = linearToOutputTexel( gl_FragColor );",ag=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lg=`#ifdef USE_ENVMAP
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
#endif`,cg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,hg=`#ifdef USE_ENVMAP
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
#endif`,ug=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fg=`#ifdef USE_ENVMAP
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
#endif`,dg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_g=`#ifdef USE_GRADIENTMAP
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
}`,xg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Mg=`#ifdef USE_ANISOTROPY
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
#endif`,bg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Eg=`PhysicalMaterial material;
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
#endif`,Rg=`uniform sampler2D dfgLUT;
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
}`,Cg=`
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
#endif`,Pg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ig=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Dg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ng=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ug=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Og=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zg=`#if defined( USE_POINTS_UV )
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
#endif`,Vg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Xg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qg=`#ifdef USE_MORPHTARGETS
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
#endif`,Yg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,jg=`#ifdef USE_NORMALMAP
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
#endif`,e_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,t_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,n_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,i_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,s_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,r_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,o_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,a_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,l_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,c_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,h_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,u_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,f_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,m_=`float getShadowMask() {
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
}`,g_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,__=`#ifdef USE_SKINNING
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
#endif`,x_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,v_=`#ifdef USE_SKINNING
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
#endif`,y_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,S_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,M_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,b_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,T_=`#ifdef USE_TRANSMISSION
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
#endif`,w_=`#ifdef USE_TRANSMISSION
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
#endif`,A_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,P_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,I_=`uniform sampler2D t2D;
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
}`,L_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D_=`uniform float backgroundBlurriness;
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
}`,N_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F_=`#include <common>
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
}`,O_=`#if DEPTH_PACKING == 3200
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
}`,B_=`#define DISTANCE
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
}`,k_=`#define DISTANCE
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
}`,z_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,V_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G_=`uniform float scale;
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
}`,H_=`uniform vec3 diffuse;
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
}`,W_=`#include <common>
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
}`,X_=`uniform vec3 diffuse;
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
}`,q_=`#define LAMBERT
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
}`,Y_=`#define LAMBERT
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
}`,Z_=`#define MATCAP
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
}`,J_=`#define MATCAP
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
}`,$_=`#define NORMAL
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
}`,K_=`#define NORMAL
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
}`,Q_=`#define PHONG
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
}`,j_=`#define PHONG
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
}`,ex=`#define STANDARD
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
}`,tx=`#define STANDARD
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
}`,nx=`#define TOON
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
}`,ix=`#define TOON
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
}`,sx=`uniform float size;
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
}`,rx=`uniform vec3 diffuse;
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
}`,ox=`#include <common>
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
}`,ax=`uniform vec3 color;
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
}`,lx=`uniform float rotation;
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
}`,cx=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:I0,alphahash_pars_fragment:L0,alphamap_fragment:D0,alphamap_pars_fragment:N0,alphatest_fragment:U0,alphatest_pars_fragment:F0,aomap_fragment:O0,aomap_pars_fragment:B0,batching_pars_vertex:k0,batching_vertex:z0,begin_vertex:V0,beginnormal_vertex:G0,bsdfs:H0,iridescence_fragment:W0,bumpmap_pars_fragment:X0,clipping_planes_fragment:q0,clipping_planes_pars_fragment:Y0,clipping_planes_pars_vertex:Z0,clipping_planes_vertex:J0,color_fragment:$0,color_pars_fragment:K0,color_pars_vertex:Q0,color_vertex:j0,common:eg,defaultnormal_vertex:tg,displacementmap_pars_vertex:ng,displacementmap_vertex:ig,emissivemap_fragment:sg,emissivemap_pars_fragment:rg,colorspace_fragment:og,colorspace_pars_fragment:ag,envmap_fragment:lg,envmap_common_pars_fragment:cg,envmap_pars_fragment:hg,envmap_pars_vertex:ug,envmap_physical_pars_fragment:Mg,envmap_vertex:fg,fog_vertex:dg,fog_pars_vertex:pg,fog_fragment:mg,fog_pars_fragment:gg,gradientmap_pars_fragment:_g,lightmap_pars_fragment:xg,lights_lambert_fragment:vg,lights_lambert_pars_fragment:yg,lights_pars_begin:Sg,lights_toon_fragment:bg,lights_toon_pars_fragment:Tg,lights_phong_fragment:wg,lights_phong_pars_fragment:Ag,lights_physical_fragment:Eg,lights_physical_pars_fragment:Rg,lights_fragment_begin:Cg,lights_fragment_maps:Pg,lights_fragment_end:Ig,lightprobes_pars_fragment:Lg,logdepthbuf_fragment:Dg,logdepthbuf_pars_fragment:Ng,logdepthbuf_pars_vertex:Ug,logdepthbuf_vertex:Fg,map_fragment:Og,map_pars_fragment:Bg,map_particle_fragment:kg,map_particle_pars_fragment:zg,metalnessmap_fragment:Vg,metalnessmap_pars_fragment:Gg,morphinstance_vertex:Hg,morphcolor_vertex:Wg,morphnormal_vertex:Xg,morphtarget_pars_vertex:qg,morphtarget_vertex:Yg,normal_fragment_begin:Zg,normal_fragment_maps:Jg,normal_pars_fragment:$g,normal_pars_vertex:Kg,normal_vertex:Qg,normalmap_pars_fragment:jg,clearcoat_normal_fragment_begin:e_,clearcoat_normal_fragment_maps:t_,clearcoat_pars_fragment:n_,iridescence_pars_fragment:i_,opaque_fragment:s_,packing:r_,premultiplied_alpha_fragment:o_,project_vertex:a_,dithering_fragment:l_,dithering_pars_fragment:c_,roughnessmap_fragment:h_,roughnessmap_pars_fragment:u_,shadowmap_pars_fragment:f_,shadowmap_pars_vertex:d_,shadowmap_vertex:p_,shadowmask_pars_fragment:m_,skinbase_vertex:g_,skinning_pars_vertex:__,skinning_vertex:x_,skinnormal_vertex:v_,specularmap_fragment:y_,specularmap_pars_fragment:S_,tonemapping_fragment:M_,tonemapping_pars_fragment:b_,transmission_fragment:T_,transmission_pars_fragment:w_,uv_pars_fragment:A_,uv_pars_vertex:E_,uv_vertex:R_,worldpos_vertex:C_,background_vert:P_,background_frag:I_,backgroundCube_vert:L_,backgroundCube_frag:D_,cube_vert:N_,cube_frag:U_,depth_vert:F_,depth_frag:O_,distance_vert:B_,distance_frag:k_,equirect_vert:z_,equirect_frag:V_,linedashed_vert:G_,linedashed_frag:H_,meshbasic_vert:W_,meshbasic_frag:X_,meshlambert_vert:q_,meshlambert_frag:Y_,meshmatcap_vert:Z_,meshmatcap_frag:J_,meshnormal_vert:$_,meshnormal_frag:K_,meshphong_vert:Q_,meshphong_frag:j_,meshphysical_vert:ex,meshphysical_frag:tx,meshtoon_vert:nx,meshtoon_frag:ix,points_vert:sx,points_frag:rx,shadow_vert:ox,shadow_frag:ax,sprite_vert:lx,sprite_frag:cx},qo=class extends un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new uo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pn(5,5,5),r=new Qt({name:"CubemapFromEquirect",uniforms:Ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wt,blending:Ts});r.uniforms.tEquirect.value=t;let o=new Qe(s,r),a=t.minFilter;return t.minFilter===Es&&(t.minFilter=Kt),new xr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},lc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new xr(1,10,null),this._boxMesh=new Qe(new Pn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ei||e.mapping===Qi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Od(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Od(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function cc(i,e,t){return new qo(i,{minFilter:Es,generateMipmaps:e,type:bn,colorSpace:jr,depthBuffer:t})}function Ar(i,e,t){return new Qt({name:i,uniforms:e,vertexShader:it.cube_vert,fragmentShader:t,side:Wt,blending:Ts,depthTest:!1,depthWrite:!1})}function Od(i){return Ar(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Bd(i){return Ar(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var hx=256,kd=256,ux=512,au=class{constructor(e){this._cubeMapGenerator=new lc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(rc(6/r),16),hx),a=Math.min(2*o,kd),l=2/a,c=2/o,f=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=cc(o,!1,!1),n.texture.minFilter=Kt);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=fx());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(f*f),u.level.value=Math.log2(d.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ei||e.mapping===Qi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(rc(s),kd),ux);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=cc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function fx(){return Ar("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var we={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},ai={basic:{uniforms:cn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:cn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Le(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:cn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:cn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:cn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Le(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:cn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:cn([we.points,we.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:cn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:cn([we.common,we.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:cn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:cn([we.sprite,we.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:cn([we.common,we.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:cn([we.lights,we.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};ai.physical={uniforms:cn([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var oc={r:0,b:0,g:0},dx=new He,rp=new Ze;rp.set(-1,0,0,0,1,0,0,0,1);function px(i,e,t,n,s,r){let o=new Le(0),a=s===!0?0:1,l,c,f=null,d=0,u=null,p=new WeakMap,m=null;function x(M){let y=M.isScene===!0?M.background:null;if(y&&y.isTexture){let v=y.mapping;(v===Ei||v===Qi||v===Uo||v===Fo)&&M.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=h(M):y=e.get(y)}return y}function h(M){let y=M.background,v=p.get(M);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},p.set(M,v));let T=M.backgroundBlurriness;if(v.texture!==y||v.version!==y.pmremVersion||v.blurriness!==T){let E=y.image;if(!(E&&(y.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;m===null&&(m=new au(i)),v.renderTarget=m.fromTexture(y,T,v.renderTarget),v.texture!==y&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),y.addEventListener("dispose",v.onTextureDispose),v.texture=y),v.version=y.pmremVersion,v.blurriness=T}return v.renderTarget.texture}function g(M){let y=!1,v=x(M);v===null?b(o,a):v&&v.isColor&&(b(v,1),y=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(M,y){let v=x(y);v&&v.isCubeTexture?(c===void 0&&(c=new Qe(new Pn(1,1,1),new Qt({name:"BackgroundCubeMaterial",uniforms:Ps(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(dx.makeRotationFromEuler(y.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(rp),c.material.toneMapped=ct.getTransfer(v.colorSpace)!==xt,(f!==v||d!==v.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,f=v,d=v.version,u=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Qe(new Sn(2,2),new Qt({name:"BackgroundMaterial",uniforms:Ps(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ct.getTransfer(v.colorSpace)!==xt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||d!==v.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,f=v,d=v.version,u=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function b(M,y){M.getRGB(oc,tu(i)),t.buffers.color.setClear(oc.r,oc.g,oc.b,y,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(M,y=1){o.set(M),a=y,b(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,b(o,a)},render:g,addToRenderList:S,dispose:_}}function mx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(L,B,D,k,V){let N=!1,z=d(L,k,D,B);r!==z&&(r=z,c(r.object)),N=p(L,k,D,V),N&&m(L,k,D,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,_(L,B,D,k),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function f(L){return i.deleteVertexArray(L)}function d(L,B,D,k){let V=k.wireframe===!0,N=n[B.id];N===void 0&&(N={},n[B.id]=N);let z=L.isInstancedMesh===!0?L.id:0,J=N[z];J===void 0&&(J={},N[z]=J);let q=J[D.id];q===void 0&&(q={},J[D.id]=q);let te=q[V];return te===void 0&&(te=u(l()),q[V]=te),te}function u(L){let B=[],D=[],k=[];for(let V=0;V<t;V++)B[V]=0,D[V]=0,k[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:D,attributeDivisors:k,object:L,attributes:{},index:null}}function p(L,B,D,k){let V=r.attributes,N=B.attributes,z=0,J=D.getAttributes();for(let q in J)if(J[q].location>=0){let le=V[q],Te=N[q];if(Te===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(Te=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(Te=L.instanceColor)),le===void 0||le.attribute!==Te||Te&&le.data!==Te.data)return!0;z++}return r.attributesNum!==z||r.index!==k}function m(L,B,D,k){let V={},N=B.attributes,z=0,J=D.getAttributes();for(let q in J)if(J[q].location>=0){let le=N[q];le===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(le=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(le=L.instanceColor));let Te={};Te.attribute=le,le&&le.data&&(Te.data=le.data),V[q]=Te,z++}r.attributes=V,r.attributesNum=z,r.index=k}function x(){let L=r.newAttributes;for(let B=0,D=L.length;B<D;B++)L[B]=0}function h(L){g(L,0)}function g(L,B){let D=r.newAttributes,k=r.enabledAttributes,V=r.attributeDivisors;D[L]=1,k[L]===0&&(i.enableVertexAttribArray(L),k[L]=1),V[L]!==B&&(i.vertexAttribDivisor(L,B),V[L]=B)}function S(){let L=r.newAttributes,B=r.enabledAttributes;for(let D=0,k=B.length;D<k;D++)B[D]!==L[D]&&(i.disableVertexAttribArray(D),B[D]=0)}function b(L,B,D,k,V,N,z){z===!0?i.vertexAttribIPointer(L,B,D,V,N):i.vertexAttribPointer(L,B,D,k,V,N)}function _(L,B,D,k){x();let V=k.attributes,N=D.getAttributes(),z=B.defaultAttributeValues;for(let J in N){let q=N[J];if(q.location>=0){let te=V[J];if(te===void 0&&(J==="instanceMatrix"&&L.instanceMatrix&&(te=L.instanceMatrix),J==="instanceColor"&&L.instanceColor&&(te=L.instanceColor)),te!==void 0){let le=te.normalized,Te=te.itemSize,qe=e.get(te);if(qe===void 0)continue;let Z=qe.buffer,xe=qe.type,$=qe.bytesPerElement,De=xe===i.INT||xe===i.UNSIGNED_INT||te.gpuType===Ml;if(te.isInterleavedBufferAttribute){let he=te.data,ve=he.isInterleavedBuffer===!0?he.stride:he.itemSize,Oe=te.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let Ee=0;Ee<q.locationSize;Ee++)g(q.location+Ee,he.meshPerAttribute);L.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Ee=0;Ee<q.locationSize;Ee++)h(q.location+Ee);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Ee=0;Ee<q.locationSize;Ee++)b(q.location+Ee,Te/q.locationSize,xe,le,ve*$,(Oe+Te/q.locationSize*Ee)*$,De)}else{if(te.isInstancedBufferAttribute){for(let he=0;he<q.locationSize;he++)g(q.location+he,te.meshPerAttribute);L.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let he=0;he<q.locationSize;he++)h(q.location+he);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let he=0;he<q.locationSize;he++)b(q.location+he,Te/q.locationSize,xe,le,Te*$,Te/q.locationSize*he*$,De)}}else if(z!==void 0){let le=z[J];if(le!==void 0)switch(le.length){case 2:i.vertexAttrib2fv(q.location,le);break;case 3:i.vertexAttrib3fv(q.location,le);break;case 4:i.vertexAttrib4fv(q.location,le);break;default:i.vertexAttrib1fv(q.location,le)}}}}S()}function M(){E();for(let L in n){let B=n[L];for(let D in B){let k=B[D];for(let V in k){let N=k[V];for(let z in N)f(N[z].object),delete N[z];delete k[V]}}delete n[L]}}function y(L){if(n[L.id]===void 0)return;let B=n[L.id];for(let D in B){let k=B[D];for(let V in k){let N=k[V];for(let z in N)f(N[z].object),delete N[z];delete k[V]}}delete n[L.id]}function v(L){for(let B in n){let D=n[B];for(let k in D){let V=D[k];if(V[L.id]===void 0)continue;let N=V[L.id];for(let z in N)f(N[z].object),delete N[z];delete V[L.id]}}}function T(L){for(let B in n){let D=n[B],k=L.isInstancedMesh===!0?L.id:0,V=D[k];if(V!==void 0){for(let N in V){let z=V[N];for(let J in z)f(z[J].object),delete z[J];delete V[N]}delete D[k],Object.keys(D).length===0&&delete n[B]}}}function E(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:R,dispose:M,releaseStatesOfGeometry:y,releaseStatesOfObject:T,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:h,disableUnusedAttributes:S}}function gx(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),t.update(c,n,f))}function a(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let u=0;for(let p=0;p<f;p++)u+=c[p];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function _x(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==Ln&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let T=v===bn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==pn&&v!==mn&&!T&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=l(c);f!==c&&(ke("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),h=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:h,maxAttributes:g,maxVertexUniforms:S,maxVaryings:b,maxFragmentUniforms:_,maxSamples:M,samples:y}}function xx(i){let e=this,t=null,n=0,s=!1,r=!1,o=new vn,a=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||n!==0||s;return s=u,n=d.length,p},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=f(d,u,0)},this.setState=function(d,u,p){let m=d.clippingPlanes,x=d.clipIntersection,h=d.clipShadows,g=i.get(d);if(!s||m===null||m.length===0||r&&!h)r?f(null):c();else{let S=r?0:n,b=S*4,_=g.clippingState||null;l.value=_,_=f(m,u,b,p);for(let M=0;M!==b;++M)_[M]=t[M];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(d,u,p,m){let x=d!==null?d.length:0,h=null;if(x!==0){if(h=l.value,m!==!0||h===null){let g=p+x*4,S=u.matrixWorldInverse;a.getNormalMatrix(S),(h===null||h.length<g)&&(h=new Float32Array(g));for(let b=0,_=p;b!==x;++b,_+=4)o.copy(d[b]).applyMatrix4(S,a),o.normal.toArray(h,_),h[_+3]=o.constant}l.value=h,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,h}}var zd=256,vx=3,yx=20,op=256,ap=16,Sx=3,Mx=new P,bx=new Le,wr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new lc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Mx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(bx));let h=new xr(n,s,f);return h.position.copy(a),h.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=m,e.background=x,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(zd,rc(e))}_fromTexture(e,t){e.mapping===Ei||e.mapping===Qi?this._setSize(e.image.length===0?zd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=cc(e,!1,!1),n=Math.log2(e)-vx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=cc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Tx(),this._integrationMaterial=wx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ap);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Sx)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(op*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ax());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Tx(){return Ar("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${op}u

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
	`)}function wx(){return Ar("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ap}},`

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
	`)}function Ax(){return Ar("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${yx}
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
	`)}function Ex(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?o(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Uo||p===Fo)if(e.has(u)){let m=e.get(u).texture;return a(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let x=new qo(m.height);return x.fromEquirectangularTexture(i,u),e.set(u,x),u.addEventListener("dispose",c),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,m=p===Uo||p===Fo,x=p===Ei||p===Qi;if(m||x){let h=t.get(u),g=h!==void 0?h.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new wr(i)),h=m?n.fromEquirectangular(u,h):n.fromCubemap(u,h),h.texture.pmremVersion=u.pmremVersion,t.set(u,h),h.texture;if(h!==void 0)return h.texture;{let S=u.image;return m&&S&&S.height>0||x&&S&&l(S)?(n===null&&(n=new wr(i)),h=m?n.fromEquirectangular(u):n.fromCubemap(u),h.texture.pmremVersion=u.pmremVersion,t.set(u,h),u.addEventListener("dispose",f),h.texture):null}}}return u}function a(u,p){return p===Uo?u.mapping=Ei:p===Fo&&(u.mapping=Qi),u}function l(u){let p=0,m=6;for(let x=0;x<m;x++)u[x]!==void 0&&p++;return p===m}function c(u){let p=u.target;p.removeEventListener("dispose",c);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function f(u){let p=u.target;p.removeEventListener("dispose",f);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Rx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Rn("WebGLRenderer: "+n+" extension not supported."),s}}}function Cx(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let h in m.attributes)e.remove(m.attributes[h]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let x=r.get(m);x&&(e.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function f(m){let x=m.attributes;for(let h in x)e.update(x[h],i.ARRAY_BUFFER)}function d(m){let x=m.index,h=m.attributes.position,g=0;if(h===void 0)return;let S=x!==null?x.count:h.count-1,b=h.count>=65535?ao:oo,_=new b(Math.ceil(S/3)*6,1),M=_.array;if(x!==null){let v=x.array;g=x.version;for(let T=0,E=0;T<S;T+=3){let R=v[T+0],L=v[T+1],B=v[T+2];M[E++]=R,M[E++]=L,M[E++]=L,M[E++]=B,M[E++]=B,M[E++]=R}}else{g=h.version;for(let v=0,T=0;v<S;v+=3){let E=v+0,R=v+1,L=v+2;M[T++]=E,M[T++]=R,M[T++]=R,M[T++]=L,M[T++]=L,M[T++]=E}}_.version=g;let y=r.get(m);y&&e.remove(y),r.set(m,_)}function u(m){let x=r.get(m);if(x){let h=m.index;h!==null&&x.version<h.version&&d(m)}else d(m);return r.get(m)}function p(){for(let m in s){let x=s[m].deref();x!==void 0&&l(x)}}return{get:c,update:f,getWireframeAttribute:u,dispose:p}}function Px(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*o),t.update(u,n,1)}function c(d,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,d*o,p),t.update(u,n,p))}function f(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,p);let x=0;for(let h=0;h<p;h++)x+=u[h];t.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function Ix(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Ge("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Lx(i,e,t){let n=new WeakMap,s=new ut;function r(o,a,l){let c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=f!==void 0?f.length:0,u=n.get(a);if(u===void 0||u.count!==d){let E=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,h=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],b=0;p===!0&&(b=1),m===!0&&(b=2),x===!0&&(b=3);let _=a.attributes.position.count*b,M=1;_>e.maxTextureSize&&(M=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let y=new Float32Array(_*M*4*d),v=new io(y,_,M,d);v.type=mn,v.needsUpdate=!0;let T=b*4;for(let R=0;R<d;R++){let L=h[R],B=g[R],D=S[R],k=_*M*4*R;for(let V=0;V<L.count;V++){let N=V*T;p===!0&&(s.fromBufferAttribute(L,V),y[k+N+0]=s.x,y[k+N+1]=s.y,y[k+N+2]=s.z,y[k+N+3]=0),m===!0&&(s.fromBufferAttribute(B,V),y[k+N+4]=s.x,y[k+N+5]=s.y,y[k+N+6]=s.z,y[k+N+7]=0),x===!0&&(s.fromBufferAttribute(D,V),y[k+N+8]=s.x,y[k+N+9]=s.y,y[k+N+10]=s.z,y[k+N+11]=D.itemSize===4?s.w:1)}}u={count:d,texture:v,size:new oe(_,M)},n.set(a,u),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let m=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Dx(i,e,t,n,s){let r=new WeakMap;function o(c){let f=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==f&&(e.update(u),r.set(u,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==f&&(p.update(),r.set(p,f))}return u}function a(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:o,dispose:a}}var Nx={[Dh]:"LINEAR_TONE_MAPPING",[Nh]:"REINHARD_TONE_MAPPING",[Uh]:"CINEON_TONE_MAPPING",[Sr]:"ACES_FILMIC_TONE_MAPPING",[Oh]:"AGX_TONE_MAPPING",[Bh]:"NEUTRAL_TONE_MAPPING",[Fh]:"CUSTOM_TONE_MAPPING"};function Ux(i,e,t,n,s,r){let o=new un(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,f=new pt;f.setAttribute("position",new Xe([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Xe([0,2,0,0,2,0],2));let d=new al({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Qe(f,d),p=new Ms(-1,1,1,-1,0,1),m=null,x=null,h=!1,g,S=null,b=[],_=!1,M=performance.now();this.setSize=function(y,v){o.setSize(y,v),a!==null&&a.setSize(y,v),l!==null&&l.setSize(y,v);for(let T=0;T<b.length;T++){let E=b[T];E.setSize&&E.setSize(y,v)}},this.setEffects=function(y){b=y,_=b.length>0&&b[0].isRenderPass===!0;let v=o.width,T=o.height;b.length>0&&a===null&&(a=new un(v,T,{type:bn,depthBuffer:!1,stencilBuffer:!1}),l=new un(v,T,{type:bn,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&b.some(R=>R.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&c===null&&(c=new wi(v,T),r===!0&&(c.format=ri,c.type=Rs)),o.dispose(),o.depthTexture=E?c:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let R=0;R<b.length;R++){let L=b[R];L.setSize&&L.setSize(v,T),E&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(y,v){if(h||y.toneMapping===In&&b.length===0)return!1;if(S=v,v!==null){let T=v.width,E=v.height;(o.width!==T||o.height!==E)&&this.setSize(T,E)}return _===!1&&y.setRenderTarget(o),g=y.toneMapping,y.toneMapping=In,!0},this.hasRenderPass=function(){return _},this.end=function(y){y.toneMapping=g,h=!0;let v=performance.now(),T=(v-M)/1e3;M=v;let E=o,R=a;for(let L=0;L<b.length;L++){let B=b[L];B.enabled!==!1&&(B.render(y,R,E,T),B.needsSwap!==!1&&(E=R,R=R===a?l:a))}if(m!==y.outputColorSpace||x!==y.toneMapping){m=y.outputColorSpace,x=y.toneMapping,d.defines={},ct.getTransfer(m)===xt&&(d.defines.SRGB_TRANSFER="");let L=Nx[x];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=E.texture,y.setRenderTarget(S),y.render(u,p),S=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),d.dispose()}}var lp=new Ht,cp=new wi(1,1),hp=new fo(1),up=new io,fp=new $a,dp=new uo,Vd=[],Gd=[],Hd=new Float32Array(16),Wd=new Float32Array(9),Xd=new Float32Array(4);function Er(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Vd[s];if(r===void 0&&(r=new Float32Array(s),Vd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function uc(i,e){let t=Gd[e];t===void 0&&(t=new Int32Array(e),Gd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Fx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2fv(this.addr,e),qt(t,e)}}function Bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;i.uniform3fv(this.addr,e),qt(t,e)}}function kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4fv(this.addr,e),qt(t,e)}}function zx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;Xd.set(n),i.uniformMatrix2fv(this.addr,!1,Xd),qt(t,n)}}function Vx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;Wd.set(n),i.uniformMatrix3fv(this.addr,!1,Wd),qt(t,n)}}function Gx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;Hd.set(n),i.uniformMatrix4fv(this.addr,!1,Hd),qt(t,n)}}function Hx(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Wx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2iv(this.addr,e),qt(t,e)}}function Xx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3iv(this.addr,e),qt(t,e)}}function qx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4iv(this.addr,e),qt(t,e)}}function Yx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2uiv(this.addr,e),qt(t,e)}}function Jx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3uiv(this.addr,e),qt(t,e)}}function $x(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4uiv(this.addr,e),qt(t,e)}}function fc(i){return i.version===0&&(i.compareFunction=Jh,i.needsUpdate=!0),i}function Kx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=fc(cp):r=lp,t.setTexture2D(e||r,s)}function Qx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||fp,s)}function jx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=fc(hp):r=dp,t.setTextureCube(e||r,s)}function ev(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||up,s)}function tv(i){switch(i){case 5126:return Fx;case 35664:return Ox;case 35665:return Bx;case 35666:return kx;case 35674:return zx;case 35675:return Vx;case 35676:return Gx;case 5124:case 35670:return Hx;case 35667:case 35671:return Wx;case 35668:case 35672:return Xx;case 35669:case 35673:return qx;case 5125:return Yx;case 36294:return Zx;case 36295:return Jx;case 36296:return $x;case 35678:case 36198:case 36298:case 36306:case 35682:return Kx;case 35679:case 36299:case 36307:return Qx;case 35680:case 36300:case 36308:case 36293:return jx;case 36289:case 36303:case 36311:case 36292:return ev}}function nv(i,e){i.uniform1fv(this.addr,e)}function iv(i,e){let t=Er(e,this.size,2);i.uniform2fv(this.addr,t)}function sv(i,e){let t=Er(e,this.size,3);i.uniform3fv(this.addr,t)}function rv(i,e){let t=Er(e,this.size,4);i.uniform4fv(this.addr,t)}function ov(i,e){let t=Er(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function av(i,e){let t=Er(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function lv(i,e){let t=Er(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function cv(i,e){i.uniform1iv(this.addr,e)}function hv(i,e){i.uniform2iv(this.addr,e)}function uv(i,e){i.uniform3iv(this.addr,e)}function fv(i,e){i.uniform4iv(this.addr,e)}function dv(i,e){i.uniform1uiv(this.addr,e)}function pv(i,e){i.uniform2uiv(this.addr,e)}function mv(i,e){i.uniform3uiv(this.addr,e)}function gv(i,e){i.uniform4uiv(this.addr,e)}function _v(i,e,t){let n=this.cache,s=e.length,r=uc(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=fc(cp):o=lp;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function xv(i,e,t){let n=this.cache,s=e.length,r=uc(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||fp,r[o])}function vv(i,e,t){let n=this.cache,s=e.length,r=uc(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=fc(hp):o=dp;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function yv(i,e,t){let n=this.cache,s=e.length,r=uc(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||up,r[o])}function Sv(i){switch(i){case 5126:return nv;case 35664:return iv;case 35665:return sv;case 35666:return rv;case 35674:return ov;case 35675:return av;case 35676:return lv;case 5124:case 35670:return cv;case 35667:case 35671:return hv;case 35668:case 35672:return uv;case 35669:case 35673:return fv;case 5125:return dv;case 36294:return pv;case 36295:return mv;case 36296:return gv;case 35678:case 36198:case 36298:case 36306:case 35682:return _v;case 35679:case 36299:case 36307:return xv;case 35680:case 36300:case 36308:case 36293:return vv;case 36289:case 36303:case 36311:case 36292:return yv}}var lu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=tv(t.type)}},cu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Sv(t.type)}},hu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},ru=/(\w+)(\])?(\[|\.)?/g;function qd(i,e){i.seq.push(e),i.map[e.id]=e}function Mv(i,e,t){let n=i.name,s=n.length;for(ru.lastIndex=0;;){let r=ru.exec(n),o=ru.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){qd(t,c===void 0?new lu(a,i,e):new cu(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new hu(a),qd(t,d)),t=d}}}var Tr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Mv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Yd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var bv=37297,Tv=0;function wv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Zd=new Ze;function Av(i){ct._getMatrix(Zd,ct.workingColorSpace,i);let e=`mat3( ${Zd.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(i)){case eo:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Jd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+wv(i.getShaderSource(e),a)}else return r}function Ev(i,e){let t=Av(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Rv={[Dh]:"Linear",[Nh]:"Reinhard",[Uh]:"Cineon",[Sr]:"ACESFilmic",[Oh]:"AgX",[Bh]:"Neutral",[Fh]:"Custom"};function Cv(i,e){let t=Rv[e];return t===void 0?(ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ac=new P;function Pv(){ct.getLuminanceCoefficients(ac);let i=ac.x.toFixed(4),e=ac.y.toFixed(4),t=ac.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Iv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xo).join(`
`)}function Lv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Dv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Xo(i){return i!==""}function $d(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Kd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Nv=/^[ \t]*#include +<([\w\d./]+)>/gm;function uu(i){return i.replace(Nv,Uv)}function Uv(i,e){let t=it[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return uu(t)}var Fv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qd(i){return i.replace(Fv,Ov)}function Ov(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function jd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Bv={[bs]:"SHADOWMAP_TYPE_PCF",[vr]:"SHADOWMAP_TYPE_VSM"};function kv(i){return Bv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var zv={[Qi]:"ENVMAP_MODE_REFRACTION"};function Vv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":zv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Gv={[yl]:"ENVMAP_BLENDING_MULTIPLY",[fd]:"ENVMAP_BLENDING_MIX",[dd]:"ENVMAP_BLENDING_ADD"};function Hv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Gv[i.combine]||"ENVMAP_BLENDING_NONE"}function Wv(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=kv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=Vv(t),d=Hv(t),u=Iv(t),p=Lv(r),m=s.createProgram(),x,h,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Xo).join(`
`),x.length>0&&(x+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Xo).join(`
`),h.length>0&&(h+=`
`)):(x=[jd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xo).join(`
`),h=[jd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==In?"#define TONE_MAPPING":"",t.toneMapping!==In?it.tonemapping_pars_fragment:"",t.toneMapping!==In?Cv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,Ev("linearToOutputTexel",t.outputColorSpace),Pv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xo).join(`
`)),o=uu(o),o=$d(o,t),o=Kd(o,t),a=uu(a),a=$d(a,t),a=Kd(a,t),o=Qd(o),a=Qd(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,h=["#define varying in",t.glslVersion===Kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let S=g+x+o,b=g+h+a,_=Yd(s,s.VERTEX_SHADER,S),M=Yd(s,s.FRAGMENT_SHADER,b);s.attachShader(m,_),s.attachShader(m,M),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function y(R){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(m)||"",B=s.getShaderInfoLog(_)||"",D=s.getShaderInfoLog(M)||"",k=L.trim(),V=B.trim(),N=D.trim(),z=!0,J=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,_,M);else{let q=Jd(s,_,"vertex"),te=Jd(s,M,"fragment");Ge("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+q+`
`+te)}else k!==""?ke("WebGLProgram: Program Info Log:",k):(V===""||N==="")&&(J=!1);J&&(R.diagnostics={runnable:z,programLog:k,vertexShader:{log:V,prefix:x},fragmentShader:{log:N,prefix:h}})}s.deleteShader(_),s.deleteShader(M),v=new Tr(s,m),T=Dv(s,m)}let v;this.getUniforms=function(){return v===void 0&&y(this),v};let T;this.getAttributes=function(){return T===void 0&&y(this),T};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(m,bv)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Tv++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=M,this}var Xv=0,fu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new du(e),t.set(e,n)),n}},du=class{constructor(e){this.id=Xv++,this.code=e,this.usedTimes=0}};function qv(i){return i===ji||i===Vo||i===Go}function Yv(i,e,t,n,s,r){let o=new ar,a=new fu,l=new Set,c=[],f=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,T,E,R,L,B){let D=R.fog,k=L.geometry,V=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,N=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,z=e.get(v.envMap||V,N),J=u[v.type],q=n.precision;v.precision!==null&&(q=n.getMaxPrecision(v.precision),q!==v.precision&&ke("WebGLProgram.getParameters:",v.precision,"not supported, using",q,"instead."));let te=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,le=te!==void 0?te.length:0,Te=0;k.morphAttributes.position!==void 0&&(Te=1),k.morphAttributes.normal!==void 0&&(Te=2),k.morphAttributes.color!==void 0&&(Te=3);let qe,Z,xe,$;if(J){let be=ai[J];qe=be.vertexShader,Z=be.fragmentShader}else{qe=v.vertexShader,Z=v.fragmentShader;let be=a.getVertexShaderStage(v),tt=a.getFragmentShaderStage(v);a.update(v,be,tt),xe=be.id,$=tt.id}let De=i.getRenderTarget(),he=i.state.buffers.depth.getReversed(),ve=L.isInstancedMesh===!0,Oe=L.isBatchedMesh===!0,Ee=!!v.map,Fe=!!v.matcap,je=!!z,Y=je&&z.isPMREMTexture===!0,ae=!!v.aoMap,ne=!!v.lightMap,Se=!!v.bumpMap&&v.wireframe===!1,ue=!!v.normalMap,$e=!!v.displacementMap,Ne=!!v.emissiveMap,st=!!v.metalnessMap,at=!!v.roughnessMap,dt=v.anisotropy>0,O=v.clearcoat>0,Ot=v.diffuseRoughness>0,rt=v.dispersion>0,vt=v.retroreflectivity>0,fe=v.iridescence>0,Dt=v.sheen>0,Ve=v.transmission>0,Je=dt&&!!v.anisotropyMap,C=O&&!!v.clearcoatMap,w=O&&!!v.clearcoatNormalMap,G=O&&!!v.clearcoatRoughnessMap,ie=Ot&&!!v.diffuseRoughnessMap,ee=fe&&!!v.iridescenceMap,de=fe&&!!v.iridescenceThicknessMap,me=Dt&&!!v.sheenColorMap,Q=Dt&&!!v.sheenRoughnessMap,j=!!v.specularMap,pe=!!v.specularColorMap,Re=!!v.specularIntensityMap,I=Ve&&!!v.transmissionMap,K=Ve&&!!v.thicknessMap,se=!!v.gradientMap,ce=!!v.alphaMap,ye=v.alphaTest>0,Me=!!v.alphaHash,We=!!v.extensions,re=In;v.toneMapped&&(De===null||De.isXRRenderTarget===!0)&&(re=i.toneMapping);let et=Y?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Ue={shaderID:J,shaderType:v.type,shaderName:v.name,vertexShader:qe,fragmentShader:Z,defines:v.defines,customVertexShaderID:xe,customFragmentShaderID:$,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:q,batching:Oe,batchingColor:Oe&&L._colorsTexture!==null,instancing:ve,instancingColor:ve&&L.instanceColor!==null,instancingMorph:ve&&L.morphTexture!==null,outputColorSpace:De===null?i.outputColorSpace:De.isXRRenderTarget===!0?De.texture.colorSpace:ct.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ee,matcap:Fe,envMap:je,envMapMode:je&&z.mapping,envMapPMREM:Y,envMapMaxLod:Y?et.length-1:null,envMapSize:Y?et[0].width:null,aoMap:ae,lightMap:ne,bumpMap:Se,normalMap:ue,displacementMap:$e,emissiveMap:Ne,normalMapObjectSpace:ue&&v.normalMapType===_d,normalMapTangentSpace:ue&&v.normalMapType===Ho,packedNormalMap:ue&&v.normalMapType===Ho&&qv(v.normalMap.format),metalnessMap:st,roughnessMap:at,anisotropy:dt,anisotropyMap:Je,clearcoat:O,clearcoatMap:C,clearcoatNormalMap:w,clearcoatRoughnessMap:G,diffuseRoughness:Ot,diffuseRoughnessMap:ie,dispersion:rt,retroreflection:vt,iridescence:fe,iridescenceMap:ee,iridescenceThicknessMap:de,sheen:Dt,sheenColorMap:me,sheenRoughnessMap:Q,specularMap:j,specularColorMap:pe,specularIntensityMap:Re,transmission:Ve,transmissionMap:I,thicknessMap:K,gradientMap:se,opaque:v.transparent===!1&&v.blending===yr&&v.alphaToCoverage===!1,alphaMap:ce,alphaTest:ye,alphaHash:Me,combine:v.combine,mapUv:Ee&&p(v.map.channel),aoMapUv:ae&&p(v.aoMap.channel),lightMapUv:ne&&p(v.lightMap.channel),bumpMapUv:Se&&p(v.bumpMap.channel),normalMapUv:ue&&p(v.normalMap.channel),displacementMapUv:$e&&p(v.displacementMap.channel),emissiveMapUv:Ne&&p(v.emissiveMap.channel),metalnessMapUv:st&&p(v.metalnessMap.channel),roughnessMapUv:at&&p(v.roughnessMap.channel),anisotropyMapUv:Je&&p(v.anisotropyMap.channel),clearcoatMapUv:C&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:de&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:me&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:Q&&p(v.sheenRoughnessMap.channel),specularMapUv:j&&p(v.specularMap.channel),specularColorMapUv:pe&&p(v.specularColorMap.channel),specularIntensityMapUv:Re&&p(v.specularIntensityMap.channel),transmissionMapUv:I&&p(v.transmissionMap.channel),thicknessMapUv:K&&p(v.thicknessMap.channel),alphaMapUv:ce&&p(v.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ue||dt),vertexNormals:!!k.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!k.attributes.uv&&(Ee||ce),fog:!!D,useFog:v.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||k.attributes.normal===void 0&&ue===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:he,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:Te,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(be=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:re,decodeVideoTexture:Ee&&v.map.isVideoTexture===!0&&ct.getTransfer(v.map.colorSpace)===xt,decodeVideoTextureEmissive:Ne&&v.emissiveMap.isVideoTexture===!0&&ct.getTransfer(v.emissiveMap.colorSpace)===xt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Mt,flipSided:v.side===Wt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:We&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&v.extensions.multiDraw===!0||Oe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ue.vertexUv1s=l.has(1),Ue.vertexUv2s=l.has(2),Ue.vertexUv3s=l.has(3),l.clear(),Ue}function x(v){let T=[];if(v.shaderID?T.push(v.shaderID):(T.push(v.customVertexShaderID),T.push(v.customFragmentShaderID)),v.defines!==void 0)for(let E in v.defines)T.push(E),T.push(v.defines[E]);return v.isRawShaderMaterial===!1&&(h(T,v),g(T,v)),T.push(v.customProgramCacheKey),T.join()}function h(v,T){v.push(T.precision),v.push(T.outputColorSpace),v.push(T.envMapMode),v.push(T.envMapPMREM),v.push(T.envMapMaxLod),v.push(T.envMapSize),v.push(T.mapUv),v.push(T.alphaMapUv),v.push(T.lightMapUv),v.push(T.aoMapUv),v.push(T.bumpMapUv),v.push(T.normalMapUv),v.push(T.displacementMapUv),v.push(T.emissiveMapUv),v.push(T.metalnessMapUv),v.push(T.roughnessMapUv),v.push(T.anisotropyMapUv),v.push(T.clearcoatMapUv),v.push(T.clearcoatNormalMapUv),v.push(T.clearcoatRoughnessMapUv),v.push(T.diffuseRoughnessMapUv),v.push(T.iridescenceMapUv),v.push(T.iridescenceThicknessMapUv),v.push(T.sheenColorMapUv),v.push(T.sheenRoughnessMapUv),v.push(T.specularMapUv),v.push(T.specularColorMapUv),v.push(T.specularIntensityMapUv),v.push(T.transmissionMapUv),v.push(T.thicknessMapUv),v.push(T.combine),v.push(T.fogExp2),v.push(T.sizeAttenuation),v.push(T.morphTargetsCount),v.push(T.numSunLights),v.push(T.numDirLights),v.push(T.numPointLights),v.push(T.numSpotLights),v.push(T.numSpotLightMaps),v.push(T.numHemiLights),v.push(T.numRectAreaLights),v.push(T.numSunLightShadows),v.push(T.numDirLightShadows),v.push(T.numPointLightShadows),v.push(T.numSpotLightShadows),v.push(T.numSpotLightShadowsWithMaps),v.push(T.numLightProbeGrids),v.push(T.shadowMapType),v.push(T.toneMapping),v.push(T.numClippingPlanes),v.push(T.numClipIntersection),v.push(T.depthPacking)}function g(v,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function S(v){let T=u[v.type],E;if(T){let R=ai[T];E=Nd.clone(R.uniforms)}else E=v.uniforms;return E}function b(v,T){let E=f.get(T);return E!==void 0?++E.usedTimes:(E=new Wv(i,T,v,s),c.push(E),f.set(T,E)),E}function _(v){if(--v.usedTimes===0){let T=c.indexOf(v);c[T]=c[c.length-1],c.pop(),f.delete(v.cacheKey),v.destroy()}}function M(v){a.remove(v)}function y(){a.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:S,acquireProgram:b,releaseProgram:_,releaseShaderCache:M,programs:c,dispose:y}}function Zv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Jv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function ep(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function tp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function a(u,p,m,x,h,g){let S=i[e];return S===void 0?(S={id:u.id,object:u,geometry:p,material:m,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:h,group:g},i[e]=S):(S.id=u.id,S.object=u,S.geometry=p,S.material=m,S.materialVariant=o(u),S.groupOrder=x,S.renderOrder=u.renderOrder,S.z=h,S.group=g),e++,S}function l(u,p,m,x,h,g,S){S.reversedDepth===!0&&(h=-h);let b=a(u,p,m,x,h,g);m.transmission>0?n.push(b):m.transparent===!0?s.push(b):t.push(b)}function c(u,p,m,x,h,g){let S=a(u,p,m,x,h,g);m.transmission>0?n.unshift(S):m.transparent===!0?s.unshift(S):t.unshift(S)}function f(u,p){t.length>1&&t.sort(u||Jv),n.length>1&&n.sort(p||ep),s.length>1&&s.sort(p||ep)}function d(){for(let u=e,p=i.length;u<p;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:f}}function $v(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new tp,i.set(n,[o])):s>=r.length?(o=new tp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Kv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new Le};break;case"SpotLight":t={position:new P,direction:new P,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function Qv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var jv=0;function ey(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ty(i){let e=new Kv,t=Qv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new P,r=new He,o=new He;function a(c){let f=0,d=0,u=0,p=0,m=0,x=0,h=0,g=0,S=0,b=0,_=0,M=0,y=0,v=0,T=0,E=0;c.sort(ey);for(let L=0,B=c.length;L<B;L++){let D=c[L],k=D.color,V=D.intensity,N=D.distance,z=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ji?z=D.shadow.map.texture:z=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)f+=k.r*V,d+=k.g*V,u+=k.b*V;else if(D.isSunLight){let J=e.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,te=t.get(D);te.shadowIntensity=q.intensity,te.shadowBias=q.bias,te.shadowNormalBias=q.normalBias,te.shadowRadius=q.radius,te.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[m]=te,n.sunShadowMap[m]=z;let le=q.getViewportCount();for(let Te=0;Te<le;Te++)n.sunShadowMatrix[x+Te]=q.getMatrix(Te),n.sunShadowCascade[x+Te]=q._cascadeData[Te];x+=le,m++}n.sun[p]=J,p++}else if(D.isDirectionalLight){let J=e.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,te=t.get(D);te.shadowIntensity=q.intensity,te.shadowBias=q.bias,te.shadowNormalBias=q.normalBias,te.shadowRadius=q.radius,te.shadowMapSize=q.mapSize,n.directionalShadow[h]=te,n.directionalShadowMap[h]=z,n.directionalShadowMatrix[h]=D.shadow.matrix,M++}n.directional[h]=J,h++}else if(D.isSpotLight){let J=e.get(D);J.position.setFromMatrixPosition(D.matrixWorld),J.color.copy(k).multiplyScalar(V),J.distance=N,J.coneCos=Math.cos(D.angle),J.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),J.decay=D.decay,n.spot[S]=J;let q=D.shadow;if(D.map&&(n.spotLightMap[T]=D.map,T++,q.updateMatrices(D),D.castShadow&&E++),n.spotLightMatrix[S]=q.matrix,D.castShadow){let te=t.get(D);te.shadowIntensity=q.intensity,te.shadowBias=q.bias,te.shadowNormalBias=q.normalBias,te.shadowRadius=q.radius,te.shadowMapSize=q.mapSize,n.spotShadow[S]=te,n.spotShadowMap[S]=z,v++}S++}else if(D.isRectAreaLight){let J=e.get(D);J.color.copy(k).multiplyScalar(V),J.halfWidth.set(D.width*.5,0,0),J.halfHeight.set(0,D.height*.5,0),n.rectArea[b]=J,b++}else if(D.isPointLight){let J=e.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),J.distance=D.distance,J.decay=D.decay,D.castShadow){let q=D.shadow,te=t.get(D);te.shadowIntensity=q.intensity,te.shadowBias=q.bias,te.shadowNormalBias=q.normalBias,te.shadowRadius=q.radius,te.shadowMapSize=q.mapSize,te.shadowCameraNear=q.camera.near,te.shadowCameraFar=q.camera.far,n.pointShadow[g]=te,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=D.shadow.matrix,y++}n.point[g]=J,g++}else if(D.isHemisphereLight){let J=e.get(D);J.skyColor.copy(D.color).multiplyScalar(V),J.groundColor.copy(D.groundColor).multiplyScalar(V),n.hemi[_]=J,_++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=d,n.ambient[2]=u;let R=n.hash;(R.sunLength!==p||R.directionalLength!==h||R.pointLength!==g||R.spotLength!==S||R.rectAreaLength!==b||R.hemiLength!==_||R.numSunShadows!==m||R.numDirectionalShadows!==M||R.numPointShadows!==y||R.numSpotShadows!==v||R.numSpotMaps!==T)&&(n.sun.length=p,n.directional.length=h,n.spot.length=S,n.rectArea.length=b,n.point.length=g,n.hemi.length=_,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+T-E,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=E,R.sunLength=p,R.directionalLength=h,R.pointLength=g,R.spotLength=S,R.rectAreaLength=b,R.hemiLength=_,R.numSunShadows=m,R.numDirectionalShadows=M,R.numPointShadows=y,R.numSpotShadows=v,R.numSpotMaps=T,n.version=jv++)}function l(c,f){let d=0,u=0,p=0,m=0,x=0,h=0,g=f.matrixWorldInverse;for(let S=0,b=c.length;S<b;S++){let _=c[S];if(_.isSunLight){let M=n.sun[d];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(g),d++}else if(_.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),u++}else if(_.isSpotLight){let M=n.spot[m];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),m++}else if(_.isRectAreaLight){let M=n.rectArea[x];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),x++}else if(_.isPointLight){let M=n.point[p];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(g),p++}else if(_.isHemisphereLight){let M=n.hemi[h];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(g),h++}}}return{setup:a,setupView:l,state:n}}function np(i){let e=new ty(i),t=[],n=[],s=[];function r(d){f.camera=d,t.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):t.push(d)}function a(d){n.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let f={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function ny(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new np(i),e.set(s,[a])):r>=o.length?(a=new np(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var iy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sy=`uniform sampler2D shadow_pass;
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
}`,ry=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],oy=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],ip=new He,Wo=new P,ou=new P;function ay(i,e,t){let n=new Wi,s=new oe,r=new oe,o=new ut,a=new Ai,l=new ll,c={},f=t.maxTextureSize,d={[Ki]:Wt,[Wt]:Ki,[Mt]:Mt},u=new Qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:iy,fragmentShader:sy}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let m=new pt;m.setAttribute("position",new St(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Qe(m,u),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bs;let g=this.type;this.render=function(y,v,T){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||y.length===0)return;this.type===Yf&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=bs);let E=i.getRenderTarget(),R=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Ts),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let D=g!==this.type;D&&v.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(V=>V.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,V=y.length;k<V;k++){let N=y[k],z=N.shadow;if(z===void 0){ke("WebGLShadowMap:",N,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let J=z.getFrameExtents();s.multiply(J),r.copy(z.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/J.x),s.x=r.x*J.x,z.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/J.y),s.y=r.y*J.y,z.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=q,z.map===null||D===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===vr){if(N.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new un(s.x,s.y,{format:ji,type:bn,minFilter:Kt,magFilter:Kt,generateMipmaps:!1}),z.map.texture.name=N.name+".shadowMap",z.map.depthTexture=new wi(s.x,s.y,mn),z.map.depthTexture.name=N.name+".shadowMapDepth",z.map.depthTexture.format=ii,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=It,z.map.depthTexture.magFilter=It}else N.isPointLight?(z.map=new qo(s.x),z.map.depthTexture=new fo(s.x,qn)):(z.map=new un(s.x,s.y),z.map.depthTexture=new wi(s.x,s.y,qn)),z.map.depthTexture.name=N.name+".shadowMap",z.map.depthTexture.format=ii,this.type===bs?(z.map.depthTexture.compareFunction=q?Zh:Yh,z.map.depthTexture.minFilter=Kt,z.map.depthTexture.magFilter=Kt):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=It,z.map.depthTexture.magFilter=It);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let te=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();N.isPointLight!==!0&&z.updateMatrices(N,T);let le=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:T.layers;for(let Te=0;Te<te;Te++){let qe=z.getCamera(Te);if(N.isPointLight){let Z=z.camera,xe=z.matrix,$=N.distance||Z.far;$!==Z.far&&(Z.far=$,Z.updateProjectionMatrix()),Wo.setFromMatrixPosition(N.matrixWorld),Z.position.copy(Wo),ou.copy(Z.position),ou.add(ry[Te]),Z.up.copy(oy[Te]),Z.lookAt(ou),Z.updateMatrixWorld(),xe.makeTranslation(-Wo.x,-Wo.y,-Wo.z),ip.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),z._frustum.setFromProjectionMatrix(ip,Z.coordinateSystem,Z.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,Te),i.clear();else{Te===0&&(i.setRenderTarget(z.map),i.clear());let Z=z.getViewport(Te);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),B.viewport(o)}n=z.getFrustum(Te),_(v,T,qe,N,le,this.type)}z.isPointLightShadow!==!0&&this.type===vr&&S(z,T),z.needsUpdate=!1}g=this.type,h.needsUpdate=!1,i.setRenderTarget(E,R,L)};function S(y,v){let T=e.update(x);u.defines.VSM_SAMPLES!==y.blurSamples&&(u.defines.VSM_SAMPLES=y.blurSamples,p.defines.VSM_SAMPLES=y.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),y.mapPass===null?y.mapPass=new un(s.x,s.y,{format:ji,type:bn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),u.uniforms.shadow_pass.value=y.map.depthTexture,u.uniforms.resolution.value.set(y.map.width,y.map.height),u.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(v,null,T,u,x,null),p.uniforms.shadow_pass.value=y.mapPass.texture,p.uniforms.resolution.value.set(y.map.width,y.map.height),p.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(v,null,T,p,x,null)}function b(y,v,T,E){let R=null,L=T.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(L!==void 0)R=L;else if(R=T.isPointLight===!0?l:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let B=R.uuid,D=v.uuid,k=c[B];k===void 0&&(k={},c[B]=k);let V=k[D];V===void 0&&(V=R.clone(),k[D]=V,v.addEventListener("dispose",M)),R=V}if(R.visible=v.visible,R.wireframe=v.wireframe,E===vr?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:d[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,T.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let B=i.properties.get(R);B.light=T}return R}function _(y,v,T,E,R,L){if(y.visible===!1)return;if(y.layers.test(R)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&L===vr)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,y.matrixWorld);let k=e.update(y),V=y.material;if(Array.isArray(V)){let N=k.groups;for(let z=0,J=N.length;z<J;z++){let q=N[z],te=V[q.materialIndex];if(te&&te.visible){let le=b(y,te,E,L);y.onBeforeShadow(i,y,v,T,k,le,q),i.renderBufferDirect(T,null,k,le,y,q),y.onAfterShadow(i,y,v,T,k,le,q)}}}else if(V.visible){let N=b(y,V,E,L);y.onBeforeShadow(i,y,v,T,k,N,null),i.renderBufferDirect(T,null,k,N,y,null),y.onAfterShadow(i,y,v,T,k,N,null)}}let D=y.children;for(let k=0,V=D.length;k<V;k++)_(D[k],v,T,E,R,L)}function M(y){y.target.removeEventListener("dispose",M);for(let T in c){let E=c[T],R=y.target.uuid;R in E&&(E[R].dispose(),delete E[R])}}}function ly(i,e){function t(){let I=!1,K=new ut,se=null,ce=new ut(0,0,0,0);return{setMask:function(ye){se!==ye&&!I&&(i.colorMask(ye,ye,ye,ye),se=ye)},setLocked:function(ye){I=ye},setClear:function(ye,Me,We,re,et){et===!0&&(ye*=re,Me*=re,We*=re),K.set(ye,Me,We,re),ce.equals(K)===!1&&(i.clearColor(ye,Me,We,re),ce.copy(K))},reset:function(){I=!1,se=null,ce.set(-1,0,0,0)}}}function n(){let I=!1,K=!1,se=null,ce=null,ye=null;return{setReversed:function(Me){if(K!==Me){let We=e.get("EXT_clip_control");Me?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT),K=Me;let re=ye;ye=null,this.setClear(re)}},getReversed:function(){return K},setTest:function(Me){Me?he(i.DEPTH_TEST):ve(i.DEPTH_TEST)},setMask:function(Me){se!==Me&&!I&&(i.depthMask(Me),se=Me)},setFunc:function(Me){if(K&&(Me=Rd[Me]),ce!==Me){switch(Me){case ka:i.depthFunc(i.NEVER);break;case za:i.depthFunc(i.ALWAYS);break;case Va:i.depthFunc(i.LESS);break;case ir:i.depthFunc(i.LEQUAL);break;case Ga:i.depthFunc(i.EQUAL);break;case Ha:i.depthFunc(i.GEQUAL);break;case Wa:i.depthFunc(i.GREATER);break;case Xa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ce=Me}},setLocked:function(Me){I=Me},setClear:function(Me){ye!==Me&&(ye=Me,K&&(Me=1-Me),i.clearDepth(Me))},reset:function(){I=!1,se=null,ce=null,ye=null,K=!1}}}function s(){let I=!1,K=null,se=null,ce=null,ye=null,Me=null,We=null,re=null,et=null;return{setTest:function(Ue){I||(Ue?he(i.STENCIL_TEST):ve(i.STENCIL_TEST))},setMask:function(Ue){K!==Ue&&!I&&(i.stencilMask(Ue),K=Ue)},setFunc:function(Ue,be,tt){(se!==Ue||ce!==be||ye!==tt)&&(i.stencilFunc(Ue,be,tt),se=Ue,ce=be,ye=tt)},setOp:function(Ue,be,tt){(Me!==Ue||We!==be||re!==tt)&&(i.stencilOp(Ue,be,tt),Me=Ue,We=be,re=tt)},setLocked:function(Ue){I=Ue},setClear:function(Ue){et!==Ue&&(i.clearStencil(Ue),et=Ue)},reset:function(){I=!1,K=null,se=null,ce=null,ye=null,Me=null,We=null,re=null,et=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,f={},d={},u={},p=new WeakMap,m=[],x=null,h=!1,g=null,S=null,b=null,_=null,M=null,y=null,v=null,T=new Le(0,0,0),E=0,R=!1,L=null,B=null,D=null,k=null,V=null,N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,J=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(q)[1]),z=J>=1):q.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),z=J>=2);let te=null,le={},Te=i.getParameter(i.SCISSOR_BOX),qe=i.getParameter(i.VIEWPORT),Z=new ut().fromArray(Te),xe=new ut().fromArray(qe);function $(I,K,se,ce){let ye=new Uint8Array(4),Me=i.createTexture();i.bindTexture(I,Me),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let We=0;We<se;We++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,ce,0,i.RGBA,i.UNSIGNED_BYTE,ye):i.texImage2D(K+We,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ye);return Me}let De={};De[i.TEXTURE_2D]=$(i.TEXTURE_2D,i.TEXTURE_2D,1),De[i.TEXTURE_CUBE_MAP]=$(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),De[i.TEXTURE_2D_ARRAY]=$(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),De[i.TEXTURE_3D]=$(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),he(i.DEPTH_TEST),o.setFunc(ir),ue(!1),$e(Rh),he(i.CULL_FACE),ne(Ts);function he(I){f[I]!==!0&&(i.enable(I),f[I]=!0)}function ve(I){f[I]!==!1&&(i.disable(I),f[I]=!1)}function Oe(I,K){return I===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===K&&u[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),u[i.DRAW_FRAMEBUFFER]=K,u[i.READ_FRAMEBUFFER]=K,!0):u[I]===K?!1:(i.bindFramebuffer(I,K),u[I]=K,!0)}function Ee(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),u[I]||null}function Fe(I,K){let se=m,ce=!1;if(I){se=p.get(K),se===void 0&&(se=[],p.set(K,se));let ye=I.textures;if(se.length!==ye.length||se[0]!==i.COLOR_ATTACHMENT0){for(let Me=0,We=ye.length;Me<We;Me++)se[Me]=i.COLOR_ATTACHMENT0+Me;se.length=ye.length,ce=!0}}else se[0]!==i.BACK&&(se[0]=i.BACK,ce=!0);ce&&i.drawBuffers(se)}function je(I){return x!==I?(i.useProgram(I),x=I,!0):!1}let Y={[As]:i.FUNC_ADD,[Jf]:i.FUNC_SUBTRACT,[$f]:i.FUNC_REVERSE_SUBTRACT};Y[Kf]=i.MIN,Y[Qf]=i.MAX;let ae={[jf]:i.ZERO,[ed]:i.ONE,[td]:i.SRC_COLOR,[Ih]:i.SRC_ALPHA,[ad]:i.SRC_ALPHA_SATURATE,[rd]:i.DST_COLOR,[id]:i.DST_ALPHA,[nd]:i.ONE_MINUS_SRC_COLOR,[Lh]:i.ONE_MINUS_SRC_ALPHA,[od]:i.ONE_MINUS_DST_COLOR,[sd]:i.ONE_MINUS_DST_ALPHA,[ld]:i.CONSTANT_COLOR,[cd]:i.ONE_MINUS_CONSTANT_COLOR,[hd]:i.CONSTANT_ALPHA,[ud]:i.ONE_MINUS_CONSTANT_ALPHA};function ne(I,K,se,ce,ye,Me,We,re,et,Ue){if(I===Ts){h===!0&&(ve(i.BLEND),h=!1);return}if(h===!1&&(he(i.BLEND),h=!0),I!==Zf){if(I!==g||Ue!==R){if((S!==As||M!==As)&&(i.blendEquation(i.FUNC_ADD),S=As,M=As),Ue)switch(I){case yr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ws:i.blendFunc(i.ONE,i.ONE);break;case Ch:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ph:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ge("WebGLState: Invalid blending: ",I);break}else switch(I){case yr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ws:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ch:Ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ph:Ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ge("WebGLState: Invalid blending: ",I);break}b=null,_=null,y=null,v=null,T.set(0,0,0),E=0,g=I,R=Ue}return}ye=ye||K,Me=Me||se,We=We||ce,(K!==S||ye!==M)&&(i.blendEquationSeparate(Y[K],Y[ye]),S=K,M=ye),(se!==b||ce!==_||Me!==y||We!==v)&&(i.blendFuncSeparate(ae[se],ae[ce],ae[Me],ae[We]),b=se,_=ce,y=Me,v=We),(re.equals(T)===!1||et!==E)&&(i.blendColor(re.r,re.g,re.b,et),T.copy(re),E=et),g=I,R=!1}function Se(I,K){I.side===Mt?ve(i.CULL_FACE):he(i.CULL_FACE);let se=I.side===Wt;K&&(se=!se),ue(se),I.blending===yr&&I.transparent===!1?ne(Ts):ne(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);let ce=I.stencilWrite;a.setTest(ce),ce&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),st(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?he(i.SAMPLE_ALPHA_TO_COVERAGE):ve(i.SAMPLE_ALPHA_TO_COVERAGE)}function ue(I){L!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),L=I)}function $e(I){I!==Xf?(he(i.CULL_FACE),I!==B&&(I===Rh?i.cullFace(i.BACK):I===qf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ve(i.CULL_FACE),B=I}function Ne(I){I!==D&&(z&&i.lineWidth(I),D=I)}function st(I,K,se){I?(he(i.POLYGON_OFFSET_FILL),(k!==K||V!==se)&&(k=K,V=se,o.getReversed()&&(K=-K,se=-se),i.polygonOffset(K,se))):ve(i.POLYGON_OFFSET_FILL)}function at(I){I?he(i.SCISSOR_TEST):ve(i.SCISSOR_TEST)}function dt(I){I===void 0&&(I=i.TEXTURE0+N-1),te!==I&&(i.activeTexture(I),te=I)}function O(I,K,se){se===void 0&&(te===null?se=i.TEXTURE0+N-1:se=te);let ce=le[se];ce===void 0&&(ce={type:void 0,texture:void 0},le[se]=ce),(ce.type!==I||ce.texture!==K)&&(te!==se&&(i.activeTexture(se),te=se),i.bindTexture(I,K||De[I]),ce.type=I,ce.texture=K)}function Ot(){let I=le[te];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function rt(){try{i.compressedTexImage2D(...arguments)}catch(I){Ge("WebGLState:",I)}}function vt(){try{i.compressedTexImage3D(...arguments)}catch(I){Ge("WebGLState:",I)}}function fe(){try{i.texSubImage2D(...arguments)}catch(I){Ge("WebGLState:",I)}}function Dt(){try{i.texSubImage3D(...arguments)}catch(I){Ge("WebGLState:",I)}}function Ve(){try{i.compressedTexSubImage2D(...arguments)}catch(I){Ge("WebGLState:",I)}}function Je(){try{i.compressedTexSubImage3D(...arguments)}catch(I){Ge("WebGLState:",I)}}function C(){try{i.texStorage2D(...arguments)}catch(I){Ge("WebGLState:",I)}}function w(){try{i.texStorage3D(...arguments)}catch(I){Ge("WebGLState:",I)}}function G(){try{i.texImage2D(...arguments)}catch(I){Ge("WebGLState:",I)}}function ie(){try{i.texImage3D(...arguments)}catch(I){Ge("WebGLState:",I)}}function ee(I){return d[I]!==void 0?d[I]:i.getParameter(I)}function de(I,K){d[I]!==K&&(i.pixelStorei(I,K),d[I]=K)}function me(I){Z.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),Z.copy(I))}function Q(I){xe.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),xe.copy(I))}function j(I,K){let se=c.get(K);se===void 0&&(se=new WeakMap,c.set(K,se));let ce=se.get(I);ce===void 0&&(ce=i.getUniformBlockIndex(K,I.name),i.uniformBlockBinding(K,ce,ce),se.set(I,ce))}function pe(I,K,se){let ye=c.get(K).get(I);l[ye]!==se&&(i.bindBufferBase(i.UNIFORM_BUFFER,ye,se),l[ye]=se)}function Re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},d={},te=null,le={},u={},l={},p=new WeakMap,m=[],x=null,h=!1,g=null,S=null,b=null,_=null,M=null,y=null,v=null,T=new Le(0,0,0),E=0,R=!1,L=null,B=null,D=null,k=null,V=null,Z.set(0,0,i.canvas.width,i.canvas.height),xe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:he,disable:ve,bindFramebuffer:Oe,getBoundFramebuffer:Ee,drawBuffers:Fe,useProgram:je,setBlending:ne,setMaterial:Se,setFlipSided:ue,setCullFace:$e,setLineWidth:Ne,setPolygonOffset:st,setScissorTest:at,activeTexture:dt,bindTexture:O,unbindTexture:Ot,compressedTexImage2D:rt,compressedTexImage3D:vt,texImage2D:G,texImage3D:ie,pixelStorei:de,getParameter:ee,updateUBOMapping:j,uniformBlockBinding:pe,texStorage2D:C,texStorage3D:w,texSubImage2D:fe,texSubImage3D:Dt,compressedTexSubImage2D:Ve,compressedTexSubImage3D:Je,scissor:me,viewport:Q,reset:Re}}function cy(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new oe,f=new WeakMap,d=new Set,u,p=new WeakMap,m=new Set,x=new FinalizationRegistry(C=>m.delete(C)),h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,w){return h?new OffscreenCanvas(C,w):to("canvas")}function S(C,w,G){let ie=1,ee=Je(C);if((ee.width>G||ee.height>G)&&(ie=G/Math.max(ee.width,ee.height)),ie<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let de=Math.floor(ie*ee.width),me=Math.floor(ie*ee.height);u===void 0&&(u=g(de,me));let Q=w?g(de,me):u;return Q.width=de,Q.height=me,Q.getContext("2d").drawImage(C,0,0,de,me),ke("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+de+"x"+me+")."),Q}else return"data"in C&&ke("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),C;return C}function b(C){return C.type===mn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function _(C){i.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(C,w,G,ie,ee,de=!1){if(C!==null){if(i[C]!==void 0)return i[C];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let me;ie&&(me=e.get("EXT_texture_norm16"),me||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=w;if(w===i.RED&&(G===i.FLOAT&&(Q=i.R32F),G===i.HALF_FLOAT&&(Q=i.R16F),G===i.UNSIGNED_BYTE&&(Q=i.R8),G===i.UNSIGNED_SHORT&&me&&(Q=me.R16_EXT),G===i.SHORT&&me&&(Q=me.R16_SNORM_EXT)),w===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.R8UI),G===i.UNSIGNED_SHORT&&(Q=i.R16UI),G===i.UNSIGNED_INT&&(Q=i.R32UI),G===i.BYTE&&(Q=i.R8I),G===i.SHORT&&(Q=i.R16I),G===i.INT&&(Q=i.R32I)),w===i.RG&&(G===i.FLOAT&&(Q=i.RG32F),G===i.HALF_FLOAT&&(Q=i.RG16F),G===i.UNSIGNED_BYTE&&(Q=i.RG8),G===i.UNSIGNED_SHORT&&me&&(Q=me.RG16_EXT),G===i.SHORT&&me&&(Q=me.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RG8UI),G===i.UNSIGNED_SHORT&&(Q=i.RG16UI),G===i.UNSIGNED_INT&&(Q=i.RG32UI),G===i.BYTE&&(Q=i.RG8I),G===i.SHORT&&(Q=i.RG16I),G===i.INT&&(Q=i.RG32I)),w===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),G===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),G===i.UNSIGNED_INT&&(Q=i.RGB32UI),G===i.BYTE&&(Q=i.RGB8I),G===i.SHORT&&(Q=i.RGB16I),G===i.INT&&(Q=i.RGB32I)),w===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),G===i.UNSIGNED_INT&&(Q=i.RGBA32UI),G===i.BYTE&&(Q=i.RGBA8I),G===i.SHORT&&(Q=i.RGBA16I),G===i.INT&&(Q=i.RGBA32I)),w===i.RGB&&(G===i.UNSIGNED_SHORT&&me&&(Q=me.RGB16_EXT),G===i.SHORT&&me&&(Q=me.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),w===i.RGBA){let j=de?eo:ct.getTransfer(ee);G===i.FLOAT&&(Q=i.RGBA32F),G===i.HALF_FLOAT&&(Q=i.RGBA16F),G===i.UNSIGNED_BYTE&&(Q=j===xt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&me&&(Q=me.RGBA16_EXT),G===i.SHORT&&me&&(Q=me.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function v(C,w){let G;return C?w===null||w===qn||w===Rs?G=i.DEPTH24_STENCIL8:w===mn?G=i.DEPTH32F_STENCIL8:w===Mr&&(G=i.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===qn||w===Rs?G=i.DEPTH_COMPONENT24:w===mn?G=i.DEPTH_COMPONENT32F:w===Mr&&(G=i.DEPTH_COMPONENT16),G}function T(C,w){return b(C)===!0||C.isFramebufferTexture&&C.minFilter!==It&&C.minFilter!==Kt?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function E(C){let w=new WeakRef(C);n.get(C).__ref=w,m.add(w),x.register(C,w,w)}function R(C){let w=n.get(C).__ref;w!==void 0&&(m.delete(w),x.unregister(w))}function L(C){D(C.target)}function B(C){k(C.target)}function D(C){C.removeEventListener("dispose",L),R(C),N(C),C.isVideoTexture&&f.delete(C),C.isHTMLTexture&&d.delete(C)}function k(C){C.removeEventListener("dispose",B),R(C),J(C)}function V(){for(let C of m){let w=C.deref();w!==void 0&&(w.isRenderTarget===!0?k(w):D(w))}m.clear(),d.clear()}function N(C){let w=n.get(C);if(w.__webglInit===void 0)return;let G=C.source,ie=p.get(G);if(ie){let ee=ie[w.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&z(C),Object.keys(ie).length===0&&p.delete(G)}n.remove(C)}function z(C){let w=n.get(C);i.deleteTexture(w.__webglTexture);let G=C.source,ie=p.get(G);delete ie[w.__cacheKey],o.memory.textures--}function J(C){let w=n.get(C);w.__depthDisposeCallback&&w.__depthDisposeCallback();let G=C.depthTexture;if(G&&G.renderTarget===C&&D(G),C.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(w.__webglFramebuffer[ee]))for(let de=0;de<w.__webglFramebuffer[ee].length;de++)i.deleteFramebuffer(w.__webglFramebuffer[ee][de]);else i.deleteFramebuffer(w.__webglFramebuffer[ee]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ee])}else{if(Array.isArray(w.__webglFramebuffer))for(let ee=0;ee<w.__webglFramebuffer.length;ee++)i.deleteFramebuffer(w.__webglFramebuffer[ee]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ee=0;ee<w.__webglColorRenderbuffer.length;ee++)w.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ee]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ie=C.textures;for(let ee=0,de=ie.length;ee<de;ee++){let me=n.get(ie[ee]);me.__webglTexture&&(i.deleteTexture(me.__webglTexture),o.memory.textures--),n.remove(ie[ee])}n.remove(C)}let q=0;function te(){q=0}function le(){return q}function Te(C){q=C}function qe(){let C=q;return C>=s.maxTextures&&ke("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,C}function Z(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.mipmapsAutoUpdate),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function xe(C,w){let G=n.get(C);if(C.isVideoTexture&&Dt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){let ie=C.image;if(ie===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{ne(G,C,w);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+w)}function $(C,w){let G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){ne(G,C,w);return}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+w)}function De(C,w){let G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){ne(G,C,w);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+w)}function he(C,w){let G=n.get(C);if(C.version>0&&G.__version!==C.version){Se(G,C,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+w)}let ve={[bi]:i.REPEAT,[ni]:i.CLAMP_TO_EDGE,[qa]:i.MIRRORED_REPEAT},Oe={[It]:i.NEAREST,[Sl]:i.NEAREST_MIPMAP_NEAREST,[zh]:i.NEAREST_MIPMAP_LINEAR,[Kt]:i.LINEAR,[md]:i.LINEAR_MIPMAP_NEAREST,[Es]:i.LINEAR_MIPMAP_LINEAR},Ee={[vd]:i.NEVER,[Jh]:i.ALWAYS,[yd]:i.LESS,[Yh]:i.LEQUAL,[Sd]:i.EQUAL,[Zh]:i.GEQUAL,[Md]:i.GREATER,[bd]:i.NOTEQUAL};function Fe(C,w){let G=w.magFilter,ie=w.minFilter;if(w.type===mn&&w.format!==ii&&w.format!==ri&&e.has("OES_texture_float_linear")===!1&&((G!==It||ie!==It&&ie!==Sl)&&Rn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=It,ie=ie!==It&&ie!==Kt&&w.mipmaps.length>0?Sl:It),i.texParameteri(C,i.TEXTURE_WRAP_S,ve[w.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,ve[w.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,ve[w.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Oe[G]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Oe[ie]),w.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Ee[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===It||w.minFilter!==zh&&w.minFilter!==Es||w.type===mn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function je(C,w){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",L),E(w));let ie=w.source,ee=p.get(ie);ee===void 0&&(ee={},p.set(ie,ee));let de=Z(w);if(de!==C.__cacheKey){ee[de]===void 0&&(ee[de]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),ee[de].usedTimes++;let me=ee[C.__cacheKey];me!==void 0&&(ee[C.__cacheKey].usedTimes--,me.usedTimes===0&&z(w)),C.__cacheKey=de,C.__webglTexture=ee[de].texture}return G}function Y(C,w,G){return Math.floor(Math.floor(C/G)/w)}function ae(C,w,G,ie){let de=C.updateRanges;if(de.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,G,ie,w.data);else{de.sort((Re,I)=>Re.start-I.start);let me=0;for(let Re=1;Re<de.length;Re++){let I=de[me],K=de[Re],se=I.start+I.count,ce=Y(K.start,w.width,4),ye=Y(I.start,w.width,4);K.start<=se+1&&ce===ye&&Y(K.start+K.count-1,w.width,4)===ce?I.count=Math.max(I.count,K.start+K.count-I.start):(++me,de[me]=K)}de.length=me+1;let Q=t.getParameter(i.UNPACK_ROW_LENGTH),j=t.getParameter(i.UNPACK_SKIP_PIXELS),pe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Re=0,I=de.length;Re<I;Re++){let K=de[Re],se=Math.floor(K.start/4),ce=Math.ceil(K.count/4),ye=se%w.width,Me=Math.floor(se/w.width),We=ce,re=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ye),t.pixelStorei(i.UNPACK_SKIP_ROWS,Me),t.texSubImage2D(i.TEXTURE_2D,0,ye,Me,We,re,G,ie,w.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,j),t.pixelStorei(i.UNPACK_SKIP_ROWS,pe)}}function ne(C,w,G){let ie=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ie=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ie=i.TEXTURE_3D);let ee=je(C,w),de=w.source;t.bindTexture(ie,C.__webglTexture,i.TEXTURE0+G);let me=n.get(de);if(de.version!==me.__version||ee===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let re=ct.getPrimaries(ct.workingColorSpace),et=w.colorSpace===Ri?null:ct.getPrimaries(w.colorSpace),Ue=w.colorSpace===Ri||re===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let j=S(w.image,!1,s.maxTextureSize);j=Ve(w,j);let pe=r.convert(w.format,w.colorSpace),Re=r.convert(w.type),I=y(w.internalFormat,pe,Re,w.normalized,w.colorSpace,w.isVideoTexture);Fe(ie,w);let K,se=w.mipmaps,ce=w.isVideoTexture!==!0,ye=me.__version===void 0||ee===!0,Me=de.dataReady,We=T(w,j);if(w.isDepthTexture)I=v(w.format===ri,w.type),ye&&(ce?t.texStorage2D(i.TEXTURE_2D,1,I,j.width,j.height):t.texImage2D(i.TEXTURE_2D,0,I,j.width,j.height,0,pe,Re,null));else if(w.isDataTexture)if(se.length>0){ce&&ye&&t.texStorage2D(i.TEXTURE_2D,We,I,se[0].width,se[0].height);for(let re=0,et=se.length;re<et;re++)K=se[re],ce?Me&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,K.width,K.height,pe,Re,K.data):t.texImage2D(i.TEXTURE_2D,re,I,K.width,K.height,0,pe,Re,K.data);w.generateMipmaps=!1}else ce?(ye&&t.texStorage2D(i.TEXTURE_2D,We,I,j.width,j.height),Me&&ae(w,j,pe,Re)):t.texImage2D(i.TEXTURE_2D,0,I,j.width,j.height,0,pe,Re,j.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ce&&ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,We,I,se[0].width,se[0].height,j.depth);for(let re=0,et=se.length;re<et;re++)if(K=se[re],w.format!==Ln)if(pe!==null)if(ce){if(Me)if(w.layerUpdates.size>0){let Ue=su(K.width,K.height,w.format,w.type);for(let be of w.layerUpdates){let tt=K.data.subarray(be*Ue/K.data.BYTES_PER_ELEMENT,(be+1)*Ue/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,be,K.width,K.height,1,pe,tt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,K.width,K.height,j.depth,pe,K.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,I,K.width,K.height,j.depth,0,K.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?Me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,K.width,K.height,j.depth,pe,Re,K.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,I,K.width,K.height,j.depth,0,pe,Re,K.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ce&&ye&&t.texStorage2D(i.TEXTURE_2D,We,I,se[0].width,se[0].height);for(let re=0,et=se.length;re<et;re++)K=se[re],w.format!==Ln?pe!==null?ce?Me&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,K.width,K.height,pe,K.data):t.compressedTexImage2D(i.TEXTURE_2D,re,I,K.width,K.height,0,K.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?Me&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,K.width,K.height,pe,Re,K.data):t.texImage2D(i.TEXTURE_2D,re,I,K.width,K.height,0,pe,Re,K.data)}else if(w.isDataArrayTexture)if(ce){if(ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,We,I,j.width,j.height,j.depth),Me)if(w.layerUpdates.size>0){let re=su(j.width,j.height,w.format,w.type);for(let et of w.layerUpdates){let Ue=j.data.subarray(et*re/j.data.BYTES_PER_ELEMENT,(et+1)*re/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,j.width,j.height,1,pe,Re,Ue)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,pe,Re,j.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,I,j.width,j.height,j.depth,0,pe,Re,j.data);else if(w.isData3DTexture)ce?(ye&&t.texStorage3D(i.TEXTURE_3D,We,I,j.width,j.height,j.depth),Me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,pe,Re,j.data)):t.texImage3D(i.TEXTURE_3D,0,I,j.width,j.height,j.depth,0,pe,Re,j.data);else if(w.isFramebufferTexture){if(ye)if(ce)t.texStorage2D(i.TEXTURE_2D,We,I,j.width,j.height);else{let re=j.width,et=j.height;for(let Ue=0;Ue<We;Ue++)t.texImage2D(i.TEXTURE_2D,Ue,I,re,et,0,pe,Re,null),re>>=1,et>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let re=i.canvas;if(re.getAttribute("content")!=="drawable"&&re.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==re){re.appendChild(j),d.add(w),re.onpaint=tt=>{let Bt=tt.changedElements;for(let Fn of d)Bt.includes(Fn.image)&&(Fn.needsUpdate=!0)},re.requestPaint();return}let et;try{et=re.getElementImageDefaultSize(j)}catch(tt){if(tt.name!=="InvalidStateError")throw tt;re.requestPaint();return}let Ue=Math.ceil(et.width),be=Math.ceil(et.height);if(Ue===0||be===0)return;(ye||C.__width!==Ue||C.__height!==be)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ue,be,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Ue,C.__height=be),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,j,{width:Ue,height:be}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(se.length>0){if(ce&&ye){let re=Je(se[0]);t.texStorage2D(i.TEXTURE_2D,We,I,re.width,re.height)}for(let re=0,et=se.length;re<et;re++)K=se[re],ce?Me&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,pe,Re,K):t.texImage2D(i.TEXTURE_2D,re,I,pe,Re,K);w.generateMipmaps=!1}else if(ce){if(ye){let re=Je(j);t.texStorage2D(i.TEXTURE_2D,We,I,re.width,re.height)}Me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,Re,j)}else t.texImage2D(i.TEXTURE_2D,0,I,pe,Re,j);b(w)&&w.mipmapsAutoUpdate===!0&&_(ie),me.__version=de.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Se(C,w,G){if(w.image.length!==6)return;let ie=je(C,w),ee=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+G);let de=n.get(ee);if(ee.version!==de.__version||ie===!0){t.activeTexture(i.TEXTURE0+G);let me=ct.getPrimaries(ct.workingColorSpace),Q=w.colorSpace===Ri?null:ct.getPrimaries(w.colorSpace),j=w.colorSpace===Ri||me===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let pe=w.isCompressedTexture||w.image[0].isCompressedTexture,Re=w.image[0]&&w.image[0].isDataTexture,I=[];for(let be=0;be<6;be++)!pe&&!Re?I[be]=S(w.image[be],!0,s.maxCubemapSize):I[be]=Re?w.image[be].image:w.image[be],I[be]=Ve(w,I[be]);let K=I[0],se=r.convert(w.format,w.colorSpace),ce=r.convert(w.type),ye=y(w.internalFormat,se,ce,w.normalized,w.colorSpace),Me=w.isVideoTexture!==!0,We=de.__version===void 0||ie===!0,re=ee.dataReady,et=T(w,K);Fe(i.TEXTURE_CUBE_MAP,w);let Ue;if(w.isDepthTexture){if(ye=v(w.format===ri,w.type),We)if(Me)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ye,K.width,K.height);else for(let be=0;be<6;be++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ye,K.width,K.height,0,se,ce,null)}else if(pe){Me&&We&&t.texStorage2D(i.TEXTURE_CUBE_MAP,et,ye,K.width,K.height);for(let be=0;be<6;be++){Ue=I[be].mipmaps;for(let tt=0;tt<Ue.length;tt++){let Bt=Ue[tt];w.format!==Ln?se!==null?Me?re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,tt,0,0,Bt.width,Bt.height,se,Bt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,tt,ye,Bt.width,Bt.height,0,Bt.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Me?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,tt,0,0,Bt.width,Bt.height,se,ce,Bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,tt,ye,Bt.width,Bt.height,0,se,ce,Bt.data)}}}else{if(Ue=w.mipmaps,Me&&We){Ue.length>0&&et++;let be=Je(I[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,et,ye,be.width,be.height)}for(let be=0;be<6;be++)if(Re){Me?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,I[be].width,I[be].height,se,ce,I[be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ye,I[be].width,I[be].height,0,se,ce,I[be].data);for(let tt=0;tt<Ue.length;tt++){let Fn=Ue[tt].image[be].image;Me?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,tt+1,0,0,Fn.width,Fn.height,se,ce,Fn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,tt+1,ye,Fn.width,Fn.height,0,se,ce,Fn.data)}}else{Me?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,se,ce,I[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ye,se,ce,I[be]);for(let tt=0;tt<Ue.length;tt++){let Bt=Ue[tt];Me?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,tt+1,0,0,se,ce,Bt.image[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,tt+1,ye,se,ce,Bt.image[be])}}}b(w)&&w.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),de.__version=ee.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function ue(C,w,G,ie,ee,de){let me=r.convert(G.format,G.colorSpace),Q=r.convert(G.type),j=y(G.internalFormat,me,Q,G.normalized,G.colorSpace),pe=n.get(w),Re=n.get(G);if(Re.__renderTarget=w,!pe.__hasExternalTextures){let I=Math.max(1,w.width>>de),K=Math.max(1,w.height>>de);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,de,j,I,K,w.depth,0,me,Q,null):t.texImage2D(ee,de,j,I,K,0,me,Q,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),fe(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,ee,Re.__webglTexture,0,vt(w)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ie,ee,Re.__webglTexture,de),t.bindFramebuffer(i.FRAMEBUFFER,null)}function $e(C,w,G){if(i.bindRenderbuffer(i.RENDERBUFFER,C),w.depthBuffer){let ie=w.depthTexture,ee=ie&&ie.isDepthTexture?ie.type:null,de=v(w.stencilBuffer,ee),me=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;fe(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt(w),de,w.width,w.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt(w),de,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,de,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,C)}else{let ie=w.textures;for(let ee=0;ee<ie.length;ee++){let de=ie[ee],me=r.convert(de.format,de.colorSpace),Q=r.convert(de.type),j=y(de.internalFormat,me,Q,de.normalized,de.colorSpace);fe(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt(w),j,w.width,w.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt(w),j,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,j,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ne(C,w,G){let ie=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=n.get(w.depthTexture);ee.__renderTarget=w;let de=ie?w.depthTexture.image[0]:w.depthTexture.image;(!ee.__webglTexture||de.width!==w.width||de.height!==w.height)&&(de.width=w.width,de.height=w.height,w.depthTexture.needsUpdate=!0),ie?he(w.depthTexture,0):xe(w.depthTexture,0);let me=ee.__webglTexture,Q=vt(w),j=ie?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,pe=w.depthTexture.format===ri?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===ii)fe(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,j,me,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,pe,j,me,0);else if(w.depthTexture.format===ri)fe(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,j,me,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,pe,j,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function st(C){let w=n.get(C),G=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){let ie=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ie){let ee=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ie.removeEventListener("dispose",ee)};ie.addEventListener("dispose",ee),w.__depthDisposeCallback=ee}w.__boundDepthTexture=ie}if(C.depthTexture&&!w.__autoAllocateDepthBuffer)if(G)for(let ie=0;ie<6;ie++)Ne(w.__webglFramebuffer[ie],C,ie);else C.texture.mipmaps.length>0?Ne(w.__webglFramebuffer[0],C,0):Ne(w.__webglFramebuffer,C,0);else if(G){w.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ie]),w.__webglDepthbuffer[ie]===void 0)w.__webglDepthbuffer[ie]=i.createRenderbuffer(),$e(w.__webglDepthbuffer[ie],C,!1);else{let ee=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=w.__webglDepthbuffer[ie];i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,de)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),$e(w.__webglDepthbuffer,C,!1);else{let ee=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,de)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function at(C,w,G){let ie=n.get(C);w!==void 0&&ue(ie.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&st(C)}function dt(C){let w=C.texture,G=n.get(C),ie=n.get(w);C.addEventListener("dispose",B),E(C);let ee=C.textures,de=C.isWebGLCubeRenderTarget===!0,me=ee.length>1;if(me||(ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture()),ie.__version=w.version,o.memory.textures++),de){G.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(w.mipmaps.length>0){G.__webglFramebuffer[Q]=[];for(let j=0;j<w.mipmaps.length;j++)G.__webglFramebuffer[Q][j]=i.createFramebuffer()}else G.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(w.mipmaps.length>0){G.__webglFramebuffer=[];for(let Q=0;Q<w.mipmaps.length;Q++)G.__webglFramebuffer[Q]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(me)for(let Q=0,j=ee.length;Q<j;Q++){let pe=n.get(ee[Q]);pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&fe(C)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Q=0;Q<ee.length;Q++){let j=ee[Q];G.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[Q]);let pe=r.convert(j.format,j.colorSpace),Re=r.convert(j.type),I=y(j.internalFormat,pe,Re,j.normalized,j.colorSpace,C.isXRRenderTarget===!0),K=vt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,I,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,G.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),$e(G.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(de){t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),Fe(i.TEXTURE_CUBE_MAP,w);for(let Q=0;Q<6;Q++)if(w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)ue(G.__webglFramebuffer[Q][j],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,j);else ue(G.__webglFramebuffer[Q],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);b(w)?_(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(me){for(let Q=0,j=ee.length;Q<j;Q++){let pe=ee[Q],Re=n.get(pe),I=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(I=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(I,Re.__webglTexture),Fe(I,pe),ue(G.__webglFramebuffer,C,pe,i.COLOR_ATTACHMENT0+Q,I,0),b(pe)&&_(I)}t.unbindTexture()}else{let Q=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Q=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,ie.__webglTexture),Fe(Q,w),w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)ue(G.__webglFramebuffer[j],C,w,i.COLOR_ATTACHMENT0,Q,j);else ue(G.__webglFramebuffer,C,w,i.COLOR_ATTACHMENT0,Q,0);b(w)?_(Q):w.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&st(C)}function O(C){let w=C.textures;for(let G=0,ie=w.length;G<ie;G++){let ee=w[G];if(b(ee)&&ee.mipmapsAutoUpdate===!0){let de=M(C),me=n.get(ee).__webglTexture;t.bindTexture(de,me),_(de),t.unbindTexture()}}}let Ot=[];function rt(C){if(C.samples>0){if(fe(C)===!1){let w=C.textures,G=C.width,ie=C.height,ee=i.COLOR_BUFFER_BIT,de=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=n.get(C),Q=w.length>1;if(Q)for(let pe=0;pe<w.length;pe++)t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let pe=0;pe<w.length;pe++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,me.__webglColorRenderbuffer[pe]);let Re=n.get(w[pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Re,0)}i.blitFramebuffer(0,0,G,ie,0,0,G,ie,ee,i.NEAREST),l===!0&&(Ot.length=0,Ot.push(i.COLOR_ATTACHMENT0+pe),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ot.push(de),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ot))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let pe=0;pe<w.length;pe++){t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,me.__webglColorRenderbuffer[pe]);let Re=n.get(w[pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,Re,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let w=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function vt(C){return Math.min(s.maxSamples,C.samples)}function fe(C){let w=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Dt(C){let w=o.render.frame;f.get(C)!==w&&(f.set(C,w),C.update())}function Ve(C,w){let G=C.colorSpace,ie=C.format,ee=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==jr&&G!==Ri&&(ct.getTransfer(G)===xt?(ie!==Ln||ee!==pn)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ge("WebGLTextures: Unsupported texture color space:",G)),w}function Je(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=qe,this.resetTextureUnits=te,this.getTextureUnits=le,this.setTextureUnits=Te,this.setTexture2D=xe,this.setTexture2DArray=$,this.setTexture3D=De,this.setTextureCube=he,this.rebindTextures=at,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=fe,this.dispose=V}function hy(i,e){function t(n,s=Ri){let r,o=ct.getTransfer(s);if(n===pn)return i.UNSIGNED_BYTE;if(n===bl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Tl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Wh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Vh)return i.BYTE;if(n===Gh)return i.SHORT;if(n===Mr)return i.UNSIGNED_SHORT;if(n===Ml)return i.INT;if(n===qn)return i.UNSIGNED_INT;if(n===mn)return i.FLOAT;if(n===bn)return i.HALF_FLOAT;if(n===Xh)return i.ALPHA;if(n===qh)return i.RGB;if(n===Ln)return i.RGBA;if(n===ii)return i.DEPTH_COMPONENT;if(n===ri)return i.DEPTH_STENCIL;if(n===wl)return i.RED;if(n===Al)return i.RED_INTEGER;if(n===ji)return i.RG;if(n===El)return i.RG_INTEGER;if(n===Rl)return i.RGBA_INTEGER;if(n===Oo||n===Bo||n===ko||n===zo)if(o===xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Oo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Oo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===zo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Cl||n===Pl||n===Il||n===Ll)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Cl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Il)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ll)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Vo||n===Bl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Dl||n===Nl)return o===xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ul)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Fl)return r.COMPRESSED_R11_EAC;if(n===Ol)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Vo)return r.COMPRESSED_RG11_EAC;if(n===Bl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===kl||n===zl||n===Vl||n===Gl||n===Hl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Jl||n===$l||n===Kl||n===Ql)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===kl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===zl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Gl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Hl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ql)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$l)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Kl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ql)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===jl||n===ec||n===tc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===jl)return o===xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ec)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===tc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nc||n===ic||n===Go||n===sc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===nc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ic)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Go)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var uy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fy=`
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

}`,pu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new po(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Qt({vertexShader:uy,fragmentShader:fy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Qe(new Sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mu=class extends si{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,f=null,d=null,u=null,p=null,m=null,x=typeof XRWebGLBinding<"u",h=new pu,g={},S=t.getContextAttributes(),b=null,_=null,M=[],y=[],v=new oe,T=null,E=null,R=new $t;R.viewport=new ut;let L=new $t;L.viewport=new ut;let B=[R,L],D=new vl,k=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let xe=M[Z];return xe===void 0&&(xe=new lr,M[Z]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(Z){let xe=M[Z];return xe===void 0&&(xe=new lr,M[Z]=xe),xe.getGripSpace()},this.getHand=function(Z){let xe=M[Z];return xe===void 0&&(xe=new lr,M[Z]=xe),xe.getHandSpace()};function N(Z){let xe=y.indexOf(Z.inputSource);if(xe===-1)return;let $=M[xe];$!==void 0&&($.update(Z.inputSource,Z.frame,c||o),$.dispatchEvent({type:Z.type,data:Z.inputSource}))}function z(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",J);for(let Z=0;Z<M.length;Z++){let xe=y[Z];xe!==null&&(y[Z]=null,M[Z].disconnect(xe))}k=null,V=null,h.reset();for(let Z in g)delete g[Z];if(e.setRenderTarget(b),p=null,u=null,d=null,s=null,_=null,qe.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(v.width,v.height,!1),E!==null){let Z=E.camera;Z.fov=E.fov,Z.zoom=E.zoom,Z.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",z),s.addEventListener("inputsourceschange",J),S.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,De=null,he=null;S.depth&&(he=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=S.stencil?ri:ii,De=S.stencil?Rs:qn);let ve={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(ve),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new un(u.textureWidth,u.textureHeight,{format:Ln,type:pn,depthTexture:new wi(u.textureWidth,u.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let $={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,$),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new un(p.framebufferWidth,p.framebufferHeight,{format:Ln,type:pn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),qe.setContext(s),qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function J(Z){for(let xe=0;xe<Z.removed.length;xe++){let $=Z.removed[xe],De=y.indexOf($);De>=0&&(y[De]=null,M[De].disconnect($))}for(let xe=0;xe<Z.added.length;xe++){let $=Z.added[xe],De=y.indexOf($);if(De===-1){for(let ve=0;ve<M.length;ve++)if(ve>=y.length){y.push($),De=ve;break}else if(y[ve]===null){y[ve]=$,De=ve;break}if(De===-1)break}let he=M[De];he&&he.connect($)}}function q(Z,xe){xe===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(xe.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let xe=Z.near,$=Z.far;h.texture!==null&&(h.depthNear>0&&(xe=h.depthNear),h.depthFar>0&&($=h.depthFar)),D.near=L.near=R.near=xe,D.far=L.far=R.far=$,(k!==D.near||V!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),k=D.near,V=D.far),D.layers.mask=Z.layers.mask|6,R.layers.mask=D.layers.mask&-5,L.layers.mask=D.layers.mask&-3;let De=Z.parent,he=D.cameras;q(D,De);for(let ve=0;ve<he.length;ve++)q(he[ve],De);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),E===null&&Z.isPerspectiveCamera&&(E={camera:Z,fov:Z.fov,zoom:Z.zoom}),te(Z,D,De)};function te(Z,xe,$){$===null?Z.matrix.copy(xe.matrixWorld):(Z.matrix.copy($.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(xe.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(xe.projectionMatrix),Z.projectionMatrixInverse.copy(xe.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=no*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(D)},this.getCameraTexture=function(Z){return g[Z]};let le=null;function Te(Z,xe){if(f=xe.getViewerPose(c||o),m=xe,f!==null){let $=f.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let De=!1;$.length!==D.cameras.length&&(D.cameras.length=0,De=!0);for(let Ee=0;Ee<$.length;Ee++){let Fe=$[Ee],je=null;if(p!==null)je=p.getViewport(Fe);else{let ae=d.getViewSubImage(u,Fe);je=ae.viewport,Ee===0&&(e.setRenderTargetTextures(_,ae.colorTexture,ae.depthStencilTexture),e.setRenderTarget(_))}let Y=B[Ee];Y===void 0&&(Y=new $t,Y.layers.enable(Ee),Y.viewport=new ut,B[Ee]=Y),Y.matrix.fromArray(Fe.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(Fe.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(je.x,je.y,je.width,je.height),Ee===0&&(D.matrix.copy(Y.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),De===!0&&D.cameras.push(Y)}let he=s.enabledFeatures;if(he&&he.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let Ee=d.getDepthInformation($[0]);Ee&&Ee.isValid&&Ee.texture&&h.init(Ee,s.renderState)}if(he&&he.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let Ee=0;Ee<$.length;Ee++){let Fe=$[Ee].camera;if(Fe){let je=g[Fe];je||(je=new po,g[Fe]=je);let Y=d.getCameraImage(Fe);je.sourceTexture=Y}}}}for(let $=0;$<M.length;$++){let De=y[$],he=M[$];De!==null&&he!==void 0&&he.update(De,xe,c||o)}le&&le(Z,xe),xe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xe}),m=null}let qe=new sp;qe.setAnimationLoop(Te),this.setAnimationLoop=function(Z){le=Z},this.dispose=function(){}}},dy=new He,pp=new Ze;pp.set(-1,0,0,0,1,0,0,0,1);function py(i,e){function t(h,g){h.matrixAutoUpdate===!0&&h.updateMatrix(),g.value.copy(h.matrix)}function n(h,g){g.color.getRGB(h.fogColor.value,tu(i)),g.isFog?(h.fogNear.value=g.near,h.fogFar.value=g.far):g.isFogExp2&&(h.fogDensity.value=g.density)}function s(h,g,S,b,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(h,g):g.isMeshLambertMaterial?(r(h,g),g.envMap&&(h.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(h,g),d(h,g)):g.isMeshPhongMaterial?(r(h,g),f(h,g),g.envMap&&(h.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(h,g),u(h,g),g.isMeshPhysicalMaterial&&p(h,g,_)):g.isMeshMatcapMaterial?(r(h,g),m(h,g)):g.isMeshDepthMaterial?r(h,g):g.isMeshDistanceMaterial?(r(h,g),x(h,g)):g.isMeshNormalMaterial?r(h,g):g.isLineBasicMaterial?(o(h,g),g.isLineDashedMaterial&&a(h,g)):g.isPointsMaterial?l(h,g,S,b):g.isSpriteMaterial?c(h,g):g.isShadowMaterial?(h.color.value.copy(g.color),h.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(h,g){h.opacity.value=g.opacity,g.color&&h.diffuse.value.copy(g.color),g.emissive&&h.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(h.map.value=g.map,t(g.map,h.mapTransform)),g.alphaMap&&(h.alphaMap.value=g.alphaMap,t(g.alphaMap,h.alphaMapTransform)),g.bumpMap&&(h.bumpMap.value=g.bumpMap,t(g.bumpMap,h.bumpMapTransform),h.bumpScale.value=g.bumpScale,g.side===Wt&&(h.bumpScale.value*=-1)),g.normalMap&&(h.normalMap.value=g.normalMap,t(g.normalMap,h.normalMapTransform),h.normalScale.value.copy(g.normalScale),g.side===Wt&&h.normalScale.value.negate()),g.displacementMap&&(h.displacementMap.value=g.displacementMap,t(g.displacementMap,h.displacementMapTransform),h.displacementScale.value=g.displacementScale,h.displacementBias.value=g.displacementBias),g.emissiveMap&&(h.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,h.emissiveMapTransform)),g.specularMap&&(h.specularMap.value=g.specularMap,t(g.specularMap,h.specularMapTransform)),g.alphaTest>0&&(h.alphaTest.value=g.alphaTest);let S=e.get(g),b=S.envMap,_=S.envMapRotation;b&&(h.envMap.value=b,h.envMapRotation.value.setFromMatrix4(dy.makeRotationFromEuler(_)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&h.envMapRotation.value.premultiply(pp),h.reflectivity.value=g.reflectivity,h.ior.value=g.ior,h.refractionRatio.value=g.refractionRatio),g.lightMap&&(h.lightMap.value=g.lightMap,h.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,h.lightMapTransform)),g.aoMap&&(h.aoMap.value=g.aoMap,h.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,h.aoMapTransform))}function o(h,g){h.diffuse.value.copy(g.color),h.opacity.value=g.opacity,g.map&&(h.map.value=g.map,t(g.map,h.mapTransform))}function a(h,g){h.dashSize.value=g.dashSize,h.totalSize.value=g.dashSize+g.gapSize,h.scale.value=g.scale}function l(h,g,S,b){h.diffuse.value.copy(g.color),h.opacity.value=g.opacity,h.size.value=g.size*S,h.scale.value=b*.5,g.map&&(h.map.value=g.map,t(g.map,h.uvTransform)),g.alphaMap&&(h.alphaMap.value=g.alphaMap,t(g.alphaMap,h.alphaMapTransform)),g.alphaTest>0&&(h.alphaTest.value=g.alphaTest)}function c(h,g){h.diffuse.value.copy(g.color),h.opacity.value=g.opacity,h.rotation.value=g.rotation,g.map&&(h.map.value=g.map,t(g.map,h.mapTransform)),g.alphaMap&&(h.alphaMap.value=g.alphaMap,t(g.alphaMap,h.alphaMapTransform)),g.alphaTest>0&&(h.alphaTest.value=g.alphaTest)}function f(h,g){h.specular.value.copy(g.specular),h.shininess.value=Math.max(g.shininess,1e-4)}function d(h,g){g.gradientMap&&(h.gradientMap.value=g.gradientMap)}function u(h,g){h.metalness.value=g.metalness,g.metalnessMap&&(h.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,h.metalnessMapTransform)),h.roughness.value=g.roughness,g.roughnessMap&&(h.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,h.roughnessMapTransform)),g.envMap&&(h.envMapIntensity.value=g.envMapIntensity)}function p(h,g,S){h.ior.value=g.ior,g.diffuseRoughness>0&&(h.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(h.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,h.diffuseRoughnessMapTransform))),g.sheen>0&&(h.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),h.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(h.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,h.sheenColorMapTransform)),g.sheenRoughnessMap&&(h.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,h.sheenRoughnessMapTransform))),g.clearcoat>0&&(h.clearcoat.value=g.clearcoat,h.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(h.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,h.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(h.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Wt&&h.clearcoatNormalScale.value.negate())),g.dispersion>0&&(h.dispersion.value=g.dispersion),g.retroreflectivity>0&&(h.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(h.iridescence.value=g.iridescence,h.iridescenceIOR.value=g.iridescenceIOR,h.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,h.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(h.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,h.iridescenceMapTransform)),g.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),g.transmission>0&&(h.transmission.value=g.transmission,h.transmissionSamplerMap.value=S.texture,h.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(h.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,h.transmissionMapTransform)),h.thickness.value=g.thickness,g.thicknessMap&&(h.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=g.attenuationDistance,h.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(h.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(h.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=g.specularIntensity,h.specularColor.value.copy(g.specularColor),g.specularColorMap&&(h.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,h.specularColorMapTransform)),g.specularIntensityMap&&(h.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,h.specularIntensityMapTransform))}function m(h,g){g.matcap&&(h.matcap.value=g.matcap)}function x(h,g){let S=e.get(g).light;h.referencePosition.value.setFromMatrixPosition(S.matrixWorld),h.nearDistance.value=S.shadow.camera.near,h.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function my(i,e,t,n){let s={},r={};function o(S,b){let _=b.program;n.uniformBlockBinding(S,_,s[S.id])}function a(S,b){let _=s[S.id];_===void 0&&(m(S),_=l(S),s[S.id]=_,S.addEventListener("dispose",h));let M=b.program;n.updateUBOMapping(S,M);let y=e.render.frame;r[S.id]!==y&&(c(S),r[S.id]=y)}function l(S){let b=i.createBuffer(),_=S.__size,M=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,_,M),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(S){let b=s[S.id],_=S.uniforms,M=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let y=0,v=_.length;y<v;y++){let T=_[y];if(Array.isArray(T))for(let E=0,R=T.length;E<R;E++)f(T[E],y,E,M);else f(T,y,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,b,_,M){if(u(S,b,_,M)===!0){let y=S.__offset,v=S.value;if(Array.isArray(v)){let T=0;for(let E=0;E<v.length;E++){let R=v[E],L=x(R,!0);d(R,S.__data,T),T+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,S.__data)}}function d(S,b,_){typeof S=="number"||typeof S=="boolean"?b[_]=S:S.isMatrix3?(b[_]=S.elements[0],b[_+1]=S.elements[1],b[_+2]=S.elements[2],b[_+3]=0,b[_+4]=S.elements[3],b[_+5]=S.elements[4],b[_+6]=S.elements[5],b[_+7]=0,b[_+8]=S.elements[6],b[_+9]=S.elements[7],b[_+10]=S.elements[8],b[_+11]=0):ArrayBuffer.isView(S)?b.set(S.subarray(0,b.length-_),_):S.toArray(b,_)}function u(S,b,_,M){let y=S.value,v=b+"_"+_;if(Array.isArray(y)){M[v]===void 0&&(M[v]=[]);let T=M[v],E=!1;for(let R=0;R<y.length;R++)p(y[R],T,R)===!0&&(E=!0);return E}return p(y,M,v)}function p(S,b,_){if(b[_]===void 0)return typeof S=="number"||typeof S=="boolean"?b[_]=S:ArrayBuffer.isView(S)?b[_]=S.slice():b[_]=S.clone(),!0;{let M=b[_];if(typeof S=="number"||typeof S=="boolean"){if(M!==S)return b[_]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(M.equals(S)===!1)return M.copy(S),!0}}return!1}function m(S){let b=S.uniforms,_=0,M=16;for(let v=0,T=b.length;v<T;v++){let E=Array.isArray(b[v])?b[v]:[b[v]];for(let R=0,L=E.length;R<L;R++){let B=E[R],D=Array.isArray(B.value)?B.value:[B.value],k=Array.isArray(b[v])||Array.isArray(B.value),V=_;for(let z=0,J=D.length;z<J;z++){let q=D[z],te=x(q,k),le=_%M,Te=le%te.boundary,qe=le+Te;_+=Te,qe!==0&&M-qe<te.storage&&(_+=M-qe),z===0&&(V=_),_+=te.storage}let N=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new N((_-V)/Float32Array.BYTES_PER_ELEMENT),B.__offset=V}}let y=_%M;return y>0&&(_+=M-y),S.__size=_,S.__cache={},this}function x(S,b){let _={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(_.boundary=4,_.storage=4):S.isVector2?(_.boundary=8,_.storage=8):S.isVector3||S.isColor?(_.boundary=16,_.storage=12):S.isVector4?(_.boundary=16,_.storage=16):S.isMatrix3?(_.boundary=16,_.storage=48):S.isMatrix4?(_.boundary=16,_.storage=64):S.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(_.boundary=16,_.storage=S.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",S),b===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function h(S){let b=S.target;b.removeEventListener("dispose",h),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:o,update:a,dispose:g}}var gy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),oi=null;function _y(){return oi===null&&(oi=new hr(gy,16,16,ji,bn),oi.name="DFG_LUT",oi.minFilter=Kt,oi.magFilter=Kt,oi.wrapS=ni,oi.wrapT=ni,oi.generateMipmaps=!1,oi.needsUpdate=!0),oi}var hc=class{constructor(e={}){let{canvas:t=wd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=pn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let x=p,h=new Set([Rl,El,Al]),g=new Set([pn,qn,Mr,Rs,bl,Tl]),S=new Uint32Array(4),b=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,y=null,v=[],T=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=In,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,B=null,D=null,k=null,V=null;this._outputColorSpace=Ut;let N=0,z=0,J=null,q=-1,te=null,le=new ut,Te=new ut,qe=null,Z=new Le(0),xe=0,$=t.width,De=t.height,he=1,ve=null,Oe=null,Ee=new ut(0,0,$,De),Fe=new ut(0,0,$,De),je=!1,Y=new Wi,ae=new Ka,ne=!1,Se=!1,ue=new He,$e=new P,Ne=new ut,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function dt(){return J===null?he:1}let O=n;function Ot(A,U){return t.getContext(A,U)}let rt,vt,fe,Dt,Ve,Je,C,w,G,ie,ee,de,me,Q,j,pe,Re,I,K,se,ce,ye,Me;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",et,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",be,!1),O===null){let U="webgl2";if(O=Ot(U,A),O===null)throw Ot(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}We()}catch(A){throw t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",be,!1),Ge("WebGLRenderer: "+A.message),A}function We(){rt=new Rx(O),rt.init(),ce=new hy(O,rt),vt=new _x(O,rt,e,ce),fe=new ly(O,rt),vt.reversedDepthBuffer&&u&&fe.buffers.depth.setReversed(!0),D=O.createFramebuffer(),k=O.createFramebuffer(),V=O.createFramebuffer(),Dt=new Ix(O),Ve=new Zv,Je=new cy(O,rt,fe,Ve,vt,ce,Dt),C=new Ex(R),w=new P0(O),ye=new mx(O,w),G=new Cx(O,w,Dt,ye),ie=new Dx(O,G,w,ye,Dt),I=new Lx(O,vt,Je),j=new xx(Ve),ee=new Yv(R,C,rt,vt,ye,j),de=new py(R,Ve),me=new $v,Q=new ny(rt),Re=new px(R,C,fe,ie,m,l),pe=new ay(R,ie,vt),Me=new my(O,Dt,vt,fe),K=new gx(O,rt,Dt),se=new Px(O,rt,Dt),Dt.programs=ee.programs,R.capabilities=vt,R.extensions=rt,R.properties=Ve,R.renderLists=me,R.shadowMap=pe,R.state=fe,R.info=Dt}x!==pn&&(E=new Ux(x,t.width,t.height,a,s,r));let re=new mu(R,O);this.xr=re,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let A=rt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=rt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(A){A===void 0||A===he||(he=A,this.setSize($,De,!1))},this.getSize=function(A){return A.set($,De)},this.setSize=function(A,U,X=!0){if(re.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}$=A,De=U,t.width=Math.floor(A*he),t.height=Math.floor(U*he),X===!0&&(t.style.width=A+"px",t.style.height=U+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,A,U)},this.getDrawingBufferSize=function(A){return A.set($*he,De*he).floor()},this.setDrawingBufferSize=function(A,U,X){$=A,De=U,he=X,t.width=Math.floor(A*X),t.height=Math.floor(U*X),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,A,U)},this.setEffects=function(A){if(x===pn){Ge("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let U=0;U<A.length;U++)if(A[U].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(le)},this.getViewport=function(A){return A.copy(Ee)},this.setViewport=function(A,U,X,H){A.isVector4?Ee.set(A.x,A.y,A.z,A.w):Ee.set(A,U,X,H),fe.viewport(le.copy(Ee).multiplyScalar(dt()).round())},this.getScissor=function(A){return A.copy(Fe)},this.setScissor=function(A,U,X,H){A.isVector4?Fe.set(A.x,A.y,A.z,A.w):Fe.set(A,U,X,H),fe.scissor(Te.copy(Fe).multiplyScalar(dt()).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(A){fe.setScissorTest(je=A)},this.setOpaqueSort=function(A){ve=A},this.setTransparentSort=function(A){Oe=A},this.getClearColor=function(A){return A.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(A=!0,U=!0,X=!0){let H=0;if(A){let W=!1;if(J!==null){let ge=J.texture.format;W=h.has(ge)}if(W){let ge=J.texture.type,Ce=g.has(ge),_e=Re.getClearColor(),Ae=Re.getClearAlpha(),Be=_e.r,Ye=_e.g,lt=_e.b;Ce?(S[0]=Be,S[1]=Ye,S[2]=lt,S[3]=Ae,O.clearBufferuiv(O.COLOR,0,S)):(b[0]=Be,b[1]=Ye,b[2]=lt,b[3]=Ae,O.clearBufferiv(O.COLOR,0,b))}else H|=O.COLOR_BUFFER_BIT}U&&(H|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(H|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&O.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),B=A},this.dispose=function(){t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",be,!1),E!==null&&E.dispose(),Re.dispose(),me.dispose(),Q.dispose(),Je.dispose(),Ve.dispose(),C.dispose(),ie.dispose(),G.dispose(),ye.dispose(),Me.dispose(),ee.dispose(),re.dispose(),re.removeEventListener("sessionstart",Vu),re.removeEventListener("sessionend",Gu),cs.stop()};function et(A){A.preventDefault(),Qh("WebGLRenderer: Context Lost."),L=!0}function Ue(){Qh("WebGLRenderer: Context Restored."),L=!1;let A=Dt.autoReset,U=pe.enabled,X=pe.autoUpdate,H=pe.needsUpdate,W=pe.type;We(),Dt.autoReset=A,pe.enabled=U,pe.autoUpdate=X,pe.needsUpdate=H,pe.type=W}function be(A){Ge("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function tt(A){let U=A.target;U.removeEventListener("dispose",tt),Bt(U)}function Bt(A){Fn(A),Ve.remove(A)}function Fn(A){let U=Ve.get(A).programs;U!==void 0&&(U.forEach(function(X){ee.releaseProgram(X)}),(A.isShaderMaterial||A.isNodeMaterial)&&ee.releaseShaderCache(A))}this.renderBufferDirect=function(A,U,X,H,W,ge){U===null&&(U=st);let Ce=W.isMesh&&W.matrixWorld.determinantAffine()<0,_e=am(A,U,X,H,W);fe.setMaterial(H,Ce);let Ae=X.index,Be=1;if(H.wireframe===!0){if(Ae=G.getWireframeAttribute(X),Ae===void 0)return;Be=2}let Ye=X.drawRange,lt=X.attributes.position,Ie=Ye.start*Be,ot=(Ye.start+Ye.count)*Be;ge!==null&&(Ie=Math.max(Ie,ge.start*Be),ot=Math.min(ot,(ge.start+ge.count)*Be)),Ae!==null?(Ie=Math.max(Ie,0),ot=Math.min(ot,Ae.count)):lt!=null&&(Ie=Math.max(Ie,0),ot=Math.min(ot,lt.count));let Nt=ot-Ie;if(Nt<0||Nt===1/0)return;ye.setup(W,H,_e,X,Ae);let Tt,yt=K;if(Ae!==null&&(Tt=w.get(Ae),yt=se,yt.setIndex(Tt)),W.isMesh)H.wireframe===!0?(fe.setLineWidth(H.wireframeLinewidth*dt()),yt.setMode(O.LINES)):yt.setMode(O.TRIANGLES);else if(W.isLine){let nn=H.linewidth;nn===void 0&&(nn=1),fe.setLineWidth(nn*dt()),W.isLineSegments?yt.setMode(O.LINES):W.isLineLoop?yt.setMode(O.LINE_LOOP):yt.setMode(O.LINE_STRIP)}else W.isPoints?yt.setMode(O.POINTS):W.isSprite&&yt.setMode(O.TRIANGLES);if(W.isBatchedMesh)if(rt.get("WEBGL_multi_draw"))yt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let nn=W._multiDrawStarts,Pe=W._multiDrawCounts,hn=W._multiDrawCount,_t=Ae?w.get(Ae).bytesPerElement:1,hs=Ve.get(H).currentProgram.getUniforms();for(let sn=0;sn<hn;sn++)hs.setValue(O,"_gl_DrawID",sn),yt.render(nn[sn]/_t,Pe[sn])}else if(W.isInstancedMesh)yt.renderInstances(Ie,Nt,W.count);else if(X.isInstancedBufferGeometry){let nn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Pe=Math.min(X.instanceCount,nn);yt.renderInstances(Ie,Nt,Pe)}else yt.render(Ie,Nt)};function zu(A,U,X,H){B!==null&&A.isNodeMaterial&&B.setObject(H,A),ne===!0&&j.setState(A,X,!1),A.transparent===!0&&A.side===Mt&&A.forceSinglePass===!1?(A.side=Wt,A.needsUpdate=!0,kr(A,U,H),A.side=Ki,A.needsUpdate=!0,kr(A,U,H),A.side=Mt):kr(A,U,H)}this.compile=function(A,U,X=null){X===null&&(X=A),B!==null&&B.renderStart(A,U,X),y=Q.get(X),y.init(U),T.push(y),X.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(y.pushLight(W),W.castShadow&&y.pushShadow(W))}),A!==X&&A.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(y.pushLight(W),W.castShadow&&y.pushShadow(W))}),y.setupLights(),B!==null&&B.updateLights(y.state.lightsArray),Se=this.localClippingEnabled,ne=j.init(this.clippingPlanes,Se),ne===!0&&j.setGlobalState(this.clippingPlanes,U),B!==null&&pe.render(y.state.shadowsArray,X,U);let H=new Set;return A.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ge=W.material;if(ge)if(Array.isArray(ge))for(let Ce=0;Ce<ge.length;Ce++){let _e=ge[Ce];zu(_e,X,U,W),H.add(_e)}else zu(ge,X,U,W),H.add(ge)}),y=T.pop(),B!==null&&B.renderEnd(),H},this.compileAsync=function(A,U,X=null){let H=this.compile(A,U,X);return new Promise(W=>{function ge(){if(H.forEach(function(Ce){let Ae=Ve.get(Ce).currentProgram;(Ae===void 0||Ae.isReady())&&H.delete(Ce)}),H.size===0){W(A);return}setTimeout(ge,10)}rt.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let Nc=null;function rm(A){Nc&&Nc(A)}function Vu(){cs.stop()}function Gu(){cs.start()}let cs=new sp;cs.setAnimationLoop(rm),typeof self<"u"&&cs.setContext(self),this.setAnimationLoop=function(A){Nc=A,re.setAnimationLoop(A),A===null?cs.stop():cs.start()},re.addEventListener("sessionstart",Vu),re.addEventListener("sessionend",Gu),this.render=function(A,U){if(U!==void 0&&U.isCamera!==!0){Ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;B!==null&&B.renderStart(A,U);let X=re.enabled===!0&&re.isPresenting===!0,H=E!==null&&(J===null||X)&&E.begin(R,J);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(U),U=re.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,U,J),y=Q.get(A,T.length),y.init(U),y.state.textureUnits=Je.getTextureUnits(),T.push(y),ue.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?ae.setFromArrayCamera(U):Y.setFromProjectionMatrix(ue,En,U.reversedDepth),Se=this.localClippingEnabled,ne=j.init(this.clippingPlanes,Se),M=me.get(A,v.length),M.init(),v.push(M),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let Ce=R.xr.getDepthSensingMesh();Ce!==null&&Uc(Ce,U,-1/0,R.sortObjects)}Uc(A,U,0,R.sortObjects),M.finish(),B!==null&&B.updateLights(y.state.lightsArray),R.sortObjects===!0&&M.sort(ve,Oe),at=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,at&&Re.addToRenderList(M,A),this.info.autoReset===!0&&this.info.reset(),ne===!0&&j.beginShadows();let W=y.state.shadowsArray;if(pe.render(W,A,U),ne===!0&&j.endShadows(),(H&&E.hasRenderPass())===!1){let Ce=M.opaque,_e=M.transmissive;if(y.setupLights(),U.isArrayCamera){let Ae=U.cameras;if(_e.length>0)for(let Be=0,Ye=Ae.length;Be<Ye;Be++){let lt=Ae[Be];Wu(Ce,_e,A,lt)}at&&Re.render(A);for(let Be=0,Ye=Ae.length;Be<Ye;Be++){let lt=Ae[Be];Hu(M,A,lt,lt.viewport)}}else _e.length>0&&Wu(Ce,_e,A,U),at&&Re.render(A),Hu(M,A,U)}J!==null&&z===0&&(Je.updateMultisampleRenderTarget(J),Je.updateRenderTargetMipmap(J)),H&&E.end(R),A.isScene===!0&&A.onAfterRender(R,A,U),ye.resetDefaultState(),q=-1,te=null,T.pop(),T.length>0?(y=T[T.length-1],Je.setTextureUnits(y.state.textureUnits),ne===!0&&j.setGlobalState(R.clippingPlanes,y.state.camera)):y=null,v.pop(),v.length>0?M=v[v.length-1]:M=null,B!==null&&B.renderEnd()};function Uc(A,U,X,H){if(A.visible===!1)return;if(A.layers.test(U.layers)){if(A.isGroup)X=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(U);else if(A.isLight)y.pushLight(A),A.castShadow&&y.pushShadow(A);else if(A.isSprite){let Ce=U.isArrayCamera?ae:Y;if(!A.frustumCulled||A.intersectsFrustum(Ce)){H&&Ne.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ue);let _e=ie.update(A),Ae=A.material;Ae.visible&&M.push(A,_e,Ae,X,Ne.z,null,U)}}else if(A.isMesh||A.isLine||A.isPoints){let Ce=U.isArrayCamera?ae:Y;if(!A.frustumCulled||A.intersectsFrustum(Ce)){let _e=ie.update(A),Ae=A.material;if(H&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ne.copy(A.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Ne.copy(_e.boundingSphere.center)),Ne.applyMatrix4(A.matrixWorld).applyMatrix4(ue)),Array.isArray(Ae)){let Be=_e.groups;for(let Ye=0,lt=Be.length;Ye<lt;Ye++){let Ie=Be[Ye],ot=Ae[Ie.materialIndex];ot&&ot.visible&&M.push(A,_e,ot,X,Ne.z,Ie,U)}}else Ae.visible&&M.push(A,_e,Ae,X,Ne.z,null,U)}}}let ge=A.children;for(let Ce=0,_e=ge.length;Ce<_e;Ce++)Uc(ge[Ce],U,X,H)}function Hu(A,U,X,H){let{opaque:W,transmissive:ge,transparent:Ce}=A;y.setupLightsView(X),ne===!0&&j.setGlobalState(R.clippingPlanes,X),H&&fe.viewport(le.copy(H)),W.length>0&&na(W,U,X),ge.length>0&&na(ge,U,X),Ce.length>0&&na(Ce,U,X),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function Wu(A,U,X,H){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[H.id]===void 0){let Ie=rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[H.id]=new un(1,1,{generateMipmaps:!0,type:Ie?bn:pn,minFilter:Es,samples:Math.max(4,vt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ct.workingColorSpace})}let ge=y.state.transmissionRenderTarget[H.id],Ce=H.viewport||le;ge.setSize(Ce.z*R.transmissionResolutionScale,Ce.w*R.transmissionResolutionScale);let _e=R.getRenderTarget(),Ae=R.getActiveCubeFace(),Be=R.getActiveMipmapLevel();R.setRenderTarget(ge),R.getClearColor(Z),xe=R.getClearAlpha(),xe<1&&R.setClearColor(16777215,.5),R.clear(),at&&Re.render(X);let Ye=R.toneMapping;R.toneMapping=In;let lt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),y.setupLightsView(H),ne===!0&&j.setGlobalState(R.clippingPlanes,H),na(A,X,H),Je.updateMultisampleRenderTarget(ge),Je.updateRenderTargetMipmap(ge),rt.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let ot=0,Nt=U.length;ot<Nt;ot++){let Tt=U[ot],{object:yt,geometry:nn,material:Pe,group:hn}=Tt;if(Pe.side===Mt&&yt.layers.test(H.layers)){let _t=Pe.side;Pe.side=Wt,Pe.needsUpdate=!0,Xu(yt,X,H,nn,Pe,hn),Pe.side=_t,Pe.needsUpdate=!0,Ie=!0}}Ie===!0&&(Je.updateMultisampleRenderTarget(ge),Je.updateRenderTargetMipmap(ge))}R.setRenderTarget(_e,Ae,Be),R.setClearColor(Z,xe),lt!==void 0&&(H.viewport=lt),R.toneMapping=Ye}function na(A,U,X){let H=U.isScene===!0?U.overrideMaterial:null;for(let W=0,ge=A.length;W<ge;W++){let Ce=A[W],{object:_e,geometry:Ae,group:Be}=Ce,Ye=Ce.material;Ye.allowOverride===!0&&H!==null&&(Ye=H),_e.layers.test(X.layers)&&Xu(_e,U,X,Ae,Ye,Be)}}function Xu(A,U,X,H,W,ge){B!==null&&W.isNodeMaterial&&B.setObject(A,W),A.onBeforeRender(R,U,X,H,W,ge),A.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),W.onBeforeRender(R,U,X,H,A,ge),W.transparent===!0&&W.side===Mt&&W.forceSinglePass===!1?(W.side=Wt,W.needsUpdate=!0,R.renderBufferDirect(X,U,H,W,A,ge),W.side=Ki,W.needsUpdate=!0,R.renderBufferDirect(X,U,H,W,A,ge),W.side=Mt):R.renderBufferDirect(X,U,H,W,A,ge),A.onAfterRender(R,U,X,H,W,ge)}function qu(A){let U=0;for(let X of A)X.texture!==null&&U++;return U}function kr(A,U,X){U.isScene!==!0&&(U=st);let H=Ve.get(A),W=y.state.lights,ge=y.state.shadowsArray,Ce=W.state.version,_e=ee.getParameters(A,W.state,ge,U,X,y.state.lightProbeGridArray),Ae=ee.getProgramCacheKey(_e),Be=H.programs;H.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?U.environment:null,H.fog=U.fog;let Ye=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;H.envMap=C.get(A.envMap||H.environment,Ye),H.envMapRotation=H.environment!==null&&A.envMap===null?U.environmentRotation:A.envMapRotation,Be===void 0&&(A.addEventListener("dispose",tt),Be=new Map,H.programs=Be,H.programVariants=new Map);let lt=Be.get(Ae);if(lt!==void 0){if(H.currentProgram===lt&&H.lightsStateVersion===Ce)return Zu(A,_e),lt}else _e.uniforms=ee.getUniforms(A),B!==null&&A.isNodeMaterial&&B.build(A,X,_e),A.onBeforeCompile(_e,R),lt=ee.acquireProgram(_e,Ae),Be.set(Ae,lt),H.uniforms=_e.uniforms;let Ie=H.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ie.clippingPlanes=j.uniform),Zu(A,_e),H.needsLights=cm(A),H.lightsStateVersion=Ce,H.needsLights&&(Ie.ambientLightColor.value=W.state.ambient,Ie.sunLights.value=W.state.sun,Ie.sunLightShadows.value=W.state.sunShadow,Ie.directionalLights.value=W.state.directional,Ie.directionalLightShadows.value=W.state.directionalShadow,Ie.spotLights.value=W.state.spot,Ie.spotLightShadows.value=W.state.spotShadow,Ie.rectAreaLights.value=W.state.rectArea,Ie.ltc_1.value=W.state.rectAreaLTC1,Ie.ltc_2.value=W.state.rectAreaLTC2,Ie.pointLights.value=W.state.point,Ie.pointLightShadows.value=W.state.pointShadow,Ie.hemisphereLights.value=W.state.hemi,Ie.sunShadowMatrix.value=W.state.sunShadowMatrix,Ie.sunShadowCascade.value=W.state.sunShadowCascade,Ie.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ie.spotLightMatrix.value=W.state.spotLightMatrix,Ie.spotLightMap.value=W.state.spotLightMap,Ie.pointShadowMatrix.value=W.state.pointShadowMatrix),H.numLightProbeGrids=qu(y.state.lightProbeGridArray),H.currentProgram=lt,H.uniformsList=null,lt}function om(A,U,X,H,W){let ge=Ve.get(A),Ce=ge.currentProgram.id+","+H+","+W,_e=ge.programVariants.get(Ce);return _e===void 0?(_e=kr(A,U,X),ge.programVariants.set(Ce,_e)):(ge.currentProgram=_e,ge.uniformsList=null,ge.outputColorSpace=H,ge.toneMapping=W),_e}function Yu(A){if(A.uniformsList===null){let U=A.currentProgram.getUniforms();A.uniformsList=Tr.seqWithValue(U.seq,A.uniforms)}return A.uniformsList}function Zu(A,U){let X=Ve.get(A);X.outputColorSpace=U.outputColorSpace,X.batching=U.batching,X.batchingColor=U.batchingColor,X.instancing=U.instancing,X.instancingColor=U.instancingColor,X.instancingMorph=U.instancingMorph,X.skinning=U.skinning,X.morphTargets=U.morphTargets,X.morphNormals=U.morphNormals,X.morphColors=U.morphColors,X.morphTargetsCount=U.morphTargetsCount,X.numClippingPlanes=U.numClippingPlanes,X.numIntersection=U.numClipIntersection,X.vertexAlphas=U.vertexAlphas,X.vertexTangents=U.vertexTangents,X.toneMapping=U.toneMapping}function am(A,U,X,H,W){U.isScene!==!0&&(U=st),Je.resetTextureUnits();let ge=U.fog,Ce=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?U.environment:null,_e=J===null?R.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:ct.workingColorSpace,Ae=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Be=C.get(H.envMap||Ce,Ae),Ye=H.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,lt=!!X.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ie=!!X.morphAttributes.position,ot=!!X.morphAttributes.normal,Nt=!!X.morphAttributes.color,Tt=In;H.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Tt=R.toneMapping);let yt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,nn=yt!==void 0?yt.length:0,Pe=Ve.get(H),hn=y.state.lights;if(ne===!0&&(Se===!0||A!==te)){let Et=A===te&&H.id===q;j.setState(H,A,Et)}let _t=!1,hs=!1;H.version===Pe.__version?Pe.needsLights&&Pe.lightsStateVersion!==hn.state.version||W.isBatchedMesh&&Pe.batching===!1||!W.isBatchedMesh&&Pe.batching===!0||W.isBatchedMesh&&Pe.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Pe.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Pe.instancing===!1||!W.isInstancedMesh&&Pe.instancing===!0||W.isSkinnedMesh&&Pe.skinning===!1||!W.isSkinnedMesh&&Pe.skinning===!0||W.isInstancedMesh&&Pe.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Pe.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Pe.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Pe.instancingMorph===!1&&W.morphTexture!==null||Pe.envMap!==Be||H.fog===!0&&Pe.fog!==ge||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==j.numPlanes||Pe.numIntersection!==j.numIntersection)||Pe.vertexAlphas!==Ye||Pe.vertexTangents!==lt||Pe.morphTargets!==Ie||Pe.morphNormals!==ot||Pe.morphColors!==Nt||Pe.morphTargetsCount!==nn||Pe.numLightProbeGrids!==qu(y.state.lightProbeGridArray)?_t=!0:(Pe.outputColorSpace!==_e||Pe.toneMapping!==Tt)&&(hs=!0):(_t=!0,Pe.__version=H.version);let sn=Pe.currentProgram;(_t===!0||hs===!0)&&(sn=hs===!0?om(H,U,W,_e,Tt):kr(H,U,W),B&&H.isNodeMaterial&&B.onUpdateProgram(H,sn,Pe));let ia=!1,Oi=!1,us=!1,ft=sn.getUniforms(),Jt=Pe.uniforms;if(fe.useProgram(sn.program)&&(ia=!0,Oi=!0,us=!0),H.id!==q&&(q=H.id,Oi=!0),ia||te!==A){fe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ft.setValue(O,"projectionMatrix",A.projectionMatrix),ft.setValue(O,"viewMatrix",A.matrixWorldInverse);let Gt=ft.map.cameraPosition;Gt!==void 0&&Gt.setValue(O,$e.setFromMatrixPosition(A.matrixWorld)),vt.logarithmicDepthBuffer&&ft.setValue(O,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ft.setValue(O,"isOrthographic",A.isOrthographicCamera===!0),te!==A&&(te=A,Oi=!0,us=!0)}if(Pe.needsLights&&(hn.state.sunShadowMap.length>0&&ft.setValue(O,"sunShadowMap",hn.state.sunShadowMap,Je),hn.state.directionalShadowMap.length>0&&ft.setValue(O,"directionalShadowMap",hn.state.directionalShadowMap,Je),hn.state.spotShadowMap.length>0&&ft.setValue(O,"spotShadowMap",hn.state.spotShadowMap,Je),hn.state.pointShadowMap.length>0&&ft.setValue(O,"pointShadowMap",hn.state.pointShadowMap,Je)),W.isSkinnedMesh){ft.setOptional(O,W,"bindMatrix"),ft.setOptional(O,W,"bindMatrixInverse");let Et=W.skeleton;Et&&(Et.boneTexture===null&&Et.computeBoneTexture(),ft.setValue(O,"boneTexture",Et.boneTexture,Je))}W.isBatchedMesh&&(ft.setOptional(O,W,"batchingTexture"),ft.setValue(O,"batchingTexture",W._matricesTexture,Je),ft.setOptional(O,W,"batchingIdTexture"),ft.setValue(O,"batchingIdTexture",W._indirectTexture,Je),ft.setOptional(O,W,"batchingColorTexture"),W._colorsTexture!==null&&ft.setValue(O,"batchingColorTexture",W._colorsTexture,Je));let On=X.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&I.update(W,X,sn),(Oi||Pe.receiveShadow!==W.receiveShadow)&&(Pe.receiveShadow=W.receiveShadow,ft.setValue(O,"receiveShadow",W.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&U.environment!==null&&(Jt.envMapIntensity.value=U.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=_y()),Oi){if(ft.setValue(O,"toneMappingExposure",R.toneMappingExposure),Pe.needsLights&&lm(Jt,us),ge&&H.fog===!0&&de.refreshFogUniforms(Jt,ge),de.refreshMaterialUniforms(Jt,H,he,De,y.state.transmissionRenderTarget[A.id]),Pe.needsLights&&Pe.numLightProbeGrids>0){let Et=_,Gt=0;for(let jn of y.state.lightProbeGridArray)jn.texture!==null&&(Et.textures[Gt]=jn.texture,Et.min[Gt]=jn.boundingBox.min,Et.max[Gt]=jn.boundingBox.max,Et.resolution[Gt]=jn.resolution,Et.intensity[Gt]=jn.intensity,Gt++);for(let jn in Et)Et[jn].length=Gt;Jt.probesSH.value=Et.textures,Jt.probesMin.value=Et.min,Jt.probesMax.value=Et.max,Jt.probesResolution.value=Et.resolution,Jt.probesIntensity.value=Et.intensity}Tr.upload(O,Yu(Pe),Jt,Je)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Tr.upload(O,Yu(Pe),Jt,Je),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ft.setValue(O,"center",W.center),ft.setValue(O,"modelViewMatrix",W.modelViewMatrix),ft.setValue(O,"normalMatrix",W.normalMatrix),ft.setValue(O,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){let Et=H.uniformsGroups;for(let Gt=0,jn=Et.length;Gt<jn;Gt++){let $u=Et[Gt];Me.update($u,sn),Me.bind($u,sn)}}return sn}function lm(A,U){A.ambientLightColor.needsUpdate=U,A.sunLights.needsUpdate=U,A.sunLightShadows.needsUpdate=U,A.directionalLights.needsUpdate=U,A.directionalLightShadows.needsUpdate=U,A.pointLights.needsUpdate=U,A.pointLightShadows.needsUpdate=U,A.spotLights.needsUpdate=U,A.spotLightShadows.needsUpdate=U,A.rectAreaLights.needsUpdate=U,A.hemisphereLights.needsUpdate=U}function cm(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(A,U,X){let H=Ve.get(A);H.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ve.get(A.texture).__webglTexture=U,Ve.get(A.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:X,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,U){let X=Ve.get(A);X.__webglFramebuffer=U,X.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(A,U=0,X=0){J=A,N=U,z=X;let H=null,W=!1,ge=!1;if(A){let _e=Ve.get(A);if(_e.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(O.FRAMEBUFFER,_e.__webglFramebuffer),le.copy(A.viewport),Te.copy(A.scissor),qe=A.scissorTest,fe.viewport(le),fe.scissor(Te),fe.setScissorTest(qe),q=-1;return}else if(_e.__webglFramebuffer===void 0)Je.setupRenderTarget(A);else if(_e.__hasExternalTextures)Je.rebindTextures(A,Ve.get(A.texture).__webglTexture,Ve.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ye=A.depthTexture;if(_e.__boundDepthTexture!==Ye){if(Ye!==null&&Ve.has(Ye)&&(A.width!==Ye.image.width||A.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Je.setupDepthRenderbuffer(A)}}let Ae=A.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(ge=!0);let Be=Ve.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Be[U])?H=Be[U][X]:H=Be[U],W=!0):A.samples>0&&Je.useMultisampledRTT(A)===!1?H=Ve.get(A).__webglMultisampledFramebuffer:Array.isArray(Be)?H=Be[X]:H=Be,le.copy(A.viewport),Te.copy(A.scissor),qe=A.scissorTest}else le.copy(Ee).multiplyScalar(he).round(),Te.copy(Fe).multiplyScalar(he).round(),qe=je;if(X!==0&&(H=D),fe.bindFramebuffer(O.FRAMEBUFFER,H)&&fe.drawBuffers(A,H),fe.viewport(le),fe.scissor(Te),fe.setScissorTest(qe),W){let _e=Ve.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,_e.__webglTexture,X)}else if(ge){let _e=U;for(let Ae=0;Ae<A.textures.length;Ae++){let Be=Ve.get(A.textures[Ae]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Ae,Be.__webglTexture,X,_e)}}else if(A!==null&&X!==0){let _e=Ve.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,_e.__webglTexture,X)}q=-1};function Ju(A){let U=Ve.get(A);return(U.__readFormat!==A.format||U.__readType!==A.type)&&(U.__readFormat=A.format,U.__readType=A.type,U.__formatReadable=vt.textureFormatReadable(A.format),U.__typeReadable=vt.textureTypeReadable(A.type)),U}this.readRenderTargetPixels=function(A,U,X,H,W,ge,Ce,_e=0){if(!(A&&A.isWebGLRenderTarget)){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Ve.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ae=Ae[Ce]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae){let Be=fe.getBoundFramebuffer(O.READ_FRAMEBUFFER);fe.bindFramebuffer(O.READ_FRAMEBUFFER,Ae);try{let Ye=A.textures[_e],lt=Ye.format,Ie=Ye.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+_e);let ot=Ju(Ye);if(ot.__formatReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ot.__typeReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=A.width-H&&X>=0&&X<=A.height-W&&O.readPixels(U,X,H,W,ce.convert(lt),ce.convert(Ie),ge)}finally{fe.bindFramebuffer(O.READ_FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(A,U,X,H,W,ge,Ce,_e=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Ve.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ae=Ae[Ce]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae)if(U>=0&&U<=A.width-H&&X>=0&&X<=A.height-W){let Be=fe.getBoundFramebuffer(O.READ_FRAMEBUFFER);fe.bindFramebuffer(O.READ_FRAMEBUFFER,Ae);let Ye=A.textures[_e],lt=Ye.format,Ie=Ye.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+_e);let ot=Ju(Ye);if(ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Nt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Nt),O.bufferData(O.PIXEL_PACK_BUFFER,ge.byteLength,O.STREAM_READ),O.readPixels(U,X,H,W,ce.convert(lt),ce.convert(Ie),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),fe.bindFramebuffer(O.READ_FRAMEBUFFER,Be);let Tt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Ed(O,Tt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Nt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ge),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Nt),O.deleteSync(Tt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,U=null,X=0){let H=Math.pow(2,-X),W=Math.floor(A.image.width*H),ge=Math.floor(A.image.height*H),Ce=U!==null?U.x:0,_e=U!==null?U.y:0;Je.setTexture2D(A,0),fe.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,X,0,0,Ce,_e,W,ge),fe.unbindTexture()},this.copyTextureToTexture=function(A,U,X=null,H=null,W=0,ge=0){let Ce,_e,Ae,Be,Ye,lt,Ie,ot,Nt,Tt=A.isCompressedTexture?A.mipmaps[ge]:A.image;if(X!==null)Ce=X.max.x-X.min.x,_e=X.max.y-X.min.y,Ae=X.isBox3?X.max.z-X.min.z:1,Be=X.min.x,Ye=X.min.y,lt=X.isBox3?X.min.z:0;else{let ft=Math.pow(2,-W);Ce=Math.floor(A.width*ft),_e=Math.floor(A.height*ft),A.isDataArrayTexture?Ae=Tt.depth:A.isData3DTexture?Ae=Math.floor(Tt.depth*ft):Ae=1,Be=0,Ye=0,lt=0}H!==null?(Ie=H.x,ot=H.y,Nt=H.z):(Ie=0,ot=0,Nt=0);let yt=ce.convert(U.format),nn=ce.convert(U.type),Pe;U.isData3DTexture?(Je.setTexture3D(U,0),Pe=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Je.setTexture2DArray(U,0),Pe=O.TEXTURE_2D_ARRAY):(Je.setTexture2D(U,0),Pe=O.TEXTURE_2D),fe.activeTexture(O.TEXTURE0),fe.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),fe.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),fe.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);let hn=fe.getParameter(O.UNPACK_ROW_LENGTH),_t=fe.getParameter(O.UNPACK_IMAGE_HEIGHT),hs=fe.getParameter(O.UNPACK_SKIP_PIXELS),sn=fe.getParameter(O.UNPACK_SKIP_ROWS),ia=fe.getParameter(O.UNPACK_SKIP_IMAGES);fe.pixelStorei(O.UNPACK_ROW_LENGTH,Tt.width),fe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Tt.height),fe.pixelStorei(O.UNPACK_SKIP_PIXELS,Be),fe.pixelStorei(O.UNPACK_SKIP_ROWS,Ye),fe.pixelStorei(O.UNPACK_SKIP_IMAGES,lt);let Oi=A.isDataArrayTexture||A.isData3DTexture,us=U.isDataArrayTexture||U.isData3DTexture;if(A.isDepthTexture){let ft=Ve.get(A),Jt=Ve.get(U),On=Ve.get(ft.__renderTarget),Et=Ve.get(Jt.__renderTarget);fe.bindFramebuffer(O.READ_FRAMEBUFFER,On.__webglFramebuffer),fe.bindFramebuffer(O.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Gt=0;Gt<Ae;Gt++)Oi&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ve.get(A).__webglTexture,W,lt+Gt),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ve.get(U).__webglTexture,ge,Nt+Gt)),O.blitFramebuffer(Be,Ye,Be+Ce,Ye+_e,Ie,ot,Ie+Ce,ot+_e,O.DEPTH_BUFFER_BIT,O.NEAREST);fe.bindFramebuffer(O.READ_FRAMEBUFFER,null),fe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(W!==0||A.isRenderTargetTexture||Ve.has(A)){let ft=Ve.get(A),Jt=Ve.get(U);fe.bindFramebuffer(O.READ_FRAMEBUFFER,k),fe.bindFramebuffer(O.DRAW_FRAMEBUFFER,V);for(let On=0;On<Ae;On++)Oi?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ft.__webglTexture,W,lt+On):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ft.__webglTexture,W),us?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Jt.__webglTexture,ge,Nt+On):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Jt.__webglTexture,ge),W!==0?O.blitFramebuffer(Be,Ye,Be+Ce,Ye+_e,Ie,ot,Ie+Ce,ot+_e,O.COLOR_BUFFER_BIT,O.NEAREST):us?O.copyTexSubImage3D(Pe,ge,Ie,ot,Nt+On,Be,Ye,Ce,_e):O.copyTexSubImage2D(Pe,ge,Ie,ot,Be,Ye,Ce,_e);fe.bindFramebuffer(O.READ_FRAMEBUFFER,null),fe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else us?A.isDataTexture||A.isData3DTexture?O.texSubImage3D(Pe,ge,Ie,ot,Nt,Ce,_e,Ae,yt,nn,Tt.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(Pe,ge,Ie,ot,Nt,Tt.width,Tt.height,Ae,yt,Tt.data):O.texSubImage3D(Pe,ge,Ie,ot,Nt,Ce,_e,Ae,yt,nn,Tt):A.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ge,Ie,ot,Ce,_e,yt,nn,Tt.data):A.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ge,Ie,ot,Tt.width,Tt.height,yt,Tt.data):O.texSubImage2D(O.TEXTURE_2D,ge,Ie,ot,Ce,_e,yt,nn,Tt);fe.pixelStorei(O.UNPACK_ROW_LENGTH,hn),fe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,_t),fe.pixelStorei(O.UNPACK_SKIP_PIXELS,hs),fe.pixelStorei(O.UNPACK_SKIP_ROWS,sn),fe.pixelStorei(O.UNPACK_SKIP_IMAGES,ia),ge===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&O.generateMipmap(Pe),fe.unbindTexture()},this.initRenderTarget=function(A){Ve.get(A).__webglFramebuffer===void 0&&Je.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Je.setTextureCube(A,0):A.isData3DTexture?Je.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Je.setTexture2DArray(A,0):Je.setTexture2D(A,0),fe.unbindTexture()},this.resetState=function(){N=0,z=0,J=null,fe.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return En}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};var dc=class extends Ti{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Pn;e.deleteAttribute("uv");let t=new Ke({side:Wt}),n=new Ke,s=new Do(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Qe(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Wn(e,n,6),a=new Ft;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new Qe(e,Rr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Qe(e,Rr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let f=new Qe(e,Rr(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);let d=new Qe(e,Rr(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let u=new Qe(e,Rr(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let p=new Qe(e,Rr(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Rr(i){return new Ro({color:0,emissive:16777215,emissiveIntensity:i})}var{sin:bt,cos:li,PI:Yn,atan2:yp,hypot:mp,abs:Cr,max:Zo,min:Pr,sqrt:xy,sign:vy}=Math,Ci=(i,e=0,t=1)=>i<e?e:i>t?t:i,mt=(i,e,t)=>{let n=Ci((t-i)/(e-i));return n*n*(3-2*n)},Vt=(i,e,t)=>i+(e-i)*t,Zn,Sp,Ls={},Jo=new Map,gp=new Map,yy=!1,Sy={"<i2":Int16Array,"<u2":Uint16Array,"<u4":Uint32Array,"|i1":Int8Array,"|u1":Uint8Array},Dn=([i,e,t])=>new Sy[t](Sp,i,e);async function Mp(i){Zn=i.man,Sp=i.bin,await Promise.all(Object.entries(i.tex).map(async([e,t])=>{let n=new Image;n.src=t,await n.decode();let s=new Ht(n);s.colorSpace=Ut,s.flipY=!0,s.anisotropy=4,s.wrapS=s.wrapT=bi,s.needsUpdate=!0,Ls[e]=s})),yy=!0}function My(i){let e=gp.get(i);if(e)return e;let t=Zn.shared[i];return e={index:new St(Dn(t.index),1),lod:(t.lod||[t.index,t.index]).map(n=>n[0]===t.index[0]?null:new St(Dn(n),1))},t.uv&&(e.uv=bp(t.uv)),t.skin&&(e.skinIndex=new St(Dn(t.skin),4),e.skinWeight=new St(Dn(t.weight),4,!0)),gp.set(i,e),e}function bp(i){let e=Dn(i),t=new Float32Array(e.length);for(let n=0;n<t.length;n++)t[n]=e[n]/4096;return new St(t,2)}function by(i,e,t){let n=i+"/"+e+"/"+(t||""),s=Jo.get(n);if(s)return s;let r=Zn.chars[i],o=r.parts[e];if(!o)return null;let a=My(o.s);if(s=new pt,t&&Jo.has(i+"/"+e+"/any")){let l=Jo.get(i+"/"+e+"/any");for(let c in l.attributes)s.setAttribute(c,l.attributes[c]);s.morphAttributes=l.morphAttributes,s.morphTargetsRelative=!0}else{let l=Dn(o.pos),c=new Float32Array(l.length);for(let f=0;f<c.length;f++)c[f]=l[f]/1e4;if(s.setAttribute("position",new St(c,3)),s.setAttribute("normal",new St(Dn(o.nrm),3,!0)),s.setAttribute("uv",o.uv?bp(o.uv):a.uv),s.setAttribute("skinIndex",a.skinIndex),s.setAttribute("skinWeight",a.skinWeight),o.edge){let f=Dn(o.edge),d=f.length/(c.length/3),u=new Float32Array(f.length);for(let p=0;p<u.length;p++)u[p]=f[p]/1e5;s.setAttribute(d===2?"aField":"aEdge",new St(u,d))}if(o.beard&&s.setAttribute("aBeard",new St(Dn(o.beard),1,!0)),o.morph&&(s.morphAttributes.position=o.morph.map(f=>{let d=Dn(f),u=new Float32Array(d.length);for(let p=0;p<u.length;p++)u[p]=d[p]/2e4;return new St(u,3)}),s.morphTargetsRelative=!0),t&&Jo.set(i+"/"+e+"/any",s),t){let f=new pt;for(let d in s.attributes)f.setAttribute(d,s.attributes[d]);f.morphAttributes=s.morphAttributes,f.morphTargetsRelative=!0,s=f}}return s.setIndex(t?new St(Dn(r.parts.skins[t]),1):a.index),s.userData.lod=[s.index,...t?r.parts.skinLod[t].map(l=>new St(Dn(l),1)):a.lod.map(l=>l||a.index)],s.boundingSphere=new dn(new P(0,1,0),3),Jo.set(n,s),s}function Ty(i,e){let t=i.userData.lods??={};if(t[e])return t[e];let n=new pt;for(let s in i.attributes)n.setAttribute(s,i.attributes[s]);return n.morphAttributes=i.morphAttributes,n.morphTargetsRelative=!0,n.setIndex(i.userData.lod[e]),n.boundingSphere=i.boundingSphere,t[e]=n}var fn=i=>new Le(i);function xu(i,e,t,n,s,r,o={}){return i.onBeforeCompile=a=>{Object.assign(a.uniforms,o),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
`+t).replace("#include <begin_vertex>",`#include <begin_vertex>
`+n),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
`+s).replace("#include <map_fragment>",`#include <map_fragment>
`+r[0]).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+(r[1]||"")).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+(r[2]||"")).replace("#include <opaque_fragment>",(r[3]||"")+`
#include <opaque_fragment>`)},i.customProgramCacheKey=()=>e,i}var Tp="float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}",wp="{float fr=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.);outgoingLight+=diffuseColor.rgb*fr*RIMC;}";function wy(i,e,t){let n=new Ke({map:Ls["skin_"+i],color:new Le(...e),roughness:.56,envMapIntensity:.75});return xu(n,"skin","attribute vec2 aField;attribute float aBeard;varying vec2 vF;varying float vB;varying vec3 vR;","vF=aField;vB=aBeard;vR=position;","varying vec2 vF;varying float vB;varying vec3 vR;uniform vec3 uSock,uTrim,uSleeve,uBeard;uniform vec2 uOn;float cl;"+Tp,[`cl=0.;{float b=vB*uOn.y;b=smoothstep(.10,.62,b+.22*(vn(vR.xy*700.)-.5)*step(.02,b));diffuseColor.rgb=mix(diffuseColor.rgb,uBeard*(.6+.8*vn(vR.xy*vec2(900.,260.))),b*.93);
  if(vF.x>0.){diffuseColor.rgb=uSock*(.9+.1*sin(vR.y*900.));if(vF.x<.055&&vF.x>.035)diffuseColor.rgb=uTrim;cl=1.;}
  if(vF.y>0.&&uOn.x>0.){diffuseColor.rgb=uSleeve;if(vF.y<.012||(vF.y>.13&&vF.y<.14))diffuseColor.rgb=uTrim;cl=1.;}}`,"","roughnessFactor=mix(roughnessFactor,.92,max(cl,vB*uOn.y));",wp.replace("RIMC","vec3(.62,.36,.24)*(1.-cl)")],{uSock:{value:fn(t.sock)},uTrim:{value:fn(t.trim)},uSleeve:{value:fn(t.sleeve||"#fff")},uBeard:{value:fn(t.beard)},uOn:{value:new oe(t.sleeve?1:0,1)}})}function Ay(i){let e=new Ke({color:fn(i.color||"#fff"),map:i.map||null,roughness:i.rough??.82,side:Mt,envMapIntensity:.7}),t=i.edge?"attribute float aEdge;":"",n="cloth"+[!!i.edge,!!i.map,i.kind],s={torso:"float lo=pow(1.-clamp(uv.y,0.,1.),1.6);",legs:"float lo=smoothstep(.62,.36,uv.y);",robe:"float lo=smoothstep(.95,.05,position.y)*1.4;",none:"float lo=0.;"}[i.sway||"none"];return xu(e,n,t+"uniform vec3 uSway;varying float vE;varying vec3 vR;varying vec3 vN0;varying vec2 vU;",`vE=${i.edge?"aEdge":"9."};vR=position;vN0=normal;vU=uv;{${s}transformed.xz+=lo*(uSway.xz+.010*vec2(sin(position.y*19.+uSway.y),cos(position.x*23.+uSway.y*1.3))*min(1.,length(uSway.xz)*22.));}`,"varying float vE;varying vec3 vR;varying vec3 vN0;varying vec2 vU;uniform vec3 uTrim,uSide;uniform vec4 uOpt;"+Tp,[`if(vE<0.)discard;{float w=max(fwidth(vE),.0004);
  if(uOpt.z>.5){float s=1.-smoothstep(.115,.125,vU.x);float s2=1.-smoothstep(.080,.090,vU.x);diffuseColor.rgb=mix(diffuseColor.rgb,uTrim,s);diffuseColor.rgb=mix(diffuseColor.rgb,uSide,s2);}
  float tr=(1.-smoothstep(uOpt.x-w,uOpt.x+w,vE))${i.map?"*smoothstep(1.06,1.14,vR.y)":""};diffuseColor.rgb=mix(diffuseColor.rgb,uTrim,tr*uOpt.y);
  float weave=vn(vR.xy*vec2(1500.,1500.)+vR.z*900.);diffuseColor.rgb*=.93+.11*weave;
  if(!gl_FrontFacing)diffuseColor.rgb*=.42;}`,"{vec2 q=vec2(vR.x*9.+vR.z*7.,vR.y*3.2);float a=vn(q+vn(q*1.7)*1.4),b=vn(q+vec2(.08,0.)+vn(q*1.7)*1.4),c=vn(q+vec2(0.,.08)+vn(q*1.7)*1.4);normal=normalize(normal+uOpt.w*vec3(a-b,a-c,0.)*4.);}","",wp.replace("RIMC","vec3(.35)")],{uSway:i.uSway||{value:new P},uTrim:{value:fn(i.trim||"#fff")},uSide:{value:fn(i.side||"#fff")},uOpt:{value:new ut(i.trimW??.011,i.trimA??1,i.stripe?1:0,i.fold??.5)}}),i.edge&&(e.userData.depth=xu(new Ai({depthPacking:br,side:Mt}),"clothdepth","attribute float aEdge;varying float vE;","vE=aEdge;","varying float vE;",["if(vE<0.)discard;"])),e}var gu=(i,e,t=.35,n={})=>new Ke({map:i,color:fn(e),alphaTest:t,side:Mt,roughness:.72,envMapIntensity:.6,...n}),Ct=(i,e,t)=>{let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new xs(n);return s.colorSpace=Ut,s.wrapS=s.wrapT=bi,s.anisotropy=8,s},Ap=i=>{let e=fn(i);return .3*e.r+.6*e.g+.1*e.b},_u=new Map;function Ey(i,e,t){let n=i+e;if(_u.has(n))return _u.get(n);let s=Ct(1024,640,(r,o,a)=>{let l=fn(i).multiplyScalar(.62).getStyle(),c=Ap(i)>.45?"#14243a":"#fff6e2";r.fillStyle=i,r.fillRect(0,0,o,a);for(let d of[o*.25,o*.75]){r.fillStyle=l,r.beginPath(),r.moveTo(d-54,a),r.lineTo(d-30,a*.42),r.lineTo(d+30,a*.42),r.lineTo(d+54,a),r.fill(),r.fillStyle=t,r.fillRect(d-60,a*.42,0,0),r.strokeStyle=t,r.lineWidth=7;for(let u of[-1,1])r.beginPath(),r.moveTo(d+u*56,a),r.lineTo(d+u*32,a*.42),r.stroke()}r.globalAlpha=.1,r.fillStyle="#000";for(let d=0;d<o;d+=8)r.fillRect(d,0,1.5,a);r.globalAlpha=1,r.textAlign="center",r.lineJoin="round";let f=(d,u,p,m,x)=>{r.font=m,r.lineWidth=x,r.strokeStyle=c==="#fff6e2"?"#0e1c30":"#fff6e2",r.strokeText(d,u,p),r.fillStyle=c,r.fillText(d,u,p)};for(let d of[0,o])f("\u0627\u0644\u0628\u0631\u064A\u0645\u064A",d,a*.375,"bold 46px rim,Arial",6),f(String(e),d,a*.7,'900 190px "Arial Black",Impact,Arial',16);f(String(e),o/2,a*.66,'900 235px "Arial Black",Impact,Arial',18),f("BURAIMI",o/2,a*.255,"900 44px Arial",6);for(let d of[0,o])r.fillStyle=t,r.fillRect(d-64,a*.41,128,6)});return _u.set(n,s),s}var Ry,Cy={},Py=()=>Ry??=Ct(512,128,(i,e,t)=>{i.fillStyle="#fbf6ea",i.fillRect(0,0,e,t);for(let n=0;n<16;n++){let s=n*32+16;i.strokeStyle=n%2?"#a9683c":"#2d6a72",i.lineWidth=2.4;for(let r of[30,62,94]){i.beginPath();for(let o=0;o<=8;o++){let a=o%2?5:12;i.lineTo(s+a*li(o*Yn/4),r+a*bt(o*Yn/4))}i.stroke()}i.fillStyle="#c49255",i.beginPath(),i.arc(s+16,46,2.6,0,7),i.arc(s+16,78,2.6,0,7),i.fill()}i.fillStyle="#b27f4a";for(let n of[8,14,114,120])i.fillRect(0,n,e,2)}),_p=()=>Cy.m??=Ct(512,256,(i,e,t)=>{i.fillStyle="#8a3038",i.fillRect(0,0,e,t);for(let n=0;n<t;n+=32){i.fillStyle=n%64?"#d9a14a":"#f0dcb4",i.fillRect(0,n,e,5),i.fillStyle="#5b1c2a";for(let s=0;s<e;s+=24)i.beginPath(),i.moveTo(s,n+18),i.lineTo(s+8,n+11),i.lineTo(s+16,n+18),i.lineTo(s+8,n+25),i.fill()}}),xp={0:"salem",1:"mazen",2:"rashid",3:"hamad",4:"nasser",5:"yusuf",6:"maryam",7:"dad"},Iy={salem:[1.95,1.62,1.42],mazen:[.68,.5,.39],rashid:[.62,.45,.36],hamad:[.68,.5,.41],nasser:[1.35,1.08,.94],yusuf:[1.02,.84,.76],maryam:[.8,.6,.48],dad:[.62,.45,.36],ath1:[1.7,1.38,1.2],ath2:[.66,.48,.38],kid1:[2,1.66,1.45],kid2:[.74,.56,.45]},pc={salem:"#2a2422",mazen:"#7a4a30",rashid:"#4a4240",nasser:"#26201f",yusuf:"#1d1a1a",ath1:"#2b2523",ath2:"#3a2d27",kid1:"#2a2422",kid2:"#4a3022"};function Ly(i){let e=+i.id||0,t=e%8,n=!i.color,s=xp[e],r=n&&[0,3,6,7].includes(t);return i.junior?s=["kid1","kid2"][e%2]:r?s=t===6?"maryam":t===3||t===7?e<8?xp[t]:"rashid":e===0?"salem":"mazen":(!s||["hamad","maryam","dad"].includes(s))&&(s=["ath1","ath2","mazen","nasser","rashid","yusuf","ath1","ath2","salem","nasser"][e*7%10]),{ch:s,robe:r,civil:n,id:e,i:t}}var Dy=i=>Ap(i)>.5?"#173049":"#ffe7b8",Ny=new P,vp=new Lt,Tb=new P(1,0,0),wb=new P(0,1,0),Uy=new P(0,0,1),Fy=new an,Is=(i,e,t,n="YXZ")=>new Lt().setFromEuler(Fy.set(i,e,t,n)),es=class i{constructor(e){let t=this.look=Ly(e);this.key=i.key(e);let n=this.C=Zn.chars[t.ch];this.root=new zt;let s=n.joints;this.J=Zn.bones.map((m,x)=>new P(s[x*3],s[x*3+1],s[x*3+2])),this.B={},this.idx={},this.list=Zn.bones.map((m,x)=>{let h=new cr;h.name=m,this.B[m]=h,this.idx[m]=x;let g=Zn.parents[x];return h.position.copy(this.J[x]),g>=0&&h.position.sub(this.J[g]),h}),Zn.parents.forEach((m,x)=>m>=0&&this.list[m].add(this.list[x])),this.root.add(this.list[0]),this.root.updateMatrixWorld(!0),this.skeleton=new co(this.list,this.J.map(m=>new He().makeTranslation(-m.x,-m.y,-m.z))),this.W=Zn.bones.map(()=>new Lt),this.P=this.J.map(m=>m.clone()),this.uSway={value:new P},this.meshes=[],this.morphs=[],this.pose=null,this.last=null;let r=e.color?t.id===2?"#f3c06a":Dy(e.color):"#f3e6c8",o=e.color||["#f5efe0","#d9a13c","#7d3b49","#f5efe0","#2c8f88","#3a4a78","#26262f","#efe9db"][t.i],a="#f3efe6",l=e.color&&(t.i===1||t.i===5)?t.i===1?"#1d2c44":"#f2ead6":null,c=wy(n.skin,Iy[t.ch],{sock:t.robe?"#6a4b38":a,trim:e.color||"#c96b3a",sleeve:l,beard:["hamad","dad"].includes(t.ch)?"#8f8880":pc[t.ch]||"#241d1b"}),f=t.robe?"robe":e.color?"kit":"tee";t.robe&&(c.userData.robe=1),this.add("body",c,f),this.add("eyes",new Ke({map:Ls.eye,alphaTest:.5,color:new Le(1.15,1.15,1.15),roughness:.12,envMapIntensity:1.1})),this.add("teeth",new Ke({color:"#efe6d6",roughness:.4})),this.add("brow",gu(Ls[n.brow],["hamad","dad"].includes(t.ch)?"#a59c92":"#332a28",.22,{polygonOffset:!0,polygonOffsetFactor:-2}),null,!1),this.add("lash",gu(Ls[t.ch==="maryam"?"lashf":"lashm"],"#1a1514",.3),null,!1);let d=(m,x)=>this.add(m,Ay({uSway:this.uSway,edge:!!n.parts[m].edge,...x}));if(f==="kit")d("jersey",{map:Ey(e.color,e.number??t.id+1,r),trim:r,sway:"torso",kind:1,fold:.42}),d("shorts",{color:e.color,trim:r,side:fn(e.color).multiplyScalar(.6),stripe:1,trimW:.014,sway:"legs",kind:2,fold:.7});else if(f==="tee")d("tee",{color:o,trim:fn(o).multiplyScalar(.7),trimW:.012,sway:"torso",kind:1,fold:.55}),d("pants",{color:["#28303f","#3d4a5c","#4b4034","#2d3540"][t.id%4],trim:o,stripe:t.id%2,trimW:.01,sway:"none",kind:3,fold:.8});else{let m=t.ch==="maryam"?"#22212b":t.i===7?"#e9dfc8":t.i===3?"#fbf7ee":"#f1ead9";d("robe",{color:m,trim:t.ch==="maryam"?"#3fb7a3":"#b28a57",trimW:.008,trimA:t.ch==="maryam"?1:.75,kind:4,fold:.55,rough:.78}),d("skirt",{color:m,sway:"robe",kind:5,fold:.55,edge:!1,rough:.78})}let u=t.robe?t.ch==="maryam"?"#2c2a33":null:e.color?t.id%3===1?"#ffb46b":t.id%3===2?"#c9d6e6":"#ffffff":"#d9d4cc";u&&this.add("shoes",new Ke({map:Ls.shoes05,color:fn(u).multiplyScalar(1),roughness:.6})),t.ch==="maryam"?d("hijab",{color:"#2f2d3a",trim:"#5fd6c0",trimW:.006,kind:6,fold:.35,sway:"none"}):t.robe&&(t.i===3||t.i===0||t.ch!=="dad")?t.i===7?d("massar",{map:_p(),kind:7,fold:.3,edge:!1}):d("kumma",{map:Py(),kind:7,fold:0,edge:!1}):t.robe?d("massar",{map:_p(),kind:7,fold:.3,edge:!1}):n.hair&&this.add("hair",gu(Ls[n.hair],pc[t.ch]===void 0?"#fff":n.hair==="short01"||n.hair==="short02"||n.hair==="afro01"?fn(pc[t.ch]).multiplyScalar(2.6):fn(pc[t.ch]).multiplyScalar(4.5),.38));let p=e.color?{0:"#4fd9bd",4:"#f3b64e",18:"#ff7243",19:"#e2f6ff",2:"#26304a",10:r,13:r}[t.id]:null;p&&d("band",{color:p,kind:8,fold:0,edge:!1,rough:.9}),this.root.traverse(m=>{m.isMesh&&(m.frustumCulled=!1)}),this.scale=e.junior?1.02:1,this.root.scale.setScalar(this.scale)}static key(e){return[e.id,e.color||"",e.number??"",!!e.junior,!!e.medal].join()}add(e,t,n,s=!0){let r=by(this.look.ch,e,n);if(!r)return;let o=new lo(r,t);return o.bind(this.skeleton,new He),o.castShadow=s,o.receiveShadow=!0,t.userData.depth&&(o.customDepthMaterial=t.userData.depth),r.morphAttributes.position&&(o.updateMorphTargets(),this.morphs.push(o)),o.name=e,this.root.add(o),this.meshes.push(o),o}dispose(){for(let e of this.meshes)e.material.dispose();this.skeleton.dispose()}target(e,t,n){let s=$=>this.J[this.idx[$]],r=e.action||"",o=Ci(e.phase||0),a=+e.id||0,l=e.z||0,c=bt(o*Yn),f=this.C.height,d=Ci((e.speed||0)/6),u=mt(0,.36,d)*(1-.85*mt(.02,.38,l)),p=e.gait??t*(e.speed||0)*3.18+a,m=/shoot|layup|dunk|shot|charge/.test(r),x=/block|jump|rebound/.test(r),h=/defen|guard|shuffle/.test(r),g=/stepback|cross|steal|spin|behind/.test(r),S=r==="sit",b=/sad|tired|exhaust|disappoint/.test(r),_=/celebr|cheer|happy|lift/.test(r),M=r==="talk",y=(e.hand??1)<0?1:-1,v=mt(0,.18,o),T=v*(1-mt(.18,.41,o)),E=mt(.72,1,o),R=m?mt(.17,.5,o)*(1-E):x?mt(.02,.34,o)*(1-mt(.62,.98,o)):0,L=bt(t*2.2+a*1.7),B=s("thigh_l").y,D=s("upperarm_l").y,k=s("upperarm_l").x,V=0,N={},z=mt(.02,.3,l),J=.025+.05*u+.025*d;e.has&&!m&&(J+=.05),h&&(J=.17),g&&(J+=.11*c),m&&(J=Vt(J,.03,v)+.16*T),x&&(J+=.14*mt(0,.09,o)*(1-mt(.09,.22,o))),r==="catch"&&(J+=.06*c),b&&(J=.045),J+=.1*mt(.86,.93,o)*(1-mt(.93,1,o))*(m||x?1:0),_&&(J+=.05*Cr(bt(t*6+a))),S&&(J=B-.47),N.hip=[0,-J+u*(.035*d*li(2*p)*-1)+.004*L*(1-u),S?-.02:-.02*u],N.pitch=.05+.2*d*u+(e.has&&!m?.1:0)+(h?.42:0)+(g?.22*c:0)+(r==="pass"?.16*c:0)+(b?.2:0)+(m?-.05*R+.16*T:0)+(S?.04:0)+(r==="stepback"?-.18*c:0),h&&(N.pitch=.46),N.yaw=u*.1*bt(p)+(e.has&&!m&&!M?y*-.16:0),N.roll=u*.05*li(p),N.spitch=(h?.12:0)+.05*d+(b?.22:0)+(e.has&&!m?.06:0)-(m?.05*R:0)+(_?-.08:0)+.012*L,N.syaw=-u*.3*bt(p)+(m?y*.18*R:0),N.sroll=0,r==="hesitate"&&(N.sroll=.16*bt(2*Yn*o)),/cross|behind/.test(r)&&(N.sroll=y*.14*li(o*Yn)),N.head=[-N.pitch*.75-N.spitch*.7+(b?.5:0)+(m?-.26*v:0)+(e.has&&!m?.02:0)+(_?-.1:0),M?.1*bt(t*1.1+a):(1-u)*.12*bt(t*.55+a*2.1),M?.05*bt(t*1.7+a):0],x&&(N.head[0]-=.3*R);let q=this.vel.x,te=this.vel.z,le=e.gaitRatio||(e.vx!==void 0?3.18:2.7),Te=($,De)=>{let he=yp(-bt(p)*$,-li(p)*$),ve=1.42-.51*d,Oe=Ci((Cr(he)-ve)/(Yn-ve)),Ee=bt(Pr(1,Oe)*Yn*.5)**2,Fe=u*(-he+(he<0?-1:1)*Yn*mt(0,1,Oe))/le,je=he<0?-1:1,Y=h?.24:m||x?.13:.105+.02*(e.has?1:0),ae=h?.05*$:m?$===y?.07:-.05:e.has?$===y?-.11:.12:M||!e.speed?$*.035:0,ne=[$*Y+q*Fe,Ee*u*(.09+.24*d)*(1+.4*(he>0?1:0)),ae*(1-u)+te*Fe],Se=u*(.75*d*mt(.55,1,Cr(he)/ve)*(he>0?1:-.35)*(1-Oe)+Oe*.9*(he>0?1:-.2)*(1-mt(.55,1,Oe)));if(S&&(ne[2]=.4+.03*$,ne[1]=0,ne[0]=$*.13,Se=0),l>.01){let ue=(r==="layup"||r==="dunk")&&$!==y;ne[1]+=z*(ue?.42:r==="dunk"?.16:.03),ne[2]+=z*(ue?.2:m?-.06:x?-.14:-.1),Se=Vt(Se,ue?.35:.75,z)}return _&&(ne[1]+=0),N[De]=[ne[0],ne[1],ne[2],Se],Ee};Te(1,"fl"),Te(-1,"fr"),l>.01;let qe=$=>[$*k,D-J,0],Z=n,xe=($,De)=>{let he=e.has&&$===(/^(cross|spin|behind)$/.test(r)&&o<.5?-y:y),ve=D-J,Oe,Ee=[$*.55,-.75,-.6],Fe=.45,je=0;if(m){let Y=$===y?1-mt(.8,.99,o):1-mt(.42,.62,o),ae=[Z[0],Z[1],Z[2]],ne=$===y?[ae[0]-y*0,ae[1]-.115,ae[2]-.075]:[ae[0]+$*.125,ae[1]-.02,ae[2]-.02],Se=mt(.5,.62,o);e.has||(ne[0]=$===y?y*.1:-y*.14,ne[1]=ve+($===y?.52:.4),ne[2]=$===y?.3+.08*Se:.26),r==="dunk"&&!e.has&&(ne[1]=ve+.4-.2*mt(.62,.8,o),ne[2]=.45);let ue=[$*(k+.1),ve-.42,.12];Oe=ne.map(($e,Ne)=>Vt(ue[Ne],$e,(e.has?v:1)*Y)),Ee=[$*.35,-.6*(1-R)-.1,.9],$!==y&&(Ee=[$*.9,-.4,.4]),Fe=.18+.25*Se,je=$===y?-1.25*(1-Se)+.75*Se:0}else if(r==="lift"){let Y=e.cupLift||0;Oe=[$*.17,ve-.28+.72*Y,.27],Ee=[$*.9,-.3,.1],Fe=.5}else if(r==="celebrate"&&a%2){let Y=mt(.1,.33,o)*(1-mt(.62,.94,o));Oe=$===y?[$*.24,ve-.05+.42*Y,.24]:[$*.3,ve-.38,.18],Fe=1.25,Ee=[$*.9,-.5,.1]}else if(_){let Y=bt(t*8+$+a);Oe=[$*(.3+.06*Y),ve+.4+.05*Y,.1],Fe=.12,Ee=[$,-.1,.2]}else if(x)Oe=[$*(.16+.05*(1-R)),Vt(ve-.32,ve+.53,R),Vt(.2,.16,R)],Fe=.08,Ee=[$*.7,-.3,.5],r==="block"&&$!==y&&(Oe[1]-=.18*R,Oe[0]+=$*.1);else if(/pass|catch/.test(r)){if(r==="pass"){let Y=mt(0,.36,o)*(1-mt(.6,1,o));Oe=[$*(.11+.05*Y),ve-.17+.03*Y,.22+.32*Y],je=.4*Y,Fe=.12}else{let Y=mt(.6,1,o);Oe=[$*.125,Z[1]-.01,Z[2]-.02],$!==y&&(Oe=[Vt(Oe[0],$*.33,Y),Vt(Oe[1],ve-.45,Y),Vt(Oe[2],.14,Y)]),Fe=.3}Ee=[$*.9,-.55,-.2]}else if(he){let Y=Zo(Z[1]+.115,.7);Oe=[Z[0],Pr(Y,ve-.24),Z[2]-.05],je=-.15,Fe=.28,Ee=[$*.7,-.25,-.8]}else if(/cross|spin|behind/.test(r))Oe=[$*(.27+.12*c),ve-.36+.08*c,(r==="behind"?-.1:.2)*c+.12];else if(h)Oe=[$*(.56+.02*L),ve-.2+.03*bt(t*5+$),.24],Fe=.12,je=-.5,Ee=[$*.4,-.9,-.3];else if(r==="steal")Oe=$===y?[$*(.25-.2*c),ve-.36,.28+.3*c]:[$*.42,ve-.3,.05],Fe=.2;else if(M&&($===y||bt(t*.7+a)>.2))Oe=[$*(.23+.05*bt(t*2.3)),ve-.3+.06*bt(t*3.1+$)+.03*bt(t*5.3),.3+.05*bt(t*1.9)],Fe=.35,je=-.25,Ee=[$*.45,-.9,-.4];else if(S)Oe=[$*.16,.56,.34];else if(b)Oe=[$*.2,ve-.5,.17],r==="tired"&&!e.speed&&(Oe=[$*.17,ve-.47,.26]);else if(e.has)Oe=[$*.4,ve-.25,.24],Fe=.2,je=-.4,Ee=[$*.7,-.8,-.3];else{let Y=-bt(p)*$*u,ae=Vt(.545,.34,mt(.25,.8,d)),ne=[$*(k+.075-.03*u),ve-Vt(.545,.3,mt(.1,.7,d)*u)*(f/1.8),.045+.03*L*0];Oe=[ne[0]-$*.05*Zo(0,Y)*d,ne[1]+(.05+.1*Zo(0,Y))*Cr(Y)*d,ne[2]+Y*(.18+.2*d)+.04*d],Fe=.45+.5*d,Ee=[$*.35,-.3,-1]}N[De]=Oe,N[De+"e"]=Ee,N[De+"c"]=[Fe,je]};return xe(1,"hl"),xe(-1,"hr"),N.face=[M?.25+.75*Cr(bt(t*9.3+a))*Cr(bt(t*2.7+a)):_?.55:m?.12:d>.7?.22:0,_?1:M?.3:b?0:.22,(t+a*.9)%4.3<.13?1:_?.25:0,h||m||x||g||d>.7?1:b?.5:0],N}held(e){let t=e.action||"",n=Ci(e.phase||0),s=(e.hand??1)<0?1:-1,r=bt(n*Yn),o=this.J[this.idx.upperarm_l].y,a=Ci((e.speed||0)/6),l=/^(cross|behind|spin)$/.test(t),c=s*(l?-li(n*Yn)*.34:.34),f=Ci(((e.bounce??.95)-.16)/.9),d=[c*(1+(t==="behind"?.5*r:0)),Vt(.13,.92,f)*(l?.8:1),Vt(.36,.24,l?0:.3)+.12*a-(t==="behind"?.62*r:0)];if(t==="pass")return[0,o-.15,.24+.2*mt(0,.36,n)];if(t==="catch"){let u=mt(.65,1,n);return[Vt(0,d[0],u),Vt(o-.2,d[1],u),Vt(.4-.13*n,d[2],u)]}if(/shoot|layup|dunk|shot|charge/.test(t)){let u=mt(0,.18,n),p=mt(.14,.5,n),m=[s*.06,o-.22,.27],x=t==="dunk"?[s*.17,o+.62,.34+.12*p]:t==="layup"?[s*.16,o+.56,.38]:[s*.115,o+.44,.24];return d.map((h,g)=>Vt(Vt(h,m[g],u),x[g],p))}return d}update(e,t,n,s,r){let o=this.root;o.position.set(e.x,e.z||0,e.y),o.rotation.set(0,s,0),e.action==="spin"&&(o.rotation.y-=((e.hand??1)<0?-1:1)*2*Yn*mt(0,1,e.phase||0));let a=li(o.rotation.y),l=bt(o.rotation.y),c=e.vx,f=e.vy,d=e.speed||0;if(!(Number.isFinite(c)&&mp(c,f)>.1))c=bt(s),f=li(s);else{let b=mp(c,f);c/=b,f/=b}this.vel={x:c*a-f*l,z:c*l+f*a};let u=[0,1,.3];(e.has||/shoot|layup|dunk|catch/.test(e.action||""))&&(u=this.held(e)),this.ballLocal=u;let p=this.target(e,t,u),m=this.pose&&n>0?1-Math.exp(-n*26):1,x=this.pose;if(x&&m<1)for(let b in p)if(b==="fl"||b==="fr"){let _=1-Math.exp(-n*60);for(let M=0;M<4;M++)p[b][M]=Vt(x[b][M],p[b][M],_)}else if(Array.isArray(p[b])){let _=(b==="hl"||b==="hr")&&e.has?1-Math.exp(-n*45):m;for(let M=0;M<p[b].length;M++)p[b][M]=Vt(x[b][M],p[b][M],_)}else p[b]=Vt(x[b],p[b],m);this.pose=p;let h=this.uSway.value,g=-this.vel.x*d*.006,S=-this.vel.z*d*.007-.003;h.x+=(g-h.x)*Pr(1,n*9||1),h.z+=(S-h.z)*Pr(1,n*9||1),h.y=t*7+(e.gait||0)*2,this.solve(p),o.updateMatrixWorld(!0);for(let b of this.morphs)b.morphTargetInfluences[0]=p.face[0],b.morphTargetInfluences[1]=p.face[1],b.morphTargetInfluences[2]=p.face[2],b.morphTargetInfluences[3]=p.face[3]}lod(e){if(this.level!==e){this.level=e;for(let t of this.meshes){t.userData.full??=t.geometry;let n=t.userData.full;t.geometry=e?Ty(n,e):n,(t.name==="teeth"||t.name==="lash")&&(t.visible=!e)}}}heldWorld(e){let t=this.ballLocal;return this.root.localToWorld(e.set(t[0],t[1],t[2]))}solve(e){let{J:t,P:n,W:s,idx:r}=this,o=x=>r[x],a=Zn.parents,l=(x,h)=>{let g=o(x),S=a[g];s[g].copy(h),S>=0&&n[g].copy(t[g]).sub(t[S]).applyQuaternion(s[S]).add(n[S])};l("Root",vp.identity());let c=o("pelvis");s[c].copy(Is(e.pitch*.55,e.yaw,e.roll)),n[c].copy(t[c]),n[c].x+=e.hip[0],n[c].y+=e.hip[1],n[c].z+=e.hip[2]-e.pitch*.1;let f=s[c],d=["spine_01","spine_02","spine_03"],u=f.clone();d.forEach((x,h)=>{u.multiply(Is((e.pitch*.45+e.spitch)/3,e.syaw/3,e.sroll/3)),l(x,u)});let p=u.clone();l("neck_01",u.clone().multiply(Is(e.head[0]*.4,e.head[1]*.4,e.head[2]*.4))),l("head",u.clone().multiply(Is(e.head[0],e.head[1],e.head[2])));for(let[x,h]of[["l",1],["r",-1]]){let g=e["h"+x],S=Ci((g[1]-n[o("spine_03")].y-.1)/.55);l("clavicle_"+x,p.clone().multiply(Is(0,-h*.12*Ci(g[2]/.6),h*.42*S)));let b=e["h"+x+"e"],_=e["h"+x+"c"];this.limb("upperarm_"+x,"lowerarm_"+x,"hand_"+x,g,b);let M=o("hand_"+x),y=o("lowerarm_"+x);s[M].copy(s[y]);let v=Ny.copy(t[M]).sub(t[y]).normalize().clone(),T=new P().crossVectors(v,Uy).normalize();{let D=new P().subVectors(t[o("middle_01_"+x)],t[M]).normalize(),k=new P().subVectors(t[o("pinky_01_"+x)],t[o("index_01_"+x)]);k.addScaledVector(D,-k.dot(D)).normalize(),s[M].multiply(new Lt().setFromAxisAngle(k,_[1]*h))}for(let D of["thumb","index","middle","ring","pinky"])for(let k=1;k<4;k++){let V=D+"_0"+k+"_"+x,N=o(V),z=a[N],J=new P().subVectors(t[o("middle_01_"+x)],t[M]).normalize(),q=new P().crossVectors(J,new P().subVectors(t[o("index_01_"+x)],t[o("pinky_01_"+x)])).normalize(),te=new P().crossVectors(J,q),le=D==="thumb"?_[0]*.35:_[0]*(k===1?.75:1)*(1+.12*"xindexmiddleringpinky".indexOf(D)/20);n[N].copy(t[N]).sub(t[z]).applyQuaternion(s[z]).add(n[z]),s[N].copy(s[z]).multiply(vp.setFromAxisAngle(te,le*h))}let E=e["f"+x],R=o("foot_"+x),L=[E[0],E[1]+t[R].y+Zo(0,bt(E[3]))*.13,E[2]+t[R].z-.02-(1-li(E[3]))*.05];this.limb("thigh_"+x,"calf_"+x,"foot_"+x,L,[h*.16,.1,1],1),s[R].copy(Is(E[3],h*.14,0));let B=o("ball_"+x);n[B].copy(t[B]).sub(t[R]).applyQuaternion(s[R]).add(n[R]),s[B].copy(Is(E[3]>0?E[3]*.35:E[3],h*.14,0))}let m=new Lt;this.list.forEach((x,h)=>{let g=a[h];if(g<0){x.quaternion.identity();return}x.quaternion.copy(m.copy(s[g]).invert()).multiply(s[h]),h===c&&x.position.copy(n[h]).sub(n[g])})}limb(e,t,n,s,r,o){let{J:a,P:l,W:c,idx:f}=this,d=f[e],u=f[t],p=f[n],m=Zn.parents[d];l[d].copy(a[d]).sub(a[m]).applyQuaternion(c[m]).add(l[m]);let x=l[d],h=a[d].distanceTo(a[u]),g=a[u].distanceTo(a[p]),S=new P(s[0],s[1],s[2]).sub(x),b=S.length(),_=(h+g)*.997;b>_&&(S.multiplyScalar(_/b),b=_),b<.12&&(S.setLength(.12),b=.12);let M=S.clone().normalize(),y=new P(r[0],r[1],r[2]);y.addScaledVector(M,-y.dot(M)).normalize();let v=(h*h-g*g+b*b)/(2*b),T=xy(Zo(0,h*h-v*v)),E=x.clone().addScaledVector(M,v).addScaledVector(y,T),R=x.clone().add(S),L=(q,te)=>{let le=q.clone().normalize(),Te=new P().crossVectors(te,le).normalize(),qe=new P().crossVectors(le,Te);return new He().makeBasis(Te,qe,le)},B=new P().subVectors(a[u],a[d]),D=new P().subVectors(a[p],a[u]),k=o?new P(0,0,1):new P(vy(a[d].x)*.12,-.25,-1).normalize(),V=L(new P().subVectors(E,x),y),N=L(new P().subVectors(R,E),y),z=L(B,k),J=L(D,k);c[d].setFromRotationMatrix(V.multiply(z.transpose())),l[u].copy(E),c[u].setFromRotationMatrix(N.multiply(J.transpose())),l[p].copy(R)}},Oy={};function By(i,e,t,n){if(!i?.image)return n.setRGB(1,1,1);let s=Oy[i.uuid]??=(()=>{let c=document.createElement("canvas");c.width=c.height=64;let f=c.getContext("2d",{willReadFrequently:!0});return f.drawImage(i.image,0,0,64,64),f.getImageData(0,0,64,64).data})(),r=(e.getX(t)%1+1)%1,o=(e.getY(t)%1+1)%1,a=(Pr(63,r*64|0)+64*Pr(63,(i.flipY?1-o:o)*64|0))*4;return n.setRGB(s[a]/255,s[a+1]/255,s[a+2]/255,Ut)}function vu(i,e){let t=new es({...i,number:0}),n=[],s=[],r=[],o=[],a=[],l=new P,c=new Le,f=[e,"cheer"].map(u=>(t.pose=null,t.update({...i,x:0,y:0,z:0,speed:0,phase:.4,action:u,hand:1},u==="cheer"?.2:1,0,0),t.skeleton.update(),t.meshes.map(p=>{if(/eyes|teeth|lash|brow/.test(p.name))return null;let m=p.geometry,x=m.userData.lod[2],h=[];for(let g=0;g<x.count;g++){let S=x.getX(g);l.fromBufferAttribute(m.attributes.position,S),p.applyBoneTransform(S,l),h.push(l.x,l.y,l.z)}return h})));t.meshes.forEach((u,p)=>{let m=f[0][p],x=f[1][p];if(!m)return;let h=u.geometry,g=h.userData.lod[2],S=h.attributes.aEdge,b=/jersey|tee|robe|skirt|shorts/.test(u.name),_=u.material.color;for(let M=0;M<g.count;M+=3)if(!(S&&S.getX(g.getX(M))<0&&S.getX(g.getX(M+1))<0))for(let y=0;y<3;y++){let v=M+y,T=g.getX(v);n.push(m[v*3],m[v*3+1],m[v*3+2]),s.push(x[v*3],x[v*3+1],x[v*3+2]),u.name==="jersey"?c.setRGB(1,1,1):By(u.material.map,h.attributes.uv,T,c).multiply(_),o.push(c.r,c.g,c.b),a.push(b?1:0)}});let d=new pt;return d.setAttribute("position",new Xe(n,3)),d.setAttribute("aCheer",new Xe(s,3)),d.setAttribute("aSkin",new Xe(o,3)),d.setAttribute("aCloth",new Xe(a,1)),d.computeVertexNormals(),t.dispose(),d}var Ep=i=>{let e=li(i),t=bt(i);return yp(22*e+24*t,40*t-13*e)};var mc=new Le,ci=new P,Ds=new P,Rp=new Ze,Nn=i=>()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,hi=class{constructor(){this.b=new Map}bag(e){let t=this.b.get(e);return t||this.b.set(e,t={p:[],n:[],u:[],c:[],i:[]}),t}vert(e,t,n,s,r,o,a,l,c,f){return e.p.push(t,n,s),e.n.push(r,o,a),e.u.push(l,c),e.c.push(f.r,f.g,f.b),e.p.length/3-1}quad(e,t,n,s,r,o="#fff",a){let l=this.bag(e);mc.set(o),ci.set(n[0]-t[0],n[1]-t[1],n[2]-t[2]),Ds.set(r[0]-t[0],r[1]-t[1],r[2]-t[2]);let c=ci.length(),f=Ds.length();ci.cross(Ds).normalize();let d=a?[[a[0],a[1]],[a[2],a[1]],[a[2],a[3]],[a[0],a[3]]]:[[0,0],[c,0],[c,f],[0,f]],u=l.p.length/3;[t,n,s,r].forEach((p,m)=>this.vert(l,p[0],p[1],p[2],ci.x,ci.y,ci.z,d[m][0]+(a?0:t[0]*.37),d[m][1]+(a?0:t[1]),mc)),l.i.push(u,u+1,u+2,u,u+2,u+3)}box(e,t,n,s,r,o,a,l="#fff",c=0,f){let d=Math.cos(c),u=Math.sin(c),p=r/2,m=a/2,x=(h,g,S)=>[t+h*d+S*u,n+g,s-h*u+S*d];this.quad(e,x(-p,0,m),x(p,0,m),x(p,o,m),x(-p,o,m),l),this.quad(e,x(p,0,-m),x(-p,0,-m),x(-p,o,-m),x(p,o,-m),l),this.quad(e,x(p,0,m),x(p,0,-m),x(p,o,-m),x(p,o,m),l),this.quad(e,x(-p,0,-m),x(-p,0,m),x(-p,o,m),x(-p,o,-m),l),this.quad(e,x(-p,o,m),x(p,o,m),x(p,o,-m),x(-p,o,-m),f||l),n>.3&&this.quad(e,x(-p,0,-m),x(p,0,-m),x(p,0,m),x(-p,0,m),l)}geo(e,t,n=0,s=0,r=0,o={}){let a=this.bag(e),l=new He().compose(new P(n,s,r),new Lt().setFromEuler(new an(o.rx||0,o.ry||0,o.rz||0,"YXZ")),new P(...o.s||[1,1,1])),c=a.p.length/3,f=t.attributes.position,d=t.attributes.normal,u=t.attributes.uv;Rp.getNormalMatrix(l),mc.set(o.col||"#fff");let p=o.uv||[1,1];for(let m=0;m<f.count;m++)ci.fromBufferAttribute(f,m).applyMatrix4(l),Ds.fromBufferAttribute(d,m).applyMatrix3(Rp).normalize(),this.vert(a,ci.x,ci.y,ci.z,Ds.x,Ds.y,Ds.z,u?u.getX(m)*p[0]:0,u?u.getY(m)*p[1]:0,mc);if(t.index)for(let m=0;m<t.index.count;m++)a.i.push(c+t.index.getX(m));else for(let m=0;m<f.count;m++)a.i.push(c+m)}cyl(e,t,n,s,r,o,a,l,c={}){this.geo(e,new Xn(o,r,a,c.seg||14,1,!!c.open),t,n+a/2,s,{col:l,uv:[r*6.28,a],...c})}rod(e,t,n,s,r,o=8){let a=new P(...t),l=new P(...n),c=l.clone().sub(a),f=c.length(),d=new Xn(s,s,f,o);d.applyQuaternion(new Lt().setFromUnitVectors(new P(0,1,0),c.normalize())),a.add(l).multiplyScalar(.5),this.geo(e,d,a.x,a.y,a.z,{col:r})}finish(e){for(let[t,n]of this.b){let s=new pt;s.setAttribute("position",new Xe(n.p,3)),s.setAttribute("normal",new Xe(n.n,3)),s.setAttribute("uv",new Xe(n.u,2)),s.setAttribute("color",new Xe(n.c,3)),s.setIndex(n.i);let r=new Qe(s,t),o=t.userData;r.castShadow=o.cast!==!1,r.receiveShadow=o.receive!==!1,r.renderOrder=o.order||0,r.matrixAutoUpdate=!1,e.add(r)}this.b.clear()}};var{sin:wt,cos:Yt,PI:ze,max:gc,min:Up,abs:Ir,floor:jt,hypot:Pb}=Math,Lr=ze*2,Ns={value:0},Mc={value:1},Ko={value:0},bc={value:0},Tc=[{value:0},{value:0}],F={},yu={};async function Fp(i){await Promise.all(Object.entries(i).map(async([t,n])=>{let s=new Image;s.src=n,await s.decode();let r=new Ht(s);r.wrapS=r.wrapT=bi,r.anisotropy=8,t.endsWith("_d")&&(r.colorSpace=Ut),r.needsUpdate=!0,yu[t]=r}));let e=(t,n,s,r=1,o={})=>{let a=yu[t+"_d"].clone(),l=yu[t+"_n"].clone();for(let c of[a,l])c.repeat.set(n,n),c.needsUpdate=!0;return new Ke({map:a,normalMap:l,normalScale:new oe(r,r),roughness:s,vertexColors:!0,...o})};F.plaster=e("plaster",.34,.93,1.2),F.adobe=e("adobe",.4,.95,1.5),F.paving=e("paving",.28,.86),F.herring=e("paver2",.42,.88,1.3),F.sand=e("sand",.12,.98,1.2),F.asphalt=e("asphalt",.2,.93),F.wood=e("wood",.55,.68,.8),F.plank=e("wood",.2,.5,.5),F.paint=new Ke({vertexColors:!0,roughness:.62}),F.metal=new Ke({vertexColors:!0,roughness:.42,metalness:.75}),F.pole=new Ke({vertexColors:!0,roughness:.42,metalness:.75}),F.pole.userData.cast=!1,F.gloss=new Ke({vertexColors:!0,roughness:.22,metalness:.2}),F.cloth=new Ke({vertexColors:!0,roughness:.9,side:Mt}),F.glow=new Ke({vertexColors:!0,emissive:"#fff",roughness:.5}),F.glow.userData.cast=!1,F.glow.onBeforeCompile=t=>{t.uniforms.uNight=Ko,t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform float uNight;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance=vColor.rgb*(.12+3.2*uNight);")},F.led=new Cn({vertexColors:!0,toneMapped:!1}),F.led.userData={cast:!1}}var Ii=[],Dr=i=>(Ii.push(i),i),Nr="#26303f";var $o,ts={win:[0,0,.25,.5],arch:[.25,0,.5,.5],door:[.5,0,.75,.5],lattice:[.75,0,1,.5],shop:[0,.5,.5,1],kit:[.5,.5,1,1]};function wc(){if($o)return $o;let i=e=>Ct(1024,1024,(t,n,s)=>{let r=Nn(7),o=(u,p,m,x,h)=>{t.fillStyle=h,t.fillRect(u,p,m,x)};o(0,0,n,s,e?"#000":"#6d4a35");let a=(u,p)=>{let[m,x,h,g]=ts[u];t.save(),t.beginPath(),t.rect(m*n,(1-g)*s,(h-m)*n,(g-x)*s),t.clip(),t.translate(m*n,(1-g)*s),p((h-m)*n,(g-x)*s),t.restore()},l=(u,p,m,x)=>{if(e){let h=t.createLinearGradient(0,p,0,p+x);h.addColorStop(0,"#ffc56e"),h.addColorStop(1,"#e07a2c"),t.fillStyle=h}else{let h=t.createLinearGradient(u,p,u+m,p+x);h.addColorStop(0,"#7fb0bd"),h.addColorStop(.45,"#2f5566"),h.addColorStop(.5,"#5b8b9b"),h.addColorStop(1,"#1d3a4a"),t.fillStyle=h}t.fillRect(u,p,m,x)},c=e?"#000":"#4e2f22",f=e?"#000":"#8a5a38";a("win",(u,p)=>{o(0,0,u,p,e?"#000":"#e9dcc2"),l(22,22,u-44,p-44);for(let m=0;m<=3;m++)o(22+m*(u-52)/3,22,9,p-44,c);for(let m=0;m<=5;m++)o(22,22+m*(p-52)/5,u-44,6,c);e||o(12,p-30,u-24,14,"#fff4dc")}),a("arch",(u,p)=>{o(0,0,u,p,e?"#000":"#f0dfbe"),t.beginPath(),t.moveTo(24,p-20),t.lineTo(24,u*.5),t.arc(u/2,u*.5,u/2-24,ze,0),t.lineTo(u-24,p-20),t.closePath(),t.save(),t.clip(),l(0,0,u,p);for(let m=-6;m<16;m++)t.strokeStyle=c,t.lineWidth=5,t.beginPath(),t.moveTo(m*34,0),t.lineTo(m*34+p,p),t.moveTo(m*34+u,0),t.lineTo(m*34+u-p,p),t.stroke();t.restore(),t.strokeStyle=f,t.lineWidth=11,t.stroke()}),a("door",(u,p)=>{o(0,0,u,p,e?"#000":"#e6cfa4"),o(18,18,u-36,p-18,c);for(let m of[0,1])for(let x=0;x<4;x++){let h=30+m*(u/2-20),g=34+x*118,S=u/2-44;if(o(h,g,S,102,f),!e){t.strokeStyle="#d6a052",t.lineWidth=4,t.strokeRect(h+9,g+9,S-18,84),t.beginPath(),t.moveTo(h+S/2,g+16),t.lineTo(h+S-14,g+51),t.lineTo(h+S/2,g+86),t.lineTo(h+14,g+51),t.closePath(),t.stroke(),t.fillStyle="#f3c264";for(let b of[14,S-14])for(let _ of[14,88])t.beginPath(),t.arc(h+b,g+_,5,0,7),t.fill()}}if(!e){o(u/2-5,18,10,p,"#2d1a14"),t.strokeStyle="#ffd27c",t.lineWidth=6;for(let m of[-1,1])t.beginPath(),t.arc(u/2+m*22,p*.55,11,0,7),t.stroke()}}),a("lattice",(u,p)=>{o(0,0,u,p,c);for(let m=0;m<9;m++)for(let x=0;x<18;x++){let h=m*28+16,g=x*28+16;t.fillStyle=e?r()<.8?"#ff9d45":"#8b4a18":"#20303a",t.beginPath();for(let S=0;S<8;S++){let b=S%2?5:11;t.lineTo(h+b*Yt(S*ze/4),g+b*wt(S*ze/4))}t.fill()}});let d=(u,p,m,x)=>{l(0,0,u,p),e&&(t.globalAlpha=.75);for(let h=0;h<3;h++){let g=p*(.34+.28*h);if(x)for(let S=0;S<5;S++){let b=50+S*104,_=m[(S+h)%m.length];t.fillStyle=_,t.beginPath(),t.moveTo(b-16,g-104),t.lineTo(b+16,g-104),t.lineTo(b+42,g-82),t.lineTo(b+30,g-60),t.lineTo(b+26,g-14),t.lineTo(b-26,g-14),t.lineTo(b-30,g-60),t.lineTo(b-42,g-82),t.fill(),t.fillStyle="#fff",t.font="900 34px Arial",t.textAlign="center",t.fillText(String([7,11,23,8,4][S]),b,g-40)}else for(let S=0;S<17;S++){let b=38+r()*44;o(12+S*29,g-b,24,b,m[jt(r()*m.length)]),o(12+S*29,g-b*.6,24,8,"#fff3d2")}e||o(0,g,u,12,"#6e4129")}t.globalAlpha=1;for(let h=0;h<=3;h++)o(h*(u-14)/3,0,14,p,e?"#000":"#1d2a36");o(0,0,u,14,e?"#000":"#1d2a36"),o(0,p-26,u,26,e?"#000":"#a04c32")};a("shop",(u,p)=>d(u,p,["#e2643c","#f2b84e","#4f9d8c","#d8d5b4","#b34252","#77a94f"])),a("kit",(u,p)=>d(u,p,["#13878a","#c8443a","#e8b13e","#31507c"],!0))});return $o=new Ke({map:i(!1),emissiveMap:i(!0),emissive:"#fff",roughness:.5,vertexColors:!0}),$o.onBeforeCompile=e=>{e.uniforms.uNight=Ko,e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform float uNight;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance*=uNight*1.5;`)},$o}var xc=i=>ts[i],Cu,vc,Op,Bp,bu;function _c(i,e){return i.onBeforeCompile=t=>{t.uniforms.uT=Ns,t.uniforms.uG=Mc,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
uniform float uT,uG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 #ifdef USE_INSTANCING
 float ph=instanceMatrix[3].x*.7+instanceMatrix[3].z*1.3+float(gl_InstanceID)*.37;
 #else
 float ph=0.;
 #endif
 float w=${e};transformed.y+=sin(uT*1.7+ph)*.10*uG*w;transformed.x+=sin(uT*1.1+ph*1.7)*.12*uG*w;transformed.z+=cos(uT*1.4+ph)*.08*uG*w;`)},i}function ky(){if(vc)return;let i=Ct(512,256,(s,r,o)=>{s.clearRect(0,0,r,o);for(let a of[-1,1])for(let l=0;l<54;l++){let c=l/54,f=c*r*.95+6,d=(.24+.76*wt(Up(1,c*1.25+.08)*ze)**.6)*o*.47,u=s.createLinearGradient(f,o/2,f+60,o/2+a*d);u.addColorStop(0,"#2e4f27"),u.addColorStop(.6,"#5b7f35"),u.addColorStop(1,"#a7b45a"),s.fillStyle=u,s.beginPath(),s.moveTo(f-5,o/2),s.quadraticCurveTo(f+22,o/2+a*d*.5,f+62,o/2+a*d),s.quadraticCurveTo(f+34,o/2+a*d*.42,f+8,o/2),s.fill()}s.fillStyle="#8f8a45",s.beginPath(),s.moveTo(0,o/2-7),s.lineTo(r,o/2-1),s.lineTo(r,o/2+1),s.lineTo(0,o/2+7),s.fill()});vc=_c(new Ke({map:i,alphaTest:.4,side:Mt,roughness:.75}),"uv.x*uv.x"),vc.userData.depth=_c(new Ai({map:i,alphaTest:.4,depthPacking:br,side:Mt}),"uv.x*uv.x");let e=Cu=new Sn(1,1,9,2),t=e.attributes.position;for(let s=0;s<t.count;s++){let r=t.getX(s)+.5,o=t.getY(s),a=1.05*r;t.setXYZ(s,2.6*wt(a)/1.05*1.02,2.6*((Yt(a)-1)*1.15+.28*r)-Ir(o)*.5*(.4+r*.5),o*1.25*(1-.15*r))}e.computeVertexNormals(),Op=new Ke({map:Ct(256,256,(s,r,o)=>{let a=Nn(3);s.fillStyle="#7a5a41",s.fillRect(0,0,r,o);for(let l=-1;l<9;l++)for(let c=0;c<7;c++){let f=c*r/6+(l%2?r/12:0),d=l*o/8;s.fillStyle=["#a27c57","#8a6546","#94704f"][jt(a()*3)],s.beginPath(),s.moveTo(f-20,d+28),s.lineTo(f,d-4),s.lineTo(f+20,d+28),s.fill(),s.strokeStyle="#3f2c20",s.lineWidth=3,s.stroke()}}),roughness:.95}),Bp=new Ke({color:"#b5622a",roughness:.6});let n=Ct(256,256,(s,r,o)=>{let a=Nn(12);s.clearRect(0,0,r,o);for(let l=0;l<150;l++){let c=20+a()*216,f=o-a()*215*wt(c/r*ze)-4;s.save(),s.translate(c,f),s.rotate(a()*6),s.fillStyle=["#31542a","#47702f","#678a3a","#8fa54c"][jt(a()*4)],s.beginPath(),s.ellipse(0,0,5+a()*6,13+a()*10,0,0,7),s.fill(),s.restore()}for(let l=0;l<26;l++)s.fillStyle=a()<.5?"#e6467a":"#ff8f9e",s.beginPath(),s.arc(40+a()*176,o-60-a()*110,6+a()*4,0,7),s.fill()});bu=_c(new Ke({map:n,alphaTest:.45,side:Mt,roughness:.85}),"uv.y*.5"),bu.userData.depth=_c(new Ai({map:n,alphaTest:.45,depthPacking:br,side:Mt}),"uv.y*.5")}function Su(i,e,t,n,s=!0){if(!n.length)return;let r=new Wn(e,t,n.length);return n.forEach((o,a)=>r.setMatrixAt(a,o)),r.castShadow=s,r.receiveShadow=!0,t.userData.depth&&(r.customDepthMaterial=t.userData.depth),r.frustumCulled=!1,i.add(r),r}var Mu=(i,e,t,n=0,s=0,r=0,o=1,a=o,l=o)=>new He().compose(new P(i,e,t),new Lt().setFromEuler(new an(n,s,r,"YXZ")),new P(o,a,l));function Pu(i,e,t,n){ky();let s=[],r=[],o=[],a=9,l=[];for(let[c,f,d=1]of e){let u=6.2*d,p=(n()-.5)*.9*d,m=(n()-.5)*.6*d,x=[];for(let y=0;y<=a;y++){let v=y/a;x.push(new P(c+p*v*v,u*v,f+m*v*v))}let h=new Ao(new mr(x),a,.17,9),g=h.attributes.position,S=h.attributes.uv;for(let y=0;y<g.count;y++){let v=x[Up(a,jt(y/10))],T=y/g.count,E=(1.25-.4*T+(T<.1?(.1-T)*6:0))*(.85+.15*d);g.setX(y,v.x+(g.getX(y)-v.x)*E),g.setZ(y,v.z+(g.getZ(y)-v.z)*E),S.setXY(y,S.getY(y)*1,S.getX(y)*u*.55)}h.computeVertexNormals(),l.push(h);let b=c+p,_=f+m,M=24;for(let y=0;y<M;y++){let v=y/M;s.push(Mu(b,u-.05,_,0,y*2.4+n()*.4,.72-v*1.25+(n()-.5)*.16,(.92+n()*.26)*(.8+.2*d)))}for(let y=0;y<5;y++)r.push(Mu(b+.42*Yt(y*1.26),u-.55-n()*.2,_+.42*wt(y*1.26),0,n()*3,0,.1,.24,.1))}for(let c of l){let f=new Qe(c,Op);f.castShadow=f.receiveShadow=!0,i.add(f)}Su(i,Cu,vc,s),Su(i,new ln(1,8,6),Bp,r);for(let[c,f,d=1,u=0]of t)for(let p=0;p<3;p++)o.push(Mu(c+(n()-.5)*.2,u+.42*d,f+(n()-.5)*.2,0,p*1.05+n()*.5,0,1.25*d,.9*d,1));Su(i,new Sn(1,1),bu,o)}var Cp=["#f7ead2","#f1dcb8","#f9f1e2","#eac79c","#f3e2c8","#e8bf92"],Iu={};function ns(i,e,t="#ffe8bd",n=1024,s=192){let r=i+e+n;return Iu[r]??=(()=>{let o=new Ke({map:Ct(n,s,a=>{a.fillStyle=e,a.fillRect(0,0,n,s),a.fillStyle="#0002";for(let l=0;l<n;l+=22)a.fillRect(l,0,8,s);a.strokeStyle="#e8b35c",a.lineWidth=9,a.strokeRect(10,10,n-20,s-20),a.fillStyle=t,a.textAlign="center",a.textBaseline="middle",a.font="bold "+s*.56+"px rim,Arial",a.fillText(i,n/2,s*.52,n-150),a.fillStyle="#e8b35c";for(let l of[52,n-52]){a.beginPath();for(let c=0;c<16;c++){let f=c%2?13:24;a.lineTo(l+f*Yt(c*ze/8),s/2+f*wt(c*ze/8))}a.fill()}}),roughness:.55,emissive:"#fff",emissiveIntensity:1});return o.emissiveMap=o.map,o.onBeforeCompile=a=>{a.uniforms.uNight=Ko,a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
uniform float uNight;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance*=uNight*.75;`)},o})()}function Pi(i,e,t,n,s,r,o={}){let a=o.d||4.6,l=o.col||Cp[jt(r()*Cp.length)],c=o.adobe?F.adobe:F.plaster,f=wc(),d=e+n/2,u=o.trim||"#fff8ea",p=o.band||["#b4714a","#8d5a45","#c98d57"][jt(r()*3)];i.box(c,d,0,t-a/2,n,s,a,l,0,"#d9b68c"),i.box(c,d,0,t-a/2,n+.1,.55,a+.1,p),i.box(c,d,s-.42,t-a/2,n+.16,.16,a+.16,u);for(let[S,b,_,M]of[[d,t-.09,n,.18],[d,t-a+.09,n,.18],[e+.09,t-a/2,.18,a],[e+n-.09,t-a/2,.18,a]])i.box(c,S,s,b,_,.5,M,l);let m=gc(3,jt(n/.85));for(let S=0;S<m;S++){let b=e+(S+.5)*n/m;i.box(c,b,s+.5,t-.09,n/m*.56,.24,.18,u),i.box(c,b,s+.74,t-.09,n/m*.26,.16,.18,u)}for(let S of[e+.13,e+n-.13])i.box(c,S,0,t+.04,.26,s+.2,.12,u);let x=(S,b,_,M,y,v=.05)=>{let T=xc(S);i.box(c,b,_-.09,t+v/2,M+.26,y+.2,v+.06,u),i.quad(f,[b-M/2,_,t+v+.035],[b+M/2,_,t+v+.035],[b+M/2,_+y,t+v+.035],[b-M/2,_+y,t+v+.035],"#fff",T)},h=o.shop;if(h){let S=xc(h==="kit"?"kit":"shop");i.box(F.paint,d,0,t+.03,n-.3,2.75,.12,Nr);let b=gc(1,Math.round((n-1.6)/2.3)),_=(n-1.7-.2*b)/b;for(let T=0;T<b;T++){let E=e+.35+T*(_+.2);i.quad(f,[E,.35,t+.11],[E+_,.35,t+.11],[E+_,2.35,t+.11],[E,2.35,t+.11],"#fff",S)}let M=xc("door"),y=e+n-1.28;i.quad(f,[y,.02,t+.11],[y+1,.02,t+.11],[y+1,2.35,t+.11],[y,2.35,t+.11],"#fff",M);let v=ns(o.sign||"\u0633\u0648\u0642 \u0627\u0644\u0628\u0631\u064A\u0645\u064A",o.bg||"#1b5a60");i.box(F.paint,d,2.72,t+.1,n-.2,.86,.18,Nr),i.quad(v,[e+.2,2.78,t+.2],[e+n-.2,2.78,t+.2],[e+n-.2,3.52,t+.2],[e+.2,3.52,t+.2],"#fff",[0,0,1,1]),kp(i,e+.15,t+.1,n-.3,2.66,o.awn||"#c94f37")}else o.door!==!1&&(x("door",e+n*.28,.02,1.25,2.35,.08),i.box(c,e+n*.28,0,t+.35,1.9,.14,.7,u));let g=gc(1,jt(s/3.1));for(let S=0;S<g;S++){if(h&&S===0)continue;let b=gc(1,jt(n/2.1));for(let _=0;_<b;_++){let M=e+(_+.5)*n/b;if(S===0&&!h&&o.door!==!1&&Ir(M-e-n*.28)<1.4)continue;let y=r()<.55?"arch":r()<.6?"lattice":"win";x(y,M,S*3.05+1,1.02,1.5),y==="win"&&r()<.6&&(i.box(F.paint,M+0,S*3.05+.38,t+.25,.86,.52,.34,"#e9e4d8"),i.cyl(F.paint,M-.12,S*3.05+.64,t+.43,.19,.19,.02,"#47515c",{rx:ze/2,seg:16}))}}if(r()<.7){let S=e+.9+r()*(n-1.8),b=t-a*.6;for(let[_,M]of[[-.4,-.4],[.4,-.4],[-.4,.4],[.4,.4]])i.box(F.metal,S+_,s,b+M,.06,.9,.06,"#56606a");i.cyl(F.paint,S,s+.9,b,.58,.58,1.05,r()<.5?"#f5f1e6":"#d9c9a7",{seg:18}),i.cyl(F.paint,S,s+1.95,b,.58,.2,.2,"#cfc4ae",{seg:18})}if(r()<.55){let S=e+n-1,b=t-1.3;i.rod(F.metal,[S,s,b],[S,s+1,b],.035,"#8b939a"),i.geo(F.paint,new ln(.52,16,6,0,Lr,0,1),S,s+.72,b+.12,{col:"#e4e2da",rx:1.15,ry:.5})}}var zy={};function kp(i,e,t,n,s,r,o=1.05){let a=zy[r]??=new Ke({map:Ct(256,64,(d,u,p)=>{for(let m=0;m<8;m++)d.fillStyle=m%2?"#fff1d4":r,d.fillRect(m*32,0,32,p);d.fillStyle="#0003",d.fillRect(0,0,u,5)}),roughness:.9,side:Mt,vertexColors:!0}),l=n/1.6;i.quad(a,[e,s-.42,t+o],[e+n,s-.42,t+o],[e+n,s,t],[e,s,t],"#fff",[0,.2,l,1]);let c=jt(n/.4);for(let f=0;f<c;f++){let d=e+f*n/c,u=d+n/c;i.quad(a,[d+.02,s-.64,t+o],[u-.02,s-.64,t+o],[u,s-.42,t+o],[d,s-.42,t+o],f%2?"#efe3cc":"#e0d6c4",[f/c*l,0,(f+1)/c*l,.2])}for(let f of[e+.06,e+n-.06])i.rod(F.metal,[f,s-.95,t],[f,s-.42,t+o],.02,"#3b3f47")}function zp(i,e,t,n=0){let s=Yt(n),r=wt(n),o=(a,l)=>[e+a*s+l*r,t-a*r+l*s];for(let a of[-.78,.78]){let[l,c]=o(a,0);i.box(F.metal,l,0,c,.07,.46,.48,"#343c49",n);let[f,d]=o(a,-.22);i.box(F.metal,f,.4,d,.07,.52,.05,"#343c49",n)}for(let a=0;a<4;a++){let[l,c]=o(0,-.2+a*.135);i.box(F.wood,l,.45,c,1.95,.045,.115,"#d28c55",n)}for(let a=0;a<3;a++){let[l,c]=o(0,-.25);i.box(F.wood,l,.58+a*.13,c,1.95,.105,.035,"#c67f49",n)}}function Sc(i,e,t,n=1.5,s=.62,r="#c9774f"){i.box(F.plaster,e,0,t,n,.46,s,r),i.box(F.plaster,e,.42,t,n+.1,.07,s+.1,"#f3dcb0"),i.box(F.sand,e,.44,t,n-.1,.06,s-.1,"#5d3c2b")}function Tu(i,e,t,n=1,s){i.cyl(F.metal,e,0,t,.16,.12,.4,"#2b3644"),i.cyl(F.metal,e,.4,t,.07,.05,4.4,"#2b3644"),i.rod(F.metal,[e,4.75,t],[e+n*.95,5,t],.04,"#2b3644"),i.box(F.metal,e+n*1.05,4.93,t,.62,.1,.26,"#2b3644"),i.box(F.glow,e+n*1.05,4.895,t,.52,.035,.2,"#ffe2a0"),s.push([e+n*1.05,4.85,t])}function Vy(i,e,t,n){i.cyl(F.pole,e,0,t,.2,.16,.6,"#33404f"),i.cyl(F.pole,e,.6,t,.11,.07,7.6,"#4a5868");let s=e<0?1:-1,r=t<0?1:-1;i.box(F.pole,e+s*.1,8.1,t,.14,.12,1.7,"#33404f");for(let o of[-.6,0,.6])i.box(F.pole,e+s*.22,7.95,t+o,.3,.42,.46,"#2a3441"),i.box(F.glow,e+s*.38,7.99,t+o,.03,.34,.38,"#fff4d6"),n.push([e+s*.45,8.15,t+o,1.5])}function yc(i,e,t,n,s){i.box(F.wood,e,0,t,.92,.62,.66,"#b5703f"),i.box(F.wood,e,.62,t,.98,.05,.72,"#dba066");for(let r=0;r<16;r++)i.geo(F.gloss,new ln(.085,8,6),e-.36+s()*.72,.7+s()*.05,t-.24+s()*.48,{col:n})}function wu(i,e,t,n){i.cyl(F.metal,e,0,t,.03,.03,2.4,"#dcd6c8");for(let s=0;s<10;s++){let r=s*Lr/10,o=r+Lr/10;i.quad(F.cloth,[e+1.3*Yt(o),2.12,t+1.3*wt(o)],[e+1.3*Yt(r),2.12,t+1.3*wt(r)],[e,2.62,t],[e,2.62,t],s%2?"#fff0d0":n)}}function Au(i,e,t){i.cyl(F.metal,e,0,t,.24,.05,.05,"#39424d"),i.cyl(F.metal,e,0,t,.035,.035,.72,"#39424d"),i.cyl(F.wood,e,.72,t,.42,.42,.04,"#d99a5c",{seg:22});for(let n of[-1,1]){i.cyl(F.wood,e+n*.72,.4,t+.1,.2,.2,.05,"#a5613a");for(let s=0;s<3;s++)i.rod(F.metal,[e+n*.72+.13*Yt(s*2.1),.4,t+.1+.13*wt(s*2.1)],[e+n*.72+.19*Yt(s*2.1),0,t+.1+.19*wt(s*2.1)],.014,"#39424d")}for(let[n,s]of[[-.14,.05],[.15,-.08]])i.cyl(F.gloss,e+n,.76,t+s,.035,.045,.1,"#fdf6e6",{seg:12}),i.cyl(F.gloss,e+n,.855,t+s,.04,.04,.004,"#9c5a30",{seg:12})}function Eu(i){let e=new hi,t=new zt,n=new Xi;n.moveTo(-2.1,.42),n.lineTo(-2.12,.88),n.quadraticCurveTo(-2,1.02,-1.55,1.06),n.lineTo(-.95,1.52),n.quadraticCurveTo(.1,1.66,.75,1.5),n.lineTo(1.3,1.06),n.quadraticCurveTo(2.05,.98,2.12,.78),n.lineTo(2.12,.42),n.lineTo(-2.1,.42),e.geo(F.gloss,new ys(n,{depth:1.6,bevelEnabled:!0,bevelSize:.07,bevelThickness:.09,bevelSegments:3}),0,0,-.8,{col:i});for(let s of[-.905,.905]){e.quad(F.gloss,s>0?[-1.28,1.08,s]:[1.02,1.08,s],s>0?[1.02,1.08,s]:[-1.28,1.08,s],s>0?[.66,1.42,s]:[-.86,1.42,s],s>0?[-.86,1.42,s]:[.66,1.42,s],"#182635");for(let r of[-1.32,1.32])e.cyl(F.paint,r,.34-.12,s*.95,.34,.34,.24,"#15181d",{rx:ze/2,seg:18}),e.cyl(F.metal,r,.34-.13,s*1,.2,.2,.26,"#c2c8cd",{rx:ze/2,seg:12})}e.quad(F.gloss,[1.36,1.1,.72],[1.36,1.1,-.72],[.86,1.5,-.62],[.86,1.5,.62],"#22364a"),e.quad(F.gloss,[-1.62,1.1,-.72],[-1.62,1.1,.72],[-1.06,1.5,.62],[-1.06,1.5,-.62],"#22364a");for(let s of[-.6,.6])e.box(F.glow,2.17,.68,s,.05,.14,.34,"#fff1c4"),e.box(F.glow,-2.15,.74,s,.05,.13,.3,"#ff4030");return e.finish(t),t}function Gy(i,e,t,n){let s="#d99d68",r="#e8b885";i.box(F.adobe,e,0,t-1.6,13,4.4,3.2,s);for(let a=0;a<16;a++)i.box(F.adobe,e-6.1+a*.82,4.4,t-.15,.5,.62,.3,r);for(let a of[-6.5,6.5]){i.cyl(F.adobe,e+a,0,t-1,2.35,1.95,6.2,s,{seg:28,uv:[13,6]}),i.cyl(F.adobe,e+a,6.2,t-1,2.1,2.1,.25,r,{seg:28,uv:[13,1]});for(let l=0;l<14;l++){let c=l*Lr/14;i.box(F.adobe,e+a+1.9*Yt(c),6.45,t-1+1.9*wt(c),.5,.62,.32,r,-c+ze/2)}for(let l=0;l<5;l++){let c=.35+l*.6;i.box(F.paint,e+a+2.03*Yt(c),4.7,t-1+2.03*wt(c),.16,.75,.16,"#3a2620",-c+ze/2)}i.rod(F.metal,[e+a,6.4,t-1],[e+a,9.2,t-1],.04,"#d8d4c8")}let o=xc("door");i.box(F.adobe,e,0,t+.12,3.6,4.1,.35,r),i.quad(wc(),[e-1.15,.02,t+.32],[e+1.15,.02,t+.32],[e+1.15,3.1,t+.32],[e-1.15,3.1,t+.32],"#fff",o);for(let a of[-4,-2.7,2.7,4])i.box(F.paint,e+a,2.4,t+.01,.2,.9,.06,"#3a2620")}var Vp=new qi(.235,.0115,10,44),Pp,Ip;function Gp(i,e,t){let n=new zt,s=new hi,r=e?"#123c63":["#1f6f72","#a24a3a","#2f6b50","#3a4a7c","#2b5a88","#6c426a"][t]||"#1f6f72",o=e?"#202b3b":"#33404e";s.box(F.paint,2.55,0,0,1.15,.95,1.05,r),s.box(F.metal,2.55,0,0,1.75,.12,1.3,"#1b2430"),s.box(F.paint,2.55,.5,0,1.16,.1,1.06,"#f2a64e"),s.box(F.paint,2.05,.95,0,.32,1.7,.44,r),s.rod(F.metal,[2.25,.9,0],[2.05,2.75,0],.13,o,14),s.rod(F.metal,[2.05,2.7,0],[.5,3.45,0],.1,o,12),s.rod(F.metal,[2.62,.9,0],[1.7,3.05,0],.055,o);for(let u of[-.42,.42])s.rod(F.metal,[1.1,3.16,0],[.5,3,u],.035,o),s.rod(F.metal,[1.1,3.3,0],[.5,3.8,u],.035,o);s.box(F.metal,.36,3,0,.2,.12,.18,"#d2491f"),s.box(F.paint,.5,2.86,0,.07,.07,1.84,r),s.finish(n);let a=n.children.slice();n.userData.fade=u=>{let p=n.userData.f??1,m=p+(u-p)*.16;if(!(Ir(m-p)<.002)){n.userData.f=m;for(let x of a){let h=x.userData.solid??=x.material,g=x.userData.ghost??=Object.assign(h.clone(),{transparent:!0,depthWrite:!1});g.opacity=m,x.material=m>.97?h:g}}},Pp??=new Eo({map:Ct(1024,600,(u,p,m)=>{u.clearRect(0,0,p,m),u.fillStyle="rgba(214,236,242,.30)",u.fillRect(0,0,p,m);let x=u.createLinearGradient(0,0,p,m);x.addColorStop(.2,"#fff0"),x.addColorStop(.3,"#ffffff55"),x.addColorStop(.42,"#fff0"),x.addColorStop(.5,"#ffffff30"),x.addColorStop(.56,"#fff0"),u.fillStyle=x,u.fillRect(0,0,p,m),u.strokeStyle="#fff",u.lineWidth=30,u.strokeRect(15,15,p-30,m-30),u.strokeStyle="#e0532c",u.lineWidth=17,u.strokeRect(p/2-168,m-300,336,254)}),transparent:!0,roughness:.08,metalness:0,side:Mt,envMapIntensity:1.5,depthWrite:!1});let l=new Qe(new Pn(.035,1.06,1.82),Pp);l.position.set(.46,3.43,0),l.castShadow=!0,l.renderOrder=3,n.add(l);for(let[u,p,m,x]of[[2.9,0,.05,1.86],[3.96,0,.05,1.86],[3.43,-.91,1.1,.04],[3.43,.91,1.1,.04]]){let h=new Qe(new Pn(.06,m,x),qy());h.position.set(.46,u,p),n.add(h)}let c=new Qe(Vp,Xy());c.rotation.x=ze/2,c.scale.setScalar(.98),c.position.set(0,3.05,0),c.castShadow=!0,n.add(c),Ip??=[0,1].map(u=>{let p=new Ke({map:Ct(512,256,(m,x,h)=>{m.clearRect(0,0,x,h),m.strokeStyle="#fff",m.lineWidth=7,m.lineCap="round";for(let g=-4;g<16;g++)for(let S of[-1,1]){m.beginPath();for(let b=0;b<=16;b++){let _=b/16;m.lineTo((g+.5+S*_*2)*x/12,_*h)}m.stroke()}m.lineWidth=8,m.beginPath(),m.moveTo(0,h-4),m.lineTo(x,h-4),m.stroke()}),alphaTest:.35,side:Mt,roughness:.9,emissive:"#fff",emissiveIntensity:.08});return p.onBeforeCompile=m=>{m.uniforms.uN=Tc[u],m.uniforms.uT=Ns,m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
uniform float uN,uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float q=1.-uv.y;transformed.xz*=1.-.45*uN*q*(1.-q)*sin(q*6.+uT*14.);transformed.y-=q*uN*.20-uN*uN*.12*q*sin(uT*22.);transformed.x+=q*(.05*uN*sin(uT*17.)+.012*sin(uT*2.));`)},p});let f=new Xn(.228,.125,.44,24,8,!0),d=new Qe(f,Ip[i>0?1:0]);return d.position.y=2.825,d.castShadow=!0,d.frustumCulled=!1,n.add(d),n.position.set(i*12.4,0,0),i<0&&(n.rotation.y=ze),n}var Hy,Wy,Xy=()=>Hy??=new Ke({color:"#ee4b1c",roughness:.35,metalness:.35}),qy=()=>Wy??=new Ke({color:"#e9edf0",roughness:.4,metalness:.5});function Hp(i,{paint:e,line:t,key:n}){i.strokeStyle=t,i.lineWidth=.06;let s=(r,o,a,l=0,c=Lr)=>{i.beginPath(),i.arc(r,o,a,l,c),i.stroke()};for(let r of[-1,1]){i.save(),i.scale(r,1),i.fillStyle=e,i.fillRect(8.2,-2.45,5.8,4.9),n&&n(i),i.strokeRect(8.2,-2.45,5.8,4.9);for(let a=0;a<4;a++)for(let l of[-1,1])i.beginPath(),i.moveTo(9.25+a*.94,l*2.45),i.lineTo(9.25+a*.94,l*2.72),i.stroke();s(8.2,0,1.8,ze/2,ze*1.5),i.setLineDash([.3,.26]),s(8.2,0,1.8,-ze/2,ze/2),i.setLineDash([]),s(12.4,0,1.25,ze/2,ze*1.5);let o=Math.asin(6.59/6.75);i.beginPath(),i.moveTo(14,6.59),i.lineTo(12.4-6.75*Yt(o),6.59),i.arc(12.4,0,6.75,ze-o,ze+o),i.lineTo(14,-6.59),i.stroke(),i.restore()}i.strokeRect(-14,-7.5,28,15),i.beginPath(),i.moveTo(0,-7.5),i.lineTo(0,7.5),i.stroke()}function Lu(i,e,t){i.fillStyle=t,i.beginPath(),i.arc(0,0,e,0,7),i.fill(),i.strokeStyle="#1b2634",i.lineWidth=e*.055,i.stroke(),i.beginPath(),i.moveTo(-e,0),i.lineTo(e,0),i.moveTo(0,-e),i.lineTo(0,e),i.stroke();for(let n of[-1,1])i.beginPath(),i.arc(n*e*1.35,0,e*.95,n>0?ze*.72:-ze*.28,n>0?ze*1.28:ze*.28),i.stroke()}var Ru=["\u062D\u0645\u0627\u0633\u0629","\u0633\u0648\u0642 \u0627\u0644\u0628\u0631\u064A\u0645\u064A","\u0627\u0644\u062E\u0636\u0631\u0627\u0621","\u0633\u0627\u062D\u0629 \u0627\u0644\u062E\u0646\u062F\u0642","\u0635\u0639\u0631\u0627\u0621","\u062D\u0627\u0631\u0629 \u0627\u0644\u0642\u0627\u0636\u064A"];function Yy(i,{area:e,restored:t},n){let s=t?["#1f7a7e","#b4543f","#2f7a58","#3b4f8c","#2867a3","#70456e"][e]:"#8a9d97",r=t?["#e2653a","#2a7d85","#efa23f","#ee7040","#f0b040","#3f9b90"][e]:"#b98068",o=t?["#154c57","#5e2c2e","#1c4a3c","#26305a","#17406a","#43294a"][e]:"#71817e",a=30.1,l=17.1,c=n/a,f=Math.round(l*c),d=Nn(565),u=Dr(Ct(n,f,x=>{x.scale(c,c),x.translate(a/2,l/2),x.fillStyle=o,x.fillRect(-a/2,-l/2,a,l),x.fillStyle=s,x.fillRect(-14,-7.5,28,15),Hp(x,{paint:r,line:"#fff6de",key:h=>{h.save(),h.globalAlpha=.16,h.strokeStyle="#fff",h.lineWidth=.05;for(let g=0;g<6;g++)h.beginPath(),h.arc(14,0,1+g*1.1,ze/2,ze*1.5),h.stroke();h.restore()}}),x.fillStyle=o,x.beginPath(),x.arc(0,0,1.9,0,7),x.fill(),x.strokeStyle="#fff6de",x.stroke(),x.strokeStyle="#f3b25e",x.lineWidth=.035,x.beginPath(),x.arc(0,0,1.7,0,7),x.stroke(),x.fillStyle="#f6c274",x.beginPath();for(let h=0;h<16;h++){let g=h%2?1.02:1.55;x.lineTo(g*Yt(h*ze/8),g*wt(h*ze/8))}if(x.fill(),Lu(x,.9,r),t){x.fillStyle="#ffe0a0",x.textAlign="center",x.textBaseline="middle",x.save(),x.scale(.01,.01),x.font="bold 62px rim,Arial";for(let h of[-7.98,7.98])x.fillText(Ru[e]+"   \u25C6   \u0641\u0648\u0642 \u0627\u0644\u0633\u0644\u0629   \u25C6   "+Ru[e],0,h*100);x.restore();for(let h of[-7.98,7.98])for(let g of[-1,1])for(let S=0;S<9;S++){x.strokeStyle=S%3?"#ffffff50":"#ffb95e",x.lineWidth=.08;let b=g*(5.6+S*.85);x.beginPath(),x.moveTo(b,h-.22),x.lineTo(b+g*.22,h),x.lineTo(b,h+.22),x.stroke()}}for(let h=0;h<260;h++)x.strokeStyle=h%2?"#1a13241c":"#ffffff18",x.lineWidth=.012+d()*.02,x.beginPath(),x.arc((h%2?10:-10)+(d()-.5)*8,(d()-.5)*11,.2+d()*.5,d()*6,d()*2+6),x.stroke();for(let h=0;h<40;h++){let g=(d()-.5)*28,S=(d()-.5)*15,b=x.createRadialGradient(g,S,0,g,S,1.5+d()*3);b.addColorStop(0,h%2?"#ffffff12":"#0a102016"),b.addColorStop(1,"#0000"),x.fillStyle=b,x.fillRect(g-5,S-5,10,10)}x.fillStyle="#0e1a2420";for(let h=-15;h<=15;h+=.5)x.fillRect(h,-l/2,.012,l);for(let h=-8.5;h<=8.5;h+=.5)x.fillRect(-a/2,h,a,.012);for(let h=0;h<9e3;h++)x.fillStyle=d()<.5?"#00000014":"#ffffff14",x.fillRect((d()-.5)*a,(d()-.5)*l,.03,.03);if(!t){let h=(g,S,b,_,M)=>{for(let y=0;y<_;y++){let v=.08+d()*.16;b+=(d()-.5)*.95;let T=g+v*Yt(b),E=S+v*wt(b);for(let[R,L]of[[2.2,"#d8d2c030"],[1,"#20262ae0"]])x.strokeStyle=L,x.lineWidth=M*R*(1-y/_*.7),x.beginPath(),x.moveTo(g,S),x.lineTo(T,E),x.stroke();g=T,S=E,_>8&&d()<.14&&h(g,S,b+(d()<.5?-1:1)*(.6+d()*.6),jt(_*.4),M*.6)}};x.lineCap="round";for(let g=0;g<15;g++)h((d()-.5)*27,(d()-.5)*14,d()*6.3,10+jt(d()*16),.022+d()*.016)}if(!t)for(let h=0;h<30;h++){let g=(d()-.5)*28,S=(d()-.5)*15;x.save(),x.translate(g,S),x.scale(1,.6);let b=x.createRadialGradient(0,0,0,0,0,1.2);b.addColorStop(0,"#d9bd9430"),b.addColorStop(1,"#d9bd9400"),x.fillStyle=b,x.scale(2+d()*2,1),x.fillRect(-2,-2,4,4),x.restore()}})),p=Wp(new Ke({map:u,roughness:.62,envMapIntensity:.9}),"wet"),m=new Qe(new Sn(a,l),p);return m.rotation.x=-ze/2,m.position.y=.012,m.receiveShadow=!0,i.add(m),Ii.push(p,m.geometry),m}var Ac={value:null},Du={value:0},Ec={value:new oe(1,1)};function Wp(i,e){return i.onBeforeCompile=t=>{t.uniforms.uMir=Ac,t.uniforms.uMOn=Du,t.uniforms.uScr=Ec,t.uniforms.uWet=bc,t.uniforms.uT=Ns,t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uMir;uniform float uMOn,uWet,uT;uniform vec2 uScr;float hh(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}`).replace("#include <roughnessmap_fragment>",e==="wood"?"float roughnessFactor=.24+.10*ns(vMapUv*90.);":"float pud=smoothstep(.46,.60,ns(vMapUv*vec2(11.,7.))*.7+ns(vMapUv*vec2(37.,23.))*.3)*uWet;float roughnessFactor=mix(roughness,.34,uWet);roughnessFactor=mix(roughnessFactor,.05,pud);diffuseColor.rgb*=1.-.38*uWet-.12*pud;").replace("#include <opaque_fragment>",`if(uMOn>.5){vec2 q=gl_FragCoord.xy/uScr;vec3 a=vec3(0.);float w=0.;for(int i=-2;i<=2;i++)for(int j=-1;j<=1;j++){vec2 o=vec2(float(j)*.0016,float(i)*.0032);vec4 t=texture2D(uMir,q+o);a+=t.rgb*t.a;w+=t.a;}w/=15.;a/=15.;float k=${e==="wood"?".40":"(.10+.75*pud)*uWet"};float fr=.35+.65*pow(1.-saturate(dot(normal,normalize(vViewPosition))),2.);outgoingLight=mix(outgoingLight,a/max(w,.001),w*k*fr*1.25);}
  #include <opaque_fragment>`)},i.customProgramCacheKey=()=>"refl"+e,i}function Zy(i,e){let s=e/36,r=Math.round(21*s),o=Nn(23425),a=Dr(Ct(e,r,f=>{f.scale(s,s),f.translate(36/2,21/2),f.fillStyle="#10304c",f.fillRect(-36/2,-21/2,36,21),f.save(),f.beginPath(),f.rect(-15.4,-8.9,30.8,17.8),f.clip();for(let d=-60;d<60;d++)for(let u=-9+o()*2;u<10;u++){f.fillStyle="hsl("+(28+o()*7)+" "+(52+o()*10)+"% "+(58+o()*13)+"%)",f.fillRect(u*2,d*.152,2,.152),f.fillStyle="#5b301a38",f.fillRect(u*2,d*.152,2,.01),f.fillRect(u*2,d*.152,.012,.152),f.fillStyle="#8a4f2618";for(let p=0;p<3;p++)f.fillRect(u*2+o(),d*.152+o()*.14,.3+o()*.9,.006)}f.restore(),f.fillStyle="#10304c";for(let[d,u,p,m]of[[-15.4,-8.9,30.8,1.4],[-15.4,7.5,30.8,1.4],[-15.4,-8.9,1.4,17.8],[14,-8.9,1.4,17.8]])f.fillRect(d,u,p,m);Hp(f,{paint:"#0e7c7b",line:"#fffaf0"}),f.fillStyle="#10304c",f.beginPath(),f.arc(0,0,1.85,0,7),f.fill(),f.strokeStyle="#fffaf0",f.lineWidth=.06,f.stroke(),f.strokeStyle="#f5a344",f.lineWidth=.05,f.beginPath(),f.arc(0,0,1.62,0,7),f.stroke(),Lu(f,1.05,"#ef8a3c"),f.save(),f.scale(.01,.01),f.textAlign="center",f.textBaseline="middle",f.fillStyle="#ffe6b5",f.font="bold 88px rim,Arial",f.fillText("\u062F\u0648\u0631\u064A \u0627\u0644\u062D\u0648\u0627\u064A\u0631    \u25C6    \u0627\u0644\u0628\u0631\u064A\u0645\u064A",0,822),f.font="900 84px Arial",f.fillText("B U R A I M I    H O O P S",0,-820);for(let d of[-1,1])f.save(),f.translate(d*1472,0),f.rotate(-d*ze/2),f.font="900 92px Arial",f.fillText("ABOVE THE RIM",0,0),f.restore();f.restore()})),l=Wp(new Ke({map:a,roughness:.3,envMapIntensity:.5}),"wood"),c=new Qe(new Sn(36,21),l);return c.rotation.x=-ze/2,c.position.y=.012,c.receiveShadow=!0,i.add(c),Ii.push(l,c.geometry),c}function Xp(i){i.traverse(e=>{e.isMesh&&!e.userData.keep&&([Cu,Vp].includes(e.geometry)||e.geometry.dispose(),e.isInstancedMesh&&e.dispose())}),i.clear();for(let e of Ii)e.dispose();Ii.length=0}function qp(i,e,t){let n=Nn(99+e.area*7),s=new hi,r=[],{area:o,culture:a,restored:l}=e,c={glow:r,cars:[]},f=["#e9c79a","#deb088","#d8c79a","#e2b98a","#d6c6ae","#dcb8a2"][o];s.quad(F.sand,[-90,-.05,60],[90,-.05,60],[90,-.05,-70],[-90,-.05,-70],"#efc794"),s.quad(F.paving,[-18.2,0,11.4],[18.2,0,11.4],[18.2,0,-11.9],[-18.2,0,-11.9],f),s.quad(F.herring,[-34,-.012,-10.2],[42,-.012,-10.2],[42,-.012,-13.2],[-34,-.012,-13.2],"#d9a67c");for(let[h,g,S,b]of[[-60,60,12.6,18.2],[-25,-19.4,-60,60],[19.2,24.6,-60,60]])s.quad(F.asphalt,[h,-.02+(S>0&&h<-50?.004:0),b],[g,-.02+(h<-50?.004:0),b],[g,-.02+(h<-50?.004:0),S],[h,-.02+(h<-50?.004:0),S],"#8c8d94");for(let h=-18;h<19;h++)h%2&&s.box(F.paint,h*2.4,-.03,15.4,1.3,.035,.12,"#f3e7cb");for(let h=-18;h<18;h++)s.box(F.paint,h+.5,0,11.55,.99,.15,.3,h%2?"#f0b23f":"#2c343f"),s.box(F.paint,18.3,0,h*.64+.3,.3,.15,.62,h%2?"#f0b23f":"#2c343f");c.floor=Yy(i,e,t);let d=[[0,6.2,4.1,{shop:1,sign:"\u0643\u0631\u0643 \u0627\u0644\u062D\u0627\u0631\u0629",bg:"#1d4d5c",awn:"#d0503a"}],[6.5,6.9,4.4,{shop:1,sign:"\u0628\u0642\u0627\u0644\u0629 \u0627\u0644\u0648\u0627\u062D\u0629",bg:"#1c6a5a",awn:"#2f8d80"}],[13.7,5.4,7.4,o===1?{shop:"kit",sign:"\u0633\u0648\u0642 \u0627\u0644\u0628\u0631\u064A\u0645\u064A",bg:"#7a3038"}:{}]];for(let[h,g,S,b]of d)Pi(s,h,-13.1,g,S,n,b);for(let h=0;h<4;h++)Pi(s,20.5+h*5.8,-13.1,5.6,n()<.5?7.2:4.2,n,o===1?{shop:1,sign:["\u0639\u0637\u0648\u0631 \u0627\u0644\u0648\u0627\u062D\u0629","\u0630\u0647\u0628 \u0627\u0644\u0628\u0631\u064A\u0645\u064A","\u062A\u0648\u0627\u0628\u0644 \u0627\u0644\u0633\u0648\u0642","\u0645\u062E\u0628\u0632 \u0627\u0644\u0641\u062C\u0631"][h],bg:["#6b2f45","#7a5a24","#8a4326","#30505f"][h],awn:["#8e3b58","#c59336","#c25a2e","#3a7f86"][h]}:{});o===3?Gy(s,-7.6,-15.4,n):o!==2&&(Pi(s,-6,-13.1,5.6,4.3,n,o===1?{shop:1,sign:"\u0633\u0648\u0642 \u0627\u0644\u0628\u0631\u064A\u0645\u064A",bg:"#8a3b2c"}:{}),s.box(F.plaster,-12.2,0,-12.8,12,1.7,.32,"#f0cf9c"),s.box(F.plaster,-12.2,1.7,-12.8,12.1,.12,.44,"#fff3da"));for(let h=-6;h<9;h++)Pi(s,h*6.2-3,-23-n()*2,6,4.2+n()*5.2,n,{door:!1});for(let h=-5;h<9;h++)Pi(s,h*7.6,-34-n()*4,7.2,5+n()*7,n,{door:!1});let u=new hi;for(let h=0;h<8;h++)Pi(u,h*6.2-26,0,5.9,h<1?3.9:4+n()*4,n,{});let p=new zt;u.finish(p),p.rotation.y=ze/2,p.position.set(-26.5,0,0),p.updateMatrixWorld(),p.children.forEach(h=>h.matrixAutoUpdate=!1),i.add(p),o===3&&s.box(F.adobe,-17.5,0,-12.6,3,1.8,.5,"#d99d68");for(let h=-8;h<9;h+=4)zp(s,h,10.5,ze);for(let h of[-10.4,-6,-2,2,6,10.4])Sc(s,h,10.85);let m=[-10.4,-6,-2,2,6,10.4].flatMap(h=>[[h-.4,10.85,.8,.42],[h+.4,10.85,.75,.42]]);for(let[h,g]of[[-15.6,-8.8],[-15.6,9.2],[16.4,-9.2]])Vy(s,h,g,r);for(let h of[-9,9])Tu(s,h,-11.1,1,r);for(let h of[-1,1])for(let g=0;g<3;g++){let S=h*(4.2+g*3.6);s.rod(F.metal,[S-1.7,0,-9.2],[S-1.7,1.05,-9.2],.035,"#30404e"),s.rod(F.metal,[S+1.7,0,-9.2],[S+1.7,1.05,-9.2],.035,"#30404e");for(let b of[.35,.7,1.05])s.rod(F.metal,[S-1.7,b,-9.2],[S+1.7,b,-9.2],.022,"#30404e");if(a>=36){let b=[["\u062F\u0648\u0631\u064A \u0627\u0644\u062D\u0648\u0627\u064A\u0631","#c8482f"],["\u0641\u0648\u0642 \u0627\u0644\u0633\u0644\u0629","#15586a"],["\u0643\u0631\u0643 \u0627\u0644\u062D\u0627\u0631\u0629","#8a3a40"]][g];s.quad(ns(b[0],b[1]),[S-1.62,.1,-9.12],[S+1.62,.1,-9.12],[S+1.62,.98,-9.12],[S-1.62,.98,-9.12],"#fff",[0,0,1,1]),s.quad(ns(b[0],b[1]),[S+1.62,.1,-9.16],[S-1.62,.1,-9.16],[S-1.62,.98,-9.16],[S+1.62,.98,-9.16],"#fff",[0,0,1,1])}}for(let h of[1.3,4.9])Au(s,h,-11.5);wu(s,3.1,-11.4,"#d9603a");for(let h=0;h<5;h++)yc(s,7.2+h*1.12,-12.3,["#f2703c","#f5b93f","#8fae46","#cc3f33","#e0d04e"][h],n);if(o===1)for(let h=0;h<4;h++){let g=-6.5+h*3;wu(s,-17.1,g,["#c9482f","#2f8d80","#d08a2c","#6b3a6d"][h]),yc(s,-17.3,g,["#cb4e39","#df9131","#749839","#f9c248"][h],n),yc(s,-16.5,g,["#f9c248","#749839","#cb4e39","#df9131"][h],n)}if(o===2)for(let h=-14;h<=14;h+=4)Sc(s,h,-10.4,2,.7,"#b98a5a"),m.push([h-.5,-10.4,1,.42],[h+.5,-10.4,1,.42]);if(a>=56){let h=["#fff0cf","#f0753c","#1f9f95"];for(let[g,S]of[[-15,-1],[1,15.2]]){let b=null;for(let _=0;_<=26;_++){let M=_/26,y=g+(S-g)*M,v=4.6-1.1*wt(M*ze);b&&(s.rod(F.paint,b,[y,v,-10],.012,"#40332c",4),s.quad(F.cloth,[b[0]+.05,b[1]-.02,-10],[y-.05,v-.02,-10],[(y+b[0])/2,v-.4,-10],[(y+b[0])/2,v-.4,-10],h[_%3])),b=[y,v,-10]}for(let _ of[g,S])s.cyl(F.wood,_,0,-10,.06,.05,4.7,"#8a5a38")}}for(let h=0;h<9;h++)m.push([-16.5+n()*2,-11.5+n()*.6,.9+n()*.5]);let x=[[-16.9,-5,.95],[-11,-11.2,1.05],[-4.6,-11.4,.9],[6.3,-11.9,1.25],[17.2,-6.6,1],[-17.2,5.2,.9],[19,-10.9,1.1],[25.6,-4,1],[25.8,6,.95],[-19,-10.4,1.15]];if(o===2)for(let h=0;h<16;h++)x.push([-17+h*1.15+n(),-13.5-n()*6,.85+n()*.6]);for(let h=0;h<8;h++)x.push([-17+h*5+n(),19.6+n()*1.5,.55]);for(let h=0;h<9;h++)x.push([-30+h*8+n()*3,-20-n()*1.2,1.2+n()*.4]);for(let[h,g]of x.slice(0,6))s.box(F.plaster,h,0,g,1.5,.34,1.5,"#c98058"),s.box(F.plaster,h,.3,g,1.6,.08,1.6,"#f5dcae"),m.push([h,g,.8,.3]);Pu(i,x,m,n),s.finish(i);for(let h of[-1,1])i.add(Gp(h,!1,o));for(let h=0;h<3;h++){let g=Eu(["#d9d4c6","#c4472f","#2f6273"][h]);i.add(g),c.cars.push({g,z:h%2?16.8:13.9,v:h%2?-5.4:5.8,o:h*25})}return c}function Yp(i,e,t){let n=Nn(311+e.area*13),s=new hi,r=[],{area:o,culture:a}=e,l=["#137973","#bd4937","#408661","#ad6236","#126687","#754556"][o],c=[["\u0628\u064A\u062A \u0633\u0627\u0644\u0645","\u0643\u0631\u0643 \u0627\u0644\u062D\u0627\u0631\u0629"],["\u0645\u062A\u062C\u0631 \u0627\u0644\u0641\u0631\u064A\u0642","\u0631\u0643\u0646 \u0627\u0644\u0634\u0627\u064A"],["\u0645\u062E\u0632\u0646 \u0627\u0644\u062A\u0645\u0631","\u062A\u062F\u0631\u064A\u0628 \u0627\u0644\u062A\u0645\u0631\u064A\u0631"],["\u0645\u0639\u0631\u0636 \u0627\u0644\u062D\u0627\u0631\u0629","\u0645\u0643\u062A\u0628 \u0627\u0644\u0641\u0639\u0627\u0644\u064A\u0627\u062A"],["\u0635\u0627\u0644\u0629 \u0635\u0639\u0631\u0627\u0621","\u0648\u0631\u0634\u0629 \u0627\u0644\u062F\u0631\u0627\u062C\u0627\u062A"],["\u0635\u0641 \u0627\u0644\u0646\u0634\u0627\u0637","\u0627\u0644\u0645\u0643\u062A\u0628\u0629"]][o];s.quad(F.sand,[-90,-.05,60],[90,-.05,60],[90,-.05,-70],[-90,-.05,-70],"#efc794"),s.quad(F.herring,[-46,0,7.7],[46,0,7.7],[46,0,-7.3],[-46,0,-7.3],["#f0d3ae","#e8bd9b","#e6d2a6","#ecc9a0","#ddd2bf","#ead0bb"][o]),s.quad(F.asphalt,[-60,-.02,16],[60,-.02,16],[60,-.02,9.4],[-60,-.02,9.4],"#8c8d94");let f=Dr(Ct(256,64,(_,M,y)=>{_.fillStyle=l,_.fillRect(0,0,M,y);for(let v=0;v<4;v++){let T=v*64+32;_.fillStyle="#ffdf9f",_.beginPath(),_.moveTo(T-26,32),_.lineTo(T,8),_.lineTo(T+26,32),_.lineTo(T,56),_.fill(),_.fillStyle=l,_.beginPath(),_.moveTo(T-13,32),_.lineTo(T,20),_.lineTo(T+13,32),_.lineTo(T,44),_.fill()}_.fillStyle="#fff2d0",_.fillRect(0,0,M,4),_.fillRect(0,y-4,M,4)})),d=new Ke({map:f,roughness:.45,vertexColors:!0});d.userData.cast=!1,Ii.push(d);for(let _ of[-2.3,2.3])s.quad(d,[-46,.012,_+.24],[46,.012,_+.24],[46,.012,_-.24],[-46,.012,_-.24],"#fff",[0,0,48,1]);let u=Dr(Ct(1024,1024,(_,M)=>{_.translate(M/2,M/2),_.fillStyle=l,_.beginPath(),_.arc(0,0,506,0,7),_.fill();for(let[y,v,T]of[[496,14,"#ffdf9f"],[440,5,"#fff2d0"],[300,5,"#ffdf9f"]])_.strokeStyle=T,_.lineWidth=v,_.beginPath(),_.arc(0,0,y,0,7),_.stroke();for(let y=0;y<24;y++)_.save(),_.rotate(y*Lr/24),_.fillStyle=y%2?"#ffdf9f":"#e88c4a",_.beginPath(),_.moveTo(0,-432),_.lineTo(34,-370),_.lineTo(0,-308),_.lineTo(-34,-370),_.fill(),_.restore();_.fillStyle="#fff3d2",_.textAlign="center",_.textBaseline="middle",_.font="bold 74px rim,Arial",_.fillText("\u0627\u0644\u0628\u0631\u064A\u0645\u064A",0,-100),_.font="bold 128px rim,Arial",_.fillText(Ru[o],0,45,520)})),p=new Ke({map:u,roughness:.5,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-2}),m=new Qe(new dr(2.4,64),p);m.rotation.x=-ze/2,m.position.y=.02,m.receiveShadow=!0,i.add(m),Ii.push(p);let x=wc(),h=-7.2;[-8,7].forEach((_,M)=>{let y=o===1&&!M,v=o===0&&!M,T=["#1a5d63","#7d352c"][M],E=11.4,R=_-E/2,L=[["#f8ecd6","#efc894"],["#f0d2a6","#f6e8cf"],["#f4e4c0","#e9c795"],["#e4b27d","#f3d9ae"],["#efe6d8","#dfcbb0"],["#f5e2cf","#e8c0a0"]][o][M],B=5.4+M*.9;s.box(o===3?F.adobe:F.plaster,_,0,h-2.6,E,B,5.2,L),s.box(F.plaster,_,0,h-2.6,E+.12,.6,5.32,"#b87850"),s.box(F.plaster,_,B-.6,h-2.6,E+.2,.16,5.4,"#fff7e6");for(let N=0;N<13;N++){let z=R+(N+.5)*E/13;s.box(F.plaster,z,B,h-.12,.52,.42,.24,"#fff7e6"),s.box(F.plaster,z,B+.42,h-.12,.26,.2,.24,"#fff7e6")}for(let N of[-E/2+.2,-1.75,1.75,E/2-.2])s.box(F.plaster,_+N,0,h+.1,.36,B-.6,.24,"#fff7e6");let D=new Xi;D.moveTo(-1.55,0),D.lineTo(-1.55,2.3),D.absarc(0,2.3,1.55,ze,0,!0),D.lineTo(1.55,0),D.lineTo(1.12,0),D.lineTo(1.12,2.2),D.absarc(0,2.2,1.12,0,ze,!1),D.lineTo(-1.12,0),s.geo(F.plaster,new ys(D,{depth:.4,bevelEnabled:!1,curveSegments:20}),_,0,h,{col:"#ffe9c0"}),s.quad(x,[_-1.12,.02,h+.06],[_+1.12,.02,h+.06],[_+1.12,2.3,h+.06],[_-1.12,2.3,h+.06],"#fff",ts.door);let k=new dr(1.12,20,0,ze),V=k.attributes.uv;for(let N=0;N<V.count;N++)V.setXY(N,.75+V.getX(N)*.25,V.getY(N)*.5);s.geo(x,k,_,2.25,h+.06),s.box(F.plaster,_,0,h+.55,3.2,.12,.9,"#f1d3a0"),Zp(s,c[M],T,_,B-1.55,h+.2,4.6,.95);for(let N of[-1,1]){let z=_+N*3.65;s.box(F.plaster,z,.55,h+.05,3.1,2.35,.22,"#fff7e6"),s.quad(x,[z-1.4,.7,h+.18],[z+1.4,.7,h+.18],[z+1.4,2.6,h+.18],[z-1.4,2.6,h+.18],"#fff",v?ts.arch.map((J,q)=>J):y||o===4?ts.kit:ts.shop),kp(s,z-1.65,h+.16,3.3,3.25,M?"#c94f37":l,1),Sc(s,z,h+.62,2.7,.55),s.rod(F.metal,[z+1.75*N,3,h],[z+1.75*N,3,h+.5],.02,Nr),s.geo(F.glow,new ln(.15,12,10),z+1.75*N,2.78,h+.5,{col:"#ffc66b",s:[1,1.4,1]}),r.push([z+1.75*N,2.78,h+.5,.6])}if(B>5)for(let N of[-3.65,3.65])s.quad(x,[_+N-.55,3.55,h+.02],[_+N+.55,3.55,h+.02],[_+N+.55,4.75,h+.02],[_+N-.55,4.75,h+.02],"#fff",ts.lattice)});for(let[_,M,y]of[[-31.8,5.6,4.4],[-25.8,5.6,7.2],[-19.9,6,4.2],[-2.2,3.4,4],[12.9,6.2,7.1],[19.3,5.8,4.3],[25.3,6,6.8]])Pi(s,_,h,M,y,n);for(let _=-6;_<8;_++)Pi(s,_*6.4-3,-15-n()*2,6.1,6+n()*5,n,{door:!1});for(let _=-5;_<8;_++)Pi(s,_*7.8,-27-n()*4,7.2,7+n()*7,n,{door:!1});for(let _ of[-13.4,-1.4,13.4])Tu(s,_,-6.2,1,r);for(let _ of[-11,0,11])Tu(s,_,7.5,1,r);for(let _=-12;_<=12;_+=6)zp(s,_,7.35,ze);let g=[];for(let _=-15;_<=15;_+=6)Sc(s,_,7.55,2.2),g.push([_-.6,7.55,.85,.42],[_+.6,7.55,.85,.42]);for(let _ of[-8,7])for(let M of[-1,1])for(let y of[-.8,0,.8])g.push([_+M*3.65+y,h+.62,.7,.42]);s.box(F.plaster,0,0,8.4,92,.55,.3,"#eac08c"),s.box(F.plaster,0,.55,8.4,92,.08,.4,"#fff1d6"),Au(s,2.4,-5.6),Au(s,11.9,-5.2),wu(s,11.9,-5.6,"#c94f37");for(let _=0;_<4;_++)yc(s,-3.6+_*1.05,-6.55,["#7c3b20","#a8622d","#f2b03e","#8fae46"][_],n);if(a>=16){for(let _=-10;_<11;_++)if(s.rod(F.paint,[_*4.4-2.2,5.5,-6.9],[_*4.4,5.2,8.2],.01,"#40332c",4),a>=16)for(let M=1;M<9;M++){let y=M/9;s.quad(F.cloth,[_*4.4-2.2+2.2*y,5.5-.3*y-.5*wt(y*ze),-6.9+15.1*y-.17],[_*4.4-2.2+2.2*y,5.5-.3*y-.5*wt(y*ze),-6.9+15.1*y+.17],[_*4.4-2.2+2.2*y,5.1-.3*y-.5*wt(y*ze),-6.9+15.1*y],[_*4.4-2.2+2.2*y,5.1-.3*y-.5*wt(y*ze),-6.9+15.1*y],["#fff0cf","#f0753c","#1f9f95"][M%3])}}let S=[[-14.2,-5.4,.95],[-2.9,-5.5,.8],[3.1,-6.3,1.1],[14.6,-5.5,1],[-20,6,.8],[19.4,6.4,.85]];for(let _=0;_<12;_++)S.push([-34+_*6.4+n()*2,17.5+n()*2,.5]);for(let _=0;_<8;_++)S.push([-28+_*8+n()*2,-13.2,1.35+n()*.3]);if(o===2)for(let _=0;_<9;_++)S.push([-30+_*7+n()*3,-13.6,1.2+n()*.5]);for(let[_,M]of S.slice(0,6))s.cyl(F.plaster,_,0,M,.85,.85,.38,"#c98058",{seg:20}),s.cyl(F.plaster,_,.36,M,.92,.92,.07,"#f5dcae",{seg:20}),g.push([_,M,.8,.34]);if(o===4){let _=Eu("#c4472f");_.position.set(17,0,-4.6),_.rotation.y=.3,i.add(_)}Pu(i,S,g,n),s.finish(i);let b=[];for(let _=0;_<2;_++){let M=Eu(["#e4dfd2","#2f6273"][_]);i.add(M),b.push({g:M,z:_?14.4:11.2,v:_?-5:5.6,o:_*30})}return{glow:r,cars:b}}function Zp(i,e,t,n,s,r,o,a){i.box(F.wood,n,s-.05,r-.03,o+.16,a+.1,.12,"#6b4029"),i.quad(ns(e,t),[n-o/2,s,r+.05],[n+o/2,s,r+.05],[n+o/2,s+a,r+.05],[n-o/2,s+a,r+.05],"#fff",[0,0,1,1])}function Jp(i,e,t){let n=new hi,s=[],r=Nn(9),o={glow:[],cars:[],seats:s,floor:Zy(i,t)};n.box(F.paint,0,-.6,0,90,.58,70,"#0d1c2e");let a=["#14707a","#0f4a68","#d9683a","#205a80"],l=11,c=(u,p,m)=>{let x=Yt(u),h=wt(u),g=(_,M)=>[_*x+M*h,-_*h+M*x];for(let _=0;_<l;_++){let M=m+_*.88,y=.35+_*.46,[v,T]=g(0,-M);n.box(F.paint,v,-.05,T,p+_*1.2,y+.05,.9,"#28384d",u);let E=jt((p+_*1.2)/.62);for(let R=0;R<E;R++){let L=(R-(E-1)/2)*.62;if(Ir(Ir(L)-p*.24)<.6)continue;let[B,D]=g(L,-M),k=a[(jt((L+40)/6.4)+(_>>2))%4];n.box(F.paint,B,y,D,.5,.38,.42,k,u);let[V,N]=g(L,-M-.24);n.box(F.paint,V,y+.3,N,.5,.5,.07,k,u),_>0&&s.push([B,y+0,D,u])}}let[S,b]=g(0,-m-l*.88-.6);n.box(F.paint,S,0,b,p+16,16,.6,"#16253a",u);for(let _=-3;_<=3;_++){let[M,y]=g(_*p/6.4,-m-l*.88-.25),v=[["\u062D\u0645\u0627\u0633\u0629","#1f7a7e"],["\u0633\u0648\u0642 \u0627\u0644\u0628\u0631\u064A\u0645\u064A","#b4543f"],["\u0627\u0644\u062E\u0636\u0631\u0627\u0621","#2f7a58"],["\u0633\u0627\u062D\u0629 \u0627\u0644\u062E\u0646\u062F\u0642","#3b4f8c"],["\u0635\u0639\u0631\u0627\u0621","#2867a3"],["\u062D\u0627\u0631\u0629 \u0627\u0644\u0642\u0627\u0636\u064A","#70456e"],["\u0627\u0644\u0628\u0631\u064A\u0645\u064A","#c98d2f"]][_+3],T=(E,R)=>[M+E*x,R,y-E*h];n.quad(ns(v[0],v[1],"#fff3d4",512,384),T(-1.5,8.3),T(1.5,8.3),T(1.5,10.5),T(-1.5,10.5),"#fff",[0,0,1,1])}};c(0,33,11.6),c(ze/2,19,17.6),c(-ze/2,19,17.6);let f=Dr(Ct(2048,128,(u,p,m)=>{u.fillStyle="#071426",u.fillRect(0,0,p,m);let x=u.createLinearGradient(0,0,p,0);x.addColorStop(0,"#0c5a63"),x.addColorStop(.5,"#12304f"),x.addColorStop(1,"#0c5a63"),u.fillStyle=x,u.fillRect(0,10,p,m-20),u.textBaseline="middle",u.fillStyle="#8dfbe6",u.font="bold 80px rim,Arial",u.fillText("\u0641\u0648\u0642 \u0627\u0644\u0633\u0644\u0629",60,66),u.fillStyle="#ffb25e",u.font="italic 900 74px Arial",u.fillText("ABOVE THE RIM",440,68),u.fillStyle="#fff2cf",u.font="bold 78px rim,Arial",u.fillText("\u062F\u0648\u0631\u064A \u0627\u0644\u062D\u0648\u0627\u064A\u0631",1180,66),u.fillStyle="#8dfbe6",u.font="italic 900 74px Arial",u.fillText("BURAIMI",1660,68)})),d=new Cn({map:f,vertexColors:!0});d.userData.cast=!1,Ii.push(d),o.led=f;for(let u=-1;u<=1;u++)n.box(F.paint,u*10.3,0,-9.95,10.1,1.02,.22,"#0a1626"),n.quad(d,[u*10.3-5,.08,-9.83],[u*10.3+5,.08,-9.83],[u*10.3+5,.96,-9.83],[u*10.3-5,.96,-9.83],"#d8d8d8",[0,0,1,1]);for(let u of[-1,1]){n.box(F.paint,u*16.6,0,0,.22,1.02,12,"#0a1626");let p=[u*16.48,.08,u*5.9],m=[u*16.48,.08,-u*5.9];n.quad(d,(u>0,m),p,[p[0],.96,p[2]],[m[0],.96,m[2]],"#d8d8d8",[0,0,1.2,1])}n.box(F.wood,0,0,-9.05,5.2,.78,.62,"#8a5636"),n.quad(ns("\u0637\u0627\u0648\u0644\u0629 \u0627\u0644\u062A\u062D\u0643\u064A\u0645","#103a58"),[-2.5,.06,-8.72],[2.5,.06,-8.72],[2.5,.7,-8.72],[-2.5,.7,-8.72],"#fff",[0,0,1,1]);for(let u of[-1,1])for(let p=0;p<7;p++){let m=u*(4+p*.75);n.box(F.paint,m,.42,-9.05,.56,.07,.5,u<0?"#13878a":"#b5423c"),n.box(F.paint,m,.5,-9.28,.56,.5,.06,u<0?"#13878a":"#b5423c");for(let x of[-.22,.22])n.rod(F.metal,[m+x,0,-8.85],[m+x,.44,-8.85],.016,"#c9ced2",5)}for(let u of[-9,9])n.box(F.paint,u,7.2,-20.2,9.4,4.3,.5,"#0b1626"),n.quad(d,[u-4.5,7.35,-19.9],[u+4.5,7.35,-19.9],[u+4.5,8.1,-19.9],[u-4.5,8.1,-19.9],"#fff",[0,0,.62,1]),n.quad(ns("\u0627\u0644\u0628\u0631\u064A\u0645\u064A  \u25C6  \u0627\u0644\u062D\u0648\u0627\u064A\u0631","#0e4f5c","#8dfbe6",1024,340),[u-4.5,8.2,-19.9],[u+4.5,8.2,-19.9],[u+4.5,11.3,-19.9],[u-4.5,11.3,-19.9],"#fff",[0,0,1,1]);n.finish(i);for(let u of[-1,1])i.add(Gp(u,!0,0));return o}var Lp=[["\u0645\u062C\u0644\u0633 \u0627\u0644\u0628\u064A\u062A","#f3dcb4","#d9a673","#8f2f38","#efad52"],["\u0643\u0631\u0643 \u0627\u0644\u062D\u0627\u0631\u0629","#8fbfae","#d6b88c","#1b5a60","#ffb94d"],["\u0641\u0646\u0627\u064A\u0644 \u0627\u0644\u0641\u0631\u064A\u0642","#dbe5da","#b9c3c6","#193956","#ff6c3d"],["\u0634\u0627\u064A \u0639\u0644\u0649 \u0627\u0644\u062C\u0645\u0631","#f0cda2","#c98a5e","#863c35","#f6bc51"],["\u062A\u0645\u0648\u0631 \u0627\u0644\u0648\u0627\u062D\u0629","#e8cd90","#c39a68","#355f48","#b8cc68"],["\u0645\u0631\u0643\u0632 \u0627\u0644\u062A\u062F\u0631\u064A\u0628","#bcd0d4","#7c97a6","#1b4d69","#f4ac40"],["\u062D\u0635\u0646 \u0627\u0644\u062E\u0646\u062F\u0642","#eab87f","#cb925f","#72393a","#feb550"],["\u062F\u0648\u0631\u064A \u0627\u0644\u062D\u0648\u0627\u064A\u0631","#c8e0d6","#8bab9f","#1d524e","#e6af49"],["\u0635\u0627\u0644\u0629 \u0627\u0644\u0644\u064A\u0627\u0642\u0629","#b9c4d2","#6d7a92","#282d4a","#fa7750"],["\u062F\u0631\u0627\u062C\u0627\u062A \u0627\u0644\u0628\u0631\u064A\u0645\u064A","#e0cfb0","#a88468","#3d4651","#fba746"],["\u0641\u0635\u0644 \u0627\u0644\u0631\u064A\u0627\u0636\u0629","#efe6cb","#b3c6b2","#275d53","#cd8d37"],["\u0645\u0643\u062A\u0628\u0629 \u0627\u0644\u062D\u0627\u0631\u0629","#c0d8cb","#8aa49f","#5a3134","#ffbf64"]];function $p(i,e){let t=e.room||0,[n,s,r,o,a]=Lp[t]||Lp[0],l=new hi,c=Nn(40+t),f=wc(),d=[],u=[5,8].includes(t);l.box(F.paint,0,-.5,0,60,.1,60,"#13202f"),l.box(u?F.paint:F.plank,.1,-.25,-.1,13.6,.25,9.9,u?"#7d8a94":t===1||t===3?"#b98a62":"#c99a68",0,u?"#97a3ab":void 0),l.box(F.wood,.1,-.42,-.1,13.9,.2,10.2,"#6b4029"),l.box(t===6?F.adobe:F.plaster,.1,0,-5.12,13.8,3.7,.24,s),l.box(t===6?F.adobe:F.plaster,-6.82,0,-.1,.24,3.7,10,s);for(let[_,M,y]of[[0,.22,"#6b4029"],[1.02,.09,a],[3.52,.18,o]])l.box(F.wood,.1,_,-4.97,13.6,M,.08,y),l.box(F.wood,-6.68,_,-.1,.08,M,9.8,y);for(let _=0;_<3;_++){let M=-3.2+_*3;l.box(F.wood,-6.69,1.12,M,.14,1.96,1.75,"#7a4a30"),l.quad(f,[-6.6,1.2,M+.78],[-6.6,1.2,M-.78],[-6.6,3,M-.78],[-6.6,3,M+.78],"#fff",ts.arch);for(let y of[-1,1])for(let v=0;v<3;v++)l.box(F.cloth,-6.52+.03*(v%2),.95,M+y*(.92+v*.09),.05,2.2,.1,v%2?o:a)}Zp(l,n,o,0,2.72,-4.93,3.6,.68);for(let _ of[-4.1,4.1])l.rod(F.metal,[_,3.7,-3.6],[_,3,-3.6],.012,Nr,5),l.geo(F.metal,new mo(.34,.3,20,1,!0),_,2.98,-3.6,{col:"#c8893d"}),l.geo(F.glow,new ln(.12,12,10),_,2.84,-3.6,{col:"#ffcf7a"}),d.push([_,2.8,-3.6,.9]);let p=Dr(Ct(1024,672,(_,M,y)=>{if(_.fillStyle=o,_.fillRect(0,0,M,y),u){_.strokeStyle="#fff3d8",_.lineWidth=10,_.strokeRect(20,20,M-40,y-40),_.beginPath(),_.moveTo(M/2,20),_.lineTo(M/2,y-20),_.stroke(),_.beginPath(),_.arc(M/2,y/2,130,0,7),_.stroke(),_.save(),_.translate(M/2,y/2),Lu(_,84,"#ea7a3c"),_.restore();return}for(let[T,E,R]of[[14,12,a],[34,5,"#fff0cf"],[86,7,a]])_.strokeStyle=R,_.lineWidth=E,_.strokeRect(T,T,M-2*T,y-2*T);let v=(T,E,R,L)=>{_.fillStyle=L,_.beginPath();for(let B=0;B<16;B++){let D=B%2?R*.55:R;_.lineTo(T+D*Yt(B*ze/8),E+D*wt(B*ze/8))}_.fill()};for(let T=62;T<M-40;T+=36)for(let E of[60,y-60])v(T,E,13,(T/36|0)%2?"#fff0cf":a);for(let T=62;T<y-40;T+=36)for(let E of[60,M-60])v(E,T,13,(T/36|0)%2?"#fff0cf":a);for(let T=0;T<3;T++){let E=M*(.25+.25*T);v(E,y/2,132,a),v(E,y/2,116,"#1b2738"),v(E,y/2,84,"#fff0cf"),v(E,y/2,62,o),v(E,y/2,34,a)}for(let T=130;T<M-100;T+=48)for(let E=130;E<y-100;E+=48)Ir(E-y/2)>130&&v(T,E,12,"#ffffff30");for(let T=0;T<9e3;T++)_.fillStyle=T%2?"#0000000e":"#ffffff0c",_.fillRect(c()*M,c()*y,3,2)})),m=new Ke({map:p,roughness:u?.35:.97}),x=new Qe(new Pn(8.6,.03,5.6),m);x.position.y=.012,x.receiveShadow=!0,i.add(x),Ii.push(m);let h=["#af453e","#efad52","#236176","#338b85","#fff0cc","#c06749","#81c5ae"],g=()=>h[jt(c()*7)];for(let _=0;_<6;_++){let M=-3.9+_*1.3;if(M>3.4)break;l.box(F.wood,-6.15,0,M,.86,.24,1.24,"#7a4a30"),l.box(F.cloth,-6.13,.24,M,.84,.2,1.22,o),l.box(F.cloth,-6.5,.44,M,.18,.52,1.2,a),l.box(F.cloth,-6.36,.46,M,.14,.36,.5,_%2?"#fff0cf":o)}let S=(_,M,y)=>{l.box(F.wood,_,0,-4.8,M,2.5,.06,"#6b4029");for(let v of[-M/2,M/2])l.box(F.wood,_+v,0,-4.62,.07,2.5,.42,"#7d4c31");for(let v=0;v<4;v++){let T=.1+v*.62;l.box(F.wood,_,T,-4.62,M,.05,.42,"#8f5a3a"),y(T+.05,v)}},b=(_,M)=>{l.box(F.wood,_,0,-4.25,M,.88,.75,"#8a5636");for(let y=0;y<jt(M/.8);y++)l.box(F.wood,_-M/2+.45+y*.8,.14,-3.86,.62,.6,.03,o);l.box(F.gloss,_,.88,-4.22,M+.12,.06,.88,"#f0dcb8")};for(let _=0;_<3;_++){let M=-4+_*4;if(t===0){for(let v=0;v<4;v++){let T=M-1.35+v*.9;l.box(F.wood,T,0,-4.45,.88,.24,.8,"#7a4a30"),l.box(F.cloth,T,.24,-4.42,.86,.2,.78,o),l.box(F.cloth,T,.44,-4.8,.84,.5,.16,a),l.box(F.cloth,T,.46,-4.66,.46,.34,.14,v%2?"#fff0cf":o,.1)}let y=["\u0627\u0644\u0648\u0627\u062D\u0629","\u0627\u0644\u0628\u0631\u064A\u0645\u064A","\u0627\u0644\u062E\u0646\u062F\u0642"][_];_!==1&&Dp(l,M,1.35,y,_)}else if(t===1||t===3)if(_===1){b(M,3.7);for(let y=0;y<3;y++)l.cyl(F.gloss,M-1.2+y*.6,.94,-4.2,.16,.12,.26,["#c8893d","#d9d4c8","#b4632e"][y],{seg:18}),l.geo(F.gloss,new ln(.13,14,10),M-1.2+y*.6,1.24,-4.2,{col:["#c8893d","#d9d4c8","#b4632e"][y]}),l.rod(F.gloss,[M-1.08+y*.6,1.08,-4.1],[M-.92+y*.6,1.26,-4],.018,"#c8893d",6);for(let y=0;y<8;y++)l.cyl(F.gloss,M+.6+y%4*.18,.94,-4.35+jt(y/4)*.2,.045,.06,.11,"#fdf6e6",{seg:12})}else S(M,3.4,y=>{for(let v=0;v<11;v++){let T=g();c()<.6?l.cyl(F.gloss,M-1.45+v*.29,y,-4.6,.09,.09,.24+c()*.14,T,{seg:12}):l.box(F.paint,M-1.45+v*.29,y,-4.6,.2,.3+c()*.1,.22,T)}});else if(t===2){l.rod(F.metal,[M-1.7,2.35,-4.55],[M+1.7,2.35,-4.55],.025,"#c9ced2");for(let y=0;y<5;y++)Ky(l,M-1.35+y*.68,1.95,-4.55,h[(y+_)%7],[7,11,23,8,4,3,10][(y+_*2)%7]);l.box(F.wood,M,0,-4.4,3.4,.5,.6,"#8a5636");for(let y=0;y<5;y++)l.box(F.cloth,M-1.3+y*.65,.5,-4.4,.5,.12+c()*.16,.42,g())}else if(t===4)S(M,3.4,(y,v)=>{for(let T=0;T<5;T++){let E=M-1.3+T*.65;l.cyl(F.wood,E,y,-4.6,.2,.26,.2,"#c08a55",{seg:14});for(let R=0;R<7;R++)l.geo(F.gloss,new ln(.055,7,5),E+(c()-.5)*.3,y+.23,-4.6+(c()-.5)*.26,{col:["#6b2f1b","#a45a26","#3d1d14","#d39a3a"][(T+v)%4],s:[1.3,.8,.8]})}});else if(t===11||t===10&&_!==1)S(M,3.4,y=>{for(let v=-1.6;v<1.5;){let T=.05+c()*.07,E=.32+c()*.18;l.box(F.paint,M+v,y,-4.62,T,E,.28,g()),v+=T+.012}});else if(t===5||t===8){l.box(F.metal,M,.1,-4.5,3.2,.06,.5,"#2c3645"),l.box(F.metal,M,.75,-4.5,3.2,.06,.5,"#2c3645");for(let y of[-1.6,1.6])l.box(F.metal,M+y,0,-4.5,.08,1.1,.5,"#2c3645");for(let y=0;y<2;y++)for(let v=0;v<6;v++)if(t===5)l.geo(F.paint,new ln(.12,14,10),M-1.3+v*.52,.28+y*.65,-4.5,{col:"#e0702f"});else{l.rod(F.metal,[M-1.4+v*.52,.27+y*.65,-4.66],[M-1.4+v*.52,.27+y*.65,-4.34],.02,"#cfd4d8",6);for(let T of[-.13,.13])l.cyl(F.paint,M-1.4+v*.52,.27+y*.65-.04,-4.5+T,.1,.1,.08,"#1d232c",{rx:ze/2,seg:12})}if(t===8){l.box(F.wood,M,1.3,-4.95,3.4,1.75,.05,"#6b4029");let y=new Qe(new Sn(3.2,1.6),$y());y.position.set(M,2.18,-4.9),y.userData.keep=1,i.add(y)}else Dp(l,M,1.5,["01","02","03"][_],_)}else if(t===9)Np(l,M,-4.3,h[_*2]),Np(l,M,-4.86,h[_+1],1.35);else{l.box(F.wood,M,1.15,-4.94,3.4,1.5,.06,"#7a4a30"),l.quad(ns(["\u0627\u0644\u062F\u0641\u0627\u0639","\u062E\u0637\u0629 \u0627\u0644\u0644\u0639\u0628","\u0627\u0644\u0647\u062C\u0648\u0645"][_],t===7?"#a8713f":"#234f47","#fff3d4",1024,448),[M-1.6,1.22,-4.9],[M+1.6,1.22,-4.9],[M+1.6,2.58,-4.9],[M-1.6,2.58,-4.9],"#fff",[0,0,1,1]),b(M,3.3);for(let y=0;y<4;y++)l.box(F.paint,M-1.2+y*.7,.94,-4.2,.34,.04+c()*.16,.26,g(),c()*.6)}}for(let[_,M]of[[-6.1,3.9],[6.4,-4.3]])l.cyl(F.plaster,_,0,M,.24,.34,.5,"#c96f45",{seg:18}),l.cyl(F.plaster,_,.46,M,.36,.36,.07,"#f0c98c",{seg:18});if(Pu(i,[],[[-6.1,3.9,1.3,.5],[6.4,-4.3,1.3,.5]],c),l.box(F.cloth,0,0,4.1,1.9,.03,.95,"#1b2f45"),l.box(F.wood,0,-.42,5.2,2.3,.18,.7,"#8a5636"),[0,1,3].includes(t)){l.cyl(F.wood,2.9,0,1.7,.5,.62,.34,"#7a4a30",{seg:24}),l.cyl(F.gloss,2.9,.34,1.7,.5,.5,.03,"#c8893d",{seg:24}),l.cyl(F.gloss,2.9,.37,1.7,.09,.05,.26,"#d6a14c");for(let _=0;_<4;_++)l.cyl(F.gloss,2.9+.28*Yt(_*1.6),.37,1.7+.28*wt(_*1.6),.03,.045,.07,"#fdf6e6",{seg:10})}return l.finish(i),{glow:d,cars:[]}}var Jy,$y=()=>Jy??=new Ke({color:"#b9cbd4",roughness:.05,metalness:.95});function Dp(i,e,t,n,s){i.box(F.wood,e,t,-4.94,2.5,1.25,.07,"#6b4029");let r=Iu["pic"+n]??=new Ke({map:Ct(512,256,(o,a,l)=>{let c=o.createLinearGradient(0,0,0,l);c.addColorStop(0,"#5aa6b8"),c.addColorStop(.65,"#ffd493"),o.fillStyle=c,o.fillRect(0,0,a,l),o.fillStyle="#fff3c4",o.beginPath(),o.arc(a*.7,l*.42,26,0,7),o.fill();for(let[f,d]of[[.5,"#b8745a"],[.66,"#8d4d49"]]){o.fillStyle=d,o.beginPath(),o.moveTo(0,l);for(let u=0;u<=16;u++)o.lineTo(u*a/16,l*(f+.12*wt(u*1.7+f*9+s)));o.lineTo(a,l),o.fill()}o.fillStyle="#3c2b2c";for(let f=0;f<14;f++)o.fillRect(f*38,l*.82-f*37%30,32,l);o.fillStyle="#fff3d4",o.font="bold 46px rim,Arial",o.textAlign="center",o.fillText(n,a/2,l*.95)}),roughness:.6});i.quad(r,[e-1.16,t+.08,-4.9],[e+1.16,t+.08,-4.9],[e+1.16,t+1.17,-4.9],[e-1.16,t+1.17,-4.9],"#fff",[0,0,1,1])}function Ky(i,e,t,n,s,r){let o=new Xi;o.moveTo(-.1,.3),o.lineTo(-.2,.26),o.lineTo(-.17,.1),o.lineTo(-.24,0),o.lineTo(-.23,-.42),o.lineTo(.23,-.42),o.lineTo(.24,0),o.lineTo(.17,.1),o.lineTo(.2,.26),o.lineTo(.1,.3),o.quadraticCurveTo(0,.14,-.1,.3),i.geo(F.cloth,new ys(o,{depth:.07,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:2}),e,t,n,{col:s});let a="n"+r,l=Iu[a]??=new Ke({map:Ct(128,128,c=>{c.clearRect(0,0,128,128),c.fillStyle="#fff",c.strokeStyle="#13243a",c.lineWidth=10,c.font="900 92px Arial",c.textAlign="center",c.textBaseline="middle",c.strokeText(r,64,68),c.fillText(r,64,68)}),transparent:!0,roughness:.8});i.quad(l,[e-.15,t-.24,n+.1],[e+.15,t-.24,n+.1],[e+.15,t+.06,n+.1],[e-.15,t+.06,n+.1],"#fff",[0,0,1,1]),i.rod(F.metal,[e,t+.28,n+.03],[e,t+.4,n],.008,"#c9ced2",4)}function Np(i,e,t,n,s=0){for(let o of[-.52,.52]){i.geo(F.paint,new qi(.33,.022,8,30),e+o,s+.35,t,{col:"#1a1f27"});for(let a=0;a<6;a++){let l=a*ze/6;i.rod(F.metal,[e+o-.31*Yt(l),s+.35-.31*wt(l),t],[e+o+.31*Yt(l),s+.35+.31*wt(l),t],.004,"#ccd2d6",3)}}let r=(o,a,l,c,f=.018)=>i.rod(F.gloss,[e+o,s+a,t],[e+l,s+c,t],f,n);r(-.52,.35,-.16,.78),r(-.16,.78,.36,.8),r(.36,.8,-.05,.34),r(-.05,.34,-.16,.78),r(-.52,.35,-.05,.34),r(.52,.35,.33,.95),i.rod(F.paint,[e+.33,s+.95,t-.24],[e+.33,s+.95,t+.24],.016,Nr),i.box(F.paint,e-.18,s+.86,t,.26,.05,.14,Nr)}var{sin:Us,cos:Rc,PI:Kp,max:Qy,min:Db}=Math,ui=i=>new Le(i),jy={day:{top:"#2f7fc4",mid:"#8cc4e2",low:"#f3e3c4",sun:"#fff3dc",si:3.6,env:.85,hemi:.6,ground:"#d9ab78",fog:"#e9d6b8",m:["#b9a294","#a08373"],exp:1.08},dusk:{top:"#33649f",mid:"#e7a47c",low:"#ffd79a",sun:"#ffcf9c",si:4,env:.95,hemi:.7,ground:"#d79a68",fog:"#f0b98a",m:["#b0798a","#8a5a6b"],exp:1.18},night:{top:"#070f26",mid:"#1b2b52",low:"#5a4a6a",sun:"#ffe6bf",si:1.55,env:.5,hemi:.5,ground:"#2f2b40",fog:"#2a2f4e",m:["#2b3052","#1f2442"],exp:1.02}},e1=i=>{if(i>=19||i<5)return new P(-.62,.78,-.3).normalize();let t=(i-12)*Kp/14;return new P(-Us(t)*.95-.12,Qy(.4,Rc(t)*1.05),.5-.3*Math.abs(Us(t))).normalize()},Cc=class{constructor(e){this.u={top:{value:ui("#000")},mid:{value:ui("#000")},low:{value:ui("#000")},gnd:{value:ui("#000")},sun:{value:new P(0,1,0)},sc:{value:ui("#fff")},cl:{value:.5},st:{value:0},t:{value:0}};let t=new Qt({uniforms:this.u,side:Wt,depthWrite:!1,fog:!1,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w*.99999;}",fragmentShader:`varying vec3 d;uniform vec3 top,mid,low,gnd,sun,sc;uniform float cl,st,t;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){float a=0.,k=.5;for(int i=0;i<5;i++){a+=k*n(p);p=p*2.03+7.;k*=.5;}return a;}
void main(){vec3 v=normalize(d);float y=v.y;vec3 c=mix(low,mid,smoothstep(-.01,.20,y));c=mix(c,top,smoothstep(.12,.72,y));
 float s=max(dot(v,sun),0.);c+=sc*(pow(s,900.)*6.*(1.-st)+pow(s,24.)*.28+pow(s,5.)*.13)*(1.-.8*st);
 if(y>.01){vec2 p=v.xz/(y+.16)*1.2+vec2(t*.006,0.);float q=fb(p),w=fb(p+sun.xz*.16);float a=smoothstep(.62-cl*.38,.92-cl*.24,q)*smoothstep(.01,.2,y);vec3 k=mix(mix(low,vec3(1.),.6),mix(mid,top,.35)*.75,clamp((w-q)*3.+q-.2,0.,1.));k=mix(k,mix(mid,top,.5)*1.3,st);c=mix(c,k,a*(.9-.55*st));}
 if(st>.01&&y>.02){vec2 g=floor(v.xz/(y+.35)*150.);float r=h(g);c+=vec3(.9,.95,1.)*step(.9965,r)*st*(.5+.5*sin(t*2.+r*900.))*smoothstep(.02,.3,y);}
 c=mix(gnd,c,smoothstep(-.03,.0,y));gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`});this.dome=new Qe(new ln(400,48,24),t),this.dome.frustumCulled=!1,this.dome.renderOrder=-10,this.group=new zt,this.group.add(this.dome),e.add(this.group),this.range=[0,1].map(n=>{let s=Nn(71+n*9),r=[330,250][n],o=220,a=[],l=[],c=[],f=p=>{let m=0,x=1;for(let[h,g]of[[3,1],[7,.55],[13,.34],[29,.17],[61,.09]])m+=g*Math.abs(Us(p*h+n*2.3+h*.7))*x;return m};for(let p=0;p<=o;p++){let m=p/o*Kp*2,x=(n?14:27)*f(m)*(.8+.3*Us(m*2+n))+3;a.push(r*Rc(m),-6,r*Us(m),r*Rc(m),x*.55,r*Us(m),r*Rc(m),x,r*Us(m));let h=.86+s()*.22;if(l.push(.98,.98,.98,h,h,h,h*1.06,h*1.04,h),p<o){let g=p*3;c.push(g,g+1,g+3,g+1,g+4,g+3,g+1,g+2,g+4,g+2,g+5,g+4)}}let d=new pt;d.setAttribute("position",new Xe(a,3)),d.setAttribute("color",new Xe(l,3)),d.setIndex(c);let u=new Qe(d,new Cn({vertexColors:!0,side:Mt,fog:!1}));return u.frustumCulled=!1,this.group.add(u),u})}set(e,t){let n=e>=19||e<5,s={...jy[n?"night":e>=16||e<8?"dusk":"day"]},r=this.u,o=[0,.55,.35,.8][t]||0,a=ui(n?"#2a3048":"#a9aeb2"),l=(c,f)=>ui(c).lerp(t===2?ui(n?"#4a3b3c":"#e2b27a"):a,f);return r.top.value=l(s.top,o),r.mid.value=l(s.mid,o*.9),r.low.value=l(s.low,o*.7),r.gnd.value=ui(s.ground),r.sun.value.copy(e1(e)),r.sc.value=ui(s.sun).multiplyScalar(1-o),r.cl.value=[.42,.85,.5,1][t],r.st.value=n?1-o:0,this.range.forEach((c,f)=>{c.material.color.copy(l(s.m[f],o*.8)).lerp(r.low.value,f?.12:.38)}),{...s,night:n,fogC:l(s.fog,o*.7),si:s.si*(n?1:[1,.55,.72,.38][t]),dir:r.sun.value,env:s.env*[1,1.12,1.05,1][t]}}};var{sin:ss,cos:Fs,tan:Qp,atan2:kb,hypot:nm,PI:Qn,max:Ic,min:ls,abs:Fu,floor:$n}=Math,Ou=(i,e=0,t=1)=>ls(t,Ic(e,i)),t1=i=>(i=Ou(i),i*i*(3-2*i)),Br={on:!1,scale:1.1},ht,gt,en,Di,At,Kn,Jn,im,Tn,wn,di,Zt,Ui,Ni,ks,as,Os,Or,rs,Fi,Bs,ta,Lc,Bu,Qo,fi,pi={},ku="",Pc="",n1=0,tn=2,Un=1,mi=1,Li=1,gi,i1=(i,e)=>[(22*i+24*e)/1192,(40*e-13*i)/1192];async function s1(i,e){fi=i,ht=new hc({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance"}),ht.shadowMap.enabled=!0,ht.shadowMap.type=bs,ht.toneMapping=Sr,ht.setClearColor(0,0),await Promise.all([Mp(e),Fp(e.env)]),gt=new Ti,gt.fog=new so("#fff",40,230),en=new $t(26,1,.4,700),Di=new Cc(gt),Bu=new wr(ht),Lc=Bu.fromScene(new dc,.04).texture,Jn=new Po("#fff","#a87",.4),At=new $i("#fff",3),At.castShadow=!0,At.shadow.bias=-4e-4,At.shadow.normalBias=.03,Kn=new $i("#9fc6ff",.5),gt.add(Jn,At,At.target,Kn,Kn.target),im=[0,1].map(s=>{let r=new Lo("#ffe9bd",0,46,.95,.85,1.1);return r.position.set(s?15.6:-15.6,8.2,8.8),r.target.position.set(s?6:-6,0,0),gt.add(r,r.target),r.visible=!1,r}),Tn=new zt,wn=new zt,di=new zt,gt.add(Tn,wn,di),Zt=new Qe(new ln(.121,32,22),new Ke({map:r1(),roughness:.62,envMapIntensity:.8})),Zt.castShadow=!0,wn.add(Zt);let t=Ct(128,128,(s,r)=>{let o=s.createRadialGradient(64,64,2,64,64,63);o.addColorStop(0,"#fff"),o.addColorStop(.35,"#ffffff90"),o.addColorStop(1,"#fff0"),s.fillStyle=o,s.fillRect(0,0,r,r)}),n=new Sn(1,1);n.rotateX(-Qn/2),Ui=new Wn(n,new Cn({map:t,color:"#0a0f1c",transparent:!0,opacity:.62,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}),64),Ui.frustumCulled=!1,Ui.renderOrder=1,di.add(Ui),Ni=new fr(new pt,new ur({map:t,size:1.9,transparent:!0,blending:ws,depthWrite:!1,color:"#ffd28a",fog:!1})),Ni.frustumCulled=!1,di.add(Ni),ks=new Wn(n,new Cn({map:t,color:"#ffb55e",transparent:!0,opacity:.34,blending:ws,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),40),ks.frustumCulled=!1,di.add(ks),as=new Qe(n,new Qt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,uniforms:{e:{value:-1},t:{value:0},col:{value:new Le("#54ffd8")},pw:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform float e,t,pw;uniform vec3 col;float b(float r,float a,float w){float f=fwidth(r)*1.2;return smoothstep(a-w-f,a-w,r)*(1.-smoothstep(a+w,a+w+f,r));}void main(){float r=length(u),g=atan(u.x,u.y)/6.2832+.5;float k=b(r,.62,.028);vec3 c=col;float q=e<0.?0.:b(r,.78,.022)*(g<e?1.:.22);float p=pw*b(r,.92,.03)*(.5+.5*sin(g*50.+t*9.));float glow=.16*(1.-smoothstep(.1,.62,r));c=mix(c,vec3(1.,.72,.25),p/(k+q+p+.001));gl_FragColor=vec4(c,clamp(k*.95+q*.8+p+glow,0.,1.));}"})),as.scale.setScalar(1.75),as.renderOrder=2,di.add(as),o1(),a1(n),fi.addEventListener("webglcontextlost",s=>{s.preventDefault(),Br.on=!1,fi.style.display="none"}),Br.on=!0}var r1=()=>Ct(1024,512,(i,e,t)=>{i.fillStyle="#d9682b",i.fillRect(0,0,e,t);for(let s=0;s<15e3;s++){let r=s*769.13%e,o=(s*331.7+s*s*.013)%t;i.fillStyle=s%2?"#8e35121f":"#ffb06a2e",i.fillRect(r,o,3,3)}i.strokeStyle="#1c1512",i.lineWidth=11;let n=s=>{i.beginPath();for(let r=0;r<=128;r++)i.lineTo(r/128*e,s(r/128));i.stroke()};n(()=>t/2);for(let s of[0,.25,.5,.75,1])s%.5===0&&(i.beginPath(),i.moveTo(s*e,0),i.lineTo(s*e,t),i.stroke());n(s=>t/2+t*.29*Fs(s*4*Qn)),n(s=>t/2-t*.29*Fs(s*4*Qn))});function o1(){let e=new Float32Array(15600),t=()=>Math.random();for(let a=0;a<2600;a++){let l=t()*44-22,c=t()*16,f=t()*36-18;e.set([l,c,f,l,c+.55,f],a*6)}let n=new pt;n.setAttribute("position",new St(e,3)),Os=new ho(n,new Qt({transparent:!0,depthWrite:!1,uniforms:{t:Ns,o:{value:new P}},vertexShader:"uniform float t;uniform vec3 o;varying float a;void main(){vec3 p=position;float top=p.y;p.y=mod(p.y-t*15.,16.);p.x+=(p.y)*.08;a=.32*smoothstep(0.,2.,p.y);gl_Position=projectionMatrix*viewMatrix*vec4(p+vec3(o.x,0.,o.z),1.);}",fragmentShader:"varying float a;void main(){gl_FragColor=vec4(.82,.9,1.,a);}"})),Os.frustumCulled=!1,Os.visible=!1,di.add(Os);let s=420,r=new Float32Array(s*3);for(let a=0;a<s;a++)r.set([t()*40-20,t()*7,t()*34-17],a*3);let o=new pt;o.setAttribute("position",new St(r,3)),Or=new fr(o,new Qt({transparent:!0,depthWrite:!1,blending:ws,uniforms:{t:Ns,o:Os.material.uniforms.o,w:Mc,c:{value:new Le("#ffdca0")},px:{value:1}},vertexShader:"uniform float t,w,px;uniform vec3 o;varying float a;void main(){vec3 p=position;p.x=mod(p.x+20.+t*w*(.25+fract(p.z*7.)*.5)*w,40.)-20.;p.y+=sin(t*.6+p.x)*.3;a=.35+.3*sin(t+p.z*9.);vec4 q=viewMatrix*vec4(p+vec3(o.x,0.,o.z),1.);gl_Position=projectionMatrix*q;gl_PointSize=px*(1.+fract(p.z*3.)*2.);}",fragmentShader:"uniform vec3 c;varying float a;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(c,a*.45*smoothstep(.5,.1,r));}"})),Or.frustumCulled=!1,di.add(Or)}function a1(i){Fi=document.createElement("canvas"),Fi.width=Fi.height=4,Bs=new xs(Fi),Bs.colorSpace=Ut,Bs.generateMipmaps=!1,Bs.minFilter=Kt,rs=new Qe(i,new Qt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,uniforms:{m:{value:Bs},r:Ec},vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D m;uniform vec2 r;void main(){gl_FragColor=texture2D(m,gl_FragCoord.xy/r);if(gl_FragColor.a<.01)discard;}"})),rs.scale.set(44,1,34),rs.position.y=.02,rs.renderOrder=2,rs.visible=!1,di.add(rs)}var l1,c1,gn=[],jp=[{id:8,color:"#ffffff"},{id:12},{id:11},{id:14},{id:9,color:"#ffffff"}],h1=()=>{let i=new Ke({vertexColors:!0,roughness:.9,side:Mt});return i.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aCheer,aSkin,aTint;attribute float aCloth,aHype;`).replace("#include <begin_vertex>","vec3 transformed=mix(position,aCheer,aHype);").replace("#include <color_vertex>",`#include <color_vertex>
vColor.rgb=mix(aSkin,aSkin*aTint,aCloth);`)},i.customProgramCacheKey=()=>"crowd",i},em,Dc=class{constructor(e,t){em??=h1();let n=t?l1??=jp.map(a=>vu(a,"sit")):c1??=jp.map(a=>vu(a,"idle"));this.sets=[];let s=new Lt,r=new P(0,1,0),o=new Le;n.forEach((a,l)=>{let c=e.filter(m=>m.v===l);if(!c.length)return;let f=new pt;for(let m in a.attributes)f.setAttribute(m,a.attributes[m]);let d=new Float32Array(c.length*3),u=new Hi(new Float32Array(c.length),1);u.setUsage($h);let p=new Wn(f,em,c.length);c.forEach((m,x)=>{o.set(m.tint),d.set([o.r,o.g,o.b],x*3)}),f.setAttribute("aTint",new Hi(d,3)),f.setAttribute("aHype",u),f.setAttribute("color",a.attributes.aSkin),p.frustumCulled=!1,p.receiveShadow=!t,p.userData.keep=1,this.sets.push({o:p,L:c,hy:u,h:f}),wn.parent.add(p)}),this.q=s,this.Y=r,this.m=new He,this.v=new P,this.s=new P,this.place()}place(){for(let{o:e,L:t}of this.sets)t.forEach((n,s)=>e.setMatrixAt(s,this.m.compose(this.v.set(n.x,n.y+(n.z||0),n.d),this.q.setFromAxisAngle(this.Y,n.ry),this.s.setScalar(n.s||1.05)))),e.instanceMatrix.needsUpdate=!0}tick(e,t,n){for(let{L:s,hy:r}of this.sets)s.forEach((o,a)=>{let l=e(o);r.array[a]+=(l-r.array[a])*ls(1,t*9)}),r.needsUpdate=!0;n&&this.place()}free(){for(let{o:e,h:t}of this.sets){e.removeFromParent(),e.dispose();for(let n of["aTint","aHype"])t.deleteAttribute(n)}}};function u1(i){let e=[i.zone,i.venue,i.zone==="room"?i.room:i.area,i.zone==="room"||i.venue?0:[i.culture>=16,i.culture>=36,i.culture>=56].join(),i.restored,tn>2].join("|");if(e!==ku){ku=e;for(let f of gn)f.free();gn=[],Xp(Tn);let r=ls(ht.capabilities.maxTextureSize,tn>2?4096:tn>1?3072:2048),o=ls(i.area);pi=i.venue?Jp(Tn,i,r):i.zone==="room"?$p(Tn,i):i.zone==="lane"?Yp(Tn,i,r):qp(Tn,i,r);for(let f of Tn.children.slice())f.isGroup&&f.children.length&&f.position.x&&Fu(Fu(f.position.x)-12.4)<.01&&(f.userData.hoop=1);if(i.venue){let f=0,d=[90,170,420,640][tn],u=pi.seats,p=u.length/d,m=[];for(let x=0;x<d;x++){let h=u[$n((x+.5*ss(x*91.7)*.9+.5)*p)%u.length];m.push({x:h[0],y:h[1]-.02,d:h[2]+.02,ry:h[3],v:[0,1,2,0,4,1,3,0][x*5%8],tint:["#13878a","#c8443a","#f2ead8","#e8b13e","#31507c","#5fae95","#d8d2c4"][(x*7+(x>>3))%7],side:h[0]>4?1:h[0]<-4?0:x%2,ph:x*.618%1,s:.98+.1*(x*.37%1)})}gn.push(new Dc(m,!0))}Pc="";let a=pi.glow;Ni.geometry.dispose(),Ni.geometry=new pt,Ni.geometry.setAttribute("position",new Xe(a.flatMap(f=>f.slice(0,3)),3));let l=new He,c=0;if(i.zone!=="room"&&!i.venue)for(let f of a)f[1]<6&&c<40&&ks.setMatrixAt(c++,l.makeScale(6.5,1,6.5).setPosition(f[0],.03,f[2]+.4));ks.count=c,ks.instanceMatrix.needsUpdate=!0}let t=[i.zone,i.venue,i.hour,i.weather,tn].join("|");if(t===Pc)return;Pc=t;let n=i.venue||i.zone==="room",s=Di.set(i.hour,i.weather);if(Di.group.visible=!n,Tn.visible=!0,Ko.value=n?i.venue||s.night?1:.15:s.night?1:i.hour>=17?.35:0,bc.value=!n&&i.weather===3?1:0,Mc.value=i.weather===2?2.2:1,ht.toneMappingExposure=n?1.02:s.exp,At.shadow.mapSize.setScalar(tn>2?3072:tn>1?2048:1024),At.shadow.map?.dispose(),At.shadow.map=null,At.shadow.radius=2.2,At.castShadow=tn>0,Qo&&(Qo.dispose(),Qo=null),i.venue)gt.environment=Lc,gt.environmentIntensity=.42,gt.background=new Le("#0a1424"),gt.fog.color.set("#0c1829"),gt.fog.near=40,gt.fog.far=95,At.color.set("#fff6e4"),At.intensity=2.9,pi.dir=new P(-.28,1,.3).normalize(),Kn.color.set("#9cc4ff"),Kn.intensity=.7,Jn.color.set("#dce9ff"),Jn.groundColor.set("#8a5f3c"),Jn.intensity=.5;else if(i.zone==="room")gt.environment=Lc,gt.environmentIntensity=.5,gt.background=new Le("#0f1b2a"),gt.fog.near=60,gt.fog.far=200,gt.fog.color.set("#0f1b2a"),At.color.set(s.night?"#ffd9a0":"#fff0d6"),At.intensity=s.night?1.9:2.7,pi.dir=new P(.5,.95,.62).normalize(),Kn.color.set("#ffc98a"),Kn.intensity=.5,Jn.color.set("#fff"),Jn.groundColor.set("#b07a4c"),Jn.intensity=.5;else{gt.background=null;let r=Di.group.parent,o=new Ti;o.add(Di.group),ht.toneMapping=In,Qo=Bu.fromScene(o,.02,1,900).texture,ht.toneMapping=Sr,r.add(Di.group),gt.environment=Qo,gt.environmentIntensity=s.env,gt.fog.color.copy(s.fogC),gt.fog.near=i.weather===2?26:i.weather===3?34:48,gt.fog.far=i.weather===2?120:i.weather===3?160:250,At.color.set(s.sun),At.intensity=s.si,pi.dir=s.dir.clone(),Kn.color.set(s.night?"#7ea6ff":"#a9cdf5"),Kn.intensity=s.night?.55:.35,Jn.color.copy(Di.u.mid.value),Jn.groundColor.set(s.ground),Jn.intensity=s.hemi}for(let r of im){let o=!n&&s.night&&i.zone==="court";r.visible=o,r.intensity=o?42:0}Ni.visible=n?!0:s.night||i.hour>=17,Ni.material.opacity=n?.35:s.night?.8:.3,Ni.material.size=i.venue?2.6:1.9,ks.visible=!n&&s.night,Os.visible=!n&&i.weather===3&&tn>0,Or.visible=!n&&i.weather!==3&&tn>1,Or.material.uniforms.c.value.set(s.night?"#9fc4ff":"#ffdfa6")}var zs=new Map,Vs=0;function f1(i,e){let t=es.key(i),n=e[t]=(e[t]||0)+1,s=t+"#"+n,r=zs.get(s);return r||(r=new es(i),r.root.scale.multiplyScalar(Br.scale),zs.set(s,r),wn.add(r.root)),r.stamp=Vs,r}function d1(){for(let[i,e]of zs)e.stamp!==Vs&&(e.root.visible=!1,(Vs-e.stamp>600||zs.size>34)&&(e.root.removeFromParent(),e.dispose(),zs.delete(i)))}var Ur={t:9,v:new P},jo=!1;var os=new P,Nu=new P;function p1(i,e,t){if(Zt.visible=!!(i||e),!Zt.visible){jo=!1;return}if(Nu.copy(Zt.position),e)e.heldWorld(Zt.position),Ur.v.copy(Zt.position),Ur.t=0,jo=!0;else{Ur.t+=t,os.set(i.x,Ic(.12,i.z),i.y);let o=jo?t1(Ur.t/.14):1;jo&&Ur.v.distanceTo(os)>2.2&&(jo=!1),Zt.position.lerpVectors(Ur.v,os,o)}let n=Zt.position.x-Nu.x,s=Zt.position.z-Nu.z,r=nm(n,s);r>.002&&r<2&&(os.set(s/r,0,-n/r),Zt.rotateOnWorldAxis(os,e?1.5:i&&i.z>.3?-7*t*60*.02/(r*8+.2)*r*8:r*8))}var zb={p:0,yaw:0,t:new P,d:20,f:26};function m1(i,e,t,n){ht&&(n!==tn&&(tn=n,ku="",Pc=""),!(i===Un&&e===mi&&t===Li)&&(Un=i,mi=e,Li=t,ht.setPixelRatio(1),ht.setSize($n(i*t),$n(e*t),!1),Ec.value.set($n(i*t),$n(e*t)),ta?.dispose(),ta=null,en.aspect=i/e))}var g1=.541;function _1(i){Vs++,n1+=i.dt,i.still||(Ns.value=i.t%1e3,Di.u.t.value=i.t%1e3),as.material.uniforms.t.value=i.t,i={zone:"court",venue:!1,...i},u1(i);let e=Un<mi,t=e?38:24,n=Un/i.cam.k/46.6,[s,r]=i1(i.cam.x,i.cam.y+(i.lift??56)),o=Ou(8+n*.8,12,i.zone==="room"?30:27),a=g1,l=s,c=i.ty??1.12,f=r,d=n*(i.zoom||(i.zone==="court"?.87:.92)),u=t;if(i.shot){let E=i.shot;o=E.pitch,a=E.yaw??a,l=E.x,c=E.y,f=E.z,d=E.width,u=E.fov||u}en.fov=u;let p=2*Math.atan(Qp(u*Qn/360)*Un/mi),m=d/2/Qp(p/2),x=o*Qn/180;if(en.position.set(l+ss(a)*Fs(x)*m,c+ss(x)*m,f+Fs(a)*Fs(x)*m),en.up.set(0,1,0),en.lookAt(l,c,f),i.shot?.dx){let E=i.shot.dx*d;en.position.x+=Fs(a)*E,en.position.z-=ss(a)*E}en.near=Ic(.3,m*(i.shot?.near||.08)),en.updateProjectionMatrix(),en.updateMatrixWorld(!0);let h=Un/d;for(let E of Tn.children)if(E.userData.fade){let R=1;if(i.focus){let L=E.position.x+Math.sign(E.position.x)*2.2,B=i.focus.x,D=i.focus.y,k=en.position.x-B,V=en.position.z-D,N=((L-B)*k-D*V)/(k*k+V*V);N>0&&N<.9&&Math.hypot(B+k*N-L,D+V*N)<1.25&&(R=.2)}E.userData.fade(R)}let g=Ou(d*.62+3,6,tn>1?24:19),S=At.shadow.camera;Fu(S.right-g)>.6&&(Object.assign(S,{left:-g,right:g,top:g,bottom:-g,near:1,far:90}),S.updateProjectionMatrix());let b=2*g/At.shadow.mapSize.x*8;At.target.position.set(Math.round(l/b)*b,0,Math.round(f/b)*b),At.position.copy(At.target.position).addScaledVector(pi.dir,42),Kn.target.position.copy(At.target.position),Kn.position.set(l+ss(a+.9)*20,9,f+Fs(a+.9)*20),Os.material.uniforms.o.value.set(l,0,f),Or.material.uniforms.px.value=Li*Ic(1.2,h*.03);let _={},M=new He,y=0,v=null;for(let E of i.people){let R=f1(E,_),L=i.heads?.get(E)??Ep(E.face||0);R.root.visible=!0,R.update(E,i.t,R.fresh===Vs-1?i.dt:0,L),R.fresh=Vs,R.lod(tn>1&&h*1.8>(tn>2?230:330)?0:1),E.has&&(v=R);for(let B of R.meshes)B.name!=="brow"&&B.name!=="lash"&&(B.castShadow=tn>1||B.name!=="eyes");if(y<64){let B=E.z||0,D=1.15+B*.9;Ui.setMatrixAt(y++,M.makeScale(D,1,D).setPosition(E.x,.024,E.y))}E.cupLift!=null&&sm(R,E.cupLift),R.p=E}if(gi&&!i.people.some(E=>E.cupLift!=null)&&(gi.visible=!1),d1(),p1(i.ball,v,i.dt),Zt.visible&&y<64){let E=Zt.position,R=.42+E.y*.12;Ui.setMatrixAt(y++,M.makeScale(R,1,R).setPosition(E.x,.026,E.z))}if(Ui.count=y,Ui.instanceMatrix.needsUpdate=!0,Ui.material.opacity=i.venue?.5:.6,as.visible=!!i.focus,i.focus){as.position.set(i.focus.x,.03,i.focus.y);let E=as.material.uniforms;E.e.value=i.energy??-1,E.pw.value=i.focus.power>0?1:0}if(Tc[0].value=i.net?.[0]||0,Tc[1].value=i.net?.[1]||0,i.venue&&gn[0]){let E=i.event,R=E?i.clock-E.at:9;gn[0].tick(L=>E&&R>L.ph*.4&&R<(E.big?2.6:1.5)+L.ph*.7&&L.side===0==(E.team===0)?.72+.28*ss(i.t*9+L.ph*20):i.hype&&L.ph<i.hype?.5+.3*ss(i.t*6+L.ph*30):0,i.dt)}else if(i.fans){let E=i.fans.length;(!gn[0]||gn[0].n!==E)&&(gn[0]?.free(),gn=E?[Object.assign(new Dc(i.fans.map((R,L)=>({x:R.x,y:0,d:R.y>0?9.5:-8.75,ry:R.y>0?Qn:0,v:[0,1,2,4,1,3][L%6],tint:R.color||["#e9ddc3","#4f8f9c","#c7803c","#7f9c6c"][L%4],i:L,z:0,s:1.08})),!1),{n:E})]:[]),gn[0]?.tick(R=>{let L=i.fans[R.i];return R.z=L.z,L.action==="cheer"?.8+.2*ss(i.t*8+R.i*2):0},i.dt,!0)}else!i.venue&&gn[0]&&(gn[0].free(),gn=[]);for(let E of pi.cars||[]){let R=((i.t*E.v+E.o)%84+84)%84-42;E.g.position.set(R,0,E.z),E.g.rotation.y=E.v<0?Qn:0}pi.led&&!i.still&&(pi.led.offset.x=i.t*.012%1);let T=tn>1&&(i.venue||bc.value>0)&&i.zone==="court";if(Du.value=T?1:0,T){ta??=new un($n(Un*Li*.5),$n(mi*Li*.5),{type:bn}),Ac.value=null;let E=Tn.children.filter(N=>N.userData.hoop),R=[],L=[di,Di.group,...gn.flatMap(N=>N.sets.map(z=>z.o))];for(let N of E)wn.add(N);for(let N of[Tn,...L])R.push([N,N.visible]),N.visible=!1;wn.scale.y=-1,wn.updateMatrixWorld(!0);let B=gt.background,D=At.castShadow,k=gt.fog;gt.background=null,gt.fog=null,ht.shadowMap.autoUpdate=!1,At.castShadow=!1;let V=[];for(let N of zs.values())N.root.visible&&N.level===0&&(V.push(N),N.lod(1));ht.setRenderTarget(ta),ht.clear(),ht.render(gt,en),ht.setRenderTarget(null),wn.scale.y=1,wn.updateMatrixWorld(!0);for(let N of E)Tn.add(N);for(let N of V)N.lod(0);gt.background=B,gt.fog=k,At.castShadow=D,ht.shadowMap.autoUpdate=!0;for(let[N,z]of R)N.visible=z;Ac.value=ta.texture}if(i.under){let E=$n(Un*ls(1,Li)),R=$n(mi*ls(1,Li));(Fi.width!==E||Fi.height!==R)&&(Fi.width=E,Fi.height=R,Bs.dispose());let L=Fi.getContext("2d");L.setTransform(1,0,0,1,0,0),L.clearRect(0,0,E,R),L.scale(E/Un,R/mi),i.under(L),Bs.needsUpdate=!0,rs.visible=!0}else rs.visible=!1;ht.setViewport(0,0,$n(Un*Li),$n(mi*Li)),ht.render(gt,en)}function x1(i,e,t=0){return os.set(i,t,e).project(en),[(os.x+1)/2*Un,(1-os.y)/2*mi]}var tm=new No,v1=new vn(new P(0,1,0),0);function y1(i,e){tm.setFromCamera({x:i/Un*2-1,y:1-e/mi*2},en);let t=tm.ray.intersectPlane(v1,new P);return t?{x:t.x,y:t.z}:null}var S1=i=>{for(let e of zs.values())if(e.p===i&&e.stamp===Vs)return e.C.height*Br.scale*(i.junior?1.02:1)+(i.z||0);return 2+(i.z||0)};function M1(){let i=new zt,e=new Ke({color:"#ffc53d",metalness:1,roughness:.18,envMapIntensity:1.6}),t=[[0,0],[.1,0],[.1,.035],[.05,.05],[.022,.1],[.02,.15],[.05,.17],[.1,.24],[.125,.34],[.13,.42],[.12,.42],[.11,.34],[.08,.25],[0,.2]].map(s=>new oe(...s));i.add(new Qe(new wo(t,40),e));for(let s of[-1,1]){let r=new Qe(new qi(.075,.012,10,28,Qn*1.15),e);r.position.set(s*.13,.33,0),r.rotation.z=s>0?-Qn*.58:Qn*.42,i.add(r)}let n=new Qe(new Xn(.11,.125,.09,28),new Ke({color:"#14253a",roughness:.35}));return n.position.y=-.045,i.add(n),i.scale.setScalar(1.15),i.traverse(s=>{s.castShadow=!0}),wn.add(i),i}function sm(i,e){gi??=M1(),gi.visible=!0;let t=i.J[i.idx.upperarm_l].y;i.root.localToWorld(gi.position.set(0,t-.36+.72*e,.27)),gi.rotation.y=i.root.rotation.y}var is,Fr,Uu,ea=new Map;function b1(i,e,t){if(!Br.on)return!1;if(!is){is=new Ti,is.environment=Lc,is.environmentIntensity=.6,Fr=new Ms(-1,1,1,-1,.1,30),Uu=new $i("#fff0da",2.6),Uu.position.set(-2,4,5);let S=new $i("#8fc0ff",1.1);S.position.set(4,2,-3),is.add(Uu,S)}let n=es.key(e),s=ea.get(n);if(!s&&(s=new es(e),ea.set(n,s),ea.size>14)){let[S,b]=ea.entries().next().value;b.dispose(),ea.delete(S)}let r=i.getTransform(),o=nm(r.a,r.b),a=112,l=142,c=1.36*40,f=ls(fi.width,Math.ceil(a*o)),d=ls(fi.height,Math.ceil(l*o));if(f<4||d<4)return!0;s.pose=null,s.update({...e,x:0,y:0,z:0},t,0,(()=>{let S=e.face??1.57;return Qn/2-S})()),s.lod(d>330?0:1);let u=[s.root];e.cupLift!=null&&(sm(s,e.cupLift),u.push(gi)),e.has&&(s.heldWorld(Zt.position),u.push(Zt),Zt.visible=!0);for(let S of u)is.add(S);let p=118/c,m=-24/c,x=a/2/c;Object.assign(Fr,{left:-x,right:x,top:(p-m)/2,bottom:-(p-m)/2}),Fr.position.set(0,(p+m)/2+1.2,8),Fr.lookAt(0,(p+m)/2,0),Fr.updateProjectionMatrix();let h=ht.toneMappingExposure;ht.toneMappingExposure=1.05,ht.setViewport(0,fi.height-d,f,d),ht.setScissor(0,fi.height-d,f,d),ht.setScissorTest(!0);let g=ht.shadowMap.enabled;return ht.shadowMap.autoUpdate=!1,ht.clear(),ht.render(is,Fr),ht.shadowMap.autoUpdate=!0,ht.setScissorTest(!1),ht.toneMappingExposure=h,ht.setViewport(0,0,fi.width,fi.height),i.drawImage(fi,0,0,f,d,-a/2,-118-(e.z||0)*40,a,l),is.remove(s.root),u.includes(gi)&&(wn.add(gi),gi.visible=!1),u.includes(Zt)&&wn.add(Zt),!0}var T1=()=>({...ht.info.render,prog:ht.info.programs.length});return mm(w1);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
