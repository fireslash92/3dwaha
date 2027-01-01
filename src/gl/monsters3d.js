// مجسّمات الوحوش: هياكل أساسية (دابة، طائر، روح، صخري، هلامي، سرطان، محارب، عقرب، أفعى، ضبّ، عنكبوت) تُلوَّن بألوان كل وحش
'use strict';

/* =========================================================
   3D MONSTERS
   The game draws its monsters from a handful of body plans recoloured per region; the same plans are
   built here in 3D (facing +X, toward the party). Bosses with their own special art stay as cut-outs.
   ========================================================= */
const hx=(c,d)=>typeof c==='string'&&/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(c)?c:typeof c==='string'&&/^\d+,\s*\d+,\s*\d+$/.test(c)?'#'+c.split(',').map(v=>(+v).toString(16).padStart(2,'0')).join(''):d;
const CLASSIC={
  wolf:['beast',{body:'#8a817a',dark:'#5e5752',belly:'#b8b0a6',eye:'#ffd04a'},{}],
  lizard:['lizard',{body:'#b88a50',dark:'#7d5a2f',belly:'#d9b27a'},{}],
  bat:['flyer',{body:'#4a2f5a',wing:'#5d3c6e',belly:'#5d3c6e',eye:'#ffd04a',beak:'#ffffff',dark:'#2f1e3a'},{bat:true}],
  wisp:['spirit',{core:'255,244,180',glow:'255,200,90',eye:'#5a3a10'},{}],
  scorpion:['scorp',{body:'#a8703a',dark:'#6b4420',light:'#c9955a',sting:'#3a2410'},{}],
  viper:['snake',{body:'#c9a86a',dark:'#8a6a3a',belly:'#e6d2a4'},{}],
  soldier:['warrior',{body:'#8a8f96',dark:'#4a4f58',trim:'#c9a046',skin:'#9aa6ae',head:'#6f757d',weapon:'#d9dfe4',shield:'#7a2f2a'},{}],
  spider:['spider',{body:'#3a2e3a',dark:'#221a24',light:'#5a465c',eye:'#e0483a'},{}],
};
function monsterSpec(e){
  const d=e.d,c=CLASSIC[e.type];
  if(c)return {kind:c[0],p:c[1],o:c[2],key:e.type};
  if(d.look&&MON3D[d.look])return {kind:d.look,p:d.pal||{},o:d.opt||{},key:d.look+JSON.stringify(d.pal||{})+JSON.stringify(d.opt||{})};
  if(d.art&&MON3D[d.art])return {kind:d.art,p:d.pal||{},o:d.opt||{},key:d.art+JSON.stringify(d.pal||{})+JSON.stringify(d.opt||{})};
  return null;
}
const MON3D={
  beast(p,o){
    const B=hx(p.body,'#8a7a66'),D=hx(p.dark,'#5a4a3a'),Be=hx(p.belly,'#c9b89a'),H=hx(p.horn,'#e9dcc0'),E=hx(p.eye,'#ffd04a'),a=[
      shp(sph(1,10),B,0,27,0,{s:[58,27,23]}),shp(sph(1,8),Be,10,20,0,{s:[30,13,17]}),
      shp(sph(1,10),B,30,39,0,{s:[25,19,18]}),shp(sph(1,8),B,43,36,0,{s:[17,10,11]}),shp(sph(4,6),'#1c120a',51,36.5,0),
      shp(sph(4,6),E,36,42,7.4,{s:[1,1,.5]}),shp(sph(4,6),E,36,42,-7.4,{s:[1,1,.5]}),shp(sph(2,5),'#1c120a',37.4,42,8.6),shp(sph(2,5),'#1c120a',37.4,42,-8.6),
      shp(cyl(o.longTail?34:22,o.thickTail?5:3,o.thickTail?8:5.5,6),B,-34,o.longTail?42:38,0,{r:[0,0,.75]})];
    if(o.horns==='curl')[-1,1].forEach(s=>a.push(shp(tor(17,3.6,10),H,22,48,s*7,{r:[Math.PI/2,0,0]})));
    else if(o.horns==='oryx')[-1,1].forEach(s=>a.push(shp(cyl(34,.6,3,5),H,20,62,s*5,{r:[0,0,.5]})));
    else if(o.horns==='spike')[-1,1].forEach(s=>a.push(shp(cyl(17,0,4.4,5),H,27,54,s*5,{r:[0,0,.25]})));
    else [-1,1].forEach(s=>a.push(shp(cyl(11,0,6,4),D,26,51,s*6,{r:[s*-.3,0,.2]})));
    if(!o.horns)[-1,1].forEach(s=>a.push(shp(cyl(12,0,7,6),B,27,52,s*7.5,{r:[s*-.35,0,.15]}),shp(cyl(8,0,4,5),Be,28.6,51,s*7.9,{r:[s*-.35,0,.15]})));   // ears, pale inside
    [-1,1].forEach(s=>a.push(shp(sph(1,8),Be,36,33,s*8,{s:[9,7,5]})));                                          // cheek fluff
    a.push(shp(sph(1,8),o.longTail?B:Be,o.longTail?-50:-44,o.longTail?54:48,0,{s:[9,8,8]}));                  // tuft at the tail's end
    a.push(shp(sph(2.2,6),'#ffffff',51.6,38,1.2));                                                             // a glint on the nose
    if(o.mane)a.push(shp(sph(1,8),hx(p.mane,D),15,36,0,{s:[27,25,26]}));
    if(o.spots)for(let i=0;i<12;i++)a.push(shp(sph(1,5),hx(p.spot,D),-22+(i%6)*8,30+((i*7)%9),(i<6?1:-1)*(10.4-Math.abs((i%6)-2.5)*.9),{s:[4.6,4.6,2]}));
    if(o.frost)for(let i=0;i<6;i++)a.push(shp(cyl(9+(i%2)*3,0,5,4),'#e6f5ff',-20+i*8,43,0));
    const leg=()=>[shp(cyl(19,5.6,4.4,6),D,0,-9,0),shp(sph(1,6),D,1.8,-17.6,0,{s:[8.5,4.6,7.4]}),shp(sph(1,5),Be,4.6,-18.4,0,{s:[3,2,5]})];   // a round paw with pale toes
    return {body:a,limbs:[[-19,19,6,leg],[-11,19,-6,leg],[14,19,6,leg],[21,19,-6,leg]],anim(m,t){const r=Math.sin(t*5)*.16;m.limbs.forEach((l,i)=>l.rotation.z=i%2?r:-r);m.lift.position.y=Math.sin(t*2.4)*.8;}};
  },
  lizard(p){
    const B=p.body,D=p.dark,a=[shp(sph(1,10),B,0,11,0,{s:[44,16,22]}),shp(sph(1,8),p.belly,3,8,0,{s:[32,9,18]}),shp(sph(1,8),B,25,14,0,{s:[23,13,16]}),
      ...[[-26,10,9],[-35,9,7.4],[-43,10,6],[-50,12.6,4.8],[-55,16.4,3.6],[-57.6,21,2.6]].map(([x,y,d],i)=>shp(sph(1,8),i%2?D:B,x,y,0,{s:[d*1.5,d,d]})),   // the tail, curling up
      shp(cyl(10,0,12,8),D,20,22,0,{r:[0,0,.55],s:[1,1,.25]}),shp(sph(1,6),'#e46a4a',33,10,0,{s:[5,1.4,4]}),   // a frill behind the head, and a red mouth line
shp(sph(3.6,6),'#fff6d8',29,18,6.4),shp(sph(3.6,6),'#fff6d8',29,18,-6.4),shp(sph(1.8,5),'#1c120a',30.2,18,7.6),shp(sph(1.8,5),'#1c120a',30.2,18,-7.6)];
    for(let x=-16;x<=14;x+=5)a.push(shp(cyl(8,0,4.6,4),D,x,21-Math.abs(x)*.14,0));
    const leg=()=>[shp(sph(1,6),D,0,-4,0,{s:[7,8,7]}),shp(sph(1,6),'#6b4f2c',2,-8,0,{s:[9,3,7]}),...[-1,0,1].map(k=>shp(cyl(3,0,1.2,4),'#f3e6c8',6.4,-8.6,k*2.2,{r:[0,0,-Math.PI/2]}))];   // feet with three claws
    return {body:a,limbs:[[-13,9,11,leg],[-13,9,-11,leg],[14,9,11,leg],[14,9,-11,leg]],anim(m,t){m.lift.position.y=Math.sin(t*2.2)*.5;m.limbs.forEach((l,i)=>l.rotation.z=Math.sin(t*4+i*1.6)*.12);}};
  },
  flyer(p,o){
    const B=hx(p.body,'#6a5a7a'),W=hx(p.wing,B),E=hx(p.eye,'#ffd04a'),a=[shp(sph(1,10),B,0,0,0,{s:[22,28,20]}),shp(sph(1,8),hx(p.belly,W),3,-4,0,{s:[14,17,16]}),
      shp(cyl(8,0,5,4),hx(p.beak,'#e9a23a'),12,2,0,{r:[0,0,-Math.PI/2]}),shp(cyl(9,0,4,4),hx(p.dark,B),-3,-17,4,{r:[0,0,Math.PI]}),shp(cyl(9,0,4,4),hx(p.dark,B),-3,-17,-4,{r:[0,0,Math.PI]})];
    const es=o.owl?8:5;[-1,1].forEach(s=>{if(o.owl)a.push(shp(sph(es,6),'#ffffff',8,6,s*5,{s:[.5,1,1]}));a.push(shp(sph(o.owl?5:es,6),E,o.owl?9.4:9,6,s*5,{s:[.5,1,1]}),shp(sph(2.2,5),'#1c120a',10.6,6,s*5.2));
      if(o.owl||o.bat)a.push(shp(cyl(10,0,6,4),B,0,16,s*6,{r:[s*-.25,0,0]}));});
    if(o.bat)[-1,1].forEach(s=>a.push(shp(cyl(4,0,1.6,4),'#ffffff',11,-3,s*2.2,{r:[0,0,Math.PI]})));   // two fangs
    const wing=s=>()=>[shp(sph(1,8),W,0,0,s*17,{s:[20,3,34]}),shp(sph(1,6),hx(p.dark,W),-5,0,s*30,{s:[15,2.4,18]}),
      ...(o.bat?[0,1,2].map(i=>shp(cyl(26-i*4,.5,1.2,4),hx(p.dark,W),-2-i*5,.9,s*14,{r:[s*Math.PI/2,(i-1)*.45,0]})):[])];   // finger bones lying in the membrane
    return {body:a,y:46,limbs:[[0,4,7,wing(1)],[0,4,-7,wing(-1)]],anim(m,t){const w=Math.sin(t*12)*.6;m.limbs[0].rotation.x=-w-.15;m.limbs[1].rotation.x=w+.15;m.lift.position.y=46+Math.sin(t*3.4)*5;}};
  },
  spirit(p){
    const C=hx(p.core,'#fff4b4'),G=hx(p.glow,'#ffc85a'),a=[shp(sph(16,10),C,0,0,0),shp(sph(2.6,5),hx(p.eye,'#3a2a10'),6.6,1,3),shp(sph(2.6,5),hx(p.eye,'#3a2a10'),6.6,1,-3)];
    for(let i=0;i<4;i++)a.push(shp(sph(10-i*2,6),G,-9-i*8,-1+i*1.5,(i%2?2:-2)));
    return {body:a,y:42,glow:G,anim(m,t){m.lift.position.y=42+Math.sin(t*2.6)*5;const pu=.75+.25*Math.sin(t*9);if(m.halo){m.halo.scaling.setAll(70*pu);m.halo.visibility=.75*pu;}}};
  },
  elemental(p,o){
    const B=hx(p.body,'#7a8a96'),D=hx(p.dark,'#4a5662'),L=hx(p.light,'#aab8c4'),G=hx(p.eyeGlow,'#9fe6ff'),a=[shp(ico(1,1),B,0,34,0,{s:[23,29,22],r:[.2,.4,.1]}),shp(ico(1,1),L,-3,46,-7,{s:[13,13,11],r:[.5,1,0]}),
      shp(cyl(19,5,13,5),D,-3,9.5,8),shp(cyl(19,5,13,5),D,3,9.5,-8),shp(sph(5.4,6),G,19,42,5),shp(sph(5.4,6),G,19,42,-5)];
    if(o.crystals)[[-8,62,4,.2],[3,66,-2,-.1],[10,58,6,-.4]].forEach(([x,y,z,r])=>a.push(shp(cyl(17,0,7,5),hx(p.crystal,'#bfe3f0'),x,y,z,{r:[0,0,r]})));
    const arm=()=>[shp(ico(1,1),D,0,-9,0,{s:[9,14,9],r:[0,.6,.2]})];
    return {body:a,limbs:[[2,36,27,arm],[2,36,-27,arm]],flat:true,anim(m,t){m.lift.position.y=Math.sin(t*1.8)*1.2;m.limbs[0].rotation.x=Math.sin(t*1.8)*.2;m.limbs[1].rotation.x=-Math.sin(t*1.8)*.2;}};
  },
  blob(p){
    const B=hx(p.body,'#6aa870'),a=[shp(sph(1,12),B,0,6,0,{s:[50,62,44]}),shp(sph(1,8),hx(p.light,'#b8e0b0'),-8,27,-9,{s:[14,8,10]}),
      shp(sph(8,8),'#ffffff',19,20,7),shp(sph(7,8),'#ffffff',20,20,-8),shp(sph(4,6),'#1c120a',22.4,20,7.4),shp(sph(3.4,6),'#1c120a',23,20,-8.4),shp(sph(1,8),hx(p.dark,B),0,1.5,0,{s:[56,5,50]})];
    return {body:a,anim(m,t){const s=Math.sin(t*3)*.06;m.lift.scaling.set(1-s*.6,1+s,1-s*.6);}};
  },
  crab(p){
    const B=hx(p.body,'#c9694a'),D=hx(p.dark,'#8a3f2a'),a=[shp(sph(1,10),B,0,15,0,{s:[38,21,44]}),shp(sph(1,8),hx(p.light,'#e69a7a'),-3,21,0,{s:[22,9,28]}),
      shp(cyl(8,1.4,1.4,4),D,14,26,5),shp(cyl(8,1.4,1.4,4),D,14,26,-5),shp(sph(4.2,6),'#1c120a',14,31,5),shp(sph(4.2,6),'#1c120a',14,31,-5)];
    for(let i=0;i<3;i++)[-1,1].forEach(s=>a.push(shp(cyl(20,1.8,3,4),D,-9+i*8,8,s*(24+i),{r:[s*.95,0,0]})));
    const claw=s=>()=>[shp(sph(1,8),B,8,0,0,{s:[19,13,12]}),shp(cyl(12,0,6,4),D,19,3,0,{r:[0,0,-1.2]}),shp(cyl(10,0,5,4),D,18,-4,0,{r:[0,0,-1.9]}),shp(cyl(12,3,4,5),B,-1,-2,-s*3,{r:[0,0,1.1]})];
    return {body:a,limbs:[[14,22,16,claw(1)],[14,22,-16,claw(-1)]],anim(m,t){const c=Math.sin(t*4)*.18;m.limbs[0].rotation.z=.3+c;m.limbs[1].rotation.z=.3-c;m.lift.position.y=Math.abs(Math.sin(t*4))*.8;}};
  },
  spider(p){
    const a=[shp(sph(1,10),p.body,-12,18,0,{s:[30,24,28]}),shp(sph(1,8),p.light,-14,24,0,{s:[16,8,14]}),shp(sph(1,10),p.body,10,15,0,{s:[20,15,18]})];
    [[17,19,5],[17,19,-5],[18.6,16,2],[18.6,16,-2]].forEach(q=>a.push(shp(sph(3.2,5),p.eye,q[0],q[1],q[2])));
    const leg=s=>()=>[shp(cyl(22,2.2,2.6,4),p.dark,0,7,s*8,{r:[s*.9,0,0]}),shp(cyl(26,1,2.2,4),p.dark,0,2,s*22,{r:[s*-.35,0,0]})];
    return {body:a,limbs:[0,1,2,3].flatMap(i=>[[-4+i*6,14,8,leg(1)],[-4+i*6,14,-8,leg(-1)]]),anim(m,t){m.limbs.forEach((l,i)=>l.rotation.y=Math.sin(t*6+i*1.3)*.16+((i>>1)-1.5)*.28);m.lift.position.y=Math.sin(t*3)*.8;}};
  },
  warrior(p){
    const B=hx(p.body,'#7a5a4a'),D=hx(p.dark,'#3a2e2a'),T=hx(p.trim,'#c9a046'),a=[shp(boxm(6,17,7),D,0,8.5,5),shp(boxm(6,17,7),D,0,8.5,-5),
      shp(cyl(30,17,21,10),B,0,30,0),shp(cyl(3.4,21.6,21.6,10),T,0,22,0),shp(sph(1,8),B,0,44,0,{s:[19,8,23]}),
      shp(sph(15,10),hx(p.skin,'#b97d52'),1,53,0),shp(sph(1,10),hx(p.head,D),-1,57,0,{s:[18,11,18]}),shp(boxm(5,13,15),hx(p.head,D),-7,51,0),
      shp(sph(2.4,5),'#1c120a',7.6,53.4,3),shp(sph(2.4,5),'#1c120a',7.6,53.4,-3),shp(cyl(1,21,21,12),hx(p.shield,T),6,32,13.4,{r:[Math.PI/2,0,0],s:[1,2.6,1]}),shp(sph(5,6),T,6,32,15.4)];
    const arm=()=>[shp(cyl(15,5,4.4,6),B,0,-7,0),shp(sph(5,6),hx(p.skin,'#b97d52'),0,-15,0),shp(cyl(34,1,2.8,5),hx(p.weapon,'#c9d1d6'),9,-9,0,{r:[0,0,-1.1]}),shp(boxm(2.4,2.4,9),T,1.4,-14,0)];
    return {body:a,limbs:[[3,43,-13,arm]],anim(m,t){m.lift.position.y=Math.sin(t*2.2)*.8;m.limbs[0].rotation.z=.5+Math.sin(t*2.2)*.12;}};
  },
  scorp(p){
    const B=hx(p.body,'#a8703a'),D=hx(p.dark,'#6b4420'),a=[shp(sph(1,10),B,0,11,0,{s:[38,17,26]}),shp(sph(1,8),hx(p.light,'#c9955a'),-2,15,0,{s:[22,7,16]}),shp(sph(3.2,5),'#1c120a',14,15,4),shp(sph(3.2,5),'#1c120a',14,15,-4)];
    for(let i=0;i<4;i++)[-1,1].forEach(s=>a.push(shp(cyl(15,1.6,2.6,4),D,-12+i*7,5,s*14,{r:[s*.9,0,0]})));
    [[-20,14,11],[-28,23,10],[-31,33,9.2],[-28,42.6,8.4],[-20,48.6,7.6]].forEach(([x,y,d],i,A)=>{a.push(shp(sph(d,8),B,x,y,0,{s:[1,1,.9]}));if(i<A.length-1){const n=A[i+1];a.push(shp(sph(d*.7,8),D,(x+n[0])/2,(y+n[1])/2,0));}});
    a.push(shp(sph(1,8),hx(p.light,'#c9955a'),-11,47,0,{s:[8,6.4,6]}),shp(cyl(9,0,3.6,6),hx(p.sting,'#3a2410'),-4.6,43.4,0,{r:[0,0,-2.5]}));   // the bulb and the curved sting
    const claw=()=>[shp(cyl(12,3,3.6,5),B,5,0,0,{r:[0,0,-Math.PI/2]}),shp(sph(1,8),B,15,0,0,{s:[16,10,10]}),shp(cyl(10,0,5,4),D,24,2.4,0,{r:[0,0,-1.3]}),shp(cyl(9,0,4,4),D,23,-2.6,0,{r:[0,0,-1.85]}),...[0,1,2].map(i=>shp(cyl(2.4,0,1.2,4),hx(p.light,'#c9955a'),19+i*2.2,1.2,0,{r:[0,0,Math.PI]}))];   // a row of teeth on the pincer
    return {body:a,limbs:[[14,12,9,claw],[14,12,-9,claw]],anim(m,t){const c=Math.sin(t*3)*.14;m.limbs[0].rotation.y=-.35+c;m.limbs[1].rotation.y=.35-c;m.lift.position.y=Math.sin(t*3)*.4;}};
  },
  snake(p){
    const B=p.body,a=[shp(tor(34,9,16),B,-4,5,0),shp(tor(22,8.4,14),p.dark,-4,12.4,0),shp(cyl(26,7,8.6,8),B,5,28,0,{r:[0,0,-.3]}),shp(sph(1,8),p.belly,8.4,27,0,{s:[5,22,6],r:[0,0,-.3]}),
      shp(sph(1,10),B,14,44,0,{s:[19,11,14]}),shp(sph(2.8,5),'#1c120a',19,46.4,5.4),shp(sph(2.8,5),'#1c120a',19,46.4,-5.4),shp(cyl(8,.6,.6,3),'#c0392b',26,42.6,0,{r:[0,0,-Math.PI/2]})];
    for(let i=0;i<5;i++)a.push(shp(sph(1,5),p.dark,2+i*1.6,18+i*5,0,{s:[9.2,3,9.2],r:[0,0,-.3]}));
    return {body:a,anim(m,t){m.lift.rotation.z=Math.sin(t*2.4)*.07;m.lift.position.y=Math.sin(t*2.4)*.6;}};
  },
};
Object.assign(MON3D,{
  insect(p){
    const Y=hx(p.body,'#e9b33c'),K=hx(p.dark,'#2a2018'),a=[shp(sph(1,10),Y,-12,0,0,{s:[24,17,16]}),shp(sph(1,8),K,-6,0,0,{s:[4,17.6,16.6]}),shp(sph(1,8),K,-15,0,0,{s:[4,16,15]}),shp(cyl(12,0,8,6),K,-27,-2,0,{r:[0,0,Math.PI/2+.25]}),
      shp(sph(1,8),K,4,2,0,{s:[13,11,11]}),shp(sph(1,8),Y,13,4,0,{s:[11,11,12]}),shp(sph(5,6),'#1a1a1a',17,6,4.4),shp(sph(5,6),'#1a1a1a',17,6,-4.4),shp(cyl(10,.5,1,3),K,15,12,3,{r:[.4,0,-.3]}),shp(cyl(10,.5,1,3),K,15,12,-3,{r:[-.4,0,-.3]})];
    for(let i=0;i<3;i++)[-1,1].forEach(s=>a.push(shp(cyl(12,.8,1.4,3),K,1+i*4,-6,s*4,{r:[s*.5,0,.2]})));
    const wing=s=>()=>[shp(sph(1,8),'#dfeaf2',-4,0,s*12,{s:[20,1.4,24]})];
    return {body:a,y:44,limbs:[[2,8,3,wing(1)],[2,8,-3,wing(-1)]],wingMat:true,anim(m,t){const w=Math.sin(t*30)*.5;m.limbs[0].rotation.x=-w-.25;m.limbs[1].rotation.x=w+.25;m.lift.position.y=44+Math.sin(t*4)*4;}};
  },
  mushroom(p){
    const G=hx(p.glow,'#5adca0'),C=hx(p.core,'#c8ffe6'),a=[shp(cyl(26,11,15,10),'#e6f0e8',0,13,0),shp(sph(1,12),G,0,30,0,{s:[48,24,48]}),shp(sph(1,10),C,0,26,0,{s:[40,8,40]}),
      shp(sph(4,6),hx(p.eye,'#0a2a1a'),7,15,5),shp(sph(4,6),hx(p.eye,'#0a2a1a'),7,15,-5)];
    [[-12,40,8],[6,42,-10],[10,38,12],[-6,43,-4]].forEach(q=>a.push(shp(sph(6,6),C,q[0],q[1],q[2])));
    [[-18,6,10,.6],[16,5,-12,.5]].forEach(([x,h,z,s])=>{a.push(shp(cyl(h*2,4*s,5*s,6),'#e6f0e8',x,h,z),shp(sph(1,8),G,x,h*2,z,{s:[18*s,10*s,18*s]}));});
    return {body:a,glow:G,anim(m,t){const s=Math.sin(t*2.4)*.04;m.lift.scaling.set(1+s,1-s,1+s);if(m.halo){m.halo.position.y=30;m.halo.scaling.setAll(80*(.8+.2*Math.sin(t*3)));m.halo.visibility=.5;}}};
  },
  treant(p){
    const B=hx(p.body,'#6b4a2b'),L=hx(p.light,'#8a6a3e'),D=hx(p.dark,'#3f2a18'),G=hx(p.crystal,'#5f8a44'),E=hx(p.eyeGlow,'#c8ff78'),a=[
      shp(cyl(52,22,30,8),B,0,26,0),shp(cyl(52,10,12,6),L,-8,28,-10),shp(sph(5,6),E,13,44,5),shp(sph(5,6),E,13,44,-5),shp(boxm(5,3,16),D,14,36,0),
      shp(ico(26,1),G,-2,66,0),shp(ico(18,1),G,-18,58,8),shp(ico(17,1),G,14,60,-8),shp(ico(14,1),'#7aa04e',0,80,-4)];
    for(let i=0;i<5;i++){const an=i/5*TAU;a.push(shp(cyl(20,3,7,5),D,Math.cos(an)*14,4,Math.sin(an)*12,{r:[Math.sin(an)*.9,0,-Math.cos(an)*.9]}));}
    const arm=s=>()=>[shp(cyl(30,4,7,5),B,0,-12,0),shp(cyl(14,1.6,3.4,4),D,4,-28,s*3,{r:[0,0,-.6]}),shp(cyl(12,1.6,3,4),D,-3,-28,-s*3,{r:[0,0,.5]}),shp(ico(9,1),G,0,-4,s*4)];
    return {body:a,flat:true,limbs:[[0,46,24,arm(1)],[0,46,-24,arm(-1)]],anim(m,t){m.limbs[0].rotation.x=.4+Math.sin(t*1.6)*.15;m.limbs[1].rotation.x=-.4-Math.sin(t*1.6)*.15;m.lift.rotation.z=Math.sin(t*1.6)*.03;}};
  },
  frog(p){
    const B=hx(p.body,'#4f8a3a'),L=hx(p.light,'#8ac46a'),D=hx(p.dark,'#2f5a26'),a=[shp(sph(1,10),B,0,13,0,{s:[38,24,32]}),shp(sph(1,8),L,6,9,0,{s:[24,13,24]}),
      shp(sph(11,8),B,10,25,7),shp(sph(11,8),B,10,25,-7),shp(sph(7,6),'#fff6d0',13,28,8),shp(sph(7,6),'#fff6d0',13,28,-8),shp(sph(3.6,5),'#1c120a',15.6,28,8.4),shp(sph(3.6,5),'#1c120a',15.6,28,-8.4),
      shp(sph(1,8),D,17,13,0,{s:[5,2,18]}),shp(sph(1,8),D,-10,5,12,{s:[20,9,10]}),shp(sph(1,8),D,-10,5,-12,{s:[20,9,10]}),shp(sph(1,6),D,12,2,10,{s:[10,3,7]}),shp(sph(1,6),D,12,2,-10,{s:[10,3,7]})];
    for(let i=0;i<5;i++)a.push(shp(sph(4,5),D,-10+i*5,24-((i*3)%5),((i%2)?6:-6)));
    return {body:a,anim(m,t){const h=Math.max(0,Math.sin(t*2.2));m.lift.position.y=h*h*6;m.lift.scaling.set(1,1+Math.sin(t*2.2)*.05,1);}};
  },
  heron(p){
    const B=hx(p.body,'#c9d1d6'),W=hx(p.wing,'#8a9aa6'),D=hx(p.dark,'#4a5a66'),a=[shp(sph(1,10),B,-4,50,0,{s:[30,18,16]}),shp(sph(1,8),W,-8,52,0,{s:[24,12,17]}),shp(cyl(12,0,7,5),W,-22,48,0,{r:[0,0,Math.PI/2+.3]}),
      shp(cyl(28,3,5,6),B,8,66,0,{r:[0,0,-.32]}),shp(sph(1,8),B,13,80,0,{s:[11,9,9]}),shp(cyl(18,0,3.4,5),hx(p.beak,'#e9a23a'),24,79,0,{r:[0,0,-Math.PI/2]}),
      shp(sph(2.6,5),hx(p.eye,'#ffcc33'),15,82,3.4),shp(sph(2.6,5),hx(p.eye,'#ffcc33'),15,82,-3.4),shp(cyl(12,0,2,3),D,4,86,0,{r:[0,0,1.2]})];
    const leg=()=>[shp(cyl(42,1.6,1.8,4),D,0,-21,0),shp(sph(1,5),D,3,-42,0,{s:[8,1.4,5]})];
    return {body:a,limbs:[[-2,42,4,leg],[-2,42,-4,leg]],anim(m,t){m.limbs[0].rotation.z=Math.sin(t*1.4)*.08;m.limbs[1].rotation.z=-Math.sin(t*1.4)*.08;m.lift.position.y=Math.sin(t*1.4)*.6;}};
  },
  drake(p,o){return winged(p,o,false);},
  griffin(p,o){return winged(p,o,true);},
});
// shadow drake and griffin: a four-legged body with two big wings
function winged(p,o,beak){
  const B=hx(p.body,'#3a1a22'),Be=hx(p.belly,'#6a2a3a'),W=hx(p.wing,'#2a0e14'),D=hx(p.dark,'#140608'),E=hx(p.eye,'#ffcc33'),Bk=hx(p.beak,'#e9c86a'),a=[
    shp(sph(1,10),B,0,34,0,{s:[56,26,26]}),shp(sph(1,8),Be,6,28,0,{s:[36,13,20]}),shp(cyl(24,8,12,7),B,24,50,0,{r:[0,0,-.75]}),shp(sph(1,10),beak?Be:B,34,62,0,{s:[20,17,16]}),
    shp(sph(4.4,6),E,40,66,6),shp(sph(4.4,6),E,40,66,-6),shp(sph(2,5),'#1c120a',42,66,7),shp(sph(2,5),'#1c120a',42,66,-7),
    beak?shp(cyl(14,0,8,5),Bk,47,58,0,{r:[0,0,-Math.PI/2-.4]}):shp(sph(1,8),B,46,58,0,{s:[16,9,11]}),
    shp(cyl(40,1,7,6),B,-38,34,0,{r:[0,0,1.25]})];
  if(beak)a.push(shp(sph(1,8),Be,26,56,0,{s:[16,18,20]}),shp(cyl(10,0,5,4),Be,28,74,5,{r:[0,0,-.3]}),shp(cyl(10,0,5,4),Be,28,74,-5,{r:[0,0,-.3]}),shp(sph(7,6),Bk,-56,40,0));
  else [-12,0,12].forEach((x,i)=>a.push(shp(cyl(10,0,7,4),D,x,48-i,0)),a.push(shp(cyl(16,0,4.4,5),Bk,30,74,6,{r:[0,0,.5]}),shp(cyl(16,0,4.4,5),Bk,30,74,-6,{r:[0,0,.5]})));
  const leg=()=>[shp(cyl(22,6,5,6),D,0,-11,0),shp(sph(1,5),D,2,-22,0,{s:[9,3.4,7]})],wing=s=>()=>[shp(sph(1,8),W,-6,4,s*26,{s:[30,3,46]}),shp(sph(1,6),D,-16,4,s*48,{s:[18,2.4,20]})];
  return {body:a,limbs:[[-20,24,8,leg],[-12,24,-8,leg],[16,24,8,leg],[22,24,-8,leg],[0,44,8,wing(1)],[0,44,-8,wing(-1)]],
    anim(m,t){const r=Math.sin(t*5)*.14;for(let i=0;i<4;i++)m.limbs[i].rotation.z=i%2?r:-r;const w=Math.sin(t*3)*.4;m.limbs[4].rotation.x=-w-.35;m.limbs[5].rotation.x=w+.35;m.lift.position.y=Math.sin(t*3)*1.4;}};
}
// the six most common monsters made in Blender (tools/blender/monsters.py): one smooth body with a skeleton and an idle clip,
// its parts named T_<group> and tinted from the monster's own colours; the shape-built version stays as the fallback
const MON_GLB={wolf:'mon_wolf',lizard:'mon_lizard',bat:'mon_bat',scorpion:'mon_scorpion',viper:'mon_viper',spider:'mon_spider'};
// the regional monsters by their body plan: every frog, crab, hornet, glowing mushroom, slime and heron, tinted by its own palette
const MON_GLB_KIND={frog:'mon_bullfrog',crab:'mon_mudcrab',insect:'mon_wasp',mushroom:'mon_glowcap',blob:'mon_mudling',heron:'mon_egret',   // sculpted (tools/sculpt); to go back to the first ones: mon_frog, mon_crab, mon_hornet, mon_mushroom, mon_blob, mon_heron
  treant:'mon_treant',griffin:'mon_griffin',drake:'mon_shadowdrake',
  yeti:'mon_yeti',hydra:'mon_hydra',ifrit:'mon_ifrit',sultan:'mon_sultan',owl:'mon_guardian',serpent:'mon_serpent',   // the bosses, sculpted too; without a line here a boss is built from shapes as before (bosses3d.js)
  lizard:'mon_lizard',snake:'mon_viper',scorp:'mon_scorpion',spider:'mon_spider',
  spirit:'mon_spirit',warrior:'mon_warrior',elemental:'mon_golem',golem:'mon_golem',   // the fort's boss too
  beast:(o,e)=>/oryx|curl|antler/.test(o.horns||'')||e.type==='gazelle'?'mon_ibex':MON_CATS.has(e.type)?'mon_leopard':'mon_wolf',   // the horned ones (ibex, gazelle, oryx, the first stag): the painted ibex   // every wolf, hound and big cat; the horned ones keep their own build
  flyer:(o,e)=>o.bat||/bat/.test(e.type)?'mon_bat':'mon_bird'};   // hawks, vultures and owls: the painted eagle   // the wolf without horns or frost spikes; bats, and the other flyers as birds
