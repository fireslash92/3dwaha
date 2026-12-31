// العمارة العُمانية والأرض: بيوت طين وصاروج بأسطح مستوية وشرفات مدرّجة وأبواب خشب منقوشة ونوافذ بمصاريع،
// ومجسّمات للسفن والخيام والقبور الخلوية والحلبة والمرصد والمناجم والكهف والمخيم وبوابة الكسوف والحظيرة،
// وأرض فيها حبيبات تراب وعشب يتمايل وحصى وتلال على أطراف الخريطة
'use strict';

/* =========================================================
   HOUSES
   ========================================================= */
function housePalette(sc,h){
  if(h.wall&&/^#f/i.test(h.wall[0]))return {w:'#f4f1ea',ws:'#dcd6c8',top:'#ffffff',base:'#cfc8b8'};            // the White City
  if(h.snow)return {w:'#b9b0a2',ws:'#968d80',top:'#d6cfc2',base:'#7f776c',snow:true};                       // mountain stone
  const b=sc&&sc.biome;
  if(b==='coast')return {w:'#e9dcc0',ws:'#cbbb9a',top:'#f3ead6',base:'#b8a684'};                            // coral stone
  if(b==='canyon'||b==='ruins'||b==='luban')return {w:'#d9b27e',ws:'#b8905e',top:'#e6c494',base:'#a07a4c'};   // ochre mud
  if(b==='swamp')return {w:'#b8986a',ws:'#9a7c52',top:'#cbb084',base:'#7f6644'};
  return {w:'#dcc096',ws:'#bfa274',top:'#e8d2aa',base:'#a8895e'};                                           // sarooj and mud
}
function omaniHouse(geo,h,depth,sc){
  if(h.arish){barastiHut(geo,h,depth);return;}
  const C=housePalette(sc,h),W=h.w,Hh=h.wallH,x0=h.x,zf=-h.base,D=Math.max(60,depth),cx=x0+W/2,trim=h.trim||'#2f6b4f',wood='#5a3a1e',woodL='#7a5230';
  const R=mulberry(Math.round(h.x*7+h.base));
  // plinth and the main block
  geo.box(cx,0,zf+D/2-1,W+6,7,D+2,C.base,C.base);
  geo.box(cx,0,zf+D/2,W,Hh,D,C.w,C.top);
  // weathering: a darker band at the foot and faint patches of plaster
  geo.box(cx,7,zf-.25,W,10,.6,C.ws);
  for(let i=0;i<5;i++){const px=x0+10+R()*(W-30),py=14+R()*(Hh-34);geo.box(px,py,zf-.35,8+R()*16,6+R()*10,.6,shade3(C.w,R()<.5?-.05:.05));}
  // the roof: parapet round the edge with stepped crenellations (sharafat) along the front
  const top=Hh;geo.box(cx,top,zf+2,W,8,4,C.w,C.top);geo.box(x0+2,top,zf+D/2,4,8,D,C.ws,C.top);geo.box(x0+W-2,top,zf+D/2,4,8,D,C.ws,C.top);
  for(let x=x0+6;x<=x0+W-6;x+=15){geo.box(x,top+8,zf+2,9,6,4,C.w,C.top);geo.box(x,top+14,zf+2,4.5,5,4,C.w,C.top);if(C.snow)geo.box(x,top+19,zf+2,5,1.6,4.4,'#f6f9fb');}
  if(C.snow){geo.box(cx,top+8.5,zf+D/2,W-8,1.6,D-8,'#f6f9fb');}
  // the upper room (ghurfa) on one side of the roof, away from the door
  const left=h.door>.5,gw=Math.round(W*.36),gx=left?x0+gw/2+10:x0+W-gw/2-10,gz=zf+D*.58,gd=D*.6,gh=40;
  geo.box(gx,top,gz,gw,gh,gd,C.w,C.top);
  for(let x=gx-gw/2+5;x<=gx+gw/2-5;x+=13){geo.box(x,top+gh,gz-gd/2+2,8,5,4,C.w,C.top);geo.box(x,top+gh+5,gz-gd/2+2,4,4,4,C.w,C.top);}
  geo.box(gx,top+12,gz-gd/2-.4,14,18,.8,'#2a1a10');geo.box(gx,top+12,gz-gd/2-.9,15,2,1,woodL);geo.box(gx,top+30.5,gz-gd/2-.6,10,3,.8,'#2a1a10');
  if(C.snow)geo.box(gx,top+gh+9.6,gz,gw,1.8,gd,'#f6f9fb');
  // the carved wooden door with a pointed arch, studs and a brass ring
  const dx=h.doorX,dw=30,dh=48;
  geo.box(dx,0,zf-1.5,dw+10,dh+8,3,shade3(C.w,.06),C.top);
  geo.box(dx,1,zf-3.2,dw,dh,1.6,wood);
  geo.box(dx,dh+1,zf-3.2,dw*.72,6,1.6,wood);geo.box(dx,dh+7,zf-3.2,dw*.4,5,1.6,wood);
  geo.box(dx,1,zf-4.2,1.6,dh,.8,'#3a2412');
  for(let r=0;r<4;r++)for(let c=-1;c<=1;c+=2)for(let k=0;k<3;k++)geo.box(dx+c*(4+k*4.5),8+r*11,zf-4.4,1.6,1.6,.8,'#d9ae4f');
  geo.box(dx+6,24,zf-4.6,3,3,.8,'#e6b453');
  geo.box(dx,0,zf-6,dw+14,3,8,C.base,C.base);
  // windows with painted shutters, a lattice, and a pointed niche above
  for(const k of [.2,.8]){const wx=x0+W*k;if(Math.abs(wx-dx)<34)continue;
    geo.box(wx,30,zf-.6,22,26,1.2,'#24160c');
    geo.box(wx-6,31,zf-1.6,10,24,1,trim);geo.box(wx+6,31,zf-1.6,10,24,1,trim);
    geo.box(wx,42,zf-2.2,22,1.6,.8,shade3(trim,-.3));geo.box(wx,31,zf-2.2,1.6,24,.8,shade3(trim,-.3));
    geo.box(wx,27.5,zf-2.4,26,2.4,3,woodL);
    geo.box(wx,58,zf-.6,10,8,1,'#2a1a10');geo.box(wx,66,zf-.6,5,4,1,'#2a1a10');
    if(Hh>86)for(const s of [-1,1])geo.box(wx+s*14,top-10,zf-.6,3,6,1,'#2a1a10');}
  // wooden water spouts (marazim) at the roof edge
  for(const k of [.08,.92])geo.box(x0+W*k,top-6,zf-6,4,4,12,woodL,'#8a6238');
  // a lantern on its iron arm beside the door (its light comes from the scene)
  geo.box(dx+dw/2+12,Hh*.56,zf-6,3,3,10,'#2f2924');geo.box(dx+dw/2+12,Hh*.56-12,zf-11,8,11,8,'#2f2924','#3a332c');geo.box(dx+dw/2+12,Hh*.56-11,zf-15.2,5,8,.4,'#ffd88a');
  h.lantern={x:dx+dw/2+12,y:h.base+11};
}
// palm-frond huts of the coast and the swamp (arish / barasti)
function barastiHut(geo,h,depth){
  const W=h.w,Hh=h.wallH,x0=h.x,zf=-h.base,D=Math.max(50,depth),cx=x0+W/2;
  geo.box(cx,0,zf+D/2,W,Hh,D,'#b8935a','#c9a46a');
  for(let x=x0+3;x<x0+W;x+=6)geo.box(x,1,zf-.5,2.6,Hh-4,.8,(x/6|0)%2?'#a8834e':'#c9a46a');
  for(const y of [Hh*.3,Hh*.7])geo.box(cx,y,zf-1.2,W,2.4,.8,'#6b4a2b');
  const rz=zf+D/2,ry=Hh+28;
  geo.quad([x0-6,ry,rz],[x0+W+6,ry,rz],[x0+W+10,Hh-4,zf-8],[x0-10,Hh-4,zf-8],'#c9a46a','#a8834e');
  geo.quad([x0-6,ry,rz],[x0+W+6,ry,rz],[x0+W+10,Hh-4,zf+D+8],[x0-10,Hh-4,zf+D+8],'#b8935a');
  geo.box(cx,ry-2,rz,W+14,4,4,'#6b4a2b');
  const dx=h.doorX;geo.box(dx,0,zf-1,26,Hh*.66,1.4,'#3a2412');
}

/* =========================================================
   BIG BUILDINGS AND SET PIECES (anchored where the painted sprite stood)
   ========================================================= */
function featureModel(geo,f){
  const x=f.x,z=-f.y,k=f.kind;
  if(k==='dhow'||k==='boat'){dhow(geo,x,z,k==='boat'?.55:1);return true;}
  if(k==='festival'||k==='expo'){tent(geo,x,z,k==='expo'?['#2f5f8f','#f3ead8']:['#a8322a','#f3ead8'],k==='expo'?'#2f5f8f':'#c9a046');return true;}
  if(k==='tomb'){beehiveTomb(geo,x,z);return true;}
  if(k==='arena'){arenaGate(geo,x,z);return true;}
  if(k==='observatory'){observatory(geo,x,z);return true;}
  if(k==='mine'||k==='cave'){mineMouth(geo,x,z,k==='cave');return true;}
  if(k==='camp'){warCamp(geo,x,z);return true;}
  if(k==='castle'){eclipseGate(geo,x,z);return true;}
  if(k==='pen'){breedPen(geo,x,z);return true;}
  if(k==='waterfall'){waterfall3D(geo,f);return true;}
  return false;
}
function dhow(geo,x,z,s){
  const S=v=>v*s;
  geo.add(protoOf('dhowhull',()=>[shp(sph(1,16),'#7a4a2a',0,6,0,{s:[170,44,50]}),shp(sph(1,12),'#5a341c',0,2,0,{s:[176,30,52]}),shp(boxm(140,3,36),'#a8794a',0,26,0),
    shp(boxm(30,16,38),'#8a5a31',-62,30,0),shp(boxm(34,3,40),'#a8794a',-62,38.5,0),shp(boxm(2,8,36),'#6b4a2b',-46,34,0),
    shp(cyl(36,1.6,2,5),'#6b4a2b',88,28,0,{r:[0,0,-1.1]}),shp(boxm(130,2,2),'#6b4a2b',8,32,18),shp(boxm(130,2,2),'#6b4a2b',8,32,-18)],false),x,0,z,0,s);
  geo.add(protoOf('dhowmast',()=>[shp(cyl(118,3,4.4,6),'#5a3a1e',10,85,0),shp(cyl(150,1.6,2.4,5),'#6b4a2b',14,112,0,{r:[0,0,-1.05]})],false),x,0,z,0,s);
  // the lateen sail: a big triangle from the yard down to the deck
  const ax=x+S(-48),ay=S(70),bx=x+S(78),by=S(176),cx2=x+S(40),cy=S(34);
  geo.quad([ax,ay,z-.5],[bx,by,z-.5],[cx2,cy,z-.5],[cx2,cy,z-.5],'#efe2c4','#d9c9a4');
  geo.quad([ax,ay,z+.5],[bx,by,z+.5],[cx2,cy,z+.5],[cx2,cy,z+.5],'#d9c9a4');
}
function tent(geo,x,z,cols,trim){
  const R=58,H=78,base=44,n=12;
  for(const [px,pz] of [[-48,-30],[48,-30],[-48,30],[48,30],[0,0]])geo.box(x+px,0,z+pz,4,px||pz?base:H,4,'#6b4a2b');
  for(let i=0;i<n;i++){const a0=i/n*TAU,a1=(i+1)/n*TAU,c=cols[i%2];
    geo.quad([x,H,z],[x,H,z],[x+Math.cos(a1)*R,base,z+Math.sin(a1)*R*.7],[x+Math.cos(a0)*R,base,z+Math.sin(a0)*R*.7],c);
    if(Math.sin((a0+a1)/2)>0)geo.quad([x+Math.cos(a0)*R,base,z+Math.sin(a0)*R*.7],[x+Math.cos(a1)*R,base,z+Math.sin(a1)*R*.7],[x+Math.cos(a1)*R,6,z+Math.sin(a1)*R*.7],[x+Math.cos(a0)*R,6,z+Math.sin(a0)*R*.7],shade3(c,-.12));
    geo.quad([x+Math.cos(a0)*R,base,z+Math.sin(a0)*R*.7],[x+Math.cos(a1)*R,base,z+Math.sin(a1)*R*.7],[x+Math.cos(a1)*R*1.02,base-9,z+Math.sin(a1)*R*.72],[x+Math.cos(a0)*R*1.02,base-9,z+Math.sin(a0)*R*.72],i%2?trim:'#f3ead8');}
  geo.box(x,H,z,2,18,2,'#6b4a2b');geo.quad([x+1,H+18,z],[x+20,H+13,z],[x+1,H+8,z],[x+1,H+8,z],trim);
  geo.box(x,0,z-34,70,12,14,'#8a5a31','#d9b072');for(let i=0;i<4;i++)geo.add(protoOf('jarS',()=>[shp(sph(1,8),'#c98a4e',0,5,0,{s:[8,10,8]})]),x-24+i*16,12,z-34,0,1);
}
function beehiveTomb(geo,x,z){
  const rings=[[42,18,'#b8a07a'],[38,16,'#c9b08a'],[33,15,'#b8a07a'],[27,14,'#c9b08a'],[20,13,'#b8a07a'],[13,11,'#c9b08a'],[6,8,'#b8a07a']];let y=0;
  for(const [r,h,c] of rings){geo.add(protoOf('tring'+r,()=>[shp(cyl(h,r*2-6,r*2,14),c,0,h/2,0)],false),x,y,z,0,1);y+=h;}
  geo.box(x,0,z-36,16,24,6,'#3a2a1c');geo.box(x,24,z-37,22,4,7,'#a8906a');
  for(let i=0;i<10;i++){const a=i/10*Math.PI+Math.PI;geo.add(rockProto('mesa',i),x+Math.cos(a)*56,0,z+Math.sin(a)*30+10,i,.18);}
}
function arenaGate(geo,x,z){
  const st='#c9a46e',stL='#e0c08a';
  for(const s of [-1,1]){geo.add(protoOf('atower',()=>[shp(cyl(120,46,50,14),st,0,60,0),shp(cyl(8,54,54,14),stL,0,124,0),...[0,1,2,3,4,5,6,7].map(i=>shp(boxm(8,10,8),stL,Math.cos(i/8*TAU)*24,133,Math.sin(i/8*TAU)*24)),shp(boxm(8,20,2),'#3a2412',0,80,-24)],false),x+s*72,0,z,0,1);
    geo.box(x+s*120,0,z+6,46,80,30,st,stL);for(let k=0;k<3;k++)geo.box(x+s*(104+k*14),80,z-6,8,10,6,stL);}
  geo.box(x,0,z,98,100,30,st,stL);geo.box(x,0,z-15.5,52,74,2,'#2a1a10');
  for(let i=0;i<9;i++){const a=Math.PI*i/8;geo.box(x+Math.cos(a)*30,74+Math.sin(a)*18,z-16,7,6,3,stL);}
  for(let x2=x-44;x2<=x+44;x2+=14)geo.box(x2,100,z-10,8,10,8,stL);
  for(const s of [-1,1]){geo.box(x+s*36,44,z-16.5,14,40,.6,'#a8322a');geo.box(x+s*36,40,z-17,14,4,.6,'#e9c86a');}
}
function observatory(geo,x,z){
  geo.add(protoOf('obsT',()=>[shp(cyl(10,86,92,16),'#9a8e7a',0,5,0),shp(cyl(130,64,72,16),'#c9bda6',0,75,0),shp(cyl(8,74,74,16),'#e0d6c2',0,144,0),
    shp(sph(70,16),'#d9d2c4',0,150,0,{s:[1,.75,1]}),shp(boxm(10,40,40),'#2a2a36',0,168,-22,{r:[.7,0,0]}),shp(cyl(44,5,8,8),'#8a7a5a',0,176,-18,{r:[-.9,0,0]}),
    shp(boxm(20,32,4),'#3a2412',0,16,-35),shp(boxm(10,14,2),'#2a1a10',-20,90,-35),shp(boxm(10,14,2),'#2a1a10',20,70,-35),shp(sph(1,12),'#f6f9fb',0,177,0,{s:[56,18,56]})],false),x,0,z,0,1);
}
function mineMouth(geo,x,z,cave){
  const rk=cave?['#5a6a4a','#4a5a3a','#6f8a5a']:['#a8683e','#8a5232','#c98a5a'];
  geo.add(protoOf('mmound'+(cave?'c':''),()=>[shp(ico(1,1),rk[0],0,30,10,{s:[74,62,46]}),shp(ico(1,1),rk[1],-44,18,6,{s:[34,36,30]}),shp(ico(1,1),rk[2],40,22,4,{s:[36,40,32]}),shp(ico(1,1),rk[0],6,66,14,{s:[40,26,30]})],true),x,0,z,0,1);
  geo.box(x,0,z-34,40,48,8,'#140c08');
  if(cave){for(let i=0;i<6;i++)geo.add(tuftProto('fern',i),x-50+i*20,0,z-34+(i%2)*6,i,1.2);geo.add(protoOf('moss',()=>[shp(sph(1,8),'#4f8a3a',0,0,0,{s:[30,6,14]})]),x,58,z-30,0,1);return;}
  geo.box(x-22,0,z-38,6,52,6,'#6b4a2b');geo.box(x+22,0,z-38,6,52,6,'#6b4a2b');geo.box(x,50,z-38,52,7,7,'#7a5230');
  for(let i=0;i<5;i++){geo.box(x,0,z-46-i*14,34,2,5,'#5a3a1e');}
  for(const s of [-1,1])geo.box(x+s*10,2,z-74,2.4,2.4,70,'#9aa6ae');
}
function warCamp(geo,x,z){
  for(const [px,pz,c] of [[-52,8,'#a8322a'],[0,-6,'#d6cbb3'],[54,10,'#2f5f8f']]){const R=30,H=52,n=8;
    for(let i=0;i<n;i++){const a0=i/n*TAU,a1=(i+1)/n*TAU;geo.quad([x+px,H,z+pz],[x+px,H,z+pz],[x+px+Math.cos(a1)*R,0,z+pz+Math.sin(a1)*R*.8],[x+px+Math.cos(a0)*R,0,z+pz+Math.sin(a0)*R*.8],i%2?c:shade3(c,-.15));}
    geo.box(x+px,H,z+pz,2,22,2,'#2a1c12');geo.quad([x+px+1,H+22,z+pz],[x+px+18,H+18,z+pz],[x+px+1,H+13,z+pz],[x+px+1,H+13,z+pz],c);}
  geo.box(x+20,0,z-40,26,14,16,'#7a5a3a','#8a6a4a');geo.box(x-30,0,z-44,18,12,14,'#7a5a3a','#8a6a4a');
  for(let i=0;i<6;i++){const a=i/6*TAU;geo.box(x+Math.cos(a)*9,0,z-28+Math.sin(a)*6,5,4,5,'#6b6258');}
  flameAt(x,4,z-28,1.6);
}
function eclipseGate(geo,x,z){
  const st='#3a2a30',stL='#4f3a42',glow=W3.eclipseMat||(W3.eclipseMat=(()=>{const m=new BABYLON.StandardMaterial('eclipse',GL.scene);m.disableLighting=true;m.emissiveColor=new BABYLON.Color3(1,.25,.2);GL.ownMats.push(m);return m;})());
  for(const s of [-1,1]){geo.box(x+s*80,0,z,58,160,58,st,stL);for(let k=0;k<4;k++)geo.box(x+s*80-22+k*14.6,160,z-26,9,12,8,stL);geo.box(x+s*80,0,z,64,12,64,'#2a1c22');}
  geo.box(x,0,z+4,104,128,40,st,stL);for(let x2=x-44;x2<=x+44;x2+=14.6)geo.box(x2,128,z-14,9,12,8,stL);
  geo.box(x,0,z-16.5,56,90,2,'#0a0406');for(let i=0;i<11;i++){const a=Math.PI*i/10;geo.box(x+Math.cos(a)*30,90+Math.sin(a)*20,z-17,8,7,3,stL);}
  for(const s of [-1,1]){geo.box(x+s*128,0,z+10,60,96,30,st,stL);geo.box(x+s*44,40,z-17.4,16,50,.6,'#140608');geo.box(x+s*44,36,z-17.8,16,4,.6,'#a8322a');}
  const win=(wx,wy,wz)=>{const m=MB().CreatePlane('ewin',{width:10,height:16},GL.scene);m.position.set(wx,wy,wz);m.material=glow;W3.own.push(m);};
  for(const s of [-1,1]){win(x+s*80,120,z-29.5);win(x+s*80,70,z-29.5);}
  const sun=MB().CreateDisc('esun',{radius:26,tessellation:24},GL.scene);sun.position.set(x,180,z+20);sun.material=glow;W3.own.push(sun);
  const core=MB().CreateDisc('esun2',{radius:22,tessellation:24},GL.scene);core.position.set(x+3,180,z+19);core.material=W3.blackMat||(W3.blackMat=(()=>{const m=new BABYLON.StandardMaterial('eblack',GL.scene);m.disableLighting=true;m.emissiveColor=new BABYLON.Color3(.02,.01,.015);GL.ownMats.push(m);return m;})());W3.own.push(core);
}
function breedPen(geo,x,z){
  for(let i=0;i<14;i++){const a=i/14*TAU;geo.box(x+Math.cos(a)*64,0,z+Math.sin(a)*34,4,24,4,'#6f4a2b','#57381f');}
  for(let i=0;i<14;i++){const a0=i/14*TAU,a1=(i+1)/14*TAU;if(i===10)continue;for(const h of [9,18])geo.quad([x+Math.cos(a0)*64,h+2,z+Math.sin(a0)*34],[x+Math.cos(a1)*64,h+2,z+Math.sin(a1)*34],[x+Math.cos(a1)*64,h,z+Math.sin(a1)*34],[x+Math.cos(a0)*64,h,z+Math.sin(a0)*34],'#9a6a3d');}
  geo.box(x-20,0,z+10,40,10,12,'#7a5a3a','#3f6fa0');for(let i=0;i<3;i++)geo.box(x+24+i*12,0,z+6,11,8+i%2*4,11,'#d9b860','#e9cc78');
}

/* =========================================================
   GROUND: grain under the sun, swaying grass on green earth, pebbles on sand, and hills past the edges
   ========================================================= */
function grainTexture(){
  if(LOOK.grain)return LOOK.grain;
  const N=256,cv=document.createElement('canvas');cv.width=cv.height=N;const g=cv.getContext('2d'),img=g.createImageData(N,N),R=mulberry(7),h=new Float32Array(N*N);
  for(let o=0;o<6;o++){const f=2<<o,amp=1/(o+1);const grid=[];for(let i=0;i<=f;i++){grid.push([]);for(let j=0;j<=f;j++)grid[i].push(R());}
    for(let y=0;y<N;y++)for(let x=0;x<N;x++){const gx=x/N*f,gy=y/N*f,ix=gx|0,iy=gy|0,fx=gx-ix,fy=gy-iy,a=grid[iy%f][ix%f],b=grid[iy%f][(ix+1)%f],c=grid[(iy+1)%f][ix%f],d=grid[(iy+1)%f][(ix+1)%f];
      h[y*N+x]+=((a*(1-fx)+b*fx)*(1-fy)+(c*(1-fx)+d*fx)*fy)*amp;}}
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const dx=h[y*N+(x+1)%N]-h[y*N+(x+N-1)%N],dy=h[((y+1)%N)*N+x]-h[((y+N-1)%N)*N+x],nx=-dx*2.2,ny=-dy*2.2,l=Math.hypot(nx,ny,1),o=(y*N+x)*4;
    img.data[o]=(nx/l*.5+.5)*255;img.data[o+1]=(ny/l*.5+.5)*255;img.data[o+2]=(1/l*.5+.5)*255;img.data[o+3]=255;}
  g.putImageData(img,0,0);return LOOK.grain=cv;
}
function glGround(sc,gm){
  if(lookTier()===0)return;
  const t=new BABYLON.DynamicTexture('grain',grainTexture(),GL.scene,true);t.update(false);t.wrapU=t.wrapV=BABYLON.Texture.WRAP_ADDRESSMODE;
  t.uScale=sc.W/56;t.vScale=sc.H/56;gm.bumpTexture=t;gm.bumpTexture.level=sc.interior?.35:.6;
  if(sc.interior||sc.grid)return;
  // sample the painted map to know where earth is green and where it is sand
  const s=6,cw=Math.ceil(sc.W/s),ch=Math.ceil(sc.H/s),cv=document.createElement('canvas');cv.width=cw;cv.height=ch;const g=cv.getContext('2d');g.drawImage(sc.ground,0,0,cw,ch);
  const px=g.getImageData(0,0,cw,ch).data,at=(x,y)=>{const i=((Math.min(ch-1,y/s|0))*cw+Math.min(cw-1,x/s|0))*4;return [px[i],px[i+1],px[i+2]];};
  const houses=(sc.area?sc.area.houses:sc.id==='village'?MAP.houses:[])||[],inHouse=(x,y)=>houses.some(h=>x>h.x-6&&x<h.x+h.w+6&&y>h.base-120&&y<h.base+8);
  if(sc.area&&(BIOMES[sc.biome]||{}).clean)return;   // boards and carpets are swept
  const R=mulberry(sc.W*3+sc.H),grass=new Geo(),area=Math.min(1.6,sc.W*sc.H/1e6),n=Math.round((lookTier()>1?3400:1600)*Math.max(.7,area)),peb=pebbleProto(),snowy=sc.biome==='snow';grass.foot=true;
  const petals=[[1,1,1],[1,.86,.36],[.98,.5,.62],[.74,.62,1],[1,.62,.4]];
  let placed=0,pebs=0,flw=0;
  for(let i=0;i<n*5&&placed<n;i++){const x=R()*sc.W,y=R()*sc.H;if(inHouse(x,y))continue;const [r,gg,b]=at(x,y),br=(r+gg+b)/3;
    if(gg>r+10&&gg>b+14&&br>40&&br<200){const patch=.5+.5*Math.sin(x*.013+Math.sin(y*.017)*2)*Math.cos(y*.011+x*.004),q=R();if(q>.35+patch*.75)continue;       // thick here, thin there, as in a real meadow
      const k=1.3+R()*.22,s=.62+patch*.4+R()*.34,t=[r/255*k*1.04,gg/255*k,b/255*k*.96];grass.sw=.9;
      if(flw<n*.07&&q<.075&&patch>.35){grass.add(grassProto(2),x,0,-y,R()*TAU,s*.95,s*.95,s*.95,petals[(Math.sin(x*.01+y*.02)*2.5+2.5+R())%5|0]);flw++;}
      else grass.add(grassProto(q<.5?0:1),x,0,-y,R()*TAU,s,s*(.75+R()*.5),s,t);placed++;}
    else if(sc.id!=='village'&&(!sc.fort||i%6===0)&&r>gg&&gg>b&&r-b>34&&br>105&&br<228){const q=R();
      if(pebs<n*.09&&q<.15){grass.sw=0;grass.add(peb,x,0,-y,R()*TAU,.5+R()*.9,.5+R()*.6,.5+R()*.9,[r/255*.9,gg/255*.85,b/255*.8]);pebs++;placed++;}
      else if(q>.955){grass.sw=.9;const s=.5+R()*.5;grass.add(grassProto(3),x,0,-y,R()*TAU,s,s*.8,s,[r/255*1.1,gg/255*1.08,b/255*.84]);placed++;}}}
  W3.own.push(...grass.finish(false));
  // hills past the edges give the land a horizon (only where no terrain was raised)
  if(terrainStyle(sc))return;
  const B0=sc.area?BIOMES[sc.biome]:null,hc=hex3(B0?B0.base[1]:sc.id==='village'?'#3f6a30':sc.wadi||sc.fort?'#a8794a':'#2c4a22'),hills=new Geo(),hp=protoOf('hill',()=>[shp(ico(1,1),'#ffffff',0,0,0)]);
  const ring=(cx,cz,w,hgt)=>hills.add(hp,cx,-12,cz,R()*TAU,w,hgt,w*.7,[hc[0]*(.8+R()*.3),hc[1]*(.8+R()*.3),hc[2]*(.8+R()*.3)]);
  for(let x=-200;x<sc.W+300;x+=150+R()*80){ring(x,180+R()*140,130+R()*90,70+R()*90);ring(x,-sc.H-180-R()*120,120+R()*90,50+R()*60);}
  for(let y=0;y<sc.H;y+=150+R()*80){ring(-170-R()*120,-y,120+R()*80,60+R()*80);ring(sc.W+170+R()*120,-y,120+R()*80,60+R()*80);}
  W3.own.push(...hills.finish(false));
}
function pebbleProto(){return protoOf('pebble',()=>[shp(ico(1,1),'#ffffff',0,1.4,0,{s:[3.2,2.2,2.6]}),shp(ico(1,1),'#e6e0d6',4,1,2,{s:[2,1.6,2]})],true);}

