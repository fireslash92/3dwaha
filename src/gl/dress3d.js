// لباس أراضي الغبش: لكل سرداب ضوؤه ولونه وما يتدلّى على جدرانه ونقش أرضه، وللأراضي المكشوفة عشب وفطر يضيء وذرّات نور تطفو
'use strict';

/* =========================================================
   SEVENTEEN DUNGEONS, TEN PLACES: sky = the light with no source, lamp = the lantern in his hand, wall/cap = the stone and its lit edge
   ========================================================= */
const DUN={
  ghcave:{amb:2.03,sky:[0.76,0.70,0.97],gnd:[.3,.24,.44],lamp:[1,.8,.56],wall:'#5a4c86',cap:'#9a88d0',ink:'#8fe0c8',mark:'ring',mote:[.56,.95,.82]},
  ghhall:{amb:2.03,sky:[0.64,0.87,0.90],gnd:[.18,.34,.36],lamp:[1,.84,.6],wall:'#3f6a72',cap:'#7ac0bc',ink:'#8fe0d0',mark:'wave',mote:[.56,.95,.88]},
  ghumbra:{amb:1.89,sky:[0.86,0.70,0.68],gnd:[.34,.22,.26],lamp:[1,.72,.4],wall:'#6a4650',cap:'#c88a5a',ink:'#e8a04a',mark:'sun',mote:[1,.7,.34]},
  ghvault:{amb:2.03,sky:[0.81,0.70,0.99],gnd:[.34,.22,.44],lamp:[1,.8,.66],wall:'#5c4c98',cap:'#b08ae0',ink:'#ff9ad0',mark:'ring',mote:[1,.64,.86]},
  ghden:{amb:1.89,sky:[0.93,0.70,0.61],gnd:[.36,.2,.16],lamp:[1,.72,.4],wall:'#7a4438',cap:'#c47a4a',ink:'#ffb05a',mark:'claw',mote:[1,.56,.26]},
  ghvigil:{amb:1.96,sky:[0.67,0.76,1.00],gnd:[.2,.26,.5],lamp:[1,.84,.6],wall:'#44559c',cap:'#8aa4ec',ink:'#ffd27a',mark:'star',mote:[1,.9,.62]},
  ghjars:{amb:1.96,sky:[0.91,0.76,0.68],gnd:[.32,.24,.24],lamp:[1,.76,.46],wall:'#7a4e40',cap:'#c88a5c',ink:'#6ab0c8',mark:'wave',mote:[.5,.82,.96]},
  ghpal:{amb:1.96,sky:[0.90,0.71,0.88],gnd:[.34,.2,.34],lamp:[1,.78,.5],wall:'#5e4884',cap:'#d8a84a',ink:'#ffcf5a',mark:'star',mote:[1,.82,.4]},
  ghgal:{amb:2.03,sky:[0.71,0.74,1.00],gnd:[.24,.24,.48],lamp:[1,.82,.58],wall:'#5646a4',cap:'#d8b04a',ink:'#9ac8ff',mark:'ring',mote:[.7,.86,1]},
  ghdeep:{amb:2.10,sky:[0.90,0.78,0.93],gnd:[.36,.26,.4],lamp:[1,.84,.6],wall:'#7a5a96',cap:'#e0b8a0',ink:'#ffd98a',mark:'star',mote:[1,.8,.9]}};
const DH=40;   // how high the wall behind a room stands

