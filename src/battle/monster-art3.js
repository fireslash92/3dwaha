// أجسام خاصة لوحوش كانت ترسم بقالب عام: الدبور، الفطر المضيء، الجذع الحي، الضفدع، مالك الحزين، تنين الظل، والعنقاء
// الرسم وحده يتغير (d.look)؛ نوع الوحش للترويض والتربية والقتال يبقى كما هو (d.art)
'use strict';

drawMonster=function(g,t,e){
  const d=e.d,o=d.opt||{},s=o.scale||1;
  g.save();g.scale(s,s);(MONSTER_ART[d.look||d.art])(g,t,d.pal,o,e);g.restore();
};

/* ---------- giant hornet ---------- */
MONSTER_ART.insect=function(g,t,p){
  const y=-46+Math.sin(t*4)*4,fl=Math.abs(Math.sin(t*40)),yel=p.body,blk=p.dark||'#2a2018';
  // back wings
  const wingPair=(dx,rot,alpha)=>{g.save();g.translate(dx,y-8);g.rotate(rot);g.scale(1,.35+fl*.65);g.fillStyle=`rgba(225,238,250,${alpha})`;ell(g,-8,-12,14,6);g.fill();
    g.strokeStyle='rgba(120,140,160,.6)';g.lineWidth=.7;ell(g,-8,-12,14,6);g.stroke();g.beginPath();g.moveTo(2,-10);g.lineTo(-18,-14);g.moveTo(-4,-11);g.lineTo(-14,-8);g.stroke();g.restore();};
  wingPair(-2,-.5,.45);
  // abdomen with stripes and stinger
  g.save();g.translate(-12,y+4);g.rotate(.35);
  g.fillStyle=blk;poly(g,[-17,0,-25,2,-17,3]);
  g.fillStyle=vgrad(g,-9,9,shade(yel,.2),shade(yel,-.2));ell(g,0,0,17,10);g.fill();
  g.fillStyle=blk;for(const sx of [-10,-3,4]){g.beginPath();g.ellipse(sx,0,2.6,9.6,0,0,TAU);g.fill();}
  g.fillStyle='rgba(255,255,255,.3)';ell(g,2,-5,9,2.4);g.fill();g.restore();
  // legs
  g.strokeStyle=blk;g.lineWidth=1.6;g.lineCap='round';g.beginPath();for(let i=0;i<3;i++){const lx=-2+i*5,k=Math.sin(t*6+i)*2;g.moveTo(lx,y+4);g.lineTo(lx-2,y+12);g.lineTo(lx+1,y+18+k);}g.stroke();
  // thorax (fuzzy)
  g.fillStyle=shade(blk,.15);ell(g,2,y,9,8);g.fill();g.fillStyle=yel;ell(g,2,y-5,6,2.4);g.fill();
  g.strokeStyle=rgba(yel,.5);g.lineWidth=.6;g.beginPath();for(let i=0;i<10;i++){const a=i/10*TAU;g.moveTo(2+Math.cos(a)*8,y+Math.sin(a)*7);g.lineTo(2+Math.cos(a)*10,y+Math.sin(a)*8.6);}g.stroke();
  // head: compound eyes, mandibles, antennae
  g.fillStyle=yel;ell(g,13,y-2,6.4,6);g.fill();
  g.fillStyle='#1a1a1a';ell(g,15,y-4,3.6,4.4);g.fill();g.fillStyle='rgba(140,170,220,.55)';ell(g,14,y-6,1.4,1.8);g.fill();
  g.fillStyle=blk;poly(g,[17,y+2,22,y+4,18,y+5]);poly(g,[16,y+3,19,y+7,15,y+5]);
  g.strokeStyle=blk;g.lineWidth=1.1;g.beginPath();g.moveTo(14,y-8);g.quadraticCurveTo(18,y-18,24,y-17);g.moveTo(11,y-8);g.quadraticCurveTo(12,y-19,18,y-20);g.stroke();
  wingPair(4,-.3,.55);
};