/* =========================================================
   INSIDE THE HOUSES: a real plaster wall with niches, a lattice window and its shaft of light,
   palm-beam ends, hanging lanterns that light the room, and floor cushions along the walls
   ========================================================= */
function interior3D(sc,own){
  const cfg=sc.cfg,geo=new Geo(),W=sc.W,zw=-WALL,hW=WALL*1.15,wall=cfg.wall[0],wallD=cfg.wall[1];
  geo.box(W/2,0,zw+8,W,hW,16,wall,wallD);                                   // the back wall
  geo.box(W/2,0,zw-.4,W,9,1,'#b99a6e');                                     // plaster skirting
  geo.box(W/2,hW-12,zw-.4,W,12,1,'#4c311d');                                // the ceiling beam
  for(let x=10;x<W;x+=22)geo.add(protoOf('beamEnd',()=>[shp(cyl(14,8,8,8),'#6a4529',0,0,-7,{r:[Math.PI/2,0,0]}),shp(cyl(14.2,4,4,8),'#4c311d',0,0,-7,{r:[Math.PI/2,0,0]})],false),x,hW-6,zw,0,1);
  // niches with a pot in each
  for(const nx of cfg.niches){const cx=nx+15;
    geo.box(cx,40,zw-.6,32,34,1.2,'#a8875a');geo.box(cx,42,zw-1.1,26,30,1,'#7a5a36');geo.add(protoOf('nicheArch',()=>[shp(cyl(1.2,26,26,12),'#7a5a36',0,0,0,{r:[Math.PI/2,0,0],s:[1,1,.55]})],false),cx,72,zw-1.1,0,1);
    geo.box(cx,40,zw-3,30,2.4,6,'#c8a97b');geo.add(protoOf('jarN',()=>[shp(sph(1,8),'#a8713e',0,7,0,{s:[11,14,11]}),shp(cyl(4,6,7,8),'#8a5a2e',0,15,0),shp(cyl(1.6,8,8,8),'#d9ae4f',0,12,0)],false),cx,42,zw-5,0,1);}
  // the lattice window, with warm daylight behind it and a shaft falling to the floor
  const W0=cfg.window.x,wy=hW-78;
  geo.box(W0+28,wy-4,zw-1,64,56,2,'#5b3820');geo.box(W0+28,wy-8,zw-4,70,4,8,'#8a6a48');
  for(let k=0;k<=56;k+=8)geo.box(W0+k,wy,zw-2.6,1.8,48,1.2,'#6e4527');for(let k=0;k<=48;k+=8)geo.box(W0+28,wy+k,zw-2.6,56,1.8,1.2,'#6e4527');
  const glowM=new BABYLON.StandardMaterial('winglow',GL.scene);glowM.disableLighting=true;glowM.emissiveColor=new BABYLON.Color3(1,.88,.62);GL.ownMats.push(glowM);
  const pane=MB().CreatePlane('pane',{width:56,height:48},GL.scene);pane.position.set(W0+28,wy+24,zw-1.6);pane.material=glowM;own.push(pane);
  const shM=new BABYLON.StandardMaterial('shaft',GL.scene);shM.disableLighting=true;shM.emissiveColor=new BABYLON.Color3(1,.86,.55);shM.alpha=.12;shM.alphaMode=BABYLON.Engine.ALPHA_ADD;shM.disableDepthWrite=true;shM.backFaceCulling=false;GL.ownMats.push(shM);
  const shaft=texQuad('shaft',[W0+4,wy+46,zw-3],[W0+52,wy+46,zw-3],[W0+96,0,zw-150],[W0+30,0,zw-150],[0,0,1,1],shM);own.push(shaft);
  // hanging lanterns on the wall, and the warm light they give
  const lm=new BABYLON.StandardMaterial('lglass',GL.scene);lm.disableLighting=true;lm.emissiveColor=new BABYLON.Color3(1,.78,.42);GL.ownMats.push(lm);
  let lx0=0;for(const lx of cfg.lanterns){lx0+=lx;
    geo.box(lx,hW-30,zw-6,1.4,12,1.4,'#2f2924');geo.add(protoOf('ilantern',()=>[shp(cyl(4,12,2,6),'#2f2924',0,6,0),shp(boxm(11,1.6,11),'#2f2924',0,-8,0),shp(boxm(11,1.6,11),'#2f2924',0,3,0)],false),lx,hW-44,zw-8,0,1);
    const gl=MB().CreateBox('lglass',{width:8,height:10,depth:8},GL.scene);gl.position.set(lx,hW-47,zw-8);gl.material=lm;own.push(gl);}
  const pl=new BABYLON.PointLight('roomlight',V3(lx0/cfg.lanterns.length,hW-40,zw-60),GL.scene);pl.diffuse=new BABYLON.Color3(1,.74,.44);pl.specular=BABYLON.Color3.Black();pl.intensity=.55;pl.range=520;own.push(pl);
  // floor cushions along the walls, with pillows against the wall
  const [c0,c1,c2]=cfg.cush;
  for(const c of cfg.cushions){
    if(c.side==='back'){geo.box((c.a+c.b)/2,0,zw-9,c.b-c.a,7,18,c0,shade3(c0,.12));for(let x=c.a+11;x<c.b-6;x+=22){geo.add(protoOf('pillow'+c2,()=>[shp(boxm(20,16,7),c2,0,8,0,{r:[-.25,0,0]}),shp(boxm(14,2,7.4),c1,0,10,0,{r:[-.25,0,0]})],false),x,6,zw-3,0,1);}}
    else{const x=c.side==='left'?22+9:W-22-9;geo.box(x,0,-(c.a+c.b)/2,18,7,c.b-c.a,c0,shade3(c0,.12));for(let y=c.a+11;y<c.b-6;y+=22)geo.add(protoOf('pillowS'+c2,()=>[shp(boxm(7,16,20),c2,0,8,0,{r:[0,0,.25]}),shp(boxm(7.4,2,14),c1,0,10,0,{r:[0,0,.25]})],false),c.side==='left'?24:W-24,6,-y,c.side==='left'?0:Math.PI,1);}
  }
  own.push(...geo.finish(true));
}