// the big cats: the painted leopard (its spots smoothed away on the kinds that have none)
const MON_CATS=new Set(['leopard','frostleopard','caracal','wildcat','cavelynx','arenalion','gleopard']);
const MON_GLOW=new Set(['glow','core']);   // parts that give their own light (the spirits)
const MON_TINT_DEFAULT={eye:'#e0a830',stalk:'#e6f0e8'};
// the sculpted ones are painted in their own monster's colours: that monster keeps the picture as it is, its cousins (the frost king, the deep mother...) are turned from it
const MON_ART={mon_bullfrog:'frog',mon_mudcrab:'mudcrab',mon_wasp:'hornet',mon_glowcap:'glowcap',mon_mudling:'mudblob',mon_egret:'heron',mon_treant:'treant',mon_griffin:'griffin',mon_shadowdrake:'shadowdrake',
  mon_yeti:'yeti',mon_hydra:'hydra',mon_ifrit:'ifrit',mon_sultan:'sultan',mon_guardian:'guardian',mon_serpent:'serpent'};
const MON_ZONE={eye:'eyeGlow',blade:'eye',arm:'body'};   // which colour of the monster a zone takes, where the names differ
function monKey(e,sp){const kk=sp&&MON_GLB_KIND[sp.kind];return sp&&(sp.key===e.type&&MON_GLB[e.type]?MON_GLB[e.type]:typeof kk==='function'?kk(sp.o||{},e):kk)||null;}
function monLoad(types){if(typeof rigReady!=='function'||!GL.ok)return;for(const k of types){const d=ENEMIES[k];if(!d)continue;const key=monKey({type:k,d},monsterSpec({type:k,d}));if(key)rigReady(key);}}
// a region loads the monsters it can send, while he walks about; the first valley's kinds are always at hand
const MON_BOSS_AT={sunk:'hydra',ice:'yeti',jinn:'ifrit',eclipse:'sultan',grotto:'firststag'};
function monPreload(){const sc=typeof scene==='object'?scene:null;if(!sc||MON_GLB_KIND.at===sc||!GL.ok)return;MON_GLB_KIND.at=sc;
  const L=new Set(Object.keys(MON_GLB));JSON.stringify(sc.enc||{},(k,v)=>{if(typeof v==='string')L.add(v);return v;});
  const b=MON_BOSS_AT[(String(sc.id||'').match(/^[a-z]+/)||[])[0]];if(b)L.add(b);if(sc.forest)L.add('guardian');if(sc.wadi)L.add('serpent');if(sc.fort)L.add('golem');
  monLoad(L);}
