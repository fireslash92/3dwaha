// الطبيعة: أشجار بأوراق حقيقية ولحاء وجذور، ونخيل بسعف ريشي وعذوق تمر، وصنوبر بأغصان مثقلة بالثلج، وسمر ولبان وقرم،
// وشجيرات مزهرة وعشب كثيف وزهور برية. الأوراق صور صغيرة مرسومة بالكود في لوحة واحدة، تُشكَّل منها كل النباتات
'use strict';

/* =========================================================
   THE LEAF SHEET: one picture holds every leaf, frond, needle and blade; colours come from the geometry,
   so the same sheet serves spring oaks, dry acacias and snowy pines in a single draw call
   ========================================================= */
const LEAF_N=1024;
const LEAF_R={broadA:[0,0,256,256],broadB:[256,0,256,256],pine:[512,0,256,256],pineS:[768,0,256,256],frond:[0,256,1024,192],
  grass:[0,448,256,192],grassB:[256,448,256,192],flowers:[512,448,256,192],reeds:[768,448,256,192],
  acacia:[0,640,256,256],fern:[256,640,512,128],bloom:[768,640,256,256],small:[256,768,256,256],wheat:[512,768,256,192]};
function leafSheet(){
  const N=LEAF_N,cv=document.createElement('canvas');cv.width=cv.height=N;const g=cv.getContext('2d'),R=mulberry(4242);
  const grey=(v,a=1)=>{v=Math.max(0,Math.min(255,Math.round(v*255)));return `rgba(${v},${v},${v},${a})`;};
  const tile=(k,fn)=>{const [x,y,w,h]=LEAF_R[k];g.save();g.beginPath();g.rect(x+2,y+2,w-4,h-4);g.clip();g.translate(x,y);
    g.fillStyle='rgba(190,190,190,.045)';g.fillRect(0,0,w,h);fn(w,h);g.restore();};     // a faint fill keeps the edges from darkening when the picture shrinks
  const leaf=(x,y,a,l,w,v)=>{g.save();g.translate(x,y);g.rotate(a);g.fillStyle=grey(v);g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(l*.35,-w,l,0);g.quadraticCurveTo(l*.35,w,0,0);g.fill();
    g.fillStyle=grey(v*1.13,.75);g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(l*.35,-w,l,0);g.lineTo(0,0);g.fill();
    g.strokeStyle=grey(v*.74,.7);g.lineWidth=1.1;g.beginPath();g.moveTo(0,0);g.lineTo(l*.94,0);g.stroke();g.restore();};
  const spray=(n,len,wid,spread)=>(w,h)=>{g.strokeStyle=grey(.4);g.lineWidth=2;for(let i=0;i<7;i++){const a=i/7*TAU+R();g.beginPath();g.moveTo(w/2,h/2);g.lineTo(w/2+Math.cos(a)*w*.34,h/2+Math.sin(a)*h*.34);g.stroke();}
    for(let i=0;i<n;i++){const k=i/n,a=R()*TAU,r=Math.sqrt(R())*w*spread*(1-k*.25);leaf(w/2+Math.cos(a)*r,h/2+Math.sin(a)*r,a+(R()-.5)*1.5,len*(.75+R()*.5),wid*(.8+R()*.4),.5+k*.4+R()*.1);}};
  tile('broadA',spray(95,46,13,.32));tile('broadB',spray(78,54,16,.3));tile('small',spray(190,24,8,.38));
  tile('acacia',(w,h)=>{for(let i=0;i<34;i++){const k=i/34,a=R()*TAU,r=Math.sqrt(R())*w*.33,x=w/2+Math.cos(a)*r,y=h/2+Math.sin(a)*r,b=a+(R()-.5)*1.8,L=38+R()*18;
    g.save();g.translate(x,y);g.rotate(b);for(let q=0;q<9;q++)for(const s of [-1,1])leaf(q/9*L,0,s*1.05,11*(1-q/14),3.4,.55+k*.38);g.restore();}});
  const needles=snow=>(w,h)=>{const cx=w/2,grey0=grey,grey1=v=>snow?`rgb(${Math.round(v*92)},${Math.round(v*150)},${Math.round(v*138)})`:grey0(v);                                  // a pine bough: the stem runs from the top of the tile (trunk side) to the bottom (tip)
    const twig=(x,y,a,L,v)=>{g.strokeStyle=grey1(.36);g.lineWidth=2.6;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*L,y+Math.sin(a)*L);g.stroke();
      for(let i=0;i<L/2.1;i++){const q=i*2.1,px=x+Math.cos(a)*q,py=y+Math.sin(a)*q,l=15*(1-q/L*.45);for(const s of [-1,1]){const b=a+s*(.72+R()*.3);g.strokeStyle=grey1(v*(.8+R()*.35));g.lineWidth=2;g.beginPath();g.moveTo(px,py);g.lineTo(px+Math.cos(b)*l,py+Math.sin(b)*l);g.stroke();}}};
    for(let i=0;i<9;i++){const y=14+i*23,L=(30+i*8)*(i>6?.8:1);for(const s of [-1,1])twig(cx,y,Math.PI/2-s*(.95-i*.03),L,.58+i*.03);}
    twig(cx,6,Math.PI/2,h-34,.84);
    if(snow)for(let i=0;i<9;i++){const y=14+i*23,L=(30+i*8)*(i>6?.8:1);for(const s of [-1,1,0]){const a=Math.PI/2-s*(.95-i*.03);for(let q=6;q<L;q+=6){g.fillStyle='rgba(255,255,255,.97)';g.beginPath();g.ellipse(cx+Math.cos(a)*q,y+Math.sin(a)*q-2,7,5.4,a,0,TAU);g.fill();}}}};
  tile('pine',needles(false));tile('pineS',needles(true));
  tile('frond',(w,h)=>{const mid=h/2;                                        // a date-palm frond: spine from left (crown) to right (tip), narrow leaflets both sides
    for(const pass of [0,1])for(let i=0;i<78;i++){const k=i/78,x=22+k*(w-60),L=(h*.5-6)*Math.min(1,.35+k*3.2)*(1-Math.pow(k,3)*.72);for(const s of [-1,1]){const a=s*(1.12-k*.62+(R()-.5)*.16);
      leaf(x,mid,a,Math.min(L/Math.max(.32,Math.sin(Math.abs(a))),h*.78),4.6,(pass?.8:.58)+R()*.16);}}
    g.strokeStyle=grey(.95);g.lineWidth=6;g.beginPath();g.moveTo(0,mid);g.lineTo(w*.55,mid);g.stroke();g.lineWidth=3;g.beginPath();g.moveTo(w*.5,mid);g.lineTo(w-26,mid);g.stroke();});
  tile('fern',(w,h)=>{const mid=h/2;for(let i=0;i<34;i++){const k=i/34,x=10+k*(w-34),L=(h*.46)*Math.sin(Math.PI*Math.min(1,.18+k*.84));for(const s of [-1,1])leaf(x,mid,s*(1.2-k*.35),L,7,.6+R()*.25);}
    g.strokeStyle=grey(.5);g.lineWidth=3;g.beginPath();g.moveTo(0,mid);g.lineTo(w-20,mid);g.stroke();});
  const blades=(n,hgt,wid,lean)=>(w,h)=>{for(let i=0;i<n;i++){const x=w*(.16+R()*.68),H=h*hgt*(.55+R()*.45),dx=(R()-.5)*w*lean+(x-w/2)*.35,v=.55+R()*.4,q=wid*(.7+R()*.6);
    const gr=g.createLinearGradient(0,h,0,h-H);gr.addColorStop(0,grey(v*.86));gr.addColorStop(1,grey(Math.min(1,v*1.15)));g.fillStyle=gr;
    g.beginPath();g.moveTo(x-q,h);g.quadraticCurveTo(x-q*.6+dx*.2,h-H*.6,x+dx,h-H);g.quadraticCurveTo(x+q*.9+dx*.25,h-H*.55,x+q,h);g.fill();}};
  tile('grass',blades(34,.9,5,.42));tile('grassB',blades(22,.98,6,.6));
  tile('wheat',(w,h)=>{blades(16,.7,4,.4)(w,h);for(let i=0;i<12;i++){const x=w*(.15+R()*.7),H=h*(.7+R()*.24),dx=(x-w/2)*.35;g.strokeStyle=grey(.8);g.lineWidth=2;g.beginPath();g.moveTo(x,h);g.quadraticCurveTo(x,h-H*.6,x+dx,h-H);g.stroke();
    for(let q=0;q<7;q++)for(const s of [-1,1])leaf(x+dx,h-H+q*6,-Math.PI/2+s*.6,13,3.4,.9+R()*.1);}});
  tile('reeds',(w,h)=>{for(let i=0;i<20;i++){const x=w*(.14+R()*.72),H=h*(.6+R()*.36),dx=(x-w/2)*.3;const v=.55+R()*.35;g.strokeStyle=grey(v);g.lineWidth=4+R()*2;g.beginPath();g.moveTo(x,h);g.quadraticCurveTo(x,h-H*.6,x+dx,h-H);g.stroke();
    if(i%3===0){g.fillStyle='rgb(150,100,62)';g.beginPath();g.ellipse(x+dx,h-H+9,5.5,15,dx*.004,0,TAU);g.fill();}}});
  tile('flowers',(w,h)=>{blades(12,.5,4,.4)(w,h);for(let i=0;i<13;i++){const x=w*(.14+R()*.72),H=h*(.42+R()*.42);g.strokeStyle='rgb(92,128,58)';g.lineWidth=2.6;g.beginPath();g.moveTo(x,h);g.lineTo(x+(x-w/2)*.12,h-H);g.stroke();
    const fx=x+(x-w/2)*.12,fy=h-H,r=11+R()*4;for(let k=0;k<6;k++){const a=k/6*TAU+R()*.3;g.fillStyle=k%2?'rgb(255,255,255)':'rgb(232,232,236)';g.beginPath();g.ellipse(fx+Math.cos(a)*r*.62,fy+Math.sin(a)*r*.5,r*.55,r*.36,a,0,TAU);g.fill();}
    g.fillStyle='rgb(246,190,60)';g.beginPath();g.arc(fx,fy,r*.34,0,TAU);g.fill();}});
  tile('bloom',(w,h)=>{for(let i=0;i<120;i++){const k=i/120,a=R()*TAU,r=Math.sqrt(R())*w*.38,x=w/2+Math.cos(a)*r,y=h/2+Math.sin(a)*r,q=11+R()*5,v=.68+k*.32;for(let p=0;p<3;p++){const b=a+p/3*TAU;leaf(x,y,b,q*1.35,q*.62,v);}
    g.fillStyle='rgb(255,246,200)';g.beginPath();g.arc(x,y,2.2,0,TAU);g.fill();}});
  return cv;
}
function leafMat(){
  const s=GL.scene;if(GL.mats.leaf&&GL.mats.leaf.getScene()===s)return GL.mats.leaf;
  const t=new BABYLON.DynamicTexture('leaves',leafSheet(),s,true,BABYLON.Texture.TRILINEAR_SAMPLINGMODE);t.hasAlpha=true;t.update(true);t.anisotropicFilteringLevel=GL.coarse?2:6;
  t.wrapU=t.wrapV=BABYLON.Texture.CLAMP_ADDRESSMODE;
  const m=new BABYLON.StandardMaterial('leaf',s);m.diffuseTexture=t;m.alphaCutOff=.36;m.specularColor=BABYLON.Color3.Black();m.backFaceCulling=false;m.maxSimultaneousLights=6;
  glWindPlugin(m);if(typeof glSeeThrough==='function')glSeeThrough(m);if(typeof glToonPlugin==='function')glToonPlugin(m,{toon:.5,rim:.1});
  return GL.mats.leaf=m;
}

