// رسم وحوش البداية والزعماء من جديد بتفاصيل أكثر: السحلية، العقرب، الأفعى، العنكبوت، جندي الرمل، عملاق الحصن، حارس النور، حيّة العين، الغول، العفريت، السلطان، والتنين متعدد الرؤوس
// نفس المقاسات والحالات (الغضب، الدرع، الحجاب) حتى تبقى المعارك كما هي
'use strict';

/* ---------- desert lizard ---------- */
drawLizard=function(g,t){
  const b=Math.sin(t*3),tw=Math.sin(t*2.4)*3,body='#c08a4a',dk='#7a5228',bel='#e6c48a';
  g.lineCap='round';
  g.strokeStyle=dk;g.lineWidth=7;g.beginPath();g.moveTo(-16,-9+b);g.quadraticCurveTo(-34,-6,-40,-16+tw);g.stroke();
  g.strokeStyle=body;g.lineWidth=5;g.beginPath();g.moveTo(-16,-9+b);g.quadraticCurveTo(-34,-6,-40,-16+tw);g.stroke();
  const leg=(x,s)=>{g.strokeStyle=dk;g.lineWidth=3.4;g.beginPath();g.moveTo(x,-8+b);g.lineTo(x+s*4,-3);g.lineTo(x+s*2,0);g.stroke();g.strokeStyle=dk;g.lineWidth=1.2;g.beginPath();for(let i=-1;i<=1;i++){g.moveTo(x+s*2,0);g.lineTo(x+s*2+i*3+s*2,1);}g.stroke();};
  leg(-12,-1);leg(12,1);
  g.fillStyle=vgrad(g,-20+b,0,shade(body,.15),shade(body,-.15));g.beginPath();g.moveTo(-18,-8+b);g.bezierCurveTo(-16,-18+b,10,-20+b,20,-14+b);g.bezierCurveTo(22,-8+b,10,-3+b,-4,-3+b);g.bezierCurveTo(-12,-3+b,-18,-5+b,-18,-8+b);g.fill();
  g.fillStyle=bel;g.beginPath();g.moveTo(-12,-5+b);g.bezierCurveTo(0,-2+b,12,-4+b,18,-9+b);g.bezierCurveTo(10,-6+b,0,-6+b,-12,-5+b);g.fill();
  g.fillStyle=rgba(dk,.55);for(let i=0;i<6;i++)ell(g,-12+i*5.4,-12+b-Math.sin(i)*1.4,1.8,1.2),g.fill();
  g.fillStyle='#a8322a';for(let x=-14;x<=14;x+=4.6)poly(g,[x-2,-17+b+Math.abs(x)*.05,x+.6,-25+b+Math.abs(x)*.2,x+2.4,-17+b+Math.abs(x)*.05]);
  leg(-6,-1);leg(17,1);
  g.fillStyle=body;g.beginPath();g.moveTo(16,-16+b);g.bezierCurveTo(22,-22+b,32,-21+b,38,-16+b);g.lineTo(40,-12+b);g.bezierCurveTo(32,-8+b,22,-9+b,16,-11+b);g.closePath();g.fill();
  g.fillStyle=bel;g.beginPath();g.moveTo(24,-11+b);g.lineTo(39,-12.6+b);g.bezierCurveTo(34,-9+b,28,-9+b,24,-11+b);g.fill();
  eyeDraw(g,28,-17.6+b,2.1,'#ffcc33',.6);
  g.strokeStyle=dk;g.lineWidth=.9;g.beginPath();g.moveTo(39,-13+b);g.quadraticCurveTo(32,-11.6+b,26,-12.4+b);g.stroke();
  if(Math.sin(t*1.3)>.8){g.strokeStyle='#d8443a';g.lineWidth=1.3;g.beginPath();g.moveTo(39,-13+b);g.lineTo(45,-13+b);g.lineTo(47,-11+b);g.moveTo(45,-13+b);g.lineTo(47,-15+b);g.stroke();}
};

/* ---------- scorpion (wadi, and the rock scorpions of the jinn caves) ---------- */
function scorpionBody(g,t,body,lt,dk,sting){
  const b=Math.sin(t*3),tl=Math.sin(t*2.2)*3,c=Math.sin(t*4);
  g.strokeStyle=dk;g.lineWidth=2;g.lineCap='round';
  for(let k=0;k<4;k++){const x=-10+k*6,a=Math.sin(t*6+k)*1.2;g.beginPath();g.moveTo(x,-7+b);g.lineTo(x-4,-10+b);g.lineTo(x-7,a);g.moveTo(x,-7+b);g.lineTo(x+3,-11+b);g.lineTo(x+5,a);g.stroke();}
  // tail segments curling over the back
  const seg=[[-16,-10],[-24,-16],[-28,-26],[-26,-36],[-20,-44],[-12,-46]];
  g.strokeStyle=shade(body,-.15);g.lineWidth=7;g.lineCap='round';g.beginPath();seg.forEach(([x,y],i)=>{const yy=y+(i>1?tl*(i/5):0)+b*.5;i?g.lineTo(x,yy):g.moveTo(x,yy);});g.stroke();
  for(let i=0;i<seg.length;i++){const [x,y]=seg[i],yy=y+(i>1?tl*(i/5):0)+b*.5;g.fillStyle=i%2?body:shade(body,-.1);ell(g,x,yy,5.2-i*.35,4.6-i*.3);g.fill();g.fillStyle=rgba('#ffffff',.25);ell(g,x-1,yy-1.6,2.4,1);g.fill();}
  const [sx,sy]=seg[5],sty=sy+tl+b*.5;g.fillStyle=shade(body,-.2);ell(g,sx+3,sty+1,4,3);g.fill();
  g.fillStyle=sting;g.beginPath();g.moveTo(sx+5,sty);g.quadraticCurveTo(sx+12,sty+1,sx+10,sty+7);g.lineTo(sx+7,sty+2);g.closePath();g.fill();
  // body plates
  g.fillStyle=vgrad(g,-18+b,-2+b,lt,shade(body,-.15));ell(g,0,-10+b,18,7.6);g.fill();
  g.strokeStyle=rgba(dk,.6);g.lineWidth=1;g.beginPath();for(let i=0;i<4;i++){g.moveTo(-12+i*6,-16+b);g.lineTo(-13+i*6,-4+b);}g.stroke();
  // pincers
  const claw=(y0,s)=>{g.strokeStyle=body;g.lineWidth=3.4;g.beginPath();g.moveTo(14,-10+b);g.lineTo(22,y0+b);g.stroke();
    g.save();g.translate(28,y0+b);g.rotate(s*.15+c*.08);g.fillStyle=body;ell(g,0,0,7,4.4);g.fill();g.fillStyle=lt;ell(g,-1,-1.6,3.4,1.4);g.fill();
    g.fillStyle=dk;g.beginPath();g.moveTo(4,-2);g.quadraticCurveTo(12,-6-c,11,-1);g.lineTo(6,0);g.closePath();g.fill();g.beginPath();g.moveTo(4,2);g.quadraticCurveTo(11,5+c,10,1);g.lineTo(6,0);g.closePath();g.fill();g.restore();};
  claw(-18,-1);claw(-3,1);
  g.fillStyle=shade(body,-.05);ell(g,15,-11+b,6,5);g.fill();
  g.fillStyle='#1c120a';circ(g,17,-14+b,1.4);circ(g,19.6,-13+b,1.2);g.fillStyle='rgba(255,255,255,.7)';circ(g,16.6,-14.5+b,.5);
}
drawScorpion=function(g,t){scorpionBody(g,t,'#8a4a24','#b86a3a','#4a2814','#c0392b');};
MONSTER_ART.scorp=function(g,t,p){scorpionBody(g,t,p.body,p.light||shade(p.body,.3),p.dark||shade(p.body,-.4),p.sting||'#e9c24a');};