function monGlowMat(hex){RIG.glows=RIG.glows||{};let m=RIG.glows[hex];if(m&&m.getScene()===GL.scene)return m;const c=BABYLON.Color3.FromHexString(hex);m=new BABYLON.StandardMaterial('rigglow',GL.scene);m.diffuseColor=c;m.emissiveColor=c.scale(.6);m.specularColor=BABYLON.Color3.Black();m.maxSimultaneousLights=6;
  if(typeof glToonPlugin==='function')glToonPlugin(m,{toon:.3,rim:.6});return RIG.glows[hex]=m;}   // built fresh: a clone cannot carry the toon plugin
// a painted model (from Tripo) keeps its picture, recoloured toward the monster's own colour: each pixel takes the palette's hue,
// its lightness is moved toward the palette's (darks stay darker, so the feather detail survives), and the yellow of beak and eyes is kept.
// MON_TEX_BASE: the picture's own average hue, saturation and lightness; a palette close to it leaves the picture as painted
// a 4th entry: the hue ranges kept as painted (bright, saturated pixels: eyes, beaks, a spider's red eyes); none for a yellow lizard or snake
// 'rel' first: the picture's hue is turned by the palette's difference from it, and its saturation and lightness moved by the same ratio and step,
// so every shade and its contrasts (cream belly on grey fur, dark claws) survive in the new colour
const MON_TEX_BASE={mon_bird:[.07,.33,.30,[[.09,.18]]],mon_wolf:['rel',.04,.25,.53,[[.10,.18]]],mon_lizard:['rel',.095,.74,.55,[]],mon_scorpion:['rel',.065,.82,.37,[]],
  mon_spider:['rel',.89,.27,.25,[[.96,1],[0,.03]]],mon_viper:['rel',.096,.77,.57,[]],mon_bat:['rel',.854,.45,.34,[[.10,.18]]],
  mon_spirit:['rel',.11,.85,.58,[],.2],   // the wisp: its dark eyes (below .2) keep their own darkness in every colour
  // the golem: brown stone takes the body colour; its crystals and glowing eyes are their own meshes (T_tex_crystal, T_tex_eye), in the crystal and eye-glow colours
  mon_golem:['rel',.052,.52,.40,[]],mon_golem_crystal:['rel',.499,.517,.588,[]],mon_golem_eye:['rel',.10,.9,.72,[]],
  // the soldier (a knight in armour): armour, helmet, boots, gold trim, shield and spear are each their own mesh, in the soldier's body, head, dark, trim, shield and weapon colours; the eyes as painted
  mon_warrior:[.77,.27,.35,[]],mon_warrior_head:[.73,.40,.72,[]],mon_warrior_dark:[.88,.22,.29,[]],mon_warrior_trim:[.095,.85,.49,[]],
  mon_ibex:['rel',.075,.42,.62,[]],mon_ibex_horn:['rel',.045,.475,.3,[]],   // the ibex: fur and its horns (T_tex_horn, in the horn colour)
  mon_leopard:['rel',.086,.77,.53,[[.2,.4]]],   // the leopard: its green-gold eyes kept
  mon_warrior_shield:[.01,.67,.52,[]],mon_warrior_weapon:[.86,.22,.45,[]]};   // one hue each (not 'rel'): the painted purples and pinks would turn every colour