/* ---------- building blocks ---------- */
const v3n=a=>{const l=Math.hypot(a[0],a[1],a[2])||1;return [a[0]/l,a[1]/l,a[2]/l];};
const v3x=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const v3m=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k];
function Plant(seed){this.R=mulberry(seed);this.p=[];this.n=[];this.c=[];this.i=[];this.leaf={p:[],n:[],c:[],u:[],i:[]};}
// four corners a,b (top left, top right), c,d (bottom right, bottom left); the picture's top edge lies on a–b
Plant.prototype.card=function(a,b,c,d,rect,nr,ct,cb,uv){
  const L=this.leaf,k=L.p.length/3,[x,y,w,h]=LEAF_R[rect],e=2,N=LEAF_N,u0=(x+e)/N,u1=(x+w-e)/N,v0=1-(y+e)/N,v1=1-(y+h-e)/N,q=uv?uv.map(([s,t])=>[u0+(u1-u0)*s,v0+(v1-v0)*t]):[[u0,v0],[u1,v0],[u1,v1],[u0,v1]];
  [a,b,c,d].forEach((pt,j)=>{L.p.push(...pt);const n1=Array.isArray(nr[0])?nr[j]:nr;L.n.push(...n1);const cc=j<2?ct:cb;L.c.push(cc[0],cc[1],cc[2],1);L.u.push(q[j][0],q[j][1]);});
  L.i.push(k,k+1,k+2,k,k+2,k+3);
};
// a bent tube with its own colours: trunks, branches and roots
Plant.prototype.tube=function(path,rad,sides,colA,colB,ribs=0){
  const ca=hex3(colA),cb=hex3(colB||colA),b=this.p.length/3,R=this.R;
  path.forEach((q,j)=>{const t=v3n(path[Math.min(path.length-1,j+1)].map((v,k)=>v-path[Math.max(0,j-1)][k])),sx=v3n(v3x(t,Math.abs(t[2])>.9?[1,0,0]:[0,0,1])),sy=v3x(sx,t);
    for(let k=0;k<=sides;k++){const a=k/sides*TAU,cs=Math.cos(a),sn=Math.sin(a),r=rad[j]*(1+(ribs?ribs*Math.sin(a*5+j):0)),n=[sx[0]*cs+sy[0]*sn,sx[1]*cs+sy[1]*sn,sx[2]*cs+sy[2]*sn];
      this.p.push(q[0]+n[0]*r,q[1]+n[1]*r,q[2]+n[2]*r);this.n.push(...n);const m=(j/(path.length-1))*.6+((k*7+j*3)%5)*.1,sh=.86+((k*5+j*2)%4)*.07;this.c.push((ca[0]+(cb[0]-ca[0])*m)*sh,(ca[1]+(cb[1]-ca[1])*m)*sh,(ca[2]+(cb[2]-ca[2])*m)*sh,1);}});
  const w=sides+1;for(let j=0;j<path.length-1;j++)for(let k=0;k<sides;k++){const a=b+j*w+k;this.i.push(a,a+1,a+w,a+1,a+w+1,a+w);}
};
// a dark, plain core inside the leaves: closes gaps and gives a full shadow
Plant.prototype.core=function(x,y,z,rx,ry,rz,col){
  const pr=protoOf('leafcore',()=>[shp(ico(1,1),'#ffffff',0,0,0)],false),c=hex3(col),b=this.p.length/3;
  for(let k=0;k<pr.p.length;k+=3){this.p.push(x+pr.p[k]*rx,y+pr.p[k+1]*ry,z+pr.p[k+2]*rz);this.n.push(...v3n([pr.n[k],pr.n[k+1]+.3,pr.n[k+2]]));const h=.75+.35*(pr.p[k+1]*.5+.5);this.c.push(c[0]*h,c[1]*h,c[2]*h,1);}
  for(const i of pr.i)this.i.push(b+i);
};
// a rounded mass of leaves: overlapping cards that face outward, lit as one soft volume
Plant.prototype.clump=function(x,y,z,rx,ry,rz,n,size,rects,pal,C,span,core=true){
  const R=this.R,cs=pal.map(hex3);if(core)this.core(x,y,z,rx*.72,ry*.72,rz*.72,pal[0]);
  for(let i=0;i<n;i++){const yy=1-(i+.5)/n*1.62,rr=Math.sqrt(Math.max(0,1-yy*yy)),a=i*2.39996+R()*.5,d=[Math.cos(a)*rr,yy,Math.sin(a)*rr];
    const p=[x+d[0]*rx*.74,y+d[1]*ry*.74,z+d[2]*rz*.74],f=v3n([d[0]+(R()-.5)*.8,d[1]+.25+(R()-.5)*.7,d[2]+(R()-.5)*.8]),r0=v3n(v3x(f,Math.abs(f[1])>.92?[1,0,0]:[0,1,0])),u0=v3x(r0,f),tw=R()*TAU,cw=Math.cos(tw),sw=Math.sin(tw),s=size*(.8+R()*.45)*.5;
    const r=[(r0[0]*cw+u0[0]*sw)*s,(r0[1]*cw+u0[1]*sw)*s,(r0[2]*cw+u0[2]*sw)*s],u=[(u0[0]*cw-r0[0]*sw)*s,(u0[1]*cw-r0[1]*sw)*s,(u0[2]*cw-r0[2]*sw)*s];
    const nr=v3n([(p[0]-C[0])/span[0]*.7+d[0]*.7,(p[1]-C[1])/span[1]*.7+d[1]*.6+.35,(p[2]-C[2])/span[2]*.7+d[2]*.7]);
    const hk=Math.max(0,Math.min(1,.5+(p[1]-C[1])/span[1]*.42+d[1]*.22+(R()-.5)*.22)),col=hk<.5?v3m(cs[0],cs[1],hk*2):v3m(cs[1],cs[2],hk*2-1);
    const q=(a1,b1)=>[p[0]+r[0]*a1+u[0]*b1,p[1]+r[1]*a1+u[1]*b1,p[2]+r[2]*a1+u[2]*b1];
    this.card(q(-1,1),q(1,1),q(1,-1),q(-1,-1),rects[i%rects.length],nr,col,col);}
};
// a frond: a folded strip that arches out of the crown and droops at the tip
Plant.prototype.frond=function(o,ang,rise,L,wid,droop,cols,rect='frond',seg=5){
  const cs=cols.map(hex3),dx=Math.cos(ang),dz=Math.sin(ang),side=[-dz,0,dx];let x=o[0],y=o[1],z=o[2],e=rise;const st=L/seg,row=[];
  for(let j=0;j<=seg;j++){const k=j/seg,w=wid*(j===0?.45:1)*.5,up=v3n([-dx*Math.sin(e),Math.cos(e),-dz*Math.sin(e)]),fold=.42*w;
    row.push({m:[x,y,z],l:[x-side[0]*w-up[0]*fold,y-up[1]*fold,z-side[2]*w-up[2]*fold],r:[x+side[0]*w-up[0]*fold,y-up[1]*fold,z+side[2]*w-up[2]*fold],
      nl:v3n([up[0]-side[0]*.45,up[1]+.15,up[2]-side[2]*.45]),nr:v3n([up[0]+side[0]*.45,up[1]+.15,up[2]+side[2]*.45]),c:v3m(cs[0],cs[1],k),k});
    x+=dx*Math.cos(e)*st;z+=dz*Math.cos(e)*st;y+=Math.sin(e)*st;e-=droop*(.6+k*.9)/seg*2;}
  for(let j=0;j<seg;j++){const a=row[j],b=row[j+1];
    this.card(b.l,b.m,a.m,a.l,rect,[b.nl,b.nl,a.nl,a.nl],b.c,a.c,[[b.k,0],[b.k,.5],[a.k,.5],[a.k,0]]);
    this.card(b.m,b.r,a.r,a.m,rect,[b.nr,b.nr,a.nr,a.nr],b.c,a.c,[[b.k,.5],[b.k,1],[a.k,1],[a.k,.5]]);}
};
// upright cards crossing at the foot: grass, reeds, flowers
Plant.prototype.cross=function(x,z,w,h,n,rect,cb,ct,lean=.18){
  const b=hex3(cb),t=hex3(ct),R=this.R,a0=R()*Math.PI;
  for(let i=0;i<n;i++){const a=a0+i/n*Math.PI,cx=Math.cos(a)*w/2,cz=Math.sin(a)*w/2,lx=-Math.sin(a)*h*lean*(i%2?1:-1),lz=Math.cos(a)*h*lean*(i%2?1:-1);
    this.card([x-cx+lx,h,z-cz+lz],[x+cx+lx,h,z+cz+lz],[x+cx,-.4,z+cz],[x-cx,-.4,z-cz],rect,[0,1,0],t,b);}
};
Plant.prototype.solid=function(pr,x=0,y=0,z=0,s=1){const b=this.p.length/3;for(let k=0;k<pr.p.length;k+=3){this.p.push(x+pr.p[k]*s,y+pr.p[k+1]*s,z+pr.p[k+2]*s);this.n.push(pr.n[k],pr.n[k+1],pr.n[k+2]);}this.c.push(...pr.c);for(const i of pr.i)this.i.push(b+i);};
const plantOf=(key,seed,make)=>PROTO[key]||(PROTO[key]=(()=>{const p=new Plant(seed);make(p,p.R);return {p:p.p,n:p.n,c:p.c,i:p.i,leaf:p.leaf};})());