/* ---------- viper, coiled and ready to strike ---------- */
drawViper=function(g,t){
  const w=Math.sin(t*3)*2,body='#c9a46a',dk='#7a5a32',bel='#efdcae';
  g.lineCap='round';
  // coil on the ground
  g.strokeStyle=dk;g.lineWidth=11;g.beginPath();g.ellipse(-8,-6,20,7,0,0,TAU);g.stroke();
  g.strokeStyle=body;g.lineWidth=8.4;g.beginPath();g.ellipse(-8,-6,20,7,0,0,TAU);g.stroke();
  g.strokeStyle=rgba(dk,.8);g.lineWidth=2.4;g.setLineDash([3,4]);g.beginPath();g.ellipse(-8,-7.4,20,6,0,Math.PI,TAU);g.stroke();g.setLineDash([]);
  // rising neck in an S
  g.strokeStyle=dk;g.lineWidth=10;g.beginPath();g.moveTo(8,-8);g.bezierCurveTo(18,-14,4,-26,14,-34+w);g.stroke();
  g.strokeStyle=body;g.lineWidth=7.6;g.beginPath();g.moveTo(8,-8);g.bezierCurveTo(18,-14,4,-26,14,-34+w);g.stroke();
  g.strokeStyle=bel;g.lineWidth=2.6;g.beginPath();g.moveTo(11,-9);g.bezierCurveTo(20,-15,7,-26,16,-33+w);g.stroke();
  g.strokeStyle=rgba(dk,.8);g.lineWidth=2;g.setLineDash([2.4,3.4]);g.beginPath();g.moveTo(6,-10);g.bezierCurveTo(15,-15,2,-26,12,-34+w);g.stroke();g.setLineDash([]);
  // flat triangular head
  g.fillStyle=vgrad(g,-44+w,-30+w,shade(body,.12),body);g.beginPath();g.moveTo(10,-36+w);g.bezierCurveTo(14,-43+w,24,-43+w,30,-38+w);g.lineTo(31,-35+w);g.bezierCurveTo(24,-31+w,14,-31+w,10,-36+w);g.fill();
  g.fillStyle=dk;poly(g,[14,-41+w,19,-43+w,22,-40+w,17,-39+w]);
  eyeDraw(g,22,-38.6+w,1.6,'#ffd36b',.6);g.fillStyle='#1c120a';g.fillRect(22.2,-40.2+w,.7,3);
  g.fillStyle='#1c120a';circ(g,29.4,-37+w,.6);
  if(Math.sin(t*1.7)>.55){g.strokeStyle='#c0392b';g.lineWidth=1.2;g.beginPath();g.moveTo(31,-35.6+w);g.lineTo(37,-35+w);g.lineTo(39,-33+w);g.moveTo(37,-35+w);g.lineTo(39,-37+w);g.stroke();}
};

/* ---------- cave spider ---------- */
drawSpider=function(g,t){
  const b=Math.sin(t*5),body='#3b2e2e',lt='#6a5252',dk='#1e1616';
  g.lineCap='round';
  for(let k=0;k<4;k++){const a=Math.sin(t*6+k)*2;[-1,1].forEach(s=>{const kx=s*(16+k*3),ky=-26+k*4+a;
    g.strokeStyle=dk;g.lineWidth=2.8;g.beginPath();g.moveTo(s*5,-13+b);g.lineTo(kx,ky);g.stroke();g.lineWidth=2;g.beginPath();g.moveTo(kx,ky);g.lineTo(s*(25+k*2.4),a*.4);g.stroke();
    g.fillStyle='#a8322a';circ(g,kx,ky,1.2);});}
  // abdomen with a red hourglass and fine hairs
  g.fillStyle=vgrad(g,-26+b,-4+b,lt,body);ell(g,-8,-15+b,13,10.5);g.fill();
  g.strokeStyle=rgba('#a89090',.5);g.lineWidth=.6;g.beginPath();for(let i=0;i<14;i++){const a=i/14*TAU;g.moveTo(-8+Math.cos(a)*12.6,-15+b+Math.sin(a)*10);g.lineTo(-8+Math.cos(a)*14.4,-15+b+Math.sin(a)*11.6);}g.stroke();
  g.fillStyle='#d03a2a';poly(g,[-12,-19+b,-8,-15+b,-4,-19+b,-4,-11+b,-8,-15+b,-12,-11+b]);
  g.fillStyle='rgba(255,255,255,.22)';ell(g,-12,-21+b,5,2.4);g.fill();
  // head with fangs and eight eyes
  g.fillStyle=shade(body,.05);ell(g,9,-14+b,8,7);g.fill();
  g.fillStyle='#c9b8a0';poly(g,[14,-10+b,16,-4+b,12,-9+b]);poly(g,[10,-9+b,11,-3+b,8,-8+b]);
  g.fillStyle='#ff4a3a';for(const [x,y,r] of [[12,-18,1.6],[15,-17,1.6],[11,-15,1],[14,-14.6,1],[16.6,-15,.9],[9.4,-17.6,.8]]){circ(g,x,y+b,r);}
  g.fillStyle='#fff';circ(g,11.6,-18.6+b,.5);circ(g,14.6,-17.6+b,.5);
};