/* ---------- glowing mushroom ---------- */
MONSTER_ART.mushroom=function(g,t,p){
  const hop=Math.abs(Math.sin(t*2.6))*4,sq=1+Math.sin(t*5.2)*.04,pu=.7+.3*Math.sin(t*3);
  glow(g,0,-34-hop,38,p.glow,.35*pu);
  g.save();g.translate(0,-hop);g.scale(1/sq,sq);
  // stem body with root feet
  g.fillStyle='#e9e2cc';g.beginPath();g.moveTo(-10,0);g.bezierCurveTo(-12,-12,-9,-24,-7,-30);g.lineTo(9,-30);g.bezierCurveTo(11,-24,13,-12,11,0);g.closePath();g.fill();
  g.fillStyle='#cfc6aa';ell(g,-6,0,5,2.2);g.fill();ell(g,7,0,5,2.2);g.fill();
  g.fillStyle='rgba(0,0,0,.12)';g.beginPath();g.moveTo(5,-30);g.bezierCurveTo(9,-20,10,-10,9,0);g.lineTo(11,0);g.bezierCurveTo(13,-12,11,-24,9,-30);g.fill();
  // face on the stem
  g.fillStyle=p.eye||'#0a2a1a';ell(g,0,-19,1.7,2.4);g.fill();ell(g,6,-19,1.7,2.4);g.fill();
  g.fillStyle='#fff';circ(g,-.5,-20,.6);circ(g,5.5,-20,.6);
  g.strokeStyle=p.eye||'#0a2a1a';g.lineWidth=1;g.beginPath();g.arc(3,-14,2.4,.3,Math.PI-.3);g.stroke();
  g.fillStyle='rgba(255,140,140,.35)';ell(g,-3,-15,2,1.2);g.fill();ell(g,9,-15,2,1.2);g.fill();
  // cap: dome with gills underneath and glowing spots
  g.fillStyle=`rgba(${p.glow},1)`;g.beginPath();g.moveTo(-24,-30);g.bezierCurveTo(-24,-56,24,-58,26,-30);g.bezierCurveTo(14,-26,-12,-26,-24,-30);g.fill();
  g.fillStyle='rgba(0,0,0,.18)';g.beginPath();g.moveTo(-24,-30);g.bezierCurveTo(-12,-26,14,-26,26,-30);g.bezierCurveTo(14,-33,-12,-33,-24,-30);g.fill();
  g.strokeStyle='rgba(0,0,0,.15)';g.lineWidth=.7;g.beginPath();for(let i=0;i<9;i++){const x=-18+i*4.6;g.moveTo(x,-31);g.lineTo(x*.4+1,-29);}g.stroke();
  g.fillStyle='rgba(255,255,255,.35)';ell(g,-8,-48,9,3.4);g.fill();
  for(const [sx,sy,r] of [[-12,-40,3.6],[2,-47,4],[13,-39,3],[-2,-36,2.2],[19,-33,2]]){glow(g,sx,sy,r*3,p.core,.6*pu);g.fillStyle=`rgb(${p.core})`;circ(g,sx,sy,r);}
  g.restore();
  // drifting spores
  for(let i=0;i<6;i++){const k=(t*.25+i/6)%1;g.fillStyle=`rgba(${p.core},${.8*(1-k)})`;circ(g,-16+i*7+Math.sin(t+i)*4,-40-hop-k*30,1.2);}
};