/* ---------- what hangs on those walls: [solid shapes, glowing shapes] for each place; z grows away from us ---------- */
const DCLR={bn:'#f0e4cc',gold:'#ffcf5a',gold2:'#b8803a',wood:'#7a4e34',red:'#c8384a',ink:'#1a1030'};
const orbs3=(a,c,s=1)=>a.map(([x,y,d])=>shp(sph(1,6),c,x,y,-3,{s:[d*s,d*s,d*.7*s]}));
const DECO={
  ghcave:[[()=>[...[[-9,12,13],[2,18,17],[12,10,11]].flatMap(([x,y,r])=>[shp(cyl(8,2.4,3.4,5),'#d8cce8',x,y-5,-4),shp(sph(1,7),'#4f9a8a',x,y,-4,{s:[r,r*.5,r*.8]})])],()=>orbs3([[-11,13.6,3],[-6,13.4,2.4],[0,20.6,3.4],[5,20,2.6],[13,11.8,2.4]],'#b8ffe4')],
    [()=>[...[-12,-4,5,13].map((x,i)=>shp(cyl(20+i%2*10,2.6,.5,5),'#3a2c50',x,32-i%2*4,-2,{r:[0,0,(i-1.5)*.09]}))],()=>orbs3([[-12,20,3.4],[5,20,3],[13,15,3.8]],'#c8a8ff')],
    [()=>[shp(cyl(8,0,20,5),'#4a3c70',0,2,-5)],()=>[[-7,11,.35],[0,16,0],[7,10,-.4]].map(([x,h,r])=>shp(cyl(h*1.7,0,6,5),'#9a80f0',x,h*.8,-5,{r:[0,0,r]}))]],
  ghhall:[[()=>[...[0,1,2,3,4].map(i=>shp(cyl(18+[0,8,14,8,0][i],5,5,7),'#a8bcb8',(i-2)*7,19+[0,4,7,4,0][i],-3)),shp(boxm(40,5,6),'#3a5a60',0,8,-3)],()=>[0,1,2,3,4].map(i=>shp(sph(1,5),'#8fffe8',(i-2)*7,13,-6,{s:[2.6,4.4,1.6]}))],
    [()=>[shp(tor(20,3,16),'#d8c8a0',0,22,-2,{r:[Math.PI/2,0,0]}),shp(tor(11,2.4,14),'#f0e4cc',1,22,-3,{r:[Math.PI/2,0,0]})],()=>orbs3([[1,22,5]],'#8fe0ff')],
    [()=>[...[-8,0,8].map((x,i)=>shp(cyl(22-i%2*6,1.4,2.6,5),'#e07a8a',x,11-i%2*3,-4,{r:[0,0,(i-1)*.25]}))],()=>orbs3([[-11,22,4],[0,15,3.4],[11,22,4]],'#ffb0c0')]],
  ghumbra:[[()=>[shp(cyl(3,30,30,16),'#c89a62',0,22,-2,{r:[Math.PI/2,0,0]}),shp(tor(28,2.4,20),DCLR.gold2,0,22,-4,{r:[Math.PI/2,0,0]}),shp(boxm(2.4,14,2),DCLR.ink,2,27,-5,{r:[0,0,-.4]})],()=>[0,1,2,3,4,5,6,7].map(i=>shp(sph(1,4),'#ffb84a',Math.cos(i*.785)*11,22+Math.sin(i*.785)*11,-4.6,{s:[2,2,1.4]}))],
    [()=>[shp(boxm(20,32,2),'#1a1220',0,18,-1)],()=>[[-5,26],[5,26]].map(([x,y])=>shp(sph(1,6),'#ffa040',x,y,-3,{s:[5,2.6,1.6]}))],
    [()=>[shp(cyl(30,8,11,8),'#8a6252',0,15,-6),shp(cyl(4,13,10,8),'#a87a5a',0,31,-6)],()=>[shp(cyl(10,0,7,6),'#ffb04a',0,38,-6)]]],
  ghvault:[[()=>[shp(boxm(40,2.6,9),DCLR.wood,0,11,-4),shp(boxm(40,2.6,9),DCLR.wood,0,25,-4),...[-14,-4,8].map((x,i)=>shp(boxm(6,9,5),['#e0c060','#6ad0c8','#ff8ab0'][i],x,17,-4))],()=>orbs3([[-12,31,9],[0,31,7.4],[12,31,8.4],[16,16.4,6.4]],'#ffb8e4')],
    [()=>[0,1,2,3].map(i=>shp(cyl(8+i*5,.7,.7,4),'#d8cce8',-12+i*8,36-i*2.5,-3)),()=>[0,1,2,3].map(i=>shp(sph(1,7),['#ffa0d8','#a8d8ff','#fff0a0','#c8a8ff'][i],-12+i*8,31-i*5,-3,{s:[7.4,7.4,6]}))]],
  ghden:[[()=>[...[-1,1].map(s=>shp(cyl(30,1,5,6),DCLR.bn,s*11,20,-4,{r:[0,0,s*.45]})),shp(boxm(15,24,1.6),DCLR.red,0,22,-2),shp(cyl(2.4,20,20,6),DCLR.wood,0,34,-3,{s:[1,1,.2]})],()=>[[-3.6,26],[3.6,26]].map(([x,y])=>shp(sph(1,5),'#ffb84a',x,y,-4,{s:[3.4,2,1.4]}))],
    [()=>[shp(sph(1,9),DCLR.bn,0,24,-4,{s:[19,15,9]}),shp(boxm(9,9,5),DCLR.bn,0,15,-5),...[-1,1].map(s=>shp(cyl(17,0,4,6),DCLR.bn,s*14,30,-4,{r:[0,0,-s*.8]}))],()=>[-1,1].map(s=>shp(sph(1,5),'#ff7a2a',s*4.4,23,-8.4,{s:[4.4,3.6,1.6]}))],
    [()=>[0,1,2].map(i=>shp(boxm(2.6,26,1.4),'#2a1216',-7+i*7,20,-.6,{r:[0,0,-.28]})),()=>orbs3([[-14,7,2.4],[14,9,2]],'#ff8a3a')]],
  ghvigil:[[()=>[shp(boxm(25,32,3),'#6a7cc8',0,20,-1),shp(cyl(3.4,25,25,14),'#6a7cc8',0,32,-1,{r:[Math.PI/2,0,0]})],()=>[shp(boxm(18,25,1),'#1c2a78',0,19,-3),shp(sph(1,9),'#ffe8a0',3,28,-3.4,{s:[8.4,8.4,1.6]}),...[[-5,23],[-2,14],[5,16]].map(([x,y])=>shp(sph(1,4),'#ffffff',x,y,-3.8,{s:[2,2,1]}))]],
    [()=>[0,1,2].map(i=>shp(cyl(9+i*6,.7,.7,4),'#c8d4ff',-11+i*11,36-i*3,-3)),()=>[0,1,2].map(i=>shp(MB().CreatePolyhedron('st',{type:1,size:3.6},GL.scene),'#ffe08a',-11+i*11,29-i*6,-3))],
    [()=>[shp(sph(1,9),'#8a78d8',0,22,-2,{s:[27,15,6]}),shp(sph(1,9),'#6a58b8',0,24.6,-3,{s:[26,10,6]})],()=>[0,1,2,3].map(i=>shp(boxm(1.3,4.6,1),'#fff0c8',-7.5+i*5,16.6,-5.6,{r:[0,0,(i-1.5)*.22]}))]],
  ghjars:[[()=>[shp(boxm(40,2.6,11),DCLR.wood,0,11,-5),...[-13,0,13].flatMap((x,i)=>[shp(sph(1,8),['#d88a5a','#b8684a','#e0a878'][i],x,19,-5,{s:[11,12.5,9]}),shp(cyl(4.4,7,5,8),['#d88a5a','#b8684a','#e0a878'][i],x,26.6,-5)])],()=>[-13,0,13].map(x=>shp(cyl(1,5,5,8),'#8ff0ff',x,29,-5))],
    [()=>[shp(sph(1,9),'#c8764e',0,12,-6,{s:[24,23,15]}),shp(cyl(6,12,9,9),'#a85a3c',0,25,-6),shp(cyl(1.6,25,25,10),'#f0c89a',0,13,-6,{s:[1,1,.64]})],()=>[shp(cyl(1.4,9,9,9),'#8ff0ff',0,28.4,-6),...orbs3([[-3,34,3],[3,38,2.2]],'#bff6ff')]],
    [()=>[0,1,2].map(i=>shp(boxm(12,1,1.2),'#e8b890',-4+i*4,14+i*9,-.8)),()=>orbs3([[-10,7,2.2],[11,24,2.4]],'#8fd8f0')]],
  ghpal:[[()=>[shp(boxm(19,30,1.8),DCLR.red,0,22,-2),shp(boxm(23,2.6,3),DCLR.gold,0,37.4,-2.6),...[-1,0,1].map(i=>shp(cyl(7,5.4,0,3),DCLR.red,i*6.4,5,-2)),shp(boxm(2,28,2),DCLR.gold2,-9,22,-2.6),shp(boxm(2,28,2),DCLR.gold2,9,22,-2.6)],()=>[...[-5,0,5].map(x=>shp(cyl(8,0,4.4,4),'#ffdc7a',x,26,-4)),shp(boxm(14.4,3.4,1.6),'#ffdc7a',0,21,-4)]],
    [()=>[shp(cyl(36,9,11,10),'#b8a0d8',0,18,-7),shp(cyl(4,15,12,10),DCLR.gold,0,38,-7),shp(cyl(5,13,16,10),DCLR.gold2,0,2.5,-7)],()=>[shp(tor(11,1.6,14),'#ffdc7a',0,26,-7)]]],
  ghgal:[[()=>[shp(boxm(30,24,2.4),DCLR.gold,0,21,-1.6),shp(boxm(34,3,3.6),DCLR.gold2,0,33.6,-2)],()=>[shp(boxm(24.6,18.4,1),'#4a8af0',0,21,-3),shp(boxm(3,20,1),'#c8e8ff',-5,21,-3.6,{r:[0,0,-.5]}),shp(boxm(1.6,15,1),'#c8e8ff',1,21,-3.6,{r:[0,0,-.5]})]],
    [()=>[shp(sph(1,12),DCLR.gold,0,22,-1.4,{s:[25,32,4]})],()=>[shp(sph(1,12),'#6ab0ff',0,22,-2.6,{s:[20,26.6,4]}),shp(sph(1,6),'#e8f6ff',-4,28,-4,{s:[5,7,2]})]],
    [()=>[0,1,2].map(i=>shp(cyl(9+i*5,.7,.7,4),'#d8c8ff',-10+i*10,36-i*2.5,-3)),()=>[0,1,2].map(i=>shp(cyl(12-i*2,0,6,4),'#a8d8ff',-10+i*10,26-i*5,-3,{r:[0,0,Math.PI]}))]],
  ghdeep:[[()=>[...maskIt(-9,24,-1.4,.8,'#e6c88a',1),...maskIt(10,18,-1.4,.72,'#a890e8',-1)],()=>orbs3([[-9,35,2],[10,28,2]],'#ffd98a')],
    [()=>maskIt(0,22,-1.4,1.06,'#f0a860',1),()=>orbs3([[-13,12,2.4],[13,14,2.4]],'#ffb0dc')],
    [()=>[shp(boxm(24,35,2),'#4a7ad0',0,18,-1),shp(boxm(28,3,3.4),'#f2e6f0',0,36.5,-1.6),...[-1,1].map(s=>shp(boxm(3,36,3.4),'#f2e6f0',s*13,18,-1.6))],()=>[shp(sph(1,6),'#ffd98a',8,17,-3,{s:[3,3,2]}),shp(boxm(20,1.4,1),'#ffe6b0',0,1.4,-3)]]]};
