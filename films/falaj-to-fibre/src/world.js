// Builds the one continuous diorama. +x is downstream; every station sits along it.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { feature } from 'topojson-client';
import atlas from 'world-atlas/countries-10m.json';

export const C = { sand:0xe2bf8e, sandLt:0xeed3a6, rock:0x8a5f50, rockDk:0x5e4148, lime:0xfbf1dd, mud:0xcf9f6c, mudDk:0x9c6c48, water:0x1f9fa3, data:0x17d6c4, palm:0x4b7a45, trunk:0x7a5638, red:0xd1343c, ink:0x2b1f1c, gold:0xffbf3f };
export const X = { spring:0, village:36, turn:70, tiles:106, tank:146, phone:178, rank:212, grove:250 };
export const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
export const ss=(a,b,v)=>{v=clamp((v-a)/(b-a));return v*v*(3-2*v)};
export const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const hash=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)};
const vn=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g);
  return (hash(i,j)*(1-u)+hash(i+1,j)*u)*(1-v)+(hash(i,j+1)*(1-u)+hash(i+1,j+1)*u)*v};
const ridge=(x,y)=>{let s=0,a=.55,f=1;for(let i=0;i<4;i++){s+=a*(1-Math.abs(2*vn(x*f+i*9,y*f)-1));a*=.5;f*=2.1}return s};

const std=(o)=>new THREE.MeshStandardMaterial({roughness:.92,metalness:0,...o});
const tint=(g,hex)=>{g=g.index?g.toNonIndexed():g;const c=new THREE.Color(hex),n=g.attributes.position.count,a=new Float32Array(n*3);
  for(let i=0;i<n;i++)a.set([c.r,c.g,c.b],i*3);g.setAttribute('color',new THREE.BufferAttribute(a,3));g.deleteAttribute('uv');g.computeVertexNormals();return g};
const box=(w,h,d,x,y,z,hex,ry=0)=>{const g=new THREE.BoxGeometry(w,h,d);g.translate(0,h/2,0);g.rotateY(ry);g.translate(x,y,z);return tint(g,hex)};
const cyl=(r1,r2,h,x,y,z,hex,n=20)=>{const g=new THREE.CylinderGeometry(r1,r2,h,n);g.translate(x,y+h/2,z);return tint(g,hex)};
const M=(geo,mat,cast=true)=>{const m=new THREE.Mesh(geo,mat);m.castShadow=cast;m.receiveShadow=true;return m};

// ---------- stream path
const P=[[-9,-9],[-6,-7.5],[-2,-4],[3,-.5],[10,.8],[20,1.6],[32,2.4],[44,1.6],[56,.2],[70,0],[86,1.2],[100,2.4],[116,2.2],[130,.6],[146,1.4],[162,2.2],[178,1.2],[194,1.8],[212,2.2],[230,1.4],[250,3],[268,2],[290,0]];
export const path=new THREE.CatmullRomCurve3(P.map(p=>new THREE.Vector3(p[0],0,p[1])),false,'centripetal');
const N=900, pts=path.getSpacedPoints(N), tan=pts.map((p,i)=>pts[Math.min(N,i+1)].clone().sub(pts[Math.max(0,i-1)]).normalize());
export const LEN=path.getLength();
export const at=(u)=>{const f=clamp(u)*N,i=Math.min(N-1,Math.floor(f));return pts[i].clone().lerp(pts[i+1],f-i)};
export const uOfX=(x)=>{let i=pts.findIndex(p=>p.x>=x);return i<0?1:i/N};
function ribbon(points,tans,l,r,y){const n=points.length,pos=[],uv=[],idx=[];let d=0;
  for(let i=0;i<n;i++){if(i)d+=points[i].distanceTo(points[i-1]);const t=tans[i],nx=-t.z,nz=t.x;
    for(const o of[l,r]){pos.push(points[i].x+nx*o,points[i].y+y,points[i].z+nz*o);uv.push(d/6,(o-l)/(r-l))}
    if(i<n-1){const a=i*2;idx.push(a,a+1,a+2,a+1,a+3,a+2)}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g}
function wall(points,tans,a,b,h,hex){ // closed-top kerb following the path
  const q=[ribbon(points,tans,a,b,h)];const side=(o,flip)=>{const pos=[],idx=[];points.forEach((p,i)=>{const t=tans[i],x=p.x-t.z*o,z=p.z+t.x*o;pos.push(x,p.y-.4,z,x,p.y+h,z);if(i<points.length-1){const k=i*2;flip?idx.push(k,k+1,k+2,k+1,k+3,k+2):idx.push(k,k+2,k+1,k+1,k+2,k+3)}});
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(new Array(pos.length/3*2).fill(0),2));g.setIndex(idx);return g};
  q.push(side(a,false),side(b,true));return tint(mergeGeometries(q.map(g=>{g.deleteAttribute('normal');return g})),hex)}

const canvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const tex=(c,rep)=>{const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping}return t};
function flowTex(bg,streaks,seed){const c=canvas(1024,128),g=c.getContext('2d'),r=rng(seed);g.fillStyle=bg;g.fillRect(0,0,1024,128);
  for(let i=0;i<46;i++){g.fillStyle=streaks[i%streaks.length];g.globalAlpha=.25+.6*r();const x=r()*1024,y=8+r()*112,w=50+r()*190,h=2+r()*5;for(const o of[0,-1024]){g.beginPath();g.roundRect(x+o,y,w,h,h/2);g.fill()}}return tex(c,true)}

// ---------- monumental type: canvas-shaped letters (Arabic-safe), stacked for depth
export class Monument{
  constructor(h,{w=4,color=C.lime,side=0xb98e68,depth=1.1,align='center'}={}){this.c=canvas(512*w,512);this.g=this.c.getContext('2d');this.t=tex(this.c);this.align=align;this.group=new THREE.Group();this.h=h;
    const geo=new THREE.PlaneGeometry(h*w,h);geo.translate(0,h/2,0);const L=16;
    for(let i=0;i<L;i++){const m=new THREE.Mesh(geo,std({map:this.t,alphaTest:.5,alphaToCoverage:true,color:i===L-1?color:side,side:THREE.DoubleSide,roughness:.8}));m.position.z=-depth+depth*i/(L-1);m.castShadow=i%5===0;m.receiveShadow=i===L-1;this.group.add(m);if(i===L-1)this.front=m}
  }
  set(s){if(s===this.s)return;this.s=s;const{g,c}=this;g.clearRect(0,0,c.width,512);g.fillStyle='#fff';g.font='800 560px Alexandria';g.textAlign=this.align;g.textBaseline='alphabetic';try{g.letterSpacing='-14px'}catch{}
    g.fillText(s,this.align==='left'?10:c.width/2,478,c.width-20);this.t.needsUpdate=true}
}

function palmGeo(){const trunk=[];for(let i=0;i<5;i++){const g=new THREE.CylinderGeometry(.16-.012*i,.2-.012*i,.95,7);g.translate(Math.sin(i*.35)*.16,.45+i*.85,0);trunk.push(tint(g,i%2?C.trunk:0x8a6443))}
  const f=[];for(let k=0;k<11;k++){const a=k/11*Math.PI*2,low=k%2,pos=[],idx=[];const S=6,len=low?2.1:2.4;
    for(let i=0;i<=S;i++){const u=i/S,r=u*len,y=(low?.35:.95)*Math.sin(u*2.1)-u*u*(low?1.5:1.05),w=.42*Math.sin(Math.PI*Math.min(1,u*.9+.1))+.02;pos.push(r,y,-w, r,y+.13,0, r,y,w);if(i<S){const q=i*3;idx.push(q,q+1,q+3,q+1,q+4,q+3,q+1,q+2,q+4,q+2,q+5,q+4)}}
    let g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g=g.toNonIndexed();g.rotateY(a);g.translate(.16,4.2,0);g.computeVertexNormals();f.push(g)}
  return{trunk:mergeGeometries(trunk),leaf:mergeGeometries(f)}}