/* =========================================================
   TERRAIN AROUND EACH MAP: land rises from the edges into valley sides, mountains or canyon walls
   ========================================================= */
function terrainStyle(sc){
  if(sc.id==='village')return {amp:150,cols:['#3f6a30','#5a7a3a','#8a8a5a'],open:null};
  if(sc.forest)return {amp:180,cols:['#24401c','#2f5226','#5a6a4a']};
  if(sc.wadi)return {amp:260,cols:['#a8794a','#c98a5a','#e0b080'],steep:true};
  if(sc.fort)return {amp:170,cols:['#a8794a','#c9a46e','#e0c08a']};
  if(!sc.area)return null;
  const b=sc.biome,B0=BIOMES[b];
  if(B0.dark)return null;
  const m={snow:{amp:300,cols:['#8a949c','#b8c2ca','#f4f8fa'],snowCap:true},swamp:{amp:60,cols:['#5f6a3e','#6f7a4a','#8a9660']},coast:{amp:90,cols:['#c9ad7a','#d9c08e','#b8a684'],open:'n'},
    canyon:{amp:260,cols:['#8a5232','#b8784a','#d99a6a'],steep:true},ruins:{amp:140,cols:['#b89a68','#c9ad7a','#e6d2a4']},lush:{amp:170,cols:['#2f5a26','#3f6a30','#6a8a4a']},luban:{amp:130,cols:['#a8915e','#bfa676','#dcc89a']}}[b];
  return m||{amp:140,cols:[B0.base[1],B0.base[0],B0.base[2]]};
}
function glTerrain(sc,own){
  const st=terrainStyle(sc);if(!st||lookTier()===0)return false;
  const W=sc.W,H=sc.H,pad=1100,nx=lookTier()>1?72:48,nz=lookTier()>1?60:40,pos=[],col=[],idx=[],c=st.cols.map(hex3),R=mulberry(W+H*3);
  const ph=[R()*9,R()*9,R()*9];
  const height=(x,y)=>{let dx=Math.max(0,-x,x-W),dy=Math.max(0,-y,y-H);if(st.open==='n'&&y<H)dy=0,dx=0;
    const d=Math.hypot(dx,dy),k=Math.min(1,d/(st.steep?240:420)),ridge=.6+.4*Math.sin(x*.006+ph[0])*Math.sin(y*.007+ph[1])+.2*Math.sin(x*.019+y*.013+ph[2]);
    return d<=0?-3:Math.pow(st.steep?Math.min(1,k*1.3):k*k*(3-2*k),1)*st.amp*ridge-2;};
  for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){
    const x=-pad+(W+pad*2)*i/nx,y=-pad+(H+pad*2)*j/nz;
    const h=height(x,y);
    pos.push(x,h,-y);const t=Math.max(0,Math.min(1,h/st.amp));
    let cc=t<.5?c[0].map((v,q)=>v+(c[1][q]-v)*t*2):c[1].map((v,q)=>v+(c[2][q]-v)*(t-.5)*2);
    if(st.snowCap&&t>.55)cc=cc.map(v=>v+(.96-v)*Math.min(1,(t-.55)*3));
    const n=.92+R()*.12;col.push(cc[0]*n,cc[1]*n,cc[2]*n,1);
  }
  for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i,b=a+1,cI=a+nx+1,d=cI+1;idx.push(a,cI,b,b,cI,d);}
  const m=new BABYLON.Mesh('terrain',GL.scene),vd=new BABYLON.VertexData();vd.positions=pos;vd.indices=idx;vd.colors=col;const nr=[];BABYLON.VertexData.ComputeNormals(pos,idx,nr);vd.normals=nr;vd.applyToMesh(m);
  m.material=GL.mats.solid;m.hasVertexAlpha=false;m.receiveShadows=true;m.freezeWorldMatrix();own.push(m);
  wildBelt(sc,st,height,own);
  return true;
}