function unlitGeo(geo,own){if(!geo.i.length&&!geo.out.length)return;let m=GV.unlit;if(!m||m.getScene()!==GL.scene){m=GV.unlit=new BABYLON.StandardMaterial('gvunlit',GL.scene);m.disableLighting=true;m.emissiveColor=BABYLON.Color3.White();}
  for(const q of geo.finish(false)){q.material=m;q.receiveShadows=false;own.push(q);}}
// one wall cell; returns true when this place has its own stone
function dunWall(sc,geo,x,y,south){
  const D=DUN[sc.biome];if(!D)return false;const X=x*DT+DT/2,d=south?DT-10:DT,Z=-(y*DT+d/2),h=south?DH:22;geo.box(X,0,Z,DT,h,d,D.wall,sc.biome==='ghcave'?'#40345e':BIOMES[sc.biome].wall[1]);
  if(south){const f=-(y*DT+d);geo.box(X,h-4,f-1.2,DT,4,3,D.cap);geo.box(X,0,f-1.2,DT,5,3,BIOMES[sc.biome].wall[1]);}
  return true;
}
function dunDress(sc,geo,own){
  const D=DUN[sc.biome],K=DECO[sc.biome];if(!D||!K)return;const g=sc.grid,glow=new Geo(),fl=(x,y)=>y>=0&&y<sc.rows&&x>=0&&x<sc.cols&&!!g[y][x],R=mulberry((sc.area.seed||7)*3+1);
  const busy=[...sc.props.filter(p=>p.kind==='torch').map(p=>[p.x,p.y,36]),...sc.area.features.filter(f=>f.mon||/stairs|chest/.test(f.kind)).map(f=>[f.x,f.y,Math.min(118,(f.r||40)+18)])];
  let last=-9,row=-1;
  for(let y=0;y<sc.rows;y++)for(let x=0;x<sc.cols;x++){if(g[y][x]||!fl(x,y+1))continue;const X=x*DT+DT/2,Y=y*DT+30;
    // a post wherever the wall turns a corner
    for(const s of [-1,1])if(fl(x+s,y)||!fl(x+s,y+1)){const px=X+s*(DT/2-3);geo.box(px,0,-Y-1,7,DH+5,8,D.wall,D.cap);}
    if(row!==y){row=y;last=-9;}if(x-last<2||R()<.3||busy.some(b=>Math.hypot(b[0]-X,b[1]-(Y+10))<b[2]))continue;last=x;
    const k=(R()*K.length)|0,P=sc.biome+k;geo.add(protoOf('dun'+P,K[k][0],false),X,0,-Y-1);glow.add(protoOf('dug'+P,K[k][1],false),X,0,-Y-1);}
  unlitGeo(glow,own);
}

