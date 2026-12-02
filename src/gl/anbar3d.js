// لعبة عنبر بالـ 3D: الأولاد والعلب (أو الحجارة) وكرة القماش في ساحة المدينة نفسها
'use strict';

const GLA={A:null,kids:[],cans:[],ball:null,mats:[]};
function glAnbarEnd(){
  if(!GLA.A)return;
  for(const f of GLA.kids)if(f)disposeFigure(f);if(typeof rigSlotOff==='function')for(let i=0;i<GLA.n;i++)rigSlotOff('anbar'+i);for(const m of GLA.cans)m.dispose();if(GLA.ball)GLA.ball.dispose();
  GLA.kids=[];GLA.cans=[];GLA.ball=null;GLA.A=null;
}
function glAnbarBuild(){
  const A=ANBAR;GLA.A=A;
  // the kids stand in the Blender models when they are in use (built the old way only as a fallback)
  const all=[...A.mine,...A.theirs];GLA.n=all.length;
  GLA.kids=all.map((q,i)=>{if(typeof rigModelFor==='function'&&rigModelFor(q.look)&&rigHas(rigModelFor(q.look)))return null;const f=makeFigure(q.look,'','anbar'+i);f.yaw=DIR_YAW[q.dir]||0;return f;});
  const cols=['#c0392b','#2f6fa8','#e9b33c','#3f8a4a'];
  GLA.cans=A.cans.map((c,i)=>{const pr=A.T.stones?protoOf('astone'+i%3,()=>[shp(ico(1,1),['#8a8070','#9a9080','#7a7062'][i%3],0,4,0,{s:[8,6.4,7]})],true)
    :protoOf('acan'+i%4,()=>[shp(cyl(11,7.6,7.6,12),cols[i%4],0,5.5,0),shp(cyl(1.6,7,7,12),'#d9d9d9',0,11.2,0),shp(cyl(1,7.8,7.8,12),'#f3ead8',0,6,0)],false);
    const m=protoMesh(pr,'can',GL.mats.people);glCast(m);return m;});
  GLA.ball=protoMesh(protoOf('aball',()=>[shp(sph(9,10),'#c9a046',0,0,0),shp(tor(9.2,1.4,12),'#7a2f2a',0,0,0),shp(tor(9.2,1.4,12),'#2f6b4f',0,0,0,{r:[Math.PI/2,0,0]})],false),'ball',GL.mats.people);glCast(GLA.ball);
}
function glAnbar(dt,t){
  const A=ANBAR;
  if(!A){if(GLA.A)glAnbarEnd();return;}
  if(GLA.A!==A||GLA.cans.length!==A.cans.length){glAnbarEnd();glAnbarBuild();}
  [...A.mine,...A.theirs].forEach((q,i)=>{const f=GLA.kids[i];if(f){poseFigure(f,q.x,q.y,q.dir,q.moving,q.phase,dt,t,i);return;}
    const I=rigSlot('anbar'+i,rigModelFor(q.look),q.look);if(I)rigPerson(I,q.x,q.y,q.dir,q.moving,q.phase,dt,t,{speed:1.2});});
  A.cans.forEach((c,i)=>{const m=GLA.cans[i];if(!m)return;m.position.set(c.x+(c.down?0:((i%2)-.5)*.8),c.h,-c.y);m.rotation.z=c.rot;m.rotation.x=c.down?c.rot*.6:0;});
  const b=A.ball;GLA.ball.position.set(b.x,b.h+4,-b.y);
}
// the dotted line showing where the throw will go
function anbarAimLine(g){
  const A=ANBAR;if(!A||A.phase!=='aim'||A.thrown)return;
  const dx=A.S.x-hero.x,dy=A.S.y-hero.y,a=Math.atan2(dy,dx)+A.aim;
  g.save();g.setTransform(view.dpr,0,0,view.dpr,0,0);g.fillStyle='#ffe08a';g.strokeStyle='rgba(40,20,5,.8)';g.lineWidth=1.5;
  for(let i=1;i<=7;i++){const s=i*13,x=hero.x+Math.cos(a)*s,y=hero.y+Math.sin(a)*s;
    const p=GL.ok?glProject(x,y,2):[(x-view.camX)*view.zoom,(y-view.camY)*view.zoom];g.globalAlpha=1-i*.08;g.beginPath();g.arc(p[0],p[1],4-i*.25,0,TAU);g.fill();g.stroke();}
  g.restore();
}