/* ---------- sand soldier from the old fort ---------- */
drawSoldier=function(g,t){
  const b=Math.sin(t*2.4),sand='#d6b17a',dk='#8a6a3e',lt='#ecd2a0';
  // trailing sand at the feet
  for(let i=0;i<5;i++){const k=(t*.5+i/5)%1;g.fillStyle=`rgba(220,190,130,${.6*(1-k)})`;circ(g,-8+i*4,-k*16,1.5);}
  g.fillStyle=dk;g.beginPath();g.moveTo(-9,-22);g.lineTo(-10,0);g.lineTo(-2,0);g.lineTo(-2,-22);g.fill();g.beginPath();g.moveTo(3,-22);g.lineTo(3,0);g.lineTo(10,0);g.lineTo(9,-22);g.fill();
  g.fillStyle=shade(dk,-.2);g.fillRect(-11,-3,9,3);g.fillRect(2,-3,9,3);
  // spear behind
  g.save();g.translate(14,-26+b);g.rotate(.26);g.fillStyle='#6e4a2b';g.fillRect(-1.2,-62,2.4,74);g.fillStyle='#c9ced4';poly(g,[0,-74,-4,-62,0,-58,4,-62]);g.fillStyle='rgba(255,255,255,.6)';poly(g,[0,-73,-1.6,-63,0,-60]);
  g.fillStyle='#a8322a';poly(g,[-1,-58,-6,-52,-1,-54]);g.restore();
  // body: sandstone armour plates
  g.fillStyle=vgrad(g,-50+b,-18,lt,sand);g.beginPath();g.moveTo(-12,-48+b);g.lineTo(12,-48+b);g.lineTo(13,-20);g.lineTo(-13,-20);g.closePath();g.fill();
  g.strokeStyle=rgba(dk,.55);g.lineWidth=1;g.beginPath();g.moveTo(-12,-40+b);g.lineTo(12,-40+b);g.moveTo(-12,-32+b);g.lineTo(12,-32+b);g.moveTo(0,-48+b);g.lineTo(0,-20);g.stroke();
  g.fillStyle=dk;g.fillRect(-13,-27+b,26,4);g.fillStyle='#e9c24a';circ(g,0,-25+b,2);
  g.fillStyle=rgba('#000000',.18);for(const [x,y] of [[-7,-36],[6,-44],[8,-30]])g.fillRect(x,y+b,2.4,1);   // cracks
  // head: plumed helmet with glowing eyes
  g.fillStyle=sand;circ(g,0,-56+b,9.4);g.fillStyle=dk;g.beginPath();g.arc(0,-58+b,10.6,Math.PI,0);g.fill();g.fillRect(-10.6,-58+b,21.2,3);
  g.fillStyle='#a8322a';g.beginPath();g.moveTo(-8,-68+b);g.quadraticCurveTo(2,-80+b,10,-66+b);g.quadraticCurveTo(2,-72+b,-8,-68+b);g.fill();
  g.fillStyle='#1c120a';g.fillRect(-6,-56+b,12,4);glow(g,0,-54+b,10,'255,150,70',.5);g.fillStyle='#ffb05a';circ(g,-3,-54+b,1.5);circ(g,3,-54+b,1.5);
  // round shield in front
  const sx=-14,sy=-36+b;g.fillStyle='#6b4528';ell(g,sx,sy,11,14);g.fill();g.fillStyle='#8a5a31';ell(g,sx+.6,sy,10,13);g.fill();
  g.strokeStyle='#d9ae4f';g.lineWidth=1.6;ell(g,sx+.6,sy,7.4,10);g.stroke();g.beginPath();for(let i=0;i<8;i++){const a=i/8*TAU;g.moveTo(sx+.6+Math.cos(a)*3,sy+Math.sin(a)*4);g.lineTo(sx+.6+Math.cos(a)*7,sy+Math.sin(a)*9.4);}g.stroke();
  g.fillStyle='#e9c86a';circ(g,sx+.6,sy,2.6);g.fillStyle='rgba(255,255,255,.4)';circ(g,sx,sy-.8,.9);
};