// each kind's own build, on top of its colour: [length, height, width]; a family shares one model and differs in proportion
const MON_SHAPE={ifrit:[.82,.82,.82],marid:[.8,.8,.8],sultan:[.8,.8,.8],starshadow:[.77,.77,.77],yeti:[.88,.88,.88],frostking:[.84,.84,.84],hydra:[.94,.94,.94],deepmother:[.88,.88,.88],serpent:[.95,.95,.95],
  mudblob:[.84,.9,.84],hornet:[.82,.82,.82],frog:[.96,.96,.96],treant:[.88,.86,.88],mudcrab:[.9,.9,.9],templecrab:[.9,.9,.9],glowcap:[.88,.88,.88],shadowdrake:[.88,.88,.88],griffin:[.92,.92,.92],
  snowwolf:[1.04,1,1.12],mistwolf:[1.1,.95,.98],shadowwolf:[1.1,1.06,1.06],warhound:[1.08,.94,1.18],hyena:[.94,.9,1.08],
  leopard:[1.04,.96,.96],frostleopard:[1.04,.96,.96],caracal:[1,1,.94],wildcat:[.9,.88,.9],cavelynx:[1.02,.96,.94],arenalion:[1.1,1.06,1.14],starbeast:[1.06,1.06,1.06],
  icebat:[1,1,1.12],fallbat:[.96,1.04,1],rockscorp:[1.08,.9,1.18],
  iceguard:[1,1.08,.96],siegegolem:[1.14,.94,1.2],obsidiangiant:[1.06,1.06,1.12],mossgolem:[1.08,.96,1.1],stargolem:[.96,1.08,.96],
  gazelle:[.98,.92,.8],darkoryx:[1.08,1,.94],blackoryx:[1.08,1,.94],voidbeast:[1.04,1.04,1.08],firststag:[1.06,1.06,.98]};