/* ---------- the floor of those places, painted: shade under the walls, a border round each room and a sign in its middle ---------- */
function dunFloor(g,sc){
  const D=DUN[sc.biome];if(!D)return;const G=sc.grid,fl=(x,y)=>y>=0&&y<sc.rows&&x>=0&&x<sc.cols&&!!G[y][x];
  for(let y=0;y<sc.rows;y++)for(let x=0;x<sc.cols;x++){if(!G[y][x])continue;const X=x*DT,Y=y*DT,sh=(x0,y0,x1,y1,a,rx,ry,rw,rh)=>{const q=g.createLinearGradient(x0,y0,x1,y1);q.addColorStop(0,`rgba(10,4,24,${a})`);q.addColorStop(1,'rgba(10,4,24,0)');g.fillStyle=q;g.fillRect(rx,ry,rw,rh);};
    if(!fl(x,y-1))sh(0,Y,0,Y+20,.5,X,Y,DT,20);if(!fl(x-1,y))sh(X,0,X+13,0,.34,X,Y,13,DT);if(!fl(x+1,y))sh(X+DT,0,X+DT-13,0,.34,X+DT-13,Y,13,DT);}
  g.save();g.strokeStyle=g.fillStyle=D.ink;
  for(const r of sc.rooms){const X=r.x*DT,Y=r.y*DT,w=r.w*DT,h=r.h*DT,cx=X+w/2,cy=Y+h/2,q=Math.min(w,h)*.27;
    g.globalAlpha=.34;g.lineWidth=2.4;g.strokeRect(X+13,Y+15,w-26,h-28);g.globalAlpha=.2;g.lineWidth=1;g.strokeRect(X+18,Y+20,w-36,h-38);
    g.globalAlpha=.42;for(const [a,b] of [[X+13,Y+15],[X+w-13,Y+15],[X+13,Y+h-13],[X+w-13,Y+h-13]]){g.beginPath();g.moveTo(a,b-6);g.lineTo(a+6,b);g.lineTo(a,b+6);g.lineTo(a-6,b);g.fill();}
    g.globalAlpha=.3;g.lineWidth=3;ell(g,cx,cy,q*1.2,q);g.stroke();
    if(D.mark==='ring'){g.lineWidth=1.6;ell(g,cx,cy,q*.84,q*.7);g.stroke();ell(g,cx,cy,q*.4,q*.33);g.fill();}
    else if(D.mark==='wave'){g.lineWidth=2.4;for(let i=-1;i<2;i++){g.beginPath();for(let t=0;t<=20;t++){const px=cx-q*.8+t*q*.08,py=cy+i*q*.34+Math.sin(t*.95)*q*.1;t?g.lineTo(px,py):g.moveTo(px,py);}g.stroke();}}
    else if(D.mark==='sun'){for(let i=0;i<12;i++){const a=i*TAU/12;g.beginPath();g.moveTo(cx+Math.cos(a-.09)*q*.5,cy+Math.sin(a-.09)*q*.42);g.lineTo(cx+Math.cos(a)*q*1.06,cy+Math.sin(a)*q*.88);g.lineTo(cx+Math.cos(a+.09)*q*.5,cy+Math.sin(a+.09)*q*.42);g.fill();}}
    else if(D.mark==='claw'){g.lineCap='round';g.lineWidth=q*.11;for(let i=-1;i<2;i++){g.beginPath();g.moveTo(cx+i*q*.4+q*.2,cy-q*.6);g.quadraticCurveTo(cx+i*q*.4+q*.1,cy,cx+i*q*.4-q*.22,cy+q*.6);g.stroke();}}
    else{g.beginPath();for(let i=0;i<16;i++){const a=i*TAU/16-Math.PI/2,k=i%2?.42:i%4?.66:.98;const px=cx+Math.cos(a)*q*k*1.1,py=cy+Math.sin(a)*q*k*.92;i?g.lineTo(px,py):g.moveTo(px,py);}g.fill();}
  }
  g.restore();
}