/* ---------- the plants ---------- */
const OAK3=[['#2f5a24','#5b8f35','#a3c653'],['#2a5530','#4c8640','#8fbf5c'],['#3f5a1f','#7a9434','#c2c552']];
function oakProto(i){const v=((i%3)+3)%3;return plantOf('oak'+v,31+v*17,(P,R)=>{
  const bark='#5b4028',barkL='#8f6d48',lean=[2,-3,1][v],top=[lean*2,40,0];
  P.tube([[0,-2,0],[lean*.3,6,0],[lean,20,1],[lean*1.6,32,0],top],[8.6,5.6,4.4,3.8,2.6],8,bark,barkL,.1);
  for(let k=0;k<5;k++){const a=k/5*TAU+v;P.tube([[Math.cos(a)*3,6,Math.sin(a)*3],[Math.cos(a)*8,1.6,Math.sin(a)*8],[Math.cos(a)*13,-1.5,Math.sin(a)*13]],[2.6,1.9,.6],5,bark,barkL);}
  const B=[[-23,54,4,18],[23,56,3,18],[-10,77,-4,18],[13,76,-7,17],[1,62,-17,18],[0,64,15,18],[1,88,0,14],[-27,66,-9,12],[27,68,8,12]];
  B.forEach(([x,y,z,r],k)=>{x+=(R()-.5)*7;y+=(R()-.5)*6;if(k<6)P.tube([[lean*1.4,28+k*1.5,0],[x*.5,y*.55+14,z*.5],[x*.8,y-4,z*.8]],[2.4,1.7,.8],5,bark,barkL);
    P.clump(x,y,z,r*1.12,r*.92,r*1.05,k<6?13:9,r*1.62,['broadA','broadB'],OAK3[v],[0,66,0],[38,30,34]);});});}