/* ---------- the giant of the old fort ---------- */
drawGolem=function(g,t,e){
  const b=Math.sin(t*1.4)*2,hard=e&&e.defBonus>0,stone=hard?'#a8834f':'#d2ae78',lt='#ecd2a2',dk='#8a6a3e',core=hard?'255,120,60':'255,210,110';
  g.fillStyle='rgba(0,0,0,.25)';ell(g,0,0,58,10);g.fill();
  const block=(x,y,w,h,c,rows)=>{g.fillStyle=vgrad(g,y,y+h,shade(c,.12),shade(c,-.12));rr(g,x,y,w,h,5);g.fill();
    g.strokeStyle=rgba(dk,.55);g.lineWidth=1.3;g.beginPath();for(let r=1;r<rows;r++){const yy=y+h*r/rows;g.moveTo(x+2,yy);g.lineTo(x+w-2,yy);const off=r%2?w*.5:w*.25;g.moveTo(x+off,yy);g.lineTo(x+off,yy+h/rows);}g.stroke();
    g.fillStyle='rgba(255,255,255,.14)';g.fillRect(x+3,y+2,w-6,3);};
  block(-38,-48,26,48,shade(stone,-.08),5);block(12,-48,26,48,shade(stone,-.08),5);
  g.fillStyle=dk;rr(g,-42,-8,34,8,3);g.fill();rr(g,8,-8,34,8,3);g.fill();
  block(-50,-130+b,100,88,stone,7);
  g.fillStyle='#4f8a3a';for(const [x,y] of [[-44,-60],[36,-118],[-30,-124]]){ell(g,x,y+b,5,2.2);g.fill();}             // moss
  // shoulders, arms, fists
  for(const s of [-1,1]){const sw=Math.sin(t*1.4+s)*.05;g.save();g.translate(s*58,-118+b);g.rotate(s*sw);
    block(-14,-6,28,24,lt,2);block(-12,16,24,40,stone,4);g.fillStyle=shade(stone,-.15);rr(g,-17,54,34,26,9);g.fill();
    g.strokeStyle=rgba(dk,.6);g.lineWidth=1.2;g.beginPath();for(let i=1;i<4;i++){g.moveTo(-17+i*8.5,56);g.lineTo(-17+i*8.5,62);}g.stroke();g.restore();}
  // glowing heart and cracks
  g.strokeStyle=`rgba(${core},${.55+.25*Math.sin(t*4)})`;g.lineWidth=1.8;g.lineCap='round';g.beginPath();g.moveTo(0,-108+b);g.lineTo(-10,-122+b);g.lineTo(-6,-128+b);g.moveTo(0,-84+b);g.lineTo(12,-70+b);g.lineTo(8,-58+b);g.moveTo(6,-100+b);g.lineTo(22,-104+b);g.stroke();
  glow(g,0,-96+b,30,core,.75);g.fillStyle=hard?'#ffb07a':'#ffe58a';poly(g,[0,-110+b,8,-96+b,0,-82+b,-8,-96+b]);g.fillStyle='rgba(255,255,255,.7)';poly(g,[0,-106+b,3,-96+b,0,-88+b,-2,-96+b]);
  // head with battlements
  block(-28,-172+b,56,46,'#d9b98a',3);
  g.fillStyle='#e3c596';for(let x=-28;x<28;x+=14){rr(g,x+1,-184+b,11,13,2);g.fill();}
  g.fillStyle='#2a1a0a';rr(g,-18,-158+b,13,8,2);g.fill();rr(g,5,-158+b,13,8,2);g.fill();
  const eg=hard?'255,110,50':'255,211,107';g.fillStyle=`rgb(${eg})`;rr(g,-16,-157+b,9,5,2);g.fill();rr(g,7,-157+b,9,5,2);g.fill();glow(g,0,-154+b,24,eg,.45);
  g.fillStyle='#2a1a0a';rr(g,-10,-140+b,20,5,2);g.fill();
  if(hard){g.strokeStyle=`rgba(255,190,120,${.4+.2*Math.sin(t*6)})`;g.lineWidth=2;rr(g,-56,-136+b,112,100,12);g.stroke();g.strokeStyle='rgba(255,190,120,.15)';g.lineWidth=7;rr(g,-56,-136+b,112,100,12);g.stroke();}
  for(let i=0;i<5;i++){const k=(t*.4+i/5)%1;g.fillStyle=`rgba(220,190,130,${.6*(1-k)})`;circ(g,-40+i*20,-20-k*30,1.6);}
};

/* ---------- guardian of light: a great golden owl ---------- */
drawGuardian=function(g,t,e){
  const y=-74+Math.sin(t*1.6)*4,fl=Math.sin(t*2.2),hot=e&&e.enraged,gold=hot?'#ffc27a':'#f1d48a',cream='#fff6dc',dk=hot?'#b8642a':'#b88a2a';
  glow(g,0,y,96,hot?'255,170,100':'255,230,150',.55);
  const wing=s=>{g.save();g.translate(s*14,y-12);g.scale(s,1);g.rotate(-.25+fl*.12);
    for(let i=0;i<7;i++){g.save();g.translate(30+i*7,6+i*5);g.rotate(.55+i*.12);g.fillStyle=i%2?shade(gold,-.08):gold;ell(g,12,0,20-i,4.6);g.fill();g.strokeStyle=rgba(dk,.5);g.lineWidth=.8;g.beginPath();g.moveTo(-6,0);g.lineTo(28-i,0);g.stroke();g.restore();}
    g.fillStyle=vgrad(g,-30,30,cream,gold);g.beginPath();g.moveTo(0,-6);g.quadraticCurveTo(30,-40,72,-22);g.quadraticCurveTo(66,4,44,22);g.quadraticCurveTo(20,26,0,18);g.closePath();g.fill();
    g.fillStyle=rgba('#ffffff',.6);for(let r=0;r<3;r++)for(let i=0;i<5-r;i++){ell(g,14+i*10+r*4,-10+r*9+i*1.4,5.6,3);g.fill();}
    g.strokeStyle=rgba(dk,.35);g.lineWidth=.9;g.beginPath();for(let i=0;i<6;i++){g.moveTo(10+i*9,-6+i*2);g.quadraticCurveTo(16+i*9,6+i*2,12+i*9,16);}g.stroke();g.restore();};
  wing(-1);wing(1);
  // talons and tail
  g.fillStyle=gold;for(let i=-2;i<=2;i++){g.save();g.translate(0,y+28);g.rotate(Math.PI/2+i*.2);ell(g,12,0,13,4);g.fill();g.restore();}
  g.strokeStyle='#d99a2b';g.lineWidth=2.4;g.lineCap='round';g.beginPath();for(const x of [-9,-4,4,9]){g.moveTo(x,y+30);g.lineTo(x+(x<0?-2:2),y+38);g.moveTo(x+(x<0?-2:2),y+38);g.lineTo(x+(x<0?-5:5),y+40);}g.stroke();
  // body with chevron feathers
  g.fillStyle=vgrad(g,y-34,y+36,cream,gold);ell(g,0,y+2,25,35);g.fill();
  g.strokeStyle=rgba(dk,.5);g.lineWidth=1.2;g.beginPath();for(let r=0;r<5;r++){const yy=y-10+r*8,w=14-r*1.4;for(let i=-1;i<=1;i++){g.moveTo(i*w-4,yy);g.lineTo(i*w,yy+3.4);g.lineTo(i*w+4,yy);}}g.stroke();
  // head: facial disc, tufts, big eyes, beak
  g.fillStyle=gold;poly(g,[-17,y-44,-11,y-66,-4,y-48]);poly(g,[17,y-44,11,y-66,4,y-48]);
  g.fillStyle=cream;circ(g,0,y-36,20);
  g.strokeStyle=rgba(dk,.55);g.lineWidth=1.4;ell(g,-7.4,y-36,9.4,9.4);g.stroke();ell(g,7.4,y-36,9.4,9.4);g.stroke();
  g.fillStyle='#fffdf4';circ(g,-7.4,y-36,8);circ(g,7.4,y-36,8);
  const eg=hot?'#ff6a2a':'#ffb000';eyeDraw(g,-7.4,y-36,5.4,eg,0);eyeDraw(g,7.4,y-36,5.4,eg,0);
  g.fillStyle='#d99a2b';g.beginPath();g.moveTo(-3,y-28);g.lineTo(3,y-28);g.quadraticCurveTo(1,y-20,0,y-19);g.closePath();g.fill();
  if(e&&e.veil>0){g.strokeStyle=`rgba(255,240,190,${.45+.25*Math.sin(t*6)})`;g.lineWidth=2.4;ell(g,0,y-6,72,82);g.stroke();g.strokeStyle='rgba(255,240,190,.2)';g.lineWidth=8;ell(g,0,y-6,72,82);g.stroke();}
};

