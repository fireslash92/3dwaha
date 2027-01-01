// التضاريس: أرض واحدة متصلة بارتفاع حقيقي (عين الوادي، ووادي الفلج شرقها، والغابة شمالها، والمرتفعات بينهما)
// كل شيء يسأل heightAt عن ارتفاع الأرض: ناصر والوحوش والكاميرا والشجر
'use strict';

/* World units as in the first game: x east, y south (3D: X=x, Z=-y), and now a height too. Nasser stands about 46 units tall.
   The village keeps its own map and place (0..1152 × 0..864), so later code can keep using its coordinates. */
const OW={x0:-1150,y0:-3050,w:5350,h:5000,cell:25,nx:214,ny:200,hg:null,
  play:{x0:-600,x1:3750,y0:-2500,y1:1400},           // past this the mountains rise
  forest:[[576,-20],[576,-260],[470,-560],[640,-900],[470,-1250],[600,-1600],[560,-1850]],
  clearing:{x:560,y:-2010,r:170},
  wadi:[[1080,446],[1500,462],[1950,380],[2400,430],[2900,330],[3330,420]],
  spring:{x:3330,y:410,rx:92,ry:66},
  hill:{x:1880,y:-960},
  trail:[[610,-830],[960,-960],[1330,-830],[1620,-1010],[1880,-960],[2080,-720],[2230,-420],[2340,-60],[2350,250]]};

const h2=(x,y)=>{let n=Math.imul(x,374761393)+Math.imul(y,668265263)|0;n=Math.imul(n^n>>>13,1274126177);return ((n^n>>>16)>>>0)/4294967296;};
function vnoise(x,y){const ix=Math.floor(x),iy=Math.floor(y),fx=x-ix,fy=y-iy,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy);
  return ((h2(ix,iy)*(1-u)+h2(ix+1,iy)*u)*(1-v)+(h2(ix,iy+1)*(1-u)+h2(ix+1,iy+1)*u)*v)*2-1;}