function rgb2hsl(r,g,b){const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2;if(mx===mn)return [0,0,l];const d=mx-mn,s=l>.5?d/(2-mx-mn):d/(mx+mn);
  const h=mx===r?((g-b)/d+(g<b?6:0))/6:mx===g?((b-r)/d+2)/6:((r-g)/d+4)/6;return [h,s,l];}
function hsl2rgb(h,s,l){if(!s)return [l,l,l];const q=l<.5?l*(1+s):l+s-l*s,p=2*l-q,f=t=>{t=(t+1)%1;return t<1/6?p+(q-p)*6*t:t<.5?q:t<2/3?p+(q-p)*(2/3-t)*6:p;};return [f(h+1/3),f(h),f(h-1/3)];}
function monRecolor(tm,tx,hex,base,plain){
  if(!tx||!tx.readPixels)return;const rel=base[0]==='rel';if(rel)base=base.slice(1);const dk=base[4]||0;const sz=tx.getSize(),W=sz.width,H=sz.height,c=BABYLON.Color3.FromHexString(hex),[ph,pS,pl]=rgb2hsl(c.r,c.g,c.b),[bh,bs,bl,keep=[]]=base;
  const chroma=Math.max(c.r,c.g,c.b)-Math.min(c.r,c.g,c.b),cr=chroma/.2;   // how colourful the palette is, against the painted brown's ~.2 (a pale colour keeps the picture nearly grey)
  const go=px=>{if(!px)return;const out=new Uint8ClampedArray(W*H*4);
    for(let i=0;i<W*H*4;i+=4){const r=px[i]/255,g=px[i+1]/255,b=px[i+2]/255;let [h,s,l]=rgb2hsl(r,g,b);out[i+3]=255;
      if(s>.5&&l>.3&&keep.some(([a,b])=>h>=a&&h<=b)){out[i]=px[i];out[i+1]=px[i+1];out[i+2]=px[i+2];continue;}   // the yellow beak, eyes and feet (the model's own kept hues)
      if(plain&&l<.6&&(h<.13||h>.97)){const t=Math.min(1,(.6-l)/.2);l=l+(.64-l)*t;s=Math.min(s,.8);}   // a cat without spots: the dark rosettes lifted into the fur
      if(rel&&l<dk){const o=hsl2rgb((h+ph-bh+1)%1,s*.5,l);out[i]=o[0]*255;out[i+1]=o[1]*255;out[i+2]=o[2]*255;continue;}   // the eyes stay dark
      if(rel){const o=hsl2rgb((h+ph-bh+1)%1,Math.min(1,s*pS/bs*.85),Math.max(0,Math.min(1,l+(pl-bl)*.8)));out[i]=o[0]*255;out[i+1]=o[1]*255;out[i+2]=o[2]*255;continue;}
      const k=pl>bl?.72:.55,l2=l*(1-k)+(l*pl/bl)*k*(pl<bl?1:0)+(pl>=bl?(l+(pl-bl)*(.4+.6*l))*k:0),s2=Math.min(1,s*cr*.62);   // half way to the palette's lightness, the shading kept; less saturated, as the game's grading adds colour
      const o=hsl2rgb(ph,s2,Math.max(0,Math.min(1,l2)));
      out[i]=o[0]*255;out[i+1]=o[1]*255;out[i+2]=o[2]*255;}
    const dt=new BABYLON.DynamicTexture('monrecol',{width:W,height:H},GL.scene,true);const ctx=dt.getContext(),id=ctx.createImageData(W,H);id.data.set(out);ctx.putImageData(id,0,0);dt.update(tx.invertY);
    dt.wrapU=tx.wrapU;dt.wrapV=tx.wrapV;tm.diffuseTexture=dt;tm.emissiveTexture=dt;};
  try{const r=tx.readPixels();if(r&&r.then)r.then(go);else go(r);}catch(err){console.warn('monster recolour',err);}
}
function monTexMat(key,src,p,plain){
  const tx=src&&(src.albedoTexture||src.diffuseTexture),own=MON_ART[key.match(/^mon_[a-z]+/)[0]],hex=hx(p.body,null)||hx(p.wing,null)||hx(p.glow,'#6b4a34'),id=key+hex+(plain?'p':'');
  RIG.monTex=RIG.monTex||{};let m=RIG.monTex[id];if(m&&m.getScene()===GL.scene)return m;
  m=new BABYLON.StandardMaterial('montex',GL.scene);m.diffuseTexture=tx;m.emissiveTexture=tx;m.diffuseColor=new BABYLON.Color3(.78,.74,.74);m.emissiveColor=new BABYLON.Color3(.22,.21,.22);
  if(key==='mon_spirit'||/_(eye|blade|glow)$/.test(key))m.emissiveColor=new BABYLON.Color3(.5,.5,.5);   // a spirit gives its own light
  m.specularColor=new BABYLON.Color3(.05,.05,.05);m.maxSimultaneousLights=6;if(typeof glToonPlugin==='function')glToonPlugin(m,{toon:.3,rim:.3,floor:.4});   // no warm push: the picture's browns are warm already
  if(own){m.diffuseColor.set(.92,.9,.9);m.emissiveColor.scaleInPlace(1.15);
    const z=(key.match(/^mon_[a-z]+_([a-z]+)/)||[])[1]||'body',f=z==='eye'?'eye':MON_ZONE[z]||z,was=hx((ENEMIES[own].pal||{})[f],null),now=hx(p.body,null);
    if(was&&now&&was!==now){const a=BABYLON.Color3.FromHexString(was);monRecolor(m,tx,now,['rel',...rgb2hsl(a.r,a.g,a.b),[]],false);}
    return RIG.monTex[id]=m;}
  const base=MON_TEX_BASE[key],c=BABYLON.Color3.FromHexString(hex),[h,sat,l]=rgb2hsl(c.r,c.g,c.b);
  if(base&&(hx(p.body,null)||hx(p.wing,null)||hx(p.glow,null)||!/^mon_[a-z]+_/.test(key)))monRecolor(m,tx,hex,base,plain);   // a zone (golem crystals, eyes) with no colour of its own keeps the picture as painted; every region's kind is redrawn in its own colour (this also tames the picture's reds under the game's grading)
  return RIG.monTex[id]=m;
}
function monFromGlb(e,sp){
  const key=monKey(e,sp);if(!key||typeof rigReady!=='function'||!rigReady(key))return null;
  const sc=GL.scene,r=RIG.cs[key].instantiateModelsToScene(n=>'mon_'+n,false),root=new BABYLON.TransformNode('mon',sc),lift=new BABYLON.TransformNode('ml',sc);lift.parent=root;
  // the glTF root's handedness flip turns +X (where the model looks) round; a half turn brings it back to face the party
  const flip=new BABYLON.TransformNode('mflip',sc);flip.parent=lift;flip.rotation.y=Math.PI;const g0=r.rootNodes[0];g0.parent=flip;
  const meshes=g0.getChildMeshes(false);
  for(const me of meshes){if(/T_tex/.test(me.name)){const z=(me.name.match(/T_tex_([a-z]+)/)||[])[1];   // a zone (the golem's crystals, its eyes) in the monster's own colour for it
      me.material=z?monTexMat(key+'_'+z,me.material,{body:sp.p[MON_ART[key]&&z==='eye'?'eye':MON_ZONE[z]||z]}):monTexMat(key,me.material,sp.p,key==='mon_leopard'&&!(sp.o&&sp.o.spots));me.hasVertexAlpha=false;me.receiveShadows=false;glCast(me);me.alwaysSelectAsActiveMesh=true;continue;}
    const g=(me.name.match(/T_([a-z]+)/)||[])[1],col=g&&g!=='fixed'?hx(sp.p[g],null)||MON_TINT_DEFAULT[g]||hx(sp.p.body,null)||hx(sp.p.glow,'#888888'):null;
    me.material=col?(MON_GLOW.has(g)?monGlowMat(col):rigTintMat(col)):(RIG.mat&&RIG.mat.getScene()===sc?RIG.mat:GL.mats.people);me.hasVertexAlpha=false;me.receiveShadows=false;glCast(me);me.alwaysSelectAsActiveMesh=true;}
  let atk=null;const idle=[];
  for(const g of r.animationGroups){if(/attack$/.test(g.name)){atk=g;g.stop();continue;}g.start(true,1);g.speedRatio=.9+Math.random()*.2;idle.push(g);}
  const sh=MON_SHAPE[e.type];if(sh)lift.scaling.set(sh[0],sh[1],sh[2]);
  // the frost kinds: a ridge of ice crystals along the back, glowing a little
  const fr={mon_wolf:[-16,24,47,1,'#cfe8ff'],mon_leopard:[-9,18,45,1.35,'#6fc4ff']}[key];   // [first x, length, height, size, colour] of the ridge along each model's back (the leopard's white fur needs a deeper blue)
  if(sp.o&&sp.o.frost&&fr){const im=monGlowMat(fr[4]);for(let i=0;i<5;i++){const c=MB().CreateCylinder('ice',{height:1,diameterTop:0,diameterBottom:1,tessellation:5},sc);c.material=im;c.parent=lift;
    const k=i/4;c.position.set(fr[0]+k*fr[1],fr[2]-Math.abs(k-.45)*12,(i%2?1:-1)*2.5);c.scaling.set(4*fr[3],(11+6*Math.sin(k*Math.PI))*fr[3],4*fr[3]);c.rotation.z=.35-k*.5;c.rotation.x=(i%2?1:-1)*.2;glCast(c);meshes.push(c);}}
  // a spirit shines: a soft halo round it, pulsing
  let halo=null,gm=null;
  if(sp.kind==='spirit'){const gc=hx(sp.p.glow,'#ffc85a');gm=new BABYLON.StandardMaterial('mglow',sc);gm.emissiveColor=col3(gc);gm.opacityTexture=GL.glowTex;gm.disableLighting=true;gm.alphaMode=BABYLON.Engine.ALPHA_ADD;gm.disableDepthWrite=true;gm.backFaceCulling=false;gm.fogEnabled=false;
    halo=MB().CreatePlane('halo',{size:1},sc);halo.material=gm;halo.billboardMode=BABYLON.Mesh.BILLBOARDMODE_ALL;halo.parent=lift;halo.position.y=42;}
  const anim=halo?(m,t)=>{const pu=.75+.25*Math.sin(t*9);m.halo.scaling.setAll(64*pu);m.halo.visibility=.7*pu;}:null;
  const M={root,lift,anim,halo,gm,atk,idle,faceCam:sp.kind==='owl'?.95:false,yaw:MON_ART[key]?(BOSS_FX[sp.kind]?.62:.42):0,scale:(sp.kind==='golem'?2.7:sp.o.scale||1)*1.1,limbs:[],meshes,glb:r,flip};
  if(typeof bossGlbFx==='function')bossGlbFx(M,sp,e);if(sp.o&&sp.o.face)wearFace(M,g0,sp.kind);
  return M;
}
// the attack clip, once, in place of the idle one
function monAttack(m){if(!m.atk)return;for(const g of m.idle)g.stop();m.atk.stop();m.atk.start(false,1.15);m.atk.onAnimationGroupEndObservable.clear();
  m.atk.onAnimationGroupEndObservable.addOnce(()=>{if(!m.gone)for(const g of m.idle)g.start(true,g.speedRatio);});}