/* ---------- living tree ---------- */
MONSTER_ART.treant=function(g,t,p){
  const sway=Math.sin(t*1.4)*.04,bark=p.body,dk=p.dark||shade(bark,-.4),lt=p.light||shade(bark,.3),leaf=p.crystal||'#5f8a44',gl=.6+.4*Math.sin(t*3);
  // roots
  g.fillStyle=dk;for(const [x,w] of [[-18,10],[-6,8],[8,9],[19,8]]){g.beginPath();g.moveTo(x-w,0);g.quadraticCurveTo(x,-6,x+w*.3,-14);g.lineTo(x+w*.6,-12);g.quadraticCurveTo(x+w*.4,-4,x+w,0);g.closePath();g.fill();}
  g.save();g.rotate(sway);
  // trunk
  g.fillStyle=vgrad(g,-62,0,lt,bark);g.beginPath();g.moveTo(-14,-6);g.bezierCurveTo(-18,-30,-16,-48,-12,-62);g.lineTo(14,-62);g.bezierCurveTo(17,-46,19,-28,15,-6);g.closePath();g.fill();
  g.strokeStyle=rgba(dk,.7);g.lineWidth=1.3;g.beginPath();for(const x of [-9,-3,4,10]){g.moveTo(x,-8);g.bezierCurveTo(x-2,-26,x+2,-40,x-1,-58);}g.stroke();
  g.fillStyle=rgba(leaf,.7);ell(g,-12,-20,4,7);g.fill();ell(g,13,-34,3,5);g.fill();       // moss
  // arms: branches with twig fingers
  const arm=(s,ph)=>{const a=Math.sin(t*1.6+ph)*.12;g.save();g.translate(s*15,-50);g.rotate(-s*(.7+a));
    g.strokeStyle=bark;g.lineWidth=6;g.lineCap='round';g.beginPath();g.moveTo(0,0);g.lineTo(0,20);g.stroke();
    g.strokeStyle=dk;g.lineWidth=2.4;g.beginPath();g.moveTo(0,20);g.lineTo(-4,28);g.moveTo(0,20);g.lineTo(1,30);g.moveTo(0,20);g.lineTo(5,27);g.stroke();
    g.fillStyle=leaf;ell(g,3,10,4,2.6);g.fill();g.restore();};
  arm(-1,0);arm(1,1.6);
  // face: hollow eyes that glow, a knot mouth
  g.fillStyle=dk;ell(g,-1,-46,3.6,2.6);g.fill();ell(g,9,-46,3.6,2.6);g.fill();
  g.fillStyle=`rgba(${p.eyeGlow},${gl})`;ell(g,-.4,-46,1.8,1.4);g.fill();ell(g,9.4,-46,1.8,1.4);g.fill();glow(g,4,-46,10,p.eyeGlow,.4*gl);
  g.strokeStyle=dk;g.lineWidth=1.6;g.beginPath();g.moveTo(-3,-50);g.lineTo(3,-49);g.moveTo(6,-49);g.lineTo(12,-50);g.stroke();
  g.fillStyle=dk;ell(g,4,-36,4,3);g.fill();
  // crown of leaves
  const C=[[-16,-66,12],[0,-74,14],[16,-66,12],[-8,-80,10],[9,-82,10],[-22,-56,8],[22,-56,8]];
  for(const [x,y,r] of C){g.fillStyle=shade(leaf,-.25);circ(g,x+1,y+2,r);}
  for(const [x,y,r] of C){g.fillStyle=leaf;circ(g,x,y,r*.92);g.fillStyle=rgba('#ffffff',.18);circ(g,x-r*.3,y-r*.35,r*.4);}
  g.fillStyle='#e8d06a';for(const [x,y] of [[-6,-72],[10,-70],[-16,-60],[3,-84]])circ(g,x,y,1.4);
  g.restore();
};

/* ---------- frog ---------- */
MONSTER_ART.frog=function(g,t,p){
  const br=Math.sin(t*2.2),sac=Math.max(0,Math.sin(t*3.4))*3,lt=p.light||shade(p.body,.35),dk=p.dark||shade(p.body,-.4);
  // hind leg (folded) behind the body
  g.fillStyle=shade(p.body,-.12);g.beginPath();g.moveTo(-20,-8);g.bezierCurveTo(-30,-26,-6,-30,-4,-14);g.bezierCurveTo(-6,-4,-14,-2,-20,-8);g.fill();
  g.fillStyle=dk;g.beginPath();g.moveTo(-22,0);g.lineTo(-6,0);g.lineTo(-4,-3);g.lineTo(-18,-4);g.closePath();g.fill();
  // body
  g.fillStyle=vgrad(g,-34,0,lt,p.body);g.beginPath();g.moveTo(-22,-6);g.bezierCurveTo(-26,-24,-6,-34-br,10,-32-br);g.bezierCurveTo(24,-30,30,-20,28,-10);g.bezierCurveTo(24,-2,0,0,-14,-2);g.closePath();g.fill();
  g.fillStyle='#e9e2b8';g.beginPath();g.moveTo(4,-4);g.bezierCurveTo(14,-4,26,-8,28,-12);g.bezierCurveTo(22,-16,10,-14,4,-4);g.fill();
  // throat sac
  g.fillStyle=rgba('#f3e8b0',.9);ell(g,20,-11,4+sac,3+sac*.7);g.fill();
  // spots
  g.fillStyle=rgba(dk,.75);for(const [x,y,r] of [[-12,-20,3],[-4,-26,2.4],[4,-22,2],[-16,-12,2],[10,-28,1.8]])circ(g,x,y,r);
  // front leg
  g.fillStyle=p.body;g.beginPath();g.moveTo(10,-12);g.lineTo(14,0);g.lineTo(19,0);g.lineTo(15,-14);g.closePath();g.fill();
  g.fillStyle=dk;for(let i=0;i<3;i++)circ(g,14+i*2.6,.4,1.4);
  // mouth and eyes on top
  g.strokeStyle=dk;g.lineWidth=1.2;g.beginPath();g.moveTo(29,-18);g.quadraticCurveTo(20,-14,10,-19);g.stroke();
  g.fillStyle=p.body;circ(g,10,-32-br,6);circ(g,20,-30-br,5.4);
  eyeDraw(g,10.6,-33-br,3.6,'#e8d34a',.6);eyeDraw(g,20.4,-31-br,3.2,'#e8d34a',.6);
  g.fillStyle=rgba('#ffffff',.3);ell(g,-4,-28-br,7,2.4);g.fill();
};

