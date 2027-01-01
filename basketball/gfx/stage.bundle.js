var Stage3D=(()=>{var ih=Object.defineProperty;var Km=Object.getOwnPropertyDescriptor;var Qm=Object.getOwnPropertyNames;var jm=Object.prototype.hasOwnProperty;var e0=(s,e)=>{for(var t in e)ih(s,t,{get:e[t],enumerable:!0})},t0=(s,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of Qm(e))!jm.call(s,i)&&i!==t&&ih(s,i,{get:()=>e[i],enumerable:!(n=Km(e,i))||n.enumerable});return s};var n0=s=>t0(ih({},"__esModule",{value:!0}),s);var vS={};e0(vS,{S:()=>Kr,at:()=>fS,ballSkin:()=>oS,boot:()=>K1,frame:()=>uS,ground:()=>pS,headOf:()=>mS,info:()=>xS,resize:()=>lS,sprite:()=>_S});var gd=0,Jh=1,_d=2;var Ds=1,xd=2,Lr=3,ns=0,zt=1,At=2,Ns=0,Dr=1,Us=2,$h=3,Kh=4,vd=5;var Fs=100,yd=101,Sd=102,Md=103,bd=104,Td=200,wd=201,Ad=202,Ed=203,Qh=204,jh=205,Cd=206,Rd=207,Pd=208,Id=209,Ld=210,Dd=211,Nd=212,Ud=213,Fd=214,nl=0,il=1,sl=2,pr=3,rl=4,ol=5,al=6,ll=7,Ol=0,Od=1,Bd=2,Fn=0,eu=1,tu=2,nu=3,iu=4,su=5,ru=6,Nr=7,Nh="attached",kd="detached",ou=300,Li=301,is=302,Yo=303,Zo=304,Ei=1e3,oi=1001,cl=1002,Nt=1003,Bl=1004;var au=1005;var jt=1006,zd=1007;var Os=1008;var xn=1009,lu=1010,cu=1011,Ur=1012,kl=1013,Kn=1014,vn=1015,Rn=1016,zl=1017,Vl=1018,Bs=1020,hu=35902,uu=35899,fu=1021,du=1022,On=1023,ai=1026,ci=1027,Gl=1028,Hl=1029,ss=1030,Wl=1031;var Xl=1033,Jo=33776,$o=33777,Ko=33778,Qo=33779,ql=35840,Yl=35841,Zl=35842,Jl=35843,$l=36196,Kl=37492,Ql=37496,jl=37488,ec=37489,jo=37490,tc=37491,nc=37808,ic=37809,sc=37810,rc=37811,oc=37812,ac=37813,lc=37814,cc=37815,hc=37816,uc=37817,fc=37818,dc=37819,pc=37820,mc=37821,gc=36492,_c=36494,xc=36495,vc=36283,yc=36284,ea=36285,Sc=36286;var uo=2300,hl=2301,ja=2302,Uh=2303,Fh=2400,Oh=2401,Bh=2402;var Vd=3200,Fr=3201;var ta=0,Gd=1,Di="",Lt="srgb",fo="srgb-linear",po="linear",bt="srgb";var el=7680;var Hd=519,Wd=512,Xd=513,qd=514,pu=515,Yd=516,Zd=517,mu=518,gu=519,Jd=35044,_u=35048;var xu="300 es",Dn=2e3,mr=2001;function i0(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var s0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(s0.Float16Array=Float16Array);function r0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function mo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function $d(){let s=mo("canvas");return s.style.display="block",s}var bf={},gr=null;function vu(...s){let e="THREE."+s.shift();gr?gr("log",e,...s):console.log(e,...s)}function Kd(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ge(...s){s=Kd(s);let e="THREE."+s.shift();if(gr)gr("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function qe(...s){s=Kd(s);let e="THREE."+s.shift();if(gr)gr("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Nn(...s){let e=s.join(" ");e in bf||(bf[e]=!0,Ge(...s))}function Qd(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var jd={[nl]:nl,[sl]:al,[rl]:rl,[pr]:ol,[il]:il,[al]:sl,[ll]:ll,[ol]:pr},li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var tl=Math.PI/180,go=180/Math.PI;function ks(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[s&255]+an[s>>8&255]+an[s>>16&255]+an[s>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function at(s,e,t){return Math.max(e,Math.min(t,s))}function o0(s,e){return(s%e+e)%e}function sh(s,e,t){return(1-t)*s+t*e}function Mc(s){return Math.pow(2,Math.floor(Math.log2(s)))}function yu(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function a0(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=yu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function l0(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=yu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var he=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ut=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],p=n[i+3],f=r[o+0],d=r[o+1],m=r[o+2],v=r[o+3];if(p!==v||l!==f||c!==d||u!==m){let h=l*f+c*d+u*m+p*v;h<0&&(f=-f,d=-d,m=-m,v=-v,h=-h);let g=1-a;if(h<.9995){let M=Math.acos(h),S=Math.sin(M);g=Math.sin(g*M)/S,a=Math.sin(a*M)/S,l=l*g+f*a,c=c*g+d*a,u=u*g+m*a,p=p*g+v*a}else{l=l*g+f*a,c=c*g+d*a,u=u*g+m*a,p=p*g+v*a;let M=1/Math.sqrt(l*l+c*c+u*u+p*p);l*=M,c*=M,u*=M,p*=M}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],p=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+u*p+l*d-c*f,e[t+1]=l*m+u*f+c*p-a*d,e[t+2]=c*m+u*d+a*f-l*p,e[t+3]=u*m-a*p-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),p=a(r/2),f=l(n/2),d=l(i/2),m=l(r/2);switch(o){case"XYZ":this._x=f*u*p+c*d*m,this._y=c*d*p-f*u*m,this._z=c*u*m+f*d*p,this._w=c*u*p-f*d*m;break;case"YXZ":this._x=f*u*p+c*d*m,this._y=c*d*p-f*u*m,this._z=c*u*m-f*d*p,this._w=c*u*p+f*d*m;break;case"ZXY":this._x=f*u*p-c*d*m,this._y=c*d*p+f*u*m,this._z=c*u*m+f*d*p,this._w=c*u*p-f*d*m;break;case"ZYX":this._x=f*u*p-c*d*m,this._y=c*d*p+f*u*m,this._z=c*u*m-f*d*p,this._w=c*u*p+f*d*m;break;case"YZX":this._x=f*u*p+c*d*m,this._y=c*d*p+f*u*m,this._z=c*u*m-f*d*p,this._w=c*u*p-f*d*m;break;case"XZY":this._x=f*u*p-c*d*m,this._y=c*d*p-f*u*m,this._z=c*u*m+f*d*p,this._w=c*u*p+f*d*m;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],p=t[10],f=n+a+p;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>a&&n>p){let d=2*Math.sqrt(1+n-a-p);this._w=(u-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(a>p){let d=2*Math.sqrt(1+a-n-p);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+p-n-a);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-r*i),p=2*(r*n-o*t);return this.x=t+l*c+o*p-a*u,this.y=n+l*u+a*c-r*p,this.z=i+l*p+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return rh.copy(this).projectOnVector(e),this.sub(rh)}reflect(e){return this.sub(rh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rh=new P,Tf=new Ut,$e=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],p=n[7],f=n[2],d=n[5],m=n[8],v=i[0],h=i[3],g=i[6],M=i[1],S=i[4],_=i[7],T=i[2],y=i[5],x=i[8];return r[0]=o*v+a*M+l*T,r[3]=o*h+a*S+l*y,r[6]=o*g+a*_+l*x,r[1]=c*v+u*M+p*T,r[4]=c*h+u*S+p*y,r[7]=c*g+u*_+p*x,r[2]=f*v+d*M+m*T,r[5]=f*h+d*S+m*y,r[8]=f*g+d*_+m*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],p=u*o-a*c,f=a*l-u*r,d=c*r-o*l,m=t*p+n*f+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=p*v,e[1]=(i*c-u*n)*v,e[2]=(a*n-i*o)*v,e[3]=f*v,e[4]=(u*t-i*l)*v,e[5]=(i*r-a*t)*v,e[6]=d*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Nn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(oh.makeScale(e,t)),this}rotate(e){return Nn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(oh.makeRotation(-e)),this}translate(e,t){return Nn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(oh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},oh=new $e,wf=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Af=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function c0(){let s={enabled:!0,workingColorSpace:fo,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===bt&&(i.r=Ai(i.r),i.g=Ai(i.g),i.b=Ai(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===bt&&(i.r=dr(i.r),i.g=dr(i.g),i.b=dr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Di?po:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[fo]:{primaries:e,whitePoint:n,transfer:po,toXYZ:wf,fromXYZ:Af,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:e,whitePoint:n,transfer:bt,toXYZ:wf,fromXYZ:Af,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}}),s}var dt=c0();function Ai(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function dr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var js,ul=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{js===void 0&&(js=mo("canvas")),js.width=e.width,js.height=e.height;let i=js.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=js}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=mo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ai(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ai(t[n]/255)*255):t[n]=Ai(t[n]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},h0=0,_r=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:h0++}),this.uuid=ks(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(ah(i[o].image)):r.push(ah(i[o]))}else r=ah(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function ah(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ul.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}var u0=0,lh=new P,qt=class s extends li{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=oi,i=oi,r=jt,o=Os,a=On,l=xn,c=s.DEFAULT_ANISOTROPY,u=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=ks(),this.name="",this.source=new _r(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lh).x}get height(){return this.source.getSize(lh).y}get depth(){return this.source.getSize(lh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ou)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ei:e.x=e.x-Math.floor(e.x);break;case oi:e.x=e.x<0?0:1;break;case cl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ei:e.y=e.y-Math.floor(e.y);break;case oi:e.y=e.y<0?0:1;break;case cl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};qt.DEFAULT_IMAGE=null;qt.DEFAULT_MAPPING=ou;qt.DEFAULT_ANISOTROPY=1;var _t=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=at(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],u=l[4],p=l[8],f=l[1],d=l[5],m=l[9],v=l[2],h=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(p-v)<.01&&Math.abs(m-h)<.01){if(Math.abs(u+f)<.1&&Math.abs(p+v)<.1&&Math.abs(m+h)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,_=(d+1)/2,T=(g+1)/2,y=(u+f)/4,x=(p+v)/4,b=(m+h)/4;return S>_&&S>T?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=y/n,r=x/n):_>T?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=y/i,r=b/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=x/r,i=b/r),this.set(n,i,r,t),this}let M=Math.sqrt((h-m)*(h-m)+(p-v)*(p-v)+(f-u)*(f-u));return Math.abs(M)<.001&&(M=1),this.x=(h-m)/M,this.y=(p-v)/M,this.z=(f-u)/M,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fl=class extends li{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new qt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new _r(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends fl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},_o=class extends qt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var dl=class extends qt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var He=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,o,a,l,c,u,p,f,d,m,v,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,u,p,f,d,m,v,h)}set(e,t,n,i,r,o,a,l,c,u,p,f,d,m,v,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=p,g[14]=f,g[3]=d,g[7]=m,g[11]=v,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/er.setFromMatrixColumn(e,0).length(),r=1/er.setFromMatrixColumn(e,1).length(),o=1/er.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*p,m=a*u,v=a*p;t[0]=l*u,t[4]=-l*p,t[8]=c,t[1]=d+m*c,t[5]=f-v*c,t[9]=-a*l,t[2]=v-f*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*p,m=c*u,v=c*p;t[0]=f+v*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*p,t[5]=o*u,t[9]=-a,t[2]=d*a-m,t[6]=v+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*p,m=c*u,v=c*p;t[0]=f-v*a,t[4]=-o*p,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*u,t[9]=v-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*p,m=a*u,v=a*p;t[0]=l*u,t[4]=m*c-d,t[8]=f*c+v,t[1]=l*p,t[5]=v*c+f,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,m=a*l,v=a*c;t[0]=l*u,t[4]=v-f*p,t[8]=m*p+d,t[1]=p,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*p+m,t[10]=f-v*p}else if(e.order==="XZY"){let f=o*l,d=o*c,m=a*l,v=a*c;t[0]=l*u,t[4]=-p,t[8]=c*u,t[1]=f*p+v,t[5]=o*u,t[9]=d*p-m,t[2]=m*p-d,t[6]=a*u,t[10]=v*p+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(f0,e,d0)}lookAt(e,t,n){let i=this.elements;return bn.subVectors(e,t),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Hi.crossVectors(n,bn),Hi.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Hi.crossVectors(n,bn)),Hi.normalize(),_a.crossVectors(bn,Hi),i[0]=Hi.x,i[4]=_a.x,i[8]=bn.x,i[1]=Hi.y,i[5]=_a.y,i[9]=bn.y,i[2]=Hi.z,i[6]=_a.z,i[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],p=n[5],f=n[9],d=n[13],m=n[2],v=n[6],h=n[10],g=n[14],M=n[3],S=n[7],_=n[11],T=n[15],y=i[0],x=i[4],b=i[8],w=i[12],A=i[1],I=i[5],D=i[9],L=i[13],F=i[2],V=i[6],O=i[10],z=i[14],G=i[3],q=i[7],J=i[11],se=i[15];return r[0]=o*y+a*A+l*F+c*G,r[4]=o*x+a*I+l*V+c*q,r[8]=o*b+a*D+l*O+c*J,r[12]=o*w+a*L+l*z+c*se,r[1]=u*y+p*A+f*F+d*G,r[5]=u*x+p*I+f*V+d*q,r[9]=u*b+p*D+f*O+d*J,r[13]=u*w+p*L+f*z+d*se,r[2]=m*y+v*A+h*F+g*G,r[6]=m*x+v*I+h*V+g*q,r[10]=m*b+v*D+h*O+g*J,r[14]=m*w+v*L+h*z+g*se,r[3]=M*y+S*A+_*F+T*G,r[7]=M*x+S*I+_*V+T*q,r[11]=M*b+S*D+_*O+T*J,r[15]=M*w+S*L+_*z+T*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],p=e[6],f=e[10],d=e[14],m=e[3],v=e[7],h=e[11],g=e[15],M=l*d-c*f,S=a*d-c*p,_=a*f-l*p,T=o*d-c*u,y=o*f-l*u,x=o*p-a*u;return t*(v*M-h*S+g*_)-n*(m*M-h*T+g*y)+i*(m*S-v*T+g*x)-r*(m*_-v*y+h*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+i*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],p=e[9],f=e[10],d=e[11],m=e[12],v=e[13],h=e[14],g=e[15],M=t*a-n*o,S=t*l-i*o,_=t*c-r*o,T=n*l-i*a,y=n*c-r*a,x=i*c-r*l,b=u*v-p*m,w=u*h-f*m,A=u*g-d*m,I=p*h-f*v,D=p*g-d*v,L=f*g-d*h,F=M*L-S*D+_*I+T*A-y*w+x*b;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/F;return e[0]=(a*L-l*D+c*I)*V,e[1]=(i*D-n*L-r*I)*V,e[2]=(v*x-h*y+g*T)*V,e[3]=(f*y-p*x-d*T)*V,e[4]=(l*A-o*L-c*w)*V,e[5]=(t*L-i*A+r*w)*V,e[6]=(h*_-m*x-g*S)*V,e[7]=(u*x-f*_+d*S)*V,e[8]=(o*D-a*A+c*b)*V,e[9]=(n*A-t*D-r*b)*V,e[10]=(m*y-v*_+g*M)*V,e[11]=(p*_-u*y-d*M)*V,e[12]=(a*w-o*I-l*b)*V,e[13]=(t*I-n*w+i*b)*V,e[14]=(v*S-m*T-h*M)*V,e[15]=(u*T-p*S+f*M)*V,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,p=a+a,f=r*c,d=r*u,m=r*p,v=o*u,h=o*p,g=a*p,M=l*c,S=l*u,_=l*p,T=n.x,y=n.y,x=n.z;return i[0]=(1-(v+g))*T,i[1]=(d+_)*T,i[2]=(m-S)*T,i[3]=0,i[4]=(d-_)*y,i[5]=(1-(f+g))*y,i[6]=(h+M)*y,i[7]=0,i[8]=(m+S)*x,i[9]=(h-M)*x,i[10]=(1-(f+v))*x,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=er.set(i[0],i[1],i[2]).length(),a=er.set(i[4],i[5],i[6]).length(),l=er.set(i[8],i[9],i[10]).length();r<0&&(o=-o),Hn.copy(this);let c=1/o,u=1/a,p=1/l;return Hn.elements[0]*=c,Hn.elements[1]*=c,Hn.elements[2]*=c,Hn.elements[4]*=u,Hn.elements[5]*=u,Hn.elements[6]*=u,Hn.elements[8]*=p,Hn.elements[9]*=p,Hn.elements[10]*=p,t.setFromRotationMatrix(Hn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,i,r,o,a=Dn,l=!1){let c=this.elements,u=2*r/(t-e),p=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),m,v;if(l)m=r/(o-r),v=o*r/(o-r);else if(a===Dn)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===mr)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=p,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Dn,l=!1){let c=this.elements,u=2/(t-e),p=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),m,v;if(l)m=1/(o-r),v=o/(o-r);else if(a===Dn)m=-2/(o-r),v=-(o+r)/(o-r);else if(a===mr)m=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=p,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},er=new P,Hn=new He,f0=new P(0,0,0),d0=new P(1,1,1),Hi=new P,_a=new P,bn=new P,Ef=new He,Cf=new Ut,cn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],p=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-at(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ef.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ef,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cf.setFromEuler(this),this.setFromQuaternion(Cf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cn.DEFAULT_ORDER="XYZ";var xr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},p0=0,Rf=new P,tr=new Ut,Si=new He,xa=new P,jr=new P,m0=new P,g0=new Ut,Pf=new P(1,0,0),If=new P(0,1,0),Lf=new P(0,0,1),Df={type:"added"},_0={type:"removed"},nr={type:"childadded",child:null},ch={type:"childremoved",child:null},hh=!0,uh=!0,kt=class s extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=ks(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new P,t=new cn,n=new Ut,i=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new He},normalMatrix:{value:new $e}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=hh,this.matrixWorldAutoUpdate=uh,this.matrixWorldNeedsUpdate=!1,this.layers=new xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return tr.setFromAxisAngle(e,t),this.quaternion.multiply(tr),this}rotateOnWorldAxis(e,t){return tr.setFromAxisAngle(e,t),this.quaternion.premultiply(tr),this}rotateX(e){return this.rotateOnAxis(Pf,e)}rotateY(e){return this.rotateOnAxis(If,e)}rotateZ(e){return this.rotateOnAxis(Lf,e)}translateOnAxis(e,t){return Rf.copy(e).applyQuaternion(this.quaternion),this.position.add(Rf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Pf,e)}translateY(e){return this.translateOnAxis(If,e)}translateZ(e){return this.translateOnAxis(Lf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xa.copy(e):xa.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(jr,xa,this.up):Si.lookAt(xa,jr,this.up),this.quaternion.setFromRotationMatrix(Si),i&&(Si.extractRotation(i.matrixWorld),tr.setFromRotationMatrix(Si),this.quaternion.premultiply(tr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Df),nr.child=e,this.dispatchEvent(nr),nr.child=null):qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_0),ch.child=e,this.dispatchEvent(ch),ch.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Si.multiply(e.parent.matrixWorld)),e.applyMatrix4(Si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Df),nr.child=e,this.dispatchEvent(nr),nr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,e,m0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,g0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let p=l[c];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),p=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),p.length>0&&(n.shapes=p),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Nn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Nn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Nn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),uh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Nn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),uh=e}};kt.DEFAULT_UP=new P(0,1,0);var Wt=class extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},x0={type:"move"},vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let h=t.getJointPose(v,n),g=this._getHandJoint(c,v);h!==null&&(g.matrix.fromArray(h.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=h.radius),g.visible=h!==null}let u=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],f=u.position.distanceTo(p.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(x0)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Wt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ep={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},Ss={h:0,s:0,l:0};function fh(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Fe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=dt.workingColorSpace){if(e=o0(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=fh(o,r,e+1/3),this.g=fh(o,r,e),this.b=fh(o,r,e-1/3)}return dt.colorSpaceToWorking(this,i),this}setStyle(e,t=Lt){function n(r){r!==void 0&&parseFloat(r)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){let n=ep[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ai(e.r),this.g=Ai(e.g),this.b=Ai(e.b),this}copyLinearToSRGB(e){return this.r=dr(e.r),this.g=dr(e.g),this.b=dr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return dt.workingToColorSpace(ln.copy(this),e),Math.round(at(ln.r*255,0,255))*65536+Math.round(at(ln.g*255,0,255))*256+Math.round(at(ln.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(ln.copy(this),t);let n=ln.r,i=ln.g,r=ln.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let p=o-a;switch(c=u<=.5?p/(o+a):p/(2-o-a),o){case n:l=(i-r)/p+(i<r?6:0);break;case i:l=(r-n)/p+2;break;case r:l=(n-i)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=Lt){dt.workingToColorSpace(ln.copy(this),e);let t=ln.r,n=ln.g,i=ln.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Wn),this.setHSL(Wn.h+e,Wn.s+t,Wn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Wn),e.getHSL(Ss),Wn.s===0&&(Wn.h=Ss.h),Ss.s===0&&(Ss.h=Wn.h);let n=sh(Wn.h,Ss.h,t),i=sh(Wn.s,Ss.s,t),r=sh(Wn.l,Ss.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new Fe;Fe.NAMES=ep;var xo=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Fe(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ci=class extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Xn=new P,Mi=new P,dh=new P,bi=new P,ir=new P,sr=new P,Nf=new P,ph=new P,mh=new P,gh=new P,_h=new _t,xh=new _t,vh=new _t,yr=class s{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Xn.subVectors(e,t),i.cross(Xn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Xn.subVectors(i,t),Mi.subVectors(n,t),dh.subVectors(e,t);let o=Xn.dot(Xn),a=Xn.dot(Mi),l=Xn.dot(dh),c=Mi.dot(Mi),u=Mi.dot(dh),p=o*c-a*a;if(p===0)return r.set(0,0,0),null;let f=1/p,d=(c*l-a*u)*f,m=(o*u-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,bi.x),l.addScaledVector(o,bi.y),l.addScaledVector(a,bi.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return _h.setScalar(0),xh.setScalar(0),vh.setScalar(0),_h.fromBufferAttribute(e,t),xh.fromBufferAttribute(e,n),vh.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(_h,r.x),o.addScaledVector(xh,r.y),o.addScaledVector(vh,r.z),o}static isFrontFacing(e,t,n,i){return Xn.subVectors(n,t),Mi.subVectors(e,t),Xn.cross(Mi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xn.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),Xn.cross(Mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;ir.subVectors(i,n),sr.subVectors(r,n),ph.subVectors(e,n);let l=ir.dot(ph),c=sr.dot(ph);if(l<=0&&c<=0)return t.copy(n);mh.subVectors(e,i);let u=ir.dot(mh),p=sr.dot(mh);if(u>=0&&p<=u)return t.copy(i);let f=l*p-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(ir,o);gh.subVectors(e,r);let d=ir.dot(gh),m=sr.dot(gh);if(m>=0&&d<=m)return t.copy(r);let v=d*c-l*m;if(v<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(sr,a);let h=u*m-d*p;if(h<=0&&p-u>=0&&d-m>=0)return Nf.subVectors(r,i),a=(p-u)/(p-u+(d-m)),t.copy(i).addScaledVector(Nf,a);let g=1/(h+v+f);return o=v*g,a=f*g,t.copy(n).addScaledVector(ir,o).addScaledVector(sr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Yn=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,qn):qn.fromBufferAttribute(r,o),qn.applyMatrix4(e.matrixWorld),this.expandByPoint(qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),va.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),va.copy(n.boundingBox)),va.applyMatrix4(e.matrixWorld),this.union(va)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,qn),qn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(eo),ya.subVectors(this.max,eo),rr.subVectors(e.a,eo),or.subVectors(e.b,eo),ar.subVectors(e.c,eo),!yh(v0,rr,or,ar,ya)))return!1;Wi.subVectors(or,rr),Xi.subVectors(ar,or),Ms.subVectors(rr,ar);let t=[0,-Wi.z,Wi.y,0,-Xi.z,Xi.y,0,-Ms.z,Ms.y,Wi.z,0,-Wi.x,Xi.z,0,-Xi.x,Ms.z,0,-Ms.x,-Wi.y,Wi.x,0,-Xi.y,Xi.x,0,-Ms.y,Ms.x,0];return yh(t,rr,or,ar,ya)?(Sa.crossVectors(Wi,Xi),t=[Sa.x,Sa.y,Sa.z],yh(t,rr,or,ar,ya)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ti=[new P,new P,new P,new P,new P,new P,new P,new P],qn=new P,va=new Yn,rr=new P,or=new P,ar=new P,Wi=new P,Xi=new P,Ms=new P,eo=new P,ya=new P,Sa=new P,bs=new P,v0=[1,0,0,0,1,0,0,0,1];function yh(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){bs.fromArray(s,r);let a=i.x*Math.abs(bs.x)+i.y*Math.abs(bs.y)+i.z*Math.abs(bs.z),l=e.dot(bs),c=t.dot(bs),u=n.dot(bs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Ht=new P,Ma=new he,y0=0,vt=class extends li{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:y0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Jd,this.updateRanges=[],this.gpuType=vn,this.version=0,this._normalizationScale=e!==void 0?yu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ma.fromBufferAttribute(this,t),Ma.applyMatrix3(e),this.setXY(t,Ma.x,Ma.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):a0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):l0(e,this.array)}};var vo=class extends vt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var yo=class extends vt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ke=class extends vt{constructor(e,t,n){super(new Float32Array(e),t,n)}},S0=new Yn,to=new P,Sh=new P,hn=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):S0.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;to.subVectors(e,this.center);let t=to.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(to,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(to.copy(e.center).add(Sh)),this.expandByPoint(to.copy(e.center).sub(Sh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},M0=0,Ln=new He,Mh=new kt,lr=new P,Tn=new Yn,no=new Yn,si=new P,ba=new P,Ta=new P,pt=class s extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=ks(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(i0(e)?yo:vo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ln.makeRotationFromQuaternion(e),this.applyMatrix4(Ln),this}rotateX(e){return Ln.makeRotationX(e),this.applyMatrix4(Ln),this}rotateY(e){return Ln.makeRotationY(e),this.applyMatrix4(Ln),this}rotateZ(e){return Ln.makeRotationZ(e),this.applyMatrix4(Ln),this}translate(e,t,n){return Ln.makeTranslation(e,t,n),this.applyMatrix4(Ln),this}scale(e,t,n){return Ln.makeScale(e,t,n),this.applyMatrix4(Ln),this}lookAt(e){return Mh.lookAt(e),Mh.updateMatrix(),this.applyMatrix4(Mh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lr).negate(),this.translate(lr.x,lr.y,lr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ke(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(ba.addVectors(this.boundingBox.min,Tn.min),Ta.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(ba),this.boundingBox.expandByPoint(Ta)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];no.setFromBufferAttribute(a),this.morphTargetsRelative?(ba.addVectors(Tn.min,no.min),Ta.addVectors(Tn.max,no.max),Tn.expandByPoint(ba),Tn.expandByPoint(Ta)):(Tn.expandByPoint(no.min),Tn.expandByPoint(no.max))}Tn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)si.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(si));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)si.fromBufferAttribute(a,c),l&&(lr.fromBufferAttribute(e,c),si.add(lr)),i=Math.max(i,n.distanceToSquared(si))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new vt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let w=0;w<n.count;w++)a[w]=new P,l[w]=new P;let u=new P,p=new P,f=new P,d=new he,m=new he,v=new he,h=new P,g=new P;function M(w,A,I){c[w]=c[A]=c[I]=1,u.fromBufferAttribute(n,w),p.fromBufferAttribute(n,A),f.fromBufferAttribute(n,I),d.fromBufferAttribute(r,w),m.fromBufferAttribute(r,A),v.fromBufferAttribute(r,I),p.sub(u),f.sub(u),m.sub(d),v.sub(d);let D=1/(m.x*v.y-v.x*m.y);isFinite(D)&&(h.copy(p).multiplyScalar(v.y).addScaledVector(f,-m.y).multiplyScalar(D),g.copy(f).multiplyScalar(m.x).addScaledVector(p,-v.x).multiplyScalar(D),a[w].add(h),a[A].add(h),a[I].add(h),l[w].add(g),l[A].add(g),l[I].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let w=0,A=S.length;w<A;++w){let I=S[w],D=I.start,L=I.count;for(let F=D,V=Math.min(e.count,D+L);F<V;F+=3)M(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let _=new P,T=new P,y=new P,x=new P;function b(w){y.fromBufferAttribute(i,w),x.copy(y);let A=a[w];_.copy(A),_.sub(y.multiplyScalar(y.dot(A))).normalize(),_.lengthSq()===0&&(Math.abs(x.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(x,_).normalize()),T.crossVectors(x,A);let D=T.dot(l[w])<0?-1:1;o.setXYZW(w,_.x,_.y,_.z,D)}for(let w=0,A=n.count;w<A;++w)c[w]&&b(w);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new vt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new P,r=new P,o=new P,a=new P,l=new P,c=new P,u=new P,p=new P;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),v=e.getX(f+1),h=e.getX(f+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,h),u.subVectors(o,r),p.subVectors(i,r),u.cross(p),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,h),a.add(u),l.add(u),c.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(h,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),p.subVectors(i,r),u.cross(p),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)si.fromBufferAttribute(e,t),si.normalize(),e.setXYZ(t,si.x,si.y,si.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,p=a.normalized,f=new c.constructor(l.length*u),d=0,m=0;for(let v=0,h=l.length;v<h;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*u;for(let g=0;g<u;g++)f[m++]=c[d++]}return new vt(f,u,p)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,p=c.length;u<p;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let p=0,f=c.length;p<f;p++){let d=c[p];u.push(d.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],p=r[c];for(let f=0,d=p.length;f<d;f++)u.push(p[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let p=o[c];this.addGroup(p.start,p.count,p.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var bh=new P,b0=new P,T0=new $e,wn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=bh.subVectors(n,t).cross(b0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(bh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||T0.getNormalMatrix(e),i=this.coplanarPoint(bh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},w0=0,Zn=class extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=ks(),this.name="",this.type="Material",this.blending=Dr,this.side=ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qh,this.blendDst=jh,this.blendEquation=Fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=el,this.stencilZFail=el,this.stencilZPass=el,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Fe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new wn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new he().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new he().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var wi=new P,Th=new P,wa=new P,Aa=new P,Yi=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wi.copy(this.origin).addScaledVector(this.direction,t),wi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Th.copy(e).add(t).multiplyScalar(.5),wa.copy(t).sub(e).normalize(),Aa.copy(this.origin).sub(Th);let r=e.distanceTo(t)*.5,o=-this.direction.dot(wa),a=Aa.dot(this.direction),l=-Aa.dot(wa),c=Aa.lengthSq(),u=Math.abs(1-o*o),p,f,d,m;if(u>0)if(p=o*l-a,f=o*a-l,m=r*u,p>=0)if(f>=-m)if(f<=m){let v=1/u;p*=v,f*=v,d=p*(p+o*f+2*a)+f*(o*p+f+2*l)+c}else f=r,p=Math.max(0,-(o*f+a)),d=-p*p+f*(f+2*l)+c;else f=-r,p=Math.max(0,-(o*f+a)),d=-p*p+f*(f+2*l)+c;else f<=-m?(p=Math.max(0,-(-o*r+a)),f=p>0?-r:Math.min(Math.max(-r,-l),r),d=-p*p+f*(f+2*l)+c):f<=m?(p=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(p=Math.max(0,-(o*r+a)),f=p>0?r:Math.min(Math.max(-r,-l),r),d=-p*p+f*(f+2*l)+c);else f=o>0?-r:r,p=Math.max(0,-(o*f+a)),d=-p*p+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),i&&i.copy(Th).addScaledVector(wa,f),d}intersectSphere(e,t){if(e.radius<0)return null;wi.subVectors(e.center,this.origin);let n=wi.dot(this.direction),i=wi.dot(wi)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),p>=0?(a=(e.min.z-f.z)*p,l=(e.max.z-f.z)*p):(a=(e.max.z-f.z)*p,l=(e.min.z-f.z)*p),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,wi)!==null}intersectTriangle(e,t,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,p=e.x-o.x,f=e.y-o.y,d=e.z-o.z,m=t.x-o.x,v=t.y-o.y,h=t.z-o.z,g=n.x-o.x,M=n.y-o.y,S=n.z-o.z,_=Math.abs(l),T=Math.abs(c),y=Math.abs(u),x,b,w,A,I,D,L,F,V,O,z,G;if(_>=T&&_>=y?(w=l,D=p,V=m,G=g,l>=0?(x=c,b=u,A=f,I=d,L=v,F=h,O=M,z=S):(x=u,b=c,A=d,I=f,L=h,F=v,O=S,z=M)):T>=y?(w=c,D=f,V=v,G=M,c>=0?(x=u,b=l,A=d,I=p,L=h,F=m,O=S,z=g):(x=l,b=u,A=p,I=d,L=m,F=h,O=g,z=S)):(w=u,D=d,V=h,G=S,u>=0?(x=l,b=c,A=p,I=f,L=m,F=v,O=g,z=M):(x=c,b=l,A=f,I=p,L=v,F=m,O=M,z=g)),w===0)return null;let q=x/w,J=b/w,se=1/w,de=A-q*D,Pe=I-J*D,Y=L-q*V,pe=F-J*V,Ee=O-q*G,ze=z-J*G,xe=Ee*pe-ze*Y,Be=de*ze-Pe*Ee,ut=Y*Pe-pe*de;if(i){if(xe<0||Be<0||ut<0)return null}else if((xe<0||Be<0||ut<0)&&(xe>0||Be>0||ut>0))return null;let Ce=xe+Be+ut;if(Ce===0)return null;let tt=se*(xe*D+Be*V+ut*G);return(Ce>0?tt<0:tt>0)?null:this.at(tt/Ce,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_n=class extends Zn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=Ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Uf=new He,Ts=new Yi,Ea=new hn,Ff=new P,Ca=new P,Ra=new P,Pa=new P,Of=new P,Bf=new P,kf=new P,Ia=new he,La=new he,Da=new he,wh=new _t,Na=new _t,zf=new P,Ua=new P,it=class extends kt{constructor(e=new pt,t=new _n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],o=i.morphAttributes[e],a=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Na.setScalar(0);for(let c=0,u=o.length;c<u;c++){let p=l[c];p!==0&&(wh.fromBufferAttribute(o[c],t),a?Na.addScaledVector(wh,p):Na.addScaledVector(wh.sub(n),p))}n.add(Na)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(r),Ts.copy(e.ray).recast(e.near),!(Ea.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(Ea,Ff)===null||Ts.origin.distanceToSquared(Ff)>(e.far-e.near)**2))&&(Uf.copy(r).invert(),Ts.copy(e.ray).applyMatrix4(Uf),!(n.boundingBox!==null&&Ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ts)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,p=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let h=f[m],g=o[h.materialIndex],M=Math.max(h.start,d.start),S=Math.min(a.count,Math.min(h.start+h.count,d.start+d.count));for(let _=M,T=S;_<T;_+=3){let y=a.getX(_),x=a.getX(_+1),b=a.getX(_+2);i=Fa(this,g,e,n,c,u,p,y,x,b),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=h.materialIndex,t.push(i))}}else{let m=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let h=m,g=v;h<g;h+=3){let M=a.getX(h),S=a.getX(h+1),_=a.getX(h+2);i=Fa(this,o,e,n,c,u,p,M,S,_),i&&(i.faceIndex=Math.floor(h/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let h=f[m],g=o[h.materialIndex],M=Math.max(h.start,d.start),S=Math.min(l.count,Math.min(h.start+h.count,d.start+d.count));for(let _=M,T=S;_<T;_+=3){let y=_,x=_+1,b=_+2;i=Fa(this,g,e,n,c,u,p,y,x,b),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=h.materialIndex,t.push(i))}}else{let m=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let h=m,g=v;h<g;h+=3){let M=h,S=h+1,_=h+2;i=Fa(this,o,e,n,c,u,p,M,S,_),i&&(i.faceIndex=Math.floor(h/3),t.push(i))}}}};function A0(s,e,t,n,i,r,o,a){let l;if(e.side===zt?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===ns,a),l===null)return null;Ua.copy(a),Ua.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Ua);return c<t.near||c>t.far?null:{distance:c,point:Ua.clone(),object:s}}function Fa(s,e,t,n,i,r,o,a,l,c){s.getVertexAttribute("position",a,Ca),s.getVertexAttribute("position",l,Ra),s.getVertexAttribute("position",c,Pa);let u=A0(s,e,t,n,Ca,Ra,Pa,zf);if(u){let p=new P;yr.getBarycoord(zf,Ca,Ra,Pa,p),i&&(s.getVertexAttribute("uv",a,Ia),s.getVertexAttribute("uv",l,La),s.getVertexAttribute("uv",c,Da),u.uv=new he().addScaledVector(Ia,p.x).addScaledVector(La,p.y).addScaledVector(Da,p.z)),r&&(s.getVertexAttribute("uv1",a,Ia),s.getVertexAttribute("uv1",l,La),s.getVertexAttribute("uv1",c,Da),u.uv1=new he().addScaledVector(Ia,p.x).addScaledVector(La,p.y).addScaledVector(Da,p.z)),o&&(s.getVertexAttribute("normal",a,Of),s.getVertexAttribute("normal",l,Bf),s.getVertexAttribute("normal",c,kf),u.normal=new P().addScaledVector(Of,p.x).addScaledVector(Bf,p.y).addScaledVector(kf,p.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new P,materialIndex:0};yr.getNormal(Ca,Ra,Pa,f.normal),u.face=f,u.barycoord=p}return u}var io=new _t,Vf=new _t,Gf=new _t,Hf=new _t,so=new _t,Oa=new P,Ah=new hn,Wf=new He,Eh=new Yi,Es=class extends it{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Nh,this.bindMatrix=new He,this.bindMatrixInverse=new He,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Yn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Oa),this.boundingBox.expandByPoint(Oa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new hn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Oa),this.boundingSphere.expandByPoint(Oa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ah.copy(this.boundingSphere),Ah.applyMatrix4(i),e.ray.intersectsSphere(Ah)!==!1&&(Wf.copy(i).invert(),Eh.copy(e.ray).applyMatrix4(Wf),!(this.boundingBox!==null&&Eh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Eh)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(so.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,so),n.x=so.x,n.y=so.y,n.z=so.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new _t,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Nh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===kd?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ge("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Vf.fromBufferAttribute(i.attributes.skinIndex,e),Gf.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(io.copy(t),t.set(0,0,0,0)):(io.set(t.x,t.y,t.z,1),t.set(0,0,0)),io.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Gf.getComponent(r);if(o!==0){let a=Vf.getComponent(r);Hf.copy(io).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(Hf,o)}}return t.isVector4&&(t.w=io.w),t.applyMatrix4(this.bindMatrixInverse)}},Sr=class extends kt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Mr=class extends qt{constructor(e=null,t=1,n=1,i,r,o,a,l,c=Nt,u=Nt,p,f){super(null,o,a,l,c,u,i,r,p,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Xf=new He,E0=new He,So=class s{constructor(e=[],t=[]){this.uuid=ks(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ge("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new He)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new He;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:E0;Xf.multiplyMatrices(a,t[r]),Xf.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Mr(t,e,e,On,vn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(Ge("Skeleton: No bone found with UUID:",r),o=new Sr),this.bones.push(o),this.boneInverses.push(new He().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Zi=class extends vt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},cr=new He,qf=new He,Ba=[],Yf=new Yn,C0=new He,ro=new it,oo=new hn,Jn=class extends it{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Zi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,C0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Yn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cr),Yf.copy(e.boundingBox).applyMatrix4(cr),this.boundingBox.union(Yf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new hn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cr),oo.copy(e.boundingSphere).applyMatrix4(cr),this.boundingSphere.union(oo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(ro.geometry=this.geometry,ro.material=this.material,ro.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oo.copy(this.boundingSphere),oo.applyMatrix4(n),e.ray.intersectsSphere(oo)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,cr),qf.multiplyMatrices(n,cr),ro.matrixWorld=qf,ro.raycast(e,Ba);for(let o=0,a=Ba.length;o<a;o++){let l=Ba[o];l.instanceId=r,l.object=this,t.push(l)}Ba.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Zi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Mr(new Float32Array(i*this.count),i,this.count,Gl,vn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ws=new hn,R0=new he(.5,.5),ka=new P,Ji=class{constructor(e=new wn,t=new wn,n=new wn,i=new wn,r=new wn,o=new wn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Dn,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],p=r[5],f=r[6],d=r[7],m=r[8],v=r[9],h=r[10],g=r[11],M=r[12],S=r[13],_=r[14],T=r[15];if(i[0].setComponents(c-o,d-u,g-m,T-M).normalize(),i[1].setComponents(c+o,d+u,g+m,T+M).normalize(),i[2].setComponents(c+a,d+p,g+v,T+S).normalize(),i[3].setComponents(c-a,d-p,g-v,T-S).normalize(),n)i[4].setComponents(l,f,h,_).normalize(),i[5].setComponents(c-l,d-f,g-h,T-_).normalize();else if(i[4].setComponents(c-l,d-f,g-h,T-_).normalize(),t===Dn)i[5].setComponents(c+l,d+f,g+h,T+_).normalize();else if(t===mr)i[5].setComponents(l,f,h,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(e){ws.center.set(0,0,0);let t=R0.distanceTo(e.center);return ws.radius=.7071067811865476+t,ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(ka.x=i.normal.x>0?e.max.x:e.min.x,ka.y=i.normal.y>0?e.max.y:e.min.y,ka.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ka)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Zf=new He,pl=class s{constructor(){this.coordinateSystem=Dn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];Zf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Ji),n[i].setFromProjectionMatrix(Zf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Ji),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var br=class extends Zn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ml=new P,gl=new P,Jf=new He,ao=new Yi,za=new hn,Ch=new P,$f=new P,_l=class extends kt{constructor(e=new pt,t=new br){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)ml.fromBufferAttribute(t,i-1),gl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=ml.distanceTo(gl);e.setAttribute("lineDistance",new ke(n,1))}else Ge("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),za.copy(n.boundingSphere),za.applyMatrix4(i),za.radius+=r,e.ray.intersectsSphere(za)===!1)return;Jf.copy(i).invert(),ao.copy(e.ray).applyMatrix4(Jf);let a=r/i.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let v=d,h=m-1;v<h;v+=c){let g=u.getX(v),M=u.getX(v+1),S=Va(this,e,ao,l,g,M,v);S&&t.push(S)}if(this.isLineLoop){let v=u.getX(m-1),h=u.getX(d),g=Va(this,e,ao,l,v,h,m-1);g&&t.push(g)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let v=d,h=m-1;v<h;v+=c){let g=Va(this,e,ao,l,v,v+1,v);g&&t.push(g)}if(this.isLineLoop){let v=Va(this,e,ao,l,m-1,d,m-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Va(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(ml.fromBufferAttribute(a,i),gl.fromBufferAttribute(a,r),t.distanceSqToSegment(ml,gl,Ch,$f)>n)return;Ch.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Ch);if(!(c<e.near||c>e.far))return{distance:c,point:$f.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var Kf=new P,Qf=new P,Cs=class extends _l{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Kf.fromBufferAttribute(t,i),Qf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Kf.distanceTo(Qf);e.setAttribute("lineDistance",new ke(n,1))}else Ge("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Tr=class extends Zn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},jf=new He,kh=new Yi,Ga=new hn,Ha=new P,wr=class extends kt{constructor(e=new pt,t=new Tr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ga.copy(n.boundingSphere),Ga.applyMatrix4(i),Ga.radius+=r,e.ray.intersectsSphere(Ga)===!1)return;jf.copy(i).invert(),kh.copy(e.ray).applyMatrix4(jf);let a=r/i.getMaxScaleOnAxis(),l=a*a,c=n.index,p=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,v=d;m<v;m++){let h=c.getX(m);Ha.fromBufferAttribute(p,h),ed(Ha,h,l,i,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(p.count,o.start+o.count);for(let m=f,v=d;m<v;m++)Ha.fromBufferAttribute(p,m),ed(Ha,m,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ed(s,e,t,n,i,r,o){let a=kh.distanceSqToPoint(s);if(a<t){let l=new P;kh.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Mo=class extends qt{constructor(e=[],t=Li,n,i,r,o,a,l,c,u){super(e,t,n,i,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ri=class extends qt{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Pi=class extends qt{constructor(e,t,n=Kn,i,r,o,a=Nt,l=Nt,c,u=ai,p=1){if(u!==ai&&u!==ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:p};super(f,i,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _r(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},bo=class extends Pi{constructor(e,t=Kn,n=Li,i,r,o=Nt,a=Nt,l,c=ai){let u={width:e,height:e,depth:1},p=[u,u,u,u,u,u];super(e,e,t,n,i,r,o,a,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},To=class extends qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Un=class s extends pt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],p=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ke(c,3)),this.setAttribute("normal",new ke(u,3)),this.setAttribute("uv",new ke(p,2));function m(v,h,g,M,S,_,T,y,x,b,w){let A=_/x,I=T/b,D=_/2,L=T/2,F=y/2,V=x+1,O=b+1,z=0,G=0,q=new P;for(let J=0;J<O;J++){let se=J*I-L;for(let de=0;de<V;de++){let Pe=de*A-D;q[v]=Pe*M,q[h]=se*S,q[g]=F,c.push(q.x,q.y,q.z),q[v]=0,q[h]=0,q[g]=y>0?1:-1,u.push(q.x,q.y,q.z),p.push(de/x),p.push(1-J/b),z+=1}}for(let J=0;J<b;J++)for(let se=0;se<x;se++){let de=f+se+V*J,Pe=f+se+V*(J+1),Y=f+(se+1)+V*(J+1),pe=f+(se+1)+V*J;l.push(de,Pe,pe),l.push(Pe,Y,pe),G+=6}a.addGroup(d,G,w),d+=G,f+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ar=class s extends pt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new P,u=new he;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let p=0,f=3;p<=t;p++,f+=3){let d=n+p/t*i;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,l.push(u.x,u.y)}for(let p=1;p<=t;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new ke(o,3)),this.setAttribute("normal",new ke(a,3)),this.setAttribute("uv",new ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},$n=class s extends pt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],p=[],f=[],d=[],m=0,v=[],h=n/2,g=0;M(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new ke(p,3)),this.setAttribute("normal",new ke(f,3)),this.setAttribute("uv",new ke(d,2));function M(){let _=new P,T=new P,y=0,x=(t-e)/n;for(let b=0;b<=r;b++){let w=[],A=b/r,I=A*(t-e)+e;for(let D=0;D<=i;D++){let L=D/i,F=L*l+a,V=Math.sin(F),O=Math.cos(F);T.x=I*V,T.y=-A*n+h,T.z=I*O,p.push(T.x,T.y,T.z),_.set(V,x,O).normalize(),f.push(_.x,_.y,_.z),d.push(L,1-A),w.push(m++)}v.push(w)}for(let b=0;b<i;b++)for(let w=0;w<r;w++){let A=v[w][b],I=v[w+1][b],D=v[w+1][b+1],L=v[w][b+1];(e>0||w!==0)&&(u.push(A,I,L),y+=3),(t>0||w!==r-1)&&(u.push(I,D,L),y+=3)}c.addGroup(g,y,0),g+=y}function S(_){let T=m,y=new he,x=new P,b=0,w=_===!0?e:t,A=_===!0?1:-1;for(let D=1;D<=i;D++)p.push(0,h*A,0),f.push(0,A,0),d.push(.5,.5),m++;let I=m;for(let D=0;D<=i;D++){let F=D/i*l+a,V=Math.cos(F),O=Math.sin(F);x.x=w*O,x.y=h*A,x.z=w*V,p.push(x.x,x.y,x.z),f.push(0,A,0),y.x=V*.5+.5,y.y=O*.5*A+.5,d.push(y.x,y.y),m++}for(let D=0;D<i;D++){let L=T+D,F=I+D;_===!0?u.push(F,F+1,L):u.push(F+1,F,L),b+=3}c.addGroup(g,b,_===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},wo=class s extends $n{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},xl=class s extends pt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),c(n),u(),this.setAttribute("position",new ke(r,3)),this.setAttribute("normal",new ke(r.slice(),3)),this.setAttribute("uv",new ke(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let S=new P,_=new P,T=new P;for(let y=0;y<t.length;y+=3)d(t[y+0],S),d(t[y+1],_),d(t[y+2],T),l(S,_,T,M)}function l(M,S,_,T){let y=T+1,x=[];for(let b=0;b<=y;b++){x[b]=[];let w=M.clone().lerp(_,b/y),A=S.clone().lerp(_,b/y),I=y-b;for(let D=0;D<=I;D++)D===0&&b===y?x[b][D]=w:x[b][D]=w.clone().lerp(A,D/I)}for(let b=0;b<y;b++)for(let w=0;w<2*(y-b)-1;w++){let A=Math.floor(w/2);w%2===0?(f(x[b][A+1]),f(x[b+1][A]),f(x[b][A])):(f(x[b][A+1]),f(x[b+1][A+1]),f(x[b+1][A]))}}function c(M){let S=new P;for(let _=0;_<r.length;_+=3)S.x=r[_+0],S.y=r[_+1],S.z=r[_+2],S.normalize().multiplyScalar(M),r[_+0]=S.x,r[_+1]=S.y,r[_+2]=S.z}function u(){let M=new P;for(let S=0;S<r.length;S+=3){M.x=r[S+0],M.y=r[S+1],M.z=r[S+2];let _=h(M)/2/Math.PI+.5,T=g(M)/Math.PI+.5;o.push(_,1-T)}m(),p()}function p(){for(let M=0;M<o.length;M+=6){let S=o[M+0],_=o[M+2],T=o[M+4],y=Math.max(S,_,T),x=Math.min(S,_,T);y>.9&&x<.1&&(S<.2&&(o[M+0]+=1),_<.2&&(o[M+2]+=1),T<.2&&(o[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function d(M,S){let _=M*3;S.x=e[_+0],S.y=e[_+1],S.z=e[_+2]}function m(){let M=new P,S=new P,_=new P,T=new P,y=new he,x=new he,b=new he;for(let w=0,A=0;w<r.length;w+=9,A+=6){M.set(r[w+0],r[w+1],r[w+2]),S.set(r[w+3],r[w+4],r[w+5]),_.set(r[w+6],r[w+7],r[w+8]),y.set(o[A+0],o[A+1]),x.set(o[A+2],o[A+3]),b.set(o[A+4],o[A+5]),T.copy(M).add(S).add(_).divideScalar(3);let I=h(T);v(y,A+0,M,I),v(x,A+2,S,I),v(b,A+4,_,I)}}function v(M,S,_,T){T<0&&M.x===1&&(o[S]=M.x-1),_.x===0&&_.z===0&&(o[S]=T/2/Math.PI+.5)}function h(M){return Math.atan2(M.z,-M.x)}function g(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}};var Wa=new P,Xa=new P,Rh=new P,qa=new yr,Ao=class extends pt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(tl*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],u=["a","b","c"],p=new Array(3),f=new Map,d=[];for(let m=0;m<l;m+=3){o?(c[0]=o.getX(m),c[1]=o.getX(m+1),c[2]=o.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:v,b:h,c:g}=qa;if(v.fromBufferAttribute(a,c[0]),h.fromBufferAttribute(a,c[1]),g.fromBufferAttribute(a,c[2]),qa.getNormal(Rh),p[0]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,p[1]=`${Math.round(h.x*i)},${Math.round(h.y*i)},${Math.round(h.z*i)}`,p[2]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,!(p[0]===p[1]||p[1]===p[2]||p[2]===p[0]))for(let M=0;M<3;M++){let S=(M+1)%3,_=p[M],T=p[S],y=qa[u[M]],x=qa[u[S]],b=`${_}_${T}`,w=`${T}_${_}`,A=f.get(w);A?(Rh.dot(A.normal)<=r&&(d.push(y.x,y.y,y.z),d.push(x.x,x.y,x.z)),f.set(w,null)):f.has(b)||f.set(b,{index0:c[M],index1:c[S],normal:Rh.clone()})}}for(let m of f.values())if(m){let{index0:v,index1:h}=m;Wa.fromBufferAttribute(a,v),Xa.fromBufferAttribute(a,h),d.push(Wa.x,Wa.y,Wa.z),d.push(Xa.x,Xa.y,Xa.z)}this.setAttribute("position",new ke(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},An=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ge("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let u=n[i],f=n[i+1]-u,d=(o-u)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new he:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,i=[],r=[],o=[],a=new P,l=new He;for(let d=0;d<=e;d++){let m=d/e;i[d]=this.getTangentAt(m,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),p=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),p<=c&&(c=p,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(at(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(at(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],d*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Er=class extends An{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new he){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),p=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*p+this.aX,c=f*p+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},vl=class extends Er{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Su(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,p){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+p)+(l-a)/p;f*=u,d*=u,i(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var td=new P,nd=new P,Ph=new Su,Ih=new Su,Lh=new Su,Cr=class extends An{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new P){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%r]:(nd.subVectors(i[0],i[1]).add(i[0]),c=nd);let p=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(td.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=td),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(p),d),v=Math.pow(p.distanceToSquared(f),d),h=Math.pow(f.distanceToSquared(u),d);v<1e-4&&(v=1),m<1e-4&&(m=v),h<1e-4&&(h=v),Ph.initNonuniformCatmullRom(c.x,p.x,f.x,u.x,m,v,h),Ih.initNonuniformCatmullRom(c.y,p.y,f.y,u.y,m,v,h),Lh.initNonuniformCatmullRom(c.z,p.z,f.z,u.z,m,v,h)}else this.curveType==="catmullrom"&&(Ph.initCatmullRom(c.x,p.x,f.x,u.x,this.tension),Ih.initCatmullRom(c.y,p.y,f.y,u.y,this.tension),Lh.initCatmullRom(c.z,p.z,f.z,u.z,this.tension));return n.set(Ph.calc(l),Ih.calc(l),Lh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new P().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function id(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function P0(s,e){let t=1-s;return t*t*e}function I0(s,e){return 2*(1-s)*s*e}function L0(s,e){return s*s*e}function co(s,e,t,n){return P0(s,e)+I0(s,t)+L0(s,n)}function D0(s,e){let t=1-s;return t*t*t*e}function N0(s,e){let t=1-s;return 3*t*t*s*e}function U0(s,e){return 3*(1-s)*s*s*e}function F0(s,e){return s*s*s*e}function ho(s,e,t,n,i){return D0(s,e)+N0(s,t)+U0(s,n)+F0(s,i)}var Eo=class extends An{constructor(e=new he,t=new he,n=new he,i=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new he){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ho(e,i.x,r.x,o.x,a.x),ho(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},yl=class extends An{constructor(e=new P,t=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new P){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ho(e,i.x,r.x,o.x,a.x),ho(e,i.y,r.y,o.y,a.y),ho(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Co=class extends An{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sl=class extends An{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ro=class extends An{constructor(e=new he,t=new he,n=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new he){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(co(e,i.x,r.x,o.x),co(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Po=class extends An{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(co(e,i.x,r.x,o.x),co(e,i.y,r.y,o.y),co(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Io=class extends An{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],p=i[o>i.length-3?i.length-1:o+2];return n.set(id(a,l.x,c.x,u.x,p.x),id(a,l.y,c.y,u.y,p.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new he().fromArray(i))}return this}},Ml=Object.freeze({__proto__:null,ArcCurve:vl,CatmullRomCurve3:Cr,CubicBezierCurve:Eo,CubicBezierCurve3:yl,EllipseCurve:Er,LineCurve:Co,LineCurve3:Sl,QuadraticBezierCurve:Ro,QuadraticBezierCurve3:Po,SplineCurve:Io}),bl=class extends An{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ml[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Ml[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Lo=class extends bl{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Co(this.currentPoint.clone(),new he(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Ro(this.currentPoint.clone(),new he(e,t),new he(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new Eo(this.currentPoint.clone(),new he(e,t),new he(n,i),new he(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Io(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){let c=new Er(e,t,n,i,r,o,a,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},$i=class extends Lo{constructor(e){super(e),this.uuid=ks(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Lo().fromJSON(i))}return this}};function O0(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=tp(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=G0(s,e,r,t)),s.length>80*t){a=s[0],l=s[1];let u=a,p=l;for(let f=t;f<i;f+=t){let d=s[f],m=s[f+1];d<a&&(a=d),m<l&&(l=m),d>u&&(u=d),m>p&&(p=m)}c=Math.max(u-a,p-l),c=c!==0?32767/c:0}return Do(r,o,t,a,l,c,0),o}function tp(s,e,t,n,i){let r;if(i===j0(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=sd(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=sd(o/n|0,s[o],s[o+1],r);return r&&Rr(r,r.next)&&(Uo(r),r=r.next),r}function Rs(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Rr(t,t.next)||Dt(t.prev,t,t.next)===0)){if(Uo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Do(s,e,t,n,i,r,o){if(!s)return;!o&&r&&Y0(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?k0(s,n,i,r):B0(s)){e.push(l.i,s.i,c.i),Uo(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=z0(Rs(s),e),Do(s,e,t,n,i,r,2)):o===2&&V0(s,e,t,n,i,r):Do(Rs(s),e,t,n,i,r,1);break}}}function B0(s){let e=s.prev,t=s,n=s.next;if(Dt(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(i,r,o),p=Math.min(a,l,c),f=Math.max(i,r,o),d=Math.max(a,l,c),m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=f&&m.y>=p&&m.y<=d&&lo(i,a,r,l,o,c,m.x,m.y)&&Dt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function k0(s,e,t,n){let i=s.prev,r=s,o=s.next;if(Dt(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,u=i.y,p=r.y,f=o.y,d=Math.min(a,l,c),m=Math.min(u,p,f),v=Math.max(a,l,c),h=Math.max(u,p,f),g=zh(d,m,e,t,n),M=zh(v,h,e,t,n),S=s.prevZ,_=s.nextZ;for(;S&&S.z>=g&&_&&_.z<=M;){if(S.x>=d&&S.x<=v&&S.y>=m&&S.y<=h&&S!==i&&S!==o&&lo(a,u,l,p,c,f,S.x,S.y)&&Dt(S.prev,S,S.next)>=0||(S=S.prevZ,_.x>=d&&_.x<=v&&_.y>=m&&_.y<=h&&_!==i&&_!==o&&lo(a,u,l,p,c,f,_.x,_.y)&&Dt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;S&&S.z>=g;){if(S.x>=d&&S.x<=v&&S.y>=m&&S.y<=h&&S!==i&&S!==o&&lo(a,u,l,p,c,f,S.x,S.y)&&Dt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;_&&_.z<=M;){if(_.x>=d&&_.x<=v&&_.y>=m&&_.y<=h&&_!==i&&_!==o&&lo(a,u,l,p,c,f,_.x,_.y)&&Dt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function z0(s,e){let t=s;do{let n=t.prev,i=t.next.next;!Rr(n,i)&&ip(n,t,t.next,i)&&No(n,i)&&No(i,n)&&(e.push(n.i,t.i,i.i),Uo(t),Uo(t.next),t=s=i),t=t.next}while(t!==s);return Rs(t)}function V0(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&$0(o,a)){let l=sp(o,a);o=Rs(o,o.next),l=Rs(l,l.next),Do(o,e,t,n,i,r,0),Do(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function G0(s,e,t,n){let i=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=tp(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(J0(c))}i.sort(H0);for(let r=0;r<i.length;r++)t=W0(i[r],t);return t}function H0(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function W0(s,e){let t=X0(s,e);if(!t)return e;let n=sp(t,s);return Rs(n,n.next),Rs(t,t.next)}function X0(s,e){let t=e,n=s.x,i=s.y,r=-1/0,o;if(Rr(s,t))return t;do{if(Rr(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let p=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=n&&p>r&&(r=p,o=t.x<t.next.x?t:t.next,p===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&np(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let p=Math.abs(i-t.y)/(n-t.x);No(t,s)&&(p<u||p===u&&(t.x>o.x||t.x===o.x&&q0(o,t)))&&(o=t,u=p)}t=t.next}while(t!==a);return o}function q0(s,e){return Dt(s.prev,s,e.prev)<0&&Dt(e.next,s,s.next)<0}function Y0(s,e,t,n){let i=s;do i.z===0&&(i.z=zh(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Z0(i)}function Z0(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function zh(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function J0(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function np(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function lo(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&np(s,e,t,n,i,r,o,a)}function $0(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!K0(s,e)&&(No(s,e)&&No(e,s)&&Q0(s,e)&&(Dt(s.prev,s,e.prev)||Dt(s,e.prev,e))||Rr(s,e)&&Dt(s.prev,s,s.next)>0&&Dt(e.prev,e,e.next)>0)}function Dt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Rr(s,e){return s.x===e.x&&s.y===e.y}function ip(s,e,t,n){let i=Za(Dt(s,e,t)),r=Za(Dt(s,e,n)),o=Za(Dt(t,n,s)),a=Za(Dt(t,n,e));return!!(i!==r&&o!==a||i===0&&Ya(s,t,e)||r===0&&Ya(s,n,e)||o===0&&Ya(t,s,n)||a===0&&Ya(t,e,n))}function Ya(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Za(s){return s>0?1:s<0?-1:0}function K0(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&ip(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function No(s,e){return Dt(s.prev,s,s.next)<0?Dt(s,e,s.next)>=0&&Dt(s,s.prev,e)>=0:Dt(s,e,s.prev)<0||Dt(s,s.next,e)<0}function Q0(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function sp(s,e){let t=Vh(s.i,s.x,s.y),n=Vh(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function sd(s,e,t,n){let i=Vh(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Uo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Vh(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function j0(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Gh=class{static triangulate(e,t,n=2){return O0(e,t,n)}},As=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];rd(e),od(n,e);let o=e.length;t.forEach(rd);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,od(n,t[l]);let a=Gh.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function rd(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function od(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var Ps=class s extends pt{constructor(e=new $i([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new ke(i,3)),this.setAttribute("uv",new ke(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,h=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:eg,S,_=!1,T,y,x,b;if(g){S=g.getSpacedPoints(u),_=!0,f=!1;let te=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(u,te),y=new P,x=new P,b=new P}f||(h=0,d=0,m=0,v=0);let w=a.extractPoints(c),A=w.shape,I=w.holes;!As.isClockWise(A)&&(A=A.reverse());for(let te=0,ce=I.length;te<ce;te++){let $=I[te];As.isClockWise($)&&(I[te]=$.reverse())}function L(te){let $=10000000000000001e-36,ie=te[0];for(let re=1;re<=te.length;re++){let Re=re%te.length,Ie=te[Re],nt=Ie.x-ie.x,ge=Ie.y-ie.y,Qe=nt*nt+ge*ge,U=Math.max(Math.abs(Ie.x),Math.abs(Ie.y),Math.abs(ie.x),Math.abs(ie.y)),gt=$*U*U;if(Qe<=gt){te.splice(Re,1),re--;continue}ie=Ie}}L(A),I.forEach(L);let F=I.length,V=A;for(let te=0;te<F;te++){let ce=I[te];A=A.concat(ce)}function O(te,ce,$){return ce||qe("ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(ce,$)}let z=A.length;function G(te,ce,$){let ie,re,Re,Ie=te.x-ce.x,nt=te.y-ce.y,ge=$.x-te.x,Qe=$.y-te.y,U=Ie*Ie+nt*nt,gt=Ie*Qe-nt*ge;if(Math.abs(gt)>Number.EPSILON){let Ze=Math.sqrt(U),St=Math.sqrt(ge*ge+Qe*Qe),fe=ce.x-nt/Ze,Ot=ce.y+Ie/Ze,Xe=$.x-Qe/St,Ke=$.y+ge/St,R=((Xe-fe)*Qe-(Ke-Ot)*ge)/(Ie*Qe-nt*ge);ie=fe+Ie*R-te.x,re=Ot+nt*R-te.y;let E=ie*ie+re*re;if(E<=2)return new he(ie,re);Re=Math.sqrt(E/2)}else{let Ze=!1;Ie>Number.EPSILON?ge>Number.EPSILON&&(Ze=!0):Ie<-Number.EPSILON?ge<-Number.EPSILON&&(Ze=!0):Math.sign(nt)===Math.sign(Qe)&&(Ze=!0),Ze?(ie=-nt,re=Ie,Re=Math.sqrt(U)):(ie=Ie,re=nt,Re=Math.sqrt(U/2))}return new he(ie/Re,re/Re)}let q=[];for(let te=0,ce=V.length,$=ce-1,ie=te+1;te<ce;te++,$++,ie++)$===ce&&($=0),ie===ce&&(ie=0),q[te]=G(V[te],V[$],V[ie]);let J=[],se,de=q.concat();for(let te=0,ce=F;te<ce;te++){let $=I[te];se=[];for(let ie=0,re=$.length,Re=re-1,Ie=ie+1;ie<re;ie++,Re++,Ie++)Re===re&&(Re=0),Ie===re&&(Ie=0),se[ie]=G($[ie],$[Re],$[Ie]);J.push(se),de=de.concat(se)}let Pe;if(h===0)Pe=As.triangulateShape(V,I);else{let te=[],ce=[];for(let $=0;$<h;$++){let ie=$/h,re=d*Math.cos(ie*Math.PI/2),Re=m*Math.sin(ie*Math.PI/2)+v;for(let Ie=0,nt=V.length;Ie<nt;Ie++){let ge=O(V[Ie],q[Ie],Re);Be(ge.x,ge.y,-re),ie===0&&te.push(ge)}for(let Ie=0,nt=F;Ie<nt;Ie++){let ge=I[Ie];se=J[Ie];let Qe=[];for(let U=0,gt=ge.length;U<gt;U++){let Ze=O(ge[U],se[U],Re);Be(Ze.x,Ze.y,-re),ie===0&&Qe.push(Ze)}ie===0&&ce.push(Qe)}}Pe=As.triangulateShape(te,ce)}let Y=Pe.length,pe=m+v;for(let te=0;te<z;te++){let ce=f?O(A[te],de[te],pe):A[te];_?(x.copy(T.normals[0]).multiplyScalar(ce.x),y.copy(T.binormals[0]).multiplyScalar(ce.y),b.copy(S[0]).add(x).add(y),Be(b.x,b.y,b.z)):Be(ce.x,ce.y,0)}for(let te=1;te<=u;te++)for(let ce=0;ce<z;ce++){let $=f?O(A[ce],de[ce],pe):A[ce];_?(x.copy(T.normals[te]).multiplyScalar($.x),y.copy(T.binormals[te]).multiplyScalar($.y),b.copy(S[te]).add(x).add(y),Be(b.x,b.y,b.z)):Be($.x,$.y,p/u*te)}for(let te=h-1;te>=0;te--){let ce=te/h,$=d*Math.cos(ce*Math.PI/2),ie=m*Math.sin(ce*Math.PI/2)+v;for(let re=0,Re=V.length;re<Re;re++){let Ie=O(V[re],q[re],ie);Be(Ie.x,Ie.y,p+$)}for(let re=0,Re=I.length;re<Re;re++){let Ie=I[re];se=J[re];for(let nt=0,ge=Ie.length;nt<ge;nt++){let Qe=O(Ie[nt],se[nt],ie);_?Be(Qe.x,Qe.y+S[u-1].y,S[u-1].x+$):Be(Qe.x,Qe.y,p+$)}}}Ee(),ze();function Ee(){let te=i.length/3;if(f){let ce=0,$=z*ce;for(let ie=0;ie<Y;ie++){let re=Pe[ie];ut(re[2]+$,re[1]+$,re[0]+$)}ce=u+h*2,$=z*ce;for(let ie=0;ie<Y;ie++){let re=Pe[ie];ut(re[0]+$,re[1]+$,re[2]+$)}}else{for(let ce=0;ce<Y;ce++){let $=Pe[ce];ut($[2],$[1],$[0])}for(let ce=0;ce<Y;ce++){let $=Pe[ce];ut($[0]+z*u,$[1]+z*u,$[2]+z*u)}}n.addGroup(te,i.length/3-te,0)}function ze(){let te=i.length/3,ce=0;xe(V,ce),ce+=V.length;for(let $=0,ie=I.length;$<ie;$++){let re=I[$];xe(re,ce),ce+=re.length}n.addGroup(te,i.length/3-te,1)}function xe(te,ce){let $=te.length;for(;--$>=0;){let ie=$,re=$-1;re<0&&(re=te.length-1);for(let Re=0,Ie=u+h*2;Re<Ie;Re++){let nt=z*Re,ge=z*(Re+1),Qe=ce+ie+nt,U=ce+re+nt,gt=ce+re+ge,Ze=ce+ie+ge;Ce(Qe,U,gt,Ze)}}}function Be(te,ce,$){l.push(te),l.push(ce),l.push($)}function ut(te,ce,$){tt(te),tt(ce),tt($);let ie=i.length/3,re=M.generateTopUV(n,i,ie-3,ie-2,ie-1);j(re[0]),j(re[1]),j(re[2])}function Ce(te,ce,$,ie){tt(te),tt(ce),tt(ie),tt(ce),tt($),tt(ie);let re=i.length/3,Re=M.generateSideWallUV(n,i,re-6,re-3,re-2,re-1);j(Re[0]),j(Re[1]),j(Re[3]),j(Re[1]),j(Re[2]),j(Re[3])}function tt(te){i.push(l[te*3+0]),i.push(l[te*3+1]),i.push(l[te*3+2])}function j(te){r.push(te.x),r.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return tg(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Ml[i.type]().fromJSON(i)),new s(n,e.options)}},eg={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],u=e[i*3+1];return[new he(r,o),new he(a,l),new he(c,u)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],p=e[n*3+2],f=e[i*3],d=e[i*3+1],m=e[i*3+2],v=e[r*3],h=e[r*3+1],g=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new he(o,1-l),new he(c,1-p),new he(f,1-m),new he(v,1-g)]:[new he(a,1-l),new he(u,1-p),new he(d,1-m),new he(h,1-g)]}};function tg(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Fo=class s extends xl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Oo=class s extends pt{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=at(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,p=new P,f=new he,d=new P,m=new P,v=new P,h=0,g=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:h=e[M+1].x-e[M].x,g=e[M+1].y-e[M].y,d.x=g*1,d.y=-h,d.z=g*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:h=e[M+1].x-e[M].x,g=e[M+1].y-e[M].y,d.x=g*1,d.y=-h,d.z=g*0,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(m)}for(let M=0;M<=t;M++){let S=n+M*u*i,_=Math.sin(S),T=Math.cos(S);for(let y=0;y<=e.length-1;y++){p.x=e[y].x*_,p.y=e[y].y,p.z=e[y].x*T,o.push(p.x,p.y,p.z),f.x=M/t,f.y=y/(e.length-1),a.push(f.x,f.y);let x=l[3*y+0]*_,b=l[3*y+1],w=l[3*y+0]*T;c.push(x,b,w)}}for(let M=0;M<t;M++)for(let S=0;S<e.length-1;S++){let _=S+M*e.length,T=_,y=_+e.length,x=_+e.length+1,b=_+1;r.push(T,y,b),r.push(x,b,y)}this.setIndex(r),this.setAttribute("position",new ke(o,3)),this.setAttribute("uv",new ke(a,2)),this.setAttribute("normal",new ke(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var En=class s extends pt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,p=e/a,f=t/l,d=[],m=[],v=[],h=[];for(let g=0;g<u;g++){let M=g*f-o;for(let S=0;S<c;S++){let _=S*p-r;m.push(_,-M,0),v.push(0,0,1),h.push(S/a),h.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<a;M++){let S=M+c*g,_=M+c*(g+1),T=M+1+c*(g+1),y=M+1+c*g;d.push(S,_,y),d.push(_,T,y)}this.setIndex(d),this.setAttribute("position",new ke(m,3)),this.setAttribute("normal",new ke(v,3)),this.setAttribute("uv",new ke(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var un=class s extends pt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],p=new P,f=new P,d=[],m=[],v=[],h=[];for(let g=0;g<=n;g++){let M=[],S=g/n,_=o+S*a,T=e*Math.cos(_),y=Math.sqrt(e*e-T*T),x=0;g===0&&o===0?x=.5/t:g===n&&l===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){let w=b/t,A=i+w*r;p.x=-y*Math.cos(A),p.y=T,p.z=y*Math.sin(A),m.push(p.x,p.y,p.z),f.copy(p).normalize(),v.push(f.x,f.y,f.z),h.push(w+x,1-S),M.push(c++)}u.push(M)}for(let g=0;g<n;g++)for(let M=0;M<t;M++){let S=u[g][M+1],_=u[g][M],T=u[g+1][M],y=u[g+1][M+1];(g!==0||o>0)&&d.push(S,_,y),(g!==n-1||l<Math.PI)&&d.push(_,T,y)}this.setIndex(d),this.setAttribute("position",new ke(m,3)),this.setAttribute("normal",new ke(v,3)),this.setAttribute("uv",new ke(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ki=class s extends pt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],u=[],p=[],f=new P,d=new P,m=new P;for(let v=0;v<=n;v++){let h=o+v/n*a;for(let g=0;g<=i;g++){let M=g/i*r;d.x=(e+t*Math.cos(h))*Math.cos(M),d.y=(e+t*Math.cos(h))*Math.sin(M),d.z=t*Math.sin(h),c.push(d.x,d.y,d.z),f.x=e*Math.cos(M),f.y=e*Math.sin(M),m.subVectors(d,f).normalize(),u.push(m.x,m.y,m.z),p.push(g/i),p.push(v/n)}}for(let v=1;v<=n;v++)for(let h=1;h<=i;h++){let g=(i+1)*v+h-1,M=(i+1)*(v-1)+h-1,S=(i+1)*(v-1)+h,_=(i+1)*v+h;l.push(g,M,_),l.push(M,S,_)}this.setIndex(l),this.setAttribute("position",new ke(c,3)),this.setAttribute("normal",new ke(u,3)),this.setAttribute("uv",new ke(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Bo=class s extends pt{constructor(e=new Po(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new P,l=new P,c=new he,u=new P,p=[],f=[],d=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new ke(p,3)),this.setAttribute("normal",new ke(f,3)),this.setAttribute("uv",new ke(d,2));function v(){for(let S=0;S<t;S++)h(S);h(r===!1?t:0),M(),g()}function h(S){u=e.getPointAt(S/t,u);let _=o.normals[S],T=o.binormals[S];for(let y=0;y<=i;y++){let x=y/i*Math.PI*2,b=Math.sin(x),w=-Math.cos(x);l.x=w*_.x+b*T.x,l.y=w*_.y+b*T.y,l.z=w*_.z+b*T.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,p.push(a.x,a.y,a.z)}}function g(){for(let S=1;S<=t;S++)for(let _=1;_<=i;_++){let T=(i+1)*(S-1)+(_-1),y=(i+1)*S+(_-1),x=(i+1)*S+_,b=(i+1)*(S-1)+_;m.push(T,y,b),m.push(y,x,b)}}function M(){for(let S=0;S<=t;S++)for(let _=0;_<=i;_++)c.x=S/t,c.y=_/i,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Ml[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function zs(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(ad(i))i.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(ad(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function fn(s){let e={};for(let t=0;t<s.length;t++){let n=zs(s[t]);for(let i in n)e[i]=n[i]}return e}function ad(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function ng(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Mu(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var rp={clone:zs,merge:fn},ig=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,en=class extends Zn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ig,this.fragmentShader=sg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zs(e.uniforms),this.uniformsGroups=ng(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Fe().setHex(i.value);break;case"v2":this.uniforms[n].value=new he().fromArray(i.value);break;case"v3":this.uniforms[n].value=new P().fromArray(i.value);break;case"v4":this.uniforms[n].value=new _t().fromArray(i.value);break;case"m3":this.uniforms[n].value=new $e().fromArray(i.value);break;case"m4":this.uniforms[n].value=new He().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Tl=class extends en{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},et=class extends Zn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ta,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ko=class extends et{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new he(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Fe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Fe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Fe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return at(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Nn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Nn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var zo=class extends Zn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ta,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=Ol,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ii=class extends Zn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wl=class extends Zn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function hr(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Ja(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Qi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Al=class extends Qi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fh,endingEnd:Fh}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Oh:r=e,a=2*t-n;break;case Bh:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Oh:o=e,l=2*n-t;break;case Bh:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,p=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(i-t),v=m*m,h=v*m,g=-f*h+2*f*v-f*m,M=(1+f)*h+(-1.5-2*f)*v+(-.5+f)*m+1,S=(-1-d)*h+(1.5+d)*v+.5*m,_=d*h-d*v;for(let T=0;T!==a;++T)r[T]=g*o[u+T]+M*o[c+T]+S*o[l+T]+_*o[p+T];return r}},El=class extends Qi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),p=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*p+o[l+f]*u;return r}},Cl=class extends Qi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Rl=class extends Qi{interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,p=this.outTangents;if(!u||!p){let m=(n-t)/(i-t),v=1-m;for(let h=0;h!==a;++h)r[h]=o[c+h]*v+o[l+h]*m;return r}let f=a*2,d=e-1;for(let m=0;m!==a;++m){let v=o[c+m],h=o[l+m],g=d*f+m*2,M=p[g],S=p[g+1],_=e*f+m*2,T=u[_],y=u[_+1],x=og(n,t,M,T,i);r[m]=op(x,v,S,y,h)}return r}};function op(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function rg(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function og(s,e,t,n,i){let r=(s-e)/(i-e);for(let o=0;o<8;o++){let a=op(r,e,t,n,i)-s;if(Math.abs(a)<1e-10)break;let l=rg(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Cn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=hr(t,this.TimeBufferType),this.values=hr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:hr(e.times,Array),values:hr(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Ja(e.settings)&&(n.settings={inTangents:hr(e.settings.inTangents,Array),outTangents:hr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new El(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Rl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case uo:t=this.InterpolantFactoryMethodDiscrete;break;case hl:t=this.InterpolantFactoryMethodLinear;break;case ja:t=this.InterpolantFactoryMethodSmooth;break;case Uh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ge("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return uo;case this.InterpolantFactoryMethodLinear:return hl;case this.InterpolantFactoryMethodSmooth:return ja;case this.InterpolantFactoryMethodBezier:return Uh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Ja(this.settings)&&(ld(this.settings.inTangents,e),ld(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Ja(this.settings)&&(cd(this.settings.inTangents,e),cd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(qe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){qe("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){qe("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&r0(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){qe("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ja,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{let p=a*n,f=p-n,d=p+n;for(let m=0;m!==n;++m){let v=t[p+m];if(v!==t[f+m]||v!==t[d+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let p=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[p+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Ja(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function ld(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function cd(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=hl;var ji=class extends Cn{constructor(e,t,n){super(e,t,n)}};ji.prototype.ValueTypeName="bool";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=uo;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Pl=class extends Cn{constructor(e,t,n,i){super(e,t,n,i)}};Pl.prototype.ValueTypeName="color";var Il=class extends Cn{constructor(e,t,n,i){super(e,t,n,i)}};Il.prototype.ValueTypeName="number";var Ll=class extends Qi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let u=c+a;c!==u;c+=4)Ut.slerpFlat(r,0,o,c-a,o,c,l);return r}},Vo=class extends Cn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Ll(this.times,this.values,this.getValueSize(),e)}};Vo.prototype.ValueTypeName="quaternion";Vo.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends Cn{constructor(e,t,n){super(e,t,n)}};es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=uo;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var Dl=class extends Cn{constructor(e,t,n,i){super(e,t,n,i)}};Dl.prototype.ValueTypeName="vector";var Nl=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,p){return c.push(u,p),this},this.removeHandler=function(u){let p=c.indexOf(u);return p!==-1&&c.splice(p,2),this},this.getHandler=function(u){for(let p=0,f=c.length;p<f;p+=2){let d=c[p],m=c[p+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ap=new Nl,Ul=class{constructor(e){this.manager=e!==void 0?e:ap,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ul.DEFAULT_MATERIAL_NAME="__DEFAULT";var Is=class extends kt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Go=class extends Is{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Dh=new He,hd=new P,ud=new P,Pr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=xn,this.map=null,this.mapPass=null,this.matrix=new He,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ji,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;hd.setFromMatrixPosition(e.matrixWorld),t.position.copy(hd),ud.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ud),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Dh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Dh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===mr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Dh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},$a=new P,Ka=new Ut,ri=new P,Ho=class extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new He,this.projectionMatrix=new He,this.projectionMatrixInverse=new He,this.coordinateSystem=Dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose($a,Ka,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($a,Ka,ri.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose($a,Ka,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($a,Ka,ri.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},qi=new P,fd=new he,dd=new he,Qt=class extends Ho{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=go*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(tl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return go*2*Math.atan(Math.tan(tl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qi.x,qi.y).multiplyScalar(-e/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qi.x,qi.y).multiplyScalar(-e/qi.z)}getViewSize(e,t){return this.getViewBounds(e,fd,dd),t.subVectors(dd,fd)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(tl*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Hh=class extends Pr{constructor(){super(new Qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=go*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Wo=class extends Is{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Hh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Wh=class extends Pr{constructor(){super(new Qt(90,1,.5,500)),this.isPointLightShadow=!0}},Xo=class extends Is{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Wh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ls=class extends Ho{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Xh=class extends Pr{constructor(){super(new Ls(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ts=class extends Is{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.shadow=new Xh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ur=-90,fr=1,Ir=class extends kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Qt(ur,fr,e,t);i.layers=this.layers,this.add(i);let r=new Qt(ur,fr,e,t);r.layers=this.layers,this.add(r);let o=new Qt(ur,fr,e,t);o.layers=this.layers,this.add(o);let a=new Qt(ur,fr,e,t);a.layers=this.layers,this.add(a);let l=new Qt(ur,fr,e,t);l.layers=this.layers,this.add(l);let c=new Qt(ur,fr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,p=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;e.isWebGLRenderer===!0?h=e.state.buffers.depth.getReversed():h=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,i),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,i),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(p,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Fl=class extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var bu="\\[\\]\\.:\\/",ag=new RegExp("["+bu+"]","g"),Tu="[^"+bu+"]",lg="[^"+bu.replace("\\.","")+"]",cg=/((?:WC+[\/:])*)/.source.replace("WC",Tu),hg=/(WCOD+)?/.source.replace("WCOD",lg),ug=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tu),fg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tu),dg=new RegExp("^"+cg+hg+ug+fg+"$"),pg=["material","materials","bones","map"],Qa=["__proto__","constructor","prototype"],qh=class{constructor(e,t,n){let i=n||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Pt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ag,"")}static parseTrackName(e){let t=dg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);pg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(Qa.includes(n)||Qa.includes(t.objectIndex)||Qa.includes(i)||Qa.includes(r)){qe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;qe("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){qe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=qh;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var SS=new Float32Array(1);var pd=new He,qo=class{constructor(e,t,n=0,i=1/0){this.ray=new Yi(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new xr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):qe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return pd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(pd),this}intersectObject(e,t=!0,n=[]){return Yh(e,this,n,t),n.sort(md),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Yh(e[i],this,n,t);return n.sort(md),n}};function md(s,e){return s.distance-e.distance}function Yh(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)Yh(r[o],e,t,!0)}}var Zh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};function wu(s,e,t,n){let i=mg(n);switch(t){case fu:return s*e;case Gl:return s*e/i.components*i.byteLength;case Hl:return s*e/i.components*i.byteLength;case ss:return s*e*2/i.components*i.byteLength;case Wl:return s*e*2/i.components*i.byteLength;case du:return s*e*3/i.components*i.byteLength;case On:return s*e*4/i.components*i.byteLength;case Xl:return s*e*4/i.components*i.byteLength;case Jo:case $o:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ko:case Qo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Yl:case Jl:return Math.max(s,16)*Math.max(e,8)/4;case ql:case Zl:return Math.max(s,8)*Math.max(e,8)/2;case $l:case Kl:case jl:case ec:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ql:case jo:case tc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case nc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ic:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case sc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case rc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case oc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case ac:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case lc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case cc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case hc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case uc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case fc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case dc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case pc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case mc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case gc:case _c:case xc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case vc:case yc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case ea:case Sc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function mg(s){switch(s){case xn:case lu:return{byteLength:1,components:1};case Ur:case cu:case Rn:return{byteLength:2,components:1};case zl:case Vl:return{byteLength:2,components:4};case Kn:case kl:case vn:return{byteLength:4,components:1};case hu:case uu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Rp(){let s=null,e=!1,t=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),t(r,o)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function _g(s){let e=new WeakMap;function t(l,c){let u=l.array,p=l.usage,f=u.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,u,p),l.onUploadCallback();let m;if(u instanceof Float32Array)m=s.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=s.HALF_FLOAT;else if(u instanceof Uint16Array)m=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=s.SHORT;else if(u instanceof Uint32Array)m=s.UNSIGNED_INT;else if(u instanceof Int32Array)m=s.INT;else if(u instanceof Int8Array)m=s.BYTE;else if(u instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,u){let p=c.array,f=c.updateRanges;if(s.bindBuffer(u,l),f.length===0)s.bufferSubData(u,0,p);else{f.sort(i);let d=0;for(let m=1;m<f.length;m++){let v=f[d],h=f[m];h.start<=v.start+v.count+1?v.count=Math.max(v.count,h.start+h.count-v.start):(++d,f[d]=h)}f.length=d+1;for(let m=0,v=f.length;m<v;m++){let h=f[m];s.bufferSubData(u,h.start*p.BYTES_PER_ELEMENT,p,h.start,h.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(s.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=e.get(l);(!p||p.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var xg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vg=`#ifdef USE_ALPHAHASH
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
#endif`,yg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tg=`#ifdef USE_AOMAP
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
#endif`,wg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ag=`#ifdef USE_BATCHING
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
#endif`,Eg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ig=`#ifdef USE_IRIDESCENCE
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
#endif`,Lg=`#ifdef USE_BUMPMAP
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
#endif`,Dg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ug=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,kg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Vg=`#define PI 3.141592653589793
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
} // validated`,Gg=`vec3 transformedNormal = objectNormal;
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
#endif`,Hg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jg=`#ifdef USE_ENVMAP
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
#endif`,$g=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Kg=`#ifdef USE_ENVMAP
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
#endif`,Qg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jg=`#ifdef USE_ENVMAP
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
#endif`,e_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,t_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,n_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,i_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,s_=`#ifdef USE_GRADIENTMAP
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
}`,r_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,o_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,a_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,l_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,c_=`#ifdef USE_ANISOTROPY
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
#endif`,h_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,u_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,f_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,d_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,p_=`PhysicalMaterial material;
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
#endif`,m_=`uniform sampler2D dfgLUT;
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
}`,g_=`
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
#endif`,__=`#if defined( RE_IndirectDiffuse )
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
#endif`,x_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,v_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,y_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,S_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,T_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,w_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,A_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,E_=`#if defined( USE_POINTS_UV )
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
#endif`,C_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,R_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,P_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,I_=`#if defined( USE_MORPHCOLORS )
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
#endif`,L_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D_=`#ifdef USE_MORPHTARGETS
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
#endif`,N_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,F_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,O_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,z_=`#ifdef USE_NORMALMAP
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
#endif`,V_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,G_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,H_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,W_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,X_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,q_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Y_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Z_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,J_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,K_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Q_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,j_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ex=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,nx=`float getShadowMask() {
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
}`,ix=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sx=`#ifdef USE_SKINNING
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
#endif`,rx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ox=`#ifdef USE_SKINNING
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
#endif`,ax=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ux=`#ifdef USE_TRANSMISSION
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
#endif`,fx=`#ifdef USE_TRANSMISSION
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
#endif`,dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_x=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xx=`uniform sampler2D t2D;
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
}`,vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yx=`uniform float backgroundBlurriness;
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
}`,Sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bx=`#include <common>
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
}`,Tx=`#if DEPTH_PACKING == 3200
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
}`,wx=`#define DISTANCE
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
}`,Ax=`#define DISTANCE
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
}`,Ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rx=`uniform float scale;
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
}`,Px=`uniform vec3 diffuse;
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
}`,Ix=`#include <common>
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
}`,Lx=`uniform vec3 diffuse;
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
}`,Dx=`#define LAMBERT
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
}`,Nx=`#define LAMBERT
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
}`,Ux=`#define MATCAP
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
}`,Fx=`#define MATCAP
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
}`,Ox=`#define NORMAL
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
}`,Bx=`#define NORMAL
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
}`,kx=`#define PHONG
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
}`,zx=`#define PHONG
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
}`,Vx=`#define STANDARD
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
}`,Gx=`#define STANDARD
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
}`,Hx=`#define TOON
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
}`,Wx=`#define TOON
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
}`,Xx=`uniform float size;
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
}`,qx=`uniform vec3 diffuse;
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
}`,Yx=`#include <common>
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
}`,Zx=`uniform vec3 color;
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
}`,Jx=`uniform float rotation;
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
}`,$x=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:xg,alphahash_pars_fragment:vg,alphamap_fragment:yg,alphamap_pars_fragment:Sg,alphatest_fragment:Mg,alphatest_pars_fragment:bg,aomap_fragment:Tg,aomap_pars_fragment:wg,batching_pars_vertex:Ag,batching_vertex:Eg,begin_vertex:Cg,beginnormal_vertex:Rg,bsdfs:Pg,iridescence_fragment:Ig,bumpmap_pars_fragment:Lg,clipping_planes_fragment:Dg,clipping_planes_pars_fragment:Ng,clipping_planes_pars_vertex:Ug,clipping_planes_vertex:Fg,color_fragment:Og,color_pars_fragment:Bg,color_pars_vertex:kg,color_vertex:zg,common:Vg,defaultnormal_vertex:Gg,displacementmap_pars_vertex:Hg,displacementmap_vertex:Wg,emissivemap_fragment:Xg,emissivemap_pars_fragment:qg,colorspace_fragment:Yg,colorspace_pars_fragment:Zg,envmap_fragment:Jg,envmap_common_pars_fragment:$g,envmap_pars_fragment:Kg,envmap_pars_vertex:Qg,envmap_physical_pars_fragment:c_,envmap_vertex:jg,fog_vertex:e_,fog_pars_vertex:t_,fog_fragment:n_,fog_pars_fragment:i_,gradientmap_pars_fragment:s_,lightmap_pars_fragment:r_,lights_lambert_fragment:o_,lights_lambert_pars_fragment:a_,lights_pars_begin:l_,lights_toon_fragment:h_,lights_toon_pars_fragment:u_,lights_phong_fragment:f_,lights_phong_pars_fragment:d_,lights_physical_fragment:p_,lights_physical_pars_fragment:m_,lights_fragment_begin:g_,lights_fragment_maps:__,lights_fragment_end:x_,lightprobes_pars_fragment:v_,logdepthbuf_fragment:y_,logdepthbuf_pars_fragment:S_,logdepthbuf_pars_vertex:M_,logdepthbuf_vertex:b_,map_fragment:T_,map_pars_fragment:w_,map_particle_fragment:A_,map_particle_pars_fragment:E_,metalnessmap_fragment:C_,metalnessmap_pars_fragment:R_,morphinstance_vertex:P_,morphcolor_vertex:I_,morphnormal_vertex:L_,morphtarget_pars_vertex:D_,morphtarget_vertex:N_,normal_fragment_begin:U_,normal_fragment_maps:F_,normal_pars_fragment:O_,normal_pars_vertex:B_,normal_vertex:k_,normalmap_pars_fragment:z_,clearcoat_normal_fragment_begin:V_,clearcoat_normal_fragment_maps:G_,clearcoat_pars_fragment:H_,iridescence_pars_fragment:W_,opaque_fragment:X_,packing:q_,premultiplied_alpha_fragment:Y_,project_vertex:Z_,dithering_fragment:J_,dithering_pars_fragment:$_,roughnessmap_fragment:K_,roughnessmap_pars_fragment:Q_,shadowmap_pars_fragment:j_,shadowmap_pars_vertex:ex,shadowmap_vertex:tx,shadowmask_pars_fragment:nx,skinbase_vertex:ix,skinning_pars_vertex:sx,skinning_vertex:rx,skinnormal_vertex:ox,specularmap_fragment:ax,specularmap_pars_fragment:lx,tonemapping_fragment:cx,tonemapping_pars_fragment:hx,transmission_fragment:ux,transmission_pars_fragment:fx,uv_pars_fragment:dx,uv_pars_vertex:px,uv_vertex:mx,worldpos_vertex:gx,background_vert:_x,background_frag:xx,backgroundCube_vert:vx,backgroundCube_frag:yx,cube_vert:Sx,cube_frag:Mx,depth_vert:bx,depth_frag:Tx,distance_vert:wx,distance_frag:Ax,equirect_vert:Ex,equirect_frag:Cx,linedashed_vert:Rx,linedashed_frag:Px,meshbasic_vert:Ix,meshbasic_frag:Lx,meshlambert_vert:Dx,meshlambert_frag:Nx,meshmatcap_vert:Ux,meshmatcap_frag:Fx,meshnormal_vert:Ox,meshnormal_frag:Bx,meshphong_vert:kx,meshphong_frag:zx,meshphysical_vert:Vx,meshphysical_frag:Gx,meshtoon_vert:Hx,meshtoon_frag:Wx,points_vert:Xx,points_frag:qx,shadow_vert:Yx,shadow_frag:Zx,sprite_vert:Jx,sprite_frag:$x},sa=class extends pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Mo(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Un(5,5,5),r=new en({name:"CubemapFromEquirect",uniforms:zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zt,blending:Ns});r.uniforms.tEquirect.value=t;let o=new it(i,r),a=t.minFilter;return t.minFilter===Os&&(t.minFilter=jt),new Ir(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},wc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ir(1,10,null),this._boxMesh=new it(new Un(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Li||e.mapping===is?(this._cubemapMaterial===null&&(this._cubemapMaterial=cp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=lp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ac(s,e,t){return new sa(s,{minFilter:Os,generateMipmaps:e,type:Rn,colorSpace:fo,depthBuffer:t})}function kr(s,e,t){return new en({name:s,uniforms:e,vertexShader:st.cube_vert,fragmentShader:t,side:zt,blending:Ns,depthTest:!1,depthWrite:!1})}function lp(s){return kr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function cp(s){return kr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Kx=256,hp=256,Qx=512,Cu=class{constructor(e){this._cubeMapGenerator=new wc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,o=Math.min(Math.max(Mc(6/r),16),Kx),a=Math.min(2*o,hp),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Ac(o,!1,!1),n.texture.minFilter=jt);let p=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=jx());let f=this._blurMaterial.uniforms;return f.envMap.value=p.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(p.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Li||e.mapping===is?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Mc(i),hp),Qx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ac(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function jx(){return kr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var we={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},ui={basic:{uniforms:fn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:fn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Fe(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:fn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:fn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:fn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Fe(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:fn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:fn([we.points,we.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:fn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:fn([we.common,we.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:fn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:fn([we.sprite,we.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:fn([we.common,we.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:fn([we.lights,we.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};ui.physical={uniforms:fn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var bc={r:0,b:0,g:0},ev=new He,Pp=new $e;Pp.set(-1,0,0,0,1,0,0,0,1);function tv(s,e,t,n,i,r){let o=new Fe(0),a=i===!0?0:1,l,c,u=null,p=0,f=null,d=new WeakMap,m=null;function v(T){let y=T.isScene===!0?T.background:null;if(y&&y.isTexture){let x=y.mapping;(x===Li||x===is||x===Yo||x===Zo)&&T.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=h(T):y=e.get(y)}return y}function h(T){let y=T.background,x=d.get(T);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(T,x));let b=T.backgroundBlurriness;if(x.texture!==y||x.version!==y.pmremVersion||x.blurriness!==b){let w=y.image;if(!(w&&(y.isCubeTexture===!0?w.length===6&&w.includes(void 0)===!1:w.height>0)))return null;m===null&&(m=new Cu(s)),x.renderTarget=m.fromTexture(y,b,x.renderTarget),x.texture!==y&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),y.addEventListener("dispose",x.onTextureDispose),x.texture=y),x.version=y.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function g(T){let y=!1,x=v(T);x===null?S(o,a):x&&x.isColor&&(S(x,1),y=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function M(T,y){let x=v(y);x&&x.isCubeTexture?(c===void 0&&(c=new it(new Un(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:zs(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ev.makeRotationFromEuler(y.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Pp),c.material.toneMapped=dt.getTransfer(x.colorSpace)!==bt,(u!==x||p!==x.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=x,p=x.version,f=s.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new it(new En(2,2),new en({name:"BackgroundMaterial",uniforms:zs(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:ns,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=dt.getTransfer(x.colorSpace)!==bt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||p!==x.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=x,p=x.version,f=s.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function S(T,y){T.getRGB(bc,Mu(s)),t.buffers.color.setClear(bc.r,bc.g,bc.b,y,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(T,y=1){o.set(T),a=y,S(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,S(o,a)},render:g,addToRenderList:M,dispose:_}}function nv(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(I,D,L,F,V){let O=!1,z=p(I,F,L,D);r!==z&&(r=z,c(r.object)),O=d(I,F,L,V),O&&m(I,F,L,V),V!==null&&e.update(V,s.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,_(I,D,L,F),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return s.createVertexArray()}function c(I){return s.bindVertexArray(I)}function u(I){return s.deleteVertexArray(I)}function p(I,D,L,F){let V=F.wireframe===!0,O=n[D.id];O===void 0&&(O={},n[D.id]=O);let z=I.isInstancedMesh===!0?I.id:0,G=O[z];G===void 0&&(G={},O[z]=G);let q=G[L.id];q===void 0&&(q={},G[L.id]=q);let J=q[V];return J===void 0&&(J=f(l()),q[V]=J),J}function f(I){let D=[],L=[],F=[];for(let V=0;V<t;V++)D[V]=0,L[V]=0,F[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:L,attributeDivisors:F,object:I,attributes:{},index:null}}function d(I,D,L,F){let V=r.attributes,O=D.attributes,z=0,G=L.getAttributes();for(let q in G)if(G[q].location>=0){let se=V[q],de=O[q];if(de===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(de=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(de=I.instanceColor)),se===void 0||se.attribute!==de||de&&se.data!==de.data)return!0;z++}return r.attributesNum!==z||r.index!==F}function m(I,D,L,F){let V={},O=D.attributes,z=0,G=L.getAttributes();for(let q in G)if(G[q].location>=0){let se=O[q];se===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(se=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(se=I.instanceColor));let de={};de.attribute=se,se&&se.data&&(de.data=se.data),V[q]=de,z++}r.attributes=V,r.attributesNum=z,r.index=F}function v(){let I=r.newAttributes;for(let D=0,L=I.length;D<L;D++)I[D]=0}function h(I){g(I,0)}function g(I,D){let L=r.newAttributes,F=r.enabledAttributes,V=r.attributeDivisors;L[I]=1,F[I]===0&&(s.enableVertexAttribArray(I),F[I]=1),V[I]!==D&&(s.vertexAttribDivisor(I,D),V[I]=D)}function M(){let I=r.newAttributes,D=r.enabledAttributes;for(let L=0,F=D.length;L<F;L++)D[L]!==I[L]&&(s.disableVertexAttribArray(L),D[L]=0)}function S(I,D,L,F,V,O,z){z===!0?s.vertexAttribIPointer(I,D,L,V,O):s.vertexAttribPointer(I,D,L,F,V,O)}function _(I,D,L,F){v();let V=F.attributes,O=L.getAttributes(),z=D.defaultAttributeValues;for(let G in O){let q=O[G];if(q.location>=0){let J=V[G];if(J===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(J=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(J=I.instanceColor)),J!==void 0){let se=J.normalized,de=J.itemSize,Pe=e.get(J);if(Pe===void 0)continue;let Y=Pe.buffer,pe=Pe.type,Ee=Pe.bytesPerElement,ze=pe===s.INT||pe===s.UNSIGNED_INT||J.gpuType===kl;if(J.isInterleavedBufferAttribute){let xe=J.data,Be=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,ut=J.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let Ce=0;Ce<q.locationSize;Ce++)g(q.location+Ce,xe.meshPerAttribute);I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let Ce=0;Ce<q.locationSize;Ce++)h(q.location+Ce);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let Ce=0;Ce<q.locationSize;Ce++)S(q.location+Ce,de/q.locationSize,pe,se,Be*Ee,(ut+de/q.locationSize*Ce)*Ee,ze)}else{if(J.isInstancedBufferAttribute){for(let xe=0;xe<q.locationSize;xe++)g(q.location+xe,J.meshPerAttribute);I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let xe=0;xe<q.locationSize;xe++)h(q.location+xe);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let xe=0;xe<q.locationSize;xe++)S(q.location+xe,de/q.locationSize,pe,se,de*Ee,de/q.locationSize*xe*Ee,ze)}}else if(z!==void 0){let se=z[G];if(se!==void 0)switch(se.length){case 2:s.vertexAttrib2fv(q.location,se);break;case 3:s.vertexAttrib3fv(q.location,se);break;case 4:s.vertexAttrib4fv(q.location,se);break;default:s.vertexAttrib1fv(q.location,se)}}}}M()}function T(){w();for(let I in n){let D=n[I];for(let L in D){let F=D[L];for(let V in F){let O=F[V];for(let z in O)u(O[z].object),delete O[z];delete F[V]}}delete n[I]}}function y(I){if(n[I.id]===void 0)return;let D=n[I.id];for(let L in D){let F=D[L];for(let V in F){let O=F[V];for(let z in O)u(O[z].object),delete O[z];delete F[V]}}delete n[I.id]}function x(I){for(let D in n){let L=n[D];for(let F in L){let V=L[F];if(V[I.id]===void 0)continue;let O=V[I.id];for(let z in O)u(O[z].object),delete O[z];delete V[I.id]}}}function b(I){for(let D in n){let L=n[D],F=I.isInstancedMesh===!0?I.id:0,V=L[F];if(V!==void 0){for(let O in V){let z=V[O];for(let G in z)u(z[G].object),delete z[G];delete V[O]}delete L[F],Object.keys(L).length===0&&delete n[D]}}}function w(){A(),o=!0,r!==i&&(r=i,c(r.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:w,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:y,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:h,disableUnusedAttributes:M}}function iv(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(s.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];t.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function sv(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(x){return!(x!==On&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let b=x===Rn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==xn&&x!==vn&&!b&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ge("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),h=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=s.getParameter(s.MAX_SAMPLES),y=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:h,maxAttributes:g,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:_,maxSamples:T,samples:y}}function rv(s){let e=this,t=null,n=0,i=!1,r=!1,o=new wn,a=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){let d=p.length!==0||f||n!==0||i;return i=f,n=p.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,f){t=u(p,f,0)},this.setState=function(p,f,d){let m=p.clippingPlanes,v=p.clipIntersection,h=p.clipShadows,g=s.get(p);if(!i||m===null||m.length===0||r&&!h)r?u(null):c();else{let M=r?0:n,S=M*4,_=g.clippingState||null;l.value=_,_=u(m,f,S,d);for(let T=0;T!==S;++T)_[T]=t[T];g.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(p,f,d,m){let v=p!==null?p.length:0,h=null;if(v!==0){if(h=l.value,m!==!0||h===null){let g=d+v*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(h===null||h.length<g)&&(h=new Float32Array(g));for(let S=0,_=d;S!==v;++S,_+=4)o.copy(p[S]).applyMatrix4(M,a),o.normal.toArray(h,_),h[_+3]=o.constant}l.value=h,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,h}}var up=256,ov=3,av=20,Ip=256,Lp=16,lv=3,cv=new P,hv=new Fe,Br=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new wc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=cv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(hv));let h=new Ir(n,i,u);return h.position.copy(a),h.update(l,e),l.autoClear=p,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=m,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(up,Mc(e))}_fromTexture(e,t){e.mapping===Li||e.mapping===is?this._setSize(e.image.length===0?up:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ac(e,!1,!1),n=Math.log2(e)-ov;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ac(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=uv(),this._integrationMaterial=fv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Lp);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-lv)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Ip*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=dv());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function uv(){return kr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ip}u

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
	`)}function fv(){return kr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Lp}},`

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
	`)}function dv(){return kr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${av}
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
	`)}function pv(s){let e=new WeakMap,t=new WeakMap,n=null;function i(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Yo||d===Zo)if(e.has(f)){let m=e.get(f).texture;return a(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let v=new sa(m.height);return v.fromEquirectangularTexture(s,f),e.set(f,v),f.addEventListener("dispose",c),a(v.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===Yo||d===Zo,v=d===Li||d===is;if(m||v){let h=t.get(f),g=h!==void 0?h.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Br(s)),h=m?n.fromEquirectangular(f,h):n.fromCubemap(f,h),h.texture.pmremVersion=f.pmremVersion,t.set(f,h),h.texture;if(h!==void 0)return h.texture;{let M=f.image;return m&&M&&M.height>0||v&&M&&l(M)?(n===null&&(n=new Br(s)),h=m?n.fromEquirectangular(f):n.fromCubemap(f),h.texture.pmremVersion=f.pmremVersion,t.set(f,h),f.addEventListener("dispose",u),h.texture):null}}}return f}function a(f,d){return d===Yo?f.mapping=Li:d===Zo&&(f.mapping=is),f}function l(f){let d=0,m=6;for(let v=0;v<m;v++)f[v]!==void 0&&d++;return d===m}function c(f){let d=f.target;d.removeEventListener("dispose",c);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:p}}function mv(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Nn("WebGLRenderer: "+n+" extension not supported."),i}}}function gv(s,e,t,n){let i={},r=new WeakMap,o=new FinalizationRegistry(m=>delete i[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let h in m.attributes)e.remove(m.attributes[h]);m.removeEventListener("dispose",a),delete i[m.id],o.unregister(m);let v=r.get(m);v&&(e.remove(v),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,v){return i[v.id]!==void 0||(v.addEventListener("dispose",a),i[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function u(m){let v=m.attributes;for(let h in v)e.update(v[h],s.ARRAY_BUFFER)}function p(m){let v=m.index,h=m.attributes.position,g=0;if(h===void 0)return;let M=v!==null?v.count:h.count-1,S=h.count>=65535?yo:vo,_=new S(Math.ceil(M/3)*6,1),T=_.array;if(v!==null){let x=v.array;g=v.version;for(let b=0,w=0;b<M;b+=3){let A=x[b+0],I=x[b+1],D=x[b+2];T[w++]=A,T[w++]=I,T[w++]=I,T[w++]=D,T[w++]=D,T[w++]=A}}else{g=h.version;for(let x=0,b=0;x<M;x+=3){let w=x+0,A=x+1,I=x+2;T[b++]=w,T[b++]=A,T[b++]=A,T[b++]=I,T[b++]=I,T[b++]=w}}_.version=g;let y=r.get(m);y&&e.remove(y),r.set(m,_)}function f(m){let v=r.get(m);if(v){let h=m.index;h!==null&&v.version<h.version&&p(m)}else p(m);return r.get(m)}function d(){for(let m in i){let v=i[m].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function _v(s,e,t){let n;function i(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,f){s.drawElements(n,f,r,p*o),t.update(f,n,1)}function c(p,f,d){d!==0&&(s.drawElementsInstanced(n,f,r,p*o,d),t.update(f,n,d))}function u(p,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,p,0,d);let v=0;for(let h=0;h<d;h++)v+=f[h];t.update(v,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function xv(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:qe("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function vv(s,e,t){let n=new WeakMap,i=new _t;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==p){let w=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,h=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],S=0;d===!0&&(S=1),m===!0&&(S=2),v===!0&&(S=3);let _=a.attributes.position.count*S,T=1;_>e.maxTextureSize&&(T=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let y=new Float32Array(_*T*4*p),x=new _o(y,_,T,p);x.type=vn,x.needsUpdate=!0;let b=S*4;for(let A=0;A<p;A++){let I=h[A],D=g[A],L=M[A],F=_*T*4*A;for(let V=0;V<I.count;V++){let O=V*b;d===!0&&(i.fromBufferAttribute(I,V),y[F+O+0]=i.x,y[F+O+1]=i.y,y[F+O+2]=i.z,y[F+O+3]=0),m===!0&&(i.fromBufferAttribute(D,V),y[F+O+4]=i.x,y[F+O+5]=i.y,y[F+O+6]=i.z,y[F+O+7]=0),v===!0&&(i.fromBufferAttribute(L,V),y[F+O+8]=i.x,y[F+O+9]=i.y,y[F+O+10]=i.z,y[F+O+11]=L.itemSize===4?i.w:1)}}f={count:p,texture:x,size:new he(_,T)},n.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function yv(s,e,t,n,i){let r=new WeakMap;function o(c){let u=i.render.frame,p=c.geometry,f=e.get(c,p);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var Sv={[eu]:"LINEAR_TONE_MAPPING",[tu]:"REINHARD_TONE_MAPPING",[nu]:"CINEON_TONE_MAPPING",[iu]:"ACES_FILMIC_TONE_MAPPING",[ru]:"AGX_TONE_MAPPING",[Nr]:"NEUTRAL_TONE_MAPPING",[su]:"CUSTOM_TONE_MAPPING"};function Mv(s,e,t,n,i,r){let o=new pn(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new pt;u.setAttribute("position",new ke([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ke([0,2,0,0,2,0],2));let p=new Tl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new it(u,p),d=new Ls(-1,1,1,-1,0,1),m=null,v=null,h=!1,g,M=null,S=[],_=!1,T=performance.now();this.setSize=function(y,x){o.setSize(y,x),a!==null&&a.setSize(y,x),l!==null&&l.setSize(y,x);for(let b=0;b<S.length;b++){let w=S[b];w.setSize&&w.setSize(y,x)}},this.setEffects=function(y){S=y,_=S.length>0&&S[0].isRenderPass===!0;let x=o.width,b=o.height;S.length>0&&a===null&&(a=new pn(x,b,{type:Rn,depthBuffer:!1,stencilBuffer:!1}),l=new pn(x,b,{type:Rn,depthBuffer:!1,stencilBuffer:!1}));let w=i===!0&&S.some(A=>A.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&c===null&&(c=new Pi(x,b),r===!0&&(c.format=ci,c.type=Bs)),o.dispose(),o.depthTexture=w?c:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let A=0;A<S.length;A++){let I=S[A];I.setSize&&I.setSize(x,b),w&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(y,x){if(h||y.toneMapping===Fn&&S.length===0)return!1;if(M=x,x!==null){let b=x.width,w=x.height;(o.width!==b||o.height!==w)&&this.setSize(b,w)}return _===!1&&y.setRenderTarget(o),g=y.toneMapping,y.toneMapping=Fn,!0},this.hasRenderPass=function(){return _},this.end=function(y){y.toneMapping=g,h=!0;let x=performance.now(),b=(x-T)/1e3;T=x;let w=o,A=a;for(let I=0;I<S.length;I++){let D=S[I];D.enabled!==!1&&(D.render(y,A,w,b),D.needsSwap!==!1&&(w=A,A=A===a?l:a))}if(m!==y.outputColorSpace||v!==y.toneMapping){m=y.outputColorSpace,v=y.toneMapping,p.defines={},dt.getTransfer(m)===bt&&(p.defines.SRGB_TRANSFER="");let I=Sv[v];I&&(p.defines[I]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=w.texture,y.setRenderTarget(M),y.render(f,d),M=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),p.dispose()}}var Dp=new qt,Np=new Pi(1,1),Up=new bo(1),Fp=new _o,Op=new dl,Bp=new Mo,fp=[],dp=[],pp=new Float32Array(16),mp=new Float32Array(9),gp=new Float32Array(4);function zr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=fp[i];if(r===void 0&&(r=new Float32Array(i),fp[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Yt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Zt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Cc(s,e){let t=dp[e];t===void 0&&(t=new Int32Array(e),dp[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function bv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Tv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;s.uniform2fv(this.addr,e),Zt(t,e)}}function wv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;s.uniform3fv(this.addr,e),Zt(t,e)}}function Av(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;s.uniform4fv(this.addr,e),Zt(t,e)}}function Ev(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;gp.set(n),s.uniformMatrix2fv(this.addr,!1,gp),Zt(t,n)}}function Cv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;mp.set(n),s.uniformMatrix3fv(this.addr,!1,mp),Zt(t,n)}}function Rv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;pp.set(n),s.uniformMatrix4fv(this.addr,!1,pp),Zt(t,n)}}function Pv(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Iv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;s.uniform2iv(this.addr,e),Zt(t,e)}}function Lv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;s.uniform3iv(this.addr,e),Zt(t,e)}}function Dv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;s.uniform4iv(this.addr,e),Zt(t,e)}}function Nv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Uv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;s.uniform2uiv(this.addr,e),Zt(t,e)}}function Fv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;s.uniform3uiv(this.addr,e),Zt(t,e)}}function Ov(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;s.uniform4uiv(this.addr,e),Zt(t,e)}}function Rc(s){return s.version===0&&(s.compareFunction=gu,s.needsUpdate=!0),s}function Bv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Rc(Np):r=Dp,t.setTexture2D(e||r,i)}function kv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Op,i)}function zv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Rc(Up):r=Bp,t.setTextureCube(e||r,i)}function Vv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Fp,i)}function Gv(s){switch(s){case 5126:return bv;case 35664:return Tv;case 35665:return wv;case 35666:return Av;case 35674:return Ev;case 35675:return Cv;case 35676:return Rv;case 5124:case 35670:return Pv;case 35667:case 35671:return Iv;case 35668:case 35672:return Lv;case 35669:case 35673:return Dv;case 5125:return Nv;case 36294:return Uv;case 36295:return Fv;case 36296:return Ov;case 35678:case 36198:case 36298:case 36306:case 35682:return Bv;case 35679:case 36299:case 36307:return kv;case 35680:case 36300:case 36308:case 36293:return zv;case 36289:case 36303:case 36311:case 36292:return Vv}}function Hv(s,e){s.uniform1fv(this.addr,e)}function Wv(s,e){let t=zr(e,this.size,2);s.uniform2fv(this.addr,t)}function Xv(s,e){let t=zr(e,this.size,3);s.uniform3fv(this.addr,t)}function qv(s,e){let t=zr(e,this.size,4);s.uniform4fv(this.addr,t)}function Yv(s,e){let t=zr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Zv(s,e){let t=zr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Jv(s,e){let t=zr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function $v(s,e){s.uniform1iv(this.addr,e)}function Kv(s,e){s.uniform2iv(this.addr,e)}function Qv(s,e){s.uniform3iv(this.addr,e)}function jv(s,e){s.uniform4iv(this.addr,e)}function ey(s,e){s.uniform1uiv(this.addr,e)}function ty(s,e){s.uniform2uiv(this.addr,e)}function ny(s,e){s.uniform3uiv(this.addr,e)}function iy(s,e){s.uniform4uiv(this.addr,e)}function sy(s,e,t){let n=this.cache,i=e.length,r=Cc(t,i);Yt(n,r)||(s.uniform1iv(this.addr,r),Zt(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=Rc(Np):o=Dp;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||o,r[a])}function ry(s,e,t){let n=this.cache,i=e.length,r=Cc(t,i);Yt(n,r)||(s.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Op,r[o])}function oy(s,e,t){let n=this.cache,i=e.length,r=Cc(t,i);Yt(n,r)||(s.uniform1iv(this.addr,r),Zt(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=Rc(Up):o=Bp;for(let a=0;a!==i;++a)t.setTextureCube(e[a]||o,r[a])}function ay(s,e,t){let n=this.cache,i=e.length,r=Cc(t,i);Yt(n,r)||(s.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Fp,r[o])}function ly(s){switch(s){case 5126:return Hv;case 35664:return Wv;case 35665:return Xv;case 35666:return qv;case 35674:return Yv;case 35675:return Zv;case 35676:return Jv;case 5124:case 35670:return $v;case 35667:case 35671:return Kv;case 35668:case 35672:return Qv;case 35669:case 35673:return jv;case 5125:return ey;case 36294:return ty;case 36295:return ny;case 36296:return iy;case 35678:case 36198:case 36298:case 36306:case 35682:return sy;case 35679:case 36299:case 36307:return ry;case 35680:case 36300:case 36308:case 36293:return oy;case 36289:case 36303:case 36311:case 36292:return ay}}var Ru=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Gv(t.type)}},Pu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ly(t.type)}},Iu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Au=/(\w+)(\])?(\[|\.)?/g;function _p(s,e){s.seq.push(e),s.map[e.id]=e}function cy(s,e,t){let n=s.name,i=n.length;for(Au.lastIndex=0;;){let r=Au.exec(n),o=Au.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){_p(t,c===void 0?new Ru(a,s,e):new Pu(a,s,e));break}else{let p=t.map[a];p===void 0&&(p=new Iu(a),_p(t,p)),t=p}}}var Or=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);cy(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function xp(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var hy=37297,uy=0;function fy(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var vp=new $e;function dy(s){dt._getMatrix(vp,dt.workingColorSpace,s);let e=`mat3( ${vp.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(s)){case po:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function yp(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+fy(s.getShaderSource(e),a)}else return r}function py(s,e){let t=dy(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var my={[eu]:"Linear",[tu]:"Reinhard",[nu]:"Cineon",[iu]:"ACESFilmic",[ru]:"AgX",[Nr]:"Neutral",[su]:"Custom"};function gy(s,e){let t=my[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Tc=new P;function _y(){dt.getLuminanceCoefficients(Tc);let s=Tc.x.toFixed(4),e=Tc.y.toFixed(4),t=Tc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xy(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ia).join(`
`)}function vy(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function yy(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function ia(s){return s!==""}function Sp(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Mp(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Sy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lu(s){return s.replace(Sy,My)}function My(s,e){let t=st[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Lu(t)}var by=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bp(s){return s.replace(by,Ty)}function Ty(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Tp(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}var wy={[Ds]:"SHADOWMAP_TYPE_PCF",[Lr]:"SHADOWMAP_TYPE_VSM"};function Ay(s){return wy[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ey={[is]:"ENVMAP_MODE_REFRACTION"};function Cy(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Ey[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ry={[Ol]:"ENVMAP_BLENDING_MULTIPLY",[Od]:"ENVMAP_BLENDING_MIX",[Bd]:"ENVMAP_BLENDING_ADD"};function Py(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Ry[s.combine]||"ENVMAP_BLENDING_NONE"}function Iy(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Ay(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Cy(t),p=Py(t),f=xy(t),d=vy(r),m=i.createProgram(),v,h,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ia).join(`
`),v.length>0&&(v+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ia).join(`
`),h.length>0&&(h+=`
`)):(v=[Tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ia).join(`
`),h=[Tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fn?"#define TONE_MAPPING":"",t.toneMapping!==Fn?st.tonemapping_pars_fragment:"",t.toneMapping!==Fn?gy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,py("linearToOutputTexel",t.outputColorSpace),_y(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ia).join(`
`)),o=Lu(o),o=Sp(o,t),o=Mp(o,t),a=Lu(a),a=Sp(a,t),a=Mp(a,t),o=bp(o),a=bp(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,h=["#define varying in",t.glslVersion===xu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let M=g+v+o,S=g+h+a,_=xp(i,i.VERTEX_SHADER,M),T=xp(i,i.FRAGMENT_SHADER,S);i.attachShader(m,_),i.attachShader(m,T),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function y(A){if(s.debug.checkShaderErrors){let I=i.getProgramInfoLog(m)||"",D=i.getShaderInfoLog(_)||"",L=i.getShaderInfoLog(T)||"",F=I.trim(),V=D.trim(),O=L.trim(),z=!0,G=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,_,T);else{let q=yp(i,_,"vertex"),J=yp(i,T,"fragment");qe("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+F+`
`+q+`
`+J)}else F!==""?Ge("WebGLProgram: Program Info Log:",F):(V===""||O==="")&&(G=!1);G&&(A.diagnostics={runnable:z,programLog:F,vertexShader:{log:V,prefix:v},fragmentShader:{log:O,prefix:h}})}i.deleteShader(_),i.deleteShader(T),x=new Or(i,m),b=yy(i,m)}let x;this.getUniforms=function(){return x===void 0&&y(this),x};let b;this.getAttributes=function(){return b===void 0&&y(this),b};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(m,hy)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=uy++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=T,this}var Ly=0,Du=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Nu(e),t.set(e,n)),n}},Nu=class{constructor(e){this.id=Ly++,this.code=e,this.usedTimes=0}};function Dy(s){return s===ss||s===jo||s===ea}function Ny(s,e,t,n,i,r){let o=new xr,a=new Du,l=new Set,c=[],u=new Map,p=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,b,w,A,I,D){let L=A.fog,F=I.geometry,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,z=e.get(x.envMap||V,O),G=f[x.type],q=n.precision;x.precision!==null&&(q=n.getMaxPrecision(x.precision),q!==x.precision&&Ge("WebGLProgram.getParameters:",x.precision,"not supported, using",q,"instead."));let J=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,se=J!==void 0?J.length:0,de=0;F.morphAttributes.position!==void 0&&(de=1),F.morphAttributes.normal!==void 0&&(de=2),F.morphAttributes.color!==void 0&&(de=3);let Pe,Y,pe,Ee;if(G){let Te=ui[G];Pe=Te.vertexShader,Y=Te.fragmentShader}else{Pe=x.vertexShader,Y=x.fragmentShader;let Te=a.getVertexShaderStage(x),ot=a.getFragmentShaderStage(x);a.update(x,Te,ot),pe=Te.id,Ee=ot.id}let ze=s.getRenderTarget(),xe=s.state.buffers.depth.getReversed(),Be=I.isInstancedMesh===!0,ut=I.isBatchedMesh===!0,Ce=!!x.map,tt=!!x.matcap,j=!!z,te=j&&z.isPMREMTexture===!0,ce=!!x.aoMap,$=!!x.lightMap,ie=!!x.bumpMap&&x.wireframe===!1,re=!!x.normalMap,Re=!!x.displacementMap,Ie=!!x.emissiveMap,nt=!!x.metalnessMap,ge=!!x.roughnessMap,Qe=x.anisotropy>0,U=x.clearcoat>0,gt=x.diffuseRoughness>0,Ze=x.dispersion>0,St=x.retroreflectivity>0,fe=x.iridescence>0,Ot=x.sheen>0,Xe=x.transmission>0,Ke=Qe&&!!x.anisotropyMap,R=U&&!!x.clearcoatMap,E=U&&!!x.clearcoatNormalMap,H=U&&!!x.clearcoatRoughnessMap,oe=gt&&!!x.diffuseRoughnessMap,ne=fe&&!!x.iridescenceMap,me=fe&&!!x.iridescenceThicknessMap,ve=Ot&&!!x.sheenColorMap,Q=Ot&&!!x.sheenRoughnessMap,ee=!!x.specularMap,_e=!!x.specularColorMap,Le=!!x.specularIntensityMap,N=Xe&&!!x.transmissionMap,K=Xe&&!!x.thicknessMap,ae=!!x.gradientMap,ue=!!x.alphaMap,Me=x.alphaTest>0,be=!!x.alphaHash,Ye=!!x.extensions,le=Fn;x.toneMapped&&(ze===null||ze.isXRRenderTarget===!0)&&(le=s.toneMapping);let rt=te?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Oe={shaderID:G,shaderType:x.type,shaderName:x.name,vertexShader:Pe,fragmentShader:Y,defines:x.defines,customVertexShaderID:pe,customFragmentShaderID:Ee,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:q,batching:ut,batchingColor:ut&&I._colorsTexture!==null,instancing:Be,instancingColor:Be&&I.instanceColor!==null,instancingMorph:Be&&I.morphTexture!==null,outputColorSpace:ze===null?s.outputColorSpace:ze.isXRRenderTarget===!0?ze.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ce,matcap:tt,envMap:j,envMapMode:j&&z.mapping,envMapPMREM:te,envMapMaxLod:te?rt.length-1:null,envMapSize:te?rt[0].width:null,aoMap:ce,lightMap:$,bumpMap:ie,normalMap:re,displacementMap:Re,emissiveMap:Ie,normalMapObjectSpace:re&&x.normalMapType===Gd,normalMapTangentSpace:re&&x.normalMapType===ta,packedNormalMap:re&&x.normalMapType===ta&&Dy(x.normalMap.format),metalnessMap:nt,roughnessMap:ge,anisotropy:Qe,anisotropyMap:Ke,clearcoat:U,clearcoatMap:R,clearcoatNormalMap:E,clearcoatRoughnessMap:H,diffuseRoughness:gt,diffuseRoughnessMap:oe,dispersion:Ze,retroreflection:St,iridescence:fe,iridescenceMap:ne,iridescenceThicknessMap:me,sheen:Ot,sheenColorMap:ve,sheenRoughnessMap:Q,specularMap:ee,specularColorMap:_e,specularIntensityMap:Le,transmission:Xe,transmissionMap:N,thicknessMap:K,gradientMap:ae,opaque:x.transparent===!1&&x.blending===Dr&&x.alphaToCoverage===!1,alphaMap:ue,alphaTest:Me,alphaHash:be,combine:x.combine,mapUv:Ce&&d(x.map.channel),aoMapUv:ce&&d(x.aoMap.channel),lightMapUv:$&&d(x.lightMap.channel),bumpMapUv:ie&&d(x.bumpMap.channel),normalMapUv:re&&d(x.normalMap.channel),displacementMapUv:Re&&d(x.displacementMap.channel),emissiveMapUv:Ie&&d(x.emissiveMap.channel),metalnessMapUv:nt&&d(x.metalnessMap.channel),roughnessMapUv:ge&&d(x.roughnessMap.channel),anisotropyMapUv:Ke&&d(x.anisotropyMap.channel),clearcoatMapUv:R&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:me&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:Q&&d(x.sheenRoughnessMap.channel),specularMapUv:ee&&d(x.specularMap.channel),specularColorMapUv:_e&&d(x.specularColorMap.channel),specularIntensityMapUv:Le&&d(x.specularIntensityMap.channel),transmissionMapUv:N&&d(x.transmissionMap.channel),thicknessMapUv:K&&d(x.thicknessMap.channel),alphaMapUv:ue&&d(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(re||Qe),vertexNormals:!!F.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!F.attributes.uv&&(Ce||ue),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||F.attributes.normal===void 0&&re===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:xe,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:de,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(Te=>Te.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&w.length>0,shadowMapType:s.shadowMap.type,toneMapping:le,decodeVideoTexture:Ce&&x.map.isVideoTexture===!0&&dt.getTransfer(x.map.colorSpace)===bt,decodeVideoTextureEmissive:Ie&&x.emissiveMap.isVideoTexture===!0&&dt.getTransfer(x.emissiveMap.colorSpace)===bt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===At,flipSided:x.side===zt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ye&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&x.extensions.multiDraw===!0||ut)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Oe.vertexUv1s=l.has(1),Oe.vertexUv2s=l.has(2),Oe.vertexUv3s=l.has(3),l.clear(),Oe}function v(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let w in x.defines)b.push(w),b.push(x.defines[w]);return x.isRawShaderMaterial===!1&&(h(b,x),g(b,x)),b.push(x.customProgramCacheKey),b.join()}function h(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function g(x,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function M(x){let b=f[x.type],w;if(b){let A=ui[b];w=rp.clone(A.uniforms)}else w=x.uniforms;return w}function S(x,b){let w=u.get(b);return w!==void 0?++w.usedTimes:(w=new Iy(s,b,x,i),c.push(w),u.set(b,w)),w}function _(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function T(x){a.remove(x)}function y(){a.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:M,acquireProgram:S,releaseProgram:_,releaseShaderCache:T,programs:c,dispose:y}}function Uy(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Fy(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function wp(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Ap(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,m,v,h,g){let M=s[e];return M===void 0?(M={id:f.id,object:f,geometry:d,material:m,materialVariant:o(f),groupOrder:v,renderOrder:f.renderOrder,z:h,group:g},s[e]=M):(M.id=f.id,M.object=f,M.geometry=d,M.material=m,M.materialVariant=o(f),M.groupOrder=v,M.renderOrder=f.renderOrder,M.z=h,M.group=g),e++,M}function l(f,d,m,v,h,g,M){M.reversedDepth===!0&&(h=-h);let S=a(f,d,m,v,h,g);m.transmission>0?n.push(S):m.transparent===!0?i.push(S):t.push(S)}function c(f,d,m,v,h,g){let M=a(f,d,m,v,h,g);m.transmission>0?n.unshift(M):m.transparent===!0?i.unshift(M):t.unshift(M)}function u(f,d){t.length>1&&t.sort(f||Fy),n.length>1&&n.sort(d||wp),i.length>1&&i.sort(d||wp)}function p(){for(let f=e,d=s.length;f<d;f++){let m=s[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:p,sort:u}}function Oy(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Ap,s.set(n,[o])):i>=r.length?(o=new Ap,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function By(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new Fe};break;case"SpotLight":t={position:new P,direction:new P,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new P,halfWidth:new P,halfHeight:new P};break}return s[e.id]=t,t}}}function ky(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var zy=0;function Vy(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Gy(s){let e=new By,t=ky(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new P,r=new He,o=new He;function a(c){let u=0,p=0,f=0,d=0,m=0,v=0,h=0,g=0,M=0,S=0,_=0,T=0,y=0,x=0,b=0,w=0;c.sort(Vy);for(let I=0,D=c.length;I<D;I++){let L=c[I],F=L.color,V=L.intensity,O=L.distance,z=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===ss?z=L.shadow.map.texture:z=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=F.r*V,p+=F.g*V,f+=F.b*V;else if(L.isSunLight){let G=e.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let q=L.shadow,J=t.get(L);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[m]=J,n.sunShadowMap[m]=z;let se=q.getViewportCount();for(let de=0;de<se;de++)n.sunShadowMatrix[v+de]=q.getMatrix(de),n.sunShadowCascade[v+de]=q._cascadeData[de];v+=se,m++}n.sun[d]=G,d++}else if(L.isDirectionalLight){let G=e.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let q=L.shadow,J=t.get(L);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize=q.mapSize,n.directionalShadow[h]=J,n.directionalShadowMap[h]=z,n.directionalShadowMatrix[h]=L.shadow.matrix,T++}n.directional[h]=G,h++}else if(L.isSpotLight){let G=e.get(L);G.position.setFromMatrixPosition(L.matrixWorld),G.color.copy(F).multiplyScalar(V),G.distance=O,G.coneCos=Math.cos(L.angle),G.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),G.decay=L.decay,n.spot[M]=G;let q=L.shadow;if(L.map&&(n.spotLightMap[b]=L.map,b++,q.updateMatrices(L),L.castShadow&&w++),n.spotLightMatrix[M]=q.matrix,L.castShadow){let J=t.get(L);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize=q.mapSize,n.spotShadow[M]=J,n.spotShadowMap[M]=z,x++}M++}else if(L.isRectAreaLight){let G=e.get(L);G.color.copy(F).multiplyScalar(V),G.halfWidth.set(L.width*.5,0,0),G.halfHeight.set(0,L.height*.5,0),n.rectArea[S]=G,S++}else if(L.isPointLight){let G=e.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),G.distance=L.distance,G.decay=L.decay,L.castShadow){let q=L.shadow,J=t.get(L);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize=q.mapSize,J.shadowCameraNear=q.camera.near,J.shadowCameraFar=q.camera.far,n.pointShadow[g]=J,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=L.shadow.matrix,y++}n.point[g]=G,g++}else if(L.isHemisphereLight){let G=e.get(L);G.skyColor.copy(L.color).multiplyScalar(V),G.groundColor.copy(L.groundColor).multiplyScalar(V),n.hemi[_]=G,_++}}S>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=p,n.ambient[2]=f;let A=n.hash;(A.sunLength!==d||A.directionalLength!==h||A.pointLength!==g||A.spotLength!==M||A.rectAreaLength!==S||A.hemiLength!==_||A.numSunShadows!==m||A.numDirectionalShadows!==T||A.numPointShadows!==y||A.numSpotShadows!==x||A.numSpotMaps!==b)&&(n.sun.length=d,n.directional.length=h,n.spot.length=M,n.rectArea.length=S,n.point.length=g,n.hemi.length=_,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-w,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=w,A.sunLength=d,A.directionalLength=h,A.pointLength=g,A.spotLength=M,A.rectAreaLength=S,A.hemiLength=_,A.numSunShadows=m,A.numDirectionalShadows=T,A.numPointShadows=y,A.numSpotShadows=x,A.numSpotMaps=b,n.version=zy++)}function l(c,u){let p=0,f=0,d=0,m=0,v=0,h=0,g=u.matrixWorldInverse;for(let M=0,S=c.length;M<S;M++){let _=c[M];if(_.isSunLight){let T=n.sun[p];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(g),p++}else if(_.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(g),f++}else if(_.isSpotLight){let T=n.spot[m];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(g),m++}else if(_.isRectAreaLight){let T=n.rectArea[v];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),T.halfWidth.set(_.width*.5,0,0),T.halfHeight.set(0,_.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),v++}else if(_.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let T=n.hemi[h];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(g),h++}}}return{setup:a,setupView:l,state:n}}function Ep(s){let e=new Gy(s),t=[],n=[],i=[];function r(p){u.camera=p,t.length=0,n.length=0,i.length=0}function o(p){p.isLightProbeGrid?i.push(p):t.push(p)}function a(p){n.push(p)}function l(){e.setup(t),i.sort((p,f)=>p.priority-f.priority||p.id-f.id)}function c(p){e.setupView(t,p)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Hy(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Ep(s),e.set(i,[a])):r>=o.length?(a=new Ep(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Wy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xy=`uniform sampler2D shadow_pass;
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
}`,qy=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],Yy=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],Cp=new He,na=new P,Eu=new P;function Zy(s,e,t){let n=new Ji,i=new he,r=new he,o=new _t,a=new Ii,l=new wl,c={},u=t.maxTextureSize,p={[ns]:zt,[zt]:ns,[At]:At},f=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:Wy,fragmentShader:Xy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new pt;m.setAttribute("position",new vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new it(m,f),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ds;let g=this.type;this.render=function(y,x,b){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||y.length===0)return;this.type===xd&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ds);let w=s.getRenderTarget(),A=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),D=s.state;D.setBlending(Ns),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let L=g!==this.type;L&&x.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(V=>V.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,V=y.length;F<V;F++){let O=y[F],z=O.shadow;if(z===void 0){Ge("WebGLShadowMap:",O,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);let G=z.getFrameExtents();i.multiply(G),r.copy(z.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/G.x),i.x=r.x*G.x,z.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/G.y),i.y=r.y*G.y,z.mapSize.y=r.y));let q=s.state.buffers.depth.getReversed();if(z.camera._reversedDepth=q,z.map===null||L===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Lr){if(O.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new pn(i.x,i.y,{format:ss,type:Rn,minFilter:jt,magFilter:jt,generateMipmaps:!1}),z.map.texture.name=O.name+".shadowMap",z.map.depthTexture=new Pi(i.x,i.y,vn),z.map.depthTexture.name=O.name+".shadowMapDepth",z.map.depthTexture.format=ai,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Nt,z.map.depthTexture.magFilter=Nt}else O.isPointLight?(z.map=new sa(i.x),z.map.depthTexture=new bo(i.x,Kn)):(z.map=new pn(i.x,i.y),z.map.depthTexture=new Pi(i.x,i.y,Kn)),z.map.depthTexture.name=O.name+".shadowMap",z.map.depthTexture.format=ai,this.type===Ds?(z.map.depthTexture.compareFunction=q?mu:pu,z.map.depthTexture.minFilter=jt,z.map.depthTexture.magFilter=jt):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Nt,z.map.depthTexture.magFilter=Nt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==i.x||z.map.height!==i.y)&&z.map.setSize(i.x,i.y);let J=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();O.isPointLight!==!0&&z.updateMatrices(O,b);let se=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:b.layers;for(let de=0;de<J;de++){let Pe=z.getCamera(de);if(O.isPointLight){let Y=z.camera,pe=z.matrix,Ee=O.distance||Y.far;Ee!==Y.far&&(Y.far=Ee,Y.updateProjectionMatrix()),na.setFromMatrixPosition(O.matrixWorld),Y.position.copy(na),Eu.copy(Y.position),Eu.add(qy[de]),Y.up.copy(Yy[de]),Y.lookAt(Eu),Y.updateMatrixWorld(),pe.makeTranslation(-na.x,-na.y,-na.z),Cp.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Cp,Y.coordinateSystem,Y.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)s.setRenderTarget(z.map,de),s.clear();else{de===0&&(s.setRenderTarget(z.map),s.clear());let Y=z.getViewport(de);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),D.viewport(o)}n=z.getFrustum(de),_(x,b,Pe,O,se,this.type)}z.isPointLightShadow!==!0&&this.type===Lr&&M(z,b),z.needsUpdate=!1}g=this.type,h.needsUpdate=!1,s.setRenderTarget(w,A,I)};function M(y,x){let b=e.update(v);f.defines.VSM_SAMPLES!==y.blurSamples&&(f.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null?y.mapPass=new pn(i.x,i.y,{format:ss,type:Rn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),f.uniforms.shadow_pass.value=y.map.depthTexture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,s.setRenderTarget(y.mapPass),s.clear(),s.renderBufferDirect(x,null,b,f,v,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,s.setRenderTarget(y.map),s.clear(),s.renderBufferDirect(x,null,b,d,v,null)}function S(y,x,b,w){let A=null,I=b.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(I!==void 0)A=I;else if(A=b.isPointLight===!0?l:a,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let D=A.uuid,L=x.uuid,F=c[D];F===void 0&&(F={},c[D]=F);let V=F[L];V===void 0&&(V=A.clone(),F[L]=V,x.addEventListener("dispose",T)),A=V}if(A.visible=x.visible,A.wireframe=x.wireframe,w===Lr?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:p[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let D=s.properties.get(A);D.light=b}return A}function _(y,x,b,w,A,I){if(y.visible===!1)return;if(y.layers.test(A)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&I===Lr)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,y.matrixWorld);let F=e.update(y),V=y.material;if(Array.isArray(V)){let O=F.groups;for(let z=0,G=O.length;z<G;z++){let q=O[z],J=V[q.materialIndex];if(J&&J.visible){let se=S(y,J,w,I);y.onBeforeShadow(s,y,x,b,F,se,q),s.renderBufferDirect(b,null,F,se,y,q),y.onAfterShadow(s,y,x,b,F,se,q)}}}else if(V.visible){let O=S(y,V,w,I);y.onBeforeShadow(s,y,x,b,F,O,null),s.renderBufferDirect(b,null,F,O,y,null),y.onAfterShadow(s,y,x,b,F,O,null)}}let L=y.children;for(let F=0,V=L.length;F<V;F++)_(L[F],x,b,w,A,I)}function T(y){y.target.removeEventListener("dispose",T);for(let b in c){let w=c[b],A=y.target.uuid;A in w&&(w[A].dispose(),delete w[A])}}}function Jy(s,e){function t(){let N=!1,K=new _t,ae=null,ue=new _t(0,0,0,0);return{setMask:function(Me){ae!==Me&&!N&&(s.colorMask(Me,Me,Me,Me),ae=Me)},setLocked:function(Me){N=Me},setClear:function(Me,be,Ye,le,rt){rt===!0&&(Me*=le,be*=le,Ye*=le),K.set(Me,be,Ye,le),ue.equals(K)===!1&&(s.clearColor(Me,be,Ye,le),ue.copy(K))},reset:function(){N=!1,ae=null,ue.set(-1,0,0,0)}}}function n(){let N=!1,K=!1,ae=null,ue=null,Me=null;return{setReversed:function(be){if(K!==be){let Ye=e.get("EXT_clip_control");be?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT),K=be;let le=Me;Me=null,this.setClear(le)}},getReversed:function(){return K},setTest:function(be){be?xe(s.DEPTH_TEST):Be(s.DEPTH_TEST)},setMask:function(be){ae!==be&&!N&&(s.depthMask(be),ae=be)},setFunc:function(be){if(K&&(be=jd[be]),ue!==be){switch(be){case nl:s.depthFunc(s.NEVER);break;case il:s.depthFunc(s.ALWAYS);break;case sl:s.depthFunc(s.LESS);break;case pr:s.depthFunc(s.LEQUAL);break;case rl:s.depthFunc(s.EQUAL);break;case ol:s.depthFunc(s.GEQUAL);break;case al:s.depthFunc(s.GREATER);break;case ll:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ue=be}},setLocked:function(be){N=be},setClear:function(be){Me!==be&&(Me=be,K&&(be=1-be),s.clearDepth(be))},reset:function(){N=!1,ae=null,ue=null,Me=null,K=!1}}}function i(){let N=!1,K=null,ae=null,ue=null,Me=null,be=null,Ye=null,le=null,rt=null;return{setTest:function(Oe){N||(Oe?xe(s.STENCIL_TEST):Be(s.STENCIL_TEST))},setMask:function(Oe){K!==Oe&&!N&&(s.stencilMask(Oe),K=Oe)},setFunc:function(Oe,Te,ot){(ae!==Oe||ue!==Te||Me!==ot)&&(s.stencilFunc(Oe,Te,ot),ae=Oe,ue=Te,Me=ot)},setOp:function(Oe,Te,ot){(be!==Oe||Ye!==Te||le!==ot)&&(s.stencilOp(Oe,Te,ot),be=Oe,Ye=Te,le=ot)},setLocked:function(Oe){N=Oe},setClear:function(Oe){rt!==Oe&&(s.clearStencil(Oe),rt=Oe)},reset:function(){N=!1,K=null,ae=null,ue=null,Me=null,be=null,Ye=null,le=null,rt=null}}}let r=new t,o=new n,a=new i,l={},c=new WeakMap,u={},p={},f={},d=new WeakMap,m=[],v=null,h=!1,g=null,M=null,S=null,_=null,T=null,y=null,x=null,b=new Fe(0,0,0),w=0,A=!1,I=null,D=null,L=null,F=null,V=null,O=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,G=0,q=s.getParameter(s.VERSION);q.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(q)[1]),z=G>=1):q.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),z=G>=2);let J=null,se={},de=s.getParameter(s.SCISSOR_BOX),Pe=s.getParameter(s.VIEWPORT),Y=new _t().fromArray(de),pe=new _t().fromArray(Pe);function Ee(N,K,ae,ue){let Me=new Uint8Array(4),be=s.createTexture();s.bindTexture(N,be),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ye=0;Ye<ae;Ye++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(K,0,s.RGBA,1,1,ue,0,s.RGBA,s.UNSIGNED_BYTE,Me):s.texImage2D(K+Ye,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Me);return be}let ze={};ze[s.TEXTURE_2D]=Ee(s.TEXTURE_2D,s.TEXTURE_2D,1),ze[s.TEXTURE_CUBE_MAP]=Ee(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ze[s.TEXTURE_2D_ARRAY]=Ee(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ze[s.TEXTURE_3D]=Ee(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),xe(s.DEPTH_TEST),o.setFunc(pr),re(!1),Re(Jh),xe(s.CULL_FACE),$(Ns);function xe(N){u[N]!==!0&&(s.enable(N),u[N]=!0)}function Be(N){u[N]!==!1&&(s.disable(N),u[N]=!1)}function ut(N,K){return N===s.FRAMEBUFFER?f[s.DRAW_FRAMEBUFFER]===K&&f[s.READ_FRAMEBUFFER]===K?!1:(s.bindFramebuffer(s.FRAMEBUFFER,K),f[s.DRAW_FRAMEBUFFER]=K,f[s.READ_FRAMEBUFFER]=K,!0):f[N]===K?!1:(s.bindFramebuffer(N,K),f[N]=K,!0)}function Ce(N){return N===s.FRAMEBUFFER&&(N=s.DRAW_FRAMEBUFFER),f[N]||null}function tt(N,K){let ae=m,ue=!1;if(N){ae=d.get(K),ae===void 0&&(ae=[],d.set(K,ae));let Me=N.textures;if(ae.length!==Me.length||ae[0]!==s.COLOR_ATTACHMENT0){for(let be=0,Ye=Me.length;be<Ye;be++)ae[be]=s.COLOR_ATTACHMENT0+be;ae.length=Me.length,ue=!0}}else ae[0]!==s.BACK&&(ae[0]=s.BACK,ue=!0);ue&&s.drawBuffers(ae)}function j(N){return v!==N?(s.useProgram(N),v=N,!0):!1}let te={[Fs]:s.FUNC_ADD,[yd]:s.FUNC_SUBTRACT,[Sd]:s.FUNC_REVERSE_SUBTRACT};te[Md]=s.MIN,te[bd]=s.MAX;let ce={[Td]:s.ZERO,[wd]:s.ONE,[Ad]:s.SRC_COLOR,[Qh]:s.SRC_ALPHA,[Ld]:s.SRC_ALPHA_SATURATE,[Pd]:s.DST_COLOR,[Cd]:s.DST_ALPHA,[Ed]:s.ONE_MINUS_SRC_COLOR,[jh]:s.ONE_MINUS_SRC_ALPHA,[Id]:s.ONE_MINUS_DST_COLOR,[Rd]:s.ONE_MINUS_DST_ALPHA,[Dd]:s.CONSTANT_COLOR,[Nd]:s.ONE_MINUS_CONSTANT_COLOR,[Ud]:s.CONSTANT_ALPHA,[Fd]:s.ONE_MINUS_CONSTANT_ALPHA};function $(N,K,ae,ue,Me,be,Ye,le,rt,Oe){if(N===Ns){h===!0&&(Be(s.BLEND),h=!1);return}if(h===!1&&(xe(s.BLEND),h=!0),N!==vd){if(N!==g||Oe!==A){if((M!==Fs||T!==Fs)&&(s.blendEquation(s.FUNC_ADD),M=Fs,T=Fs),Oe)switch(N){case Dr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Us:s.blendFunc(s.ONE,s.ONE);break;case $h:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Kh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:qe("WebGLState: Invalid blending: ",N);break}else switch(N){case Dr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Us:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case $h:qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kh:qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qe("WebGLState: Invalid blending: ",N);break}S=null,_=null,y=null,x=null,b.set(0,0,0),w=0,g=N,A=Oe}return}Me=Me||K,be=be||ae,Ye=Ye||ue,(K!==M||Me!==T)&&(s.blendEquationSeparate(te[K],te[Me]),M=K,T=Me),(ae!==S||ue!==_||be!==y||Ye!==x)&&(s.blendFuncSeparate(ce[ae],ce[ue],ce[be],ce[Ye]),S=ae,_=ue,y=be,x=Ye),(le.equals(b)===!1||rt!==w)&&(s.blendColor(le.r,le.g,le.b,rt),b.copy(le),w=rt),g=N,A=!1}function ie(N,K){N.side===At?Be(s.CULL_FACE):xe(s.CULL_FACE);let ae=N.side===zt;K&&(ae=!ae),re(ae),N.blending===Dr&&N.transparent===!1?$(Ns):$(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let ue=N.stencilWrite;a.setTest(ue),ue&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),nt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?xe(s.SAMPLE_ALPHA_TO_COVERAGE):Be(s.SAMPLE_ALPHA_TO_COVERAGE)}function re(N){I!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),I=N)}function Re(N){N!==gd?(xe(s.CULL_FACE),N!==D&&(N===Jh?s.cullFace(s.BACK):N===_d?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Be(s.CULL_FACE),D=N}function Ie(N){N!==L&&(z&&s.lineWidth(N),L=N)}function nt(N,K,ae){N?(xe(s.POLYGON_OFFSET_FILL),(F!==K||V!==ae)&&(F=K,V=ae,o.getReversed()&&(K=-K,ae=-ae),s.polygonOffset(K,ae))):Be(s.POLYGON_OFFSET_FILL)}function ge(N){N?xe(s.SCISSOR_TEST):Be(s.SCISSOR_TEST)}function Qe(N){N===void 0&&(N=s.TEXTURE0+O-1),J!==N&&(s.activeTexture(N),J=N)}function U(N,K,ae){ae===void 0&&(J===null?ae=s.TEXTURE0+O-1:ae=J);let ue=se[ae];ue===void 0&&(ue={type:void 0,texture:void 0},se[ae]=ue),(ue.type!==N||ue.texture!==K)&&(J!==ae&&(s.activeTexture(ae),J=ae),s.bindTexture(N,K||ze[N]),ue.type=N,ue.texture=K)}function gt(){let N=se[J];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Ze(){try{s.compressedTexImage2D(...arguments)}catch(N){qe("WebGLState:",N)}}function St(){try{s.compressedTexImage3D(...arguments)}catch(N){qe("WebGLState:",N)}}function fe(){try{s.texSubImage2D(...arguments)}catch(N){qe("WebGLState:",N)}}function Ot(){try{s.texSubImage3D(...arguments)}catch(N){qe("WebGLState:",N)}}function Xe(){try{s.compressedTexSubImage2D(...arguments)}catch(N){qe("WebGLState:",N)}}function Ke(){try{s.compressedTexSubImage3D(...arguments)}catch(N){qe("WebGLState:",N)}}function R(){try{s.texStorage2D(...arguments)}catch(N){qe("WebGLState:",N)}}function E(){try{s.texStorage3D(...arguments)}catch(N){qe("WebGLState:",N)}}function H(){try{s.texImage2D(...arguments)}catch(N){qe("WebGLState:",N)}}function oe(){try{s.texImage3D(...arguments)}catch(N){qe("WebGLState:",N)}}function ne(N){return p[N]!==void 0?p[N]:s.getParameter(N)}function me(N,K){p[N]!==K&&(s.pixelStorei(N,K),p[N]=K)}function ve(N){Y.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),Y.copy(N))}function Q(N){pe.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),pe.copy(N))}function ee(N,K){let ae=c.get(K);ae===void 0&&(ae=new WeakMap,c.set(K,ae));let ue=ae.get(N);ue===void 0&&(ue=s.getUniformBlockIndex(K,N.name),s.uniformBlockBinding(K,ue,ue),ae.set(N,ue))}function _e(N,K,ae){let Me=c.get(K).get(N);l[Me]!==ae&&(s.bindBufferBase(s.UNIFORM_BUFFER,Me,ae),l[Me]=ae)}function Le(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},p={},J=null,se={},f={},l={},d=new WeakMap,m=[],v=null,h=!1,g=null,M=null,S=null,_=null,T=null,y=null,x=null,b=new Fe(0,0,0),w=0,A=!1,I=null,D=null,L=null,F=null,V=null,Y.set(0,0,s.canvas.width,s.canvas.height),pe.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:xe,disable:Be,bindFramebuffer:ut,getBoundFramebuffer:Ce,drawBuffers:tt,useProgram:j,setBlending:$,setMaterial:ie,setFlipSided:re,setCullFace:Re,setLineWidth:Ie,setPolygonOffset:nt,setScissorTest:ge,activeTexture:Qe,bindTexture:U,unbindTexture:gt,compressedTexImage2D:Ze,compressedTexImage3D:St,texImage2D:H,texImage3D:oe,pixelStorei:me,getParameter:ne,updateUBOMapping:ee,uniformBlockBinding:_e,texStorage2D:R,texStorage3D:E,texSubImage2D:fe,texSubImage3D:Ot,compressedTexSubImage2D:Xe,compressedTexSubImage3D:Ke,scissor:ve,viewport:Q,reset:Le}}function $y(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new he,u=new WeakMap,p=new Set,f,d=new WeakMap,m=new Set,v=new FinalizationRegistry(R=>m.delete(R)),h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,E){return h?new OffscreenCanvas(R,E):mo("canvas")}function M(R,E,H){let oe=1,ne=Ke(R);if((ne.width>H||ne.height>H)&&(oe=H/Math.max(ne.width,ne.height)),oe<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let me=Math.floor(oe*ne.width),ve=Math.floor(oe*ne.height);f===void 0&&(f=g(me,ve));let Q=E?g(me,ve):f;return Q.width=me,Q.height=ve,Q.getContext("2d").drawImage(R,0,0,me,ve),Ge("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+me+"x"+ve+")."),Q}else return"data"in R&&Ge("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),R;return R}function S(R){return R.type===vn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function _(R){s.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(R,E,H,oe,ne,me=!1){if(R!==null){if(s[R]!==void 0)return s[R];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ve;oe&&(ve=e.get("EXT_texture_norm16"),ve||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=E;if(E===s.RED&&(H===s.FLOAT&&(Q=s.R32F),H===s.HALF_FLOAT&&(Q=s.R16F),H===s.UNSIGNED_BYTE&&(Q=s.R8),H===s.UNSIGNED_SHORT&&ve&&(Q=ve.R16_EXT),H===s.SHORT&&ve&&(Q=ve.R16_SNORM_EXT)),E===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(Q=s.R8UI),H===s.UNSIGNED_SHORT&&(Q=s.R16UI),H===s.UNSIGNED_INT&&(Q=s.R32UI),H===s.BYTE&&(Q=s.R8I),H===s.SHORT&&(Q=s.R16I),H===s.INT&&(Q=s.R32I)),E===s.RG&&(H===s.FLOAT&&(Q=s.RG32F),H===s.HALF_FLOAT&&(Q=s.RG16F),H===s.UNSIGNED_BYTE&&(Q=s.RG8),H===s.UNSIGNED_SHORT&&ve&&(Q=ve.RG16_EXT),H===s.SHORT&&ve&&(Q=ve.RG16_SNORM_EXT)),E===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(Q=s.RG8UI),H===s.UNSIGNED_SHORT&&(Q=s.RG16UI),H===s.UNSIGNED_INT&&(Q=s.RG32UI),H===s.BYTE&&(Q=s.RG8I),H===s.SHORT&&(Q=s.RG16I),H===s.INT&&(Q=s.RG32I)),E===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(Q=s.RGB8UI),H===s.UNSIGNED_SHORT&&(Q=s.RGB16UI),H===s.UNSIGNED_INT&&(Q=s.RGB32UI),H===s.BYTE&&(Q=s.RGB8I),H===s.SHORT&&(Q=s.RGB16I),H===s.INT&&(Q=s.RGB32I)),E===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(Q=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(Q=s.RGBA16UI),H===s.UNSIGNED_INT&&(Q=s.RGBA32UI),H===s.BYTE&&(Q=s.RGBA8I),H===s.SHORT&&(Q=s.RGBA16I),H===s.INT&&(Q=s.RGBA32I)),E===s.RGB&&(H===s.UNSIGNED_SHORT&&ve&&(Q=ve.RGB16_EXT),H===s.SHORT&&ve&&(Q=ve.RGB16_SNORM_EXT),H===s.UNSIGNED_INT_5_9_9_9_REV&&(Q=s.RGB9_E5),H===s.UNSIGNED_INT_10F_11F_11F_REV&&(Q=s.R11F_G11F_B10F)),E===s.RGBA){let ee=me?po:dt.getTransfer(ne);H===s.FLOAT&&(Q=s.RGBA32F),H===s.HALF_FLOAT&&(Q=s.RGBA16F),H===s.UNSIGNED_BYTE&&(Q=ee===bt?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT&&ve&&(Q=ve.RGBA16_EXT),H===s.SHORT&&ve&&(Q=ve.RGBA16_SNORM_EXT),H===s.UNSIGNED_SHORT_4_4_4_4&&(Q=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(Q=s.RGB5_A1)}return(Q===s.R16F||Q===s.R32F||Q===s.RG16F||Q===s.RG32F||Q===s.RGBA16F||Q===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function x(R,E){let H;return R?E===null||E===Kn||E===Bs?H=s.DEPTH24_STENCIL8:E===vn?H=s.DEPTH32F_STENCIL8:E===Ur&&(H=s.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Kn||E===Bs?H=s.DEPTH_COMPONENT24:E===vn?H=s.DEPTH_COMPONENT32F:E===Ur&&(H=s.DEPTH_COMPONENT16),H}function b(R,E){return S(R)===!0||R.isFramebufferTexture&&R.minFilter!==Nt&&R.minFilter!==jt?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function w(R){let E=new WeakRef(R);n.get(R).__ref=E,m.add(E),v.register(R,E,E)}function A(R){let E=n.get(R).__ref;E!==void 0&&(m.delete(E),v.unregister(E))}function I(R){L(R.target)}function D(R){F(R.target)}function L(R){R.removeEventListener("dispose",I),A(R),O(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&p.delete(R)}function F(R){R.removeEventListener("dispose",D),A(R),G(R)}function V(){for(let R of m){let E=R.deref();E!==void 0&&(E.isRenderTarget===!0?F(E):L(E))}m.clear(),p.clear()}function O(R){let E=n.get(R);if(E.__webglInit===void 0)return;let H=R.source,oe=d.get(H);if(oe){let ne=oe[E.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&z(R),Object.keys(oe).length===0&&d.delete(H)}n.remove(R)}function z(R){let E=n.get(R);s.deleteTexture(E.__webglTexture);let H=R.source,oe=d.get(H);delete oe[E.__cacheKey],o.memory.textures--}function G(R){let E=n.get(R);E.__depthDisposeCallback&&E.__depthDisposeCallback();let H=R.depthTexture;if(H&&H.renderTarget===R&&L(H),R.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(E.__webglFramebuffer[ne]))for(let me=0;me<E.__webglFramebuffer[ne].length;me++)s.deleteFramebuffer(E.__webglFramebuffer[ne][me]);else s.deleteFramebuffer(E.__webglFramebuffer[ne]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[ne])}else{if(Array.isArray(E.__webglFramebuffer))for(let ne=0;ne<E.__webglFramebuffer.length;ne++)s.deleteFramebuffer(E.__webglFramebuffer[ne]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ne=0;ne<E.__webglColorRenderbuffer.length;ne++)E.__webglColorRenderbuffer[ne]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[ne]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let oe=R.textures;for(let ne=0,me=oe.length;ne<me;ne++){let ve=n.get(oe[ne]);ve.__webglTexture&&(s.deleteTexture(ve.__webglTexture),o.memory.textures--),n.remove(oe[ne])}n.remove(R)}let q=0;function J(){q=0}function se(){return q}function de(R){q=R}function Pe(){let R=q;return R>=i.maxTextures&&Ge("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+i.maxTextures),q+=1,R}function Y(R){let E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.mipmapsAutoUpdate),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function pe(R,E){let H=n.get(R);if(R.isVideoTexture&&Ot(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&H.__version!==R.version){let oe=R.image;if(oe===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{$(H,R,E);return}}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+E)}function Ee(R,E){let H=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){$(H,R,E);return}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+E)}function ze(R,E){let H=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){$(H,R,E);return}t.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+E)}function xe(R,E){let H=n.get(R);if(R.version>0&&H.__version!==R.version){ie(H,R,E);return}t.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+E)}let Be={[Ei]:s.REPEAT,[oi]:s.CLAMP_TO_EDGE,[cl]:s.MIRRORED_REPEAT},ut={[Nt]:s.NEAREST,[Bl]:s.NEAREST_MIPMAP_NEAREST,[au]:s.NEAREST_MIPMAP_LINEAR,[jt]:s.LINEAR,[zd]:s.LINEAR_MIPMAP_NEAREST,[Os]:s.LINEAR_MIPMAP_LINEAR},Ce={[Wd]:s.NEVER,[gu]:s.ALWAYS,[Xd]:s.LESS,[pu]:s.LEQUAL,[qd]:s.EQUAL,[mu]:s.GEQUAL,[Yd]:s.GREATER,[Zd]:s.NOTEQUAL};function tt(R,E){let H=E.magFilter,oe=E.minFilter;if(E.type===vn&&E.format!==ai&&E.format!==ci&&e.has("OES_texture_float_linear")===!1&&((H!==Nt||oe!==Nt&&oe!==Bl)&&Nn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=Nt,oe=oe!==Nt&&oe!==jt&&E.mipmaps.length>0?Bl:Nt),s.texParameteri(R,s.TEXTURE_WRAP_S,Be[E.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,Be[E.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,Be[E.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,ut[H]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,ut[oe]),E.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,Ce[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Nt||E.minFilter!==au&&E.minFilter!==Os||E.type===vn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let ne=e.get("EXT_texture_filter_anisotropic");s.texParameterf(R,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function j(R,E){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",I),w(E));let oe=E.source,ne=d.get(oe);ne===void 0&&(ne={},d.set(oe,ne));let me=Y(E);if(me!==R.__cacheKey){ne[me]===void 0&&(ne[me]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,H=!0),ne[me].usedTimes++;let ve=ne[R.__cacheKey];ve!==void 0&&(ne[R.__cacheKey].usedTimes--,ve.usedTimes===0&&z(E)),R.__cacheKey=me,R.__webglTexture=ne[me].texture}return H}function te(R,E,H){return Math.floor(Math.floor(R/H)/E)}function ce(R,E,H,oe){let me=R.updateRanges;if(me.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,H,oe,E.data);else{me.sort((Le,N)=>Le.start-N.start);let ve=0;for(let Le=1;Le<me.length;Le++){let N=me[ve],K=me[Le],ae=N.start+N.count,ue=te(K.start,E.width,4),Me=te(N.start,E.width,4);K.start<=ae+1&&ue===Me&&te(K.start+K.count-1,E.width,4)===ue?N.count=Math.max(N.count,K.start+K.count-N.start):(++ve,me[ve]=K)}me.length=ve+1;let Q=t.getParameter(s.UNPACK_ROW_LENGTH),ee=t.getParameter(s.UNPACK_SKIP_PIXELS),_e=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let Le=0,N=me.length;Le<N;Le++){let K=me[Le],ae=Math.floor(K.start/4),ue=Math.ceil(K.count/4),Me=ae%E.width,be=Math.floor(ae/E.width),Ye=ue,le=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(s.UNPACK_SKIP_ROWS,be),t.texSubImage2D(s.TEXTURE_2D,0,Me,be,Ye,le,H,oe,E.data)}R.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,Q),t.pixelStorei(s.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(s.UNPACK_SKIP_ROWS,_e)}}function $(R,E,H){let oe=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(oe=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(oe=s.TEXTURE_3D);let ne=j(R,E),me=E.source;t.bindTexture(oe,R.__webglTexture,s.TEXTURE0+H);let ve=n.get(me);if(me.version!==ve.__version||ne===!0){if(t.activeTexture(s.TEXTURE0+H),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let le=dt.getPrimaries(dt.workingColorSpace),rt=E.colorSpace===Di?null:dt.getPrimaries(E.colorSpace),Oe=E.colorSpace===Di||le===rt?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe)}t.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment);let ee=M(E.image,!1,i.maxTextureSize);ee=Xe(E,ee);let _e=r.convert(E.format,E.colorSpace),Le=r.convert(E.type),N=y(E.internalFormat,_e,Le,E.normalized,E.colorSpace,E.isVideoTexture);tt(oe,E);let K,ae=E.mipmaps,ue=E.isVideoTexture!==!0,Me=ve.__version===void 0||ne===!0,be=me.dataReady,Ye=b(E,ee);if(E.isDepthTexture)N=x(E.format===ci,E.type),Me&&(ue?t.texStorage2D(s.TEXTURE_2D,1,N,ee.width,ee.height):t.texImage2D(s.TEXTURE_2D,0,N,ee.width,ee.height,0,_e,Le,null));else if(E.isDataTexture)if(ae.length>0){ue&&Me&&t.texStorage2D(s.TEXTURE_2D,Ye,N,ae[0].width,ae[0].height);for(let le=0,rt=ae.length;le<rt;le++)K=ae[le],ue?be&&t.texSubImage2D(s.TEXTURE_2D,le,0,0,K.width,K.height,_e,Le,K.data):t.texImage2D(s.TEXTURE_2D,le,N,K.width,K.height,0,_e,Le,K.data);E.generateMipmaps=!1}else ue?(Me&&t.texStorage2D(s.TEXTURE_2D,Ye,N,ee.width,ee.height),be&&ce(E,ee,_e,Le)):t.texImage2D(s.TEXTURE_2D,0,N,ee.width,ee.height,0,_e,Le,ee.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ue&&Me&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ye,N,ae[0].width,ae[0].height,ee.depth);for(let le=0,rt=ae.length;le<rt;le++)if(K=ae[le],E.format!==On)if(_e!==null)if(ue){if(be)if(E.layerUpdates.size>0){let Oe=wu(K.width,K.height,E.format,E.type);for(let Te of E.layerUpdates){let ot=K.data.subarray(Te*Oe/K.data.BYTES_PER_ELEMENT,(Te+1)*Oe/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,Te,K.width,K.height,1,_e,ot)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,0,K.width,K.height,ee.depth,_e,K.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,le,N,K.width,K.height,ee.depth,0,K.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?be&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,0,K.width,K.height,ee.depth,_e,Le,K.data):t.texImage3D(s.TEXTURE_2D_ARRAY,le,N,K.width,K.height,ee.depth,0,_e,Le,K.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ue&&Me&&t.texStorage2D(s.TEXTURE_2D,Ye,N,ae[0].width,ae[0].height);for(let le=0,rt=ae.length;le<rt;le++)K=ae[le],E.format!==On?_e!==null?ue?be&&t.compressedTexSubImage2D(s.TEXTURE_2D,le,0,0,K.width,K.height,_e,K.data):t.compressedTexImage2D(s.TEXTURE_2D,le,N,K.width,K.height,0,K.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?be&&t.texSubImage2D(s.TEXTURE_2D,le,0,0,K.width,K.height,_e,Le,K.data):t.texImage2D(s.TEXTURE_2D,le,N,K.width,K.height,0,_e,Le,K.data)}else if(E.isDataArrayTexture)if(ue){if(Me&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ye,N,ee.width,ee.height,ee.depth),be)if(E.layerUpdates.size>0){let le=wu(ee.width,ee.height,E.format,E.type);for(let rt of E.layerUpdates){let Oe=ee.data.subarray(rt*le/ee.data.BYTES_PER_ELEMENT,(rt+1)*le/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,rt,ee.width,ee.height,1,_e,Le,Oe)}E.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,_e,Le,ee.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,N,ee.width,ee.height,ee.depth,0,_e,Le,ee.data);else if(E.isData3DTexture)ue?(Me&&t.texStorage3D(s.TEXTURE_3D,Ye,N,ee.width,ee.height,ee.depth),be&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,_e,Le,ee.data)):t.texImage3D(s.TEXTURE_3D,0,N,ee.width,ee.height,ee.depth,0,_e,Le,ee.data);else if(E.isFramebufferTexture){if(Me)if(ue)t.texStorage2D(s.TEXTURE_2D,Ye,N,ee.width,ee.height);else{let le=ee.width,rt=ee.height;for(let Oe=0;Oe<Ye;Oe++)t.texImage2D(s.TEXTURE_2D,Oe,N,le,rt,0,_e,Le,null),le>>=1,rt>>=1}}else if(E.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let le=s.canvas;if(le.getAttribute("content")!=="drawable"&&le.setAttribute("content","drawable"),ee.hasAttribute("drawable")||ee.setAttribute("drawable",""),ee.parentNode!==le){le.appendChild(ee),p.add(E),le.onpaint=ot=>{let Gt=ot.changedElements;for(let Vn of p)Gt.includes(Vn.image)&&(Vn.needsUpdate=!0)},le.requestPaint();return}let rt;try{rt=le.getElementImageDefaultSize(ee)}catch(ot){if(ot.name!=="InvalidStateError")throw ot;le.requestPaint();return}let Oe=Math.ceil(rt.width),Te=Math.ceil(rt.height);if(Oe===0||Te===0)return;(Me||R.__width!==Oe||R.__height!==Te)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Oe,Te,0,s.RGBA,s.UNSIGNED_BYTE,null),R.__width=Oe,R.__height=Te),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,ee,{width:Oe,height:Te}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ae.length>0){if(ue&&Me){let le=Ke(ae[0]);t.texStorage2D(s.TEXTURE_2D,Ye,N,le.width,le.height)}for(let le=0,rt=ae.length;le<rt;le++)K=ae[le],ue?be&&t.texSubImage2D(s.TEXTURE_2D,le,0,0,_e,Le,K):t.texImage2D(s.TEXTURE_2D,le,N,_e,Le,K);E.generateMipmaps=!1}else if(ue){if(Me){let le=Ke(ee);t.texStorage2D(s.TEXTURE_2D,Ye,N,le.width,le.height)}be&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,_e,Le,ee)}else t.texImage2D(s.TEXTURE_2D,0,N,_e,Le,ee);S(E)&&E.mipmapsAutoUpdate===!0&&_(oe),ve.__version=me.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function ie(R,E,H){if(E.image.length!==6)return;let oe=j(R,E),ne=E.source;t.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+H);let me=n.get(ne);if(ne.version!==me.__version||oe===!0){t.activeTexture(s.TEXTURE0+H);let ve=dt.getPrimaries(dt.workingColorSpace),Q=E.colorSpace===Di?null:dt.getPrimaries(E.colorSpace),ee=E.colorSpace===Di||ve===Q?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let _e=E.isCompressedTexture||E.image[0].isCompressedTexture,Le=E.image[0]&&E.image[0].isDataTexture,N=[];for(let Te=0;Te<6;Te++)!_e&&!Le?N[Te]=M(E.image[Te],!0,i.maxCubemapSize):N[Te]=Le?E.image[Te].image:E.image[Te],N[Te]=Xe(E,N[Te]);let K=N[0],ae=r.convert(E.format,E.colorSpace),ue=r.convert(E.type),Me=y(E.internalFormat,ae,ue,E.normalized,E.colorSpace),be=E.isVideoTexture!==!0,Ye=me.__version===void 0||oe===!0,le=ne.dataReady,rt=b(E,K);tt(s.TEXTURE_CUBE_MAP,E);let Oe;if(E.isDepthTexture){if(Me=x(E.format===ci,E.type),Ye)if(be)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Me,K.width,K.height);else for(let Te=0;Te<6;Te++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Me,K.width,K.height,0,ae,ue,null)}else if(_e){be&&Ye&&t.texStorage2D(s.TEXTURE_CUBE_MAP,rt,Me,K.width,K.height);for(let Te=0;Te<6;Te++){Oe=N[Te].mipmaps;for(let ot=0;ot<Oe.length;ot++){let Gt=Oe[ot];E.format!==On?ae!==null?be?le&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ot,0,0,Gt.width,Gt.height,ae,Gt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ot,Me,Gt.width,Gt.height,0,Gt.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):be?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ot,0,0,Gt.width,Gt.height,ae,ue,Gt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ot,Me,Gt.width,Gt.height,0,ae,ue,Gt.data)}}}else{if(Oe=E.mipmaps,be&&Ye){Oe.length>0&&rt++;let Te=Ke(N[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,rt,Me,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(Le){be?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,N[Te].width,N[Te].height,ae,ue,N[Te].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Me,N[Te].width,N[Te].height,0,ae,ue,N[Te].data);for(let ot=0;ot<Oe.length;ot++){let Vn=Oe[ot].image[Te].image;be?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ot+1,0,0,Vn.width,Vn.height,ae,ue,Vn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ot+1,Me,Vn.width,Vn.height,0,ae,ue,Vn.data)}}else{be?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,ae,ue,N[Te]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Me,ae,ue,N[Te]);for(let ot=0;ot<Oe.length;ot++){let Gt=Oe[ot];be?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ot+1,0,0,ae,ue,Gt.image[Te]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ot+1,Me,ae,ue,Gt.image[Te])}}}S(E)&&E.mipmapsAutoUpdate===!0&&_(s.TEXTURE_CUBE_MAP),me.__version=ne.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function re(R,E,H,oe,ne,me){let ve=r.convert(H.format,H.colorSpace),Q=r.convert(H.type),ee=y(H.internalFormat,ve,Q,H.normalized,H.colorSpace),_e=n.get(E),Le=n.get(H);if(Le.__renderTarget=E,!_e.__hasExternalTextures){let N=Math.max(1,E.width>>me),K=Math.max(1,E.height>>me);ne===s.TEXTURE_3D||ne===s.TEXTURE_2D_ARRAY?t.texImage3D(ne,me,ee,N,K,E.depth,0,ve,Q,null):t.texImage2D(ne,me,ee,N,K,0,ve,Q,null)}t.bindFramebuffer(s.FRAMEBUFFER,R),fe(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,oe,ne,Le.__webglTexture,0,St(E)):(ne===s.TEXTURE_2D||ne>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,oe,ne,Le.__webglTexture,me),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Re(R,E,H){if(s.bindRenderbuffer(s.RENDERBUFFER,R),E.depthBuffer){let oe=E.depthTexture,ne=oe&&oe.isDepthTexture?oe.type:null,me=x(E.stencilBuffer,ne),ve=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;fe(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,St(E),me,E.width,E.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,St(E),me,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,me,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ve,s.RENDERBUFFER,R)}else{let oe=E.textures;for(let ne=0;ne<oe.length;ne++){let me=oe[ne],ve=r.convert(me.format,me.colorSpace),Q=r.convert(me.type),ee=y(me.internalFormat,ve,Q,me.normalized,me.colorSpace);fe(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,St(E),ee,E.width,E.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,St(E),ee,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,ee,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ie(R,E,H){let oe=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=n.get(E.depthTexture);ne.__renderTarget=E;let me=oe?E.depthTexture.image[0]:E.depthTexture.image;(!ne.__webglTexture||me.width!==E.width||me.height!==E.height)&&(me.width=E.width,me.height=E.height,E.depthTexture.needsUpdate=!0),oe?xe(E.depthTexture,0):pe(E.depthTexture,0);let ve=ne.__webglTexture,Q=St(E),ee=oe?s.TEXTURE_CUBE_MAP_POSITIVE_X+H:s.TEXTURE_2D,_e=E.depthTexture.format===ci?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(E.depthTexture.format===ai)fe(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,_e,ee,ve,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,_e,ee,ve,0);else if(E.depthTexture.format===ci)fe(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,_e,ee,ve,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,_e,ee,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function nt(R){let E=n.get(R),H=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){let oe=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),oe){let ne=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,oe.removeEventListener("dispose",ne)};oe.addEventListener("dispose",ne),E.__depthDisposeCallback=ne}E.__boundDepthTexture=oe}if(R.depthTexture&&!E.__autoAllocateDepthBuffer)if(H)for(let oe=0;oe<6;oe++)Ie(E.__webglFramebuffer[oe],R,oe);else R.texture.mipmaps.length>0?Ie(E.__webglFramebuffer[0],R,0):Ie(E.__webglFramebuffer,R,0);else if(H){E.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[oe]),E.__webglDepthbuffer[oe]===void 0)E.__webglDepthbuffer[oe]=s.createRenderbuffer(),Re(E.__webglDepthbuffer[oe],R,!1);else{let ne=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,me=E.__webglDepthbuffer[oe];s.bindRenderbuffer(s.RENDERBUFFER,me),s.framebufferRenderbuffer(s.FRAMEBUFFER,ne,s.RENDERBUFFER,me)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),Re(E.__webglDepthbuffer,R,!1);else{let ne=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,me=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,me),s.framebufferRenderbuffer(s.FRAMEBUFFER,ne,s.RENDERBUFFER,me)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ge(R,E,H){let oe=n.get(R);E!==void 0&&re(oe.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&nt(R)}function Qe(R){let E=R.texture,H=n.get(R),oe=n.get(E);R.addEventListener("dispose",D),w(R);let ne=R.textures,me=R.isWebGLCubeRenderTarget===!0,ve=ne.length>1;if(ve||(oe.__webglTexture===void 0&&(oe.__webglTexture=s.createTexture()),oe.__version=E.version,o.memory.textures++),me){H.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(E.mipmaps.length>0){H.__webglFramebuffer[Q]=[];for(let ee=0;ee<E.mipmaps.length;ee++)H.__webglFramebuffer[Q][ee]=s.createFramebuffer()}else H.__webglFramebuffer[Q]=s.createFramebuffer()}else{if(E.mipmaps.length>0){H.__webglFramebuffer=[];for(let Q=0;Q<E.mipmaps.length;Q++)H.__webglFramebuffer[Q]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(ve)for(let Q=0,ee=ne.length;Q<ee;Q++){let _e=n.get(ne[Q]);_e.__webglTexture===void 0&&(_e.__webglTexture=s.createTexture(),o.memory.textures++)}if(R.samples>0&&fe(R)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Q=0;Q<ne.length;Q++){let ee=ne[Q];H.__webglColorRenderbuffer[Q]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[Q]);let _e=r.convert(ee.format,ee.colorSpace),Le=r.convert(ee.type),N=y(ee.internalFormat,_e,Le,ee.normalized,ee.colorSpace,R.isXRRenderTarget===!0),K=St(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,K,N,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Q,s.RENDERBUFFER,H.__webglColorRenderbuffer[Q])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),Re(H.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(me){t.bindTexture(s.TEXTURE_CUBE_MAP,oe.__webglTexture),tt(s.TEXTURE_CUBE_MAP,E);for(let Q=0;Q<6;Q++)if(E.mipmaps.length>0)for(let ee=0;ee<E.mipmaps.length;ee++)re(H.__webglFramebuffer[Q][ee],R,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ee);else re(H.__webglFramebuffer[Q],R,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);S(E)?_(s.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let Q=0,ee=ne.length;Q<ee;Q++){let _e=ne[Q],Le=n.get(_e),N=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(N=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(N,Le.__webglTexture),tt(N,_e),re(H.__webglFramebuffer,R,_e,s.COLOR_ATTACHMENT0+Q,N,0),S(_e)&&_(N)}t.unbindTexture()}else{let Q=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Q=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Q,oe.__webglTexture),tt(Q,E),E.mipmaps.length>0)for(let ee=0;ee<E.mipmaps.length;ee++)re(H.__webglFramebuffer[ee],R,E,s.COLOR_ATTACHMENT0,Q,ee);else re(H.__webglFramebuffer,R,E,s.COLOR_ATTACHMENT0,Q,0);S(E)?_(Q):E.mipmaps.length>0&&s.texParameteri(Q,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&nt(R)}function U(R){let E=R.textures;for(let H=0,oe=E.length;H<oe;H++){let ne=E[H];if(S(ne)&&ne.mipmapsAutoUpdate===!0){let me=T(R),ve=n.get(ne).__webglTexture;t.bindTexture(me,ve),_(me),t.unbindTexture()}}}let gt=[];function Ze(R){if(R.samples>0){if(fe(R)===!1){let E=R.textures,H=R.width,oe=R.height,ne=s.COLOR_BUFFER_BIT,me=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ve=n.get(R),Q=E.length>1;if(Q)for(let _e=0;_e<E.length;_e++)t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_e,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_e,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let _e=0;_e<E.length;_e++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ne|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ne|=s.STENCIL_BUFFER_BIT)),Q){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ve.__webglColorRenderbuffer[_e]);let Le=n.get(E[_e]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Le,0)}s.blitFramebuffer(0,0,H,oe,0,0,H,oe,ne,s.NEAREST),l===!0&&(gt.length=0,gt.push(s.COLOR_ATTACHMENT0+_e),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&gt.push(me),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,gt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Q)for(let _e=0;_e<E.length;_e++){t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_e,s.RENDERBUFFER,ve.__webglColorRenderbuffer[_e]);let Le=n.get(E[_e]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_e,s.TEXTURE_2D,Le,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let E=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function St(R){return Math.min(i.maxSamples,R.samples)}function fe(R){let E=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ot(R){let E=o.render.frame;u.get(R)!==E&&(u.set(R,E),R.update())}function Xe(R,E){let H=R.colorSpace,oe=R.format,ne=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==fo&&H!==Di&&(dt.getTransfer(H)===bt?(oe!==On||ne!==xn)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qe("WebGLTextures: Unsupported texture color space:",H)),E}function Ke(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Pe,this.resetTextureUnits=J,this.getTextureUnits=se,this.setTextureUnits=de,this.setTexture2D=pe,this.setTexture2DArray=Ee,this.setTexture3D=ze,this.setTextureCube=xe,this.rebindTextures=ge,this.setupRenderTarget=Qe,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Ze,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=re,this.useMultisampledRTT=fe,this.dispose=V}function Ky(s,e){function t(n,i=Di){let r,o=dt.getTransfer(i);if(n===xn)return s.UNSIGNED_BYTE;if(n===zl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Vl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===hu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===uu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===lu)return s.BYTE;if(n===cu)return s.SHORT;if(n===Ur)return s.UNSIGNED_SHORT;if(n===kl)return s.INT;if(n===Kn)return s.UNSIGNED_INT;if(n===vn)return s.FLOAT;if(n===Rn)return s.HALF_FLOAT;if(n===fu)return s.ALPHA;if(n===du)return s.RGB;if(n===On)return s.RGBA;if(n===ai)return s.DEPTH_COMPONENT;if(n===ci)return s.DEPTH_STENCIL;if(n===Gl)return s.RED;if(n===Hl)return s.RED_INTEGER;if(n===ss)return s.RG;if(n===Wl)return s.RG_INTEGER;if(n===Xl)return s.RGBA_INTEGER;if(n===Jo||n===$o||n===Ko||n===Qo)if(o===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Jo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Jo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$o)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ko)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ql||n===Yl||n===Zl||n===Jl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ql)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Jl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$l||n===Kl||n===Ql||n===jl||n===ec||n===jo||n===tc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$l||n===Kl)return o===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ql)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===jl)return r.COMPRESSED_R11_EAC;if(n===ec)return r.COMPRESSED_SIGNED_R11_EAC;if(n===jo)return r.COMPRESSED_RG11_EAC;if(n===tc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===lc||n===cc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===nc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ic)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===rc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===oc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ac)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===lc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===cc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===uc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===pc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===mc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===gc||n===_c||n===xc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===gc)return o===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_c)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vc||n===yc||n===ea||n===Sc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===vc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===yc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ea)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Bs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var Qy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jy=`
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

}`,Uu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new To(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new en({vertexShader:Qy,fragmentShader:jy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new it(new En(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fu=class extends li{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,p=null,f=null,d=null,m=null,v=typeof XRWebGLBinding<"u",h=new Uu,g={},M=t.getContextAttributes(),S=null,_=null,T=[],y=[],x=new he,b=null,w=null,A=new Qt;A.viewport=new _t;let I=new Qt;I.viewport=new _t;let D=[A,I],L=new Fl,F=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let pe=T[Y];return pe===void 0&&(pe=new vr,T[Y]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(Y){let pe=T[Y];return pe===void 0&&(pe=new vr,T[Y]=pe),pe.getGripSpace()},this.getHand=function(Y){let pe=T[Y];return pe===void 0&&(pe=new vr,T[Y]=pe),pe.getHandSpace()};function O(Y){let pe=y.indexOf(Y.inputSource);if(pe===-1)return;let Ee=T[pe];Ee!==void 0&&(Ee.update(Y.inputSource,Y.frame,c||o),Ee.dispatchEvent({type:Y.type,data:Y.inputSource}))}function z(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",G);for(let Y=0;Y<T.length;Y++){let pe=y[Y];pe!==null&&(y[Y]=null,T[Y].disconnect(pe))}F=null,V=null,h.reset();for(let Y in g)delete g[Y];if(e.setRenderTarget(S),d=null,f=null,p=null,i=null,_=null,Pe.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(x.width,x.height,!1),w!==null){let Y=w.camera;Y.fov=w.fov,Y.zoom=w.zoom,Y.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return p===null&&v&&(p=new XRWebGLBinding(i,t)),p},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(S=e.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",z),i.addEventListener("inputsourceschange",G),M.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,ze=null,xe=null;M.depth&&(xe=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=M.stencil?ci:ai,ze=M.stencil?Bs:Kn);let Be={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};p=this.getBinding(),f=p.createProjectionLayer(Be),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new pn(f.textureWidth,f.textureHeight,{format:On,type:xn,depthTexture:new Pi(f.textureWidth,f.textureHeight,ze,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Ee={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,Ee),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new pn(d.framebufferWidth,d.framebufferHeight,{format:On,type:xn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Pe.setContext(i),Pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function G(Y){for(let pe=0;pe<Y.removed.length;pe++){let Ee=Y.removed[pe],ze=y.indexOf(Ee);ze>=0&&(y[ze]=null,T[ze].disconnect(Ee))}for(let pe=0;pe<Y.added.length;pe++){let Ee=Y.added[pe],ze=y.indexOf(Ee);if(ze===-1){for(let Be=0;Be<T.length;Be++)if(Be>=y.length){y.push(Ee),ze=Be;break}else if(y[Be]===null){y[Be]=Ee,ze=Be;break}if(ze===-1)break}let xe=T[ze];xe&&xe.connect(Ee)}}function q(Y,pe){pe===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(pe.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let pe=Y.near,Ee=Y.far;h.texture!==null&&(h.depthNear>0&&(pe=h.depthNear),h.depthFar>0&&(Ee=h.depthFar)),L.near=I.near=A.near=pe,L.far=I.far=A.far=Ee,(F!==L.near||V!==L.far)&&(i.updateRenderState({depthNear:L.near,depthFar:L.far}),F=L.near,V=L.far),L.layers.mask=Y.layers.mask|6,A.layers.mask=L.layers.mask&-5,I.layers.mask=L.layers.mask&-3;let ze=Y.parent,xe=L.cameras;q(L,ze);for(let Be=0;Be<xe.length;Be++)q(xe[Be],ze);L.projectionMatrix.copy(A.projectionMatrix),L.projectionMatrixInverse.copy(A.projectionMatrixInverse),w===null&&Y.isPerspectiveCamera&&(w={camera:Y,fov:Y.fov,zoom:Y.zoom}),J(Y,L,ze)};function J(Y,pe,Ee){Ee===null?Y.matrix.copy(pe.matrixWorld):(Y.matrix.copy(Ee.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(pe.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(pe.projectionMatrix),Y.projectionMatrixInverse.copy(pe.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=go*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(L)},this.getCameraTexture=function(Y){return g[Y]};let se=null;function de(Y,pe){if(u=pe.getViewerPose(c||o),m=pe,u!==null){let Ee=u.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let ze=!1;Ee.length!==L.cameras.length&&(L.cameras.length=0,ze=!0);for(let Ce=0;Ce<Ee.length;Ce++){let tt=Ee[Ce],j=null;if(d!==null)j=d.getViewport(tt);else{let ce=p.getViewSubImage(f,tt);j=ce.viewport,Ce===0&&(e.setRenderTargetTextures(_,ce.colorTexture,ce.depthStencilTexture),e.setRenderTarget(_))}let te=D[Ce];te===void 0&&(te=new Qt,te.layers.enable(Ce),te.viewport=new _t,D[Ce]=te),te.matrix.fromArray(tt.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(tt.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(j.x,j.y,j.width,j.height),Ce===0&&(L.matrix.copy(te.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),ze===!0&&L.cameras.push(te)}let xe=i.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){p=n.getBinding();let Ce=p.getDepthInformation(Ee[0]);Ce&&Ce.isValid&&Ce.texture&&h.init(Ce,i.renderState)}if(xe&&xe.includes("camera-access")&&v){e.state.unbindTexture(),p=n.getBinding();for(let Ce=0;Ce<Ee.length;Ce++){let tt=Ee[Ce].camera;if(tt){let j=g[tt];j||(j=new To,g[tt]=j);let te=p.getCameraImage(tt);j.sourceTexture=te}}}}for(let Ee=0;Ee<T.length;Ee++){let ze=y[Ee],xe=T[Ee];ze!==null&&xe!==void 0&&xe.update(ze,pe,c||o)}se&&se(Y,pe),pe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pe}),m=null}let Pe=new Rp;Pe.setAnimationLoop(de),this.setAnimationLoop=function(Y){se=Y},this.dispose=function(){}}},e1=new He,kp=new $e;kp.set(-1,0,0,0,1,0,0,0,1);function t1(s,e){function t(h,g){h.matrixAutoUpdate===!0&&h.updateMatrix(),g.value.copy(h.matrix)}function n(h,g){g.color.getRGB(h.fogColor.value,Mu(s)),g.isFog?(h.fogNear.value=g.near,h.fogFar.value=g.far):g.isFogExp2&&(h.fogDensity.value=g.density)}function i(h,g,M,S,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(h,g):g.isMeshLambertMaterial?(r(h,g),g.envMap&&(h.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(h,g),p(h,g)):g.isMeshPhongMaterial?(r(h,g),u(h,g),g.envMap&&(h.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(h,g),f(h,g),g.isMeshPhysicalMaterial&&d(h,g,_)):g.isMeshMatcapMaterial?(r(h,g),m(h,g)):g.isMeshDepthMaterial?r(h,g):g.isMeshDistanceMaterial?(r(h,g),v(h,g)):g.isMeshNormalMaterial?r(h,g):g.isLineBasicMaterial?(o(h,g),g.isLineDashedMaterial&&a(h,g)):g.isPointsMaterial?l(h,g,M,S):g.isSpriteMaterial?c(h,g):g.isShadowMaterial?(h.color.value.copy(g.color),h.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(h,g){h.opacity.value=g.opacity,g.color&&h.diffuse.value.copy(g.color),g.emissive&&h.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(h.map.value=g.map,t(g.map,h.mapTransform)),g.alphaMap&&(h.alphaMap.value=g.alphaMap,t(g.alphaMap,h.alphaMapTransform)),g.bumpMap&&(h.bumpMap.value=g.bumpMap,t(g.bumpMap,h.bumpMapTransform),h.bumpScale.value=g.bumpScale,g.side===zt&&(h.bumpScale.value*=-1)),g.normalMap&&(h.normalMap.value=g.normalMap,t(g.normalMap,h.normalMapTransform),h.normalScale.value.copy(g.normalScale),g.side===zt&&h.normalScale.value.negate()),g.displacementMap&&(h.displacementMap.value=g.displacementMap,t(g.displacementMap,h.displacementMapTransform),h.displacementScale.value=g.displacementScale,h.displacementBias.value=g.displacementBias),g.emissiveMap&&(h.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,h.emissiveMapTransform)),g.specularMap&&(h.specularMap.value=g.specularMap,t(g.specularMap,h.specularMapTransform)),g.alphaTest>0&&(h.alphaTest.value=g.alphaTest);let M=e.get(g),S=M.envMap,_=M.envMapRotation;S&&(h.envMap.value=S,h.envMapRotation.value.setFromMatrix4(e1.makeRotationFromEuler(_)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&h.envMapRotation.value.premultiply(kp),h.reflectivity.value=g.reflectivity,h.ior.value=g.ior,h.refractionRatio.value=g.refractionRatio),g.lightMap&&(h.lightMap.value=g.lightMap,h.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,h.lightMapTransform)),g.aoMap&&(h.aoMap.value=g.aoMap,h.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,h.aoMapTransform))}function o(h,g){h.diffuse.value.copy(g.color),h.opacity.value=g.opacity,g.map&&(h.map.value=g.map,t(g.map,h.mapTransform))}function a(h,g){h.dashSize.value=g.dashSize,h.totalSize.value=g.dashSize+g.gapSize,h.scale.value=g.scale}function l(h,g,M,S){h.diffuse.value.copy(g.color),h.opacity.value=g.opacity,h.size.value=g.size*M,h.scale.value=S*.5,g.map&&(h.map.value=g.map,t(g.map,h.uvTransform)),g.alphaMap&&(h.alphaMap.value=g.alphaMap,t(g.alphaMap,h.alphaMapTransform)),g.alphaTest>0&&(h.alphaTest.value=g.alphaTest)}function c(h,g){h.diffuse.value.copy(g.color),h.opacity.value=g.opacity,h.rotation.value=g.rotation,g.map&&(h.map.value=g.map,t(g.map,h.mapTransform)),g.alphaMap&&(h.alphaMap.value=g.alphaMap,t(g.alphaMap,h.alphaMapTransform)),g.alphaTest>0&&(h.alphaTest.value=g.alphaTest)}function u(h,g){h.specular.value.copy(g.specular),h.shininess.value=Math.max(g.shininess,1e-4)}function p(h,g){g.gradientMap&&(h.gradientMap.value=g.gradientMap)}function f(h,g){h.metalness.value=g.metalness,g.metalnessMap&&(h.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,h.metalnessMapTransform)),h.roughness.value=g.roughness,g.roughnessMap&&(h.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,h.roughnessMapTransform)),g.envMap&&(h.envMapIntensity.value=g.envMapIntensity)}function d(h,g,M){h.ior.value=g.ior,g.diffuseRoughness>0&&(h.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(h.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,h.diffuseRoughnessMapTransform))),g.sheen>0&&(h.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),h.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(h.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,h.sheenColorMapTransform)),g.sheenRoughnessMap&&(h.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,h.sheenRoughnessMapTransform))),g.clearcoat>0&&(h.clearcoat.value=g.clearcoat,h.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(h.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,h.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(h.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===zt&&h.clearcoatNormalScale.value.negate())),g.dispersion>0&&(h.dispersion.value=g.dispersion),g.retroreflectivity>0&&(h.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(h.iridescence.value=g.iridescence,h.iridescenceIOR.value=g.iridescenceIOR,h.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,h.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(h.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,h.iridescenceMapTransform)),g.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),g.transmission>0&&(h.transmission.value=g.transmission,h.transmissionSamplerMap.value=M.texture,h.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(h.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,h.transmissionMapTransform)),h.thickness.value=g.thickness,g.thicknessMap&&(h.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=g.attenuationDistance,h.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(h.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(h.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=g.specularIntensity,h.specularColor.value.copy(g.specularColor),g.specularColorMap&&(h.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,h.specularColorMapTransform)),g.specularIntensityMap&&(h.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,h.specularIntensityMapTransform))}function m(h,g){g.matcap&&(h.matcap.value=g.matcap)}function v(h,g){let M=e.get(g).light;h.referencePosition.value.setFromMatrixPosition(M.matrixWorld),h.nearDistance.value=M.shadow.camera.near,h.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function n1(s,e,t,n){let i={},r={};function o(M,S){let _=S.program;n.uniformBlockBinding(M,_,i[M.id])}function a(M,S){let _=i[M.id];_===void 0&&(m(M),_=l(M),i[M.id]=_,M.addEventListener("dispose",h));let T=S.program;n.updateUBOMapping(M,T);let y=e.render.frame;r[M.id]!==y&&(c(M),r[M.id]=y)}function l(M){let S=s.createBuffer(),_=M.__size,T=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,_,T),s.bindBuffer(s.UNIFORM_BUFFER,null),S}function c(M){let S=i[M.id],_=M.uniforms,T=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let y=0,x=_.length;y<x;y++){let b=_[y];if(Array.isArray(b))for(let w=0,A=b.length;w<A;w++)u(b[w],y,w,T);else u(b,y,0,T)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(M,S,_,T){if(f(M,S,_,T)===!0){let y=M.__offset,x=M.value;if(Array.isArray(x)){let b=0;for(let w=0;w<x.length;w++){let A=x[w],I=v(A,!0);p(A,M.__data,b),b+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else p(x,M.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,y,M.__data)}}function p(M,S,_){typeof M=="number"||typeof M=="boolean"?S[_]=M:M.isMatrix3?(S[_]=M.elements[0],S[_+1]=M.elements[1],S[_+2]=M.elements[2],S[_+3]=0,S[_+4]=M.elements[3],S[_+5]=M.elements[4],S[_+6]=M.elements[5],S[_+7]=0,S[_+8]=M.elements[6],S[_+9]=M.elements[7],S[_+10]=M.elements[8],S[_+11]=0):ArrayBuffer.isView(M)?S.set(M.subarray(0,S.length-_),_):M.toArray(S,_)}function f(M,S,_,T){let y=M.value,x=S+"_"+_;if(Array.isArray(y)){T[x]===void 0&&(T[x]=[]);let b=T[x],w=!1;for(let A=0;A<y.length;A++)d(y[A],b,A)===!0&&(w=!0);return w}return d(y,T,x)}function d(M,S,_){if(S[_]===void 0)return typeof M=="number"||typeof M=="boolean"?S[_]=M:ArrayBuffer.isView(M)?S[_]=M.slice():S[_]=M.clone(),!0;{let T=S[_];if(typeof M=="number"||typeof M=="boolean"){if(T!==M)return S[_]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(T.equals(M)===!1)return T.copy(M),!0}}return!1}function m(M){let S=M.uniforms,_=0,T=16;for(let x=0,b=S.length;x<b;x++){let w=Array.isArray(S[x])?S[x]:[S[x]];for(let A=0,I=w.length;A<I;A++){let D=w[A],L=Array.isArray(D.value)?D.value:[D.value],F=Array.isArray(S[x])||Array.isArray(D.value),V=_;for(let z=0,G=L.length;z<G;z++){let q=L[z],J=v(q,F),se=_%T,de=se%J.boundary,Pe=se+de;_+=de,Pe!==0&&T-Pe<J.storage&&(_+=T-Pe),z===0&&(V=_),_+=J.storage}let O=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new O((_-V)/Float32Array.BYTES_PER_ELEMENT),D.__offset=V}}let y=_%T;return y>0&&(_+=T-y),M.__size=_,M.__cache={},this}function v(M,S){let _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=16,_.storage=48):M.isMatrix4?(_.boundary=16,_.storage=64):M.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(_.boundary=16,_.storage=M.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",M),S===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function h(M){let S=M.target;S.removeEventListener("dispose",h),s.deleteBuffer(i[S.id]),delete i[S.id],delete r[S.id]}function g(){for(let M in i)s.deleteBuffer(i[M]);i={},r={}}return{bind:o,update:a,dispose:g}}var i1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hi=null;function s1(){return hi===null&&(hi=new Mr(i1,16,16,ss,Rn),hi.name="DFG_LUT",hi.minFilter=jt,hi.magFilter=jt,hi.wrapS=oi,hi.wrapT=oi,hi.generateMipmaps=!1,hi.needsUpdate=!0),hi}var Ec=class{constructor(e={}){let{canvas:t=$d(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:f=!1,outputBufferType:d=xn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let v=d,h=new Set([Xl,Wl,Hl]),g=new Set([xn,Kn,Ur,Bs,zl,Vl]),M=new Uint32Array(4),S=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,y=null,x=[],b=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,I=!1,D=null,L=null,F=null,V=null;this._outputColorSpace=Lt;let O=0,z=0,G=null,q=-1,J=null,se=new _t,de=new _t,Pe=null,Y=new Fe(0),pe=0,Ee=t.width,ze=t.height,xe=1,Be=null,ut=null,Ce=new _t(0,0,Ee,ze),tt=new _t(0,0,Ee,ze),j=!1,te=new Ji,ce=new pl,$=!1,ie=!1,re=new He,Re=new P,Ie=new _t,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ge=!1;function Qe(){return G===null?xe:1}let U=n;function gt(C,B){return t.getContext(C,B)}let Ze,St,fe,Ot,Xe,Ke,R,E,H,oe,ne,me,ve,Q,ee,_e,Le,N,K,ae,ue,Me,be;try{let C={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",rt,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",Te,!1),U===null){let B="webgl2";if(U=gt(B,C),U===null)throw gt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ye()}catch(C){throw t.removeEventListener("webglcontextlost",rt,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),qe("WebGLRenderer: "+C.message),C}function Ye(){Ze=new mv(U),Ze.init(),ue=new Ky(U,Ze),St=new sv(U,Ze,e,ue),fe=new Jy(U,Ze),St.reversedDepthBuffer&&f&&fe.buffers.depth.setReversed(!0),L=U.createFramebuffer(),F=U.createFramebuffer(),V=U.createFramebuffer(),Ot=new xv(U),Xe=new Uy,Ke=new $y(U,Ze,fe,Xe,St,ue,Ot),R=new pv(A),E=new _g(U),Me=new nv(U,E),H=new gv(U,E,Ot,Me),oe=new yv(U,H,E,Me,Ot),N=new vv(U,St,Ke),ee=new rv(Xe),ne=new Ny(A,R,Ze,St,Me,ee),me=new t1(A,Xe),ve=new Oy,Q=new Hy(Ze),Le=new tv(A,R,fe,oe,m,l),_e=new Zy(A,oe,St),be=new n1(U,Ot,St,fe),K=new iv(U,Ze,Ot),ae=new _v(U,Ze,Ot),Ot.programs=ne.programs,A.capabilities=St,A.extensions=Ze,A.properties=Xe,A.renderLists=ve,A.shadowMap=_e,A.state=fe,A.info=Ot}v!==xn&&(w=new Mv(v,t.width,t.height,a,i,r));let le=new Fu(A,U);this.xr=le,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let C=Ze.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Ze.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(C){C===void 0||C===xe||(xe=C,this.setSize(Ee,ze,!1))},this.getSize=function(C){return C.set(Ee,ze)},this.setSize=function(C,B,Z=!0){if(le.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=C,ze=B,t.width=Math.floor(C*xe),t.height=Math.floor(B*xe),Z===!0&&(t.style.width=C+"px",t.style.height=B+"px"),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,C,B)},this.getDrawingBufferSize=function(C){return C.set(Ee*xe,ze*xe).floor()},this.setDrawingBufferSize=function(C,B,Z){Ee=C,ze=B,xe=Z,t.width=Math.floor(C*Z),t.height=Math.floor(B*Z),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,C,B)},this.setEffects=function(C){if(v===xn){qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let B=0;B<C.length;B++)if(C[B].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(se)},this.getViewport=function(C){return C.copy(Ce)},this.setViewport=function(C,B,Z,W){C.isVector4?Ce.set(C.x,C.y,C.z,C.w):Ce.set(C,B,Z,W),fe.viewport(se.copy(Ce).multiplyScalar(Qe()).round())},this.getScissor=function(C){return C.copy(tt)},this.setScissor=function(C,B,Z,W){C.isVector4?tt.set(C.x,C.y,C.z,C.w):tt.set(C,B,Z,W),fe.scissor(de.copy(tt).multiplyScalar(Qe()).round())},this.getScissorTest=function(){return j},this.setScissorTest=function(C){fe.setScissorTest(j=C)},this.setOpaqueSort=function(C){Be=C},this.setTransparentSort=function(C){ut=C},this.getClearColor=function(C){return C.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(C=!0,B=!0,Z=!0){let W=0;if(C){let X=!1;if(G!==null){let ye=G.texture.format;X=h.has(ye)}if(X){let ye=G.texture.type,De=g.has(ye),Se=Le.getClearColor(),Ae=Le.getClearAlpha(),Ve=Se.r,Je=Se.g,ft=Se.b;De?(M[0]=Ve,M[1]=Je,M[2]=ft,M[3]=Ae,U.clearBufferuiv(U.COLOR,0,M)):(S[0]=Ve,S[1]=Je,S[2]=ft,S[3]=Ae,U.clearBufferiv(U.COLOR,0,S))}else W|=U.COLOR_BUFFER_BIT}B&&(W|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(W|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&U.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),D=C},this.dispose=function(){t.removeEventListener("webglcontextlost",rt,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),w!==null&&w.dispose(),Le.dispose(),ve.dispose(),Q.dispose(),Ke.dispose(),Xe.dispose(),R.dispose(),oe.dispose(),H.dispose(),Me.dispose(),be.dispose(),ne.dispose(),le.dispose(),le.removeEventListener("sessionstart",df),le.removeEventListener("sessionend",pf),xs.stop()};function rt(C){C.preventDefault(),vu("WebGLRenderer: Context Lost."),I=!0}function Oe(){vu("WebGLRenderer: Context Restored."),I=!1;let C=Ot.autoReset,B=_e.enabled,Z=_e.autoUpdate,W=_e.needsUpdate,X=_e.type;Ye(),Ot.autoReset=C,_e.enabled=B,_e.autoUpdate=Z,_e.needsUpdate=W,_e.type=X}function Te(C){qe("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ot(C){let B=C.target;B.removeEventListener("dispose",ot),Gt(B)}function Gt(C){Vn(C),Xe.remove(C)}function Vn(C){let B=Xe.get(C).programs;B!==void 0&&(B.forEach(function(Z){ne.releaseProgram(Z)}),(C.isShaderMaterial||C.isNodeMaterial)&&ne.releaseShaderCache(C))}this.renderBufferDirect=function(C,B,Z,W,X,ye){B===null&&(B=nt);let De=X.isMesh&&X.matrixWorld.determinantAffine()<0,Se=Zm(C,B,Z,W,X);fe.setMaterial(W,De);let Ae=Z.index,Ve=1;if(W.wireframe===!0){if(Ae=H.getWireframeAttribute(Z),Ae===void 0)return;Ve=2}let Je=Z.drawRange,ft=Z.attributes.position,Ue=Je.start*Ve,ct=(Je.start+Je.count)*Ve;ye!==null&&(Ue=Math.max(Ue,ye.start*Ve),ct=Math.min(ct,(ye.start+ye.count)*Ve)),Ae!==null?(Ue=Math.max(Ue,0),ct=Math.min(ct,Ae.count)):ft!=null&&(Ue=Math.max(Ue,0),ct=Math.min(ct,ft.count));let Bt=ct-Ue;if(Bt<0||Bt===1/0)return;Me.setup(X,W,Se,Z,Ae);let wt,Tt=K;if(Ae!==null&&(wt=E.get(Ae),Tt=ae,Tt.setIndex(wt)),X.isMesh)W.wireframe===!0?(fe.setLineWidth(W.wireframeLinewidth*Qe()),Tt.setMode(U.LINES)):Tt.setMode(U.TRIANGLES);else if(X.isLine){let rn=W.linewidth;rn===void 0&&(rn=1),fe.setLineWidth(rn*Qe()),X.isLineSegments?Tt.setMode(U.LINES):X.isLineLoop?Tt.setMode(U.LINE_LOOP):Tt.setMode(U.LINE_STRIP)}else X.isPoints?Tt.setMode(U.POINTS):X.isSprite&&Tt.setMode(U.TRIANGLES);if(X.isBatchedMesh)if(Ze.get("WEBGL_multi_draw"))Tt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let rn=X._multiDrawStarts,Ne=X._multiDrawCounts,dn=X._multiDrawCount,Mt=Ae?E.get(Ae).bytesPerElement:1,vs=Xe.get(W).currentProgram.getUniforms();for(let on=0;on<dn;on++)vs.setValue(U,"_gl_DrawID",on),Tt.render(rn[on]/Mt,Ne[on])}else if(X.isInstancedMesh)Tt.renderInstances(Ue,Bt,X.count);else if(Z.isInstancedBufferGeometry){let rn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ne=Math.min(Z.instanceCount,rn);Tt.renderInstances(Ue,Bt,Ne)}else Tt.render(Ue,Bt)};function ff(C,B,Z,W){D!==null&&C.isNodeMaterial&&D.setObject(W,C),$===!0&&ee.setState(C,Z,!1),C.transparent===!0&&C.side===At&&C.forceSinglePass===!1?(C.side=zt,C.needsUpdate=!0,Qr(C,B,W),C.side=ns,C.needsUpdate=!0,Qr(C,B,W),C.side=At):Qr(C,B,W)}this.compile=function(C,B,Z=null){Z===null&&(Z=C),D!==null&&D.renderStart(C,B,Z),y=Q.get(Z),y.init(B),b.push(y),Z.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(y.pushLight(X),X.castShadow&&y.pushShadow(X))}),C!==Z&&C.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(y.pushLight(X),X.castShadow&&y.pushShadow(X))}),y.setupLights(),D!==null&&D.updateLights(y.state.lightsArray),ie=this.localClippingEnabled,$=ee.init(this.clippingPlanes,ie),$===!0&&ee.setGlobalState(this.clippingPlanes,B),D!==null&&_e.render(y.state.shadowsArray,Z,B);let W=new Set;return C.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let ye=X.material;if(ye)if(Array.isArray(ye))for(let De=0;De<ye.length;De++){let Se=ye[De];ff(Se,Z,B,X),W.add(Se)}else ff(ye,Z,B,X),W.add(ye)}),y=b.pop(),D!==null&&D.renderEnd(),W},this.compileAsync=function(C,B,Z=null){let W=this.compile(C,B,Z);return new Promise(X=>{function ye(){if(W.forEach(function(De){let Ae=Xe.get(De).currentProgram;(Ae===void 0||Ae.isReady())&&W.delete(De)}),W.size===0){X(C);return}setTimeout(ye,10)}Ze.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let th=null;function qm(C){th&&th(C)}function df(){xs.stop()}function pf(){xs.start()}let xs=new Rp;xs.setAnimationLoop(qm),typeof self<"u"&&xs.setContext(self),this.setAnimationLoop=function(C){th=C,le.setAnimationLoop(C),C===null?xs.stop():xs.start()},le.addEventListener("sessionstart",df),le.addEventListener("sessionend",pf),this.render=function(C,B){if(B!==void 0&&B.isCamera!==!0){qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;D!==null&&D.renderStart(C,B);let Z=le.enabled===!0&&le.isPresenting===!0,W=w!==null&&(G===null||Z)&&w.begin(A,G);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(B),B=le.getCamera()),C.isScene===!0&&C.onBeforeRender(A,C,B,G),y=Q.get(C,b.length),y.init(B),y.state.textureUnits=Ke.getTextureUnits(),b.push(y),re.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?ce.setFromArrayCamera(B):te.setFromProjectionMatrix(re,Dn,B.reversedDepth),ie=this.localClippingEnabled,$=ee.init(this.clippingPlanes,ie),T=ve.get(C,x.length),T.init(),x.push(T),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let De=A.xr.getDepthSensingMesh();De!==null&&nh(De,B,-1/0,A.sortObjects)}nh(C,B,0,A.sortObjects),T.finish(),D!==null&&D.updateLights(y.state.lightsArray),A.sortObjects===!0&&T.sort(Be,ut),ge=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,ge&&Le.addToRenderList(T,C),this.info.autoReset===!0&&this.info.reset(),$===!0&&ee.beginShadows();let X=y.state.shadowsArray;if(_e.render(X,C,B),$===!0&&ee.endShadows(),(W&&w.hasRenderPass())===!1){let De=T.opaque,Se=T.transmissive;if(y.setupLights(),B.isArrayCamera){let Ae=B.cameras;if(Se.length>0)for(let Ve=0,Je=Ae.length;Ve<Je;Ve++){let ft=Ae[Ve];gf(De,Se,C,ft)}ge&&Le.render(C);for(let Ve=0,Je=Ae.length;Ve<Je;Ve++){let ft=Ae[Ve];mf(T,C,ft,ft.viewport)}}else Se.length>0&&gf(De,Se,C,B),ge&&Le.render(C),mf(T,C,B)}G!==null&&z===0&&(Ke.updateMultisampleRenderTarget(G),Ke.updateRenderTargetMipmap(G)),W&&w.end(A),C.isScene===!0&&C.onAfterRender(A,C,B),Me.resetDefaultState(),q=-1,J=null,b.pop(),b.length>0?(y=b[b.length-1],Ke.setTextureUnits(y.state.textureUnits),$===!0&&ee.setGlobalState(A.clippingPlanes,y.state.camera)):y=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,D!==null&&D.renderEnd()};function nh(C,B,Z,W){if(C.visible===!1)return;if(C.layers.test(B.layers)){if(C.isGroup)Z=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(B);else if(C.isLight)y.pushLight(C),C.castShadow&&y.pushShadow(C);else if(C.isSprite){let De=B.isArrayCamera?ce:te;if(!C.frustumCulled||C.intersectsFrustum(De)){W&&Ie.setFromMatrixPosition(C.matrixWorld).applyMatrix4(re);let Se=oe.update(C),Ae=C.material;Ae.visible&&T.push(C,Se,Ae,Z,Ie.z,null,B)}}else if(C.isMesh||C.isLine||C.isPoints){let De=B.isArrayCamera?ce:te;if(!C.frustumCulled||C.intersectsFrustum(De)){let Se=oe.update(C),Ae=C.material;if(W&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ie.copy(C.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),Ie.copy(Se.boundingSphere.center)),Ie.applyMatrix4(C.matrixWorld).applyMatrix4(re)),Array.isArray(Ae)){let Ve=Se.groups;for(let Je=0,ft=Ve.length;Je<ft;Je++){let Ue=Ve[Je],ct=Ae[Ue.materialIndex];ct&&ct.visible&&T.push(C,Se,ct,Z,Ie.z,Ue,B)}}else Ae.visible&&T.push(C,Se,Ae,Z,Ie.z,null,B)}}}let ye=C.children;for(let De=0,Se=ye.length;De<Se;De++)nh(ye[De],B,Z,W)}function mf(C,B,Z,W){let{opaque:X,transmissive:ye,transparent:De}=C;y.setupLightsView(Z),$===!0&&ee.setGlobalState(A.clippingPlanes,Z),W&&fe.viewport(se.copy(W)),X.length>0&&ma(X,B,Z),ye.length>0&&ma(ye,B,Z),De.length>0&&ma(De,B,Z),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function gf(C,B,Z,W){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[W.id]===void 0){let Ue=Ze.has("EXT_color_buffer_half_float")||Ze.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[W.id]=new pn(1,1,{generateMipmaps:!0,type:Ue?Rn:xn,minFilter:Os,samples:Math.max(4,St.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}let ye=y.state.transmissionRenderTarget[W.id],De=W.viewport||se;ye.setSize(De.z*A.transmissionResolutionScale,De.w*A.transmissionResolutionScale);let Se=A.getRenderTarget(),Ae=A.getActiveCubeFace(),Ve=A.getActiveMipmapLevel();A.setRenderTarget(ye),A.getClearColor(Y),pe=A.getClearAlpha(),pe<1&&A.setClearColor(16777215,.5),A.clear(),ge&&Le.render(Z);let Je=A.toneMapping;A.toneMapping=Fn;let ft=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),y.setupLightsView(W),$===!0&&ee.setGlobalState(A.clippingPlanes,W),ma(C,Z,W),Ke.updateMultisampleRenderTarget(ye),Ke.updateRenderTargetMipmap(ye),Ze.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let ct=0,Bt=B.length;ct<Bt;ct++){let wt=B[ct],{object:Tt,geometry:rn,material:Ne,group:dn}=wt;if(Ne.side===At&&Tt.layers.test(W.layers)){let Mt=Ne.side;Ne.side=zt,Ne.needsUpdate=!0,_f(Tt,Z,W,rn,Ne,dn),Ne.side=Mt,Ne.needsUpdate=!0,Ue=!0}}Ue===!0&&(Ke.updateMultisampleRenderTarget(ye),Ke.updateRenderTargetMipmap(ye))}A.setRenderTarget(Se,Ae,Ve),A.setClearColor(Y,pe),ft!==void 0&&(W.viewport=ft),A.toneMapping=Je}function ma(C,B,Z){let W=B.isScene===!0?B.overrideMaterial:null;for(let X=0,ye=C.length;X<ye;X++){let De=C[X],{object:Se,geometry:Ae,group:Ve}=De,Je=De.material;Je.allowOverride===!0&&W!==null&&(Je=W),Se.layers.test(Z.layers)&&_f(Se,B,Z,Ae,Je,Ve)}}function _f(C,B,Z,W,X,ye){D!==null&&X.isNodeMaterial&&D.setObject(C,X),C.onBeforeRender(A,B,Z,W,X,ye),C.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),X.onBeforeRender(A,B,Z,W,C,ye),X.transparent===!0&&X.side===At&&X.forceSinglePass===!1?(X.side=zt,X.needsUpdate=!0,A.renderBufferDirect(Z,B,W,X,C,ye),X.side=ns,X.needsUpdate=!0,A.renderBufferDirect(Z,B,W,X,C,ye),X.side=At):A.renderBufferDirect(Z,B,W,X,C,ye),C.onAfterRender(A,B,Z,W,X,ye)}function xf(C){let B=0;for(let Z of C)Z.texture!==null&&B++;return B}function Qr(C,B,Z){B.isScene!==!0&&(B=nt);let W=Xe.get(C),X=y.state.lights,ye=y.state.shadowsArray,De=X.state.version,Se=ne.getParameters(C,X.state,ye,B,Z,y.state.lightProbeGridArray),Ae=ne.getProgramCacheKey(Se),Ve=W.programs;W.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?B.environment:null,W.fog=B.fog;let Je=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;W.envMap=R.get(C.envMap||W.environment,Je),W.envMapRotation=W.environment!==null&&C.envMap===null?B.environmentRotation:C.envMapRotation,Ve===void 0&&(C.addEventListener("dispose",ot),Ve=new Map,W.programs=Ve,W.programVariants=new Map);let ft=Ve.get(Ae);if(ft!==void 0){if(W.currentProgram===ft&&W.lightsStateVersion===De)return yf(C,Se),ft}else Se.uniforms=ne.getUniforms(C),D!==null&&C.isNodeMaterial&&D.build(C,Z,Se),C.onBeforeCompile(Se,A),ft=ne.acquireProgram(Se,Ae),Ve.set(Ae,ft),W.uniforms=Se.uniforms;let Ue=W.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ue.clippingPlanes=ee.uniform),yf(C,Se),W.needsLights=$m(C),W.lightsStateVersion=De,W.needsLights&&(Ue.ambientLightColor.value=X.state.ambient,Ue.sunLights.value=X.state.sun,Ue.sunLightShadows.value=X.state.sunShadow,Ue.directionalLights.value=X.state.directional,Ue.directionalLightShadows.value=X.state.directionalShadow,Ue.spotLights.value=X.state.spot,Ue.spotLightShadows.value=X.state.spotShadow,Ue.rectAreaLights.value=X.state.rectArea,Ue.ltc_1.value=X.state.rectAreaLTC1,Ue.ltc_2.value=X.state.rectAreaLTC2,Ue.pointLights.value=X.state.point,Ue.pointLightShadows.value=X.state.pointShadow,Ue.hemisphereLights.value=X.state.hemi,Ue.sunShadowMatrix.value=X.state.sunShadowMatrix,Ue.sunShadowCascade.value=X.state.sunShadowCascade,Ue.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ue.spotLightMatrix.value=X.state.spotLightMatrix,Ue.spotLightMap.value=X.state.spotLightMap,Ue.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=xf(y.state.lightProbeGridArray),W.currentProgram=ft,W.uniformsList=null,ft}function Ym(C,B,Z,W,X){let ye=Xe.get(C),De=ye.currentProgram.id+","+W+","+X,Se=ye.programVariants.get(De);return Se===void 0?(Se=Qr(C,B,Z),ye.programVariants.set(De,Se)):(ye.currentProgram=Se,ye.uniformsList=null,ye.outputColorSpace=W,ye.toneMapping=X),Se}function vf(C){if(C.uniformsList===null){let B=C.currentProgram.getUniforms();C.uniformsList=Or.seqWithValue(B.seq,C.uniforms)}return C.uniformsList}function yf(C,B){let Z=Xe.get(C);Z.outputColorSpace=B.outputColorSpace,Z.batching=B.batching,Z.batchingColor=B.batchingColor,Z.instancing=B.instancing,Z.instancingColor=B.instancingColor,Z.instancingMorph=B.instancingMorph,Z.skinning=B.skinning,Z.morphTargets=B.morphTargets,Z.morphNormals=B.morphNormals,Z.morphColors=B.morphColors,Z.morphTargetsCount=B.morphTargetsCount,Z.numClippingPlanes=B.numClippingPlanes,Z.numIntersection=B.numClipIntersection,Z.vertexAlphas=B.vertexAlphas,Z.vertexTangents=B.vertexTangents,Z.toneMapping=B.toneMapping}function Zm(C,B,Z,W,X){B.isScene!==!0&&(B=nt),Ke.resetTextureUnits();let ye=B.fog,De=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?B.environment:null,Se=G===null?A.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:dt.workingColorSpace,Ae=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ve=R.get(W.envMap||De,Ae),Je=W.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ft=!!Z.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ue=!!Z.morphAttributes.position,ct=!!Z.morphAttributes.normal,Bt=!!Z.morphAttributes.color,wt=Fn;W.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(wt=A.toneMapping);let Tt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,rn=Tt!==void 0?Tt.length:0,Ne=Xe.get(W),dn=y.state.lights;if($===!0&&(ie===!0||C!==J)){let Rt=C===J&&W.id===q;ee.setState(W,C,Rt)}let Mt=!1,vs=!1;W.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==dn.state.version||X.isBatchedMesh&&Ne.batching===!1||!X.isBatchedMesh&&Ne.batching===!0||X.isBatchedMesh&&Ne.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ne.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ne.instancing===!1||!X.isInstancedMesh&&Ne.instancing===!0||X.isSkinnedMesh&&Ne.skinning===!1||!X.isSkinnedMesh&&Ne.skinning===!0||X.isInstancedMesh&&Ne.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ne.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ne.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ne.instancingMorph===!1&&X.morphTexture!==null||Ne.envMap!==Ve||W.fog===!0&&Ne.fog!==ye||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==ee.numPlanes||Ne.numIntersection!==ee.numIntersection)||Ne.vertexAlphas!==Je||Ne.vertexTangents!==ft||Ne.morphTargets!==Ue||Ne.morphNormals!==ct||Ne.morphColors!==Bt||Ne.morphTargetsCount!==rn||Ne.numLightProbeGrids!==xf(y.state.lightProbeGridArray)?Mt=!0:(Ne.outputColorSpace!==Se||Ne.toneMapping!==wt)&&(vs=!0):(Mt=!0,Ne.__version=W.version);let on=Ne.currentProgram;(Mt===!0||vs===!0)&&(on=vs===!0?Ym(W,B,X,Se,wt):Qr(W,B,X),D&&W.isNodeMaterial&&D.onUpdateProgram(W,on,Ne));let ga=!1,Gi=!1,ys=!1,xt=on.getUniforms(),$t=Ne.uniforms;if(fe.useProgram(on.program)&&(ga=!0,Gi=!0,ys=!0),W.id!==q&&(q=W.id,Gi=!0),ga||J!==C){fe.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),xt.setValue(U,"projectionMatrix",C.projectionMatrix),xt.setValue(U,"viewMatrix",C.matrixWorldInverse);let Xt=xt.map.cameraPosition;Xt!==void 0&&Xt.setValue(U,Re.setFromMatrixPosition(C.matrixWorld)),St.logarithmicDepthBuffer&&xt.setValue(U,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&xt.setValue(U,"isOrthographic",C.isOrthographicCamera===!0),J!==C&&(J=C,Gi=!0,ys=!0)}if(Ne.needsLights&&(dn.state.sunShadowMap.length>0&&xt.setValue(U,"sunShadowMap",dn.state.sunShadowMap,Ke),dn.state.directionalShadowMap.length>0&&xt.setValue(U,"directionalShadowMap",dn.state.directionalShadowMap,Ke),dn.state.spotShadowMap.length>0&&xt.setValue(U,"spotShadowMap",dn.state.spotShadowMap,Ke),dn.state.pointShadowMap.length>0&&xt.setValue(U,"pointShadowMap",dn.state.pointShadowMap,Ke)),X.isSkinnedMesh){xt.setOptional(U,X,"bindMatrix"),xt.setOptional(U,X,"bindMatrixInverse");let Rt=X.skeleton;Rt&&(Rt.boneTexture===null&&Rt.computeBoneTexture(),xt.setValue(U,"boneTexture",Rt.boneTexture,Ke))}X.isBatchedMesh&&(xt.setOptional(U,X,"batchingTexture"),xt.setValue(U,"batchingTexture",X._matricesTexture,Ke),xt.setOptional(U,X,"batchingIdTexture"),xt.setValue(U,"batchingIdTexture",X._indirectTexture,Ke),xt.setOptional(U,X,"batchingColorTexture"),X._colorsTexture!==null&&xt.setValue(U,"batchingColorTexture",X._colorsTexture,Ke));let Gn=Z.morphAttributes;if((Gn.position!==void 0||Gn.normal!==void 0||Gn.color!==void 0)&&N.update(X,Z,on),(Gi||Ne.receiveShadow!==X.receiveShadow)&&(Ne.receiveShadow=X.receiveShadow,xt.setValue(U,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&B.environment!==null&&($t.envMapIntensity.value=B.environmentIntensity),$t.dfgLUT!==void 0&&($t.dfgLUT.value=s1()),Gi){if(xt.setValue(U,"toneMappingExposure",A.toneMappingExposure),Ne.needsLights&&Jm($t,ys),ye&&W.fog===!0&&me.refreshFogUniforms($t,ye),me.refreshMaterialUniforms($t,W,xe,ze,y.state.transmissionRenderTarget[C.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){let Rt=_,Xt=0;for(let ii of y.state.lightProbeGridArray)ii.texture!==null&&(Rt.textures[Xt]=ii.texture,Rt.min[Xt]=ii.boundingBox.min,Rt.max[Xt]=ii.boundingBox.max,Rt.resolution[Xt]=ii.resolution,Rt.intensity[Xt]=ii.intensity,Xt++);for(let ii in Rt)Rt[ii].length=Xt;$t.probesSH.value=Rt.textures,$t.probesMin.value=Rt.min,$t.probesMax.value=Rt.max,$t.probesResolution.value=Rt.resolution,$t.probesIntensity.value=Rt.intensity}Or.upload(U,vf(Ne),$t,Ke)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Or.upload(U,vf(Ne),$t,Ke),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&xt.setValue(U,"center",X.center),xt.setValue(U,"modelViewMatrix",X.modelViewMatrix),xt.setValue(U,"normalMatrix",X.normalMatrix),xt.setValue(U,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let Rt=W.uniformsGroups;for(let Xt=0,ii=Rt.length;Xt<ii;Xt++){let Mf=Rt[Xt];be.update(Mf,on),be.bind(Mf,on)}}return on}function Jm(C,B){C.ambientLightColor.needsUpdate=B,C.sunLights.needsUpdate=B,C.sunLightShadows.needsUpdate=B,C.directionalLights.needsUpdate=B,C.directionalLightShadows.needsUpdate=B,C.pointLights.needsUpdate=B,C.pointLightShadows.needsUpdate=B,C.spotLights.needsUpdate=B,C.spotLightShadows.needsUpdate=B,C.rectAreaLights.needsUpdate=B,C.hemisphereLights.needsUpdate=B}function $m(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(C,B,Z){let W=Xe.get(C);W.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Xe.get(C.texture).__webglTexture=B,Xe.get(C.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Z,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,B){let Z=Xe.get(C);Z.__webglFramebuffer=B,Z.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(C,B=0,Z=0){G=C,O=B,z=Z;let W=null,X=!1,ye=!1;if(C){let Se=Xe.get(C);if(Se.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(U.FRAMEBUFFER,Se.__webglFramebuffer),se.copy(C.viewport),de.copy(C.scissor),Pe=C.scissorTest,fe.viewport(se),fe.scissor(de),fe.setScissorTest(Pe),q=-1;return}else if(Se.__webglFramebuffer===void 0)Ke.setupRenderTarget(C);else if(Se.__hasExternalTextures)Ke.rebindTextures(C,Xe.get(C.texture).__webglTexture,Xe.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Je=C.depthTexture;if(Se.__boundDepthTexture!==Je){if(Je!==null&&Xe.has(Je)&&(C.width!==Je.image.width||C.height!==Je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(C)}}let Ae=C.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(ye=!0);let Ve=Xe.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ve[B])?W=Ve[B][Z]:W=Ve[B],X=!0):C.samples>0&&Ke.useMultisampledRTT(C)===!1?W=Xe.get(C).__webglMultisampledFramebuffer:Array.isArray(Ve)?W=Ve[Z]:W=Ve,se.copy(C.viewport),de.copy(C.scissor),Pe=C.scissorTest}else se.copy(Ce).multiplyScalar(xe).round(),de.copy(tt).multiplyScalar(xe).round(),Pe=j;if(Z!==0&&(W=L),fe.bindFramebuffer(U.FRAMEBUFFER,W)&&fe.drawBuffers(C,W),fe.viewport(se),fe.scissor(de),fe.setScissorTest(Pe),X){let Se=Xe.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+B,Se.__webglTexture,Z)}else if(ye){let Se=B;for(let Ae=0;Ae<C.textures.length;Ae++){let Ve=Xe.get(C.textures[Ae]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ae,Ve.__webglTexture,Z,Se)}}else if(C!==null&&Z!==0){let Se=Xe.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Se.__webglTexture,Z)}q=-1};function Sf(C){let B=Xe.get(C);return(B.__readFormat!==C.format||B.__readType!==C.type)&&(B.__readFormat=C.format,B.__readType=C.type,B.__formatReadable=St.textureFormatReadable(C.format),B.__typeReadable=St.textureTypeReadable(C.type)),B}this.readRenderTargetPixels=function(C,B,Z,W,X,ye,De,Se=0){if(!(C&&C.isWebGLRenderTarget)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Xe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&De!==void 0&&(Ae=Ae[De]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae){let Ve=fe.getBoundFramebuffer(U.READ_FRAMEBUFFER);fe.bindFramebuffer(U.READ_FRAMEBUFFER,Ae);try{let Je=C.textures[Se],ft=Je.format,Ue=Je.type;C.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Se);let ct=Sf(Je);if(ct.__formatReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ct.__typeReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=C.width-W&&Z>=0&&Z<=C.height-X&&U.readPixels(B,Z,W,X,ue.convert(ft),ue.convert(Ue),ye)}finally{fe.bindFramebuffer(U.READ_FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(C,B,Z,W,X,ye,De,Se=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Xe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&De!==void 0&&(Ae=Ae[De]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae)if(B>=0&&B<=C.width-W&&Z>=0&&Z<=C.height-X){let Ve=fe.getBoundFramebuffer(U.READ_FRAMEBUFFER);fe.bindFramebuffer(U.READ_FRAMEBUFFER,Ae);let Je=C.textures[Se],ft=Je.format,Ue=Je.type;C.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Se);let ct=Sf(Je);if(ct.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ct.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Bt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Bt),U.bufferData(U.PIXEL_PACK_BUFFER,ye.byteLength,U.STREAM_READ),U.readPixels(B,Z,W,X,ue.convert(ft),ue.convert(Ue),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),fe.bindFramebuffer(U.READ_FRAMEBUFFER,Ve);let wt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Qd(U,wt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Bt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ye),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Bt),U.deleteSync(wt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,B=null,Z=0){let W=Math.pow(2,-Z),X=Math.floor(C.image.width*W),ye=Math.floor(C.image.height*W),De=B!==null?B.x:0,Se=B!==null?B.y:0;Ke.setTexture2D(C,0),fe.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,Z,0,0,De,Se,X,ye),fe.unbindTexture()},this.copyTextureToTexture=function(C,B,Z=null,W=null,X=0,ye=0){let De,Se,Ae,Ve,Je,ft,Ue,ct,Bt,wt=C.isCompressedTexture?C.mipmaps[ye]:C.image;if(Z!==null)De=Z.max.x-Z.min.x,Se=Z.max.y-Z.min.y,Ae=Z.isBox3?Z.max.z-Z.min.z:1,Ve=Z.min.x,Je=Z.min.y,ft=Z.isBox3?Z.min.z:0;else{let xt=Math.pow(2,-X);De=Math.floor(C.width*xt),Se=Math.floor(C.height*xt),C.isDataArrayTexture?Ae=wt.depth:C.isData3DTexture?Ae=Math.floor(wt.depth*xt):Ae=1,Ve=0,Je=0,ft=0}W!==null?(Ue=W.x,ct=W.y,Bt=W.z):(Ue=0,ct=0,Bt=0);let Tt=ue.convert(B.format),rn=ue.convert(B.type),Ne;B.isData3DTexture?(Ke.setTexture3D(B,0),Ne=U.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Ke.setTexture2DArray(B,0),Ne=U.TEXTURE_2D_ARRAY):(Ke.setTexture2D(B,0),Ne=U.TEXTURE_2D),fe.activeTexture(U.TEXTURE0),fe.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,B.flipY),fe.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),fe.pixelStorei(U.UNPACK_ALIGNMENT,B.unpackAlignment);let dn=fe.getParameter(U.UNPACK_ROW_LENGTH),Mt=fe.getParameter(U.UNPACK_IMAGE_HEIGHT),vs=fe.getParameter(U.UNPACK_SKIP_PIXELS),on=fe.getParameter(U.UNPACK_SKIP_ROWS),ga=fe.getParameter(U.UNPACK_SKIP_IMAGES);fe.pixelStorei(U.UNPACK_ROW_LENGTH,wt.width),fe.pixelStorei(U.UNPACK_IMAGE_HEIGHT,wt.height),fe.pixelStorei(U.UNPACK_SKIP_PIXELS,Ve),fe.pixelStorei(U.UNPACK_SKIP_ROWS,Je),fe.pixelStorei(U.UNPACK_SKIP_IMAGES,ft);let Gi=C.isDataArrayTexture||C.isData3DTexture,ys=B.isDataArrayTexture||B.isData3DTexture;if(C.isDepthTexture){let xt=Xe.get(C),$t=Xe.get(B),Gn=Xe.get(xt.__renderTarget),Rt=Xe.get($t.__renderTarget);fe.bindFramebuffer(U.READ_FRAMEBUFFER,Gn.__webglFramebuffer),fe.bindFramebuffer(U.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Xt=0;Xt<Ae;Xt++)Gi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Xe.get(C).__webglTexture,X,ft+Xt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Xe.get(B).__webglTexture,ye,Bt+Xt)),U.blitFramebuffer(Ve,Je,Ve+De,Je+Se,Ue,ct,Ue+De,ct+Se,U.DEPTH_BUFFER_BIT,U.NEAREST);fe.bindFramebuffer(U.READ_FRAMEBUFFER,null),fe.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(X!==0||C.isRenderTargetTexture||Xe.has(C)){let xt=Xe.get(C),$t=Xe.get(B);fe.bindFramebuffer(U.READ_FRAMEBUFFER,F),fe.bindFramebuffer(U.DRAW_FRAMEBUFFER,V);for(let Gn=0;Gn<Ae;Gn++)Gi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,xt.__webglTexture,X,ft+Gn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,xt.__webglTexture,X),ys?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,$t.__webglTexture,ye,Bt+Gn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,$t.__webglTexture,ye),X!==0?U.blitFramebuffer(Ve,Je,Ve+De,Je+Se,Ue,ct,Ue+De,ct+Se,U.COLOR_BUFFER_BIT,U.NEAREST):ys?U.copyTexSubImage3D(Ne,ye,Ue,ct,Bt+Gn,Ve,Je,De,Se):U.copyTexSubImage2D(Ne,ye,Ue,ct,Ve,Je,De,Se);fe.bindFramebuffer(U.READ_FRAMEBUFFER,null),fe.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ys?C.isDataTexture||C.isData3DTexture?U.texSubImage3D(Ne,ye,Ue,ct,Bt,De,Se,Ae,Tt,rn,wt.data):B.isCompressedArrayTexture?U.compressedTexSubImage3D(Ne,ye,Ue,ct,Bt,wt.width,wt.height,Ae,Tt,wt.data):U.texSubImage3D(Ne,ye,Ue,ct,Bt,De,Se,Ae,Tt,rn,wt):C.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ye,Ue,ct,De,Se,Tt,rn,wt.data):C.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ye,Ue,ct,wt.width,wt.height,Tt,wt.data):U.texSubImage2D(U.TEXTURE_2D,ye,Ue,ct,De,Se,Tt,rn,wt);fe.pixelStorei(U.UNPACK_ROW_LENGTH,dn),fe.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Mt),fe.pixelStorei(U.UNPACK_SKIP_PIXELS,vs),fe.pixelStorei(U.UNPACK_SKIP_ROWS,on),fe.pixelStorei(U.UNPACK_SKIP_IMAGES,ga),ye===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&U.generateMipmap(Ne),fe.unbindTexture()},this.initRenderTarget=function(C){Xe.get(C).__webglFramebuffer===void 0&&Ke.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Ke.setTextureCube(C,0):C.isData3DTexture?Ke.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Ke.setTexture2DArray(C,0):Ke.setTexture2D(C,0),fe.unbindTexture()},this.resetState=function(){O=0,z=0,G=null,fe.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};var Pc=class extends Ci{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Un;e.deleteAttribute("uv");let t=new et({side:zt}),n=new et,i=new Xo(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let r=new it(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Jn(e,n,6),a=new kt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new it(e,Gr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new it(e,Gr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new it(e,Gr(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let p=new it(e,Gr(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);let f=new it(e,Gr(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new it(e,Gr(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Gr(s){return new zo({color:0,emissive:16777215,emissiveIntensity:s})}var{sin:Pn,cos:rs,PI:os,max:Ou,min:Bu,abs:fi,hypot:as,exp:m2}=Math,Lc=(s,e=0,t=1)=>s<e?e:s>t?t:s,tn=(s,e,t)=>{let n=Lc((t-s)/(e-s));return n*n*(3-2*n)},zp=!1;function Wp(){if(zp)return;zp=!0;let s=st,e=(t,n,i)=>{if(!s[t].includes(n))throw Error("shader chunk "+t+" changed");s[t]=s[t].replace(n,i)};e("lights_physical_pars_fragment","float dotNL = saturate( dot( geometryNormal, directLight.direction ) );","float dotNLr = dot( geometryNormal, directLight.direction ),inkw = fwidth( dotNLr ) + .015;float dotNL = .42 * smoothstep( .02 - inkw, .02 + inkw, dotNLr ) + .58 * smoothstep( .34 - inkw, .34 + inkw, dotNLr );"),e("lights_physical_pars_fragment","reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;","{ vec3 inkh = irradiance * specularBRDF;float inkg = max( inkh.r, max( inkh.g, inkh.b ) );reflectedLight.directSpecular += directLight.color * mix( material.specularColor, vec3( .5 ), .4 ) * smoothstep( .5, .6, inkg ) * ( 1. - smoothstep( .3, .6, material.roughness ) ) * .55; }"),e("map_fragment","texture2D( map, vMapUv )","inkMap( map, vMapUv )"),s.map_pars_fragment+=`
#ifdef USE_MAP
#ifdef PAINTED
// Photographs turn into a few flat washes of paint.
vec4 inkMap(sampler2D m,vec2 u){vec4 a=texture2D(m,u,6.),b=texture2D(m,u,1.6);float l=dot(b.rgb,vec3(.3,.6,.1))/max(.001,dot(a.rgb,vec3(.3,.6,.1)));l=.86+.09*(smoothstep(.80,.84,l)+smoothstep(.98,1.02,l)+smoothstep(1.16,1.2,l));return vec4(a.rgb*l,b.a);}
#else
#define inkMap(m,u) texture2D(m,u)
#endif
#endif
`,s.tonemapping_fragment+=`
#if defined( TONE_MAPPING )
{float inkl=dot(gl_FragColor.rgb,vec3(.3,.59,.11));gl_FragColor.rgb=max(vec3(0.),mix(vec3(inkl),gl_FragColor.rgb,1.07));}
#endif
`}var Hr={value:.004},zu={value:0};function Vu(s,e){let t=s===1,n=s===2,i=new _n({color:e||"#1a1226",side:zt,toneMapped:!e});return i.onBeforeCompile=r=>{r.uniforms.uInk=Hr,r.uniforms.uT=zu,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
uniform float uInk,uT;`+(t?"attribute float aEdge;varying float vE;":n?"attribute float aInk;":"")).replace("#include <begin_vertex>","vec3 transformed=position+normalize(normal)*uInk"+(n?"*aInk-vec3(0.,0.,.03)*(1.-aInk);":";")+(e?"{float k=sin(position.y*23.-uT*13.+position.x*17.)*sin(position.y*41.-uT*21.+position.z*29.);transformed+=normalize(normal+vec3(0.,.8,0.))*(uInk*3.2+.012)*(1.3+1.1*k);}":"")+(t?"vE=aEdge;":"")).replace("#include <project_vertex>","#include <project_vertex>"+(e?`
{vec4 q=projectionMatrix*(mvPosition-vec4(0.,0.,.7,0.));gl_Position.z=q.z/q.w*gl_Position.w;}`:"")),t&&(r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying float vE;`).replace("#include <map_fragment>","if(vE<0.)discard;"))},i.customProgramCacheKey=()=>"ink"+s+!!e,i}var Vp;function Xp(s){Vp??=(()=>{let e=new br({color:"#2a1c33",transparent:!0,opacity:.62,fog:!0});return e.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
gl_Position.z-=.0006*gl_Position.w;`)},e})();for(let e of s.children.slice()){let t=e.material;if(!e.isMesh||e.isInstancedMesh||!t?.isMeshStandardMaterial||t.alphaTest||t.transparent||t.userData.noPen||e.geometry.attributes.position.count>9e4)continue;let n=new Cs(new Ao(e.geometry,38),Vp);n.matrixAutoUpdate=!1,n.matrix.copy(e.matrix),n.userData.pen=1,s.add(n)}}var ra=new Map;function r1(s,e,t,n){let i=ra.get(s);if(i||!e)return i;let r=0,o=0,a=0,l=0;for(let S=0;S<t.length;S+=3)t[S]>0&&(r+=t[S],o+=t[S+1],a=Ou(a,t[S+2]),l++);r/=l,o/=l;let c=r/.0315,u=(S,_)=>[1,S*S,_,_*_,S*S*S*S,S*S*_,_*_*_],p=Array.from({length:7},()=>Array(8).fill(0));for(let S=0;S<e.length;S+=3){let _=e[S]/c*10,T=(e[S+1]-o)/c*10,y=e[S+2],x=fi(_);if(x>.72||T<-1.02||T>.62||n[S+2]<30||y<a-.03*c||x<.26&&T<.08&&T>-.6||x>.1&&x<.56&&fi(T)<.19||x<.3&&T<-.55&&T>-.85)continue;let b=u(_,T);for(let w=0;w<7;w++){for(let A=0;A<7;A++)p[w][A]+=b[w]*b[A];p[w][7]+=b[w]*y}}for(let S=0;S<7;S++){let _=S;for(let T=S+1;T<7;T++)fi(p[T][S])>fi(p[_][S])&&(_=T);[p[S],p[_]]=[p[_],p[S]];for(let T=0;T<7;T++)if(T!==S){let y=p[T][S]/p[S][S];for(let x=S;x<8;x++)p[T][x]-=y*p[S][x]}}let f=p.map((S,_)=>S[7]/S[_]),d=(S,_)=>u(S/c*10,(_-o)/c*10).reduce((T,y,x)=>T+y*f[x],0),m=[0,o+.022*c,a-.088*c],v=48,h=24,g=new Float32Array(v*(h+1));for(let S=0;S<e.length;S+=3){let _=e[S],T=e[S+1]-m[1],y=e[S+2]-m[2];if(e[S+1]<o-.11*c||as(_,y)>.13*c)continue;let x=as(_,T,y),b=Math.acos(Lc(T/x,-1,1))/os*h,w=(Math.atan2(_,y)/(2*os)+1)%1*v;for(let A of[Math.floor(b),Math.floor(b)+1])for(let I of[Math.floor(w),Math.floor(w)+1])if(A<=h){let D=A*v+I%v;g[D]=Ou(g[D],Bu(x,.155*c))}}for(let S=0;S<4;S++)for(let _=0;_<=h;_++)for(let T=0;T<v;T++){let y=_*v+T;if(!g[y]||S>1){let x=[_*v+(T+1)%v,_*v+(T+v-1)%v,Ou(0,_-1)*v+T,Bu(h,_+1)*v+T].map(b=>g[b]).filter(Boolean);if(x.length){let b=x.reduce((w,A)=>w+A)/x.length;g[y]=g[y]?g[y]*.5+b*.5:b}}}return i={k:c,ex:r,ey:o,ez:a,c:m,mask:d,R:(S,_)=>{let T=(S/(2*os)%1+1)%1*v,y=Lc(_/os)*h,x=Math.floor(T),b=Bu(h-1,Math.floor(y)),w=T-x,A=y-b,I=(D,L)=>g[L*v+D%v]||.1*c;return(I(x,b)*(1-w)+I(x+1,b)*w)*(1-A)+(I(x,b+1)*(1-w)+I(x+1,b+1)*w)*A}},ra.set(s,i),i}var qp=(s,e,t)=>{let n=(t-s.ey)/s.k,i=fi(e)/s.k,r=Lc((-.004-n)/.04);return s.k*(n>-.044?.017*r**1.25:.017*tn(-.054,-.044,n))*tn(.006+.008*r,.001,i)},Yp=(s,e,t,n,i)=>e==="maryam"||i<s.c[2]-.02*s.k?t:t*(1-.17*tn(-.035,-.105,(n-s.ey)/s.k)*tn(-.16,-.12,(n-s.ey)/s.k));function Zp(s,e,t,n){let i=r1(s,e,n,t),{k:r,ey:o}=i,a=new Float32Array(e.length),l=a.ink=new Float32Array(e.length/3).fill(1);for(let c=0;c<e.length;c+=3){let u=t[c]/127,p=t[c+1]/127,f=t[c+2]/127,d=e[c],m=e[c+1],v=e[c+2],h=fi(d)/r,g=(m-o)/r;if(g>-.125&&h<.1&&v>i.c[2]-.03*r){let S=tn(.072,.058,h)*tn(-.108,-.092,g)*tn(.062,.045,g),_=i.mask(d,m);if(l[c/3]=1-tn(.066,.056,h)*tn(-.1,-.088,g)*tn(.05,.036,g),S>0&&v>_-.024*r){let A=_-.0022*r+qp(i,d,m);e[c+2]=v+(A-v)*S}let T=tn(-.02,.03,(v-i.c[2])/r)*tn(-.122,-.1,g),y=d/r*9.5,x=(g+.02)*5,b=(e[c+2]-i.c[2])/r*10,w=as(y,x,b)||1;u+=(y/w-u)*T*.94,p+=(x/w-p)*T*.94,f+=(b/w-f)*T*.94}e[c]=Yp(i,s,d,m,v);let M=as(u,p,f)||1;a[c]=u/M,a[c+1]=p/M,a[c+2]=f/M}return a}function Jp(s,e,t,n,i,r){let o=new pt,a=s.length/3;o.setAttribute("position",new ke(s,3)),o.setAttribute("normal",new ke(e,3)),o.setAttribute("uv",new ke(t,2));let l=new Uint8Array(a*4),c=new Uint8Array(a*4);for(let u=0;u<a;u++)l[u*4]=i,c[u*4]=255;return o.setAttribute("skinIndex",new vt(l,4)),o.setAttribute("skinWeight",new vt(c,4,!0)),r&&o.setAttribute("color",new ke(r,3)),o.setIndex(n),o.userData.lod=[o.index,o.index,o.index],o.boundingSphere=new hn(new P(0,1,0),3),o}var $p=.066,Dc=-.094,Ic=.05;function Kp(s,e){let t=ra.get(s),n=[],i=[],r=[],o=[],a=22,l=22;for(let c=0;c<=l;c++)for(let u=0;u<=a;u++){let p=u/a,f=c/l,d=(p*2-1)*$p*t.k,m=t.ey+(Dc+(Ic-Dc)*f)*t.k,v=t.mask(d,m)+qp(t,d,m)+.0012*t.k;n.push(Yp(t,s,d,m,v),m,v);let h=as(d/t.k*9.5,(m-t.ey)/t.k*5+.1,(v-t.c[2])/t.k*10);if(i.push(d/t.k*9.5/h,((m-t.ey)/t.k*5+.1)/h,(v-t.c[2])/t.k*10/h),r.push(p,f),u<a&&c<l){let g=c*(a+1)+u;o.push(g,g+1,g+a+2,g,g+a+2,g+a+1)}}return Jp(n,i,r,o,e)}function Qp(s){let e=ra.get(s),t=[];for(let n of[-1,1])for(let i=0;i<8;i++)for(let r of[null,i,i+1]){let o=r===null?0:r*os/4,a=r===null?0:1,l=(n*.031+a*.0085*rs(o))*e.k,c=e.ey+(a*.012*Pn(o)-.003)*e.k;t.push([l,c,e.mask(l,c)+.004*e.k])}return t}var ku={salem:{col:"#212b57",len:.064,lift:.85,sweep:[.2,.7,-.9],bang:.04,rows:4,thick:.024},mazen:{col:"#9a3a2c",len:.056,lift:.8,sweep:[-.5,.6,-.7],bang:.032,rows:4,thick:.021},rashid:{col:"#4b4468",len:.066,lift:.45,sweep:[.1,-.5,-.6],bang:0,rows:6,thick:.014,back:1},nasser:{col:"#3a2634",afro:.034},yusuf:{col:"#1f2238",len:.03,lift:1.15,sweep:[0,1,.05],bang:0,rows:6,thick:.015},ath1:{col:"#2f4a55",len:.06,lift:.5,sweep:[.9,.2,-.3],bang:.046,rows:4,thick:.024},ath2:{col:"#6a3324",len:.05,lift:.7,sweep:[-.2,.35,-.9],bang:0,rows:5,thick:.016},kid1:{col:"#2a2b45",len:.066,lift:.6,sweep:[-.3,.6,-.5],bang:.052,rows:4,thick:.024},kid2:{col:"#7a4526",afro:.022}},Nc=s=>ku[s]?.col||"#2a2233";function jp(s,e,t){let n=ra.get(s),i=ku[s]||ku.ath2,{k:r,c:o,R:a}=n,l=[],c=[],u=[],p=[],f=s.length*97+s.charCodeAt(1),d=()=>(f=f*16807%2147483647)/2147483647,m=y=>{let x=fi(Math.atan2(Pn(y),rs(y)));return x<.95?.95+.05*rs(x*3):x<1.25?1+(x-.95)/.3*.5:x<1.75?1.5-.1*(x-1.25)/.5:1.4+.62*tn(1.75,2.5,x)},v=(y,x)=>[Pn(x)*Pn(y),rs(x),Pn(x)*rs(y)],h=(y,x,b)=>{let w=a(y,x)+b*r,A=v(y,x);return[o[0]+A[0]*w,o[1]+A[1]*w,o[2]+A[2]*w]},g=40,M=12,S=i.afro&&!t?i.afro:0,_=(y,x)=>S?S*(1+.16*Pn(y*7+x*3)*Pn(x*9)+.1*Pn(y*13+1)*Pn(x*15+y)):0;for(let y=0;y<=M;y++)for(let x=0;x<=g;x++){let b=x/g*2*os,w=m(b)*y/M,A=tn(1,.84,y/M),I=h(b,w,t?.0035*A-.003*(1-A):-.004+(.018+_(b,w))*A),D=v(b,w);if(l.push(...I),c.push(...D),u.push(x/g,1-y/M),x<g&&y<M){let L=y*(g+1)+x;p.push(L,L+g+1,L+g+2,L,L+g+2,L+1)}}if(S){let y=new Fo(1,1),x=y.attributes.position;for(let b=0;b<76;b++){let w=Math.acos(1-2*(b+.5)/76*.62),A=b*2.39996;if(w>m(A)-.06)continue;let I=h(A,w,S*.86),D=(.017+.006*d())*r*(S/.034*.5+.5),L=l.length/3;for(let F=0;F<x.count;F++){let V=x.getX(F),O=x.getY(F),z=x.getZ(F),G=v(A,w);l.push(I[0]+V*D,I[1]+O*D,I[2]+z*D);let q=[V*.6+G[0],O*.6+G[1],z*.6+G[2]],J=as(...q);c.push(q[0]/J,q[1]/J,q[2]/J),u.push(.5,.5),p.push(L+F)}}}else if(!t){let y=(x,b,w,A,I,D,L=.5)=>{w*=1.5,A*=1.55;let F=v(x,b),V=h(x,b,.002),O=I.slice(),z=O[0]*F[0]+O[1]*F[1]+O[2]*F[2];for(let Pe=0;Pe<3;Pe++)O[Pe]-=F[Pe]*z;let G=as(...O)||1;for(let Pe=0;Pe<3;Pe++)O[Pe]/=G;let q=[F[1]*O[2]-F[2]*O[1],F[2]*O[0]-F[0]*O[2],F[0]*O[1]-F[1]*O[0]],J=l.length/3,se=6,de=6;for(let Pe=0;Pe<=se;Pe++){let Y=Pe/se,pe=w*r,Ee=D*(Y-L*Y*Y),ze=Y*(1-.35*D)+.25*Y*Y,xe=A*r*(Pe===se?0:(1-Y)**.72*(.72+.9*Y*(1-Y)*2)),Be=[0,1,2].map(ut=>V[ut]+pe*(F[ut]*Ee+O[ut]*ze));for(let ut=0;ut<de;ut++){let Ce=ut/de*2*os,tt=rs(Ce)*xe,j=Pn(Ce)*xe*.58;l.push(...[0,1,2].map($=>Be[$]+q[$]*tt+F[$]*j));let te=[0,1,2].map($=>q[$]*rs(Ce)*.8+F[$]*(Pn(Ce)+.55)),ce=as(...te)||1;if(c.push(te[0]/ce,te[1]/ce,te[2]/ce),u.push(ut/de,1-Y),Pe<se){let $=J+Pe*de+ut,ie=J+Pe*de+(ut+1)%de;p.push($,ie,$+de,ie,ie+de,$+de)}}}};y(0,.05,i.len*1.1,i.thick*1.25,i.sweep,i.lift);for(let x=1;x<=i.rows;x++){let b=Math.round(5+x*3.1);for(let w=0;w<b;w++){let A=(w+.5*(x%2)+(d()-.5)*.4)/b*2*os,I=m(A),D=I*(x/(i.rows+.15))*(1-.02*d());if(D>I-.05)continue;let L=v(A,D),F=tn(.5,1.5,D),V=[L[0]*1+i.sweep[0],i.sweep[1]*(1-F)-F*1.1,L[2]*1+i.sweep[2]];tn(.7,.2,fi(Math.atan2(Pn(A),rs(A))))*tn(.5,.8,D)>.5&&i.bang||y(A,D,i.len*(.72+.5*d())*(1-.45*F)*(i.back&&L[2]<-.3?1.5:1),i.thick*(.85+.35*d()),V,i.lift*(1-.55*F))}}if(i.bang)for(let b=0;b<7;b++){let w=b/6*2-1,A=w*.92,I=i.bang*(.74+.42*fi(Pn(b*2.3+1)))*(1+.25*fi(w));y(A,m(A)-.16,I*1.25,i.thick*1.12,[w*.5+i.sweep[0]*.55,-1.25,.15],.52,.95)}}return Jp(l,c,u,p,e)}var o1=["calm","focus","shout","joy","sad","blink","talk","fierce"],a1=384,Gp={salem:["#1f8f86","#7ff0d8",1],mazen:["#8a4a1c","#ffc15e",.92],rashid:["#4a4a78","#b7b6f2",.8],hamad:["#5a3a24","#c99a62",.72],nasser:["#5b2f6a","#d79af0",1],yusuf:["#9a2f2a","#ff9a6e",.88],maryam:["#2c6f8a","#8fe2f6",1.22],dad:["#54361f","#c08a52",.74],ath1:["#2b5f8c","#8fd0ff",.88],ath2:["#7a5a1a","#f4d06a",.84],kid1:["#2d7a52","#9cf0b8",1.28],kid2:["#8a3f1c","#ffb070",1.28]},Hp=new Map;function l1(s){let e=Hp.get(s);if(e)return e;let t=a1,n=document.createElement("canvas");n.width=t*4,n.height=t*2;let i=n.getContext("2d"),[r,o,a]=Gp[s]||Gp.ath1,l=["hamad","dad"].includes(s),c=s==="maryam",u=s.startsWith("kid"),p="#1c1322",f=l?"#8d8680":c?"#2a2030":new Fe(Nc(s)).multiplyScalar(.55).getStyle();return o1.forEach((d,m)=>{i.save(),i.beginPath(),i.rect(m%4*t,(m>>2)*t,t,t),i.clip(),i.translate(m%4*t+t/2,(m>>2)*t+t*Ic/(Ic-Dc)),i.scale(t/(2*$p*1e3),t/((Ic-Dc)*1e3));let v=d==="focus"||d==="shout"||d==="fierce",h=(d==="shout"||d==="fierce"?1.05:d==="focus"?.84:d==="sad"?.72:1)*a;i.lineCap="round",i.lineJoin="round";for(let S of[-1,1]){let _=i.createRadialGradient(S*37,20,1,S*37,20,13);_.addColorStop(0,d==="joy"||u||c?"#ff6a5a4a":"#ff6a5a22"),_.addColorStop(1,"#ff6a5a00"),i.fillStyle=_,i.fillRect(S*37-14,6,28,28)}for(let S of[-1,1]){i.save(),i.translate(S*32.5,0),i.scale(S*1.36,1.5);let _=15.5,T=11.5*h,y=6.2*h;if(d==="joy"||d==="blink"){let A=d==="joy"?-1:1;i.strokeStyle=p,i.lineWidth=3.1,i.beginPath(),i.moveTo(-_+2,A<0?3:1),i.quadraticCurveTo(0,A<0?-11:8.5,_,A<0?2:-1),i.stroke()}else{let A=()=>{i.beginPath(),i.moveTo(-_+1,3.2),i.quadraticCurveTo(-_*.55,-T*1.08,1,-T),i.quadraticCurveTo(_*.85,-T*.92,_,-1.5),i.quadraticCurveTo(_*.7,y,0,y+.6),i.quadraticCurveTo(-_*.65,y+.3,-_+1,3.2),i.closePath()};A(),i.fillStyle="#fffdf8",i.fill(),i.save(),A(),i.clip();let I=-1.2,D=-1.6*h,L=(v?6.9:7.6)*(.72+.28*a),F=10.2*(.5+.5*h),V=i.createLinearGradient(0,D-F,0,D+F);if(V.addColorStop(0,p),V.addColorStop(.36,r),V.addColorStop(1,o),i.fillStyle=p,i.beginPath(),i.ellipse(I,D,L+1.1,F+1.1,0,0,7),i.fill(),i.fillStyle=V,i.beginPath(),i.ellipse(I,D,L,F,0,0,7),i.fill(),i.fillStyle="#140d1c",i.beginPath(),i.ellipse(I,D-.4,L*.42,F*.46,0,0,7),i.fill(),i.fillStyle="#1c13224d",i.fillRect(-_,-T-3,_*2,T*.62+3),i.fillStyle="#fff",i.beginPath(),i.ellipse(I-S*2.7,D-F*.42,2.5,3.1,0,0,7),i.fill(),i.globalAlpha=.85,i.beginPath(),i.ellipse(I+S*2.6,D+F*.45,1.4,1.7,0,0,7),i.fill(),i.globalAlpha=1,i.restore(),i.fillStyle=p,i.beginPath(),i.moveTo(-_,4),i.quadraticCurveTo(-_*.6,-T*1.24,1,-T-2.3),i.quadraticCurveTo(_*.95,-T*1.1,_+(c?5:2.6),c?-5.5:-2.6),i.quadraticCurveTo(_*.7,-T*.66,1,-T+1.1),i.quadraticCurveTo(-_*.5,-T*.86,-_,4),i.fill(),c)for(let O of[[.72,-8,4.5],[1,-4,5]])i.strokeStyle=p,i.lineWidth=1.5,i.beginPath(),i.moveTo(_*O[0],O[1]*h),i.lineTo(_*O[0]+O[2],O[1]*h-3.4),i.stroke();i.strokeStyle=p,i.lineWidth=1.5,i.beginPath(),i.moveTo(_-1,1),i.quadraticCurveTo(_*.62,y+1.1,_*.05,y+1),i.stroke(),i.strokeStyle="#5a2b2066",i.lineWidth=1.1,i.beginPath(),i.moveTo(-_*.5,-T-3.6),i.quadraticCurveTo(_*.3,-T-6.4,_*.9,-T*.7-3.4),i.stroke()}let x=-16.5-3*(a-.9),b=v?[7.2,-2.5]:d==="sad"?[-5,3.2]:d==="joy"?[-1,-3.5]:d==="talk"?[-1,-2]:[1.6,-1.2],w=c?2.2:l?4.6:3.9;i.fillStyle=f,i.beginPath(),i.moveTo(-14,x+b[0]-w*.35),i.quadraticCurveTo(0,x-4.5,16.5,x+b[1]+1),i.quadraticCurveTo(0,x-4.5+w*1.5,-14,x+b[0]+w*.75),i.closePath(),i.fill(),i.restore()}if(d==="fierce"||d==="shout"){i.strokeStyle="#5a2b20aa",i.lineWidth=1.3;for(let S of[-1,1])i.beginPath(),i.moveTo(S*3.4,-8),i.lineTo(S*2.2,-15),i.stroke()}i.fillStyle=l?"#5a2b2099":"#5a2b2080",i.beginPath(),i.moveTo(-4,44),i.quadraticCurveTo(1,49,6.5,42.5),i.quadraticCurveTo(1.5,46,-4,44),i.fill(),i.strokeStyle="#5a2b2040",i.lineWidth=1.3,i.beginPath(),i.moveTo(4.5,20),i.quadraticCurveTo(5,34,8,41),i.stroke(),i.translate(0,64),i.scale(1.35,1.3);let g=0;i.strokeStyle=p,i.fillStyle="#7a1f2c",i.lineWidth=1.9;let M=(S,_,T=0,y=!0)=>{i.beginPath(),i.moveTo(-S,g+T),i.quadraticCurveTo(0,g-2+T*.2,S,g+T),i.quadraticCurveTo(S*.72,g+_,0,g+_),i.quadraticCurveTo(-S*.72,g+_,-S,g+T),i.closePath(),i.fillStyle="#7a1f2c",i.fill(),i.save(),i.clip(),y&&(i.fillStyle="#fffaf0",i.fillRect(-S,g-4,S*2,6.6)),i.fillStyle="#f07a72",i.beginPath(),i.ellipse(0,g+_+1,S*.62,_*.42,0,0,7),i.fill(),i.restore(),i.stroke()};if(d==="shout")M(13,17,-3);else if(d==="joy")M(15,14,-4);else if(d==="talk")M(8,9,0,!1);else if(d==="fierce")i.beginPath(),i.moveTo(-12,g+1),i.quadraticCurveTo(0,g-4,13,g-3),i.lineTo(11,g+5),i.quadraticCurveTo(0,g+6,-10,g+6),i.closePath(),i.fillStyle="#fffaf0",i.fill(),i.stroke(),i.lineWidth=1.1,i.beginPath(),i.moveTo(-11,g+2.4),i.lineTo(12,g+.6),i.stroke();else{i.beginPath();let S=d==="sad"?-4:d==="focus"?-.6:2.6;i.moveTo(-10,g),i.quadraticCurveTo(0,g+S,10,g-(d==="calm"?1.2:0)),i.stroke(),i.lineWidth=1.2,i.strokeStyle="#5a2b2055",i.beginPath(),i.moveTo(-3.5,g+6),i.lineTo(3.5,g+6),i.stroke()}d==="sad"&&(i.fillStyle="#8fd8ffdd",i.beginPath(),i.moveTo(51,-26),i.quadraticCurveTo(57,-14,51,-11),i.quadraticCurveTo(45,-14,51,-26),i.fill()),i.restore()}),e=new Ri(n),e.colorSpace=Lt,e.anisotropy=4,Hp.set(s,e),e}function em(s,e){let t=new et({map:l1(s),transparent:!0,depthWrite:!1,roughness:1,envMapIntensity:.8,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});return t.onBeforeCompile=n=>{n.uniforms.uCell=e,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform float uCell;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv=vec2((mod(uCell,4.)+uv.x)*.25,(1.-floor(uCell*.25)+uv.y)*.5);`)},t.customProgramCacheKey=()=>"face",t}var tm=(s,e)=>s[2]>.6?5:/dunk|block/.test(e)?2:/layup|shoot|charge|steal/.test(e)?7:/sad|tired/.test(e)||e==="stumble"?4:/celebr|cheer|lift/.test(e)?3:e==="talk"?s[0]>.55?6:0:e==="focus"||s[3]>.5?s[0]>.15?7:1:s[1]>.8?3:0;var{sin:ht,cos:Bn,PI:mn,atan2:la,hypot:oa,abs:Ni,max:aa,min:Ui,sqrt:c1,sign:h1}=Math,Vt=(s,e=0,t=1)=>s<e?e:s>t?t:s,lt=(s,e,t)=>{let n=Vt((t-s)/(e-s));return n*n*(3-2*n)},je=(s,e,t)=>s+(e-s)*t,Qn,am,u1={},Gs=new Map,nm=new Map,f1=!1,d1={"<i2":Int16Array,"<u2":Uint16Array,"<u4":Uint32Array,"|i1":Int8Array,"|u1":Uint8Array},yn=([s,e,t])=>new d1[t](am,s,e);async function lm(s){Wp(),Qn=s.man,am=s.bin,await Promise.all(Object.entries(s.tex).map(async([e,t])=>{let n=new Image;n.src=t,await n.decode();let i=new qt(n);i.colorSpace=Lt,i.flipY=!0,i.anisotropy=4,i.wrapS=i.wrapT=Ei,i.needsUpdate=!0,u1[e]=i})),f1=!0}function p1(s){let e=nm.get(s);if(e)return e;let t=Qn.shared[s];return e={index:new vt(yn(t.index),1),lod:(t.lod||[t.index,t.index]).map(n=>n[0]===t.index[0]?null:new vt(yn(n),1))},t.uv&&(e.uv=cm(t.uv)),t.skin&&(e.skinIndex=new vt(yn(t.skin),4),e.skinWeight=new vt(yn(t.weight),4,!0)),nm.set(s,e),e}function cm(s){let e=yn(s),t=new Float32Array(e.length);for(let n=0;n<t.length;n++)t[n]=e[n]/4096;return new vt(t,2)}function m1(s,e,t){let n=s+"/"+e+"/"+(t||""),i=Gs.get(n);if(i)return i;let r=Qn.chars[s],o=r.parts[e];if(!o)return null;let a=p1(o.s);if(i=new pt,t&&Gs.has(s+"/"+e+"/any")){let l=Gs.get(s+"/"+e+"/any");for(let c in l.attributes)i.setAttribute(c,l.attributes[c]);i.morphAttributes=l.morphAttributes,i.morphTargetsRelative=!0}else{let l=yn(o.pos),c=new Float32Array(l.length);for(let p=0;p<c.length;p++)c[p]=l[p]/1e4;let u=e==="body"?Zp(s,c,yn(o.nrm),Float32Array.from(yn(r.parts.eyes.pos),p=>p/1e4)):null;if(i.setAttribute("position",new vt(c,3)),u&&i.setAttribute("aInk",new vt(u.ink,1)),i.setAttribute("normal",u?new vt(u,3):new vt(yn(o.nrm),3,!0)),i.setAttribute("uv",o.uv?cm(o.uv):a.uv),i.setAttribute("skinIndex",a.skinIndex),i.setAttribute("skinWeight",a.skinWeight),o.edge){let p=yn(o.edge),f=p.length/(c.length/3),d=new Float32Array(p.length);for(let m=0;m<d.length;m++)d[m]=p[m]/1e5;i.setAttribute(f===2?"aField":"aEdge",new vt(d,f))}if(o.beard&&i.setAttribute("aBeard",new vt(yn(o.beard),1,!0)),o.morph&&(i.morphAttributes.position=o.morph.map(p=>{let f=yn(p),d=new Float32Array(f.length);for(let m=0;m<d.length;m++)d[m]=f[m]/2e4;return new vt(d,3)}),i.morphTargetsRelative=!0),t&&Gs.set(s+"/"+e+"/any",i),t){let p=new pt;for(let f in i.attributes)p.setAttribute(f,i.attributes[f]);p.morphAttributes=i.morphAttributes,p.morphTargetsRelative=!0,i=p}}return i.setIndex(t?new vt(yn(r.parts.skins[t]),1):a.index),i.userData.lod=[i.index,...t?r.parts.skinLod[t].map(l=>new vt(yn(l),1)):a.lod.map(l=>l||a.index)],i.boundingSphere=new hn(new P(0,1,0),3),Gs.set(n,i),i}function g1(s,e){let t=s.userData.lods??={};if(t[e])return t[e];let n=new pt;for(let i in s.attributes)n.setAttribute(i,s.attributes[i]);return n.morphAttributes=s.morphAttributes,n.morphTargetsRelative=!0,n.setIndex(s.userData.lod[e]),n.boundingSphere=s.boundingSphere,t[e]=n}var gn=s=>new Fe(s);function Uc(s,e,t,n,i,r,o={}){return s.onBeforeCompile=a=>{Object.assign(a.uniforms,o),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
`+t).replace("#include <begin_vertex>",`#include <begin_vertex>
`+n),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
`+i).replace("#include <map_fragment>",`#include <map_fragment>
`+r[0]).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+(r[1]||"")).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+(r[2]||"")).replace("#include <lights_fragment_begin>",e==="skin"?st.lights_fragment_begin.replaceAll("&& receiveShadow","&& receiveShadow && vI > .5"):"#include <lights_fragment_begin>").replace("#include <opaque_fragment>",(r[3]||"")+`
#include <opaque_fragment>`)},s.customProgramCacheKey=()=>e,s}var hm="float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}",Wu="{float fr=smoothstep(.70,.74,1.-saturate(dot(normal,normalize(vViewPosition))))*smoothstep(-.1,.3,normal.y)*.55;outgoingLight+=diffuseColor.rgb*fr*RIMC;}";function _1(s,e,t){let n=new et({color:gn(e),roughness:.9,envMapIntensity:.75});return Uc(n,"skin","attribute vec2 aField;attribute float aBeard,aInk;varying float vI;varying vec2 vF;varying float vB;varying vec3 vR;","vI=aInk;vF=aField;vB=aBeard;vR=position;","varying float vI;varying vec2 vF;varying float vB;varying vec3 vR;uniform vec3 uSock,uTrim,uSleeve,uBeard;uniform vec2 uOn;float cl;"+hm,[`cl=0.;{float b=vB*uOn.y;b=smoothstep(.13,.16,b);diffuseColor.rgb=mix(diffuseColor.rgb,uBeard,b);
  if(vF.x>0.){diffuseColor.rgb=uSock;if(vF.x<.055&&vF.x>.035)diffuseColor.rgb=uTrim;cl=1.;}
  if(vF.y>0.&&uOn.x>0.){diffuseColor.rgb=uSleeve;if(vF.y<.012||(vF.y>.13&&vF.y<.14))diffuseColor.rgb=uTrim;cl=1.;}}`,"","roughnessFactor=mix(roughnessFactor,.92,max(cl,vB*uOn.y));",Wu.replace("RIMC","vec3(.62,.36,.24)*(1.-cl)")],{uSock:{value:gn(t.sock)},uTrim:{value:gn(t.trim)},uSleeve:{value:gn(t.sleeve||"#fff")},uBeard:{value:gn(t.beard)},uOn:{value:new he(t.sleeve?1:0,1)}})}function x1(s){let e=new et({color:gn(s.color||"#fff"),map:s.map||null,roughness:s.rough??.82,side:At,envMapIntensity:.7}),t=s.edge?"attribute float aEdge;":"",n="cloth"+[!!s.edge,!!s.map,s.kind],i={torso:"float lo=pow(1.-clamp(uv.y,0.,1.),1.6);",legs:"float lo=smoothstep(.62,.36,uv.y);",robe:"float lo=smoothstep(.95,.05,position.y)*1.4;",none:"float lo=0.;"}[s.sway||"none"];return Uc(e,n,t+"uniform vec3 uSway;varying float vE;varying vec3 vR;varying vec3 vN0;varying vec2 vU;",`vE=${s.edge?"aEdge":"9."};vR=position;vN0=normal;vU=uv;{${i}transformed.xz+=lo*(uSway.xz+.010*vec2(sin(position.y*19.+uSway.y),cos(position.x*23.+uSway.y*1.3))*min(1.,length(uSway.xz)*22.));}`,"varying float vE;varying vec3 vR;varying vec3 vN0;varying vec2 vU;uniform vec3 uTrim,uSide;uniform vec4 uOpt;"+hm,[`if(vE<0.)discard;{float w=max(fwidth(vE),.0004);
  if(uOpt.z>.5){float s=1.-smoothstep(.115,.125,vU.x);float s2=1.-smoothstep(.080,.090,vU.x);diffuseColor.rgb=mix(diffuseColor.rgb,uTrim,s);diffuseColor.rgb=mix(diffuseColor.rgb,uSide,s2);}
  float tr=(1.-smoothstep(uOpt.x-w,uOpt.x+w,vE))${s.map?"*smoothstep(1.06,1.14,vR.y)":""};diffuseColor.rgb=mix(diffuseColor.rgb,uTrim,tr*uOpt.y);
  
  if(!gl_FrontFacing)diffuseColor.rgb*=.42;}`,"{vec2 q=vec2(vR.x*9.+vR.z*7.,vR.y*3.2);float a=vn(q+vn(q*1.7)*1.4),b=vn(q+vec2(.08,0.)+vn(q*1.7)*1.4),c=vn(q+vec2(0.,.08)+vn(q*1.7)*1.4);normal=normalize(normal+uOpt.w*vec3(a-b,a-c,0.)*6.);}","",Wu.replace("RIMC","vec3(.35)")],{uSway:s.uSway||{value:new P},uTrim:{value:gn(s.trim||"#fff")},uSide:{value:gn(s.side||"#fff")},uOpt:{value:new _t(s.trimW??.011,s.trimA??1,s.stripe?1:0,s.fold??.5)}}),s.edge&&(e.userData.depth=Uc(new Ii({depthPacking:Fr,side:At}),"clothdepth","attribute float aEdge;varying float vE;","vE=aEdge;","varying float vE;",["if(vE<0.)discard;"])),e}var It=(s,e,t)=>{let n=document.createElement("canvas");n.width=s,n.height=e,t(n.getContext("2d"),s,e);let i=new Ri(n);return i.colorSpace=Lt,i.wrapS=i.wrapT=Ei,i.anisotropy=8,i},um=s=>{let e=gn(s);return .3*e.r+.6*e.g+.1*e.b},Gu=new Map;function v1(s,e,t){let n=s+e;if(Gu.has(n))return Gu.get(n);let i=It(1024,640,(r,o,a)=>{let l=gn(s).multiplyScalar(.62).getStyle(),c=um(s)>.45?"#14243a":"#fff6e2";r.fillStyle=s,r.fillRect(0,0,o,a);for(let p of[o*.25,o*.75]){r.fillStyle=l,r.beginPath(),r.moveTo(p-54,a),r.lineTo(p-30,a*.42),r.lineTo(p+30,a*.42),r.lineTo(p+54,a),r.fill(),r.fillStyle=t,r.fillRect(p-60,a*.42,0,0),r.strokeStyle=t,r.lineWidth=7;for(let f of[-1,1])r.beginPath(),r.moveTo(p+f*56,a),r.lineTo(p+f*32,a*.42),r.stroke()}r.textAlign="center",r.lineJoin="round";let u=(p,f,d,m,v)=>{r.font=m,r.lineWidth=v,r.strokeStyle=c==="#fff6e2"?"#0e1c30":"#fff6e2",r.strokeText(p,f,d),r.fillStyle=c,r.fillText(p,f,d)};for(let p of[0,o])u("\u0627\u0644\u0628\u0631\u064A\u0645\u064A",p,a*.375,"bold 46px rim,Arial",6),u(String(e),p,a*.7,'900 190px "Arial Black",Impact,Arial',16);u(String(e),o/2,a*.66,'900 235px "Arial Black",Impact,Arial',18),u("BURAIMI",o/2,a*.255,"900 44px Arial",6);for(let p of[0,o])r.fillStyle=t,r.fillRect(p-64,a*.41,128,6)});return Gu.set(n,i),i}var y1,S1={},M1=()=>y1??=It(512,128,(s,e,t)=>{s.fillStyle="#fbf6ea",s.fillRect(0,0,e,t);for(let n=0;n<16;n++){let i=n*32+16;s.strokeStyle=n%2?"#a9683c":"#2d6a72",s.lineWidth=2.4;for(let r of[30,62,94]){s.beginPath();for(let o=0;o<=8;o++){let a=o%2?5:12;s.lineTo(i+a*Bn(o*mn/4),r+a*ht(o*mn/4))}s.stroke()}s.fillStyle="#c49255",s.beginPath(),s.arc(i+16,46,2.6,0,7),s.arc(i+16,78,2.6,0,7),s.fill()}s.fillStyle="#b27f4a";for(let n of[8,14,114,120])s.fillRect(0,n,e,2)}),im=()=>S1.m??=It(512,256,(s,e,t)=>{s.fillStyle="#8a3038",s.fillRect(0,0,e,t);for(let n=0;n<t;n+=32){s.fillStyle=n%64?"#d9a14a":"#f0dcb4",s.fillRect(0,n,e,5),s.fillStyle="#5b1c2a";for(let i=0;i<e;i+=24)s.beginPath(),s.moveTo(i,n+18),s.lineTo(i+8,n+11),s.lineTo(i+16,n+18),s.lineTo(i+8,n+25),s.fill()}}),sm={0:"salem",1:"mazen",2:"rashid",3:"hamad",4:"nasser",5:"yusuf",6:"maryam",7:"dad"},b1={salem:"#e0a878",mazen:"#c68a5c",rashid:"#a86e48",hamad:"#bd8558",nasser:"#9a6040",yusuf:"#7c4a34",maryam:"#e3b08a",dad:"#b87e54",ath1:"#d29a6c",ath2:"#a06a46",kid1:"#e6b184",kid2:"#b47a50"};function T1(s){let e=+s.id||0,t=e%8,n=!s.color,i=sm[e],r=n&&[0,3,6,7].includes(t);return s.junior?i=["kid1","kid2"][e%2]:r?i=t===6?"maryam":t===3||t===7?e<8?sm[t]:"rashid":e===0?"salem":"mazen":(!i||["hamad","maryam","dad"].includes(i))&&(i=["ath1","ath2","mazen","nasser","rashid","yusuf","ath1","ath2","salem","nasser"][e*7%10]),{ch:i,robe:r,civil:n,id:e,i:t}}var w1=s=>um(s)>.5?"#173049":"#ffe7b8",A1=new P,rm=new Ut,x2=new P(1,0,0),v2=new P(0,1,0),E1=new P(0,0,1),C1=new cn,Vs=(s,e,t,n="YXZ")=>new Ut().setFromEuler(C1.set(s,e,t,n)),om=[],R1=[],ls=class s{constructor(e){let t=this.look=T1(e);this.key=s.key(e);let n=this.C=Qn.chars[t.ch];this.root=new Wt;let i=n.joints;this.J=Qn.bones.map((h,g)=>new P(i[g*3],i[g*3+1],i[g*3+2])),this.B={},this.idx={},this.list=Qn.bones.map((h,g)=>{let M=new Sr;M.name=h,this.B[h]=M,this.idx[h]=g;let S=Qn.parents[g];return M.position.copy(this.J[g]),S>=0&&M.position.sub(this.J[S]),M}),Qn.parents.forEach((h,g)=>h>=0&&this.list[h].add(this.list[g])),this.root.add(this.list[0]),this.root.updateMatrixWorld(!0),this.skeleton=new So(this.list,this.J.map(h=>new He().makeTranslation(-h.x,-h.y,-h.z))),this.W=Qn.bones.map(()=>new Ut),this.P=this.J.map(h=>h.clone()),this.uSway={value:new P},this.meshes=[],this.inks=[],this.morphs=[],this.pose=null,this.last=null;let r=e.color?t.id===2?"#f3c06a":w1(e.color):"#f3e6c8",o=e.color||["#f5efe0","#d9a13c","#7d3b49","#f5efe0","#2c8f88","#3a4a78","#26262f","#efe9db"][t.i],a="#f3efe6",l=e.color&&(t.i===1||t.i===5)?t.i===1?"#1d2c44":"#f2ead6":null,c=_1(n.skin,b1[t.ch],{sock:t.robe?"#6a4b38":a,trim:e.color||"#c96b3a",sleeve:l,beard:["hamad","dad"].includes(t.ch)?"#a7a09a":gn(Nc(t.ch)).multiplyScalar(.5)}),u=t.robe?"robe":e.color?"kit":"tee";t.robe&&(c.userData.robe=1),this.add("body",c,u),this.cell={value:0},this.head(Kp,"face",em(t.ch,this.cell),!1);let p=(h,g)=>this.add(h,x1({uSway:this.uSway,edge:!!n.parts[h].edge,...g}));if(u==="kit")p("jersey",{map:v1(e.color,e.number??t.id+1,r),trim:r,sway:"torso",kind:1,fold:.42}),p("shorts",{color:e.color,trim:r,side:gn(e.color).multiplyScalar(.6),stripe:1,trimW:.014,sway:"legs",kind:2,fold:.7});else if(u==="tee")p("tee",{color:o,trim:gn(o).multiplyScalar(.7),trimW:.012,sway:"torso",kind:1,fold:.55}),p("pants",{color:["#28303f","#3d4a5c","#4b4034","#2d3540"][t.id%4],trim:o,stripe:t.id%2,trimW:.01,sway:"none",kind:3,fold:.8});else{let h=t.ch==="maryam"?"#22212b":t.i===7?"#e9dfc8":t.i===3?"#fbf7ee":"#f1ead9";p("robe",{color:h,trim:t.ch==="maryam"?"#3fb7a3":"#b28a57",trimW:.008,trimA:t.ch==="maryam"?1:.75,kind:4,fold:.55,rough:.78}),p("skirt",{color:h,sway:"robe",kind:5,fold:.55,edge:!1,rough:.78})}let f=t.robe?t.ch==="maryam"?"#2c2a33":null:e.color?t.id%3===1?"#ffb46b":t.id%3===2?"#c9d6e6":"#ffffff":"#d9d4cc";f&&this.add("shoes",new et({color:gn(f),roughness:.5,envMapIntensity:.9})),t.ch==="maryam"?p("hijab",{color:"#2f2d3a",trim:"#5fd6c0",trimW:.006,kind:6,fold:.35,sway:"none"}):t.robe&&(t.i===3||t.i===0||t.ch!=="dad")?t.i===7?p("massar",{map:im(),kind:7,fold:.3,edge:!1}):p("kumma",{map:M1(),kind:7,fold:0,edge:!1}):t.robe&&p("massar",{map:im(),kind:7,fold:.3,edge:!1});let d=t.robe||t.ch==="maryam",m=d&&t.ch==="maryam"?null:new et({color:gn(["hamad","dad"].includes(t.ch)?"#8f8882":Nc(t.ch)),roughness:.85,envMapIntensity:.8});m&&this.head((h,g)=>jp(h,g,d),d?"hairline":"hair",Uc(m,"hair","varying vec3 vH;varying vec2 vQ;","vH=normal;vQ=uv;","varying vec3 vH;varying vec2 vQ;",["","","","{float z=vH.y+.10*sin(atan(vH.x,vH.z)*14.);outgoingLight+=diffuseColor.rgb*(smoothstep(.62,.65,z)-smoothstep(.76,.79,z))*.85;}"+Wu.replace("RIMC","vec3(.5)")]),!d);let v=e.color?{0:"#4fd9bd",4:"#f3b64e",18:"#ff7243",19:"#e2f6ff",2:"#26304a",10:r,13:r}[t.id]:null;v&&p("band",{color:v,kind:8,fold:0,edge:!1,rough:.9});for(let h of this.meshes.slice()){if(h.name==="face"||h.name==="hairline")continue;let g=new Es(h.geometry,om[h.geometry.attributes.aEdge?1:h.geometry.attributes.aInk?2:0]??=Vu(h.geometry.attributes.aEdge?1:h.geometry.attributes.aInk?2:0));g.bind(this.skeleton,new He),g.name="ink",g.userData.kind=h.geometry.attributes.aEdge?1:h.geometry.attributes.aInk?2:0,g.userData.of=h,h.userData.ink=g,this.root.add(g),this.inks.push(g)}this.root.traverse(h=>{h.isMesh&&(h.frustumCulled=!1)}),this.scale=e.junior?1.02:1,this.root.scale.setScalar(this.scale)}lean={x:0,z:0,turn:0};gaze={w:0,yaw:0,pitch:0,side:0,near:0};static key(e){return[e.id,e.color||"",e.number??"",!!e.junior,!!e.medal].join()}add(e,t,n,i=!0){let r=m1(this.look.ch,e,n);if(!r)return;let o=new Es(r,t);return o.bind(this.skeleton,new He),o.castShadow=i,o.receiveShadow=!0,t.userData.depth&&(o.customDepthMaterial=t.userData.depth),r.morphAttributes.position&&(o.updateMorphTargets(),this.morphs.push(o)),o.name=e,this.root.add(o),this.meshes.push(o),o}flame(e){if(this.lit!==e){this.lit=e;for(let t of this.inks){let n=t.userData.kind;t.material=e?R1[e*3+n]??=Vu(n,e>1?"#ff5136":"#ffc42e"):om[n]}}}head(e,t,n,i){let r=this.look.ch+"/"+t,o=Gs.get(r);o||(o=e(this.look.ch,this.idx.head),Gs.set(r,o));let a=new Es(o,n);return a.bind(this.skeleton,new He),a.castShadow=i,a.receiveShadow=t!=="face",a.name=t,t==="face"&&(a.renderOrder=3),this.root.add(a),this.meshes.push(a),a}dispose(){for(let e of this.meshes)e.material.dispose();this.skeleton.dispose()}target(e,t,n){let i=j=>this.J[this.idx[j]],r=Hu(e),o=e.style||"",a=this.ready||0,l=Vt(e.phase||0),c=+e.id||0,u=e.z||0,p=ht(l*mn),f=this.C.height,d=Vt((e.speed||0)/6),m=lt(0,.17,d)*(1-.85*lt(.02,.38,u)),v=e.gait??t*(e.speed||0)*3.18+c,h=/shoot|layup|dunk|shot|charge/.test(r),g=/block|jump|rebound/.test(r),M=/defen|guard|shuffle/.test(r),S=/stepback|cross|steal|spin|behind/.test(r),_=r==="sit",T=/sad|tired|exhaust|disappoint/.test(r),y=/celebr|cheer|happy|lift/.test(r),x=r==="talk",b=(e.hand??1)<0?1:-1,w=lt(0,.18,l),A=w*(1-lt(.18,.41,l)),I=lt(.72,1,l),D=h?lt(.17,.5,l)*(1-I):g?lt(.02,.34,l)*(1-lt(.62,.98,l)):0,L=ht(t*2.2+c*1.7),F=i("thigh_l").y,V=i("upperarm_l").y,O=i("upperarm_l").x,z=0,G={},q=lt(.02,.3,u),J=.025+.05*m+.025*d;e.has&&!h&&(J+=.05),M&&(J=.17),S&&(J+=.11*p),h&&(J=je(J,.03,w)+.16*A),g&&(J+=.14*lt(0,.09,l)*(1-lt(.09,.22,l))),r==="catch"&&(J+=.06*p),T&&(J=.045),J+=.1*lt(.86,.93,l)*(1-lt(.93,1,l))*(h||g?1:0),y&&(J+=.05*Ni(ht(t*6+c)));let se=r==="stumble"?lt(0,.24,l)*(1-lt(.66,1,l)):0,de=(1-m)*(h||g||_||S?0:1),Pe=ht(t*.62+c*2.4)*de;J+=.36*se+.055*a*(1-m*.5)+(r==="fake"?-.04*p:0),_&&(J=F-.47),G.hip=[.022*Pe*(1-a),-J+m*(.035*d*Bn(2*v)*-1)+.004*L*(1-m),(_?-.02:-.02*m)-.16*se],G.pitch=.05+.2*d*m+(e.has&&!h?.1:0)+(M?.42:0)+(S?.22*p:0)+(r==="pass"?.16*p:0)+(T?.2:0)+(h?-.05*D+.16*A:0)+(_?.04:0)+(r==="stepback"?-.18*p:0),M&&(G.pitch=.46),G.pitch+=.13*a*(1-m)-.34*se+(o==="fade"?-.24*D:0)+(r==="fake"?-.06*p:0),G.yaw=m*.1*ht(v)+(e.has&&!h&&!x?b*-.16:0),G.roll=m*.05*Bn(v)-.035*Pe+.22*se*ht(l*7),G.spitch=(M?.12:0)+.05*d+(T?.22:0)+(e.has&&!h?.06:0)-(h?.05*D:0)+(y?-.08:0)+.012*L,G.syaw=-m*.3*ht(v)+(h?b*.18*D:0),G.sroll=0,r==="hesitate"&&(G.sroll=.16*ht(2*mn*l)),G.sroll+=.045*Pe+.25*se*ht(l*9+1);let Y=this.lean;G.pitch+=Vt(Y.z*.021,-.17,.17),G.spitch+=Vt(Y.z*.01,-.08,.08),G.roll-=Vt(Y.x*.017,-.15,.15),G.hip[0]+=Vt(Y.x*.006,-.06,.06),G.hip[1]-=Ui(.05,oa(Y.x,Y.z)*.004),G.syaw+=Vt(Y.turn*.045,-.3,.3),/cross|behind/.test(r)&&(G.sroll=b*.14*Bn(l*mn)),G.head=[-G.pitch*.75-G.spitch*.7+(T?.5:0)+(h?-.26*w:0)+(e.has&&!h?.02:0)+(y?-.1:0),x?.1*ht(t*1.1+c):(1-m)*.12*ht(t*.55+c*2.1),x?.05*ht(t*1.7+c):0],g&&(G.head[0]-=.3*D);let pe=this.gaze;pe.w>.01&&!T&&(G.head[1]=je(G.head[1],Vt(pe.yaw-G.syaw-G.yaw,-1.05,1.05),pe.w),G.head[0]=je(G.head[0],Vt(-G.pitch*.75-G.spitch*.7+pe.pitch,-1.1,.7),pe.w));let Ee=this.vel.x,ze=this.vel.z,xe=e.gaitRatio||(e.vx!==void 0?3.18:2.7),Be=(j,te)=>{let ce=la(-ht(v)*j,-Bn(v)*j),$=1.42-.51*d,ie=Vt((Ni(ce)-$)/(mn-$)),re=ht(Ui(1,ie)*mn*.5)**2,Re=m*(-ce+(ce<0?-1:1)*mn*lt(0,1,ie))/xe,Ie=ce<0?-1:1,nt=M?Ni(Ee)*m:0,ge=M?.24+.1*nt:h||g?.13:.105+.02*(e.has?1:0),Qe=M?.05*j:h?j===b?.07:-.05:e.has?j===b?-.11:.12:x||!e.speed?j*.035:0,U=[j*ge+Ee*Re*(1-.35*nt),re*m*(.09+.24*d)*(1+.4*(ce>0?1:0)),Qe*(1-m)+ze*Re],gt=m*(.75*d*lt(.55,1,Ni(ce)/$)*(ce>0?1:-.35)*(1-ie)+ie*.9*(ce>0?1:-.2)*(1-lt(.55,1,ie)));if(_&&(U[2]=.4+.03*j,U[1]=0,U[0]=j*.13,gt=0),u>.01){let Ze=(r==="layup"||r==="dunk")&&o!=="two"&&j!==b;U[1]+=q*(Ze?.42:r==="dunk"?.16:.03),U[2]+=q*(Ze?.2:h?-.06:g?-.14:-.1),gt=je(gt,Ze?.35:.75,q)}return se&&(U[0]+=j*.1*se,U[2]+=(j===b?.26:.1)*se,gt-=.25*se),o==="fade"&&u>.01&&j===b&&(U[2]+=.16*q),G[te]=[U[0],U[1],U[2],gt],re};Be(1,"fl"),Be(-1,"fr"),u>.01;let ut=j=>[j*O,V-J,0],Ce=n,tt=(j,te)=>{let ce=e.has&&j===(/^(cross|spin|behind)$/.test(r)&&l<.5?-b:b),$=V-J,ie,re=[j*.55,-.75,-.6],Re=.45,Ie=0,nt=r==="dunk"&&o==="two";if(h){let ge=j===b||nt?1-lt(.8,.99,l):1-lt(.42,.62,l),Qe=[Ce[0],Ce[1],Ce[2]],U=j===b?[Qe[0]-b*0,Qe[1]-.115,Qe[2]-.075]:[Qe[0]+j*.125,Qe[1]-.02,Qe[2]-.02],gt=lt(.5,.62,l);e.has||(U[0]=j===b?b*.1:-b*.14,U[1]=$+(j===b?.52:.4),U[2]=j===b?.3+.08*gt:.26),r==="dunk"&&!e.has&&(U[1]=$+.4-.2*lt(.62,.8,l),U[2]=.45),nt&&(U[0]=j*.13,U[1]=Ce[1]-.03,U[2]=Ce[2]-.03,e.has||(U[1]=$+.42-.2*lt(.62,.8,l),U[2]=.42));let Ze=[j*(O+.1),$-.42,.12];ie=U.map((St,fe)=>je(Ze[fe],St,(e.has?w:1)*ge)),re=[j*.35,-.6*(1-D)-.1,.9],j!==b&&(re=[j*.9,-.4,.4]),Re=.18+.25*gt,Ie=j===b?-1.25*(1-gt)+.75*gt:0}else if(r==="stumble"){let ge=se;ie=j===b?[j*je(.34,.42,ge),je($-.44,.2,ge),je(.14,-.4,ge)]:[j*je(.34,.62,ge),$-je(.44,.02,ge)+.06*ht(l*17),je(.14,.22,ge)],Re=.15,re=[j*.6,-.2,-.9]}else if(r==="fake")ie=[Ce[0]+(j===b?0:j*.13),Ce[1]-(j===b?.11:.03),Ce[2]-.05],re=[j*.75,-.6,.2],Re=.2,Ie=j===b?-.9:0;else if(r==="lift"){let ge=e.cupLift||0;ie=[j*.17,$-.28+.72*ge,.27],re=[j*.9,-.3,.1],Re=.5}else if(r==="celebrate"&&c%2){let ge=lt(.1,.33,l)*(1-lt(.62,.94,l));ie=j===b?[j*.24,$-.05+.42*ge,.24]:[j*.3,$-.38,.18],Re=1.25,re=[j*.9,-.5,.1]}else if(y&&c%4===2){let ge=Ni(ht(t*9+c));ie=[j*(.05+.19*ge),$-.02,.36],Re=.1,Ie=-.5,re=[j,-.3,-.1]}else if(y&&c%4===3){let ge=ht(t*3.2+c);ie=[j*(.62+.03*ge),$+.12+.05*ge,.16],Re=.15,re=[j*.5,-.9,-.3]}else if(y){let ge=ht(t*8+j+c);ie=[j*(.3+.06*ge),$+.4+.05*ge,.1],Re=.12,re=[j,-.1,.2]}else if(g)ie=[j*(.16+.05*(1-D)),je($-.32,$+.53,D),je(.2,.16,D)],Re=.08,re=[j*.7,-.3,.5],r==="block"&&j!==b&&(ie[1]-=.18*D,ie[0]+=j*.1);else if(/pass|catch/.test(r)){if(r==="pass"){let ge=lt(0,.36,l)*(1-lt(.6,1,l));ie=[j*(.11+.05*ge),$-.17+.03*ge,.22+.32*ge],Ie=.4*ge,Re=.12}else{let ge=lt(.6,1,l);ie=[j*.125,Ce[1]-.01,Ce[2]-.02],j!==b&&(ie=[je(ie[0],j*.33,ge),je(ie[1],$-.45,ge),je(ie[2],.14,ge)]),Re=.3}re=[j*.9,-.55,-.2]}else if(ce){let ge=aa(Ce[1]+.115,.7);ie=[Ce[0],Ui(ge,$-.24),Ce[2]-.05],Ie=-.15,Re=.28,re=[j*.7,-.25,-.8]}else if(/cross|spin|behind/.test(r))ie=[j*(.27+.12*p),$-.36+.08*p,(r==="behind"?-.1:.2)*p+.12];else if(M){let ge=Vt(j*this.gaze.side*.5+.5),Qe=this.gaze.near;ie=[j*(.56+.02*L-.12*ge*Qe),$-.24+.03*ht(t*5+j)+.3*ge*Qe,.24+.12*ge*Qe],Re=.12,Ie=-.5,re=[j*.4,-.9,-.3]}else if(r==="steal")ie=j===b?[j*(.25-.2*p),$-.36,.28+.3*p]:[j*.42,$-.3,.05],Re=.2;else if(x&&(j===b||ht(t*.7+c)>.2))ie=[j*(.23+.05*ht(t*2.3)),$-.3+.06*ht(t*3.1+j)+.03*ht(t*5.3),.3+.05*ht(t*1.9)],Re=.35,Ie=-.25,re=[j*.45,-.9,-.4];else if(_)ie=[j*.16,.56,.34];else if(T)ie=[j*.2,$-.5,.17],r==="tired"&&!e.speed&&(ie=[j*.17,$-.47,.26]);else if(e.has){let ge=this.gaze.near;ie=[j*(.36+.1*ge),$-.27+.1*ge,.2+.12*ge],Re=.2,Ie=-.4,re=[j*.7,-.8,-.3]}else{let ge=-ht(v)*j*m,Qe=je(.545,.34,lt(.25,.8,d)),U=[j*(O+.075-.03*m),$-je(.545,.3,lt(.1,.7,d)*m)*(f/1.8),.045+.03*L*0];if(ie=[U[0]-j*.05*aa(0,ge)*d,U[1]+(.05+.1*aa(0,ge))*Ni(ge)*d,U[2]+ge*(.18+.2*d)+.04*d],Re=.45+.5*d,re=[j*.35,-.3,-1],a>.01&&!T){let gt=a*(1-.75*m),Ze=this.recv||0;ie=ie.map((St,fe)=>je(St,[j*je(.25,.14,Ze),$-je(.3,.1,Ze)+.012*ht(t*2.6+c),je(.27,.38,Ze)][fe],gt)),Re=je(Re,.15,gt),re=[j*.7,-.6,-.5]}else de>.5&&!x&&!T&&c%5===1&&e.still&&(ie=[j*.235,$-.47,.03],Re=1,re=[j,-.1,-.45])}G[te]=ie,G[te+"e"]=re,G[te+"c"]=[Re,Ie]};return tt(1,"hl"),tt(-1,"hr"),G.face=[x?.25+.75*Ni(ht(t*9.3+c))*Ni(ht(t*2.7+c)):y?.55:h?.12:d>.7?.22:0,y?1:x?.3:T?0:.22,(t+c*.9)%4.3<.13?1:y?.25:0,M||h||g||S||d>.7?1:T?.5:0],G}feel(e,t,n,i){let r=e.speed||0,o=this.dirX*r,a=this.dirZ*r,l=this.lean,c=this.gaze,u=t>0?t:0;(!u||this.px===void 0||oa(e.x-this.px,e.y-this.pz)>1.2)&&(this.sx=o,this.sz=a,this.yaw0=this.root.rotation.y,l.x=l.z=l.turn=0,u||(c.w=0));let p=1-Math.exp(-u*7.5),f=(o-this.sx)*7.5,d=(a-this.sz)*7.5;this.sx+=(o-this.sx)*p,this.sz+=(a-this.sz)*p;let m=1-Math.exp(-u*12),v=u&&e.action!=="spin"?la(ht(this.root.rotation.y-this.yaw0),Bn(this.root.rotation.y-this.yaw0))/u:0;this.yaw0=this.root.rotation.y,l.x+=(f*n-d*i-l.x)*m,l.z+=(f*i+d*n-l.z)*m,l.turn+=(Vt(v,-9,9)-l.turn)*m,this.px=e.x,this.pz=e.y;let h=this.aim,g=0,M=0,S=0;if(h){let T=h.x-e.x,y=h.y-e.y,x=oa(T,y);x>.25&&(M=la(T*n-y*i,T*i+y*n),S=Vt(la(this.C.height*.93+(e.z||0)-h.z,x),-.7,.6),g=1-lt(1.9,2.7,Ni(M)),c.side=je(c.side,Vt(M*2.2,-1,1),m),c.near=je(c.near,h.near??0,m))}let _=u?1-Math.exp(-u*8):1;c.w+=(g-c.w)*_,c.yaw+=(Vt(M,-1.5,1.5)-c.yaw)*_,c.pitch+=(S-c.pitch)*_,this.ready=(this.ready||0)+((this.alert?1:0)-(this.ready||0))*(1-Math.exp(-u*6)),this.recv=(this.recv||0)+((this.alert===2?1:0)-(this.recv||0))*(1-Math.exp(-u*12))}held(e){let t=Hu(e),n=e.style||"",i=Vt(e.phase||0),r=(e.hand??1)<0?1:-1,o=ht(i*mn),a=this.J[this.idx.upperarm_l].y,l=Vt((e.speed||0)/6),c=/^(cross|behind|spin)$/.test(t),u=r*(c?-Bn(i*mn)*.34:.34),p=Vt(((e.bounce??.95)-.16)/.9),f=[u*(1+(t==="behind"?.5*o:0)),je(.13,.92,p)*(c?.8:1),je(.36,.24,c?0:.3)+.12*l-(t==="behind"?.62*o:0)];if(t==="pass")return[0,a-.15,.24+.2*lt(0,.36,i)];if(t==="fake"){let d=ht(i*mn)**.7;return f.map((m,v)=>je(je(m,[r*.07,a-.2,.28][v],Ui(1,d*2)),[r*.1,a+.2,.27][v],lt(.35,1,d)))}if(t==="catch"){let d=lt(.65,1,i);return[je(0,f[0],d),je(a-.2,f[1],d),je(.4-.13*i,f[2],d)]}if(/shoot|layup|dunk|shot|charge/.test(t)){let d=lt(0,.18,i),m=lt(.14,.5,i),v=[r*.06,a-.22,.27],h=t==="dunk"?n==="two"||n==="oop"?[r*.03,a+.6,.36+.1*m]:n==="tomahawk"?[r*.19,a+.58,je(-.16,.48,lt(.36,.56,i))]:[r*.17,a+.62,.34+.12*m]:n==="floater"?[r*.13,a+.52,.36]:t==="layup"?[r*.16,a+.56,.38]:[r*.115,a+.44,.24];if(n==="windmill"){let g=lt(.1,.56,i)*2*mn,M=ht(Ui(1,g/(2*mn))*mn);return f.map((S,_)=>je(je(je(S,v[_],d),h[_],m),[r*.4,a+.1-.52*Bn(g*.5+2.2),.05-.5*ht(g*.5+2.2)][_],M*.85))}return n==="oop"&&i<.5?h:f.map((g,M)=>je(je(g,v[M],d),h[M],m))}return f}update(e,t,n,i,r){let o=this.root;o.position.set(e.x,e.z||0,e.y),o.rotation.set(0,i,0),e.action==="spin"&&(o.rotation.y-=((e.hand??1)<0?-1:1)*2*mn*lt(0,1,e.phase||0));let a=Bn(o.rotation.y),l=ht(o.rotation.y),c=e.vx,u=e.vy,p=e.speed||0;if(!(Number.isFinite(c)&&oa(c,u)>.1))c=ht(i),u=Bn(i);else{let x=oa(c,u);c/=x,u/=x}this.dirX=c,this.dirZ=u,this.vel={x:c*a-u*l,z:c*l+u*a},this.feel(e,n,a,l);let f=Hu(e),d=f+(e.has?1:0);d!==this.was?(this.was=d,this.since=0):this.since=(this.since??9)+n;let m=lt(0,.2,this.since),v=this.pose&&n>0,h=[0,1,.3];if((e.has||/shoot|layup|dunk|catch/.test(f))&&(h=this.held(e)),e.has&&this.ballLocal&&v&&this.hadBall){let x=1-Math.exp(-n*je(15,60,m));h=h.map((b,w)=>je(this.ballLocal[w],b,x))}this.hadBall=!!e.has,this.ballLocal=h;let g=this.target(e,t,h),M=v?1-Math.exp(-n*je(11,24,m)):1,S=this.pose;if(S&&M<1)for(let x in g)if(x==="fl"||x==="fr"){let b=1-Math.exp(-n*je(18,75,m));for(let w=0;w<4;w++)g[x][w]=je(S[x][w],g[x][w],b)}else if(Array.isArray(g[x])){let b=(x==="hl"||x==="hr")&&e.has?1-Math.exp(-n*je(20,55,m)):M;for(let w=0;w<g[x].length;w++)g[x][w]=je(S[x][w],g[x][w],b)}else g[x]=je(S[x],g[x],M);this.pose=g;let _=this.uSway.value,T=-this.vel.x*p*.006,y=-this.vel.z*p*.007-.003;_.x+=(T-_.x)*Ui(1,n*9||1),_.z+=(y-_.z)*Ui(1,n*9||1),_.y=t*7+(e.gait||0)*2,this.solve(g),o.updateMatrixWorld(!0),this.cell.value=tm(g.face,f)}lod(e){if(this.level!==e){this.level=e;for(let t of this.meshes){t.userData.full??=t.geometry;let n=t.userData.full;t.geometry=e?g1(n,e):n,t.userData.ink&&(t.userData.ink.geometry=t.geometry)}}}heldWorld(e){let t=this.ballLocal;return this.root.localToWorld(e.set(t[0],t[1],t[2]))}solve(e){let{J:t,P:n,W:i,idx:r}=this,o=v=>r[v],a=Qn.parents,l=(v,h)=>{let g=o(v),M=a[g];i[g].copy(h),M>=0&&n[g].copy(t[g]).sub(t[M]).applyQuaternion(i[M]).add(n[M])};l("Root",rm.identity());let c=o("pelvis");i[c].copy(Vs(e.pitch*.55,e.yaw,e.roll)),n[c].copy(t[c]),n[c].x+=e.hip[0],n[c].y+=e.hip[1],n[c].z+=e.hip[2]-e.pitch*.1;let u=i[c],p=["spine_01","spine_02","spine_03"],f=u.clone();p.forEach((v,h)=>{f.multiply(Vs((e.pitch*.45+e.spitch)/3,e.syaw/3,e.sroll/3)),l(v,f)});let d=f.clone();l("neck_01",f.clone().multiply(Vs(e.head[0]*.4,e.head[1]*.4,e.head[2]*.4))),l("head",f.clone().multiply(Vs(e.head[0],e.head[1],e.head[2])));for(let[v,h]of[["l",1],["r",-1]]){let g=e["h"+v],M=Vt((g[1]-n[o("spine_03")].y-.1)/.55);l("clavicle_"+v,d.clone().multiply(Vs(0,-h*.12*Vt(g[2]/.6),h*.42*M)));let S=e["h"+v+"e"],_=e["h"+v+"c"];this.limb("upperarm_"+v,"lowerarm_"+v,"hand_"+v,g,S);let T=o("hand_"+v),y=o("lowerarm_"+v);i[T].copy(i[y]);let x=A1.copy(t[T]).sub(t[y]).normalize().clone(),b=new P().crossVectors(x,E1).normalize();{let L=new P().subVectors(t[o("middle_01_"+v)],t[T]).normalize(),F=new P().subVectors(t[o("pinky_01_"+v)],t[o("index_01_"+v)]);F.addScaledVector(L,-F.dot(L)).normalize(),i[T].multiply(new Ut().setFromAxisAngle(F,_[1]*h))}for(let L of["thumb","index","middle","ring","pinky"])for(let F=1;F<4;F++){let V=L+"_0"+F+"_"+v,O=o(V),z=a[O],G=new P().subVectors(t[o("middle_01_"+v)],t[T]).normalize(),q=new P().crossVectors(G,new P().subVectors(t[o("index_01_"+v)],t[o("pinky_01_"+v)])).normalize(),J=new P().crossVectors(G,q),se=L==="thumb"?_[0]*.35:_[0]*(F===1?.75:1)*(1+.12*"xindexmiddleringpinky".indexOf(L)/20);n[O].copy(t[O]).sub(t[z]).applyQuaternion(i[z]).add(n[z]),i[O].copy(i[z]).multiply(rm.setFromAxisAngle(J,se*h))}let w=e["f"+v],A=o("foot_"+v),I=[w[0],w[1]+t[A].y+aa(0,ht(w[3]))*.13,w[2]+t[A].z-.02-(1-Bn(w[3]))*.05];this.limb("thigh_"+v,"calf_"+v,"foot_"+v,I,[h*.16,.1,1],1),i[A].copy(Vs(w[3],h*.14,0));let D=o("ball_"+v);n[D].copy(t[D]).sub(t[A]).applyQuaternion(i[A]).add(n[A]),i[D].copy(Vs(w[3]>0?w[3]*.35:w[3],h*.14,0))}this.B.head.scale.setScalar(1.12);let m=new Ut;this.list.forEach((v,h)=>{let g=a[h];if(g<0){v.quaternion.identity();return}v.quaternion.copy(m.copy(i[g]).invert()).multiply(i[h]),h===c&&v.position.copy(n[h]).sub(n[g])})}limb(e,t,n,i,r,o){let{J:a,P:l,W:c,idx:u}=this,p=u[e],f=u[t],d=u[n],m=Qn.parents[p];l[p].copy(a[p]).sub(a[m]).applyQuaternion(c[m]).add(l[m]);let v=l[p],h=a[p].distanceTo(a[f]),g=a[f].distanceTo(a[d]),M=new P(i[0],i[1],i[2]).sub(v),S=M.length(),_=(h+g)*.997;S>_&&(M.multiplyScalar(_/S),S=_),S<.12&&(M.setLength(.12),S=.12);let T=M.clone().normalize(),y=new P(r[0],r[1],r[2]);y.addScaledVector(T,-y.dot(T)).normalize();let x=(h*h-g*g+S*S)/(2*S),b=c1(aa(0,h*h-x*x)),w=v.clone().addScaledVector(T,x).addScaledVector(y,b),A=v.clone().add(M),I=(q,J)=>{let se=q.clone().normalize(),de=new P().crossVectors(J,se).normalize(),Pe=new P().crossVectors(se,de);return new He().makeBasis(de,Pe,se)},D=new P().subVectors(a[f],a[p]),L=new P().subVectors(a[d],a[f]),F=o?new P(0,0,1):new P(h1(a[p].x)*.12,-.25,-1).normalize(),V=I(new P().subVectors(w,v),y),O=I(new P().subVectors(A,w),y),z=I(D,F),G=I(L,F);c[p].setFromRotationMatrix(V.multiply(z.transpose())),l[f].copy(w),c[f].setFromRotationMatrix(O.multiply(G.transpose())),l[d].copy(A)}},P1={};function I1(s,e,t,n){if(!s?.image)return n.setRGB(1,1,1);let i=P1[s.uuid]??=(()=>{let c=document.createElement("canvas");c.width=c.height=64;let u=c.getContext("2d",{willReadFrequently:!0});return u.drawImage(s.image,0,0,64,64),u.getImageData(0,0,64,64).data})(),r=(e.getX(t)%1+1)%1,o=(e.getY(t)%1+1)%1,a=(Ui(63,r*64|0)+64*Ui(63,(s.flipY?1-o:o)*64|0))*4;return n.setRGB(i[a]/255,i[a+1]/255,i[a+2]/255,Lt)}function Xu(s,e){let t=new ls({...s,number:0}),n=[],i=[],r=[],o=[],a=[],l=new P,c=new Fe,u=[],p=[e,"cheer"].map(d=>{t.pose=null,t.update({...s,x:0,y:0,z:0,speed:0,phase:.4,action:d,hand:1},d==="cheer"?.2:1,0,0),t.skeleton.update();let m=new He().fromArray(t.skeleton.boneMatrices,t.idx.head*16);return u.push(Qp(t.look.ch).map(v=>new P(...v).applyMatrix4(m))),t.meshes.map(v=>{if(/face|hairline/.test(v.name))return null;let h=v.geometry,g=h.userData.lod[2],M=[];for(let S=0;S<g.count;S++){let _=g.getX(S);l.fromBufferAttribute(h.attributes.position,_),v.applyBoneTransform(_,l),M.push(l.x,l.y,l.z)}return M})});t.meshes.forEach((d,m)=>{let v=p[0][m],h=p[1][m];if(!v)return;let g=d.geometry,M=g.userData.lod[2],S=g.attributes.aEdge,_=/jersey|tee|robe|skirt|shorts/.test(d.name),T=d.material.color;for(let y=0;y<M.count;y+=3)if(!(S&&S.getX(M.getX(y))<0&&S.getX(M.getX(y+1))<0))for(let x=0;x<3;x++){let b=y+x,w=M.getX(b);n.push(v[b*3],v[b*3+1],v[b*3+2]),i.push(h[b*3],h[b*3+1],h[b*3+2]),d.name==="jersey"?c.setRGB(1,1,1):I1(d.material.map,g.attributes.uv,w,c).multiply(T),o.push(c.r,c.g,c.b),a.push(_?1:0)}}),u[0].forEach((d,m)=>{n.push(d.x,d.y,d.z);let v=u[1][m];i.push(v.x,v.y,v.z),o.push(.012,.007,.02),a.push(0)});let f=new pt;return f.setAttribute("position",new ke(n,3)),f.setAttribute("aCheer",new ke(i,3)),f.setAttribute("aSkin",new ke(o,3)),f.setAttribute("aCloth",new ke(a,1)),f.computeVertexNormals(),t.dispose(),f}var Hu=s=>s.style==="floater"&&s.action==="shoot"?"layup":s.action||"",fm=s=>{let e=Bn(s),t=ht(s);return la(22*e+24*t,40*t-13*e)};var Fc=new Fe,di=new P,Hs=new P,dm=new $e,kn=s=>()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,pi=class{constructor(){this.b=new Map}bag(e){let t=this.b.get(e);return t||this.b.set(e,t={p:[],n:[],u:[],c:[],i:[]}),t}vert(e,t,n,i,r,o,a,l,c,u){return e.p.push(t,n,i),e.n.push(r,o,a),e.u.push(l,c),e.c.push(u.r,u.g,u.b),e.p.length/3-1}quad(e,t,n,i,r,o="#fff",a){let l=this.bag(e);Fc.set(o),di.set(n[0]-t[0],n[1]-t[1],n[2]-t[2]),Hs.set(r[0]-t[0],r[1]-t[1],r[2]-t[2]);let c=di.length(),u=Hs.length();di.cross(Hs).normalize();let p=a?[[a[0],a[1]],[a[2],a[1]],[a[2],a[3]],[a[0],a[3]]]:[[0,0],[c,0],[c,u],[0,u]],f=l.p.length/3;[t,n,i,r].forEach((d,m)=>this.vert(l,d[0],d[1],d[2],di.x,di.y,di.z,p[m][0]+(a?0:t[0]*.37),p[m][1]+(a?0:t[1]),Fc)),l.i.push(f,f+1,f+2,f,f+2,f+3)}box(e,t,n,i,r,o,a,l="#fff",c=0,u){let p=Math.cos(c),f=Math.sin(c),d=r/2,m=a/2,v=(h,g,M)=>[t+h*p+M*f,n+g,i-h*f+M*p];this.quad(e,v(-d,0,m),v(d,0,m),v(d,o,m),v(-d,o,m),l),this.quad(e,v(d,0,-m),v(-d,0,-m),v(-d,o,-m),v(d,o,-m),l),this.quad(e,v(d,0,m),v(d,0,-m),v(d,o,-m),v(d,o,m),l),this.quad(e,v(-d,0,-m),v(-d,0,m),v(-d,o,m),v(-d,o,-m),l),this.quad(e,v(-d,o,m),v(d,o,m),v(d,o,-m),v(-d,o,-m),u||l),n>.3&&this.quad(e,v(-d,0,-m),v(d,0,-m),v(d,0,m),v(-d,0,m),l)}geo(e,t,n=0,i=0,r=0,o={}){let a=this.bag(e),l=new He().compose(new P(n,i,r),new Ut().setFromEuler(new cn(o.rx||0,o.ry||0,o.rz||0,"YXZ")),new P(...o.s||[1,1,1])),c=a.p.length/3,u=t.attributes.position,p=t.attributes.normal,f=t.attributes.uv;dm.getNormalMatrix(l),Fc.set(o.col||"#fff");let d=o.uv||[1,1];for(let m=0;m<u.count;m++)di.fromBufferAttribute(u,m).applyMatrix4(l),Hs.fromBufferAttribute(p,m).applyMatrix3(dm).normalize(),this.vert(a,di.x,di.y,di.z,Hs.x,Hs.y,Hs.z,f?f.getX(m)*d[0]:0,f?f.getY(m)*d[1]:0,Fc);if(t.index)for(let m=0;m<t.index.count;m++)a.i.push(c+t.index.getX(m));else for(let m=0;m<u.count;m++)a.i.push(c+m)}cyl(e,t,n,i,r,o,a,l,c={}){this.geo(e,new $n(o,r,a,c.seg||14,1,!!c.open),t,n+a/2,i,{col:l,uv:[r*6.28,a],...c})}rod(e,t,n,i,r,o=8){let a=new P(...t),l=new P(...n),c=l.clone().sub(a),u=c.length(),p=new $n(i,i,u,o);p.applyQuaternion(new Ut().setFromUnitVectors(new P(0,1,0),c.normalize())),a.add(l).multiplyScalar(.5),this.geo(e,p,a.x,a.y,a.z,{col:r})}finish(e){for(let[t,n]of this.b){let i=new pt;i.setAttribute("position",new ke(n.p,3)),i.setAttribute("normal",new ke(n.n,3)),i.setAttribute("uv",new ke(n.u,2)),i.setAttribute("color",new ke(n.c,3)),i.setIndex(n.i);let r=new it(i,t),o=t.userData;r.castShadow=o.cast!==!1,r.receiveShadow=o.receive!==!1,r.renderOrder=o.order||0,r.matrixAutoUpdate=!1,e.add(r)}this.b.clear()}};var{sin:Et,cos:Jt,PI:We,max:Oc,min:Sm,abs:Wr,floor:nn,hypot:T2}=Math,Xr=We*2,Ws={value:0},Hc={value:1},ha={value:0},Wc={value:0},Xc=[{value:0},{value:0}],k={},pm={};async function Mm(s){await Promise.all(Object.entries(s).map(async([t,n])=>{let i=new Image;i.src=n,await i.decode();let r=new qt(i);r.wrapS=r.wrapT=Ei,r.anisotropy=8,t.endsWith("_d")&&(r.colorSpace=Lt),r.needsUpdate=!0,pm[t]=r}));let e=(t,n,i)=>{let r=pm[t+"_d"].clone();return r.repeat.set(n,n),r.needsUpdate=!0,new et({map:r,roughness:i,vertexColors:!0,defines:{STANDARD:"",PAINTED:""}})};k.plaster=e("plaster",.34,.93,1.2),k.adobe=e("adobe",.4,.95,1.5),k.paving=e("paving",.28,.86),k.herring=e("paver2",.42,.88,1.3),k.sand=e("sand",.12,.98,1.2),k.asphalt=e("asphalt",.2,.93),k.wood=e("wood",.55,.68,.8),k.plank=e("wood",.2,.5,.5),k.paint=new et({vertexColors:!0,roughness:.62}),k.metal=new et({vertexColors:!0,roughness:.42,metalness:.75}),k.pole=new et({vertexColors:!0,roughness:.42,metalness:.75}),k.pole.userData.cast=!1,k.gloss=new et({vertexColors:!0,roughness:.22,metalness:.2}),k.cloth=new et({vertexColors:!0,roughness:.9,side:At}),k.glow=new et({vertexColors:!0,emissive:"#fff",roughness:.5}),k.glow.userData.cast=!1,k.glow.onBeforeCompile=t=>{t.uniforms.uNight=ha,t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform float uNight;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance=vColor.rgb*(.12+3.2*uNight);")},k.led=new _n({vertexColors:!0,toneMapped:!1}),k.led.userData={cast:!1}}var Oi=[],qr=s=>(Oi.push(s),s),Yr="#26303f";var ca,cs={win:[0,0,.25,.5],arch:[.25,0,.5,.5],door:[.5,0,.75,.5],lattice:[.75,0,1,.5],shop:[0,.5,.5,1],kit:[.5,.5,1,1]};function qc(){if(ca)return ca;let s=e=>It(1024,1024,(t,n,i)=>{let r=kn(7),o=(f,d,m,v,h)=>{t.fillStyle=h,t.fillRect(f,d,m,v)};o(0,0,n,i,e?"#000":"#6d4a35");let a=(f,d)=>{let[m,v,h,g]=cs[f];t.save(),t.beginPath(),t.rect(m*n,(1-g)*i,(h-m)*n,(g-v)*i),t.clip(),t.translate(m*n,(1-g)*i),d((h-m)*n,(g-v)*i),t.restore()},l=(f,d,m,v)=>{if(e){let h=t.createLinearGradient(0,d,0,d+v);h.addColorStop(0,"#ffc56e"),h.addColorStop(1,"#e07a2c"),t.fillStyle=h}else{let h=t.createLinearGradient(f,d,f+m,d+v);h.addColorStop(0,"#7fb0bd"),h.addColorStop(.45,"#2f5566"),h.addColorStop(.5,"#5b8b9b"),h.addColorStop(1,"#1d3a4a"),t.fillStyle=h}t.fillRect(f,d,m,v)},c=e?"#000":"#4e2f22",u=e?"#000":"#8a5a38";a("win",(f,d)=>{o(0,0,f,d,e?"#000":"#e9dcc2"),l(22,22,f-44,d-44);for(let m=0;m<=3;m++)o(22+m*(f-52)/3,22,9,d-44,c);for(let m=0;m<=5;m++)o(22,22+m*(d-52)/5,f-44,6,c);e||o(12,d-30,f-24,14,"#fff4dc")}),a("arch",(f,d)=>{o(0,0,f,d,e?"#000":"#f0dfbe"),t.beginPath(),t.moveTo(24,d-20),t.lineTo(24,f*.5),t.arc(f/2,f*.5,f/2-24,We,0),t.lineTo(f-24,d-20),t.closePath(),t.save(),t.clip(),l(0,0,f,d);for(let m=-6;m<16;m++)t.strokeStyle=c,t.lineWidth=5,t.beginPath(),t.moveTo(m*34,0),t.lineTo(m*34+d,d),t.moveTo(m*34+f,0),t.lineTo(m*34+f-d,d),t.stroke();t.restore(),t.strokeStyle=u,t.lineWidth=11,t.stroke()}),a("door",(f,d)=>{o(0,0,f,d,e?"#000":"#e6cfa4"),o(18,18,f-36,d-18,c);for(let m of[0,1])for(let v=0;v<4;v++){let h=30+m*(f/2-20),g=34+v*118,M=f/2-44;if(o(h,g,M,102,u),!e){t.strokeStyle="#d6a052",t.lineWidth=4,t.strokeRect(h+9,g+9,M-18,84),t.beginPath(),t.moveTo(h+M/2,g+16),t.lineTo(h+M-14,g+51),t.lineTo(h+M/2,g+86),t.lineTo(h+14,g+51),t.closePath(),t.stroke(),t.fillStyle="#f3c264";for(let S of[14,M-14])for(let _ of[14,88])t.beginPath(),t.arc(h+S,g+_,5,0,7),t.fill()}}if(!e){o(f/2-5,18,10,d,"#2d1a14"),t.strokeStyle="#ffd27c",t.lineWidth=6;for(let m of[-1,1])t.beginPath(),t.arc(f/2+m*22,d*.55,11,0,7),t.stroke()}}),a("lattice",(f,d)=>{o(0,0,f,d,c);for(let m=0;m<9;m++)for(let v=0;v<18;v++){let h=m*28+16,g=v*28+16;t.fillStyle=e?r()<.8?"#ff9d45":"#8b4a18":"#20303a",t.beginPath();for(let M=0;M<8;M++){let S=M%2?5:11;t.lineTo(h+S*Jt(M*We/4),g+S*Et(M*We/4))}t.fill()}});let p=(f,d,m,v)=>{l(0,0,f,d),e&&(t.globalAlpha=.75);for(let h=0;h<3;h++){let g=d*(.34+.28*h);if(v)for(let M=0;M<5;M++){let S=50+M*104,_=m[(M+h)%m.length];t.fillStyle=_,t.beginPath(),t.moveTo(S-16,g-104),t.lineTo(S+16,g-104),t.lineTo(S+42,g-82),t.lineTo(S+30,g-60),t.lineTo(S+26,g-14),t.lineTo(S-26,g-14),t.lineTo(S-30,g-60),t.lineTo(S-42,g-82),t.fill(),t.fillStyle="#fff",t.font="900 34px Arial",t.textAlign="center",t.fillText(String([7,11,23,8,4][M]),S,g-40)}else for(let M=0;M<17;M++){let S=38+r()*44;o(12+M*29,g-S,24,S,m[nn(r()*m.length)]),o(12+M*29,g-S*.6,24,8,"#fff3d2")}e||o(0,g,f,12,"#6e4129")}t.globalAlpha=1;for(let h=0;h<=3;h++)o(h*(f-14)/3,0,14,d,e?"#000":"#1d2a36");o(0,0,f,14,e?"#000":"#1d2a36"),o(0,d-26,f,26,e?"#000":"#a04c32")};a("shop",(f,d)=>p(f,d,["#e2643c","#f2b84e","#4f9d8c","#d8d5b4","#b34252","#77a94f"])),a("kit",(f,d)=>p(f,d,["#13878a","#c8443a","#e8b13e","#31507c"],!0))});return ca=new et({map:s(!1),emissiveMap:s(!0),emissive:"#fff",roughness:.5,vertexColors:!0}),ca.onBeforeCompile=e=>{e.uniforms.uNight=ha,e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform float uNight;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance*=uNight*1.5;`)},ca}var kc=s=>cs[s],ef,zc,bm,Tm,Zu;function Bc(s,e){return s.onBeforeCompile=t=>{t.uniforms.uT=Ws,t.uniforms.uG=Hc,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
uniform float uT,uG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 #ifdef USE_INSTANCING
 float ph=instanceMatrix[3].x*.7+instanceMatrix[3].z*1.3+float(gl_InstanceID)*.37;
 #else
 float ph=0.;
 #endif
 float w=${e};transformed.y+=sin(uT*1.7+ph)*.10*uG*w;transformed.x+=sin(uT*1.1+ph*1.7)*.12*uG*w;transformed.z+=cos(uT*1.4+ph)*.08*uG*w;`)},s}function L1(){if(zc)return;let s=It(512,256,(i,r,o)=>{i.clearRect(0,0,r,o);for(let a of[-1,1])for(let l=0;l<54;l++){let c=l/54,u=c*r*.95+6,p=(.24+.76*Et(Sm(1,c*1.25+.08)*We)**.6)*o*.47,f=i.createLinearGradient(u,o/2,u+60,o/2+a*p);f.addColorStop(0,"#2e4f27"),f.addColorStop(.6,"#5b7f35"),f.addColorStop(1,"#a7b45a"),i.fillStyle=f,i.beginPath(),i.moveTo(u-5,o/2),i.quadraticCurveTo(u+22,o/2+a*p*.5,u+62,o/2+a*p),i.quadraticCurveTo(u+34,o/2+a*p*.42,u+8,o/2),i.fill()}i.fillStyle="#8f8a45",i.beginPath(),i.moveTo(0,o/2-7),i.lineTo(r,o/2-1),i.lineTo(r,o/2+1),i.lineTo(0,o/2+7),i.fill()});zc=Bc(new et({map:s,alphaTest:.4,side:At,roughness:.75}),"uv.x*uv.x"),zc.userData.depth=Bc(new Ii({map:s,alphaTest:.4,depthPacking:Fr,side:At}),"uv.x*uv.x");let e=ef=new En(1,1,9,2),t=e.attributes.position;for(let i=0;i<t.count;i++){let r=t.getX(i)+.5,o=t.getY(i),a=1.05*r;t.setXYZ(i,2.6*Et(a)/1.05*1.02,2.6*((Jt(a)-1)*1.15+.28*r)-Wr(o)*.5*(.4+r*.5),o*1.25*(1-.15*r))}e.computeVertexNormals(),bm=new et({map:It(256,256,(i,r,o)=>{let a=kn(3);i.fillStyle="#7a5a41",i.fillRect(0,0,r,o);for(let l=-1;l<9;l++)for(let c=0;c<7;c++){let u=c*r/6+(l%2?r/12:0),p=l*o/8;i.fillStyle=["#a27c57","#8a6546","#94704f"][nn(a()*3)],i.beginPath(),i.moveTo(u-20,p+28),i.lineTo(u,p-4),i.lineTo(u+20,p+28),i.fill(),i.strokeStyle="#3f2c20",i.lineWidth=3,i.stroke()}}),roughness:.95}),Tm=new et({color:"#b5622a",roughness:.6});let n=It(256,256,(i,r,o)=>{let a=kn(12);i.clearRect(0,0,r,o);for(let l=0;l<150;l++){let c=20+a()*216,u=o-a()*215*Et(c/r*We)-4;i.save(),i.translate(c,u),i.rotate(a()*6),i.fillStyle=["#31542a","#47702f","#678a3a","#8fa54c"][nn(a()*4)],i.beginPath(),i.ellipse(0,0,5+a()*6,13+a()*10,0,0,7),i.fill(),i.restore()}for(let l=0;l<26;l++)i.fillStyle=a()<.5?"#e6467a":"#ff8f9e",i.beginPath(),i.arc(40+a()*176,o-60-a()*110,6+a()*4,0,7),i.fill()});Zu=Bc(new et({map:n,alphaTest:.45,side:At,roughness:.85}),"uv.y*.5"),Zu.userData.depth=Bc(new Ii({map:n,alphaTest:.45,depthPacking:Fr,side:At}),"uv.y*.5")}function qu(s,e,t,n,i=!0){if(!n.length)return;let r=new Jn(e,t,n.length);return n.forEach((o,a)=>r.setMatrixAt(a,o)),r.castShadow=i,r.receiveShadow=!0,t.userData.depth&&(r.customDepthMaterial=t.userData.depth),r.frustumCulled=!1,s.add(r),r}var Yu=(s,e,t,n=0,i=0,r=0,o=1,a=o,l=o)=>new He().compose(new P(s,e,t),new Ut().setFromEuler(new cn(n,i,r,"YXZ")),new P(o,a,l));function tf(s,e,t,n){L1();let i=[],r=[],o=[],a=9,l=[];for(let[c,u,p=1]of e){let f=6.2*p,d=(n()-.5)*.9*p,m=(n()-.5)*.6*p,v=[];for(let y=0;y<=a;y++){let x=y/a;v.push(new P(c+d*x*x,f*x,u+m*x*x))}let h=new Bo(new Cr(v),a,.17,9),g=h.attributes.position,M=h.attributes.uv;for(let y=0;y<g.count;y++){let x=v[Sm(a,nn(y/10))],b=y/g.count,w=(1.25-.4*b+(b<.1?(.1-b)*6:0))*(.85+.15*p);g.setX(y,x.x+(g.getX(y)-x.x)*w),g.setZ(y,x.z+(g.getZ(y)-x.z)*w),M.setXY(y,M.getY(y)*1,M.getX(y)*f*.55)}h.computeVertexNormals(),l.push(h);let S=c+d,_=u+m,T=24;for(let y=0;y<T;y++){let x=y/T;i.push(Yu(S,f-.05,_,0,y*2.4+n()*.4,.72-x*1.25+(n()-.5)*.16,(.92+n()*.26)*(.8+.2*p)))}for(let y=0;y<5;y++)r.push(Yu(S+.42*Jt(y*1.26),f-.55-n()*.2,_+.42*Et(y*1.26),0,n()*3,0,.1,.24,.1))}for(let c of l){let u=new it(c,bm);u.castShadow=u.receiveShadow=!0,s.add(u)}qu(s,ef,zc,i),qu(s,new un(1,8,6),Tm,r);for(let[c,u,p=1,f=0]of t)for(let d=0;d<3;d++)o.push(Yu(c+(n()-.5)*.2,f+.42*p,u+(n()-.5)*.2,0,d*1.05+n()*.5,0,1.25*p,.9*p,1));qu(s,new En(1,1),Zu,o)}var mm=["#f7ead2","#f1dcb8","#f9f1e2","#eac79c","#f3e2c8","#e8bf92"],nf={};function hs(s,e,t="#ffe8bd",n=1024,i=192){let r=s+e+n;return nf[r]??=(()=>{let o=new et({map:It(n,i,a=>{a.fillStyle=e,a.fillRect(0,0,n,i),a.fillStyle="#0002";for(let l=0;l<n;l+=22)a.fillRect(l,0,8,i);a.strokeStyle="#e8b35c",a.lineWidth=9,a.strokeRect(10,10,n-20,i-20),a.fillStyle=t,a.textAlign="center",a.textBaseline="middle",a.font="bold "+i*.56+"px rim,Arial",a.fillText(s,n/2,i*.52,n-150),a.fillStyle="#e8b35c";for(let l of[52,n-52]){a.beginPath();for(let c=0;c<16;c++){let u=c%2?13:24;a.lineTo(l+u*Jt(c*We/8),i/2+u*Et(c*We/8))}a.fill()}}),roughness:.55,emissive:"#fff",emissiveIntensity:1});return o.emissiveMap=o.map,o.onBeforeCompile=a=>{a.uniforms.uNight=ha,a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
uniform float uNight;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance*=uNight*.75;`)},o})()}function Fi(s,e,t,n,i,r,o={}){let a=o.d||4.6,l=o.col||mm[nn(r()*mm.length)],c=o.adobe?k.adobe:k.plaster,u=qc(),p=e+n/2,f=o.trim||"#fff8ea",d=o.band||["#b4714a","#8d5a45","#c98d57"][nn(r()*3)];s.box(c,p,0,t-a/2,n,i,a,l,0,"#d9b68c"),s.box(c,p,0,t-a/2,n+.1,.55,a+.1,d),s.box(c,p,i-.42,t-a/2,n+.16,.16,a+.16,f);for(let[M,S,_,T]of[[p,t-.09,n,.18],[p,t-a+.09,n,.18],[e+.09,t-a/2,.18,a],[e+n-.09,t-a/2,.18,a]])s.box(c,M,i,S,_,.5,T,l);let m=Oc(3,nn(n/.85));for(let M=0;M<m;M++){let S=e+(M+.5)*n/m;s.box(c,S,i+.5,t-.09,n/m*.56,.24,.18,f),s.box(c,S,i+.74,t-.09,n/m*.26,.16,.18,f)}for(let M of[e+.13,e+n-.13])s.box(c,M,0,t+.04,.26,i+.2,.12,f);let v=(M,S,_,T,y,x=.05)=>{let b=kc(M);s.box(c,S,_-.09,t+x/2,T+.26,y+.2,x+.06,f),s.quad(u,[S-T/2,_,t+x+.035],[S+T/2,_,t+x+.035],[S+T/2,_+y,t+x+.035],[S-T/2,_+y,t+x+.035],"#fff",b)},h=o.shop;if(h){let M=kc(h==="kit"?"kit":"shop");s.box(k.paint,p,0,t+.03,n-.3,2.75,.12,Yr);let S=Oc(1,Math.round((n-1.6)/2.3)),_=(n-1.7-.2*S)/S;for(let b=0;b<S;b++){let w=e+.35+b*(_+.2);s.quad(u,[w,.35,t+.11],[w+_,.35,t+.11],[w+_,2.35,t+.11],[w,2.35,t+.11],"#fff",M)}let T=kc("door"),y=e+n-1.28;s.quad(u,[y,.02,t+.11],[y+1,.02,t+.11],[y+1,2.35,t+.11],[y,2.35,t+.11],"#fff",T);let x=hs(o.sign||"\u0633\u0648\u0642 \u0627\u0644\u0628\u0631\u064A\u0645\u064A",o.bg||"#1b5a60");s.box(k.paint,p,2.72,t+.1,n-.2,.86,.18,Yr),s.quad(x,[e+.2,2.78,t+.2],[e+n-.2,2.78,t+.2],[e+n-.2,3.52,t+.2],[e+.2,3.52,t+.2],"#fff",[0,0,1,1]),wm(s,e+.15,t+.1,n-.3,2.66,o.awn||"#c94f37")}else o.door!==!1&&(v("door",e+n*.28,.02,1.25,2.35,.08),s.box(c,e+n*.28,0,t+.35,1.9,.14,.7,f));let g=Oc(1,nn(i/3.1));for(let M=0;M<g;M++){if(h&&M===0)continue;let S=Oc(1,nn(n/2.1));for(let _=0;_<S;_++){let T=e+(_+.5)*n/S;if(M===0&&!h&&o.door!==!1&&Wr(T-e-n*.28)<1.4)continue;let y=r()<.55?"arch":r()<.6?"lattice":"win";v(y,T,M*3.05+1,1.02,1.5),y==="win"&&r()<.6&&(s.box(k.paint,T+0,M*3.05+.38,t+.25,.86,.52,.34,"#e9e4d8"),s.cyl(k.paint,T-.12,M*3.05+.64,t+.43,.19,.19,.02,"#47515c",{rx:We/2,seg:16}))}}if(r()<.7){let M=e+.9+r()*(n-1.8),S=t-a*.6;for(let[_,T]of[[-.4,-.4],[.4,-.4],[-.4,.4],[.4,.4]])s.box(k.metal,M+_,i,S+T,.06,.9,.06,"#56606a");s.cyl(k.paint,M,i+.9,S,.58,.58,1.05,r()<.5?"#f5f1e6":"#d9c9a7",{seg:18}),s.cyl(k.paint,M,i+1.95,S,.58,.2,.2,"#cfc4ae",{seg:18})}if(r()<.55){let M=e+n-1,S=t-1.3;s.rod(k.metal,[M,i,S],[M,i+1,S],.035,"#8b939a"),s.geo(k.paint,new un(.52,16,6,0,Xr,0,1),M,i+.72,S+.12,{col:"#e4e2da",rx:1.15,ry:.5})}}var D1={};function wm(s,e,t,n,i,r,o=1.05){let a=D1[r]??=new et({map:It(256,64,(p,f,d)=>{for(let m=0;m<8;m++)p.fillStyle=m%2?"#fff1d4":r,p.fillRect(m*32,0,32,d);p.fillStyle="#0003",p.fillRect(0,0,f,5)}),roughness:.9,side:At,vertexColors:!0}),l=n/1.6;s.quad(a,[e,i-.42,t+o],[e+n,i-.42,t+o],[e+n,i,t],[e,i,t],"#fff",[0,.2,l,1]);let c=nn(n/.4);for(let u=0;u<c;u++){let p=e+u*n/c,f=p+n/c;s.quad(a,[p+.02,i-.64,t+o],[f-.02,i-.64,t+o],[f,i-.42,t+o],[p,i-.42,t+o],u%2?"#efe3cc":"#e0d6c4",[u/c*l,0,(u+1)/c*l,.2])}for(let u of[e+.06,e+n-.06])s.rod(k.metal,[u,i-.95,t],[u,i-.42,t+o],.02,"#3b3f47")}function Am(s,e,t,n=0){let i=Jt(n),r=Et(n),o=(a,l)=>[e+a*i+l*r,t-a*r+l*i];for(let a of[-.78,.78]){let[l,c]=o(a,0);s.box(k.metal,l,0,c,.07,.46,.48,"#343c49",n);let[u,p]=o(a,-.22);s.box(k.metal,u,.4,p,.07,.52,.05,"#343c49",n)}for(let a=0;a<4;a++){let[l,c]=o(0,-.2+a*.135);s.box(k.wood,l,.45,c,1.95,.045,.115,"#d28c55",n)}for(let a=0;a<3;a++){let[l,c]=o(0,-.25);s.box(k.wood,l,.58+a*.13,c,1.95,.105,.035,"#c67f49",n)}}function Gc(s,e,t,n=1.5,i=.62,r="#c9774f"){s.box(k.plaster,e,0,t,n,.46,i,r),s.box(k.plaster,e,.42,t,n+.1,.07,i+.1,"#f3dcb0"),s.box(k.sand,e,.44,t,n-.1,.06,i-.1,"#5d3c2b")}function Ju(s,e,t,n=1,i){s.cyl(k.metal,e,0,t,.16,.12,.4,"#2b3644"),s.cyl(k.metal,e,.4,t,.07,.05,4.4,"#2b3644"),s.rod(k.metal,[e,4.75,t],[e+n*.95,5,t],.04,"#2b3644"),s.box(k.metal,e+n*1.05,4.93,t,.62,.1,.26,"#2b3644"),s.box(k.glow,e+n*1.05,4.895,t,.52,.035,.2,"#ffe2a0"),i.push([e+n*1.05,4.85,t])}function N1(s,e,t,n){s.cyl(k.pole,e,0,t,.2,.16,.6,"#33404f"),s.cyl(k.pole,e,.6,t,.11,.07,7.6,"#4a5868");let i=e<0?1:-1,r=t<0?1:-1;s.box(k.pole,e+i*.1,8.1,t,.14,.12,1.7,"#33404f");for(let o of[-.6,0,.6])s.box(k.pole,e+i*.22,7.95,t+o,.3,.42,.46,"#2a3441"),s.box(k.glow,e+i*.38,7.99,t+o,.03,.34,.38,"#fff4d6"),n.push([e+i*.45,8.15,t+o,1.5])}function Vc(s,e,t,n,i){s.box(k.wood,e,0,t,.92,.62,.66,"#b5703f"),s.box(k.wood,e,.62,t,.98,.05,.72,"#dba066");for(let r=0;r<16;r++)s.geo(k.gloss,new un(.085,8,6),e-.36+i()*.72,.7+i()*.05,t-.24+i()*.48,{col:n})}function $u(s,e,t,n){s.cyl(k.metal,e,0,t,.03,.03,2.4,"#dcd6c8");for(let i=0;i<10;i++){let r=i*Xr/10,o=r+Xr/10;s.quad(k.cloth,[e+1.3*Jt(o),2.12,t+1.3*Et(o)],[e+1.3*Jt(r),2.12,t+1.3*Et(r)],[e,2.62,t],[e,2.62,t],i%2?"#fff0d0":n)}}function Ku(s,e,t){s.cyl(k.metal,e,0,t,.24,.05,.05,"#39424d"),s.cyl(k.metal,e,0,t,.035,.035,.72,"#39424d"),s.cyl(k.wood,e,.72,t,.42,.42,.04,"#d99a5c",{seg:22});for(let n of[-1,1]){s.cyl(k.wood,e+n*.72,.4,t+.1,.2,.2,.05,"#a5613a");for(let i=0;i<3;i++)s.rod(k.metal,[e+n*.72+.13*Jt(i*2.1),.4,t+.1+.13*Et(i*2.1)],[e+n*.72+.19*Jt(i*2.1),0,t+.1+.19*Et(i*2.1)],.014,"#39424d")}for(let[n,i]of[[-.14,.05],[.15,-.08]])s.cyl(k.gloss,e+n,.76,t+i,.035,.045,.1,"#fdf6e6",{seg:12}),s.cyl(k.gloss,e+n,.855,t+i,.04,.04,.004,"#9c5a30",{seg:12})}function Qu(s){let e=new pi,t=new Wt,n=new $i;n.moveTo(-2.1,.42),n.lineTo(-2.12,.88),n.quadraticCurveTo(-2,1.02,-1.55,1.06),n.lineTo(-.95,1.52),n.quadraticCurveTo(.1,1.66,.75,1.5),n.lineTo(1.3,1.06),n.quadraticCurveTo(2.05,.98,2.12,.78),n.lineTo(2.12,.42),n.lineTo(-2.1,.42),e.geo(k.gloss,new Ps(n,{depth:1.6,bevelEnabled:!0,bevelSize:.07,bevelThickness:.09,bevelSegments:3}),0,0,-.8,{col:s});for(let i of[-.905,.905]){e.quad(k.gloss,i>0?[-1.28,1.08,i]:[1.02,1.08,i],i>0?[1.02,1.08,i]:[-1.28,1.08,i],i>0?[.66,1.42,i]:[-.86,1.42,i],i>0?[-.86,1.42,i]:[.66,1.42,i],"#182635");for(let r of[-1.32,1.32])e.cyl(k.paint,r,.34-.12,i*.95,.34,.34,.24,"#15181d",{rx:We/2,seg:18}),e.cyl(k.metal,r,.34-.13,i*1,.2,.2,.26,"#c2c8cd",{rx:We/2,seg:12})}e.quad(k.gloss,[1.36,1.1,.72],[1.36,1.1,-.72],[.86,1.5,-.62],[.86,1.5,.62],"#22364a"),e.quad(k.gloss,[-1.62,1.1,-.72],[-1.62,1.1,.72],[-1.06,1.5,.62],[-1.06,1.5,-.62],"#22364a");for(let i of[-.6,.6])e.box(k.glow,2.17,.68,i,.05,.14,.34,"#fff1c4"),e.box(k.glow,-2.15,.74,i,.05,.13,.3,"#ff4030");return e.finish(t),t}function U1(s,e,t,n){let i="#d99d68",r="#e8b885";s.box(k.adobe,e,0,t-1.6,13,4.4,3.2,i);for(let a=0;a<16;a++)s.box(k.adobe,e-6.1+a*.82,4.4,t-.15,.5,.62,.3,r);for(let a of[-6.5,6.5]){s.cyl(k.adobe,e+a,0,t-1,2.35,1.95,6.2,i,{seg:28,uv:[13,6]}),s.cyl(k.adobe,e+a,6.2,t-1,2.1,2.1,.25,r,{seg:28,uv:[13,1]});for(let l=0;l<14;l++){let c=l*Xr/14;s.box(k.adobe,e+a+1.9*Jt(c),6.45,t-1+1.9*Et(c),.5,.62,.32,r,-c+We/2)}for(let l=0;l<5;l++){let c=.35+l*.6;s.box(k.paint,e+a+2.03*Jt(c),4.7,t-1+2.03*Et(c),.16,.75,.16,"#3a2620",-c+We/2)}s.rod(k.metal,[e+a,6.4,t-1],[e+a,9.2,t-1],.04,"#d8d4c8")}let o=kc("door");s.box(k.adobe,e,0,t+.12,3.6,4.1,.35,r),s.quad(qc(),[e-1.15,.02,t+.32],[e+1.15,.02,t+.32],[e+1.15,3.1,t+.32],[e-1.15,3.1,t+.32],"#fff",o);for(let a of[-4,-2.7,2.7,4])s.box(k.paint,e+a,2.4,t+.01,.2,.9,.06,"#3a2620")}var Em=new Ki(.235,.0115,10,44),gm,_m;function Cm(s,e,t){let n=new Wt,i=new pi,r=e?"#123c63":["#1f6f72","#a24a3a","#2f6b50","#3a4a7c","#2b5a88","#6c426a"][t]||"#1f6f72",o=e?"#202b3b":"#33404e";i.box(k.paint,2.55,0,0,1.15,.95,1.05,r),i.box(k.metal,2.55,0,0,1.75,.12,1.3,"#1b2430"),i.box(k.paint,2.55,.5,0,1.16,.1,1.06,"#f2a64e"),i.box(k.paint,2.05,.95,0,.32,1.7,.44,r),i.rod(k.metal,[2.25,.9,0],[2.05,2.75,0],.13,o,14),i.rod(k.metal,[2.05,2.7,0],[.5,3.45,0],.1,o,12),i.rod(k.metal,[2.62,.9,0],[1.7,3.05,0],.055,o);for(let f of[-.42,.42])i.rod(k.metal,[1.1,3.16,0],[.5,3,f],.035,o),i.rod(k.metal,[1.1,3.3,0],[.5,3.8,f],.035,o);i.box(k.metal,.36,3,0,.2,.12,.18,"#d2491f"),i.box(k.paint,.5,2.86,0,.07,.07,1.84,r),i.finish(n);let a=n.children.slice();n.userData.fade=f=>{let d=n.userData.f??1,m=d+(f-d)*.16;if(!(Wr(m-d)<.002)){n.userData.f=m;for(let v of a){let h=v.userData.solid??=v.material,g=v.userData.ghost??=Object.assign(h.clone(),{transparent:!0,depthWrite:!1});g.opacity=m,v.material=m>.97?h:g}}},gm??=new ko({map:It(1024,600,(f,d,m)=>{f.clearRect(0,0,d,m),f.fillStyle="rgba(214,236,242,.30)",f.fillRect(0,0,d,m);let v=f.createLinearGradient(0,0,d,m);v.addColorStop(.2,"#fff0"),v.addColorStop(.3,"#ffffff55"),v.addColorStop(.42,"#fff0"),v.addColorStop(.5,"#ffffff30"),v.addColorStop(.56,"#fff0"),f.fillStyle=v,f.fillRect(0,0,d,m),f.strokeStyle="#fff",f.lineWidth=30,f.strokeRect(15,15,d-30,m-30),f.strokeStyle="#e0532c",f.lineWidth=17,f.strokeRect(d/2-168,m-300,336,254)}),transparent:!0,roughness:.08,metalness:0,side:At,envMapIntensity:1.5,depthWrite:!1});let l=new it(new Un(.035,1.06,1.82),gm);l.position.set(.46,3.43,0),l.castShadow=!0,l.renderOrder=3,n.add(l);for(let[f,d,m,v]of[[2.9,0,.05,1.86],[3.96,0,.05,1.86],[3.43,-.91,1.1,.04],[3.43,.91,1.1,.04]]){let h=new it(new Un(.06,m,v),k1());h.position.set(.46,f,d),n.add(h)}let c=new it(Em,B1());c.rotation.x=We/2,c.scale.setScalar(.98),c.position.set(0,3.05,0),c.castShadow=!0,n.add(c),_m??=[0,1].map(f=>{let d=new et({map:It(512,256,(m,v,h)=>{m.clearRect(0,0,v,h),m.strokeStyle="#fff",m.lineWidth=7,m.lineCap="round";for(let g=-4;g<16;g++)for(let M of[-1,1]){m.beginPath();for(let S=0;S<=16;S++){let _=S/16;m.lineTo((g+.5+M*_*2)*v/12,_*h)}m.stroke()}m.lineWidth=8,m.beginPath(),m.moveTo(0,h-4),m.lineTo(v,h-4),m.stroke()}),alphaTest:.35,side:At,roughness:.9,emissive:"#fff",emissiveIntensity:.08});return d.onBeforeCompile=m=>{m.uniforms.uN=Xc[f],m.uniforms.uT=Ws,m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
uniform float uN,uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float q=1.-uv.y;transformed.xz*=1.-.45*uN*q*(1.-q)*sin(q*6.+uT*14.);transformed.y-=q*uN*.20-uN*uN*.12*q*sin(uT*22.);transformed.x+=q*(.05*uN*sin(uT*17.)+.012*sin(uT*2.));`)},d});let u=new $n(.228,.125,.44,24,8,!0),p=new it(u,_m[s>0?1:0]);return p.position.y=2.825,p.castShadow=!0,p.frustumCulled=!1,n.add(p),n.position.set(s*12.4,0,0),s<0&&(n.rotation.y=We),n}var F1,O1,B1=()=>F1??=new et({color:"#ee4b1c",roughness:.35,metalness:.35}),k1=()=>O1??=new et({color:"#e9edf0",roughness:.4,metalness:.5});function Rm(s,{paint:e,line:t,key:n}){s.strokeStyle=t,s.lineWidth=.06;let i=(r,o,a,l=0,c=Xr)=>{s.beginPath(),s.arc(r,o,a,l,c),s.stroke()};for(let r of[-1,1]){s.save(),s.scale(r,1),s.fillStyle=e,s.fillRect(8.2,-2.45,5.8,4.9),n&&n(s),s.strokeRect(8.2,-2.45,5.8,4.9);for(let a=0;a<4;a++)for(let l of[-1,1])s.beginPath(),s.moveTo(9.25+a*.94,l*2.45),s.lineTo(9.25+a*.94,l*2.72),s.stroke();i(8.2,0,1.8,We/2,We*1.5),s.setLineDash([.3,.26]),i(8.2,0,1.8,-We/2,We/2),s.setLineDash([]),i(12.4,0,1.25,We/2,We*1.5);let o=Math.asin(6.59/6.75);s.beginPath(),s.moveTo(14,6.59),s.lineTo(12.4-6.75*Jt(o),6.59),s.arc(12.4,0,6.75,We-o,We+o),s.lineTo(14,-6.59),s.stroke(),s.restore()}s.strokeRect(-14,-7.5,28,15),s.beginPath(),s.moveTo(0,-7.5),s.lineTo(0,7.5),s.stroke()}function sf(s,e,t){s.fillStyle=t,s.beginPath(),s.arc(0,0,e,0,7),s.fill(),s.strokeStyle="#1b2634",s.lineWidth=e*.055,s.stroke(),s.beginPath(),s.moveTo(-e,0),s.lineTo(e,0),s.moveTo(0,-e),s.lineTo(0,e),s.stroke();for(let n of[-1,1])s.beginPath(),s.arc(n*e*1.35,0,e*.95,n>0?We*.72:-We*.28,n>0?We*1.28:We*.28),s.stroke()}var ju=["\u062D\u0645\u0627\u0633\u0629","\u0633\u0648\u0642 \u0627\u0644\u0628\u0631\u064A\u0645\u064A","\u0627\u0644\u062E\u0636\u0631\u0627\u0621","\u0633\u0627\u062D\u0629 \u0627\u0644\u062E\u0646\u062F\u0642","\u0635\u0639\u0631\u0627\u0621","\u062D\u0627\u0631\u0629 \u0627\u0644\u0642\u0627\u0636\u064A"];function z1(s,{area:e,restored:t},n){let i=t?["#1f7a7e","#b4543f","#2f7a58","#3b4f8c","#2867a3","#70456e"][e]:"#8a9d97",r=t?["#e2653a","#2a7d85","#efa23f","#ee7040","#f0b040","#3f9b90"][e]:"#b98068",o=t?["#154c57","#5e2c2e","#1c4a3c","#26305a","#17406a","#43294a"][e]:"#71817e",a=30.1,l=17.1,c=n/a,u=Math.round(l*c),p=kn(565),f=qr(It(n,u,v=>{v.scale(c,c),v.translate(a/2,l/2),v.fillStyle=o,v.fillRect(-a/2,-l/2,a,l),v.fillStyle=i,v.fillRect(-14,-7.5,28,15),Rm(v,{paint:r,line:"#fff6de",key:h=>{h.save(),h.globalAlpha=.16,h.strokeStyle="#fff",h.lineWidth=.05;for(let g=0;g<6;g++)h.beginPath(),h.arc(14,0,1+g*1.1,We/2,We*1.5),h.stroke();h.restore()}}),v.fillStyle=o,v.beginPath(),v.arc(0,0,1.9,0,7),v.fill(),v.strokeStyle="#fff6de",v.stroke(),v.strokeStyle="#f3b25e",v.lineWidth=.035,v.beginPath(),v.arc(0,0,1.7,0,7),v.stroke(),v.fillStyle="#f6c274",v.beginPath();for(let h=0;h<16;h++){let g=h%2?1.02:1.55;v.lineTo(g*Jt(h*We/8),g*Et(h*We/8))}if(v.fill(),sf(v,.9,r),t){v.fillStyle="#ffe0a0",v.textAlign="center",v.textBaseline="middle",v.save(),v.scale(.01,.01),v.font="bold 62px rim,Arial";for(let h of[-7.98,7.98])v.fillText(ju[e]+"   \u25C6   \u0641\u0648\u0642 \u0627\u0644\u0633\u0644\u0629   \u25C6   "+ju[e],0,h*100);v.restore();for(let h of[-7.98,7.98])for(let g of[-1,1])for(let M=0;M<9;M++){v.strokeStyle=M%3?"#ffffff50":"#ffb95e",v.lineWidth=.08;let S=g*(5.6+M*.85);v.beginPath(),v.moveTo(S,h-.22),v.lineTo(S+g*.22,h),v.lineTo(S,h+.22),v.stroke()}}for(let h=0;h<260;h++)v.strokeStyle=h%2?"#1a13241c":"#ffffff18",v.lineWidth=.012+p()*.02,v.beginPath(),v.arc((h%2?10:-10)+(p()-.5)*8,(p()-.5)*11,.2+p()*.5,p()*6,p()*2+6),v.stroke();for(let h=0;h<40;h++){let g=(p()-.5)*28,M=(p()-.5)*15,S=v.createRadialGradient(g,M,0,g,M,1.5+p()*3);S.addColorStop(0,h%2?"#ffffff12":"#0a102016"),S.addColorStop(1,"#0000"),v.fillStyle=S,v.fillRect(g-5,M-5,10,10)}v.fillStyle="#0e1a2420";for(let h=-15;h<=15;h+=.5)v.fillRect(h,-l/2,.012,l);for(let h=-8.5;h<=8.5;h+=.5)v.fillRect(-a/2,h,a,.012);for(let h=0;h<9e3;h++)v.fillStyle=p()<.5?"#00000014":"#ffffff14",v.fillRect((p()-.5)*a,(p()-.5)*l,.03,.03);if(!t){let h=(g,M,S,_,T)=>{for(let y=0;y<_;y++){let x=.08+p()*.16;S+=(p()-.5)*.95;let b=g+x*Jt(S),w=M+x*Et(S);for(let[A,I]of[[2.2,"#d8d2c030"],[1,"#20262ae0"]])v.strokeStyle=I,v.lineWidth=T*A*(1-y/_*.7),v.beginPath(),v.moveTo(g,M),v.lineTo(b,w),v.stroke();g=b,M=w,_>8&&p()<.14&&h(g,M,S+(p()<.5?-1:1)*(.6+p()*.6),nn(_*.4),T*.6)}};v.lineCap="round";for(let g=0;g<15;g++)h((p()-.5)*27,(p()-.5)*14,p()*6.3,10+nn(p()*16),.022+p()*.016)}if(!t)for(let h=0;h<30;h++){let g=(p()-.5)*28,M=(p()-.5)*15;v.save(),v.translate(g,M),v.scale(1,.6);let S=v.createRadialGradient(0,0,0,0,0,1.2);S.addColorStop(0,"#d9bd9430"),S.addColorStop(1,"#d9bd9400"),v.fillStyle=S,v.scale(2+p()*2,1),v.fillRect(-2,-2,4,4),v.restore()}})),d=Pm(new et({map:f,roughness:.62,envMapIntensity:.9}),"wet"),m=new it(new En(a,l),d);return m.rotation.x=-We/2,m.position.y=.012,m.receiveShadow=!0,s.add(m),Oi.push(d,m.geometry),m}var Yc={value:null},rf={value:0},Zc={value:new he(1,1)};function Pm(s,e){return s.onBeforeCompile=t=>{t.uniforms.uMir=Yc,t.uniforms.uMOn=rf,t.uniforms.uScr=Zc,t.uniforms.uWet=Wc,t.uniforms.uT=Ws,t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uMir;uniform float uMOn,uWet,uT;uniform vec2 uScr;float hh(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}`).replace("#include <roughnessmap_fragment>",e==="wood"?"float roughnessFactor=.24+.10*ns(vMapUv*90.);":"float pud=smoothstep(.46,.60,ns(vMapUv*vec2(11.,7.))*.7+ns(vMapUv*vec2(37.,23.))*.3)*uWet;float roughnessFactor=mix(roughness,.34,uWet);roughnessFactor=mix(roughnessFactor,.05,pud);diffuseColor.rgb*=1.-.38*uWet-.12*pud;").replace("#include <opaque_fragment>",`if(uMOn>.5){vec2 q=gl_FragCoord.xy/uScr;vec3 a=vec3(0.);float w=0.;for(int i=-2;i<=2;i++)for(int j=-1;j<=1;j++){vec2 o=vec2(float(j)*.0016,float(i)*.0032);vec4 t=texture2D(uMir,q+o);a+=t.rgb*t.a;w+=t.a;}w/=15.;a/=15.;float k=${e==="wood"?".40":"(.10+.75*pud)*uWet"};float fr=.35+.65*pow(1.-saturate(dot(normal,normalize(vViewPosition))),2.);outgoingLight=mix(outgoingLight,a/max(w,.001),w*k*fr*1.25);}
  #include <opaque_fragment>`)},s.customProgramCacheKey=()=>"refl"+e,s}function V1(s,e){let i=e/36,r=Math.round(21*i),o=kn(23425),a=qr(It(e,r,u=>{u.scale(i,i),u.translate(36/2,21/2),u.fillStyle="#10304c",u.fillRect(-36/2,-21/2,36,21),u.save(),u.beginPath(),u.rect(-15.4,-8.9,30.8,17.8),u.clip();for(let p=-60;p<60;p++)for(let f=-9+o()*2;f<10;f++){u.fillStyle="hsl("+(28+o()*7)+" "+(52+o()*10)+"% "+(58+o()*13)+"%)",u.fillRect(f*2,p*.152,2,.152),u.fillStyle="#5b301a38",u.fillRect(f*2,p*.152,2,.01),u.fillRect(f*2,p*.152,.012,.152),u.fillStyle="#8a4f2618";for(let d=0;d<3;d++)u.fillRect(f*2+o(),p*.152+o()*.14,.3+o()*.9,.006)}u.restore(),u.fillStyle="#10304c";for(let[p,f,d,m]of[[-15.4,-8.9,30.8,1.4],[-15.4,7.5,30.8,1.4],[-15.4,-8.9,1.4,17.8],[14,-8.9,1.4,17.8]])u.fillRect(p,f,d,m);Rm(u,{paint:"#0e7c7b",line:"#fffaf0"}),u.fillStyle="#10304c",u.beginPath(),u.arc(0,0,1.85,0,7),u.fill(),u.strokeStyle="#fffaf0",u.lineWidth=.06,u.stroke(),u.strokeStyle="#f5a344",u.lineWidth=.05,u.beginPath(),u.arc(0,0,1.62,0,7),u.stroke(),sf(u,1.05,"#ef8a3c"),u.save(),u.scale(.01,.01),u.textAlign="center",u.textBaseline="middle",u.fillStyle="#ffe6b5",u.font="bold 88px rim,Arial",u.fillText("\u062F\u0648\u0631\u064A \u0627\u0644\u062D\u0648\u0627\u064A\u0631    \u25C6    \u0627\u0644\u0628\u0631\u064A\u0645\u064A",0,822),u.font="900 84px Arial",u.fillText("B U R A I M I    H O O P S",0,-820);for(let p of[-1,1])u.save(),u.translate(p*1472,0),u.rotate(-p*We/2),u.font="900 92px Arial",u.fillText("ABOVE THE RIM",0,0),u.restore();u.restore()})),l=Pm(new et({map:a,roughness:.3,envMapIntensity:.5}),"wood"),c=new it(new En(36,21),l);return c.rotation.x=-We/2,c.position.y=.012,c.receiveShadow=!0,s.add(c),Oi.push(l,c.geometry),c}function Im(s){s.traverse(e=>{e.isMesh&&!e.userData.keep&&([ef,Em].includes(e.geometry)||e.geometry.dispose(),e.isInstancedMesh&&e.dispose())}),s.clear();for(let e of Oi)e.dispose();Oi.length=0}function Lm(s,e,t){let n=kn(99+e.area*7),i=new pi,r=[],{area:o,culture:a,restored:l}=e,c={glow:r,cars:[]},u=["#e9c79a","#deb088","#d8c79a","#e2b98a","#d6c6ae","#dcb8a2"][o];i.quad(k.sand,[-90,-.05,60],[90,-.05,60],[90,-.05,-70],[-90,-.05,-70],"#efc794"),i.quad(k.paving,[-18.2,0,11.4],[18.2,0,11.4],[18.2,0,-11.9],[-18.2,0,-11.9],u),i.quad(k.herring,[-34,-.012,-10.2],[42,-.012,-10.2],[42,-.012,-13.2],[-34,-.012,-13.2],"#d9a67c");for(let[h,g,M,S]of[[-60,60,12.6,18.2],[-25,-19.4,-60,60],[19.2,24.6,-60,60]])i.quad(k.asphalt,[h,-.02+(M>0&&h<-50?.004:0),S],[g,-.02+(h<-50?.004:0),S],[g,-.02+(h<-50?.004:0),M],[h,-.02+(h<-50?.004:0),M],"#8c8d94");for(let h=-18;h<19;h++)h%2&&i.box(k.paint,h*2.4,-.03,15.4,1.3,.035,.12,"#f3e7cb");for(let h=-18;h<18;h++)i.box(k.paint,h+.5,0,11.55,.99,.15,.3,h%2?"#f0b23f":"#2c343f"),i.box(k.paint,18.3,0,h*.64+.3,.3,.15,.62,h%2?"#f0b23f":"#2c343f");c.floor=z1(s,e,t);let p=[[0,6.2,4.1,{shop:1,sign:"\u0643\u0631\u0643 \u0627\u0644\u062D\u0627\u0631\u0629",bg:"#1d4d5c",awn:"#d0503a"}],[6.5,6.9,4.4,{shop:1,sign:"\u0628\u0642\u0627\u0644\u0629 \u0627\u0644\u0648\u0627\u062D\u0629",bg:"#1c6a5a",awn:"#2f8d80"}],[13.7,5.4,7.4,o===1?{shop:"kit",sign:"\u0633\u0648\u0642 \u0627\u0644\u0628\u0631\u064A\u0645\u064A",bg:"#7a3038"}:{}]];for(let[h,g,M,S]of p)Fi(i,h,-13.1,g,M,n,S);for(let h=0;h<4;h++)Fi(i,20.5+h*5.8,-13.1,5.6,n()<.5?7.2:4.2,n,o===1?{shop:1,sign:["\u0639\u0637\u0648\u0631 \u0627\u0644\u0648\u0627\u062D\u0629","\u0630\u0647\u0628 \u0627\u0644\u0628\u0631\u064A\u0645\u064A","\u062A\u0648\u0627\u0628\u0644 \u0627\u0644\u0633\u0648\u0642","\u0645\u062E\u0628\u0632 \u0627\u0644\u0641\u062C\u0631"][h],bg:["#6b2f45","#7a5a24","#8a4326","#30505f"][h],awn:["#8e3b58","#c59336","#c25a2e","#3a7f86"][h]}:{});o===3?U1(i,-7.6,-15.4,n):o!==2&&(Fi(i,-6,-13.1,5.6,4.3,n,o===1?{shop:1,sign:"\u0633\u0648\u0642 \u0627\u0644\u0628\u0631\u064A\u0645\u064A",bg:"#8a3b2c"}:{}),i.box(k.plaster,-12.2,0,-12.8,12,1.7,.32,"#f0cf9c"),i.box(k.plaster,-12.2,1.7,-12.8,12.1,.12,.44,"#fff3da"));for(let h=-6;h<9;h++)Fi(i,h*6.2-3,-23-n()*2,6,4.2+n()*5.2,n,{door:!1});for(let h=-5;h<9;h++)Fi(i,h*7.6,-34-n()*4,7.2,5+n()*7,n,{door:!1});let f=new pi;for(let h=0;h<8;h++)Fi(f,h*6.2-26,0,5.9,h<1?3.9:4+n()*4,n,{});let d=new Wt;f.finish(d),d.rotation.y=We/2,d.position.set(-26.5,0,0),d.updateMatrixWorld(),d.children.forEach(h=>h.matrixAutoUpdate=!1),s.add(d),o===3&&i.box(k.adobe,-17.5,0,-12.6,3,1.8,.5,"#d99d68");for(let h=-8;h<9;h+=4)Am(i,h,10.5,We);for(let h of[-10.4,-6,-2,2,6,10.4])Gc(i,h,10.85);let m=[-10.4,-6,-2,2,6,10.4].flatMap(h=>[[h-.4,10.85,.8,.42],[h+.4,10.85,.75,.42]]);for(let[h,g]of[[-15.6,-8.8],[-15.6,9.2],[16.4,-9.2]])N1(i,h,g,r);for(let h of[-9,9])Ju(i,h,-11.1,1,r);for(let h of[-1,1])for(let g=0;g<3;g++){let M=h*(4.2+g*3.6);i.rod(k.metal,[M-1.7,0,-9.2],[M-1.7,1.05,-9.2],.035,"#30404e"),i.rod(k.metal,[M+1.7,0,-9.2],[M+1.7,1.05,-9.2],.035,"#30404e");for(let S of[.35,.7,1.05])i.rod(k.metal,[M-1.7,S,-9.2],[M+1.7,S,-9.2],.022,"#30404e");if(a>=36){let S=[["\u062F\u0648\u0631\u064A \u0627\u0644\u062D\u0648\u0627\u064A\u0631","#c8482f"],["\u0641\u0648\u0642 \u0627\u0644\u0633\u0644\u0629","#15586a"],["\u0643\u0631\u0643 \u0627\u0644\u062D\u0627\u0631\u0629","#8a3a40"]][g];i.quad(hs(S[0],S[1]),[M-1.62,.1,-9.12],[M+1.62,.1,-9.12],[M+1.62,.98,-9.12],[M-1.62,.98,-9.12],"#fff",[0,0,1,1]),i.quad(hs(S[0],S[1]),[M+1.62,.1,-9.16],[M-1.62,.1,-9.16],[M-1.62,.98,-9.16],[M+1.62,.98,-9.16],"#fff",[0,0,1,1])}}for(let h of[1.3,4.9])Ku(i,h,-11.5);$u(i,3.1,-11.4,"#d9603a");for(let h=0;h<5;h++)Vc(i,7.2+h*1.12,-12.3,["#f2703c","#f5b93f","#8fae46","#cc3f33","#e0d04e"][h],n);if(o===1)for(let h=0;h<4;h++){let g=-6.5+h*3;$u(i,-17.1,g,["#c9482f","#2f8d80","#d08a2c","#6b3a6d"][h]),Vc(i,-17.3,g,["#cb4e39","#df9131","#749839","#f9c248"][h],n),Vc(i,-16.5,g,["#f9c248","#749839","#cb4e39","#df9131"][h],n)}if(o===2)for(let h=-14;h<=14;h+=4)Gc(i,h,-10.4,2,.7,"#b98a5a"),m.push([h-.5,-10.4,1,.42],[h+.5,-10.4,1,.42]);if(a>=56){let h=["#fff0cf","#f0753c","#1f9f95"];for(let[g,M]of[[-15,-1],[1,15.2]]){let S=null;for(let _=0;_<=26;_++){let T=_/26,y=g+(M-g)*T,x=4.6-1.1*Et(T*We);S&&(i.rod(k.paint,S,[y,x,-10],.012,"#40332c",4),i.quad(k.cloth,[S[0]+.05,S[1]-.02,-10],[y-.05,x-.02,-10],[(y+S[0])/2,x-.4,-10],[(y+S[0])/2,x-.4,-10],h[_%3])),S=[y,x,-10]}for(let _ of[g,M])i.cyl(k.wood,_,0,-10,.06,.05,4.7,"#8a5a38")}}for(let h=0;h<9;h++)m.push([-16.5+n()*2,-11.5+n()*.6,.9+n()*.5]);let v=[[-16.9,-5,.95],[-11,-11.2,1.05],[-4.6,-11.4,.9],[6.3,-11.9,1.25],[17.2,-6.6,1],[-17.2,5.2,.9],[19,-10.9,1.1],[25.6,-4,1],[25.8,6,.95],[-19,-10.4,1.15]];if(o===2)for(let h=0;h<16;h++)v.push([-17+h*1.15+n(),-13.5-n()*6,.85+n()*.6]);for(let h=0;h<8;h++)v.push([-17+h*5+n(),19.6+n()*1.5,.55]);for(let h=0;h<9;h++)v.push([-30+h*8+n()*3,-20-n()*1.2,1.2+n()*.4]);for(let[h,g]of v.slice(0,6))i.box(k.plaster,h,0,g,1.5,.34,1.5,"#c98058"),i.box(k.plaster,h,.3,g,1.6,.08,1.6,"#f5dcae"),m.push([h,g,.8,.3]);tf(s,v,m,n),i.finish(s);for(let h of[-1,1])s.add(Cm(h,!1,o));for(let h=0;h<3;h++){let g=Qu(["#d9d4c6","#c4472f","#2f6273"][h]);s.add(g),c.cars.push({g,z:h%2?16.8:13.9,v:h%2?-5.4:5.8,o:h*25})}return c}function Dm(s,e,t){let n=kn(311+e.area*13),i=new pi,r=[],{area:o,culture:a}=e,l=["#137973","#bd4937","#408661","#ad6236","#126687","#754556"][o],c=[["\u0628\u064A\u062A \u0633\u0627\u0644\u0645","\u0643\u0631\u0643 \u0627\u0644\u062D\u0627\u0631\u0629"],["\u0645\u062A\u062C\u0631 \u0627\u0644\u0641\u0631\u064A\u0642","\u0631\u0643\u0646 \u0627\u0644\u0634\u0627\u064A"],["\u0645\u062E\u0632\u0646 \u0627\u0644\u062A\u0645\u0631","\u062A\u062F\u0631\u064A\u0628 \u0627\u0644\u062A\u0645\u0631\u064A\u0631"],["\u0645\u0639\u0631\u0636 \u0627\u0644\u062D\u0627\u0631\u0629","\u0645\u0643\u062A\u0628 \u0627\u0644\u0641\u0639\u0627\u0644\u064A\u0627\u062A"],["\u0635\u0627\u0644\u0629 \u0635\u0639\u0631\u0627\u0621","\u0648\u0631\u0634\u0629 \u0627\u0644\u062F\u0631\u0627\u062C\u0627\u062A"],["\u0635\u0641 \u0627\u0644\u0646\u0634\u0627\u0637","\u0627\u0644\u0645\u0643\u062A\u0628\u0629"]][o];i.quad(k.sand,[-90,-.05,60],[90,-.05,60],[90,-.05,-70],[-90,-.05,-70],"#efc794"),i.quad(k.herring,[-46,0,7.7],[46,0,7.7],[46,0,-7.3],[-46,0,-7.3],["#f0d3ae","#e8bd9b","#e6d2a6","#ecc9a0","#ddd2bf","#ead0bb"][o]),i.quad(k.asphalt,[-60,-.02,16],[60,-.02,16],[60,-.02,9.4],[-60,-.02,9.4],"#8c8d94");let u=qr(It(256,64,(_,T,y)=>{_.fillStyle=l,_.fillRect(0,0,T,y);for(let x=0;x<4;x++){let b=x*64+32;_.fillStyle="#ffdf9f",_.beginPath(),_.moveTo(b-26,32),_.lineTo(b,8),_.lineTo(b+26,32),_.lineTo(b,56),_.fill(),_.fillStyle=l,_.beginPath(),_.moveTo(b-13,32),_.lineTo(b,20),_.lineTo(b+13,32),_.lineTo(b,44),_.fill()}_.fillStyle="#fff2d0",_.fillRect(0,0,T,4),_.fillRect(0,y-4,T,4)})),p=new et({map:u,roughness:.45,vertexColors:!0});p.userData.cast=!1,Oi.push(p);for(let _ of[-2.3,2.3])i.quad(p,[-46,.012,_+.24],[46,.012,_+.24],[46,.012,_-.24],[-46,.012,_-.24],"#fff",[0,0,48,1]);let f=qr(It(1024,1024,(_,T)=>{_.translate(T/2,T/2),_.fillStyle=l,_.beginPath(),_.arc(0,0,506,0,7),_.fill();for(let[y,x,b]of[[496,14,"#ffdf9f"],[440,5,"#fff2d0"],[300,5,"#ffdf9f"]])_.strokeStyle=b,_.lineWidth=x,_.beginPath(),_.arc(0,0,y,0,7),_.stroke();for(let y=0;y<24;y++)_.save(),_.rotate(y*Xr/24),_.fillStyle=y%2?"#ffdf9f":"#e88c4a",_.beginPath(),_.moveTo(0,-432),_.lineTo(34,-370),_.lineTo(0,-308),_.lineTo(-34,-370),_.fill(),_.restore();_.fillStyle="#fff3d2",_.textAlign="center",_.textBaseline="middle",_.font="bold 74px rim,Arial",_.fillText("\u0627\u0644\u0628\u0631\u064A\u0645\u064A",0,-100),_.font="bold 128px rim,Arial",_.fillText(ju[o],0,45,520)})),d=new et({map:f,roughness:.5,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-2}),m=new it(new Ar(2.4,64),d);m.rotation.x=-We/2,m.position.y=.02,m.receiveShadow=!0,s.add(m),Oi.push(d);let v=qc(),h=-7.2;[-8,7].forEach((_,T)=>{let y=o===1&&!T,x=o===0&&!T,b=["#1a5d63","#7d352c"][T],w=11.4,A=_-w/2,I=[["#f8ecd6","#efc894"],["#f0d2a6","#f6e8cf"],["#f4e4c0","#e9c795"],["#e4b27d","#f3d9ae"],["#efe6d8","#dfcbb0"],["#f5e2cf","#e8c0a0"]][o][T],D=5.4+T*.9;i.box(o===3?k.adobe:k.plaster,_,0,h-2.6,w,D,5.2,I),i.box(k.plaster,_,0,h-2.6,w+.12,.6,5.32,"#b87850"),i.box(k.plaster,_,D-.6,h-2.6,w+.2,.16,5.4,"#fff7e6");for(let O=0;O<13;O++){let z=A+(O+.5)*w/13;i.box(k.plaster,z,D,h-.12,.52,.42,.24,"#fff7e6"),i.box(k.plaster,z,D+.42,h-.12,.26,.2,.24,"#fff7e6")}for(let O of[-w/2+.2,-1.75,1.75,w/2-.2])i.box(k.plaster,_+O,0,h+.1,.36,D-.6,.24,"#fff7e6");let L=new $i;L.moveTo(-1.55,0),L.lineTo(-1.55,2.3),L.absarc(0,2.3,1.55,We,0,!0),L.lineTo(1.55,0),L.lineTo(1.12,0),L.lineTo(1.12,2.2),L.absarc(0,2.2,1.12,0,We,!1),L.lineTo(-1.12,0),i.geo(k.plaster,new Ps(L,{depth:.4,bevelEnabled:!1,curveSegments:20}),_,0,h,{col:"#ffe9c0"}),i.quad(v,[_-1.12,.02,h+.06],[_+1.12,.02,h+.06],[_+1.12,2.3,h+.06],[_-1.12,2.3,h+.06],"#fff",cs.door);let F=new Ar(1.12,20,0,We),V=F.attributes.uv;for(let O=0;O<V.count;O++)V.setXY(O,.75+V.getX(O)*.25,V.getY(O)*.5);i.geo(v,F,_,2.25,h+.06),i.box(k.plaster,_,0,h+.55,3.2,.12,.9,"#f1d3a0"),Nm(i,c[T],b,_,D-1.55,h+.2,4.6,.95);for(let O of[-1,1]){let z=_+O*3.65;i.box(k.plaster,z,.55,h+.05,3.1,2.35,.22,"#fff7e6"),i.quad(v,[z-1.4,.7,h+.18],[z+1.4,.7,h+.18],[z+1.4,2.6,h+.18],[z-1.4,2.6,h+.18],"#fff",x?cs.arch.map((G,q)=>G):y||o===4?cs.kit:cs.shop),wm(i,z-1.65,h+.16,3.3,3.25,T?"#c94f37":l,1),Gc(i,z,h+.62,2.7,.55),i.rod(k.metal,[z+1.75*O,3,h],[z+1.75*O,3,h+.5],.02,Yr),i.geo(k.glow,new un(.15,12,10),z+1.75*O,2.78,h+.5,{col:"#ffc66b",s:[1,1.4,1]}),r.push([z+1.75*O,2.78,h+.5,.6])}if(D>5)for(let O of[-3.65,3.65])i.quad(v,[_+O-.55,3.55,h+.02],[_+O+.55,3.55,h+.02],[_+O+.55,4.75,h+.02],[_+O-.55,4.75,h+.02],"#fff",cs.lattice)});for(let[_,T,y]of[[-31.8,5.6,4.4],[-25.8,5.6,7.2],[-19.9,6,4.2],[-2.2,3.4,4],[12.9,6.2,7.1],[19.3,5.8,4.3],[25.3,6,6.8]])Fi(i,_,h,T,y,n);for(let _=-6;_<8;_++)Fi(i,_*6.4-3,-15-n()*2,6.1,6+n()*5,n,{door:!1});for(let _=-5;_<8;_++)Fi(i,_*7.8,-27-n()*4,7.2,7+n()*7,n,{door:!1});for(let _ of[-13.4,-1.4,13.4])Ju(i,_,-6.2,1,r);for(let _ of[-11,0,11])Ju(i,_,7.5,1,r);for(let _=-12;_<=12;_+=6)Am(i,_,7.35,We);let g=[];for(let _=-15;_<=15;_+=6)Gc(i,_,7.55,2.2),g.push([_-.6,7.55,.85,.42],[_+.6,7.55,.85,.42]);for(let _ of[-8,7])for(let T of[-1,1])for(let y of[-.8,0,.8])g.push([_+T*3.65+y,h+.62,.7,.42]);i.box(k.plaster,0,0,8.4,92,.55,.3,"#eac08c"),i.box(k.plaster,0,.55,8.4,92,.08,.4,"#fff1d6"),Ku(i,2.4,-5.6),Ku(i,11.9,-5.2),$u(i,11.9,-5.6,"#c94f37");for(let _=0;_<4;_++)Vc(i,-3.6+_*1.05,-6.55,["#7c3b20","#a8622d","#f2b03e","#8fae46"][_],n);if(a>=16){for(let _=-10;_<11;_++)if(i.rod(k.paint,[_*4.4-2.2,5.5,-6.9],[_*4.4,5.2,8.2],.01,"#40332c",4),a>=16)for(let T=1;T<9;T++){let y=T/9;i.quad(k.cloth,[_*4.4-2.2+2.2*y,5.5-.3*y-.5*Et(y*We),-6.9+15.1*y-.17],[_*4.4-2.2+2.2*y,5.5-.3*y-.5*Et(y*We),-6.9+15.1*y+.17],[_*4.4-2.2+2.2*y,5.1-.3*y-.5*Et(y*We),-6.9+15.1*y],[_*4.4-2.2+2.2*y,5.1-.3*y-.5*Et(y*We),-6.9+15.1*y],["#fff0cf","#f0753c","#1f9f95"][T%3])}}let M=[[-14.2,-5.4,.95],[-2.9,-5.5,.8],[3.1,-6.3,1.1],[14.6,-5.5,1],[-20,6,.8],[19.4,6.4,.85]];for(let _=0;_<12;_++)M.push([-34+_*6.4+n()*2,17.5+n()*2,.5]);for(let _=0;_<8;_++)M.push([-28+_*8+n()*2,-13.2,1.35+n()*.3]);if(o===2)for(let _=0;_<9;_++)M.push([-30+_*7+n()*3,-13.6,1.2+n()*.5]);for(let[_,T]of M.slice(0,6))i.cyl(k.plaster,_,0,T,.85,.85,.38,"#c98058",{seg:20}),i.cyl(k.plaster,_,.36,T,.92,.92,.07,"#f5dcae",{seg:20}),g.push([_,T,.8,.34]);if(o===4){let _=Qu("#c4472f");_.position.set(17,0,-4.6),_.rotation.y=.3,s.add(_)}tf(s,M,g,n),i.finish(s);let S=[];for(let _=0;_<2;_++){let T=Qu(["#e4dfd2","#2f6273"][_]);s.add(T),S.push({g:T,z:_?14.4:11.2,v:_?-5:5.6,o:_*30})}return{glow:r,cars:S}}function Nm(s,e,t,n,i,r,o,a){s.box(k.wood,n,i-.05,r-.03,o+.16,a+.1,.12,"#6b4029"),s.quad(hs(e,t),[n-o/2,i,r+.05],[n+o/2,i,r+.05],[n+o/2,i+a,r+.05],[n-o/2,i+a,r+.05],"#fff",[0,0,1,1])}function Um(s,e,t){let n=new pi,i=[],r=kn(9),o={glow:[],cars:[],seats:i,floor:V1(s,t)};n.box(k.paint,0,-.6,0,90,.58,70,"#0d1c2e");let a=["#14707a","#0f4a68","#d9683a","#205a80"],l=11,c=(f,d,m)=>{let v=Jt(f),h=Et(f),g=(_,T)=>[_*v+T*h,-_*h+T*v];for(let _=0;_<l;_++){let T=m+_*.88,y=.35+_*.46,[x,b]=g(0,-T);n.box(k.paint,x,-.05,b,d+_*1.2,y+.05,.9,"#28384d",f);let w=nn((d+_*1.2)/.62);for(let A=0;A<w;A++){let I=(A-(w-1)/2)*.62;if(Wr(Wr(I)-d*.24)<.6)continue;let[D,L]=g(I,-T),F=a[(nn((I+40)/6.4)+(_>>2))%4];n.box(k.paint,D,y,L,.5,.38,.42,F,f);let[V,O]=g(I,-T-.24);n.box(k.paint,V,y+.3,O,.5,.5,.07,F,f),_>0&&i.push([D,y+0,L,f])}}let[M,S]=g(0,-m-l*.88-.6);n.box(k.paint,M,0,S,d+16,16,.6,"#16253a",f);for(let _=-3;_<=3;_++){let[T,y]=g(_*d/6.4,-m-l*.88-.25),x=[["\u062D\u0645\u0627\u0633\u0629","#1f7a7e"],["\u0633\u0648\u0642 \u0627\u0644\u0628\u0631\u064A\u0645\u064A","#b4543f"],["\u0627\u0644\u062E\u0636\u0631\u0627\u0621","#2f7a58"],["\u0633\u0627\u062D\u0629 \u0627\u0644\u062E\u0646\u062F\u0642","#3b4f8c"],["\u0635\u0639\u0631\u0627\u0621","#2867a3"],["\u062D\u0627\u0631\u0629 \u0627\u0644\u0642\u0627\u0636\u064A","#70456e"],["\u0627\u0644\u0628\u0631\u064A\u0645\u064A","#c98d2f"]][_+3],b=(w,A)=>[T+w*v,A,y-w*h];n.quad(hs(x[0],x[1],"#fff3d4",512,384),b(-1.5,8.3),b(1.5,8.3),b(1.5,10.5),b(-1.5,10.5),"#fff",[0,0,1,1])}};c(0,33,11.6),c(We/2,19,17.6),c(-We/2,19,17.6);let u=qr(It(2048,128,(f,d,m)=>{f.fillStyle="#071426",f.fillRect(0,0,d,m);let v=f.createLinearGradient(0,0,d,0);v.addColorStop(0,"#0c5a63"),v.addColorStop(.5,"#12304f"),v.addColorStop(1,"#0c5a63"),f.fillStyle=v,f.fillRect(0,10,d,m-20),f.textBaseline="middle",f.fillStyle="#8dfbe6",f.font="bold 80px rim,Arial",f.fillText("\u0641\u0648\u0642 \u0627\u0644\u0633\u0644\u0629",60,66),f.fillStyle="#ffb25e",f.font="italic 900 74px Arial",f.fillText("ABOVE THE RIM",440,68),f.fillStyle="#fff2cf",f.font="bold 78px rim,Arial",f.fillText("\u062F\u0648\u0631\u064A \u0627\u0644\u062D\u0648\u0627\u064A\u0631",1180,66),f.fillStyle="#8dfbe6",f.font="italic 900 74px Arial",f.fillText("BURAIMI",1660,68)})),p=new _n({map:u,vertexColors:!0});p.userData.cast=!1,Oi.push(p),o.led=u;for(let f=-1;f<=1;f++)n.box(k.paint,f*10.3,0,-9.95,10.1,1.02,.22,"#0a1626"),n.quad(p,[f*10.3-5,.08,-9.83],[f*10.3+5,.08,-9.83],[f*10.3+5,.96,-9.83],[f*10.3-5,.96,-9.83],"#d8d8d8",[0,0,1,1]);for(let f of[-1,1]){n.box(k.paint,f*16.6,0,0,.22,1.02,12,"#0a1626");let d=[f*16.48,.08,f*5.9],m=[f*16.48,.08,-f*5.9];n.quad(p,(f>0,m),d,[d[0],.96,d[2]],[m[0],.96,m[2]],"#d8d8d8",[0,0,1.2,1])}n.box(k.wood,0,0,-9.05,5.2,.78,.62,"#8a5636"),n.quad(hs("\u0637\u0627\u0648\u0644\u0629 \u0627\u0644\u062A\u062D\u0643\u064A\u0645","#103a58"),[-2.5,.06,-8.72],[2.5,.06,-8.72],[2.5,.7,-8.72],[-2.5,.7,-8.72],"#fff",[0,0,1,1]);for(let f of[-1,1])for(let d=0;d<7;d++){let m=f*(4+d*.75);n.box(k.paint,m,.42,-9.05,.56,.07,.5,f<0?"#13878a":"#b5423c"),n.box(k.paint,m,.5,-9.28,.56,.5,.06,f<0?"#13878a":"#b5423c");for(let v of[-.22,.22])n.rod(k.metal,[m+v,0,-8.85],[m+v,.44,-8.85],.016,"#c9ced2",5)}for(let f of[-9,9])n.box(k.paint,f,7.2,-20.2,9.4,4.3,.5,"#0b1626"),n.quad(p,[f-4.5,7.35,-19.9],[f+4.5,7.35,-19.9],[f+4.5,8.1,-19.9],[f-4.5,8.1,-19.9],"#fff",[0,0,.62,1]),n.quad(hs("\u0627\u0644\u0628\u0631\u064A\u0645\u064A  \u25C6  \u0627\u0644\u062D\u0648\u0627\u064A\u0631","#0e4f5c","#8dfbe6",1024,340),[f-4.5,8.2,-19.9],[f+4.5,8.2,-19.9],[f+4.5,11.3,-19.9],[f-4.5,11.3,-19.9],"#fff",[0,0,1,1]);n.finish(s);for(let f of[-1,1])s.add(Cm(f,!0,0));return o}var xm=[["\u0645\u062C\u0644\u0633 \u0627\u0644\u0628\u064A\u062A","#f3dcb4","#d9a673","#8f2f38","#efad52"],["\u0643\u0631\u0643 \u0627\u0644\u062D\u0627\u0631\u0629","#8fbfae","#d6b88c","#1b5a60","#ffb94d"],["\u0641\u0646\u0627\u064A\u0644 \u0627\u0644\u0641\u0631\u064A\u0642","#dbe5da","#b9c3c6","#193956","#ff6c3d"],["\u0634\u0627\u064A \u0639\u0644\u0649 \u0627\u0644\u062C\u0645\u0631","#f0cda2","#c98a5e","#863c35","#f6bc51"],["\u062A\u0645\u0648\u0631 \u0627\u0644\u0648\u0627\u062D\u0629","#e8cd90","#c39a68","#355f48","#b8cc68"],["\u0645\u0631\u0643\u0632 \u0627\u0644\u062A\u062F\u0631\u064A\u0628","#bcd0d4","#7c97a6","#1b4d69","#f4ac40"],["\u062D\u0635\u0646 \u0627\u0644\u062E\u0646\u062F\u0642","#eab87f","#cb925f","#72393a","#feb550"],["\u062F\u0648\u0631\u064A \u0627\u0644\u062D\u0648\u0627\u064A\u0631","#c8e0d6","#8bab9f","#1d524e","#e6af49"],["\u0635\u0627\u0644\u0629 \u0627\u0644\u0644\u064A\u0627\u0642\u0629","#b9c4d2","#6d7a92","#282d4a","#fa7750"],["\u062F\u0631\u0627\u062C\u0627\u062A \u0627\u0644\u0628\u0631\u064A\u0645\u064A","#e0cfb0","#a88468","#3d4651","#fba746"],["\u0641\u0635\u0644 \u0627\u0644\u0631\u064A\u0627\u0636\u0629","#efe6cb","#b3c6b2","#275d53","#cd8d37"],["\u0645\u0643\u062A\u0628\u0629 \u0627\u0644\u062D\u0627\u0631\u0629","#c0d8cb","#8aa49f","#5a3134","#ffbf64"]];function Fm(s,e){let t=e.room||0,[n,i,r,o,a]=xm[t]||xm[0],l=new pi,c=kn(40+t),u=qc(),p=[],f=[5,8].includes(t);l.box(k.paint,0,-.5,0,60,.1,60,"#13202f"),l.box(f?k.paint:k.plank,.1,-.25,-.1,13.6,.25,9.9,f?"#7d8a94":t===1||t===3?"#b98a62":"#c99a68",0,f?"#97a3ab":void 0),l.box(k.wood,.1,-.42,-.1,13.9,.2,10.2,"#6b4029"),l.box(t===6?k.adobe:k.plaster,.1,0,-5.12,13.8,3.7,.24,i),l.box(t===6?k.adobe:k.plaster,-6.82,0,-.1,.24,3.7,10,i);for(let[_,T,y]of[[0,.22,"#6b4029"],[1.02,.09,a],[3.52,.18,o]])l.box(k.wood,.1,_,-4.97,13.6,T,.08,y),l.box(k.wood,-6.68,_,-.1,.08,T,9.8,y);for(let _=0;_<3;_++){let T=-3.2+_*3;l.box(k.wood,-6.69,1.12,T,.14,1.96,1.75,"#7a4a30"),l.quad(u,[-6.6,1.2,T+.78],[-6.6,1.2,T-.78],[-6.6,3,T-.78],[-6.6,3,T+.78],"#fff",cs.arch);for(let y of[-1,1])for(let x=0;x<3;x++)l.box(k.cloth,-6.52+.03*(x%2),.95,T+y*(.92+x*.09),.05,2.2,.1,x%2?o:a)}Nm(l,n,o,0,2.72,-4.93,3.6,.68);for(let _ of[-4.1,4.1])l.rod(k.metal,[_,3.7,-3.6],[_,3,-3.6],.012,Yr,5),l.geo(k.metal,new wo(.34,.3,20,1,!0),_,2.98,-3.6,{col:"#c8893d"}),l.geo(k.glow,new un(.12,12,10),_,2.84,-3.6,{col:"#ffcf7a"}),p.push([_,2.8,-3.6,.9]);let d=qr(It(1024,672,(_,T,y)=>{if(_.fillStyle=o,_.fillRect(0,0,T,y),f){_.strokeStyle="#fff3d8",_.lineWidth=10,_.strokeRect(20,20,T-40,y-40),_.beginPath(),_.moveTo(T/2,20),_.lineTo(T/2,y-20),_.stroke(),_.beginPath(),_.arc(T/2,y/2,130,0,7),_.stroke(),_.save(),_.translate(T/2,y/2),sf(_,84,"#ea7a3c"),_.restore();return}for(let[b,w,A]of[[14,12,a],[34,5,"#fff0cf"],[86,7,a]])_.strokeStyle=A,_.lineWidth=w,_.strokeRect(b,b,T-2*b,y-2*b);let x=(b,w,A,I)=>{_.fillStyle=I,_.beginPath();for(let D=0;D<16;D++){let L=D%2?A*.55:A;_.lineTo(b+L*Jt(D*We/8),w+L*Et(D*We/8))}_.fill()};for(let b=62;b<T-40;b+=36)for(let w of[60,y-60])x(b,w,13,(b/36|0)%2?"#fff0cf":a);for(let b=62;b<y-40;b+=36)for(let w of[60,T-60])x(w,b,13,(b/36|0)%2?"#fff0cf":a);for(let b=0;b<3;b++){let w=T*(.25+.25*b);x(w,y/2,132,a),x(w,y/2,116,"#1b2738"),x(w,y/2,84,"#fff0cf"),x(w,y/2,62,o),x(w,y/2,34,a)}for(let b=130;b<T-100;b+=48)for(let w=130;w<y-100;w+=48)Wr(w-y/2)>130&&x(b,w,12,"#ffffff30");for(let b=0;b<9e3;b++)_.fillStyle=b%2?"#0000000e":"#ffffff0c",_.fillRect(c()*T,c()*y,3,2)})),m=new et({map:d,roughness:f?.35:.97}),v=new it(new Un(8.6,.03,5.6),m);v.position.y=.012,v.receiveShadow=!0,s.add(v),Oi.push(m);let h=["#af453e","#efad52","#236176","#338b85","#fff0cc","#c06749","#81c5ae"],g=()=>h[nn(c()*7)];for(let _=0;_<6;_++){let T=-3.9+_*1.3;if(T>3.4)break;l.box(k.wood,-6.15,0,T,.86,.24,1.24,"#7a4a30"),l.box(k.cloth,-6.13,.24,T,.84,.2,1.22,o),l.box(k.cloth,-6.5,.44,T,.18,.52,1.2,a),l.box(k.cloth,-6.36,.46,T,.14,.36,.5,_%2?"#fff0cf":o)}let M=(_,T,y)=>{l.box(k.wood,_,0,-4.8,T,2.5,.06,"#6b4029");for(let x of[-T/2,T/2])l.box(k.wood,_+x,0,-4.62,.07,2.5,.42,"#7d4c31");for(let x=0;x<4;x++){let b=.1+x*.62;l.box(k.wood,_,b,-4.62,T,.05,.42,"#8f5a3a"),y(b+.05,x)}},S=(_,T)=>{l.box(k.wood,_,0,-4.25,T,.88,.75,"#8a5636");for(let y=0;y<nn(T/.8);y++)l.box(k.wood,_-T/2+.45+y*.8,.14,-3.86,.62,.6,.03,o);l.box(k.gloss,_,.88,-4.22,T+.12,.06,.88,"#f0dcb8")};for(let _=0;_<3;_++){let T=-4+_*4;if(t===0){for(let x=0;x<4;x++){let b=T-1.35+x*.9;l.box(k.wood,b,0,-4.45,.88,.24,.8,"#7a4a30"),l.box(k.cloth,b,.24,-4.42,.86,.2,.78,o),l.box(k.cloth,b,.44,-4.8,.84,.5,.16,a),l.box(k.cloth,b,.46,-4.66,.46,.34,.14,x%2?"#fff0cf":o,.1)}let y=["\u0627\u0644\u0648\u0627\u062D\u0629","\u0627\u0644\u0628\u0631\u064A\u0645\u064A","\u0627\u0644\u062E\u0646\u062F\u0642"][_];_!==1&&vm(l,T,1.35,y,_)}else if(t===1||t===3)if(_===1){S(T,3.7);for(let y=0;y<3;y++)l.cyl(k.gloss,T-1.2+y*.6,.94,-4.2,.16,.12,.26,["#c8893d","#d9d4c8","#b4632e"][y],{seg:18}),l.geo(k.gloss,new un(.13,14,10),T-1.2+y*.6,1.24,-4.2,{col:["#c8893d","#d9d4c8","#b4632e"][y]}),l.rod(k.gloss,[T-1.08+y*.6,1.08,-4.1],[T-.92+y*.6,1.26,-4],.018,"#c8893d",6);for(let y=0;y<8;y++)l.cyl(k.gloss,T+.6+y%4*.18,.94,-4.35+nn(y/4)*.2,.045,.06,.11,"#fdf6e6",{seg:12})}else M(T,3.4,y=>{for(let x=0;x<11;x++){let b=g();c()<.6?l.cyl(k.gloss,T-1.45+x*.29,y,-4.6,.09,.09,.24+c()*.14,b,{seg:12}):l.box(k.paint,T-1.45+x*.29,y,-4.6,.2,.3+c()*.1,.22,b)}});else if(t===2){l.rod(k.metal,[T-1.7,2.35,-4.55],[T+1.7,2.35,-4.55],.025,"#c9ced2");for(let y=0;y<5;y++)W1(l,T-1.35+y*.68,1.95,-4.55,h[(y+_)%7],[7,11,23,8,4,3,10][(y+_*2)%7]);l.box(k.wood,T,0,-4.4,3.4,.5,.6,"#8a5636");for(let y=0;y<5;y++)l.box(k.cloth,T-1.3+y*.65,.5,-4.4,.5,.12+c()*.16,.42,g())}else if(t===4)M(T,3.4,(y,x)=>{for(let b=0;b<5;b++){let w=T-1.3+b*.65;l.cyl(k.wood,w,y,-4.6,.2,.26,.2,"#c08a55",{seg:14});for(let A=0;A<7;A++)l.geo(k.gloss,new un(.055,7,5),w+(c()-.5)*.3,y+.23,-4.6+(c()-.5)*.26,{col:["#6b2f1b","#a45a26","#3d1d14","#d39a3a"][(b+x)%4],s:[1.3,.8,.8]})}});else if(t===11||t===10&&_!==1)M(T,3.4,y=>{for(let x=-1.6;x<1.5;){let b=.05+c()*.07,w=.32+c()*.18;l.box(k.paint,T+x,y,-4.62,b,w,.28,g()),x+=b+.012}});else if(t===5||t===8){l.box(k.metal,T,.1,-4.5,3.2,.06,.5,"#2c3645"),l.box(k.metal,T,.75,-4.5,3.2,.06,.5,"#2c3645");for(let y of[-1.6,1.6])l.box(k.metal,T+y,0,-4.5,.08,1.1,.5,"#2c3645");for(let y=0;y<2;y++)for(let x=0;x<6;x++)if(t===5)l.geo(k.paint,new un(.12,14,10),T-1.3+x*.52,.28+y*.65,-4.5,{col:"#e0702f"});else{l.rod(k.metal,[T-1.4+x*.52,.27+y*.65,-4.66],[T-1.4+x*.52,.27+y*.65,-4.34],.02,"#cfd4d8",6);for(let b of[-.13,.13])l.cyl(k.paint,T-1.4+x*.52,.27+y*.65-.04,-4.5+b,.1,.1,.08,"#1d232c",{rx:We/2,seg:12})}if(t===8){l.box(k.wood,T,1.3,-4.95,3.4,1.75,.05,"#6b4029");let y=new it(new En(3.2,1.6),H1());y.position.set(T,2.18,-4.9),y.userData.keep=1,s.add(y)}else vm(l,T,1.5,["01","02","03"][_],_)}else if(t===9)ym(l,T,-4.3,h[_*2]),ym(l,T,-4.86,h[_+1],1.35);else{l.box(k.wood,T,1.15,-4.94,3.4,1.5,.06,"#7a4a30"),l.quad(hs(["\u0627\u0644\u062F\u0641\u0627\u0639","\u062E\u0637\u0629 \u0627\u0644\u0644\u0639\u0628","\u0627\u0644\u0647\u062C\u0648\u0645"][_],t===7?"#a8713f":"#234f47","#fff3d4",1024,448),[T-1.6,1.22,-4.9],[T+1.6,1.22,-4.9],[T+1.6,2.58,-4.9],[T-1.6,2.58,-4.9],"#fff",[0,0,1,1]),S(T,3.3);for(let y=0;y<4;y++)l.box(k.paint,T-1.2+y*.7,.94,-4.2,.34,.04+c()*.16,.26,g(),c()*.6)}}for(let[_,T]of[[-6.1,3.9],[6.4,-4.3]])l.cyl(k.plaster,_,0,T,.24,.34,.5,"#c96f45",{seg:18}),l.cyl(k.plaster,_,.46,T,.36,.36,.07,"#f0c98c",{seg:18});if(tf(s,[],[[-6.1,3.9,1.3,.5],[6.4,-4.3,1.3,.5]],c),l.box(k.cloth,0,0,4.1,1.9,.03,.95,"#1b2f45"),l.box(k.wood,0,-.42,5.2,2.3,.18,.7,"#8a5636"),[0,1,3].includes(t)){l.cyl(k.wood,2.9,0,1.7,.5,.62,.34,"#7a4a30",{seg:24}),l.cyl(k.gloss,2.9,.34,1.7,.5,.5,.03,"#c8893d",{seg:24}),l.cyl(k.gloss,2.9,.37,1.7,.09,.05,.26,"#d6a14c");for(let _=0;_<4;_++)l.cyl(k.gloss,2.9+.28*Jt(_*1.6),.37,1.7+.28*Et(_*1.6),.03,.045,.07,"#fdf6e6",{seg:10})}return l.finish(s),{glow:p,cars:[]}}var G1,H1=()=>G1??=new et({color:"#b9cbd4",roughness:.05,metalness:.95});function vm(s,e,t,n,i){s.box(k.wood,e,t,-4.94,2.5,1.25,.07,"#6b4029");let r=nf["pic"+n]??=new et({map:It(512,256,(o,a,l)=>{let c=o.createLinearGradient(0,0,0,l);c.addColorStop(0,"#5aa6b8"),c.addColorStop(.65,"#ffd493"),o.fillStyle=c,o.fillRect(0,0,a,l),o.fillStyle="#fff3c4",o.beginPath(),o.arc(a*.7,l*.42,26,0,7),o.fill();for(let[u,p]of[[.5,"#b8745a"],[.66,"#8d4d49"]]){o.fillStyle=p,o.beginPath(),o.moveTo(0,l);for(let f=0;f<=16;f++)o.lineTo(f*a/16,l*(u+.12*Et(f*1.7+u*9+i)));o.lineTo(a,l),o.fill()}o.fillStyle="#3c2b2c";for(let u=0;u<14;u++)o.fillRect(u*38,l*.82-u*37%30,32,l);o.fillStyle="#fff3d4",o.font="bold 46px rim,Arial",o.textAlign="center",o.fillText(n,a/2,l*.95)}),roughness:.6});s.quad(r,[e-1.16,t+.08,-4.9],[e+1.16,t+.08,-4.9],[e+1.16,t+1.17,-4.9],[e-1.16,t+1.17,-4.9],"#fff",[0,0,1,1])}function W1(s,e,t,n,i,r){let o=new $i;o.moveTo(-.1,.3),o.lineTo(-.2,.26),o.lineTo(-.17,.1),o.lineTo(-.24,0),o.lineTo(-.23,-.42),o.lineTo(.23,-.42),o.lineTo(.24,0),o.lineTo(.17,.1),o.lineTo(.2,.26),o.lineTo(.1,.3),o.quadraticCurveTo(0,.14,-.1,.3),s.geo(k.cloth,new Ps(o,{depth:.07,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:2}),e,t,n,{col:i});let a="n"+r,l=nf[a]??=new et({map:It(128,128,c=>{c.clearRect(0,0,128,128),c.fillStyle="#fff",c.strokeStyle="#13243a",c.lineWidth=10,c.font="900 92px Arial",c.textAlign="center",c.textBaseline="middle",c.strokeText(r,64,68),c.fillText(r,64,68)}),transparent:!0,roughness:.8});s.quad(l,[e-.15,t-.24,n+.1],[e+.15,t-.24,n+.1],[e+.15,t+.06,n+.1],[e-.15,t+.06,n+.1],"#fff",[0,0,1,1]),s.rod(k.metal,[e,t+.28,n+.03],[e,t+.4,n],.008,"#c9ced2",4)}function ym(s,e,t,n,i=0){for(let o of[-.52,.52]){s.geo(k.paint,new Ki(.33,.022,8,30),e+o,i+.35,t,{col:"#1a1f27"});for(let a=0;a<6;a++){let l=a*We/6;s.rod(k.metal,[e+o-.31*Jt(l),i+.35-.31*Et(l),t],[e+o+.31*Jt(l),i+.35+.31*Et(l),t],.004,"#ccd2d6",3)}}let r=(o,a,l,c,u=.018)=>s.rod(k.gloss,[e+o,i+a,t],[e+l,i+c,t],u,n);r(-.52,.35,-.16,.78),r(-.16,.78,.36,.8),r(.36,.8,-.05,.34),r(-.05,.34,-.16,.78),r(-.52,.35,-.05,.34),r(.52,.35,.33,.95),s.rod(k.paint,[e+.33,i+.95,t-.24],[e+.33,i+.95,t+.24],.016,Yr),s.box(k.paint,e-.18,i+.86,t,.26,.05,.14,Yr)}var{sin:Xs,cos:Jc,PI:Om,max:X1,min:E2}=Math,mi=s=>new Fe(s),q1={day:{top:"#1668cf",mid:"#5ab8f0",low:"#d8f1f2",sun:"#fff4dc",si:3.5,env:.55,hemi:1,ground:"#b9a0c8",amb:"#b9b6ff",fog:"#cfe6ec",m:["#a79bc0","#7f86b4"],exp:1.2},dusk:{top:"#3a4fb0",mid:"#ff8f78",low:"#ffd884",sun:"#ffc07c",si:3.9,env:.5,hemi:1,ground:"#b07aa8",amb:"#b48be0",fog:"#ffb48c",m:["#a8689a","#74508f"],exp:1.24},night:{top:"#0a1240",mid:"#26408f",low:"#6a56a8",sun:"#cfdcff",si:1.5,env:.5,hemi:.75,ground:"#3a3566",amb:"#6f7fe0",fog:"#2f3a78",m:["#333c80","#222a63"],exp:1.2}},Y1=s=>{if(s>=19||s<5)return new P(-.62,.78,-.3).normalize();let t=(s-12)*Om/14;return new P(-Xs(t)*.95-.12,X1(.4,Jc(t)*1.05),.5-.3*Math.abs(Xs(t))).normalize()},$c=class{constructor(e){this.u={top:{value:mi("#000")},mid:{value:mi("#000")},low:{value:mi("#000")},gnd:{value:mi("#000")},sun:{value:new P(0,1,0)},sc:{value:mi("#fff")},cl:{value:.5},st:{value:0},t:{value:0}};let t=new en({uniforms:this.u,side:zt,depthWrite:!1,fog:!1,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w*.99999;}",fragmentShader:`varying vec3 d;uniform vec3 top,mid,low,gnd,sun,sc;uniform float cl,st,t;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){float a=0.,k=.5;for(int i=0;i<5;i++){a+=k*n(p);p=p*2.03+7.;k*=.5;}return a;}
vec3 hi0(vec3 l,float s,vec3 m){return mix(mix(vec3(1.),l,.2),m*1.5,s);}
// Positive inside a heap of circles whose height follows heap
float puff(vec2 p,float heap){float d=-1.;vec2 g=floor(p*3.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 i=g+vec2(x,y);float r=h(i+.3);vec2 q=(i+.5+.5*vec2(r-.5,h(i+7.)-.5))/3.;float top=heap-abs(q.y)*(1.1+.5*r);d=max(d,min(top*1.5,.20+.12*r)-length(p-q));}return d;}
void main(){vec3 v=normalize(d);float y=v.y;vec3 c=mix(low,mid,smoothstep(-.01,.20,y));c=mix(c,top,smoothstep(.12,.72,y));
 float s=max(dot(v,sun),0.);c+=sc*(smoothstep(.9982,.9986,s)*5.*(1.-st)+smoothstep(.985,.987,s)*.16+pow(s,24.)*.24+pow(s,5.)*.10)*(1.-.8*st);if(st>.01){float mo=dot(v,normalize(vec3(.35,.34,-.87)));c=mix(c,vec3(1.5,1.42,1.15),smoothstep(.9990,.9992,mo)*st);c+=vec3(.25,.28,.42)*smoothstep(.975,1.,mo)*st;}
 // Painted cumulus: heaps of round puffs on flat bases, lit from the sun's side, in three tones.
 if(y>-.01){for(int i=0;i<3;i++){float f=float(i),sc2=2.6+f*1.7;vec2 p=vec2(atan(v.x,-v.z)*sc2+t*(.004+.002*f)+f*3.7,(y-.05-.10*(2.-f))*sc2*1.5);
   float heap=(fb(vec2(p.x*.55+f*9.,f*4.))-.50+cl*.34)*2.3*(1.-.16*f);vec2 o=vec2(.03,.075);
   float a=puff(p,heap),b=puff(p+o,heap),g=puff(p+o*2.3,heap);float e=.007;float m=smoothstep(-e,e,a)*smoothstep(-.02,.03,p.y+.06+.05*n(p*3.));
   vec3 hi=mix(mix(vec3(1.),low,.18),mid*1.9,st),md=mix(mix(vec3(1.),mid,.42),mid*1.35,st),dk=mix(mix(mid,top,.28),mix(mid,top,.3)*1.25,st);
   vec3 k=mix(hi,md,smoothstep(.02-e,.02+e,b));k=mix(k,dk,smoothstep(.06-e,.06+e,g));c=mix(c,k,m*(.96-.25*st));}
  // thin brushed streaks high up
  vec2 q=v.xz/(y+.22);float w=fb(vec2(q.x*.7+q.y*.5,q.y*4.5-q.x*3.)+t*.003);c=mix(c,mix(c,hi0(low,st,mid),.55),smoothstep(.60,.64,w)*smoothstep(.34,.6,y)*.7);}
 if(st>.01&&y>.02){vec2 g=floor(v.xz/(y+.35)*150.);float r=h(g);c+=vec3(.9,.95,1.)*step(.9965,r)*st*(.5+.5*sin(t*2.+r*900.))*smoothstep(.02,.3,y);}
 c=mix(gnd,c,smoothstep(-.03,.0,y));gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`});this.dome=new it(new un(400,48,24),t),this.dome.frustumCulled=!1,this.dome.renderOrder=-10,this.group=new Wt,this.group.add(this.dome),e.add(this.group),this.range=[0,1].map(n=>{let i=kn(71+n*9),r=[330,250][n],o=220,a=[],l=[],c=[],u=d=>{let m=0,v=1;for(let[h,g]of[[3,1],[7,.55],[13,.34],[29,.17],[61,.09]])m+=g*Math.abs(Xs(d*h+n*2.3+h*.7))*v;return m};for(let d=0;d<=o;d++){let m=d/o*Om*2,v=(n?14:27)*u(m)*(.8+.3*Xs(m*2+n))+3;a.push(r*Jc(m),-6,r*Xs(m),r*Jc(m),v*.55,r*Xs(m),r*Jc(m),v,r*Xs(m));let h=.86+i()*.22;if(l.push(.98,.98,.98,h,h,h,h*1.06,h*1.04,h),d<o){let g=d*3;c.push(g,g+1,g+3,g+1,g+4,g+3,g+1,g+2,g+4,g+2,g+5,g+4)}}let p=new pt;p.setAttribute("position",new ke(a,3)),p.setAttribute("color",new ke(l,3)),p.setIndex(c);let f=new it(p,new _n({vertexColors:!0,side:At,fog:!1}));return f.frustumCulled=!1,this.group.add(f),f})}set(e,t){let n=e>=19||e<5,i={...q1[n?"night":e>=16||e<8?"dusk":"day"]},r=this.u,o=[0,.55,.35,.8][t]||0,a=mi(n?"#2a3048":"#a9aeb2"),l=(c,u)=>mi(c).lerp(t===2?mi(n?"#4a3b3c":"#e2b27a"):a,u);return r.top.value=l(i.top,o),r.mid.value=l(i.mid,o*.9),r.low.value=l(i.low,o*.7),r.gnd.value=mi(i.ground),r.sun.value.copy(Y1(e)),r.sc.value=mi(i.sun).multiplyScalar(1-o),r.cl.value=[.42,.85,.5,1][t],r.st.value=n?1-o:0,this.range.forEach((c,u)=>{c.material.color.copy(l(i.m[u],o*.8)).lerp(r.low.value,u?.12:.38)}),{...i,night:n,fogC:l(i.fog,o*.7),si:i.si*(n?1:[1,.55,.72,.38][t]),dir:r.sun.value,env:i.env*[1,1.12,1.05,1][t]}}};var{sin:fs,cos:qs,tan:Bm,atan2:N2,hypot:Hm,PI:ni,max:Qc,min:_s,abs:lf,floor:ei}=Math,$s=(s,e=0,t=1)=>_s(t,Qc(e,s)),Z1=s=>(s=$s(s),s*s*(3-2*s)),Kr={on:!1,scale:1.1},mt,yt,sn,ps,Ct,ti,jn,Wm,Mn,In,_i,Ft,zi,ki,Js,gs,Ys,$r,ds,Vi,Zs,pa,jc,cf,ua,gi,xi={},hf="",Kc="",J1=0,Kt=2,zn=1,vi=1,Bi=1,yi,$1=(s,e)=>[(22*s+24*e)/1192,(40*e-13*s)/1192];async function K1(s,e){gi=s,mt=new Ec({canvas:s,antialias:!0,alpha:!0,powerPreference:"high-performance"}),mt.shadowMap.enabled=!0,mt.shadowMap.type=Ds,mt.toneMapping=Nr,mt.setClearColor(0,0),await Promise.all([lm(e),Mm(e.env)]),yt=new Ci,yt.fog=new xo("#fff",40,230),sn=new Qt(26,1,.4,700),ps=new $c(yt),cf=new Br(mt),jc=cf.fromScene(new Pc,.04).texture,jn=new Go("#fff","#a87",.4),Ct=new ts("#fff",3),Ct.castShadow=!0,Ct.shadow.bias=-4e-4,Ct.shadow.normalBias=.03,ti=new ts("#9fc6ff",.5),yt.add(jn,Ct,Ct.target,ti,ti.target),Wm=[0,1].map(i=>{let r=new Wo("#ffe9bd",0,46,.95,.85,1.1);return r.position.set(i?15.6:-15.6,8.2,8.8),r.target.position.set(i?6:-6,0,0),yt.add(r,r.target),r.visible=!1,r}),Mn=new Wt,In=new Wt,_i=new Wt,yt.add(Mn,In,_i),Ft=new it(new un(.121,32,22),new et({map:uf(),roughness:.62,envMapIntensity:.8})),Ft.castShadow=!0,In.add(Ft);let t=It(128,128,(i,r)=>{let o=i.createRadialGradient(64,64,2,64,64,63);o.addColorStop(0,"#fff"),o.addColorStop(.35,"#ffffff90"),o.addColorStop(1,"#fff0"),i.fillStyle=o,i.fillRect(0,0,r,r)}),n=new En(1,1);n.rotateX(-ni/2),zi=new Jn(n,new _n({map:t,color:"#0a0f1c",transparent:!0,opacity:.62,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}),64),zi.frustumCulled=!1,zi.renderOrder=1,_i.add(zi),ki=new wr(new pt,new Tr({map:t,size:1.9,transparent:!0,blending:Us,depthWrite:!1,color:"#ffd28a",fog:!1})),ki.frustumCulled=!1,_i.add(ki),Js=new Jn(n,new _n({map:t,color:"#ffb55e",transparent:!0,opacity:.34,blending:Us,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),40),Js.frustumCulled=!1,_i.add(Js),gs=new it(n,new en({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,uniforms:{e:{value:-1},t:{value:0},col:{value:new Fe("#54ffd8")},pw:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform float e,t,pw;uniform vec3 col;float b(float r,float a,float w){float f=fwidth(r)*1.2;return smoothstep(a-w-f,a-w,r)*(1.-smoothstep(a+w,a+w+f,r));}void main(){float r=length(u),g=atan(u.x,u.y)/6.2832+.5;float k=b(r,.62,.028);vec3 c=col;float q=e<0.?0.:b(r,.78,.022)*(g<e?1.:.22);float p=pw*b(r,.92,.03)*(.5+.5*sin(g*50.+t*9.));float glow=.16*(1.-smoothstep(.1,.62,r));c=mix(c,vec3(1.,.72,.25),p/(k+q+p+.001));gl_FragColor=vec4(c,clamp(k*.95+q*.8+p+glow,0.,1.));}"})),gs.scale.setScalar(1.75),gs.renderOrder=2,_i.add(gs),Q1(),j1(n),gi.addEventListener("webglcontextlost",i=>{i.preventDefault(),Kr.on=!1,gi.style.display="none"}),Kr.on=!0}var uf=(s="#d9682b",e="#1c1512",t=!0)=>It(1024,512,(n,i,r)=>{n.fillStyle=s,n.fillRect(0,0,i,r);for(let a=0;a<15e3;a++){let l=a*769.13%i,c=(a*331.7+a*a*.013)%r;n.fillStyle=a%2?t?"#8e35121f":"#0000001c":t?"#ffb06a2e":"#ffffff1c",n.fillRect(l,c,3,3)}n.strokeStyle=e,n.lineWidth=11;let o=a=>{n.beginPath();for(let l=0;l<=128;l++)n.lineTo(l/128*i,a(l/128));n.stroke()};o(()=>r/2);for(let a of[0,.25,.5,.75,1])a%.5===0&&(n.beginPath(),n.moveTo(a*i,0),n.lineTo(a*i,r),n.stroke());o(a=>r/2+r*.29*qs(a*4*ni)),o(a=>r/2-r*.29*qs(a*4*ni))});function Q1(){let e=new Float32Array(15600),t=()=>Math.random();for(let a=0;a<2600;a++){let l=t()*44-22,c=t()*16,u=t()*36-18;e.set([l,c,u,l,c+.55,u],a*6)}let n=new pt;n.setAttribute("position",new vt(e,3)),Ys=new Cs(n,new en({transparent:!0,depthWrite:!1,uniforms:{t:Ws,o:{value:new P}},vertexShader:"uniform float t;uniform vec3 o;varying float a;void main(){vec3 p=position;float top=p.y;p.y=mod(p.y-t*15.,16.);p.x+=(p.y)*.08;a=.32*smoothstep(0.,2.,p.y);gl_Position=projectionMatrix*viewMatrix*vec4(p+vec3(o.x,0.,o.z),1.);}",fragmentShader:"varying float a;void main(){gl_FragColor=vec4(.82,.9,1.,a);}"})),Ys.frustumCulled=!1,Ys.visible=!1,_i.add(Ys);let i=420,r=new Float32Array(i*3);for(let a=0;a<i;a++)r.set([t()*40-20,t()*7,t()*34-17],a*3);let o=new pt;o.setAttribute("position",new vt(r,3)),$r=new wr(o,new en({transparent:!0,depthWrite:!1,blending:Us,uniforms:{t:Ws,o:Ys.material.uniforms.o,w:Hc,c:{value:new Fe("#ffdca0")},px:{value:1}},vertexShader:"uniform float t,w,px;uniform vec3 o;varying float a;void main(){vec3 p=position;p.x=mod(p.x+20.+t*w*(.25+fract(p.z*7.)*.5)*w,40.)-20.;p.y+=sin(t*.6+p.x)*.3;a=.35+.3*sin(t+p.z*9.);vec4 q=viewMatrix*vec4(p+vec3(o.x,0.,o.z),1.);gl_Position=projectionMatrix*q;gl_PointSize=px*(1.+fract(p.z*3.)*2.);}",fragmentShader:"uniform vec3 c;varying float a;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(c,a*.45*smoothstep(.5,.1,r));}"})),$r.frustumCulled=!1,_i.add($r)}function j1(s){Vi=document.createElement("canvas"),Vi.width=Vi.height=4,Zs=new Ri(Vi),Zs.colorSpace=Lt,Zs.generateMipmaps=!1,Zs.minFilter=jt,ds=new it(s,new en({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,uniforms:{m:{value:Zs},r:Zc},vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D m;uniform vec2 r;void main(){gl_FragColor=texture2D(m,gl_FragCoord.xy/r);if(gl_FragColor.a<.01)discard;}"})),ds.scale.set(44,1,34),ds.position.y=.02,ds.renderOrder=2,ds.visible=!1,_i.add(ds)}var eS,tS,Sn=[],km=[{id:8,color:"#ffffff"},{id:12},{id:11},{id:14},{id:9,color:"#ffffff"}],nS=()=>{let s=new et({vertexColors:!0,roughness:.9,side:At});return s.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aCheer,aSkin,aTint;attribute float aCloth,aHype;`).replace("#include <begin_vertex>","vec3 transformed=mix(position,aCheer,aHype);").replace("#include <color_vertex>",`#include <color_vertex>
vColor.rgb=mix(aSkin,aSkin*aTint,aCloth);`)},s.customProgramCacheKey=()=>"crowd",s},zm,eh=class{constructor(e,t){zm??=nS();let n=t?eS??=km.map(a=>Xu(a,"sit")):tS??=km.map(a=>Xu(a,"idle"));this.sets=[];let i=new Ut,r=new P(0,1,0),o=new Fe;n.forEach((a,l)=>{let c=e.filter(m=>m.v===l);if(!c.length)return;let u=new pt;for(let m in a.attributes)u.setAttribute(m,a.attributes[m]);let p=new Float32Array(c.length*3),f=new Zi(new Float32Array(c.length),1);f.setUsage(_u);let d=new Jn(u,zm,c.length);c.forEach((m,v)=>{o.set(m.tint),p.set([o.r,o.g,o.b],v*3)}),u.setAttribute("aTint",new Zi(p,3)),u.setAttribute("aHype",f),u.setAttribute("color",a.attributes.aSkin),d.frustumCulled=!1,d.receiveShadow=!t,d.userData.keep=1,this.sets.push({o:d,L:c,hy:f,h:u}),In.parent.add(d)}),this.q=i,this.Y=r,this.m=new He,this.v=new P,this.s=new P,this.place()}place(){for(let{o:e,L:t}of this.sets)t.forEach((n,i)=>e.setMatrixAt(i,this.m.compose(this.v.set(n.x,n.y+(n.z||0),n.d),this.q.setFromAxisAngle(this.Y,n.ry),this.s.setScalar(n.s||1.05)))),e.instanceMatrix.needsUpdate=!0}tick(e,t,n){for(let{L:i,hy:r}of this.sets)i.forEach((o,a)=>{let l=e(o);r.array[a]+=(l-r.array[a])*_s(1,t*9)}),r.needsUpdate=!0;n&&this.place()}free(){for(let{o:e,h:t}of this.sets){e.removeFromParent(),e.dispose();for(let n of["aTint","aHype"])t.deleteAttribute(n)}}};function iS(s){let e=[s.zone,s.venue,s.zone==="room"?s.room:s.area,s.zone==="room"||s.venue?0:[s.culture>=16,s.culture>=36,s.culture>=56].join(),s.restored,Kt>2].join("|");if(e!==hf){hf=e;for(let u of Sn)u.free();Sn=[],Im(Mn);let r=_s(mt.capabilities.maxTextureSize,Kt>2?4096:Kt>1?3072:2048),o=_s(s.area);xi=s.venue?Um(Mn,s,r):s.zone==="room"?Fm(Mn,s):s.zone==="lane"?Dm(Mn,s,r):Lm(Mn,s,r);for(let u of Mn.children.slice())u.isGroup&&u.children.length&&u.position.x&&lf(lf(u.position.x)-12.4)<.01&&(u.userData.hoop=1);if(s.venue){let u=0,p=[90,170,420,640][Kt],f=xi.seats,d=f.length/p,m=[];for(let v=0;v<p;v++){let h=f[ei((v+.5*fs(v*91.7)*.9+.5)*d)%f.length];m.push({x:h[0],y:h[1]-.02,d:h[2]+.02,ry:h[3],v:[0,1,2,0,4,1,3,0][v*5%8],tint:["#13878a","#c8443a","#f2ead8","#e8b13e","#31507c","#5fae95","#d8d2c4"][(v*7+(v>>3))%7],side:h[0]>4?1:h[0]<-4?0:v%2,ph:v*.618%1,s:.98+.1*(v*.37%1)})}Sn.push(new eh(m,!0))}Kt>0&&Xp(Mn),Kc="";let a=xi.glow;ki.geometry.dispose(),ki.geometry=new pt,ki.geometry.setAttribute("position",new ke(a.flatMap(u=>u.slice(0,3)),3));let l=new He,c=0;if(s.zone!=="room"&&!s.venue)for(let u of a)u[1]<6&&c<40&&Js.setMatrixAt(c++,l.makeScale(6.5,1,6.5).setPosition(u[0],.03,u[2]+.4));Js.count=c,Js.instanceMatrix.needsUpdate=!0}let t=[s.zone,s.venue,s.hour,s.weather,Kt].join("|");if(t===Kc)return;Kc=t;let n=s.venue||s.zone==="room",i=ps.set(s.hour,s.weather);if(ps.group.visible=!n,Mn.visible=!0,ha.value=n?s.venue||i.night?1:.15:i.night?1:s.hour>=17?.35:0,Wc.value=!n&&s.weather===3?1:0,Hc.value=s.weather===2?2.2:1,mt.toneMappingExposure=n?1.16:i.exp,Ct.shadow.mapSize.setScalar(Kt>2?3072:Kt>1?2048:1024),Ct.shadow.map?.dispose(),Ct.shadow.map=null,Ct.shadow.radius=2.2,Ct.castShadow=Kt>0,ua&&(ua.dispose(),ua=null),s.venue)yt.environment=jc,yt.environmentIntensity=.42,yt.background=new Fe("#0a1424"),yt.fog.color.set("#0c1829"),yt.fog.near=40,yt.fog.far=95,Ct.color.set("#fff6e4"),Ct.intensity=2.9,xi.dir=new P(-.28,1,.3).normalize(),ti.color.set("#9cc4ff"),ti.intensity=.7,jn.color.set("#dce9ff"),jn.groundColor.set("#8a5f3c"),jn.intensity=.5;else if(s.zone==="room")yt.environment=jc,yt.environmentIntensity=.5,yt.background=new Fe("#0f1b2a"),yt.fog.near=60,yt.fog.far=200,yt.fog.color.set("#0f1b2a"),Ct.color.set(i.night?"#ffd9a0":"#fff0d6"),Ct.intensity=i.night?1.9:2.7,xi.dir=new P(.5,.95,.62).normalize(),ti.color.set("#ffc98a"),ti.intensity=.5,jn.color.set("#fff"),jn.groundColor.set("#b07a4c"),jn.intensity=.5;else{yt.background=null;let r=ps.group.parent,o=new Ci;o.add(ps.group),mt.toneMapping=Fn,ua=cf.fromScene(o,.02,1,900).texture,mt.toneMapping=Nr,r.add(ps.group),yt.environment=ua,yt.environmentIntensity=i.env,yt.fog.color.copy(i.fogC),yt.fog.near=s.weather===2?26:s.weather===3?34:48,yt.fog.far=s.weather===2?120:s.weather===3?160:250,Ct.color.set(i.sun),Ct.intensity=i.si,xi.dir=i.dir.clone(),ti.color.set(i.night?"#7ea6ff":"#a9cdf5"),ti.intensity=i.night?.55:.35,jn.color.set(i.amb),jn.groundColor.set(i.ground),jn.intensity=i.hemi}for(let r of Wm){let o=!n&&i.night&&s.zone==="court";r.visible=o,r.intensity=o?42:0}ki.visible=n?!0:i.night||s.hour>=17,ki.material.opacity=n?.35:i.night?.8:.3,ki.material.size=s.venue?2.6:1.9,Js.visible=!n&&i.night,Ys.visible=!n&&s.weather===3&&Kt>0,$r.visible=!n&&s.weather!==3&&Kt>1,$r.material.uniforms.c.value.set(i.night?"#9fc4ff":"#ffdfa6")}var Ks=new Map,Qs=0;function sS(s,e){let t=ls.key(s),n=e[t]=(e[t]||0)+1,i=t+"#"+n,r=Ks.get(i);return r||(r=new ls(s),r.root.scale.multiplyScalar(Kr.scale),Ks.set(i,r),In.add(r.root)),r.stamp=Qs,r}function rS(){for(let[s,e]of Ks)e.stamp!==Qs&&(e.root.visible=!1,(Qs-e.stamp>600||Ks.size>34)&&(e.root.removeFromParent(),e.dispose(),Ks.delete(s)))}var Zr={t:9,v:new P},fa=!1;var ms=new P,of=new P,Vm=0;function oS(s,e){if(!Ft||s===Vm)return;Vm=s;let[,,t,n]=e[s];Ft.material.map?.dispose(),Ft.material.map=s?uf(t,n,!1):uf(),Ft.material.needsUpdate=!0}function aS(s,e,t){if(Ft.visible=!!(s||e),!Ft.visible){fa=!1;return}if(of.copy(Ft.position),e)e.heldWorld(Ft.position),Zr.v.copy(Ft.position),Zr.t=0,fa=!0;else{Zr.t+=t,ms.set(s.x,Qc(.12,s.z),s.y);let o=fa?Z1(Zr.t/.14):1;fa&&Zr.v.distanceTo(ms)>2.2&&(fa=!1),Ft.position.lerpVectors(Zr.v,ms,o)}let n=Ft.position.x-of.x,i=Ft.position.z-of.z,r=Hm(n,i);r>.002&&r<2&&(ms.set(i/r,0,-n/r),Ft.rotateOnWorldAxis(ms,e?1.5:s&&s.z>.3?-7*t*60*.02/(r*8+.2)*r*8:r*8))}var U2={p:0,yaw:0,t:new P,d:20,f:26};function lS(s,e,t,n){mt&&(n!==Kt&&(Kt=n,hf="",Kc=""),!(s===zn&&e===vi&&t===Bi)&&(zn=s,vi=e,Bi=t,mt.setPixelRatio(1),mt.setSize(ei(s*t),ei(e*t),!1),Zc.value.set(ei(s*t),ei(e*t)),pa?.dispose(),pa=null,sn.aspect=s/e))}var cS=.541;function hS(s,e,t){let n=t.ball,i=t.people.find(o=>o.has),r=(n||i)&&t.zone==="court"&&e.number!==void 0&&t.people.length>1;if(s.aim=null,s.alert=0,t.heads?.get(e)===void 0)if(r)if(/shoot|layup|dunk|charge/.test(e.action||"")||n&&n.shooter===e&&e.dir)s.aim={x:12.4*(e.dir||1),y:0,z:3.05};else if(e.has){let o=null,a=3.2;for(let c of t.people)if(c.team!==e.team&&c!==e){let u=Math.hypot(c.x-e.x,c.y-e.y);u<a&&(a=u,o=c)}let l=o?$s((3.2-a)/1.9):0;s.aim={x:e.x+Math.cos(0)*(e.dir||1)*6,y:e.y*.6,z:1.5,near:l},e.dir||(s.aim=null)}else{let o=i||n,a=Math.hypot(o.x-e.x,o.y-e.y);s.aim={x:o.x,y:o.y,z:i?1.15:n.z,near:$s((3.4-a)/2)},e.dir&&!e.lock&&(i?i.team===e.team:n.mode==="pass"&&n.last?.team===e.team)&&(s.alert=n&&n.target===e?2:1)}else t.focus&&e!==t.focus&&Math.hypot(t.focus.x-e.x,t.focus.y-e.y)<4.5&&(s.aim={x:t.focus.x,y:t.focus.y,z:1.6})}function uS(s){Qs++,J1+=s.dt,s.still||(Ws.value=s.t%1e3,ps.u.t.value=s.t%1e3),gs.material.uniforms.t.value=s.t,s={zone:"court",venue:!1,...s},iS(s);let e=zn<vi,t=e?38:24,n=zn/s.cam.k/46.6,[i,r]=$1(s.cam.x,s.cam.y+(s.lift??56)),o=$s(8+n*.8,12,s.zone==="room"?30:27),a=cS,l=i,c=s.ty??1.12,u=r,p=n*(s.zoom||(s.zone==="court"?.87:.92)),f=t;if(s.shot){let w=s.shot;o=w.pitch,a=w.yaw??a,l=w.x,c=w.y,u=w.z,p=w.width,f=w.fov||f}sn.fov=f;let d=2*Math.atan(Bm(f*ni/360)*zn/vi),m=p/2/Bm(d/2),v=o*ni/180;if(sn.position.set(l+fs(a)*qs(v)*m,c+fs(v)*m,u+qs(a)*qs(v)*m),sn.up.set(0,1,0),sn.lookAt(l,c,u),s.shot?.dx){let w=s.shot.dx*p;sn.position.x+=qs(a)*w,sn.position.z-=fs(a)*w}sn.near=Qc(.3,m*(s.shot?.near||.08)),sn.updateProjectionMatrix(),sn.updateMatrixWorld(!0);let h=zn/p;for(let w of Mn.children)if(w.userData.fade){let A=1;if(s.focus){let I=w.position.x+Math.sign(w.position.x)*2.2,D=s.focus.x,L=s.focus.y,F=sn.position.x-D,V=sn.position.z-L,O=((I-D)*F-L*V)/(F*F+V*V);O>0&&O<.9&&Math.hypot(D+F*O-I,L+V*O)<1.25&&(A=.2)}w.userData.fade(A)}let g=$s(p*.62+3,6,Kt>1?24:19),M=Ct.shadow.camera;lf(M.right-g)>.6&&(Object.assign(M,{left:-g,right:g,top:g,bottom:-g,near:1,far:90}),M.updateProjectionMatrix());let S=2*g/Ct.shadow.mapSize.x*8;Ct.target.position.set(Math.round(l/S)*S,0,Math.round(u/S)*S),Ct.position.copy(Ct.target.position).addScaledVector(xi.dir,42),ti.target.position.copy(Ct.target.position),ti.position.set(l+fs(a+.9)*20,9,u+qs(a+.9)*20),Ys.material.uniforms.o.value.set(l,0,u),$r.material.uniforms.px.value=Bi*Qc(1.2,h*.03),zu.value=s.t%1e3,Hr.value=$s(1.5/h,.0016,.016);let _={},T=new He,y=0,x=null;for(let w of s.people){let A=sS(w,_),I=s.heads?.get(w)??fm(w.face||0);A.root.visible=!0,hS(A,w,s),A.update(w,s.t,A.fresh===Qs-1?s.dt:0,I),A.fresh=Qs,A.lod(Kt>1&&h*1.8>(Kt>2?230:330)?0:1),w.has&&(x=A),A.flame(w.power>0&&!s.still?w.team?2:1:0);for(let D of A.inks)D.visible=Kt>0||w.power>0;if(y<64){let D=w.z||0,L=1.15+D*.9;zi.setMatrixAt(y++,T.makeScale(L,1,L).setPosition(w.x,.024,w.y))}w.cupLift!=null&&Xm(A,w.cupLift),A.p=w}if(yi&&!s.people.some(w=>w.cupLift!=null)&&(yi.visible=!1),rS(),aS(s.ball,x,s.dt),Ft.visible&&y<64){let w=Ft.position,A=.42+w.y*.12;zi.setMatrixAt(y++,T.makeScale(A,1,A).setPosition(w.x,.026,w.z))}if(zi.count=y,zi.instanceMatrix.needsUpdate=!0,zi.material.opacity=s.venue?.5:.6,gs.visible=!!s.focus,s.focus){gs.position.set(s.focus.x,.03,s.focus.y);let w=gs.material.uniforms;w.e.value=s.energy??-1,w.pw.value=s.focus.power>0?1:0}if(Xc[0].value=s.net?.[0]||0,Xc[1].value=s.net?.[1]||0,s.venue&&Sn[0]){let w=s.event,A=w?s.clock-w.at:9;Sn[0].tick(I=>w&&A>I.ph*.4&&A<(w.big?2.6:1.5)+I.ph*.7&&I.side===0==(w.team===0)?.72+.28*fs(s.t*9+I.ph*20):s.hype&&I.ph<s.hype?.5+.3*fs(s.t*6+I.ph*30):0,s.dt)}else if(s.fans){let w=s.fans.length;(!Sn[0]||Sn[0].n!==w)&&(Sn[0]?.free(),Sn=w?[Object.assign(new eh(s.fans.map((A,I)=>({x:A.x,y:0,d:A.y>0?9.5:-8.75,ry:A.y>0?ni:0,v:[0,1,2,4,1,3][I%6],tint:A.color||["#e9ddc3","#4f8f9c","#c7803c","#7f9c6c"][I%4],i:I,z:0,s:1.08})),!1),{n:w})]:[]),Sn[0]?.tick(A=>{let I=s.fans[A.i];return A.z=I.z,I.action==="cheer"?.8+.2*fs(s.t*8+A.i*2):0},s.dt,!0)}else!s.venue&&Sn[0]&&(Sn[0].free(),Sn=[]);for(let w of xi.cars||[]){let A=((s.t*w.v+w.o)%84+84)%84-42;w.g.position.set(A,0,w.z),w.g.rotation.y=w.v<0?ni:0}xi.led&&!s.still&&(xi.led.offset.x=s.t*.012%1);let b=Kt>1&&(s.venue||Wc.value>0)&&s.zone==="court";if(rf.value=b?1:0,b){pa??=new pn(ei(zn*Bi*.5),ei(vi*Bi*.5),{type:Rn}),Yc.value=null;let w=Mn.children.filter(O=>O.userData.hoop),A=[],I=[_i,ps.group,...Sn.flatMap(O=>O.sets.map(z=>z.o))];for(let O of w)In.add(O);for(let O of[Mn,...I])A.push([O,O.visible]),O.visible=!1;In.scale.y=-1,In.updateMatrixWorld(!0);let D=yt.background,L=Ct.castShadow,F=yt.fog;yt.background=null,yt.fog=null,mt.shadowMap.autoUpdate=!1,Ct.castShadow=!1;let V=[];for(let O of Ks.values())O.root.visible&&O.level===0&&(V.push(O),O.lod(1));mt.setRenderTarget(pa),mt.clear(),mt.render(yt,sn),mt.setRenderTarget(null),In.scale.y=1,In.updateMatrixWorld(!0);for(let O of w)Mn.add(O);for(let O of V)O.lod(0);yt.background=D,yt.fog=F,Ct.castShadow=L,mt.shadowMap.autoUpdate=!0;for(let[O,z]of A)O.visible=z;Yc.value=pa.texture}if(s.under){let w=ei(zn*_s(1,Bi)),A=ei(vi*_s(1,Bi));(Vi.width!==w||Vi.height!==A)&&(Vi.width=w,Vi.height=A,Zs.dispose());let I=Vi.getContext("2d");I.setTransform(1,0,0,1,0,0),I.clearRect(0,0,w,A),I.scale(w/zn,A/vi),s.under(I),Zs.needsUpdate=!0,ds.visible=!0}else ds.visible=!1;mt.setViewport(0,0,ei(zn*Bi),ei(vi*Bi)),mt.render(yt,sn)}function fS(s,e,t=0){return ms.set(s,t,e).project(sn),[(ms.x+1)/2*zn,(1-ms.y)/2*vi]}var Gm=new qo,dS=new wn(new P(0,1,0),0);function pS(s,e){Gm.setFromCamera({x:s/zn*2-1,y:1-e/vi*2},sn);let t=Gm.ray.intersectPlane(dS,new P);return t?{x:t.x,y:t.z}:null}var mS=s=>{for(let e of Ks.values())if(e.p===s&&e.stamp===Qs)return e.C.height*Kr.scale*(s.junior?1.02:1)+(s.z||0);return 2+(s.z||0)};function gS(){let s=new Wt,e=new et({color:"#ffc53d",metalness:1,roughness:.18,envMapIntensity:1.6}),t=[[0,0],[.1,0],[.1,.035],[.05,.05],[.022,.1],[.02,.15],[.05,.17],[.1,.24],[.125,.34],[.13,.42],[.12,.42],[.11,.34],[.08,.25],[0,.2]].map(i=>new he(...i));s.add(new it(new Oo(t,40),e));for(let i of[-1,1]){let r=new it(new Ki(.075,.012,10,28,ni*1.15),e);r.position.set(i*.13,.33,0),r.rotation.z=i>0?-ni*.58:ni*.42,s.add(r)}let n=new it(new $n(.11,.125,.09,28),new et({color:"#14253a",roughness:.35}));return n.position.y=-.045,s.add(n),s.scale.setScalar(1.15),s.traverse(i=>{i.castShadow=!0}),In.add(s),s}function Xm(s,e){yi??=gS(),yi.visible=!0;let t=s.J[s.idx.upperarm_l].y;s.root.localToWorld(yi.position.set(0,t-.36+.72*e,.27)),yi.rotation.y=s.root.rotation.y}var us,Jr,af,da=new Map;function _S(s,e,t){if(!Kr.on)return!1;if(!us){us=new Ci,us.environment=jc,us.environmentIntensity=.6,Jr=new Ls(-1,1,1,-1,.1,30),af=new ts("#fff0da",2.6),af.position.set(-2,4,5);let S=new ts("#8fc0ff",1.1);S.position.set(4,2,-3),us.add(af,S)}let n=ls.key(e),i=da.get(n);if(!i&&(i=new ls(e),da.set(n,i),da.size>14)){let[S,_]=da.entries().next().value;_.dispose(),da.delete(S)}let r=s.getTransform(),o=Hm(r.a,r.b),a=112,l=142,c=1.36*40,u=_s(gi.width,Math.ceil(a*o)),p=_s(gi.height,Math.ceil(l*o));if(u<4||p<4)return!0;i.pose=null,i.update({...e,x:0,y:0,z:0},t,0,(()=>{let S=e.face??1.57;return ni/2-S})()),i.lod(p>330?0:1);let f=[i.root];e.cupLift!=null&&(Xm(i,e.cupLift),f.push(yi)),e.has&&(i.heldWorld(Ft.position),f.push(Ft),Ft.visible=!0);for(let S of f)us.add(S);let d=118/c,m=-24/c,v=a/2/c;Object.assign(Jr,{left:-v,right:v,top:(d-m)/2,bottom:-(d-m)/2}),Jr.position.set(0,(d+m)/2+1.2,8),Jr.lookAt(0,(d+m)/2,0),Jr.updateProjectionMatrix();let h=Hr.value;Hr.value=$s(1.35*a/c/u,.0016,.012);let g=mt.toneMappingExposure;mt.toneMappingExposure=1.05,mt.setViewport(0,gi.height-p,u,p),mt.setScissor(0,gi.height-p,u,p),mt.setScissorTest(!0);let M=mt.shadowMap.enabled;return mt.shadowMap.autoUpdate=!1,mt.clear(),mt.render(us,Jr),mt.shadowMap.autoUpdate=!0,mt.setScissorTest(!1),Hr.value=h,mt.toneMappingExposure=g,mt.setViewport(0,0,gi.width,gi.height),s.drawImage(gi,0,0,u,p,-a/2,-118-(e.z||0)*40,a,l),us.remove(i.root),f.includes(yi)&&(In.add(yi),yi.visible=!1),f.includes(Ft)&&In.add(Ft),!0}var xS=()=>({...mt.info.render,prog:mt.info.programs.length});return n0(vS);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