const PINE3=[['#1c3f2c','#2f6a42','#6a9d58'],['#1d3a34','#2c6152','#6b9a70']];
function pineProto(i,snow){const v=((i%2)+2)%2;return plantOf('pine'+v+(snow?'s':''),61+v*9,(P,R)=>{
  P.tube([[0,-2,0],[0,5,0],[.6,50,0],[0,100,0]],[6.4,4,2.6,.5],7,'#4f3826','#7a5a3e',.08);
  const T=snow?['#8f9f9c','#dfe8ea','#ffffff']:PINE3[v],rows=8;
  for(let k=0;k<rows;k++){const q=k/(rows-1),y=22+q*70,rad=33*(1-q)*(1-q*.12)+7,n=Math.round(10-q*4),drop=.5-.12*q;
    P.core(0,y-1,0,rad*.42,9,rad*.42,snow?'#2c4a44':T[0]);
    for(let j=0;j<n;j++){const a=j/n*TAU+k*.7+(R()-.5)*.25,L=rad*(.9+R()*.25),w=L*(.78+q*.25),dx=Math.cos(a),dz=Math.sin(a),sx=-dz*w*.5,sz=dx*w*.5,dy=-L*drop,o=1.2;
      const nr=v3n([dx*.75,.85,dz*.75]),ti=v3m(hex3(T[1]),hex3(T[2]),.25+q*.6+R()*.15),ba=v3m(hex3(T[0]),hex3(T[1]),.4+q*.4);
      P.card([dx*o-sx*.8,y+4,dz*o-sz*.8],[dx*o+sx*.8,y+4,dz*o+sz*.8],[dx*L+sx,y+4+dy,dz*L+sz],[dx*L-sx,y+4+dy,dz*L-sz],snow?'pineS':'pine',nr,ba,ti);}}
  for(let j=0;j<4;j++){const a=j/4*Math.PI,c=hex3(T[2]);P.card([Math.cos(a)*1,106,Math.sin(a)*1],[-Math.cos(a)*1,106,-Math.sin(a)*1],[-Math.cos(a)*8,84,-Math.sin(a)*8],[Math.cos(a)*8,84,Math.sin(a)*8],snow?'pineS':'pine',[0,1,0],c,c);}});}