/* ---------- serpent of the spring ---------- */
drawSerpent=function(g,t,e){
  const hot=e&&e.enraged,sw=Math.sin(t*1.6)*4,body=hot?'#2f7a6d':'#2f6f86',dk=shade(body,-.35),lt=shade(body,.25),belly=hot?'#9fd8b8':'#a8d8e0',fin=hot?'#ff8a5a':'#7fd0e0';
  g.lineCap='round';
  const path=()=>{g.beginPath();g.moveTo(-70,-6);g.quadraticCurveTo(-40,10,-6,-4);g.quadraticCurveTo(30,-18,22,-50);g.quadraticCurveTo(12,-80,28,-104+sw);};
  g.strokeStyle=dk;g.lineWidth=29;path();g.stroke();g.strokeStyle=body;g.lineWidth=25;path();g.stroke();
  g.strokeStyle=lt;g.lineWidth=6;g.beginPath();g.moveTo(-66,-14);g.quadraticCurveTo(-40,0,-8,-12);g.quadraticCurveTo(22,-26,14,-54);g.quadraticCurveTo(6,-80,20,-100+sw);g.stroke();
  g.strokeStyle=belly;g.lineWidth=9;g.beginPath();g.moveTo(-60,-1);g.quadraticCurveTo(-36,11,-8,1);g.quadraticCurveTo(26,-12,18,-48);g.stroke();
  g.strokeStyle=rgba(dk,.5);g.lineWidth=1;g.beginPath();for(let k=0;k<9;k++){const x=-56+k*8;g.moveTo(x,-2+Math.sin(k*.6)*2);g.lineTo(x+2,6);}g.stroke();
  // scales
  g.fillStyle=rgba('#ffffff',.16);for(let k=0;k<12;k++){const x=-62+k*8,yy=-12+Math.sin(k*.7)*3;g.beginPath();g.arc(x,yy,3,Math.PI,0);g.fill();}
  // dorsal fin along the neck
  g.fillStyle=fin;g.beginPath();g.moveTo(10,-40);for(let i=0;i<6;i++){const k=i/5;g.lineTo(6+k*10-6,-46-k*50+sw*k+Math.sin(t*4+i)*2);g.lineTo(10+k*10-2,-44-k*50+sw*k);}g.lineTo(26,-96+sw);g.closePath();g.globalAlpha=.85;g.fill();g.globalAlpha=1;
  // head
  const hy=-112+sw;
  g.fillStyle=vgrad(g,hy-18,hy+16,lt,body);g.beginPath();g.moveTo(14,hy-4);g.bezierCurveTo(16,hy-20,44,hy-22,58,hy-8);g.lineTo(60,hy+2);g.bezierCurveTo(48,hy+12,24,hy+14,14,hy-4);g.fill();
  g.fillStyle=belly;g.beginPath();g.moveTo(28,hy+6);g.lineTo(58,hy+2);g.bezierCurveTo(48,hy+12,34,hy+12,28,hy+6);g.fill();
  g.fillStyle=fin;poly(g,[18,hy-10,4,hy-28,24,hy-16]);poly(g,[26,hy-16,20,hy-36,34,hy-18]);
  g.fillStyle=hot?'#3f9a85':'#3f8aa6';poly(g,[30,hy-18,32,hy-34,38,hy-18]);
  eyeDraw(g,40,hy-8,4,hot?'#ff6a2a':'#ffd36b',.6);g.fillStyle='#10202a';g.fillRect(40,hy-11.6,1.4,7);
  g.strokeStyle=dk;g.lineWidth=1.2;g.beginPath();g.moveTo(59,hy+1);g.quadraticCurveTo(46,hy+5,32,hy+3);g.stroke();
  g.fillStyle='#fff';poly(g,[50,hy+3,52,hy+3,51,hy+9]);poly(g,[42,hy+3.6,44,hy+3.6,43,hy+9.6]);
  g.strokeStyle=fin;g.lineWidth=1.4;g.beginPath();g.moveTo(56,hy-2);g.quadraticCurveTo(66,hy-2+Math.sin(t*3)*3,70,hy+8);g.stroke();     // whisker
  for(let i=0;i<5;i++){const k=(t*.6+i/5)%1;g.fillStyle=`rgba(200,240,255,${.7*(1-k)})`;circ(g,-60+i*30+Math.sin(t+i)*6,4-k*30,1.6);}
};

