// The anime look: stepped light, ink outlines, drawn faces and sculpted hair.
import * as T from 'three'
const {sin,cos,PI,max,min,abs,hypot,exp}=Math,cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,ss=(a,b,v)=>{const x=cl((v-a)/(b-a));return x*x*(3-2*x)}
// ------------------------------------------------------------- light in flat steps, for every lit material
let inked=false
export function patchLight(){
 if(inked)return;inked=true;const C=T.ShaderChunk,sw=(k,a,b)=>{if(!C[k].includes(a))throw Error('shader chunk '+k+' changed');C[k]=C[k].replace(a,b)}
 sw('lights_physical_pars_fragment','float dotNL = saturate( dot( geometryNormal, directLight.direction ) );','float dotNLr = dot( geometryNormal, directLight.direction ),inkw = fwidth( dotNLr ) + .015;float dotNL = .42 * smoothstep( .02 - inkw, .02 + inkw, dotNLr ) + .58 * smoothstep( .34 - inkw, .34 + inkw, dotNLr );')
 // Gloss becomes a hard-edged glint on shiny things and nothing at all on the rest.
 sw('lights_physical_pars_fragment','reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;','{ vec3 inkh = irradiance * specularBRDF;float inkg = max( inkh.r, max( inkh.g, inkh.b ) );reflectedLight.directSpecular += directLight.color * mix( material.specularColor, vec3( .5 ), .4 ) * smoothstep( .5, .6, inkg ) * ( 1. - smoothstep( .3, .6, material.roughness ) ) * .55; }')
 sw('map_fragment','texture2D( map, vMapUv )','inkMap( map, vMapUv )')
 C.map_pars_fragment+='\n#ifdef USE_MAP\n#ifdef PAINTED\n// Photographs turn into a few flat washes of paint.\nvec4 inkMap(sampler2D m,vec2 u){vec4 a=texture2D(m,u,6.),b=texture2D(m,u,1.6);float l=dot(b.rgb,vec3(.3,.6,.1))/max(.001,dot(a.rgb,vec3(.3,.6,.1)));l=.86+.09*(smoothstep(.80,.84,l)+smoothstep(.98,1.02,l)+smoothstep(1.16,1.2,l));return vec4(a.rgb*l,b.a);}\n#else\n#define inkMap(m,u) texture2D(m,u)\n#endif\n#endif\n'
 C.tonemapping_fragment+='\n#if defined( TONE_MAPPING )\n{float inkl=dot(gl_FragColor.rgb,vec3(.3,.59,.11));gl_FragColor.rgb=max(vec3(0.),mix(vec3(inkl),gl_FragColor.rgb,1.07));}\n#endif\n'
}
// ------------------------------------------------------------- ink
export const ink={value:.004},wave={value:0}
// The same skin pushed out along its normals and seen from behind.
export function inkMaterial(kind,aura){const edge=kind===1,body=kind===2
 const m=new T.MeshBasicMaterial({color:aura||'#1a1226',side:T.BackSide,toneMapped:!aura})
 m.onBeforeCompile=s=>{s.uniforms.uInk=ink;s.uniforms.uT=wave;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float uInk,uT;'+(edge?'attribute float aEdge;varying float vE;':body?'attribute float aInk;':'')).replace('#include <begin_vertex>','vec3 transformed=position+normalize(normal)*uInk'+(body?'*aInk-vec3(0.,0.,.03)*(1.-aInk);':';')+(aura?'{float k=sin(position.y*23.-uT*13.+position.x*17.)*sin(position.y*41.-uT*21.+position.z*29.);transformed+=normalize(normal+vec3(0.,.8,0.))*(uInk*3.2+.012)*(1.3+1.1*k);}':'')+(edge?'vE=aEdge;':'')).replace('#include <project_vertex>','#include <project_vertex>'+(aura?'\n{vec4 q=projectionMatrix*(mvPosition-vec4(0.,0.,.7,0.));gl_Position.z=q.z/q.w*gl_Position.w;}':''))
  if(edge)s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vE;').replace('#include <map_fragment>','if(vE<0.)discard;')}
 m.customProgramCacheKey=()=>'ink'+kind+!!aura;return m
}
// Pen lines along the hard corners of the set.
let pen
export function penLines(root){
 pen??=(()=>{const m=new T.LineBasicMaterial({color:'#2a1c33',transparent:true,opacity:.62,fog:true});m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\ngl_Position.z-=.0006*gl_Position.w;')};return m})()
 for(const o of root.children.slice()){
  const m=o.material;if(!o.isMesh||o.isInstancedMesh||!m?.isMeshStandardMaterial||m.alphaTest||m.transparent||m.userData.noPen||o.geometry.attributes.position.count>90000)continue
  const l=new T.LineSegments(new T.EdgesGeometry(o.geometry,38),pen);l.matrixAutoUpdate=false;l.matrix.copy(o.matrix);l.userData.pen=1;root.add(l)
 }
}
// ------------------------------------------------------------- the head, measured once per character
const heads=new Map
export function head(ch,body,eyes,nrm){
 let h=heads.get(ch);if(h||!body)return h
 let ex=0,ey=0,ez=0,n=0;for(let i=0;i<eyes.length;i+=3)if(eyes[i]>0){ex+=eyes[i];ey+=eyes[i+1];ez=max(ez,eyes[i+2]);n++}ex/=n;ey/=n
 const k=ex/.0315,F=(x,y)=>[1,x*x,y,y*y,x*x*x*x,x*x*y,y*y*y],A=Array.from({length:7},()=>Array(8).fill(0))
 // A smooth mask through brow, cheeks and chin, without the nose and the sockets
 for(let i=0;i<body.length;i+=3){const x=body[i]/k*10,y=(body[i+1]-ey)/k*10,z=body[i+2],u=abs(x);if(u>.72||y<-1.02||y>.62||nrm[i+2]<30||z<ez-.03*k)continue
  if(u<.26&&y<.08&&y>-.60||u>.10&&u<.56&&abs(y)<.19||u<.3&&y<-.55&&y>-.85)continue
  const f=F(x,y);for(let a=0;a<7;a++){for(let b=0;b<7;b++)A[a][b]+=f[a]*f[b];A[a][7]+=f[a]*z}}
 for(let a=0;a<7;a++){let p=a;for(let r=a+1;r<7;r++)if(abs(A[r][a])>abs(A[p][a]))p=r;[A[a],A[p]]=[A[p],A[a]];for(let r=0;r<7;r++)if(r!==a){const q=A[r][a]/A[a][a];for(let c=a;c<8;c++)A[r][c]-=q*A[a][c]}}
 const co=A.map((r,i)=>r[7]/r[i]),mask=(x,y)=>F(x/k*10,(y-ey)/k*10).reduce((s,f,i)=>s+f*co[i],0)
 // Radius of the skull in every direction, for hair to grow from
 const c=[0,ey+.022*k,ez-.088*k],NA=48,NB=24,rad=new Float32Array(NA*(NB+1))
 for(let i=0;i<body.length;i+=3){const x=body[i],y=body[i+1]-c[1],z=body[i+2]-c[2];if(body[i+1]<ey-.11*k||hypot(x,z)>.13*k)continue;const r=hypot(x,y,z),b=Math.acos(cl(y/r,-1,1))/PI*NB,a=(Math.atan2(x,z)/(2*PI)+1)%1*NA
  for(const q of[Math.floor(b),Math.floor(b)+1])for(const w of[Math.floor(a),Math.floor(a)+1])if(q<=NB){const t=q*NA+w%NA;rad[t]=max(rad[t],min(r,.155*k))}}
 for(let it=0;it<4;it++)for(let b=0;b<=NB;b++)for(let a=0;a<NA;a++){const t=b*NA+a;if(!rad[t]||it>1){const g=[b*NA+(a+1)%NA,b*NA+(a+NA-1)%NA,max(0,b-1)*NA+a,min(NB,b+1)*NA+a].map(i=>rad[i]).filter(Boolean);if(g.length){const m=g.reduce((s,v)=>s+v)/g.length;rad[t]=rad[t]?rad[t]*.5+m*.5:m}}}
 const R=(az,po)=>{const a=((az/(2*PI))%1+1)%1*NA,b=cl(po/PI)*NB,i=Math.floor(a),j=min(NB-1,Math.floor(b)),u=a-i,v=b-j,g=(x,y)=>rad[y*NA+x%NA]||.1*k;return (g(i,j)*(1-u)+g(i+1,j)*u)*(1-v)+(g(i,j+1)*(1-u)+g(i+1,j+1)*u)*v}
 h={k,ex,ey,ez,c,mask,R};heads.set(ch,h);return h
}
// A short bridge, a small tip: enough for a profile
const nose=(h,x,y)=>{const v=(y-h.ey)/h.k,u=abs(x)/h.k,t=cl((-.004-v)/.040);return h.k*(v>-.044?.017*t**1.25:.017*ss(-.054,-.044,v))*ss(.006+.008*t,.001,u)}
const slim=(h,ch,x,y,z)=>ch==='maryam'||z<h.c[2]-.02*h.k?x:x*(1-.17*ss(-.035,-.105,(y-h.ey)/h.k)*ss(-.16,-.12,(y-h.ey)/h.k))
// Press the scanned features into a clean drawn face and light it like a simple form.
export function shapeHead(ch,p,nrm8,eyes){
 const h=head(ch,p,eyes,nrm8),{k,ey}=h,n=new Float32Array(p.length),q=n.ink=new Float32Array(p.length/3).fill(1)
 for(let i=0;i<p.length;i+=3){
  let nx=nrm8[i]/127,ny=nrm8[i+1]/127,nz=nrm8[i+2]/127;const x=p[i],y=p[i+1],z=p[i+2],u=abs(x)/k,v=(y-ey)/k
  if(v>-.125&&u<.1&&z>h.c[2]-.03*k){
   const front=ss(.072,.058,u)*ss(-.108,-.092,v)*ss(.062,.045,v),f=h.mask(x,y)
   q[i/3]=1-ss(.066,.056,u)*ss(-.100,-.088,v)*ss(.050,.036,v)
   if(front>0&&z>f-.024*k){const to=f-.0022*k+nose(h,x,y);p[i+2]=z+(to-z)*front}
   const g=ss(-.02,.03,(z-h.c[2])/k)*ss(-.122,-.10,v);let a=x/k*9.5,b=(v+.02)*5,c=(p[i+2]-h.c[2])/k*10;const l=hypot(a,b,c)||1;nx+=(a/l-nx)*g*.94;ny+=(b/l-ny)*g*.94;nz+=(c/l-nz)*g*.94
  }
  p[i]=slim(h,ch,x,y,z);const l=hypot(nx,ny,nz)||1;n[i]=nx/l;n[i+1]=ny/l;n[i+2]=nz/l
 }
 return n
}
// Everything on the head follows the head bone alone.
function bound(P,N,U,I,bone,col){
 const g=new T.BufferGeometry,n=P.length/3;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2))
 const si=new Uint8Array(n*4),w=new Uint8Array(n*4);for(let i=0;i<n;i++){si[i*4]=bone;w[i*4]=255}g.setAttribute('skinIndex',new T.BufferAttribute(si,4));g.setAttribute('skinWeight',new T.BufferAttribute(w,4,true))
 if(col)g.setAttribute('color',new T.Float32BufferAttribute(col,3))
 g.setIndex(I);g.userData.lod=[g.index,g.index,g.index];g.boundingSphere=new T.Sphere(new T.Vector3(0,1,0),3);return g
}
const FX=.066,FY0=-.094,FY1=.050
export function faceGeometry(ch,bone){
 const h=heads.get(ch),P=[],N=[],U=[],I=[],a=22,b=22
 for(let j=0;j<=b;j++)for(let i=0;i<=a;i++){const u=i/a,v=j/b,x=(u*2-1)*FX*h.k,y=h.ey+(FY0+(FY1-FY0)*v)*h.k,z=h.mask(x,y)+nose(h,x,y)+.0012*h.k;P.push(slim(h,ch,x,y,z),y,z);const l=hypot(x/h.k*9.5,(y-h.ey)/h.k*5+.1,(z-h.c[2])/h.k*10);N.push(x/h.k*9.5/l,((y-h.ey)/h.k*5+.1)/l,(z-h.c[2])/h.k*10/l);U.push(u,v);if(i<a&&j<b){const q=j*(a+1)+i;I.push(q,q+1,q+a+2,q,q+a+2,q+a+1)}}
 return bound(P,N,U,I,bone)
}
// Two dark ovals, all that a face in the crowd needs
export function farEyes(ch){const h=heads.get(ch),o=[];for(const s of[-1,1])for(let i=0;i<8;i++)for(const q of[null,i,i+1]){const a=q===null?0:q*PI/4,r=q===null?0:1,x=(s*.031+r*.0085*cos(a))*h.k,y=h.ey+(r*.012*sin(a)-.003)*h.k;o.push([x,y,h.mask(x,y)+.004*h.k])}return o}
// ------------------------------------------------------------- hair
const STYLE={
 salem:{col:'#212b57',len:.064,lift:.85,sweep:[.2,.7,-.9],bang:.040,rows:4,thick:.024},
 mazen:{col:'#9a3a2c',len:.056,lift:.8,sweep:[-.5,.6,-.7],bang:.032,rows:4,thick:.021},
 rashid:{col:'#4b4468',len:.066,lift:.45,sweep:[.1,-.5,-.6],bang:0,rows:6,thick:.014,back:1},
 nasser:{col:'#3a2634',afro:.034},
 yusuf:{col:'#1f2238',len:.030,lift:1.15,sweep:[0,1,.05],bang:0,rows:6,thick:.015},
 ath1:{col:'#2f4a55',len:.060,lift:.5,sweep:[.9,.2,-.3],bang:.046,rows:4,thick:.024},
 ath2:{col:'#6a3324',len:.050,lift:.7,sweep:[-.2,.35,-.9],bang:0,rows:5,thick:.016},
 kid1:{col:'#2a2b45',len:.066,lift:.6,sweep:[-.3,.6,-.5],bang:.052,rows:4,thick:.024},
 kid2:{col:'#7a4526',afro:.022}}
export const hairColor=ch=>STYLE[ch]?.col||'#2a2233'
export function hairGeometry(ch,bone,under){
 const h=heads.get(ch),s=STYLE[ch]||STYLE.ath2,{k,c,R}=h,P=[],N=[],U=[],I=[];let seed=ch.length*97+ch.charCodeAt(1);const rnd=()=>((seed=(seed*16807)%2147483647)/2147483647)
 // How far down the hair reaches, as an angle from the crown: brow, temple, above the ear, nape
 const line=a=>{const u=abs(Math.atan2(sin(a),cos(a)));return (u<.95?.95+.05*cos(u*3):u<1.25?1.0+(u-.95)/.3*.5:u<1.75?1.50-.10*(u-1.25)/.5:1.40+.62*ss(1.75,2.5,u))}
 const dir=(a,b)=>[sin(b)*sin(a),cos(b),sin(b)*cos(a)],at=(a,b,o)=>{const r=R(a,b)+o*k,d=dir(a,b);return [c[0]+d[0]*r,c[1]+d[1]*r,c[2]+d[2]*r]}
 const NA=40,NB=12,afro=s.afro&&!under?s.afro:0,bump=(a,b)=>afro?afro*(1+.16*sin(a*7+b*3)*sin(b*9)+.10*sin(a*13+1)*sin(b*15+a)):0
 for(let j=0;j<=NB;j++)for(let i=0;i<=NA;i++){const a=i/NA*2*PI,b=line(a)*j/NB,e=ss(1,.84,j/NB),q=at(a,b,under?.0035*e-.003*(1-e):-.004+(.018+bump(a,b))*e),d=dir(a,b);P.push(...q);N.push(...d);U.push(i/NA,1-j/NB);if(i<NA&&j<NB){const o=j*(NA+1)+i;I.push(o,o+NA+1,o+NA+2,o,o+NA+2,o+1)}}
 if(afro){
  // tight curls break the silhouette
  const g=new T.IcosahedronGeometry(1,1),V=g.attributes.position;for(let n=0;n<76;n++){const b=Math.acos(1-2*(n+.5)/76*.62),a=n*2.39996;if(b>line(a)-.06)continue;const q=at(a,b,afro*.86),r=(.017+.006*rnd())*k*(afro/.034*.5+.5),o=P.length/3;for(let i=0;i<V.count;i++){const x=V.getX(i),y=V.getY(i),z=V.getZ(i),d=dir(a,b);P.push(q[0]+x*r,q[1]+y*r,q[2]+z*r);const m=[x*.6+d[0],y*.6+d[1],z*.6+d[2]],l=hypot(...m);N.push(m[0]/l,m[1]/l,m[2]/l);U.push(.5,.5);I.push(o+i)}}
 }else if(!under){
  const lock=(a,b,len,w,flow,lift,curl=.5)=>{len*=1.5;w*=1.55
   const d=dir(a,b),q=at(a,b,.002),t=flow.slice(),dt=t[0]*d[0]+t[1]*d[1]+t[2]*d[2];for(let i=0;i<3;i++)t[i]-=d[i]*dt;let l=hypot(...t)||1;for(let i=0;i<3;i++)t[i]/=l
   const sd=[d[1]*t[2]-d[2]*t[1],d[2]*t[0]-d[0]*t[2],d[0]*t[1]-d[1]*t[0]],o=P.length/3,M=6,K=6
   for(let j=0;j<=M;j++){const u=j/M,e=len*k,up=lift*(u-curl*u*u),al=u*(1-.35*lift)+.25*u*u,r=w*k*(j===M?0:(1-u)**.72*(.72+.9*u*(1-u)*2)),ctr=[0,1,2].map(i=>q[i]+e*(d[i]*up+t[i]*al))
    for(let i=0;i<K;i++){const f=i/K*2*PI,x=cos(f)*r,y=sin(f)*r*.58;P.push(...[0,1,2].map(m=>ctr[m]+sd[m]*x+d[m]*y));const m=[0,1,2].map(m=>sd[m]*cos(f)*.8+d[m]*(sin(f)+.55)),L=hypot(...m)||1;N.push(m[0]/L,m[1]/L,m[2]/L);U.push(i/K,1-u);if(j<M){const A=o+j*K+i,B=o+j*K+(i+1)%K;I.push(A,B,A+K,B,B+K,A+K)}}}
  }
  lock(0,.05,s.len*1.1,s.thick*1.25,s.sweep,s.lift)
  for(let r=1;r<=s.rows;r++){const n=Math.round(5+r*3.1);for(let i=0;i<n;i++){const a=(i+.5*(r%2)+(rnd()-.5)*.4)/n*2*PI,lim=line(a),b=lim*(r/(s.rows+.15))*(1-.02*rnd());if(b>lim-.05)continue
   const d=dir(a,b),down=ss(.5,1.5,b),fl=[d[0]*1.0+s.sweep[0],s.sweep[1]*(1-down)-down*1.1,d[2]*1.0+s.sweep[2]],front=ss(.7,.2,abs(Math.atan2(sin(a),cos(a))))*ss(.5,.8,b)
   if(front>.5&&s.bang)continue
   lock(a,b,s.len*(.72+.5*rnd())*(1-.45*down)*(s.back&&d[2]<-.3?1.5:1),s.thick*(.85+.35*rnd()),fl,s.lift*(1-.55*down))}}
  // the fringe: fewer, longer locks that part to one side
  if(s.bang){const n=7;for(let i=0;i<n;i++){const u=(i/(n-1)*2-1),a=u*.92,L=s.bang*(.74+.42*abs(sin(i*2.3+1)))*(1+.25*abs(u));lock(a,line(a)-.16,L*1.25,s.thick*1.12,[u*.5+s.sweep[0]*.55,-1.25,.15],.52,.95)}}
 }
 const g=bound(P,N,U,I,bone);return g
}
// ------------------------------------------------------------- faces, drawn by hand (almost)
export const FACES=['calm','focus','shout','joy','sad','blink','talk','fierce'],CELL=384
const EYES={salem:['#1f8f86','#7ff0d8',1.0],mazen:['#8a4a1c','#ffc15e',.92],rashid:['#4a4a78','#b7b6f2',.80],hamad:['#5a3a24','#c99a62',.72],nasser:['#5b2f6a','#d79af0',1.0],yusuf:['#9a2f2a','#ff9a6e',.88],maryam:['#2c6f8a','#8fe2f6',1.22],dad:['#54361f','#c08a52',.74],ath1:['#2b5f8c','#8fd0ff',.88],ath2:['#7a5a1a','#f4d06a',.84],kid1:['#2d7a52','#9cf0b8',1.28],kid2:['#8a3f1c','#ffb070',1.28]}
const sheets=new Map
export function faceSheet(ch){
 let t=sheets.get(ch);if(t)return t
 const S=CELL,cv=document.createElement('canvas');cv.width=S*4;cv.height=S*2;const c=cv.getContext('2d'),[deep,light,open]=EYES[ch]||EYES.ath1,old=['hamad','dad'].includes(ch),fem=ch==='maryam',kid=ch.startsWith('kid'),line='#1c1322',brow=old?'#8d8680':fem?'#2a2030':new T.Color(hairColor(ch)).multiplyScalar(.55).getStyle()
 FACES.forEach((mood,n)=>{c.save();c.beginPath();c.rect(n%4*S,(n>>2)*S,S,S);c.clip();c.translate(n%4*S+S/2,(n>>2)*S+S*FY1/(FY1-FY0));c.scale(S/(2*FX*1000),S/((FY1-FY0)*1000)) // millimetres, y down
  const hot=mood==='focus'||mood==='shout'||mood==='fierce',H=(mood==='shout'||mood==='fierce'?1.05:mood==='focus'?.84:mood==='sad'?.72:1)*open
  c.lineCap='round';c.lineJoin='round'
  // warmth on the cheeks
  for(const s of[-1,1]){const g=c.createRadialGradient(s*37,20,1,s*37,20,13);g.addColorStop(0,mood==='joy'||kid||fem?'#ff6a5a4a':'#ff6a5a22');g.addColorStop(1,'#ff6a5a00');c.fillStyle=g;c.fillRect(s*37-14,6,28,28)}
  for(const s of[-1,1]){c.save();c.translate(s*32.5,0);c.scale(s*1.36,1.5) // +x is now outward
   const w=15.5,up=11.5*H,lo=6.2*H
   if(mood==='joy'||mood==='blink'){const d=mood==='joy'?-1:1;c.strokeStyle=line;c.lineWidth=3.1;c.beginPath();c.moveTo(-w+2,d<0?3:1);c.quadraticCurveTo(0,d<0?-11:8.5,w,d<0?2:-1);c.stroke()}
   else{
    const shape=()=>{c.beginPath();c.moveTo(-w+1,3.2);c.quadraticCurveTo(-w*.55,-up*1.08,1,-up);c.quadraticCurveTo(w*.85,-up*.92,w,-1.5);c.quadraticCurveTo(w*.7,lo,0,lo+.6);c.quadraticCurveTo(-w*.65,lo+.3,-w+1,3.2);c.closePath()}
    shape();c.fillStyle='#fffdf8';c.fill();c.save();shape();c.clip()
    const ix=-1.2,iy=-1.6*H,iw=(hot?6.9:7.6)*(.72+.28*open),ih=10.2*(.5+.5*H);const g=c.createLinearGradient(0,iy-ih,0,iy+ih);g.addColorStop(0,line);g.addColorStop(.36,deep);g.addColorStop(1,light)
    c.fillStyle=line;c.beginPath();c.ellipse(ix,iy,iw+1.1,ih+1.1,0,0,7);c.fill();c.fillStyle=g;c.beginPath();c.ellipse(ix,iy,iw,ih,0,0,7);c.fill()
    c.fillStyle='#140d1c';c.beginPath();c.ellipse(ix,iy-.4,iw*.42,ih*.46,0,0,7);c.fill()
    c.fillStyle='#1c13224d';c.fillRect(-w,-up-3,w*2,up*.62+3)
    c.fillStyle='#fff';c.beginPath();c.ellipse(ix-s*2.7,iy-ih*.42,2.5,3.1,0,0,7);c.fill();c.globalAlpha=.85;c.beginPath();c.ellipse(ix+s*2.6,iy+ih*.45,1.4,1.7,0,0,7);c.fill();c.globalAlpha=1;c.restore()
    // the heavy upper lid, tapering in and flicking out
    c.fillStyle=line;c.beginPath();c.moveTo(-w,4);c.quadraticCurveTo(-w*.6,-up*1.24,1,-up-2.3);c.quadraticCurveTo(w*.95,-up*1.1,w+(fem?5:2.6),fem?-5.5:-2.6);c.quadraticCurveTo(w*.7,-up*.66,1,-up+1.1);c.quadraticCurveTo(-w*.5,-up*.86,-w,4);c.fill()
    if(fem)for(const q of[[.72,-8,4.5],[1,-4,5]]){c.strokeStyle=line;c.lineWidth=1.5;c.beginPath();c.moveTo(w*q[0],q[1]*H);c.lineTo(w*q[0]+q[2],q[1]*H-3.4);c.stroke()}
    c.strokeStyle=line;c.lineWidth=1.5;c.beginPath();c.moveTo(w-1,1);c.quadraticCurveTo(w*.62,lo+1.1,w*.05,lo+1);c.stroke()
    c.strokeStyle='#5a2b2066';c.lineWidth=1.1;c.beginPath();c.moveTo(-w*.5,-up-3.6);c.quadraticCurveTo(w*.3,-up-6.4,w*.9,-up*.7-3.4);c.stroke()}
   // brows do most of the acting
   const by=-16.5-3*(open-.9),a=hot?[7.2,-2.5]:mood==='sad'?[-5,3.2]:mood==='joy'?[-1,-3.5]:mood==='talk'?[-1,-2]:[1.6,-1.2],bw=fem?2.2:old?4.6:3.9;c.fillStyle=brow;c.beginPath();c.moveTo(-14,by+a[0]-bw*.35);c.quadraticCurveTo(0,by-4.5,16.5,by+a[1]+1);c.quadraticCurveTo(0,by-4.5+bw*1.5,-14,by+a[0]+bw*.75);c.closePath();c.fill();c.restore()}
  if(mood==='fierce'||mood==='shout'){c.strokeStyle='#5a2b20aa';c.lineWidth=1.3;for(const s of[-1,1]){c.beginPath();c.moveTo(s*3.4,-8);c.lineTo(s*2.2,-15);c.stroke()}}
  // nose: one small shadow under the tip
  c.fillStyle=old?'#5a2b2099':'#5a2b2080';c.beginPath();c.moveTo(-4,44);c.quadraticCurveTo(1,49,6.5,42.5);c.quadraticCurveTo(1.5,46,-4,44);c.fill();c.strokeStyle='#5a2b2040';c.lineWidth=1.3;c.beginPath();c.moveTo(4.5,20);c.quadraticCurveTo(5,34,8,41);c.stroke()
  // mouth
  c.translate(0,64);c.scale(1.35,1.3);const my=0;c.strokeStyle=line;c.fillStyle='#7a1f2c';c.lineWidth=1.9
  const openMouth=(w,h,top=0,teeth=true)=>{c.beginPath();c.moveTo(-w,my+top);c.quadraticCurveTo(0,my-2+top*.2,w,my+top);c.quadraticCurveTo(w*.72,my+h,0,my+h);c.quadraticCurveTo(-w*.72,my+h,-w,my+top);c.closePath();c.fillStyle='#7a1f2c';c.fill();c.save();c.clip();if(teeth){c.fillStyle='#fffaf0';c.fillRect(-w,my-4,w*2,6.6)}c.fillStyle='#f07a72';c.beginPath();c.ellipse(0,my+h+1,w*.62,h*.42,0,0,7);c.fill();c.restore();c.stroke()}
  if(mood==='shout')openMouth(13,17,-3);else if(mood==='joy')openMouth(15,14,-4);else if(mood==='talk')openMouth(8,9,0,false)
  else if(mood==='fierce'){c.beginPath();c.moveTo(-12,my+1);c.quadraticCurveTo(0,my-4,13,my-3);c.lineTo(11,my+5);c.quadraticCurveTo(0,my+6,-10,my+6);c.closePath();c.fillStyle='#fffaf0';c.fill();c.stroke();c.lineWidth=1.1;c.beginPath();c.moveTo(-11,my+2.4);c.lineTo(12,my+.6);c.stroke()}
  else{c.beginPath();const d=mood==='sad'?-4:mood==='focus'?-.6:2.6;c.moveTo(-10,my);c.quadraticCurveTo(0,my+d,10,my-(mood==='calm'?1.2:0));c.stroke();c.lineWidth=1.2;c.strokeStyle='#5a2b2055';c.beginPath();c.moveTo(-3.5,my+6);c.lineTo(3.5,my+6);c.stroke()}
  if(mood==='sad'){c.fillStyle='#8fd8ffdd';c.beginPath();c.moveTo(51,-26);c.quadraticCurveTo(57,-14,51,-11);c.quadraticCurveTo(45,-14,51,-26);c.fill()}
  c.restore()})
 t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;sheets.set(ch,t);return t
}
export function faceMaterial(ch,cell){
 const m=new T.MeshStandardMaterial({map:faceSheet(ch),transparent:true,depthWrite:false,roughness:1,envMapIntensity:.8,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2})
 m.onBeforeCompile=s=>{s.uniforms.uCell=cell;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float uCell;').replace('#include <uv_vertex>','#include <uv_vertex>\nvMapUv=vec2((mod(uCell,4.)+uv.x)*.25,(1.-floor(uCell*.25)+uv.y)*.5);')}
 m.customProgramCacheKey=()=>'face';return m
}
// Which drawing suits the moment. `f` is the pose's [mouth, smile, blink, strain].
export const mood=(f,a)=>f[2]>.6?5:/dunk|block/.test(a)?2:/layup|shoot|charge|steal/.test(a)?7:/sad|tired/.test(a)||a==='stumble'?4:/celebr|cheer|lift/.test(a)?3:a==='talk'?f[0]>.55?6:0:a==='focus'||f[3]>.5?f[0]>.15?7:1:f[1]>.8?3:0