function palmProto(i,bare){const v=((i%3)+3)%3;return plantOf('palm'+v+(bare?'b':''),91+v*13,(P,R)=>{
  const lean=[9,2,-7][v],H=78,px=t=>lean*t*t;
  // the trunk: rings of old frond stumps, each a little wider at its top
  const rings=13;for(let k=0;k<rings;k++){const t0=k/rings,t1=(k+1)/rings,r=(k===0?6.6:4.5-t0*.9);P.tube([[px(t0),t0*H-(k?0:2),0],[px(t1),t1*H+.6,0]],[r*(k?.86:1.15),r*1.1],8,k%2?'#6a4e33':'#7c5d3e','#a98659');}
  const o=[px(1),H,0];P.core(o[0],o[1]+1,0,6,7,6,'#6b5a30');
  const g=[['#5a7a34','#8fb04a'],['#44702f','#79a544'],['#3a6330','#6b9a44']];
  const ring=(n,rise,L,dr,c,off)=>{for(let k=0;k<n;k++){const a=k/n*TAU+off+(R()-.5)*.24;P.frond([o[0]+Math.cos(a)*2,o[1]+4+(rise>.7?3:0),Math.sin(a)*2],a,rise+(R()-.5)*.18,L*(.92+R()*.16),17,dr,c);}};
  ring(5,1.12,40,.62,g[0],.2);ring(8,.66,48,.72,g[1],.5);ring(8,.18,47,.66,g[2],.1);ring(6,-.42,36,.42,['#7a6a34','#a8924c'],.7);
  if(!bare)for(let k=0;k<5;k++){const a=k/5*TAU+.4,x=o[0]+Math.cos(a)*9.5,z=Math.sin(a)*9.5,y=H-7;                                                   // bunches of dates on arched stalks
    P.tube([[o[0]+Math.cos(a)*3,H+3,Math.sin(a)*3],[o[0]+Math.cos(a)*7.5,H+3,Math.sin(a)*7.5],[x,y+4,z]],[.9,.8,.6],4,'#d08a2c','#e0a340');
    const d=protoOf('datebunch'+k%2,()=>{const q=[];for(let j=0;j<15;j++){const b=j*2.4,yy=-j*.75,r=3.1*Math.sin(Math.PI*(j+2)/18);q.push(shp(ico(1.25,1),['#b0561c','#d9862a','#8a3a16'][(j+k)%3],Math.cos(b)*r,yy,Math.sin(b)*r,{s:[1,1.35,1]}));}return q;},false);P.solid(d,x,y+4,z,1);}
});}
function acaciaProto(i){const v=((i%3)+3)%3;return plantOf('acacia'+v,131+v*7,(P,R)=>{
  const pal=[['#4a5a24','#7f9440','#b9bf63'],['#55602a','#8a9a48','#c6c56c'],['#445526','#71883a','#a9b45a']][v],b='#54402c',bl='#8a6c4c';
  P.tube([[0,-2,0],[-1,8,0],[-4,24,1],[-3,38,0]],[7,4.4,3.6,3],7,b,bl,.12);
  const T=[[-30,60,4],[26,63,-3],[-6,70,-15],[4,66,16],[-16,72,-2],[14,75,4]];
  T.forEach(([x,y,z])=>P.tube([[-3,36,0],[x*.35-2,48,z*.35],[x*.85,y-3,z*.85]],[2.7,1.9,.7],5,b,bl));
  T.forEach(([x,y,z],k)=>P.clump(x,y+2,z,20,6.5,17,12,23,['acacia'],pal,[0,60,0],[46,16,30]));});}