export function build(scene){
  const W={},r=rng(7);
  const vc=std({vertexColors:true,flatShading:true});
  // ---------- terrain
  {const x0=-70,x1=330,z0=-95,z1=46,nx=250,nz=88,g=new THREE.PlaneGeometry(x1-x0,z1-z0,nx,nz);g.rotateX(-Math.PI/2);g.translate((x0+x1)/2,0,(z0+z1)/2);
   const p=g.attributes.position;
   for(let i=0;i<p.count;i++){let x=p.getX(i),z=p.getZ(i);if(z>z0+2&&z<z1-2&&x>x0+2&&x<x1-2){x+=(hash(i,1)-.5)*1.1;z+=(hash(i,2)-.5)*1.1}
     const near=14-6*ss(14,40,x)-0, start=x<30?9+ss(4,30,x)*19:28+4*Math.sin(x*.045);
     const m=ss(start,start+34,-z), e=ridge(x*.034+3,z*.045);
     let y=m*(5+27*e*e*1.1);
     y*=ss(x0,x0+40,x)*ss(x1,x1-60,x)*ss(z0,z0+30,z);
     y+=(vn(x*.11,z*.11)-.45)*1.3*ss(10,20,z)*ss(z1,z1-14,z);
     y+=ss(-15,-34,x)*13*ridge(x*.06,z*.08)*ss(6,-14,z);
     const edge=Math.min(ss(x0,x0+8,x),ss(x1,x1-8,x),ss(z0,z0+8,z),ss(z1,z1-8,z));y=y*edge-.9*(1-edge);
     p.setXYZ(i,x,y,z)}
   const q=g.toNonIndexed(),pp=q.attributes.position,col=new Float32Array(pp.count*3),a=new THREE.Color(C.sand),b=new THREE.Color(C.rock),d=new THREE.Color(C.rockDk),c=new THREE.Color();
   for(let i=0;i<pp.count;i+=3){const y=(pp.getY(i)+pp.getY(i+1)+pp.getY(i+2))/3,sp=Math.max(pp.getY(i),pp.getY(i+1),pp.getY(i+2))-Math.min(pp.getY(i),pp.getY(i+1),pp.getY(i+2));
     c.copy(a).lerp(b,ss(.7,4.5,y+sp*.6)).lerp(d,.55*ss(0,1,Math.sin(y*.9+hash(i,4)*1.2)*.5+.1)*ss(4,9,y));c.offsetHSL(0,0,(hash(i,3)-.5)*.022);for(let k=0;k<3;k++)col.set([c.r,c.g,c.b],(i+k)*3)}
   q.setAttribute('color',new THREE.BufferAttribute(col,3));q.computeVertexNormals();W.terrain=M(q,std({vertexColors:true,flatShading:true}));scene.add(W.terrain)}

  // ---------- falaj channel
  const cut=Math.round(uOfX(66)*N);
  scene.add(M(wall(pts.slice(0,cut+1),tan.slice(0,cut+1),-1.35,-.85,.42,0xc79a6e),vc),M(wall(pts.slice(0,cut+1),tan.slice(0,cut+1),.85,1.35,.42,0xc79a6e),vc));
  scene.add(M(wall(pts.slice(cut),tan.slice(cut),-1.2,-.85,.36,C.lime),vc),M(wall(pts.slice(cut),tan.slice(cut),.85,1.2,.36,C.lime),vc));
  const wt=flowTex('#1d989e',['#7fd9d2','#e6fbf5','#137a86'],3);W.water=std({map:wt,roughness:.25,emissive:0x1a7f86,emissiveIntensity:.18});
  scene.add(M(ribbon(pts,tan,-.86,.86,.2),W.water,false));
  const dt=flowTex('#0fb5ab',['#eafffb','#8ffff0','#ffffff'],11);W.data=std({map:dt,emissiveMap:dt,emissive:0xffffff,emissiveIntensity:.35,roughness:.4});
  W.dataMesh=M(ribbon(pts,tan,-.86,.86,.24),W.data,false);W.dataMesh.geometry.setDrawRange(0,0);W.dataMesh.frustumCulled=false;scene.add(W.dataMesh);
  // spring fall out of the cliff
  {const f=[];for(let i=0;i<=24;i++){const u=i/24;f.push(new THREE.Vector3(-9-2.2*Math.sqrt(1-u),.2+10.5*(1-u*u),-9-1.6*Math.sqrt(1-u)))}
   const pos=[],uv=[],idx=[];f.forEach((p,i)=>{const w=.7+.25*i/24;pos.push(p.x-w*.6,p.y,p.z+w*.8,p.x+w*.6,p.y,p.z-w*.8);uv.push(i/9,0,i/9,1);if(i<24){const a=i*2;idx.push(a,a+1,a+2,a+1,a+3,a+2)}});
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
   const ft=flowTex('#8fe0dc',['#ffffff','#ffffff','#39b3b4'],21);const m=std({map:ft,emissive:0xbff6f0,emissiveIntensity:.22,side:THREE.DoubleSide,roughness:.4});W.fall=m;scene.add(M(g,m));
   const boulder=(R,x,y,z,sy,hex,sd)=>{const q=new THREE.IcosahedronGeometry(R,1),p=q.attributes.position;for(let i=0;i<p.count;i++){const a=p.getX(i),b=p.getY(i),c=p.getZ(i),k=.82+.36*hash(Math.round(a*9/R)+sd,Math.round(b*9/R)*7+Math.round(c*9/R));p.setXYZ(i,a*k,b*k*sy,c*k)}q.translate(x,y,z);return tint(q,hex)};
   const k=[boulder(4.6,-14.6,4.2,-13.4,1.35,C.rock,1),boulder(3.4,-10.2,2.6,-13.6,1.3,0x96685a,2),boulder(3.6,-17.5,2,-10.2,1.1,C.rockDk,3),boulder(5,-20.5,4,-15.5,1.4,C.rock,4),boulder(4.4,-6.6,2,-16.4,1.25,C.rock,5)];
   for(let i=0;i<17;i++){const a=i/17*6.283;if(a<1.05&&a>-.1)continue;const q=.55+r()*.75;k.push(boulder(q,-9+Math.cos(a)*3.5,.15,-8.6+Math.sin(a)*3.1,.8,i%3?0xa9795f:C.rock,i+10))}
   scene.add(M(mergeGeometries(k),vc));
   const pool=new THREE.Mesh(new THREE.CylinderGeometry(3.4,3.4,.2,36),std({color:0x27a9ab,emissive:0x1a7f86,emissiveIntensity:.25,roughness:.2}));pool.scale.z=.9;pool.position.set(-9,.12,-8.6);pool.receiveShadow=true;scene.add(pool);
   W.rings=[0,1,2].map(()=>{const o=new THREE.Mesh(new THREE.RingGeometry(.9,1,40),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true}));o.rotation.x=-Math.PI/2;o.position.set(-8.9,.25,-8.8);scene.add(o);return o})}

  // ---------- village and fort (after Nizwa's round tower)
  {const g=[],x=X.village,cren=(cx,cz,R,y,n,hex)=>{for(let i=0;i<n;i++){const a=i/n*6.283;g.push(box(.9,1,.5,cx+Math.cos(a)*R,y,cz+Math.sin(a)*R,hex,-a+Math.PI/2))}};
   g.push(cyl(5,5.7,8.5,x+2,0,-13,C.mud,30),cyl(5.25,5.25,.5,x+2,8.3,-13,C.mudDk,30));cren(x+2,-13,4.9,8.8,16,C.mud);
   g.push(box(17,4.6,1.4,x+14,0,-11,C.mud),box(3.6,7,3.6,x+22,0,-11,0xd9ad7b));for(let i=0;i<9;i++)g.push(box(.9,.8,1.4,x+7.5+i*1.55,4.6,-11,C.mud));
   for(const[a,b]of[[-1.4,-1.4],[1.4,-1.4],[-1.4,1.4],[1.4,1.4]])g.push(box(.8,.9,.8,x+22+a,7,-11+b,0xd9ad7b));
   g.push(box(2.2,3,.3,x+13,0,-10.2,0x5a3a2a));const arch=new THREE.CylinderGeometry(1.1,1.1,.3,18,1,false,-Math.PI/2,Math.PI);arch.rotateX(Math.PI/2);arch.translate(x+13,3,-10.2);g.push(tint(arch,0x5a3a2a));
   for(let i=0;i<6;i++){const a=.55+i*.38;g.push(box(.45,1,.5,x+2+Math.cos(a)*5.3,5.2,-13+Math.sin(a)*5.3,0x5a3a2a,-a+Math.PI/2))}
   const H=[[-21,-8,4,3.4],[-16,-10,4.6,5],[-11,-7.5,3.6,3],[-6.5,-9.5,3.4,4.3],[-18.5,-14,5,6],[-9,-14,4.4,5.6]];
   H.forEach(([dx,z,w,h],i)=>{const hx=[C.lime,C.mud,0xe0b686,C.lime,C.mud,0xe0b686][i],d=w*.85,X0=x+dx;g.push(box(w,h,d,X0,0,z,hx));
     for(const[a,b,cw,cd]of[[0,d/2,w,.25],[0,-d/2,w,.25],[w/2,0,.25,d],[-w/2,0,.25,d]])g.push(box(cw,.5,cd,X0+a,h,z+b,hx));
     g.push(box(.9,1.7,.12,X0-w*.15,0,z+d/2+.03,i%2?0x2f6e74:0x6b4630));for(let k=0;k<2;k++)g.push(box(.55,.8,.1,X0-w*.28+k*w*.5,h-1.5,z+d/2+.03,0x5a3a2a))});
   scene.add(M(mergeGeometries(g),vc))}
  // side channels and fields in front of the village
  {const g=[],wr=[];for(let i=0;i<4;i++){const x=X.village-14+i*8.4,z=at(uOfX(x)).z;g.push(box(.22,.3,4,x-.45,0,z+3.1,0xc79a6e),box(.22,.3,4,x+.45,0,z+3.1,0xc79a6e));const w=new THREE.PlaneGeometry(4,.7);w.rotateX(-Math.PI/2);w.rotateY(-Math.PI/2);w.translate(x,.16,z+3.1);wr.push(w);
      for(let k=0;k<3;k++)for(let s=0;s<3;s++)g.push(box(.9,.35+.2*hash(i,k*3+s),.6,x+1.8+s*1.5,0,z+2.4+k*1.05,(k+s)%2?0x6f9a4c:0x5b8a47))}
   scene.add(M(mergeGeometries(g),vc),M(mergeGeometries(wr),W.water,false))}

  // ---------- palms
  const pg=palmGeo();
  const plant=(list)=>{const a=new THREE.InstancedMesh(pg.trunk,std({vertexColors:true}),list.length),b=new THREE.InstancedMesh(pg.leaf,std({side:THREE.DoubleSide,flatShading:true}),list.length),m=new THREE.Matrix4(),q=new THREE.Quaternion(),up=new THREE.Vector3(0,1,0);
    list.forEach(([x,z,s,ry],i)=>{m.compose(new THREE.Vector3(x,0,z),q.setFromAxisAngle(up,ry),new THREE.Vector3(s,s,s));a.setMatrixAt(i,m);b.setMatrixAt(i,m);b.setColorAt(i,new THREE.Color(C.palm).offsetHSL((r()-.5)*.03,0,(r()-.5)*.05))});
    for(const o of[a,b]){o.castShadow=o.receiveShadow=true;o.frustumCulled=false;scene.add(o)}return b};
  {const l=[];for(let i=0;i<15;i++)l.push([X.village-25+i*3.3+r()*1.6,-3.4-r()*1.8,.8+r()*.5,r()*6]);
   for(let i=0;i<8;i++)l.push([12+r()*8,-5-r()*6,.8+r()*.5,r()*6]);l.push([7,-6,1.1,1],[10,-4,.9,2],[62,-7,1.1,1],[64.5,-9,.9,2],[86,-15,1,1],[130,-9,1.1,0],[133,-12,.9,2],[231,-12,1,1]);plant(l)}
  {const l=[];for(let j=0;j<10;j++)for(let i=0;i<10;i++)l.push([X.grove-15.5+i*3.45+(r()-.5)*.5,-3-j*2.9+(r()-.5)*.5,.78+r()*.14,r()*6]);W.grove=plant(l);W.groveAt=l}

  // ---------- fibre mast at the turn
  {const g=[],x=X.turn+7,z=-10;for(let i=0;i<7;i++){const w=1.5-.18*i;for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]]){g.push(box(.16,2.1,.16,x+a*w*.5,i*2,z+b*w*.5,i%2?C.lime:C.red))}g.push(box(w+.2,.12,w+.2,x,i*2+2,z,C.lime))}
   for(const[y,a]of[[10,.5],[11.6,-.6]]){const d=new THREE.ConeGeometry(.95,.5,20,1,true);d.rotateX(-Math.PI/2);d.rotateY(a);d.translate(x+Math.sin(a)*.9,y,z+.9);g.push(tint(d,C.lime))}
   const mm=std({vertexColors:true,side:THREE.DoubleSide});scene.add(M(mergeGeometries(g),mm))}

  // ---------- packets riding the stream
  W.packets=new THREE.InstancedMesh(new RoundedBoxGeometry(.62,.44,.62,2,.08),std({roughness:.5,emissive:0xffffff,emissiveIntensity:.06}),150);W.packets.frustumCulled=false;W.packets.castShadow=true;
  {const cs=[C.lime,C.lime,C.red,C.gold,C.lime];for(let i=0;i<150;i++)W.packets.setColorAt(i,new THREE.Color(cs[i%5]))}scene.add(W.packets);

  // ---------- 2,523 service tiles: 87 x 29, exactly
  W.tiles=new THREE.InstancedMesh(new THREE.BoxGeometry(.37,.37,.07),std({roughness:.7}),2523);W.tiles.frustumCulled=false;W.tiles.castShadow=W.tiles.receiveShadow=true;scene.add(W.tiles);
  {const o=[];for(let i=0;i<2523;i++){const c=i%87,w=Math.floor(i/87);o.push({i,c,w,k:c/87*.55+rng(i+5)()*.75})}const last=new Set([...o].sort((a,b)=>b.k-a.k).slice(0,246).map(q=>q.i));
   W.tileData=o.map(q=>({x:X.tiles+(q.c-43)*.45,row:q.w,c:q.c,done:!last.has(q.i),d:q.c/87*.72+rng(q.i+99)()*.28}));
   const back=box(40.4,.3,15.2,0,-.35,0,0xb98a62);back.rotateX(.62);back.translate(X.tiles,4.55,-9.2);scene.add(M(back,vc));
   const foot=[box(.7,7.6,.7,X.tiles-17,0,-14,C.mudDk),box(.7,7.6,.7,X.tiles+17,0,-14,C.mudDk),box(.7,7.6,.7,X.tiles,0,-14,C.mudDk)];scene.add(M(mergeGeometries(foot),vc))}

  // ---------- cistern
  {const x=X.tank-7.5,z=-7,g=[box(10.6,.6,7.6,x,0,z,C.mud),box(.7,11,7.6,x-5,0,z,C.mud),box(.7,11,7.6,x+5,0,z,C.mud),box(10.6,11,.7,x,0,z-3.5,0xe0b686)];
   for(let i=0;i<=10;i++)g.push(box(i%5?.6:1.2,.09,.06,x-4.6+(i%5?.3:.6),.6+i,z-3.1,0x6b4630));scene.add(M(mergeGeometries(g),vc));
   W.tank=M(new THREE.BoxGeometry(9.3,1,6.1),std({color:0x17b3ad,roughness:.15,transparent:true,opacity:.88,emissive:0x17d6c4,emissiveIntensity:.16}),false);W.tank.position.set(x,.6,z);W.tank.geometry.translate(0,.5,0);scene.add(W.tank);
   W.tankTop=M(new THREE.PlaneGeometry(9.3,6.1),std({color:0x8ff5ea,emissive:0x17d6c4,emissiveIntensity:.25}),false);W.tankTop.rotation.x=-Math.PI/2;W.tankTop.position.set(x,1,z);scene.add(W.tankTop);
   const gl=new THREE.Mesh(new THREE.BoxGeometry(9.3,10.4,.12),new THREE.MeshStandardMaterial({color:0xffffff,transparent:true,opacity:.1,roughness:.05}));gl.position.set(x,5.8,z+3.3);scene.add(gl);
   // inlet spout
   W.spout=M(new THREE.CylinderGeometry(.42,.5,1,12),std({map:wt,color:0xbffff6,emissive:0x17d6c4,emissiveIntensity:.35}),false);W.spout.position.set(x+2.8,6,z);scene.add(W.spout);
   scene.add(M(mergeGeometries([box(3.6,.7,1.6,x+4.3,11.4,z,C.lime),box(.5,12,.5,x+5.9,0,z,C.lime)]),vc))}

  // ---------- phone
  {const x=X.phone-6.5,z=-6.5,G=new THREE.Group();G.position.set(x,0,z);G.rotation.y=.2;scene.add(G);W.phone=G;
   const b=M(new RoundedBoxGeometry(6.6,13.2,.9,6,.42),std({color:0x2b2a3a,roughness:.4}));b.position.y=6.2;G.add(b);
   const c=canvas(768,1600);W.screen=c;W.screenTex=tex(c);const s=new THREE.Mesh(new THREE.PlaneGeometry(6.05,12.6),new THREE.MeshStandardMaterial({map:W.screenTex,emissiveMap:W.screenTex,emissive:0xffffff,emissiveIntensity:.35,roughness:.6}));s.position.set(0,6.2,.46);G.add(s);
   W.coins=new THREE.InstancedMesh(new THREE.CylinderGeometry(.85,.85,.22,28),std({color:0xffffff,roughness:.5}),10);W.coins.castShadow=true;W.coins.frustumCulled=false;
   const k=new THREE.Shape();[[-.42,.02],[-.14,-.28],[.44,.3],[.32,.42],[-.14,-.04],[-.3,.14]].forEach((p,i)=>i?k.lineTo(...p):k.moveTo(...p));
   W.ticks=new THREE.InstancedMesh(new THREE.ExtrudeGeometry(k,{depth:.06,bevelEnabled:false}),std({color:C.lime,emissive:0xffffff,emissiveIntensity:.2}),10);W.ticks.frustumCulled=false;W.coins.material.color.set(0x12a59c);scene.add(W.coins,W.ticks)}

  // ---------- rank steps
  W.steps=[];[[50,2022,2.2],[41,2024,5.8],[33,2026,9]].forEach(([n,y,h],i)=>{const G=new THREE.Group();G.position.set(X.rank-9+i*7.4,0,-7);const hex=[0xd6a877,0xe0b686,0x17a59d][i];
     G.add(M(mergeGeometries([box(6.4,h,5.4,0,0,0,hex),box(6.8,.45,5.8,0,h,0,hex)]),vc));
     const m=new Monument(3.4,{w:1.7,color:i===2?0xffcf5c:C.lime,side:i===2?0xa86a1c:0xa57850,depth:.7});m.set(String(n));m.group.position.set(0,h+.45,2.5);G.add(m.group);
     const c=canvas(512,128),q=c.getContext('2d');q.fillStyle=i===2?'#fff':'#4a2f25';q.font='700 96px Alexandria';q.textAlign='center';q.fillText(String(y),256,98);const l=new THREE.Mesh(new THREE.PlaneGeometry(4,1),std({map:tex(c),transparent:true}));l.position.set(0,Math.max(.9,h-1.3),2.72);G.add(l);
     G.userData.h=h+5;scene.add(G);W.steps.push(G)});

  // ---------- monuments along the way
  const mon=(k,x,z,h,o,s)=>{const m=new Monument(h,o);m.set(s);m.group.position.set(x,0,z);m.baseY=0;scene.add(m.group);W[k]=m;return m};
  mon('m2',X.village,-19,8.4,{w:3.6},'~3,000');
  mon('m4',X.tiles,-17.5,9,{w:3.4},'0');
  mon('m5',X.tank+9.6,-9,9.5,{w:2.7},'73%');
  mon('m6',X.phone+8.5,-10,8.6,{w:2.8},'29M+');
  mon('m8',X.grove,-33,10,{w:2},'9%');

  // ---------- Oman, real outline, that the whole walk turns out to stand on
  const K=170,LON0=57.02,LAT0=22.62,cosL=Math.cos(21.5*Math.PI/180);W.geo=(lon,lat)=>[(lon-LON0)*K*cosL,-(lat-LAT0)*K];
  {const f=feature(atlas,atlas.objects.countries).features.find(f=>f.properties.name==='Oman');const polys=f.geometry.type==='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates;
   W.land=std({color:C.sand});W.cliff=std({color:0xa9744f});
   for(const p of polys){const s=new THREE.Shape(p[0].map(q=>{const[x,z]=W.geo(...q);return new THREE.Vector2(x,-z)}));const g=new THREE.ExtrudeGeometry(s,{depth:26,bevelEnabled:false});g.rotateX(-Math.PI/2);g.translate(0,-26.35,0);const m=new THREE.Mesh(g,[W.land,W.cliff]);m.receiveShadow=true;scene.add(m)}
   W.base=std({color:0x3a4468,roughness:1});const b=new THREE.Mesh(new THREE.PlaneGeometry(9000,9000),W.base);b.rotation.x=-Math.PI/2;b.position.y=-26.4;scene.add(b)}
  const city={Muscat:[58.406,23.588,'مسقط'],Salalah:[54.09,17.015,'صلالة'],Khasab:[56.25,26.18,'خصب'],Buraimi:[55.79,24.25],Nizwa:[57.53,22.93,'نزوى'],Sohar:[56.73,24.35,'صحار'],Rustaq:[57.42,23.39],Ibri:[56.51,23.22],Ibra:[58.53,22.69],Sur:[59.53,22.57,'صور'],Haima:[56.28,19.96,'هيماء']};
  W.city=city;W.links=[];
  const link=[['Nizwa','Muscat'],['Nizwa','Rustaq'],['Nizwa','Ibri'],['Nizwa','Ibra'],['Nizwa','Haima'],['Muscat','Sohar'],['Ibra','Sur'],['Ibri','Buraimi'],['Haima','Salalah'],['Sohar','Khasab']];
  const ord={Nizwa:0};for(const[a,b]of link){const[p,q]=[city[a],city[b]].map(c=>W.geo(c[0],c[1]));const d=Math.hypot(p[0]-q[0],p[1]-q[1]);const crv=new THREE.QuadraticBezierCurve3(new THREE.Vector3(p[0],4,p[1]),new THREE.Vector3((p[0]+q[0])/2,d*.5,(p[1]+q[1])/2),new THREE.Vector3(q[0],4,q[1]));
    const g=new THREE.TubeGeometry(crv,60,4.4,8);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:0x37f0dc,toneMapped:false}));m.visible=false;scene.add(m);ord[b]=ord[a]+1;
    const pulse=new THREE.Mesh(new THREE.SphereGeometry(10,14,10),new THREE.MeshBasicMaterial({color:0xffffff,toneMapped:false}));pulse.visible=false;scene.add(pulse);W.links.push({m,crv,pulse,to:b,o:ord[b],n:g.index.count})}
  W.nodes={};for(const k in city){const[x,z]=W.geo(...city[k]);const m=new THREE.Mesh(new THREE.CylinderGeometry(17,17,5,32),new THREE.MeshBasicMaterial({color:0xffd27a,toneMapped:false}));m.position.set(x,3,z);m.scale.setScalar(.001);m.userData.o=ord[k];scene.add(m);W.nodes[k]=m}
  return W}
