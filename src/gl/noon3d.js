// أشياء هضبة الظهيرة السوداء بالمجسّمات: المظلّات، ومسلّات الزجاج، والخيام، والمزولة وأعمدتها، وباب الشمس، وخيمة الأخوين
'use strict';

const NN={sand:'#d8b07a',sand2:'#a87a4c',st:'#8a6a58',st2:'#b8937a',dk:'#2a1c34',glass:'#f0a850',glass2:'#ffe0a0',gold:'#e9c86a',wood:'#5a3a2e',red:'#b8443c',teal:'#2f7f8a',cream:'#f0dcb0',plum:'#6a3a5c'};
const CLOTH=[[NN.red,NN.cream],[NN.teal,NN.gold],[NN.plum,NN.cream]];
const inkMat=()=>{if(!NN.ink||NN.ink.getScene()!==GL.scene){const m=NN.ink=new BABYLON.StandardMaterial('ink',GL.scene);m.disableLighting=true;m.emissiveColor=col3('#1c0f2c');m.fogEnabled=false;}return NN.ink;};
const inkOn=(m,x,y,z,a=.55)=>{m.material=inkMat();m.position.set(x,y,z);m.visibility=a;m.receiveShadows=false;W3.own.push(m);return m;};
// a cloth of stripes sagging between four poles
function clothItems(w,d,h,c,n=6,sag=9){const o=[];for(let i=0;i<n;i++)for(let j=0;j<3;j++){const x=(i+.5)/n-.5,q=(j+.5)/3-.5,y=h-sag*(1-4*x*x)*(1-3*q*q)+q*10;o.push(shp(boxm(w/n+1.5,2.2,d/3+3),c[i%2],x*w,y,q*d,{r:[-.12-q*.2,0,-x*sag*8/w]}));}
  for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]])o.push(shp(cyl(h+6,2.2,3,6),NN.wood,a*w*.49,(h+6)/2,b*d*.48,{r:[b*.05,0,a*-.04]}));
  for(let i=0;i<=n;i++)o.push(shp(cyl(9,.4,2,4),c[(i+1)%2],(i/n-.5)*w,h-9,-d*.52,{r:[Math.PI,0,0]}));return o;}
const glassItems=(k=1)=>[[0,0,64,11,.06],[13,5,40,8,-.24],[-12,6,46,8,.22],[4,-9,26,6,-.1],[-7,-8,20,5,.3]].map(([x,z,h,r,t],i)=>shp(cyl(h*k,0,r*2*k,5),i%2?NN.glass2:NN.glass,x*k,h*k/2-2,z*k,{r:[0,i,t]})).concat([shp(sph(1,8),NN.sand2,0,0,0,{s:[44*k,12*k,34*k]})]);
const tentItems=(v,s=1)=>{const c=CLOTH[v],o=[];for(let i=0;i<10;i++){const a=i/10*TAU;o.push(shp(cyl(74*s,1.5*s,33*s,3),c[i%2],Math.cos(a)*25*s,35*s,Math.sin(a)*25*s,{r:[-Math.sin(a)*.62,0,Math.cos(a)*.62]}));}
  return o.concat([shp(cyl(14*s,98*s,102*s,20),c[1],0,7*s,0),shp(sph(1,10),NN.dk,0,18*s,-46*s,{s:[32*s,52*s,16*s]}),shp(cyl(20*s,1.4,2,5),NN.wood,0,78*s,0),shp(sph(1,8),NN.gold,0,90*s,0,{s:[7*s,7*s,7*s]}),...[-1,1].map(q=>shp(boxm(6*s,46*s,3*s),c[0],q*17*s,23*s,-51*s,{r:[0,0,q*-.12]}))]);};