function makeMonster3D(e){
  const sp=monsterSpec(e);if(!sp)return null;
  monPreload();{const g=monFromGlb(e,sp);if(g)return g;}
  const wait=monKey(e,sp);
  let def;GL.segK=1.7;   // rounder than the world's props: they are seen close up in battle
  try{def=MON3D[sp.kind](sp.p,sp.o,e);}catch(err){GL.segK=0;console.warn('monster model',sp.kind,err);return null;}
  monEyeGlints(def.body);
  const sc=GL.scene,root=new BABYLON.TransformNode('mon',sc),lift=new BABYLON.TransformNode('ml',sc);lift.parent=root;if(def.y)lift.position.y=def.y;
  const mk=(items,key)=>{const m=protoMesh(PROTO[key]||(PROTO[key]=makeProto(items(),!!def.flat)),'mon',GL.mats.people);m.parent=lift;glCast(m);return m;};
  const m={root,lift,anim:def.anim,faceCam:!!def.faceCam,scale:(sp.o.scale||1)*1.1,limbs:[],pend:wait&&RIG.st[wait]==='loading'?wait:null};   // still loading: battle3d.js puts the model in its place once it is there
  mk(()=>def.body,'m3'+sp.key);
  (def.limbs||[]).forEach(([x,y,z,items],i)=>{const l=mk(items,'m3'+sp.key+'L'+i);l.position.set(x,y,z);m.limbs.push(l);});
  if(def.glow){const gm=new BABYLON.StandardMaterial('mglow',sc);gm.emissiveColor=col3(def.glow);gm.opacityTexture=GL.glowTex;gm.disableLighting=true;gm.alphaMode=BABYLON.Engine.ALPHA_ADD;gm.disableDepthWrite=true;gm.backFaceCulling=false;gm.fogEnabled=false;
    const h=MB().CreatePlane('halo',{size:1},sc);h.material=gm;h.billboardMode=BABYLON.Mesh.BILLBOARDMODE_ALL;h.parent=lift;m.halo=h;m.gm=gm;m.glowCol=def.glow;}
  GL.segK=0;
  m.meshes=root.getChildMeshes(false);
  if(typeof bossExtras==='function'&&(def.eyes||def.sun||def.blade||def.flame))bossExtras(m,def,e);
  return m;
}
// the dark pupils get a small white glint, up and toward the party, so the eyes read alive
function monEyeGlints(items){
  if(!items)return;const add=[];
  for(const it of items){if(it.c!=='#1c120a'||it.m.name!=='s')continue;const bb=it.m.getBoundingInfo().boundingBox.extendSize,r=Math.max(bb.x*it.m.scaling.x,bb.y*it.m.scaling.y);if(r>5.5||r<.6)continue;
    const p=it.m.position;add.push(shp(sph(r*.75,6),'#ffffff',p.x+r*.55,p.y+r*.45,p.z+Math.sign(p.z||1)*r*.2));}
  items.push(...add);
}
function disposeMonster3D(m){m.gone=1;if(m.glb){for(const g of m.glb.animationGroups)g.dispose();}
if(m.gm)m.gm.dispose();for(const k of ['eyeMat','sunMat','bladeMat'])if(m[k])m[k].dispose();if(m.ps)m.ps.dispose();m.root.dispose(false,false);}