function frankProto(i){const v=((i%3)+3)%3;return plantOf('frank'+v,171+v*11,(P,R)=>{
  const pal=[['#6a7a44','#97a662','#c9cc8c'],['#5f7240','#8a9c5a','#bcc684'],['#74824a','#a2ae6a','#d2d296']][v],b='#a08a6c',bl='#d8c6a4';     // peeling, papery bark
  P.tube([[0,-2,0],[0,5,0],[2,14,0],[0,22,0]],[10,6.6,5.2,4.4],8,b,bl,.16);
  const T=[[-21,46,3],[21,45,2],[-7,54,-11],[9,56,-6],[3,50,12],[-13,58,2]];
  T.forEach(([x,y,z],k)=>{P.tube([[k%2?2:-2,16,0],[x*.55,26+k*2,z*.5],[x*.9,y-14,z*.7],[x,y-2,z]],[3.6,2.7,1.8,.7],6,b,bl,.1);P.clump(x,y+2,z,10.5,7,9.5,9,15,['small'],pal,[0,48,0],[30,16,18]);});});}
function mangroveProto(i){const v=((i%3)+3)%3;return plantOf('mangrove'+v,211+v*7,(P,R)=>{
  const pal=[['#22452a','#3f7038','#86ab50'],['#1f4433','#397050','#7cae72'],['#33481f','#5a7634','#a0ae52']][v],b='#4a3828',bl='#7a6148';
  for(let k=0;k<9;k++){const a=k/9*TAU+R()*.3,r=15+R()*6;P.tube([[Math.cos(a)*2,28,Math.sin(a)*2],[Math.cos(a)*r*.65,22,Math.sin(a)*r*.6],[Math.cos(a)*r,8,Math.sin(a)*r*.85],[Math.cos(a)*r*1.08,-2,Math.sin(a)*r*.92]],[1.7,1.6,1.3,1],5,b,bl);}
  P.tube([[0,22,0],[1,38,0],[0,54,0]],[4.4,3.6,2.2],7,b,bl,.1);
  [[-21,58,3,17],[21,60,2,17],[0,66,-15,17],[1,64,15,17],[-9,80,-2,16],[13,79,-5,14]].forEach(([x,y,z,r])=>{P.tube([[0,40,0],[x*.8,y-3,z*.8]],[2,.8],5,b,bl);P.clump(x,y,z,r*1.1,r*.8,r,12,r*1.5,['small','broadB'],pal,[0,66,0],[36,24,30]);});});}
function deadProto(dry){return plantOf(dry?'deaddry':'dead',251,(P,R)=>{const b='#4a382c',bl='#7d6654';
  P.tube([[0,-2,0],[0,5,0],[2,20,0],[0,34,1]],[6,3.6,2.8,2.2],7,b,bl,.14);
  [[-16,58,2],[18,60,-3],[4,66,-8],[-5,54,10],[24,44,4],[-24,42,-3]].forEach(([x,y,z],k)=>{const s=[k%2?1:0,20+k*2.4,0],m=[x*.55,(s[1]+y)*.52,z*.6];P.tube([s,m,[x,y,z]],[2.2,1.4,.35],5,b,bl);
    for(let j=0;j<3;j++){const q=v3m(m,[x,y,z],.2+j*.3);P.tube([q,[q[0]+(R()-.5)*18,q[1]+7+R()*8,q[2]+(R()-.5)*14]],[.8,.2],4,b,bl);}
    if(!dry)P.core(m[0],m[1]+1.8,m[2],5.5,1.6,3.4,'#e9f1f6');});});}