/* ---------- the white ogre of the ice caves (and the frost king) ---------- */
MONSTER_ART.yeti=function(g,t,p,o,e){
  const y=Math.sin(t*1.4)*2,arm=Math.sin(t*2)*.12,hot=e&&e.enraged,body=p.body,lt=p.light||shade(body,.3),dk=p.dark||shade(body,-.3);
  g.fillStyle=dk;ell(g,-18,-7,15,8);g.fill();ell(g,20,-7,15,8);g.fill();
  g.fillStyle=shade(dk,-.2);for(const x of [-26,-20,-14,12,18,24])poly(g,[x-2,-4,x,2,x+2,-4]);
  // shaggy body
  g.fillStyle=vgrad(g,-128+y,-10,lt,body);g.beginPath();g.moveTo(-42,-30+y);g.quadraticCurveTo(-52,-110+y,0,-128+y);g.quadraticCurveTo(52,-110+y,42,-30+y);
  for(let i=8;i>=0;i--){const x=-42+i*10.5;g.lineTo(x+5,-16+(i%2)*6);g.lineTo(x,-26+y);}g.closePath();g.fill();
  g.strokeStyle=rgba(dk,.4);g.lineWidth=1.2;g.beginPath();for(let r=0;r<5;r++)for(let i=0;i<6;i++){const x=-30+i*12+(r%2)*6,yy=-108+r*18+y;g.moveTo(x,yy);g.quadraticCurveTo(x+2,yy+6,x-1,yy+10);}g.stroke();
  g.fillStyle=shade(lt,.15);g.beginPath();g.ellipse(4,-62+y,22,30,0,0,TAU);g.fill();
  // fur spikes on the shoulders
  g.fillStyle=lt;for(let i=0;i<14;i++){const a=i/14*Math.PI,r=40;poly(g,[Math.cos(a)*r-4,-70-Math.sin(a)*40+y,Math.cos(a)*r,-84-Math.sin(a)*45+y,Math.cos(a)*r+4,-70-Math.sin(a)*40+y]);}
  // arms with big hands and claws
  for(const s of [-1,1]){g.save();g.translate(s*40,-90+y);g.rotate(s*(-.35-arm));
    g.fillStyle=vgrad(g,0,60,lt,body);ell(g,s*6,26,13,33);g.fill();g.fillStyle=dk;ell(g,s*8,56,12,9);g.fill();
    g.fillStyle='#2a3440';for(let i=-1;i<=1;i++)poly(g,[s*8+i*6-2,62,s*8+i*6,70,s*8+i*6+2,62]);g.restore();}
  // face
  g.fillStyle=p.face||shade(body,-.25);ell(g,8,-100+y,19,16);g.fill();
  g.fillStyle=p.horn;g.beginPath();g.moveTo(-6,-118+y);g.quadraticCurveTo(-22,-128+y,-22,-146+y);g.quadraticCurveTo(-14,-130+y,-1,-124+y);g.fill();
  g.beginPath();g.moveTo(20,-118+y);g.quadraticCurveTo(36,-126+y,36,-144+y);g.quadraticCurveTo(30,-128+y,16,-124+y);g.fill();
  g.strokeStyle=rgba('#ffffff',.3);g.lineWidth=1;g.beginPath();g.moveTo(-14,-136+y);g.lineTo(-10,-132+y);g.moveTo(30,-134+y);g.lineTo(26,-130+y);g.stroke();
  g.strokeStyle=dk;g.lineWidth=2.4;g.beginPath();g.moveTo(-3,-109+y);g.lineTo(6,-106+y);g.moveTo(21,-109+y);g.lineTo(12,-106+y);g.stroke();
  const ec=hot?'#ff6a4a':p.eye;glow(g,9,-104+y,16,hot?'255,110,80':'120,220,255',.4);eyeDraw(g,3,-104+y,3.2,ec,.6);eyeDraw(g,16,-104+y,3.2,ec,.6);
  g.fillStyle='#2a1a1a';ell(g,9,-92+y,9,3.6+Math.abs(Math.sin(t*2))*2.4);g.fill();
  g.fillStyle='#fff';for(const x of [2,6,12,16])poly(g,[x,-94+y,x+1.6,-88+y,x+3,-94+y]);
  if(o&&o.breath&&fxOn()){for(let i=0;i<5;i++){const k=(t*.7+i/5)%1;g.fillStyle=`rgba(220,240,255,${.4*(1-k)})`;circ(g,24+k*34,-92+y+Math.sin(t*3+i)*3,3+k*9);}}
};