/* ---------- heron: a tall wading bird standing in the water ---------- */
MONSTER_ART.heron=function(g,t,p){
  const nb=Math.sin(t*1.8)*2,dk=p.dark||'#4a5a66';
  g.strokeStyle='rgba(180,220,240,.5)';g.lineWidth=1.2;ell(g,0,0,16+Math.sin(t*2)*2,3);g.stroke();     // ripple
  // legs
  g.strokeStyle=dk;g.lineWidth=2;g.lineCap='round';g.beginPath();g.moveTo(-3,-30);g.lineTo(-4,-14);g.lineTo(-3,0);g.moveTo(3,-30);g.lineTo(5,-16);g.lineTo(4,0);g.stroke();
  g.lineWidth=1.3;g.beginPath();g.moveTo(-3,0);g.lineTo(-8,1);g.moveTo(4,0);g.lineTo(9,1);g.stroke();
  // body and folded wing
  g.fillStyle=vgrad(g,-48,-26,shade(p.body,.12),shade(p.body,-.12));g.beginPath();g.moveTo(-22,-30);g.bezierCurveTo(-18,-44,4,-48,12,-40);g.bezierCurveTo(12,-30,0,-26,-8,-27);g.closePath();g.fill();
  g.fillStyle=p.wing||shade(p.body,-.25);g.beginPath();g.moveTo(-24,-30);g.bezierCurveTo(-16,-42,0,-44,8,-38);g.bezierCurveTo(0,-34,-12,-30,-24,-30);g.fill();
  g.strokeStyle=rgba(dk,.5);g.lineWidth=.8;g.beginPath();for(let i=0;i<5;i++){g.moveTo(-20+i*5,-33);g.lineTo(-24+i*5,-29);}g.stroke();
  // S-shaped neck, head, crest and the long beak
  g.strokeStyle=p.belly||'#f3f6f8';g.lineWidth=5;g.beginPath();g.moveTo(8,-40);g.bezierCurveTo(18,-48,4,-58,12,-66+nb);g.stroke();
  g.strokeStyle=rgba(dk,.4);g.lineWidth=1;g.beginPath();g.moveTo(10,-44);g.bezierCurveTo(16,-50,6,-56,12,-62+nb);g.stroke();
  g.fillStyle=p.body;ell(g,14,-68+nb,5.4,4.4);g.fill();
  g.strokeStyle=dk;g.lineWidth=1.4;g.beginPath();g.moveTo(10,-71+nb);g.quadraticCurveTo(2,-73+nb,-4,-68+nb);g.stroke();
  g.fillStyle=p.beak||'#e9a23a';g.beginPath();g.moveTo(18,-70+nb);g.lineTo(34,-66+nb);g.lineTo(18,-66+nb);g.closePath();g.fill();
  g.fillStyle=shade(p.beak||'#e9a23a',-.3);g.fillRect(18,-67.4+nb,14,.8);
  eyeDraw(g,15,-69+nb,1.6,p.eye||'#ffcc33',.6);
};