const fbm=(x,y)=>vnoise(x,y)*.6+vnoise(x*2.1+7,y*2.1+3)*.28+vnoise(x*4.3+1,y*4.3+9)*.12;
// distance to a line of points, and the nearest point on it
function nearLine(L,x,y){let d=1e9,qx=0,qy=0;for(let i=0;i<L.length-1;i++){const a=L[i],b=L[i+1],dx=b[0]-a[0],dy=b[1]-a[1],t=clamp(((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy),0,1),px=a[0]+dx*t,py=a[1]+dy*t,e=Math.hypot(x-px,y-py);if(e<d){d=e;qx=px;qy=py;}}return {d,x:qx,y:qy};}
const villageOut=(x,y)=>Math.hypot(Math.max(0,-60-x,x-1190),Math.max(0,-60-y,y-880));

function rawHeight(x,y){
  const big=fbm(x/760+3,y/760),small=fbm(x/210,y/210+5),C=OW.clearing,H=OW.hill;
  const dp=Math.min(nearLine(OW.forest,x,y).d,nearLine(OW.trail,x,y).d);
  let h=34+44*big;
  // the forest climbs toward its clearing in the north
  h+=190*smooth(-260,-1950,y)*smooth(-1100,-500,x)*(1-smooth(1100,1900,x));
  // the watch hill between the forest and the wadi
  h+=300*Math.exp(-(((x-H.x)/430)**2+((y-H.y)/400)**2));
  // small bumps, calmer on the paths
  h+=26*small*(.25+.75*smooth(40,170,dp));
  // level ground for the clearing and the hilltop
  const flat=(px,py,r,lv)=>{h=mix(h,lv,1-smooth(r*.75,r*1.7,Math.hypot(x-px,y-py)));};
  flat(C.x,C.y,C.r,232);flat(H.x,H.y,95,336);
  // the wadi: a canyon cut into the land, with a gentle way up on its north side where the trail comes down
  const W=nearLine(OW.wadi,x,y),deep=smooth(1230,1750,x),half=mix(120,185,deep)+24*Math.sin(x/170);
  const pass=y<W.y?Math.exp(-(((x-2350)/210)**2)):0,floor=-78*deep+5*small*deep;
  const rim=150*deep*(1-pass)*smooth(half+20,half+150,W.d)*(1-smooth(half+260,half+760,W.d))*(.75+.35*fbm(x/140+9,y/140));
  h=mix(floor,h+rim,smooth(half,half+mix(mix(260,105,deep),560,pass),W.d));
  // the village stays level
  h*=smooth(0,330,villageOut(x,y));
  // the mountains at the edge of the land
  const P=OW.play,e=Math.hypot(Math.max(0,P.x0-x,x-P.x1),Math.max(0,P.y0-y,y-P.y1));
  if(e>0)h+=smooth(0,430,e)*(470+190*fbm(x/260,y/260));
  return h;
}
function buildHeights(){const g=OW.hg=new Float32Array((OW.nx+1)*(OW.ny+1));let k=0;for(let j=0;j<=OW.ny;j++)for(let i=0;i<=OW.nx;i++)g[k++]=rawHeight(OW.x0+i*OW.cell,OW.y0+j*OW.cell);}
// the height of the very triangles that are drawn, so feet never sink or float
function heightAt(x,y){
  const fx=clamp((x-OW.x0)/OW.cell,0,OW.nx-.001),fy=clamp((y-OW.y0)/OW.cell,0,OW.ny-.001),i=fx|0,j=fy|0,u=fx-i,v=fy-j,w=OW.nx+1,g=OW.hg,k=j*w+i,a=g[k],b=g[k+1],c=g[k+w],d=g[k+w+1];
  return u+v<1?a+(b-a)*u+(c-a)*v:d+(c-d)*(1-u)+(b-d)*(1-v);
}
const slopeAt=(x,y,e=14)=>[(heightAt(x+e,y)-heightAt(x-e,y))/(2*e),(heightAt(x,y+e)-heightAt(x,y-e))/(2*e)];
const regionOf=(x,y)=>{
  if(x>1330&&nearLine(OW.wadi,x,y).d<260)return 'وادي الفلج';
  if(villageOut(x,y)<150)return 'عين الوادي';
  if(Math.hypot(x-OW.hill.x,y-OW.hill.y)<520)return 'تلة المراقبة';
  if(y<-260&&x<1350)return 'الغابة';
  return null;};
// how dry the land is: 0 the green of the village and the forest, 1 the sand of the wadi
const dryAt=(x,y)=>clamp(smooth(1220,1900,x+fbm(x/300,y/300)*200)*smooth(-900,-250,y+fbm(x/260+4,y/260)*160)+.75*smooth(1000,1500,y),0,1);

/* ---------- the painted earth: one picture over the whole land ---------- */
function paintLand(){
  const W=896,H=Math.round(W*OW.h/OW.w),lo=document.createElement('canvas');lo.width=W;lo.height=H;const lg=lo.getContext('2d'),im=lg.createImageData(W,H),d=im.data;
  const c=s=>hex3(s).map(v=>v*255),G1=c('#7f9c46'),G2=c('#5f8a3c'),F1=c('#4d6f34'),F2=c('#5d6b38'),S1=c('#dcbf8a'),S2=c('#c9a26a'),R1=c('#b9794e'),R2=c('#8f573a'),R3=c('#dca271'),M1=c('#8b7d62'),M2=c('#6c624e');
  const o=[0,0,0],lerp=(a,b,k)=>{o[0]=a[0]+(b[0]-a[0])*k;o[1]=a[1]+(b[1]-a[1])*k;o[2]=a[2]+(b[2]-a[2])*k;};
  for(let j=0,k=0;j<H;j++)for(let i=0;i<W;i++,k+=4){
    const x=OW.x0+(i+.5)/W*OW.w,y=OW.y0+(j+.5)/H*OW.h,n=fbm(x/150,y/150),m=vnoise(x/38,y/38),dry=dryAt(x,y),h=heightAt(x,y),s=Math.hypot(...slopeAt(x,y,18));
    const fo=smooth(-150,-520,y)*(1-smooth(1150,1600,x));
    lerp(G1,G2,clamp(.5+n*.8,0,1));let a=o.slice();lerp(F1,F2,clamp(.5+n,0,1));a=[0,1,2].map(q=>a[q]+(o[q]-a[q])*fo);
    lerp(S1,S2,clamp(.45+n*.8,0,1));a=[0,1,2].map(q=>a[q]+(o[q]-a[q])*dry);
    // steep ground is bare rock: layered red stone in the wadi, grey brown elsewhere
    const st=smooth(.62,1.05,s+n*.12);
    if(st>0){const b=Math.sin(h/11+n*3)*.5+.5;lerp(M2,M1,b);const g=o.slice();lerp(R2,b>.8?R3:R1,b);const r=[0,1,2].map(q=>g[q]+(o[q]-g[q])*smooth(.15,.6,dry));a=[0,1,2].map(q=>a[q]+(r[q]-a[q])*st);}
    const l=1+m*.05;d[k]=a[0]*l;d[k+1]=a[1]*l;d[k+2]=a[2]*l;d[k+3]=255;}
  lg.putImageData(im,0,0);
  const N=2048,cv=document.createElement('canvas');cv.width=cv.height=N;const g=cv.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(lo,0,0,N,N);
  g.setTransform(N/OW.w,0,0,N/OW.h,-OW.x0*N/OW.w,-OW.y0*N/OW.h);g.lineCap=g.lineJoin='round';
  const line=(P,w,col)=>{g.strokeStyle=col;g.lineWidth=w;g.beginPath();P.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();};
  const curve=P=>{const Q=[];for(let i=0;i<P.length-1;i++){const a=P[Math.max(0,i-1)],b=P[i],c2=P[i+1],e=P[Math.min(P.length-1,i+2)];for(let t=0;t<1;t+=.1){const f=k=>.5*(2*b[k]+(c2[k]-a[k])*t+(2*a[k]-5*b[k]+4*c2[k]-e[k])*t*t+(3*b[k]-a[k]-3*c2[k]+e[k])*t*t*t);Q.push([f(0),f(1)]);}}Q.push(P[P.length-1]);return Q;};
  const road=(P,w,a='#c4a26c')=>{line(P,w+16,'rgba(120,96,56,.22)');line(P,w+6,'rgba(150,120,76,.45)');line(P,w,a);line(P,w*.45,'rgba(235,212,164,.28)');};
  road(OW.wadi,70,'#d2b27c');road(OW.trail,34,'#b8965f');road(OW.forest,48,'#a98a58');
  for(const p of MAP.paths)road(p.pts,p.w,'#cbaa74');
  const pz=MAP.plaza;g.fillStyle='rgba(120,96,56,.4)';ell(g,pz.x,pz.y,pz.rx+9,pz.ry+9);g.fill();g.fillStyle='#d8bd8c';ell(g,pz.x,pz.y,pz.rx,pz.ry);g.fill();
  g.strokeStyle='rgba(130,100,60,.4)';g.lineWidth=2.6;for(const k of [.45,.72,.93]){ell(g,pz.x,pz.y,pz.rx*k,pz.ry*k);g.stroke();}
  g.beginPath();for(let i=0;i<20;i++){const a=i/20*TAU;g.moveTo(pz.x+Math.cos(a)*pz.rx*.45,pz.y+Math.sin(a)*pz.ry*.45);g.lineTo(pz.x+Math.cos(a)*pz.rx*.93,pz.y+Math.sin(a)*pz.ry*.93);}g.stroke();
  const L=MAP.lookout;g.fillStyle='#d8bd8c';ell(g,L.x,L.y,L.r,L.r*.9);g.fill();
  const C=OW.clearing,cg=g.createRadialGradient(C.x,C.y,20,C.x,C.y,C.r+40);cg.addColorStop(0,'rgba(164,190,92,.85)');cg.addColorStop(.7,'rgba(130,166,76,.6)');cg.addColorStop(1,'rgba(130,166,76,0)');g.fillStyle=cg;g.fillRect(C.x-240,C.y-240,480,480);
  const T=OW.hill;g.fillStyle='rgba(200,168,112,.7)';ell(g,T.x,T.y,84,78);g.fill();
  const S=OW.spring;g.fillStyle='rgba(96,120,62,.6)';ell(g,S.x,S.y,S.rx+52,S.ry+46);g.fill();g.fillStyle='#8a7a5a';ell(g,S.x,S.y,S.rx+12,S.ry+12);g.fill();
  // fallen leaves, gravel and tufts
  const R=mulberry(4242);for(let i=0;i<5200;i++){const x=mix(OW.play.x0,OW.play.x1,R()),y=mix(OW.play.y0,OW.play.y1,R()),dr=dryAt(x,y);g.fillStyle=dr>.5?['rgba(140,104,62,.5)','rgba(246,226,180,.5)','rgba(120,86,52,.4)'][R()*3|0]:['rgba(60,86,36,.45)','rgba(160,184,84,.4)','rgba(150,110,52,.35)'][R()*3|0];circ(g,x,y,1.5+R()*3.6);}
  g.setTransform(1,0,0,1,0,0);return cv;
}
function buildLand(){
  const s=GL.scene,cv=paintLand();OW.map=document.createElement('canvas');OW.map.width=OW.map.height=640;OW.map.getContext('2d').drawImage(cv,0,0,640,640);if(OW.real)OW.real.map(OW.map);
  const t=new BABYLON.DynamicTexture('land',cv,s,true,BABYLON.Texture.TRILINEAR_SAMPLINGMODE);t.wrapU=t.wrapV=BABYLON.Texture.CLAMP_ADDRESSMODE;t.anisotropicFilteringLevel=GL.coarse?4:8;t.update(true);
  const m=new BABYLON.StandardMaterial('land',s);m.diffuseTexture=t;m.specularColor=BABYLON.Color3.Black();m.backFaceCulling=false;m.maxSimultaneousLights=2;if(OW.real)OW.real.land(m);else glToonGround(m,true,false);
  // drawn in tiles, so what is behind the camera costs nothing
  const step=20,w=OW.nx+1,c=OW.cell,at=(i,j)=>OW.hg[clamp(j,0,OW.ny)*w+clamp(i,0,OW.nx)];
  for(let tj=0;tj<OW.ny;tj+=step)for(let ti=0;ti<OW.nx;ti+=step){
    const ei=Math.min(OW.nx,ti+step),ej=Math.min(OW.ny,tj+step),p=[],n=[],u=[],ix=[],q=ei-ti+1;
    for(let j=tj;j<=ej;j++)for(let i=ti;i<=ei;i++){p.push(OW.x0+i*c,at(i,j),-(OW.y0+j*c));n.push(...v3n([(at(i-1,j)-at(i+1,j))/(2*c),1,(at(i,j+1)-at(i,j-1))/(2*c)]));u.push(i/OW.nx,1-j/OW.ny);}
    for(let j=0;j<ej-tj;j++)for(let i=0;i<ei-ti;i++){const a=j*q+i;ix.push(a,a+q,a+1,a+1,a+q,a+q+1);}
    const me=new BABYLON.Mesh('land',s),vd=new BABYLON.VertexData();vd.positions=p;vd.normals=n;vd.uvs=u;vd.indices=ix;vd.applyToMesh(me);me.material=m;me.receiveShadows=true;me.freezeWorldMatrix();me.doNotSyncBoundingInfo=true;
  }
}

/* ---------- what blocks the way: circles and boxes with a top, so low ones can be jumped over or stood on ---------- */
const SOL={cells:new Map(),size:120};
function addSolid(o){const r=o.r||0,x0=o.w?o.x:o.x-r,x1=o.w?o.x+o.w:o.x+r,y0=o.w?o.y:o.y-r,y1=o.w?o.y+o.h:o.y+r,S=SOL.size;if(o.base==null)o.base=heightAt((x0+x1)/2,(y0+y1)/2);
  for(let i=Math.floor((x0-20)/S);i<=Math.floor((x1+20)/S);i++)for(let j=Math.floor((y0-20)/S);j<=Math.floor((y1+20)/S);j++){const k=i+','+j;(SOL.cells.get(k)||SOL.cells.set(k,[]).get(k)).push(o);}return o;}
const solidsAt=(x,y)=>SOL.cells.get(Math.floor(x/SOL.size)+','+Math.floor(y/SOL.size))||[];
// pushes a round body out of whatever it touches at this height
function pushOut(x,y,r,feet){
  for(let pass=0;pass<2;pass++)for(const o of solidsAt(x,y)){
    if(feet>=o.base+o.top-10)continue;
    if(o.w){const cx=clamp(x,o.x,o.x+o.w),cy=clamp(y,o.y,o.y+o.h);let dx=x-cx,dy=y-cy,d=Math.hypot(dx,dy);
      if(d>=r)continue;
      if(d>.001){x=cx+dx/d*r;y=cy+dy/d*r;}
      else{const L=x-o.x,R=o.x+o.w-x,T=y-o.y,Bt=o.y+o.h-y,q=Math.min(L,R,T,Bt);if(q===L)x=o.x-r;else if(q===R)x=o.x+o.w+r;else if(q===T)y=o.y-r;else y=o.y+o.h+r;}}
    else{const dx=x-o.x,dy=y-o.y,d=Math.hypot(dx,dy)||.001,m=o.r+r;if(d<m){x=o.x+dx/d*m;y=o.y+dy/d*m;}}}
  return [x,y];
}
// the ground under the feet: the land, or the top of something low enough to stand on
function floorAt(x,y,feet){let h=heightAt(x,y);for(const o of solidsAt(x,y)){if(!o.stand)continue;const t=o.base+o.top;if(t>h&&feet>=t-10&&(o.w?x>o.x-3&&x<o.x+o.w+3&&y>o.y-3&&y<o.y+o.h+3:Math.hypot(x-o.x,y-o.y)<o.r+2))h=t;}return h;}
// one step over the land: steep ground cannot be climbed, the body slides along it
const STEEP=.92;
function moveBody(b,dx,dy,r,feet,air){
  let nx=b.x+dx,ny=b.y+dy;const [gx,gy]=slopeAt(nx,ny,9),s=Math.hypot(gx,gy),up=dx*gx+dy*gy;
  if(s>STEEP&&up>0&&heightAt(nx,ny)>feet-(air?2:40)){const ux=gx/s,uy=gy/s,k=dx*ux+dy*uy;nx-=ux*k;ny-=uy*k;}
  [nx,ny]=pushOut(nx,ny,r,feet);
  const P=OW.play;b.x=clamp(nx,P.x0-330,P.x1+330);b.y=clamp(ny,P.y0-330,P.y1+330);
}