/* =========================================================
   THE OPEN LANDS: what grows between the paths, and what drifts above it
   ========================================================= */
const FLD={
  ghabash:{blade:['#7d74b0','#5f8f9a','#9488c4'],glow:['#8fffe0','#d0a8ff'],n:1,mote:[.6,.9,.86]},
  ghswamp:{blade:['#6fae8c','#4f8f80','#9cc48a'],glow:['#a8ffd8','#ffe08a'],n:1,mote:[.76,1,.66]},
  ghnoon:{blade:['#c89a4a','#a87440','#e0b868'],glow:['#ffb04a'],n:.55,mote:[1,.82,.5]},
  ghsouq:{n:0,mote:[1,.7,.9]},ghcity:{blade:['#7f9a94','#6a7ca0'],glow:['#ffe08a'],n:.35,mote:[1,.86,.6]},
  ghtoys:{n:0,mote:[1,.86,.5]},
  ghfang:{blade:['#e0b050','#c88a3a','#f0c870'],glow:['#ff9a4a'],n:.7,mote:[1,.76,.4]},
  ghnight:{blade:['#6078c8','#4a60a8','#8a9ce8'],glow:['#ffe8a0','#a8c8ff'],n:.9,mote:[1,.92,.66]},
  ghdream:{blade:['#ffc4e4','#c8d0ff','#fff0c8'],glow:['#ffffff','#ffd8f0'],n:.8,mote:[1,.92,1]},
  ghriver:{blade:['#6ab09a','#4f8a8a','#9ad0a8'],glow:['#8ff0ff'],n:.9,mote:[.6,.94,1]},
  ghmir:{blade:['#7a9ae8','#a8c4ff','#5a74c0'],glow:['#e8f6ff','#a8c8ff'],n:.7,mote:[.84,.94,1]},
  ghheart:{blade:['#f0c8e4','#d0b4f0','#ffe8c8'],glow:['#fff6d0','#ffb8dc'],n:1.1,mote:[1,.9,.8]}};