/* ---------- ifrit / marid: a horned fire spirit rising from a flame ---------- */
MONSTER_ART.ifrit=function(g,t,p,o,e){
  const y=Math.sin(t*1.6)*3,hot=e&&e.enraged,fl=.8+.2*Math.sin(t*10),body=p.body,lt=p.light||shade(body,.3),dk=p.dark||shade(body,-.4);
  glow(g,0,-90+y,120,p.glow,.5*fl);
  // smoky flame tail instead of legs
  for(let layer=0;layer<3;layer++){const w=[34,26,16][layer],c=[`rgba(${p.glow},.55)`,dk,`rgba(${p.glow},.9)`][layer];g.fillStyle=c;g.beginPath();g.moveTo(-w,-58+y);
    for(let i=0;i<=8;i++){const k=i/8,x=-w+k*w*2;g.lineTo(x+Math.sin(t*6+i+layer)*3,-8+layer*-4-((i%2)?22:2)*fl-Math.sin(t*8+i)*4);}g.lineTo(w,-58+y);g.closePath();g.fill();}
  // torso with muscle shading and a gold belt
  g.fillStyle=vgrad(g,-134+y,-56+y,lt,body);g.beginPath();g.moveTo(-40,-60+y);g.quadraticCurveTo(-50,-122+y,0,-134+y);g.quadraticCurveTo(50,-122+y,40,-60+y);g.closePath();g.fill();
  g.fillStyle=rgba('#000000',.15);ell(g,-12,-100+y,10,12);g.fill();ell(g,12,-100+y,10,12);g.fill();
  g.fillStyle=rgba('#ffffff',.18);ell(g,-14,-108+y,6,4);g.fill();ell(g,14,-108+y,6,4);g.fill();
  g.strokeStyle=rgba(dk,.5);g.lineWidth=1.2;g.beginPath();g.moveTo(0,-112+y);g.lineTo(0,-70+y);for(let i=0;i<3;i++){g.moveTo(-8,-88+i*8+y);g.lineTo(8,-88+i*8+y);}g.stroke();
  g.fillStyle='#c9a046';rr(g,-40,-66+y,80,8,3);g.fill();g.fillStyle='#ffe9a8';circ(g,0,-62+y,3.4);
  // arms with bracers and fireballs in the fists
  for(const s of [-1,1]){g.save();g.translate(s*42,-114+y);g.rotate(s*(.5+Math.sin(t*2)*.1));
    g.fillStyle=body;ell(g,s*8,24,11,28);g.fill();g.fillStyle='#c9a046';rr(g,s*8-10,32,20,7,3);g.fill();
    glow(g,s*10,52,18,p.glow,.9*fl);g.fillStyle='#fff6c8';circ(g,s*10,52,5*fl);g.restore();}
  // head: horns, brow, glowing eyes, beard of flame
  g.fillStyle=lt;ell(g,0,-148+y,20,18);g.fill();
  g.fillStyle=p.horn;g.beginPath();g.moveTo(-12,-158+y);g.quadraticCurveTo(-30,-168+y,-30,-192+y);g.quadraticCurveTo(-20,-172+y,-5,-163+y);g.fill();
  g.beginPath();g.moveTo(12,-158+y);g.quadraticCurveTo(30,-168+y,30,-192+y);g.quadraticCurveTo(20,-172+y,5,-163+y);g.fill();
  g.strokeStyle=dk;g.lineWidth=2.6;g.beginPath();g.moveTo(-13,-155+y);g.lineTo(-3,-151+y);g.moveTo(13,-155+y);g.lineTo(3,-151+y);g.stroke();
  const ec=hot?'#fff2a0':p.eye;glow(g,0,-148+y,14,p.glow,.6);g.fillStyle=ec;ell(g,-7,-148+y,4,2.4);g.fill();ell(g,7,-148+y,4,2.4);g.fill();
  g.fillStyle=`rgba(${p.glow},.9)`;g.beginPath();g.moveTo(-10,-138+y);for(let i=0;i<=5;i++)g.lineTo(-10+i*4,-130+y+((i%2)?8:0)+Math.sin(t*9+i)*2);g.lineTo(10,-138+y);g.closePath();g.fill();
  g.fillStyle='#1a0a0a';ell(g,0,-137+y,7,2.4+Math.abs(Math.sin(t*2))*1.6);g.fill();
};

/* ---------- the sultan of the eclipse (and the star's shadow): a robed lord under a black sun ---------- */
MONSTER_ART.sultan=function(g,t,p,o,e){
  const y=Math.sin(t*1.3)*3,hot=e&&e.enraged,pu=.6+.4*Math.sin(t*2),trim=p.trim||'#c9a046',robe=p.body,cape=p.cape||shade(robe,-.3);
  // the black sun behind him
  g.save();g.translate(0,-170+y);glow(g,0,0,80,hot?'255,60,40':'255,110,90',.5*pu);g.fillStyle='#0a0406';g.beginPath();g.arc(6,-2,50,0,TAU);g.fill();
  g.strokeStyle=`rgba(255,180,140,${.8*pu})`;g.lineWidth=3;g.beginPath();g.arc(0,0,52,-.9,.9);g.stroke();g.restore();
  // flowing cape
  g.fillStyle=cape;g.beginPath();g.moveTo(-52,0);g.quadraticCurveTo(-64,-80+y,-30,-132+y);g.lineTo(30,-132+y);g.quadraticCurveTo(64,-80+y,52,0);
  for(let i=6;i>=0;i--){const x=-52+i*104/6;g.quadraticCurveTo(x+8,6+Math.sin(t*2+i)*2,x,0);}g.closePath();g.fill();
  // robe with folds, a diagonal sash, embroidered hem
  g.fillStyle=vgrad(g,-130+y,0,shade(robe,.18),shade(robe,-.15));g.beginPath();g.moveTo(-24,-128+y);g.lineTo(24,-128+y);g.lineTo(34,0);g.lineTo(-34,0);g.closePath();g.fill();
  g.strokeStyle=rgba('#000000',.25);g.lineWidth=1.2;g.beginPath();for(const x of [-14,-4,8,18]){g.moveTo(x*.7,-100+y);g.lineTo(x*1.3,0);}g.stroke();
  g.fillStyle=trim;g.beginPath();g.moveTo(-24,-122+y);g.lineTo(-16,-128+y);g.lineTo(28,-72+y);g.lineTo(22,-64+y);g.closePath();g.fill();
  g.fillStyle=shade(trim,.35);for(let i=0;i<4;i++)circ(g,-14+i*11,-114+i*14+y,1.6);
  g.fillStyle=trim;g.fillRect(-33,-8,66,4);g.fillStyle=shade(trim,-.25);for(let i=0;i<11;i++)poly(g,[-32+i*6,-4,-29+i*6,0,-26+i*6,-4]);
  g.fillStyle=robe;ell(g,-34,-112+y,15,11);g.fill();ell(g,34,-112+y,15,11);g.fill();
  g.fillStyle=trim;ell(g,-34,-116+y,10,4);g.fill();ell(g,34,-116+y,10,4);g.fill();
  // head: turban with a jewel, shadowed face, glowing eyes, beard
  g.fillStyle=p.helm||shade(robe,.1);ell(g,0,-146+y,18,19);g.fill();
  g.fillStyle='#120608';ell(g,0,-142+y,13,12);g.fill();
  const ec=hot?'#ffe36a':p.eye;glow(g,0,-146+y,14,hot?'255,227,106':'255,90,90',.6);g.fillStyle=ec;ell(g,-6,-146+y,3.4,1.6);g.fill();ell(g,6,-146+y,3.4,1.6);g.fill();
  g.fillStyle=shade(p.helm||robe,-.3);g.beginPath();g.moveTo(-9,-136+y);g.quadraticCurveTo(0,-118+y,9,-136+y);g.closePath();g.fill();
  g.fillStyle=trim;g.beginPath();g.ellipse(0,-162+y,22,12,0,Math.PI,0);g.fill();g.fillStyle=shade(trim,-.2);for(let i=0;i<4;i++){g.beginPath();g.ellipse(0,-160+y-i*3,21-i*2,2,0,0,Math.PI);g.fill();}
  g.fillStyle=`rgba(255,80,90,${.8+.2*pu})`;circ(g,0,-170+y,4);g.fillStyle='rgba(255,255,255,.7)';circ(g,-1,-171.4+y,1.2);
  g.fillStyle=trim;poly(g,[-2,-172+y,0,-184+y,2,-172+y]);
  // the curved blade of the eclipse
  g.save();g.translate(40,-100+y);g.rotate(-.5+Math.sin(t*2)*.1);g.fillStyle='#2a1218';g.fillRect(-3,-2,6,18);g.fillStyle=trim;g.fillRect(-8,-4,16,4);
  g.fillStyle=`rgba(255,90,90,${.9*pu})`;g.beginPath();g.moveTo(-3,-4);g.quadraticCurveTo(-10,-50,6,-92);g.quadraticCurveTo(4,-50,4,-4);g.closePath();g.fill();glow(g,0,-48,22,'255,90,90',.3*pu);g.restore();
};