BLD3.tower=(f,at)=>{
  gvMesh(f,[shp(cyl(4,96,104,18),NN.st,0,2,0),shp(cyl(4,82,88,18),NN.sand,0,5,0)]);
  gvMesh(f,tentItems(0,.92),at(1));
  gvMesh(f,clothItems(78,44,50,CLOTH[1],6,8).map(i=>{i.m.position.x+=72;i.m.position.z+=4;return i;}),at(2));
  gvMesh(f,clothItems(78,44,50,CLOTH[2],6,8).map(i=>{i.m.position.x-=72;i.m.position.z+=4;return i;}),at(3));
  gvMesh(f,[-1,1].flatMap(s=>[shp(cyl(96,2.4,3.4,6),NN.wood,s*40,48,34),shp(boxm(20,48,1.8),s>0?NN.teal:NN.red,s*40-s*11,70,34),shp(sph(1,8),NN.gold,s*40,98,34,{s:[8,8,8]})]),at(4));
  gvMesh(f,[-1,1].flatMap(s=>glassItems(.55).map(i=>{i.m.position.x+=s*52;i.m.position.z-=44;return i;})),at(5));
};
Object.assign(MARSH3D,{
  awning(f,geo,z){geo.add(protoOf('nnawn'+f.v,()=>clothItems(118,74,62,CLOTH[f.v]).concat([shp(boxm(60,3,40),CLOTH[f.v][0],4,1.6,4),shp(boxm(46,3.4,28),CLOTH[f.v][1],4,1.8,4),shp(cyl(16,7,10,9),NN.red,-34,8,12),shp(cyl(4,5,7,9),NN.red,-34,18,12)]),true),f.x,0,z,0,f.s);
    const m=MB().CreateDisc('nsh',{radius:1,tessellation:36},GL.scene);m.rotation.x=Math.PI/2;m.scaling.set(f.sh*.98,f.sh*.8,1);inkOn(m,f.x,1.3,z,.4);},
  spire(f,geo,z){geo.add(protoOf('nnspire',()=>glassItems(1),true),f.x,0,z,f.x,f.s);},
  btent(f,geo,z){geo.add(protoOf('nntent'+f.v,()=>tentItems(f.v),true),f.x,0,z,0,1);},
  bigshade(f,geo,z){geo.add(protoOf('nnbig',()=>clothItems(330,170,122,CLOTH[0],12,20).concat([shp(cyl(3,150,156,22),NN.st,0,1.5,0,{s:[1,1,.62]}),shp(cyl(2,120,126,22),NN.sand,0,3.4,0,{s:[1,1,.62]})]),true),f.x,0,z+70,0,1);
    const m=MB().CreateDisc('nsh',{radius:1,tessellation:36},GL.scene);m.rotation.x=Math.PI/2;m.scaling.set(200,116,1);inkOn(m,f.x,4.8,z+16,.26);},
  dialdisc(f,geo,z){geo.add(protoOf('nndisc',()=>[shp(cyl(4,430,440,40),NN.st,0,1,0),shp(cyl(4,404,410,40),NN.sand,0,2.4,0),...Array.from({length:12},(_,i)=>shp(boxm(i%3?4:7,2,i%3?16:26),NN.gold,Math.sin(i/12*TAU)*188,5,Math.cos(i/12*TAU)*188,{r:[0,i/12*TAU,0]})),shp(cyl(5,74,78,28),NN.gold,0,3.4,0),shp(cyl(5,62,64,28),NN.dk,0,4.6,0)]),f.x,0,z,0,1);
    const g=gvGlow(MB().CreateTorus('dg',{diameter:70,thickness:3,tessellation:32},GL.scene),NN.glass2,f.x,8,z,null,null,t=>{const n=[0,1,2].filter(dialOk).length;g.visibility=.15+.28*n+.06*Math.sin(t*3);});},
  gnomon(f,geo,z){geo.add(protoOf('nngno',()=>[shp(cyl(9,44,52,8),NN.st,0,5,0),shp(cyl(92,9,26,4),NN.st2,0,54,0,{r:[0,Math.PI/4,0]}),shp(cyl(14,0,13,4),NN.gold,0,106,0,{r:[0,Math.PI/4,0]}),shp(cyl(4,23,25,4),NN.gold,0,24,0,{r:[0,Math.PI/4,0]})],true),f.x,0,z,0,1);
    const m=MB().CreateBox('gsh',{size:1},GL.scene),L=DIAL_R-18;m.scaling.set(L,1,15);inkOn(m,f.x,7,z,.72);const e=gvGlow(MB().CreateTorus('ge',{diameter:26,thickness:3,tessellation:22},GL.scene),NN.glass,f.x,14,z,null,null,()=>{e.visibility=dialOk(f.v)?1:.12;});let a=null;
    W3.dyn.push({m,anim:()=>{const w=(P.flags.m12_dial?DIAL_T:DIAL.a)[f.v]*Math.PI/4;if(a==null)a=w;let d=w-a;d=Math.atan2(Math.sin(d),Math.cos(d));a+=d*.18;m.rotation.y=a;m.position.set(f.x+Math.cos(a)*(L/2+12),7,z-Math.sin(a)*(L/2+12));}});},
  sungate(f,geo,z){geo.add(protoOf('nngate',()=>[shp(boxm(220,9,64),NN.st,0,4.5,6),shp(boxm(188,9,52),NN.st2,0,13,10),shp(boxm(170,128,34),NN.st,0,80,30),shp(boxm(74,98,10),NN.dk,0,64,14)]
      .concat([-1,1].flatMap(s=>[shp(cyl(128,20,28,6),NN.st2,s*62,80,10),shp(cyl(12,34,28,6),NN.gold,s*62,146,10),shp(boxm(26,150,40),NN.st2,s*98,84,30,{r:[0,0,s*.06]})]),
      [shp(boxm(214,16,46),NN.st2,0,152,28),shp(cyl(10,74,74,28),NN.gold,0,190,24,{r:[Math.PI/2,0,0]}),shp(cyl(12,58,58,28),NN.dk,0,190,22,{r:[Math.PI/2,0,0]})],Array.from({length:12},(_,i)=>shp(cyl(i%2?20:30,0,9,4),NN.gold,Math.cos(i/12*TAU)*48,190+Math.sin(i/12*TAU)*48,24,{r:[0,0,i/12*TAU-Math.PI/2]})))),f.x,0,z,0,1);
    const g=gvGlow(MB().CreatePlane('sg',{width:70,height:94},GL.scene),NN.glass,f.x,64,z+8,null,()=>!!P.flags.m12_dial,t=>{g.visibility=.5+.16*Math.sin(t*1.8);});}
});
const ink2=(g,x,y,a,b,al=.4)=>{g.fillStyle=`rgba(28,15,44,${al})`;ell(g,x,y,a,b);g.fill();};
Object.assign(MARSH2D,{
  awning(g,x,y,f){ink2(g,x,y,f.sh,f.sh*.8);const c=CLOTH[f.v];for(let i=0;i<6;i++){g.fillStyle=c[i%2];g.fillRect(x-54+i*18,y-66,18,30);}g.fillStyle=NN.wood;g.fillRect(x-54,y-40,3,44);g.fillRect(x+51,y-40,3,44);},
  spire(g,x,y,f){g.fillStyle=NN.glass;g.beginPath();g.moveTo(x-12*f.s,y);g.lineTo(x,y-58*f.s);g.lineTo(x+12*f.s,y);g.fill();},
  btent(g,x,y,f){const c=CLOTH[f.v];g.fillStyle=c[0];g.beginPath();g.moveTo(x-50,y);g.lineTo(x,y-84);g.lineTo(x+50,y);g.fill();g.fillStyle=NN.dk;g.beginPath();g.moveTo(x-12,y);g.lineTo(x,y-40);g.lineTo(x+12,y);g.fill();},
  bigshade(g,x,y){ink2(g,x,y,180,100,.25);},
  dialdisc(g,x,y){g.fillStyle=NN.sand;ell(g,x,y,200,164);g.fill();g.fillStyle=NN.dk;ell(g,x,y,32,26);g.fill();},
  gnomon(g,x,y,f){const a=(P.flags.m12_dial?DIAL_T:DIAL.a)[f.v]*Math.PI/4;g.strokeStyle='rgba(28,15,44,.75)';g.lineWidth=13;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*(DIAL_R-10),y+Math.sin(a)*(DIAL_R-10));g.stroke();g.fillStyle=dialOk(f.v)?NN.gold:NN.st2;g.beginPath();g.moveTo(x-12,y);g.lineTo(x,y-80);g.lineTo(x+12,y);g.fill();},
  sungate(g,x,y){g.fillStyle=NN.st;g.fillRect(x-86,y-140,172,140);g.fillStyle=P.flags.m12_dial?NN.glass:NN.dk;g.fillRect(x-36,y-98,72,98);g.fillStyle=NN.gold;circ(g,x,y-150,26);}
});
MON3D.scarab=MON3D.crab||MON3D.lizard;MON3D.camel=MON3D.lizard;MON3D.shade=MON3D.spirit;
Object.assign(MON_GLB_KIND,{scarab:'mon_scarab',camel:'mon_camel',shade:'mon_shade'});Object.assign(MON_ART,{mon_scarab:'ghscarab',mon_camel:'ghcamel',mon_shade:'ghself'});
BOSS_FX.shade={glow:()=>'#c8a0ff',hot:()=>['#f4ecff','#ffb04a'],at:[96,190,.26]};
for(const k of ['scarab','camel','shade'])MONSTER_ART[k]=(g,t,p,o,e)=>{const type=Object.keys(ENEMIES).find(q=>ENEMIES[q]===e.d);if(type)monArt2D(g,type,0,0,k==='shade'?130:k==='camel'?84:52,false);};