function fieldDress(sc,geo,own){
  const F=FLD[sc.biome],A=sc.area;if(!F||!F.n||!A||sc.grid)return;const R=mulberry((A.seed||7)*5+3),glow=new Geo(),low=lookTier()===0;
  const no=(x,y)=>onPathList(A.paths||[],x,y,10)||A.plaza&&((x-A.plaza.x)/(A.plaza.rx+14))**2+((y-A.plaza.y)/(A.plaza.ry+14))**2<1||(A.ponds||[]).some(p=>((x-p.x)/(p.rx+12))**2+((y-p.y)/(p.ry+10))**2<1)||A.river&&riverWet(A,x,y)||(A.features||[]).some(f=>Math.hypot(x-f.x,y-f.y)<(f.col||0)+22);
  const blades=F.blade.map((c,i)=>protoOf('fdb'+sc.biome+i,()=>[[-5,0,9,-.34],[-2,2,14,-.1],[2,-1,11,.16],[5,1.4,8,.42],[0,-3,7,.05]].map(([x,z,h,r],k)=>{const m=MB().CreateCylinder('c',{height:h,diameterTop:0,diameterBottom:3.8,tessellation:3,cap:0},GL.scene);return shp(m,k%2?c:F.blade[(i+1)%F.blade.length],x,h*.48,z,{r:[0,k,r]});}),false));
  for(const b of blades)for(let k=0;k<b.n.length;k+=3){b.n[k]=b.n[k+2]=0;b.n[k+1]=1;}   // lit like the ground they stand on, or thin leaves turn to brown twigs
  const stem=protoOf('fds',()=>[shp(cyl(7,1.4,2.2,5),'#efe4f4',0,3.5,0),shp(cyl(4.6,1,1.6,5),'#efe4f4',5,2.3,2)],false),cap=F.glow.map((c,i)=>protoOf('fdg'+c,()=>[shp(cyl(3,2.6,8,6),c,0,7.6,0),shp(cyl(2,1.6,5,5),c,5,5.2,2)],false));
  const N=Math.round(sc.W*sc.H/5200*F.n*(low?.35:GL.coarse?.7:1));
  for(let i=0;i<N;i++){let x=30+R()*(sc.W-60),y=60+R()*(sc.H-80);const k=(R()*blades.length)|0,c=1+((R()*3)|0);
    for(let j=0;j<c;j++,x+=12+R()*12,y+=(R()-.5)*22){if(no(x,y))continue;const s=.9+R()*.7;geo.sw=.3;geo.add(blades[k],x,0,-y,R()*TAU,s);geo.sw=0;}
    if(i%4===0&&!no(x,y)){const s=.8+R()*.6;geo.add(stem,x,0,-y,R()*TAU,s);glow.add(cap[(R()*cap.length)|0],x,0,-y,0,s);}}
  unlitGeo(glow,own);
}
// motes of light: one small cloud of them that follows the eye
const MOTE={ps:null,at:null,b:''};
function ghMotes(){
  const T=inGhabash()&&lookTier()>0&&!B?DUN[scene.biome]||FLD[scene.biome]:null;
  if(!T){if(MOTE.ps)MOTE.ps.emitRate=0;return;}
  if(MOTE.ps&&MOTE.b!==scene.id){MOTE.ps.dispose();MOTE.at.dispose();MOTE.ps=null;}
  if(!MOTE.ps){const e=new BABYLON.TransformNode('ghmotes',GL.scene),c=T.mote,ps=glPuff(e,{tex:'spark',add:true,n:GL.coarse?34:64,box:240,c1:[...c,.8],size:[1.8,4.2],life:[3.4,7],dir:[0,.25,0],spread:.6,power:[1,4],grav:.7,rate:0});MOTE.at=e;MOTE.ps=ps;MOTE.b=scene.id;
    W3.own.push({dispose:()=>{ps.dispose();e.dispose();if(MOTE.ps===ps)MOTE.ps=null;}});}
  MOTE.at.position.set(GL.tgt.x,14,-GL.tgt.y);MOTE.ps.emitRate=GL.coarse?8:14;
}
function dunLight(){   // called at the end of glLight
  const D=scene.dark?DUN[scene.biome]:null,L=W3.lantern;
  if(D){GL.hemi.intensity*=D.amb;GL.hemi.diffuse.set(...D.sky);GL.hemi.groundColor.set(...D.gnd);}
  if(L&&L.dun!==D){L.dun=D;if(D){L.diffuse.set(...D.lamp);L.range=380;}else{L.diffuse.set(1,.78,.48);L.range=300;}}
  ghMotes();
}