const BLOOMS=['#e23d86','#f2f0ea','#e8622c','#c23fd0','#f0b52e'];
function bushProto(v){const k=((v%5)+5)%5;return plantOf('bush'+k,281+k*5,(P,R)=>{const pal=k%2?['#24502a','#46803a','#8ab552']:['#2c5524','#558a34','#a2c258'];
  [[-9,8,2,11],[9,8,1,11],[0,14,0,12],[0,8,-8,10]].forEach(([x,y,z,r])=>P.clump(x,y,z,r,r*.85,r*.95,10,r*1.5,['small'],pal,[0,8,0],[18,12,14]));
  if(k!==1){const c=BLOOMS[k];for(let j=0;j<7;j++){const a=j*2.4,q=j/7,x=Math.cos(a)*(5+q*9),z=Math.sin(a)*(4+q*8)-2,y=21-q*9;const n=v3n([x*.05,1,z*.06-.35]),s=6.4,cc=hex3(c),cd=[cc[0]*.82,cc[1]*.8,cc[2]*.84];
      const r=v3n(v3x(n,[0,0,1])),u=v3x(r,n),p=[x,y,z],g=(a1,b1)=>[p[0]+(r[0]*a1+u[0]*b1)*s,p[1]+(r[1]*a1+u[1]*b1)*s,p[2]+(r[2]*a1+u[2]*b1)*s];P.card(g(-1,1),g(1,1),g(1,-1),g(-1,-1),'bloom',n,cc,cd);}}});}
function tuftProto(kind,v){const k=((v%2)+2)%2;return plantOf(kind+k,311+k*3+kind.length*7,(P,R)=>{
  if(kind==='reeds'){P.cross(0,0,30,40,4,'reeds',k?'#5a6a36':'#66763c',k?'#a8b468':'#b8b870',.1);P.cross(7,-4,20,30,2,'grassB','#5a6a36','#a0ae5c',.2);}
  else if(kind==='fern')for(let j=0;j<11;j++)P.frond([0,3,0],j/11*TAU+k,.95-(j%3)*.22,21+(j%3)*4,10,.95,['#2f6428','#7fae4a'],'fern',4);
  else{const pal=k?['#5a5a2e','#8f8c4e','#bdb473']:['#54562c','#84864a','#b2ac6c'];[[-6,6,1,8],[6,6,-2,8],[0,10,1,7]].forEach(([x,y,z,r])=>P.clump(x,y,z,r,r*.72,r*.9,8,r*1.55,['small'],pal,[0,6,0],[14,9,10]));P.cross(0,-6,24,15,2,'grassB','#77703c','#c4b874',.3);}});}
// a tuft of grass; its colour is taken from the painted earth under it, so roots melt into the ground
function grassProto(k=0){return plantOf('grass'+k,341+k,P=>{if(k===2)P.cross(0,0,15,14,2,'flowers','#c8c8c8','#ffffff',.12);else if(k===3)P.cross(0,0,17,17,2,'wheat','#d0d0d0','#ffffff',.2);else P.cross(0,0,19,k?16:12,k?3:2,k?'grassB':'grass','#dcdcdc','#ffffff',.22);});}
// weathered stone: rounded boulders with chipped edges, a darker foot, and moss, snow or coral on top
function rockProto(kind,v){const c=ROCK_COL[kind]||ROCK_COL.wadi,k=((v%3)+3)%3;return plantOf('rock'+kind+k,371+k*19+kind.length,(P,R)=>{
  const boulder=(x,y,z,sx,sy,sz,col,capCol)=>{const m=MB().CreateIcoSphere('r',{radius:1,subdivisions:3,flat:false,updatable:false},GL.scene),ps=m.getVerticesData('position'),ix=m.getIndices(),b0=[R()*9,R()*9,R()*9],cuts=[];for(let q=0;q<9;q++)cuts.push([...v3n([R()-.5,(R()-.35),R()-.5]),.66+R()*.24]);m.dispose();
    const cc=hex3(col),cp=capCol?hex3(capCol):null,cp_=u=>cp?cp[u]*(kind==='mossrock'?.74:1):0,pts=[];
    for(let q=0;q<ps.length;q+=3){let d=[ps[q],ps[q+1],ps[q+2]],r=1+.07*Math.sin(d[0]*5+b0[0])*Math.sin(d[1]*6+b0[1])+.05*Math.sin(d[2]*9+b0[2]);d=d.map(a=>a*r);for(const h of cuts){const e=d[0]*h[0]+d[1]*h[1]+d[2]*h[2]-h[3];if(e>0)d=[d[0]-h[0]*e*.92,d[1]-h[1]*e*.92,d[2]-h[2]*e*.92];}pts.push(d);}
    for(let q=0;q<ix.length;q+=3){const t=[pts[ix[q]],pts[ix[q+1]],pts[ix[q+2]]].map(d=>[x+d[0]*sx,Math.max(-1.5,y+d[1]*sy),z+d[2]*sz]);let n=v3n(v3x([t[1][0]-t[0][0],t[1][1]-t[0][1],t[1][2]-t[0][2]],[t[2][0]-t[0][0],t[2][1]-t[0][1],t[2][2]-t[0][2]]));
      const mid=[(t[0][0]+t[1][0]+t[2][0])/3-x,(t[0][1]+t[1][1]+t[2][1])/3-y,(t[0][2]+t[1][2]+t[2][2])/3-z];if(n[0]*mid[0]/sx+n[1]*mid[1]/sy+n[2]*mid[2]/sz<0)n=n.map(a=>-a);
      const b=this_p.length/3;t.forEach((p,j)=>{this_p.push(...p);const s=v3n([p[0]-x,(p[1]-y)*1.1,p[2]-z]);P.n.push(...v3n(v3m(s,n,.68)));const h=.74+.3*Math.max(0,Math.min(1,p[1]/(sy*1.7))),cu=cp?Math.max(0,Math.min(1,((s[1]*.6+n[1]*.4)-.5)/.32))*Math.max(0,Math.min(1,(p[1]-y)/(sy*.5))):0,cap=cu*cu*(3-2*cu)*(kind==='snowrock'?1:.72),l=h*(1+(R()-.5)*.05);for(let u=0;u<3;u++)P.c.push(cc[u]*l*(1-cap)+cp_(u)*cap);P.c.push(1);});P.i.push(b,b+1,b+2);}};
  const this_p=P.p,cap=kind==='snowrock'||kind==='mossrock'||kind==='mudrock'?c[2]:null;
  if(kind==='mesa'){[[0,0,20,13,19,c[0]],[1,13,17,8,16,c[1]],[-1,25,14,9,13,c[0]],[1,34,12,4,11,c[2]]].forEach(([x,y,w,h,d,col],q)=>boulder(x+(k-1)*q,y+h*.6,0,w,h,d,col));boulder(k%2?19:-18,6,-9,10,8,9,c[1]);boulder(k%2?-14:15,3,-14,5,4,5,c[2]);return;}
  boulder(0,8,0,22,k===1?21:16,17,c[0],cap);boulder(k===1?-15:14,5,-8,12,9,10,c[1],cap);if(k)boulder(k===1?13:-14,3,-11,6,4.5,6,c[1],null);
  if(kind==='coral')for(let q=0;q<4;q++){const a=q*1.7;P.tube([[Math.cos(a)*7,16,Math.sin(a)*5],[Math.cos(a)*9,24,Math.sin(a)*6],[Math.cos(a)*8,30,Math.sin(a)*8]],[2.4,1.9,1],5,c[2],'#f0a080');}});}