/* what grows on the slopes past the edges: a belt of trees, bushes and boulders of the same land, thinning with height */
function wildBelt(sc,st,height,own){
  const B0=sc.area?BIOMES[sc.biome]:null,R=mulberry(sc.W*11+sc.H*5),geo=new Geo(),n=lookTier()>1?150:80,W=sc.W,H=sc.H;
  const kinds=sc.id==='village'?['oak','oak','pine','palm']:sc.forest?['pine','oak','pine']:sc.wadi||sc.fort?['palm','acacia']:[B0&&B0.tree||'snowpine'];
  const rk=sc.id==='village'||sc.forest?'mossrock':sc.wadi||sc.fort?'wadi':(B0&&B0.rock!=='pillar'&&B0.rock)||'wadi',dry=st.steep||['coast','ruins','luban','steppe'].includes(sc.biome);
  for(let i=0;i<n;i++){const side=R()*(W*2+H*2),out=26+Math.pow(R(),1.5)*330;let x,y;
    if(side<W){x=side;y=-out;}else if(side<W*2){x=side-W;y=H+out*.6;}else if(side<W*2+H){x=-out;y=side-W*2;}else{x=W+out;y=side-W*2-H;}
    if(st.open==='n'&&y<H)continue;const h=height(x,y),e=Math.hypot(height(x+20,y)-h,height(x,y+20)-h)/20;if(e>1.1)continue;
    const q=R(),s=1.1+R()*.55,tn=[.86+R()*.2,.86+R()*.2,.86+R()*.16];
    if(q<(dry?.3:.68)&&h<st.amp*.8){geo.sw=.8;geo.add(treeProto(kinds[(R()*kinds.length)|0],(R()*6)|0),x,h-3,-y,R()*TAU,s,s*(.9+R()*.2),s,tn);}
    else if(q<.86){geo.sw=0;geo.add(rockProto(rk,(R()*6)|0),x,h-4,-y,R()*TAU,s*(.8+R()*1.1),s*(.7+R()*.9),s*(.8+R()*.8));}
    else{geo.sw=.5;geo.add(dry?tuftProto('shrub',i):bushProto(1),x,h-2,-y,R()*TAU,s*1.2);}}
  geo.sw=0;own.push(...geo.finish(lookTier()>1));
}