/* ---------- many-headed swamp dragon ---------- */
MONSTER_ART.hydra=function(g,t,p,o,e){
  const hot=e&&e.enraged,body=p.body,lt=shade(body,.25),dk=shade(body,-.35),bel=p.belly||shade(body,.4);
  g.fillStyle='rgba(40,70,60,.5)';ell(g,0,-4,72,14);g.fill();
  g.strokeStyle='rgba(180,220,200,.4)';g.lineWidth=1.4;for(let i=0;i<3;i++){ell(g,0,-4,50+i*12+Math.sin(t*2+i)*3,9+i*2);g.stroke();}
  // body hump in the water with ridges
  g.fillStyle=vgrad(g,-54,-4,lt,body);g.beginPath();g.ellipse(0,-24,58,28,0,Math.PI,0);g.fill();
  g.fillStyle=bel;g.beginPath();g.ellipse(0,-12,46,12,0,Math.PI,0);g.fill();
  g.fillStyle=p.frill||dk;for(let i=0;i<7;i++){const x=-42+i*14;poly(g,[x-5,-40+Math.abs(x)*.25,x,-54+Math.abs(x)*.3,x+5,-40+Math.abs(x)*.25]);}
  g.fillStyle=rgba('#ffffff',.14);for(let i=0;i<10;i++){const x=-44+i*10;g.beginPath();g.arc(x,-30+Math.abs(x)*.2,3,Math.PI,0);g.fill();}
  [[-34,-.5],[0,0],[34,.5]].forEach(([bx,lean],i)=>{
    const sw=Math.sin(t*1.6+i*2)*8,hx=bx+lean*30+sw,hy=-118+Math.cos(t*1.3+i)*6-(i===1?20:0);
    g.lineCap='round';
    g.strokeStyle=dk;g.lineWidth=19;g.beginPath();g.moveTo(bx,-40);g.quadraticCurveTo(bx+lean*40,-80,hx,hy+10);g.stroke();
    g.strokeStyle=body;g.lineWidth=15;g.beginPath();g.moveTo(bx,-40);g.quadraticCurveTo(bx+lean*40,-80,hx,hy+10);g.stroke();
    g.strokeStyle=bel;g.lineWidth=6;g.beginPath();g.moveTo(bx+4,-40);g.quadraticCurveTo(bx+lean*40+4,-80,hx+3,hy+12);g.stroke();
    g.strokeStyle=rgba(dk,.6);g.lineWidth=1;g.beginPath();for(let k=1;k<6;k++){const u=k/6,x=(1-u)*(1-u)*bx+2*u*(1-u)*(bx+lean*40)+u*u*hx,yy=(1-u)*(1-u)*-40+2*u*(1-u)*-80+u*u*(hy+10);g.moveTo(x+1,yy);g.lineTo(x+6,yy+1);}g.stroke();
    // head: frills, horns, open jaw
    g.fillStyle=p.frill;poly(g,[hx-6,hy-6,hx-18,hy-22,hx-2,hy-10]);poly(g,[hx,hy-8,hx-4,hy-26,hx+6,hy-9]);
    g.fillStyle=vgrad(g,hy-12,hy+10,lt,body);g.beginPath();g.moveTo(hx-8,hy);g.bezierCurveTo(hx-6,hy-12,hx+16,hy-12,hx+30,hy-2);g.lineTo(hx+30,hy+2);g.bezierCurveTo(hx+18,hy+4,hx+2,hy+8,hx-8,hy);g.fill();
    const jaw=2+Math.abs(Math.sin(t*2+i))*3;g.fillStyle=shade(body,-.1);g.beginPath();g.moveTo(hx+2,hy+4);g.lineTo(hx+26,hy+3+jaw);g.bezierCurveTo(hx+18,hy+10+jaw,hx+6,hy+10,hx+2,hy+4);g.fill();
    g.fillStyle='#5a1a1a';poly(g,[hx+6,hy+4,hx+26,hy+2,hx+26,hy+3+jaw]);
    g.fillStyle='#fff';for(const dx of [10,16,22])poly(g,[hx+dx,hy+1.6,hx+dx+1.4,hy+5,hx+dx+2.8,hy+1.6]);
    eyeDraw(g,hx+10,hy-4,2.6,hot?'#ff5a3a':p.eye,.6);
    g.strokeStyle=dk;g.lineWidth=1.4;g.beginPath();g.moveTo(hx+6,hy-8);g.lineTo(hx+14,hy-6.4);g.stroke();
    g.fillStyle=dk;circ(g,hx+28,hy-2,.9);
  });
  if(fxOn()){for(let i=0;i<5;i++){const k=(t*.4+i/5)%1;g.fillStyle=`rgba(150,180,150,${.25*(1-k)})`;circ(g,-40+i*20,-20-k*40,6+k*10);}}
};