/* =========================================================
   LEAVES IN THE SCENE: gathered beside the solid shapes, one draw call per sixty thousand points
   ========================================================= */
function LeafGeo(){this.p=[];this.n=[];this.c=[];this.u=[];this.i=[];this.out=[];}
LeafGeo.prototype.flush=function(){if(!this.i.length)return;const m=new BABYLON.Mesh('leaves',GL.scene),vd=new BABYLON.VertexData();vd.positions=this.p;vd.normals=this.n;vd.colors=this.c;vd.uvs=this.u;vd.indices=this.i;vd.applyToMesh(m);this.out.push(m);this.p=[];this.n=[];this.c=[];this.u=[];this.i=[];};
LeafGeo.prototype.add=function(L,top,sway,x,y,z,ry,sx,sy,sz,tint,foot){
  const nv=L.p.length/3;if(this.p.length/3+nv>60000)this.flush();const b=this.p.length/3,cs=Math.cos(ry),sn=Math.sin(ry),[tr,tg,tb]=tint||[1,1,1];
  for(let k=0;k<nv;k++){const px=L.p[k*3]*sx,py=L.p[k*3+1]*sy,pz=L.p[k*3+2]*sz,nx=L.n[k*3],nz=L.n[k*3+2];this.p.push(x+px*cs+pz*sn,y+py,z-px*sn+pz*cs);this.n.push(nx*cs+nz*sn,L.n[k*3+1],-nx*sn+nz*cs);
    this.c.push(L.c[k*4]*tr,L.c[k*4+1]*tg,L.c[k*4+2]*tb,sway?1-(foot?Math.max(0,Math.min(1,L.p[k*3+1]/top)):swayOf(L.p[k*3+1],top))*sway:1);}
  for(const v of L.u)this.u.push(v);for(const i of L.i)this.i.push(b+i);
};
LeafGeo.prototype.finish=function(cast,grass){this.flush();const mat=leafMat();for(const m of this.out){m.hasVertexAlpha=false;m.material=mat;m.receiveShadows=!!grass;m.freezeWorldMatrix();m.doNotSyncBoundingInfo=true;if(cast)glCast(m);}return this.out;};
const plantTop=pr=>{if(pr.ltop)return pr.ltop;let t=1;for(let k=1;k<pr.leaf.p.length;k+=3)t=Math.max(t,pr.leaf.p[k]);for(let k=1;k<pr.p.length;k+=3)t=Math.max(t,pr.p[k]);return pr.ltop=t;};
{ // the shared accumulator learns to carry leaves
  const add=Geo.prototype.add,fin=Geo.prototype.finish;
  Geo.prototype.add=function(pr,x,y,z,ry=0,sx=1,sy=sx,sz=sx,tint){
    if(pr.leaf){const top=plantTop(pr);pr.top=top;(this.leaves||(this.leaves=new LeafGeo())).add(pr.leaf,top,this.sw||0,x,y,z,ry,sx,sy,sz,tint,this.foot);}
    if(pr.i.length)add.call(this,pr,x,y,z,ry,sx,sy,sz,tint);
  };
  Geo.prototype.finish=function(cast=true){const out=fin.call(this,cast);if(this.leaves){out.push(...this.leaves.finish(cast,this.foot));this.leaves=null;}return out;};
}
// a single plant as its own object (the palms you climb and prune in the grove)
function leafChild(pr,parent){
  const L=pr.leaf,top=plantTop(pr),m=new BABYLON.Mesh('leaves',GL.scene),vd=new BABYLON.VertexData(),c=L.c.slice();for(let k=0;k<L.p.length/3;k++)c[k*4+3]=1-swayOf(L.p[k*3+1],top);
  vd.positions=L.p;vd.normals=L.n;vd.colors=c;vd.uvs=L.u;vd.indices=L.i;vd.applyToMesh(m);m.hasVertexAlpha=false;m.material=leafMat();m.parent=parent;glCast(m);return m;
}