/* ---------- shadow drake: a winged dragon ---------- */
MONSTER_ART.drake=function(g,t,p){
  const y=Math.sin(t*2.4)*4,w=Math.sin(t*5),dk=p.dark||'#140608',body=p.body,bel=p.belly||shade(body,.3),wing=p.wing||shade(body,-.3);
  const wingDraw=(far)=>{g.save();g.translate(-4,-44+y);g.rotate(-.5+w*.3+(far?-.25:0));g.scale(far?.85:1,far?.85:1);
    g.fillStyle=far?shade(wing,-.2):wing;g.beginPath();g.moveTo(0,0);g.lineTo(-6,-34);g.lineTo(-40,-26);g.quadraticCurveTo(-34,-14,-40,-4);g.quadraticCurveTo(-28,-8,-26,4);g.quadraticCurveTo(-14,-2,-12,8);g.quadraticCurveTo(-6,2,0,6);g.closePath();g.fill();
    g.strokeStyle=shade(body,-.1);g.lineWidth=1.8;g.lineCap='round';g.beginPath();g.moveTo(0,0);g.lineTo(-6,-34);g.lineTo(-40,-26);g.moveTo(-6,-34);g.lineTo(-40,-4);g.moveTo(-6,-34);g.lineTo(-26,4);g.moveTo(-6,-34);g.lineTo(-12,8);g.stroke();g.restore();};
  wingDraw(true);
  // tail with a spade tip
  g.strokeStyle=body;g.lineWidth=6;g.lineCap='round';g.beginPath();g.moveTo(-14,-24+y);g.bezierCurveTo(-30,-14+y,-40,-26+y+Math.sin(t*3)*4,-50,-16+y);g.stroke();
  g.fillStyle=dk;poly(g,[-50,-22+y,-58,-14+y,-48,-10+y]);
  // hind leg
  g.fillStyle=shade(body,-.15);g.beginPath();g.moveTo(-14,-30+y);g.quadraticCurveTo(-20,-14+y,-10,-4);g.lineTo(-4,-4);g.quadraticCurveTo(-4,-18+y,-2,-26+y);g.closePath();g.fill();
  g.fillStyle=dk;for(let i=0;i<3;i++)poly(g,[-10+i*3,-4,-8+i*3,0,-6+i*3,-4]);
  // body with belly plates
  g.fillStyle=vgrad(g,-50+y,-16+y,shade(body,.15),shade(body,-.2));g.beginPath();g.moveTo(-18,-28+y);g.bezierCurveTo(-16,-46+y,8,-50+y,16,-40+y);g.bezierCurveTo(18,-30+y,8,-20+y,-6,-20+y);g.bezierCurveTo(-14,-20+y,-18,-24+y,-18,-28+y);g.fill();
  g.fillStyle=bel;for(let i=0;i<4;i++){ell(g,-4+i*5,-23+y-i*1.5,3.4,2);g.fill();}
  g.fillStyle=dk;for(let i=0;i<5;i++)poly(g,[-14+i*6,-42+y+(i>2?i:0)*.6,-12+i*6,-48+y,-10+i*6,-42+y]);
  // neck and horned head with a glowing mouth
  g.strokeStyle=body;g.lineWidth=8;g.beginPath();g.moveTo(10,-40+y);g.quadraticCurveTo(20,-52+y,24,-56+y);g.stroke();
  g.fillStyle=body;g.beginPath();g.moveTo(20,-60+y);g.bezierCurveTo(26,-66+y,34,-64+y,40,-58+y);g.lineTo(42,-54+y);g.lineTo(30,-52+y);g.bezierCurveTo(24,-52+y,20,-54+y,20,-60+y);g.fill();
  g.fillStyle=shade(body,-.15);g.beginPath();g.moveTo(26,-52+y);g.lineTo(40,-51+y+Math.abs(w)*2);g.lineTo(28,-48+y);g.closePath();g.fill();
  glow(g,36,-52+y,8,'255,120,80',.5);
  g.fillStyle=p.beak||dk;poly(g,[22,-62+y,12,-74+y,26,-63+y]);poly(g,[26,-63+y,22,-76+y,30,-63+y]);
  g.fillStyle='#fff';poly(g,[33,-53+y,34,-50+y,35,-53+y]);poly(g,[37,-54+y,38,-51+y,39,-54+y]);
  eyeDraw(g,29,-59+y,2,p.eye||'#ffcc33',.6);
  // front leg
  g.fillStyle=body;g.beginPath();g.moveTo(6,-26+y);g.lineTo(10,-8+y);g.lineTo(14,-8+y);g.lineTo(12,-28+y);g.closePath();g.fill();g.fillStyle=dk;for(let i=0;i<3;i++)poly(g,[9+i*2.4,-8+y,10+i*2.4,-4+y,12+i*2.4,-8+y]);
  wingDraw(false);
};

/* ---------- griffin: eagle in front, lion behind ---------- */
MONSTER_ART.griffin=function(g,t,p){
  const br=Math.sin(t*2.2)*.7,w=Math.sin(t*3),body=p.body,dk=p.dark||shade(body,-.4),wing=p.wing||shade(body,-.25),bel=p.belly||shade(body,.4);
  const wingDraw=(far)=>{g.save();g.translate(4,-40);g.rotate(-1.1+w*.15+(far?-.2:0));const c=far?shade(wing,-.2):wing;
    for(let i=0;i<6;i++){g.fillStyle=i%2?shade(c,-.12):c;g.save();g.translate(14+i*3,-2+i*2);g.rotate(.15*i);ell(g,10,0,14-i,3.4);g.fill();g.restore();}
    g.fillStyle=shade(c,.12);g.beginPath();g.moveTo(0,-4);g.quadraticCurveTo(16,-12,28,-6);g.quadraticCurveTo(26,6,14,8);g.quadraticCurveTo(4,6,0,6);g.closePath();g.fill();
    g.fillStyle=shade(c,.25);for(let i=0;i<4;i++){ell(g,6+i*5,-2,4,2.4);g.fill();}g.restore();};
  wingDraw(true);
  beastLeg(g,-16,-24,24,.05,shade(body,-.2),dk,true);
  // lion tail with tuft
  g.strokeStyle=body;g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(-24,-32);g.quadraticCurveTo(-40,-36+Math.sin(t*3)*3,-38,-50);g.stroke();g.fillStyle=dk;ell(g,-38,-52,3.4,5);g.fill();
  // lion body
  g.fillStyle=vgrad(g,-44,-14,shade(body,.2),shade(body,-.2));g.beginPath();g.moveTo(-27,-29+br*.2);g.bezierCurveTo(-28,-42,-14,-44,-2,-41);g.bezierCurveTo(10,-40,20,-44,24,-36);g.bezierCurveTo(28,-28,24,-18,16,-16);g.bezierCurveTo(6,-14,-6,-15,-16,-16);g.bezierCurveTo(-24,-17,-28,-22,-27,-29+br*.2);g.fill();
  // feathered chest
  g.fillStyle=bel;for(let r=0;r<3;r++)for(let i=0;i<3;i++){ell(g,12+i*4-r,-36+r*6,4,3);g.fill();}
  beastLeg(g,-19,-22,23,-.04,body,dk,true);
  // eagle front leg with talons
  g.fillStyle=p.beak||'#e9c86a';g.fillRect(14,-18,3.4,16);g.strokeStyle=p.beak||'#e9c86a';g.lineWidth=1.6;g.beginPath();g.moveTo(15,-2);g.lineTo(20,0);g.moveTo(15,-2);g.lineTo(12,0);g.stroke();
  // eagle neck and head
  g.fillStyle=bel;g.beginPath();g.moveTo(12,-38);g.bezierCurveTo(16,-52,26,-58,32,-54);g.lineTo(32,-40);g.bezierCurveTo(26,-32,18,-30,12,-34);g.closePath();g.fill();
  g.fillStyle=shade(bel,-.1);for(let i=0;i<4;i++)poly(g,[16+i*3,-40+i,14+i*3,-34+i,18+i*3,-36+i]);
  g.fillStyle=bel;ell(g,30,-54,8,7);g.fill();
  g.fillStyle=p.beak||'#e9c86a';g.beginPath();g.moveTo(36,-56);g.quadraticCurveTo(46,-56,45,-48);g.quadraticCurveTo(42,-51,36,-50);g.closePath();g.fill();
  g.fillStyle=shade(p.beak||'#e9c86a',-.3);poly(g,[44,-50,45,-48,42,-49]);
  eyeDraw(g,31.5,-56,2.2,p.eye||'#3a8aff',.7);g.strokeStyle=dk;g.lineWidth=1.2;g.beginPath();g.moveTo(28,-59);g.lineTo(35,-58.4);g.stroke();
  g.fillStyle=shade(bel,-.15);poly(g,[24,-58,18,-60,24,-54]);
  wingDraw(false);
};

/* ---------- which monsters take which new body ---------- */
for(const [id,look] of [['hornet','insect'],['glowcap','mushroom'],['treant','treant'],['frog','frog'],['heron','heron'],['shadowdrake','drake'],['griffin','griffin']])if(ENEMIES[id])ENEMIES[id].look=look;
if(ENEMIES.firststag)ENEMIES.firststag.opt=Object.assign({},ENEMIES.firststag.opt,{horns:'antler'});
for(const id of ['wildcat','cavelynx'])if(ENEMIES[id]){const o=Object.assign({},ENEMIES[id].opt,{tufts:true});delete o.horns;ENEMIES[id].opt=o;}
if(ENEMIES.arenalion)ENEMIES.arenalion.opt=Object.assign({},ENEMIES.arenalion.opt,{bigMane:true});
