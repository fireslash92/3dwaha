// رسم الوحوش من جديد بتفاصيل أكثر: الدواب، الطيور، الأرواح، العمالقة الحجرية، المحاربون، الهلاميات والسرطانات
// نفس ألوان كل وحش وخياراته، لكن بأجسام مظللة وأطراف ومفاصل ووجوه وفراء وريش
'use strict';

/* ---------- colour helpers ---------- */
const _hx=h=>{h=h||'#888888';{const m=/^rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)/.exec(h);if(m)return [+m[1],+m[2],+m[3]];}h=h.replace('#','');if(h.length===3)h=h.split('').map(c=>c+c).join('');const n=parseInt(h,16);return [n>>16&255,n>>8&255,n&255];};
function shade(hex,k){const [r,g,b]=_hx(hex),f=k>0?c=>Math.round(c+(255-c)*k):c=>Math.round(c*(1+k));return `rgb(${f(r)},${f(g)},${f(b)})`;}
function rgba(hex,a){const [r,g,b]=_hx(hex);return `rgba(${r},${g},${b},${a})`;}
function vgrad(g,y0,y1,c0,c1){const gr=g.createLinearGradient(0,y0,0,y1);gr.addColorStop(0,c0);gr.addColorStop(1,c1);return gr;}
function eyeDraw(g,x,y,r,col,look){
  g.fillStyle='#1c120a';ell(g,x,y,r+.7,r*.8+.6);g.fill();
  g.fillStyle=col;ell(g,x,y,r,r*.8);g.fill();
  g.fillStyle='#120a06';ell(g,x+(look||.3)*r*.4,y,r*.36,r*.7);g.fill();
  g.fillStyle='rgba(255,255,255,.9)';circ(g,x-r*.35,y-r*.3,r*.28);
}

/* =========================================================
   BEASTS: wolves, cats, ibex, oryx, lions…
   ========================================================= */
function beastLeg(g,x,y,len,ang,col,dk,rear,thick){
  g.save();g.translate(x,y);g.rotate(ang);
  const w=thick||1;g.fillStyle=col;g.beginPath();
  if(rear){g.moveTo(-6*w,-4);g.quadraticCurveTo(-8*w,len*.35,-2*w,len*.55);g.lineTo(-3*w,len*.92);g.lineTo(2.4*w,len*.92);g.lineTo(3*w,len*.5);g.quadraticCurveTo(7*w,len*.2,5*w,-4);}
  else{g.moveTo(-4.6*w,-4);g.quadraticCurveTo(-5*w,len*.4,-2.6*w,len*.6);g.lineTo(-2.4*w,len*.92);g.lineTo(2.4*w,len*.92);g.lineTo(2.6*w,len*.55);g.quadraticCurveTo(5.4*w,len*.3,4.4*w,-4);}
  g.closePath();g.fill();
  g.fillStyle=dk;ell(g,.4,len*.95,4*w,2.2);g.fill();                         // paw / hoof
  g.strokeStyle='rgba(0,0,0,.18)';g.lineWidth=.8;g.beginPath();g.moveTo(-1.4*w,len*.6);g.lineTo(-1.6*w,len*.88);g.stroke();
  g.restore();
}
MONSTER_ART.beast=function(g,t,p,o){
  const br=Math.sin(t*2.4)*.7,sw=Math.sin(t*2.4)*.05,tail=Math.sin(t*3)*3,hoofed=o.horns==='oryx'||o.horns==='curl'||o.horns==='spike'||o.horns==='antler';
  const body=p.body,dk=p.dark,bel=p.belly||shade(body,.35),lt=shade(body,.22),sh=shade(body,-.28);
  // far legs (behind the body, darker)
  beastLeg(g,-16,-24,24,.05-sw,shade(dk,-.1),shade(dk,-.35),true);beastLeg(g,15,-24,24,-.04+sw,shade(dk,-.1),shade(dk,-.35),false);
  // tail
  g.lineCap='round';const tl=o.longTail?-60:-48;
  g.strokeStyle=sh;g.lineWidth=o.thickTail?9:6;g.beginPath();g.moveTo(-24,-34);g.quadraticCurveTo(-40,-38+tail,-38,tl+tail*.6);g.stroke();
  g.strokeStyle=body;g.lineWidth=o.thickTail?7:4.4;g.beginPath();g.moveTo(-24,-34);g.quadraticCurveTo(-40,-38+tail,-38,tl+tail*.6);g.stroke();
  if(o.mane||hoofed){g.fillStyle=dk;ell(g,-38,tl+tail*.6-2,3.4,5);g.fill();}
  // body: rump, back, chest and belly
  g.fillStyle=vgrad(g,-44,-14,lt,sh);g.beginPath();
  g.moveTo(-27,-29+br*.2);g.bezierCurveTo(-28,-42,-14,-44,-2,-41+br*.3);g.bezierCurveTo(10,-39,20,-46,26,-38);g.bezierCurveTo(30,-30,26,-18,18,-16);
  g.bezierCurveTo(8,-14,-6,-15,-16,-16);g.bezierCurveTo(-24,-17,-28,-22,-27,-29+br*.2);g.closePath();g.fill();
  g.fillStyle=bel;g.beginPath();g.moveTo(-14,-17);g.bezierCurveTo(-4,-20,10,-20,20,-18);g.bezierCurveTo(14,-15,0,-14,-14,-17);g.fill();
  g.fillStyle=rgba(dk,.55);g.beginPath();g.moveTo(-22,-38);g.bezierCurveTo(-12,-44,4,-42,14,-41);g.bezierCurveTo(4,-38,-10,-38,-22,-36);g.fill();       // dark saddle along the back
  // haunch and shoulder muscles
  g.fillStyle=rgba('#000000',.1);ell(g,-17,-27,9,10);g.fill();ell(g,14,-28,7,9);g.fill();
  g.fillStyle=rgba('#ffffff',.12);ell(g,-18,-33,6,4);g.fill();ell(g,13,-35,5,3.4);g.fill();
  // fur strokes
  g.strokeStyle=rgba(dk,.45);g.lineWidth=.9;g.beginPath();for(let i=0;i<9;i++){const x=-22+i*5.2,y=-39+Math.abs(i-4)*.4;g.moveTo(x,y);g.lineTo(x-2.4,y+3.4);}g.stroke();
  if(o.spots){const sc=p.spot||dk;const SP=[[-21,-31],[-15,-36],[-9,-29],[-3,-35],[3,-27],[8,-34],[-17,-24],[-6,-22],[13,-28],[-12,-39],[1,-38],[17,-35]];
    for(const [sx,sy] of SP){g.strokeStyle=sc;g.lineWidth=1.3;g.beginPath();g.arc(sx,sy,2.3,.4,TAU-.6);g.stroke();g.fillStyle=rgba(sc,.35);circ(g,sx,sy,1.2);}}
  if(o.frost){g.fillStyle='rgba(235,248,255,.9)';for(let i=0;i<7;i++){const x=-22+i*6.5;poly(g,[x-3,-40,x,-50-(i%2)*4,x+3,-40]);}g.fillStyle='rgba(255,255,255,.6)';for(let i=0;i<7;i++){const x=-22+i*6.5;poly(g,[x-.6,-41,x,-48-(i%2)*4,x+1.2,-41]);}}
  // near legs
  beastLeg(g,-19,-22,23,-.04+sw,body,dk,true);beastLeg(g,17,-22,23,.04-sw,body,dk,false);
  // neck
  g.fillStyle=vgrad(g,-56,-24,lt,body);g.beginPath();g.moveTo(14,-40);g.bezierCurveTo(18,-50,26,-54,32,-52);g.lineTo(36,-38);g.bezierCurveTo(32,-30,26,-26,20,-24);g.closePath();g.fill();
  if(o.bigMane){const mc=p.mane||dk;for(let r=0;r<2;r++){g.fillStyle=r?shade(mc,.12):shade(mc,-.15);for(let i=0;i<14;i++){const a=-2.9+i*.36,rad=r?13:17;g.save();g.translate(32+Math.cos(a)*rad*.8,-46+Math.sin(a)*rad);g.rotate(a);ell(g,0,0,r?6:8,3.6);g.fill();g.restore();}}}
  else if(o.mane){g.fillStyle=p.mane||dk;for(let i=0;i<9;i++){const a=-2.2+i*.38;ell(g,26+Math.cos(a)*11,-42+Math.sin(a)*12,6,4.4);g.fill();}g.fillStyle=shade(p.mane||dk,-.2);for(let i=0;i<6;i++){const a=-1.8+i*.42;ell(g,27+Math.cos(a)*7,-41+Math.sin(a)*8,4,3);g.fill();}}
  // head: skull, snout, jaw
  g.fillStyle=vgrad(g,-58,-32,lt,body);g.beginPath();g.moveTo(26,-50);g.bezierCurveTo(30,-58,40,-58,43,-50);g.lineTo(52,-45);g.bezierCurveTo(54,-42,53,-38,50,-37);g.lineTo(40,-35);g.bezierCurveTo(32,-34,26,-40,26,-50);g.closePath();g.fill();
  g.fillStyle=bel;g.beginPath();g.moveTo(40,-37);g.lineTo(50,-37.5);g.bezierCurveTo(48,-33,42,-32,38,-34);g.closePath();g.fill();      // lower jaw
  g.fillStyle=shade(dk,-.3);ell(g,52,-43.4,2.2,1.7);g.fill();                                                                   // nose
  g.strokeStyle=rgba('#1c120a',.7);g.lineWidth=.9;g.beginPath();g.moveTo(51.5,-41);g.quadraticCurveTo(46,-38.6,41,-38.4);g.stroke();     // mouth line
  if(!hoofed){g.fillStyle='#fff8ea';poly(g,[44,-38.6,45.4,-38.6,44.8,-35.8]);poly(g,[48,-39,49.2,-39,48.7,-36.6]);}
  eyeDraw(g,38.5,-48,2.3,p.eye||'#ffcc33',.6);
  g.strokeStyle=rgba(dk,.8);g.lineWidth=1.2;g.beginPath();g.moveTo(35.5,-51.4);g.lineTo(41.5,-50.6);g.stroke();                   // brow
  // ears
  const ear=(x,c)=>{if(o.tufts){g.fillStyle=c;poly(g,[x-3,-54,x-1,-67,x+4,-54]);g.fillStyle=rgba('#e9a0a0',.55);poly(g,[x-1.4,-55,x-.8,-63,x+2,-55]);g.fillStyle='#1c120a';poly(g,[x-2.6,-65,x-1.6,-72,x+.2,-65]);return;}
    g.fillStyle=c;poly(g,[x-3,-54,x-1,-64,x+4,-54]);g.fillStyle=rgba('#e9a0a0',.6);poly(g,[x-1.4,-55,x-.6,-61,x+2,-55]);};
  if(o.horns==='antler'){const ac=p.horn||dk;g.strokeStyle=ac;g.lineCap='round';
    const antler=(x0,s,lw)=>{g.lineWidth=lw;g.beginPath();g.moveTo(x0,-55);g.quadraticCurveTo(x0-4*s,-70,x0-10*s,-88);g.moveTo(x0-2*s,-64);g.lineTo(x0-12*s,-70);g.moveTo(x0-5*s,-74);g.lineTo(x0+2*s,-84);g.moveTo(x0-7*s,-80);g.lineTo(x0-16*s,-86);g.moveTo(x0-9*s,-86);g.lineTo(x0-6*s,-96);g.stroke();};
    antler(30,1,2.6);g.globalAlpha=.85;antler(35,.8,2.2);g.globalAlpha=1;}
  if(o.horns==='oryx'){g.strokeStyle=p.horn||dk;g.lineCap='round';g.lineWidth=2.8;g.beginPath();g.moveTo(31,-55);g.quadraticCurveTo(22,-72,10,-88);g.moveTo(35,-55);g.quadraticCurveTo(28,-74,18,-90);g.stroke();
    g.strokeStyle=rgba('#000000',.25);g.lineWidth=1;g.beginPath();for(let k=0;k<6;k++){const u=k/6;g.moveTo(31-u*17-2,-57-u*26);g.lineTo(31-u*17+2,-57-u*26);}g.stroke();ear(30,body);}
  else if(o.horns==='curl'){g.strokeStyle=p.horn||dk;g.lineWidth=4.4;g.lineCap='round';g.beginPath();g.moveTo(32,-55);g.bezierCurveTo(26,-72,8,-70,8,-58);g.bezierCurveTo(8,-50,18,-50,18,-56);g.stroke();
    g.strokeStyle=rgba('#000000',.25);g.lineWidth=1;g.beginPath();for(let k=0;k<7;k++){const a=-1.1-k*.36;g.moveTo(20+Math.cos(a)*10,-60+Math.sin(a)*8);g.lineTo(20+Math.cos(a)*13,-60+Math.sin(a)*10.5);}g.stroke();ear(28,body);}
  else if(o.horns==='spike'){g.fillStyle=p.horn||dk;poly(g,[29,-54,24,-72,33,-55]);poly(g,[35,-54,38,-70,39,-53]);g.fillStyle=rgba('#ffffff',.25);poly(g,[29.5,-55,26,-68,30,-55]);ear(26,body);}
  else{ear(30,body);ear(35,shade(body,-.1));}
}

/* =========================================================
   FLYERS: owls, hawks, herons, bats
   ========================================================= */
MONSTER_ART.flyer=function(g,t,p,o){
  const y=-48+Math.sin(t*3.4)*5,w=Math.sin(t*12),wing=p.wing||p.body,bat=o.bat;
  const drawWing=(s,far)=>{
    g.save();g.translate(4*s,y-3);g.scale(s*.82,.82);g.rotate(-.12+w*.34);
    const c=far?shade(wing,-.25):wing;
    if(bat){g.fillStyle=c;g.beginPath();g.moveTo(0,0);g.lineTo(14,-14);g.lineTo(36,-10);g.quadraticCurveTo(30,-4,32,4);g.quadraticCurveTo(24,0,22,8);g.quadraticCurveTo(14,2,10,10);g.quadraticCurveTo(6,4,0,6);g.closePath();g.fill();
      g.strokeStyle=shade(wing,-.45);g.lineWidth=1.2;g.beginPath();g.moveTo(0,0);g.lineTo(14,-14);g.lineTo(36,-10);g.moveTo(14,-14);g.lineTo(32,4);g.moveTo(14,-14);g.lineTo(22,8);g.moveTo(14,-14);g.lineTo(10,10);g.stroke();g.restore();return;}
    // primaries (long tip feathers), secondaries, then coverts on top
    for(let i=0;i<6;i++){const a=-.55+i*.2;g.fillStyle=i%2?shade(c,-.12):c;g.save();g.translate(18+i*2.4,-6+i*1.2);g.rotate(a);ell(g,10,0,13-i*.6,3.2);g.fill();g.restore();}
    g.fillStyle=shade(c,.08);g.beginPath();g.moveTo(0,-4);g.quadraticCurveTo(14,-14,26,-8);g.quadraticCurveTo(26,2,18,6);g.quadraticCurveTo(8,6,0,6);g.closePath();g.fill();
    g.fillStyle=shade(c,.2);for(let i=0;i<5;i++){ell(g,6+i*4.4,-4+i*.6,4,2.4);g.fill();}
    g.strokeStyle=rgba('#000000',.18);g.lineWidth=.7;g.beginPath();for(let i=0;i<5;i++){g.moveTo(10+i*4,0);g.lineTo(13+i*4,5);}g.stroke();
    g.restore();
  };
  drawWing(-1,true);
  // tail fan
  g.fillStyle=shade(p.dark||p.body,0);for(let i=-2;i<=2;i++){g.save();g.translate(-2,y+12);g.rotate(Math.PI/2+.16*i+.25);ell(g,8,0,9,2.6);g.fill();g.restore();}
  // body
  g.fillStyle=vgrad(g,y-14,y+16,shade(p.body,.15),shade(p.body,-.2));ell(g,0,y,11,14.5);g.fill();
  g.fillStyle=p.belly||shade(p.body,.4);ell(g,2,y+4,7,9);g.fill();
  g.strokeStyle=rgba(p.dark||'#000000',.35);g.lineWidth=.8;g.beginPath();for(let r=0;r<3;r++)for(let i=0;i<3;i++){const xx=-2+i*3.2,yy=y+r*4;g.moveTo(xx-1.2,yy);g.quadraticCurveTo(xx,yy+1.5,xx+1.2,yy);}g.stroke();
  // talons
  g.strokeStyle=p.beak||'#e9a23a';g.lineWidth=1.6;g.lineCap='round';g.beginPath();for(const fx of [-3,4]){g.moveTo(fx,y+13);g.lineTo(fx,y+19);g.moveTo(fx,y+19);g.lineTo(fx-2.4,y+21.6);g.moveTo(fx,y+19);g.lineTo(fx+2.6,y+21.4);}g.stroke();
  // head
  if(o.owl){
    g.fillStyle=p.body;poly(g,[-9,y-10,-7,y-22,-2,y-13]);poly(g,[9,y-10,7,y-22,2,y-13]);
    g.fillStyle=shade(p.belly||p.body,.2);ell(g,-4,y-5,6,5.6);g.fill();ell(g,5,y-5,6,5.6);g.fill();
    eyeDraw(g,-4,y-5,3.2,p.eye||'#ffcc33',.2);eyeDraw(g,5,y-5,3.2,p.eye||'#ffcc33',.2);
    g.fillStyle=p.beak||'#e9a23a';poly(g,[-.6,y-2,2,y-2,.7,y+3]);
  }else if(bat){
    g.fillStyle=p.body;poly(g,[-5,y-10,-6,y-20,-1,y-12]);poly(g,[5,y-10,6,y-20,1,y-12]);g.fillStyle=rgba('#e9a0a0',.5);poly(g,[-4.4,y-11,-5,y-17,-2,y-12]);
    eyeDraw(g,-2.6,y-5,2,p.eye||'#ff5a3a',.3);eyeDraw(g,3.4,y-5,2,p.eye||'#ff5a3a',.3);
    g.fillStyle='#fff';poly(g,[-1.4,y,-.4,y,-.9,y+2.6]);poly(g,[1.2,y,2.2,y,1.7,y+2.6]);
  }else{
    g.fillStyle=vgrad(g,y-18,y-2,shade(p.body,.2),p.body);ell(g,4,y-9,8,7);g.fill();
    eyeDraw(g,7,y-10,2.2,p.eye||'#ffcc33',.7);
    g.strokeStyle=rgba(p.dark||'#000000',.8);g.lineWidth=1.2;g.beginPath();g.moveTo(4,y-13);g.lineTo(10,y-12);g.stroke();
    g.fillStyle=p.beak||'#e9a23a';g.beginPath();g.moveTo(10,y-9);g.quadraticCurveTo(17,y-9,19,y-5);g.quadraticCurveTo(15,y-6,10,y-6);g.closePath();g.fill();
    g.fillStyle=shade(p.beak||'#e9a23a',-.25);g.beginPath();g.moveTo(10,y-6);g.quadraticCurveTo(14,y-5,16,y-4.4);g.lineTo(10,y-4.6);g.closePath();g.fill();
  }
  drawWing(1,false);
};

/* =========================================================
   SPIRITS: will-o'-wisps, jinn sparks, ghost lights
   ========================================================= */
MONSTER_ART.spirit=function(g,t,p){
  const y=-44+Math.sin(t*2.6)*5,pu=.75+.25*Math.sin(t*9),core=`rgb(${p.core})`;
  glow(g,0,y,40,p.glow,.55*pu);
  // flowing tail of flame
  for(let layer=0;layer<2;layer++){
    g.fillStyle=layer?`rgba(${p.core},.75)`:`rgba(${p.glow},.7)`;const s=layer?.65:1;
    g.beginPath();g.moveTo(-9*s,y-4);
    for(let i=0;i<=6;i++){const k=i/6;g.lineTo(-10*s-k*28*s,y+2+Math.sin(t*5+i*1.2)*6*s*(.4+k)-k*4);}
    for(let i=6;i>=0;i--){const k=i/6;g.lineTo(-10*s-k*26*s,y+8*s+Math.sin(t*5+i*1.2+1)*5*s*(.4+k)+k*2);}
    g.lineTo(-6*s,y+8*s);g.closePath();g.fill();
  }
  // hooded flame body
  g.fillStyle=`rgba(${p.glow},.9)`;g.beginPath();g.moveTo(0,y-20-Math.sin(t*7)*2);g.bezierCurveTo(12,y-12,14,y+4,8,y+11);g.bezierCurveTo(2,y+14,-6,y+14,-10,y+8);g.bezierCurveTo(-14,y,-8,y-12,0,y-20-Math.sin(t*7)*2);g.fill();
  const gr=g.createRadialGradient(1,y,0,1,y,12);gr.addColorStop(0,'rgba(255,255,255,.95)');gr.addColorStop(.5,`rgba(${p.core},.95)`);gr.addColorStop(1,`rgba(${p.core},0)`);g.fillStyle=gr;
  g.beginPath();g.moveTo(1,y-15);g.bezierCurveTo(9,y-8,10,y+4,5,y+9);g.bezierCurveTo(0,y+11,-5,y+10,-7,y+5);g.bezierCurveTo(-9,y-2,-5,y-9,1,y-15);g.fill();
  // face: slanted glowing eyes and a small mouth
  g.fillStyle=p.eye||'#1c120a';g.beginPath();g.ellipse(-2.4,y-1,1.8,2.8,-.3,0,TAU);g.fill();g.beginPath();g.ellipse(4,y-1,1.8,2.8,.3,0,TAU);g.fill();
  g.fillStyle='rgba(255,255,255,.9)';circ(g,-2.8,y-2.2,.6);circ(g,3.6,y-2.2,.6);
  g.strokeStyle=p.eye||'#1c120a';g.lineWidth=.9;g.beginPath();g.arc(1,y+4,2,.2,Math.PI-.2);g.stroke();
  // orbiting motes
  for(let i=0;i<5;i++){const a=t*1.8+i*TAU/5,r=16+Math.sin(t*2+i)*2;g.fillStyle=`rgba(${p.core},${.6+.4*Math.sin(t*4+i)})`;circ(g,Math.cos(a)*r,y+Math.sin(a)*r*.45,1.4);}
};

/* =========================================================
   ELEMENTALS: rock, ice, coral and obsidian giants
   ========================================================= */
MONSTER_ART.elemental=function(g,t,p,o){
  g.save();g.scale(.86,.86);
  const b=Math.sin(t*1.8)*1.2,lt=p.light||shade(p.body,.3),dk=p.dark||shade(p.body,-.35),gl=.55+.45*Math.sin(t*4);
  const facet=(pts,c)=>{g.fillStyle=c;poly(g,pts);};
  // legs: stacked stones
  for(const lx of [-11,10]){facet([lx-8,0,lx-7,-10,lx+7,-11,lx+8,0],dk);facet([lx-6,-10,lx-5,-19,lx+6,-20,lx+7,-10],shade(p.body,-.15));g.fillStyle=rgba(lt,.4);poly(g,[lx-5,-19,lx+6,-20,lx+3,-16,lx-4,-16]);}
  // torso: big faceted boulder
  facet([-24,-16+b,-20,-48+b,-4,-60+b,16,-54+b,26,-30+b,20,-12+b,-8,-10+b],p.body);
  facet([-20,-48+b,-4,-60+b,4,-44+b,-10,-34+b],lt);
  facet([4,-44+b,16,-54+b,26,-30+b,12,-26+b],shade(p.body,-.12));
  facet([-24,-16+b,-10,-34+b,4,-44+b,12,-26+b,20,-12+b,-8,-10+b],shade(p.body,-.05));
  facet([-8,-10+b,20,-12+b,12,-26+b,-2,-22+b],dk);
  // glowing cracks
  g.strokeStyle=`rgba(${p.eyeGlow},${.55*gl+.2})`;g.lineWidth=1.4;g.lineCap='round';g.beginPath();g.moveTo(-6,-14+b);g.lineTo(-2,-24+b);g.lineTo(-8,-32+b);g.moveTo(10,-18+b);g.lineTo(14,-30+b);g.lineTo(10,-38+b);g.stroke();
  glow(g,2,-30+b,16,p.eyeGlow,.25*gl);
  // arms: shoulder rock, forearm, fist
  const arm=(s,ph)=>{const sw=Math.sin(t*1.8+ph)*.08;g.save();g.translate(s*22,-44+b);g.rotate(sw*s);
    facet([-s*2,-6,s*12,-8,s*14,6,0,8],shade(p.body,-.08));facet([s*4,6,s*14,4,s*15,18,s*5,20],p.body);
    facet([s*2,20,s*16,18,s*18,30,s*3,32],dk);g.fillStyle=rgba(lt,.45);poly(g,[s*3,20,s*15,18,s*13,23,s*4,24]);g.restore();};
  arm(-1,0);arm(1,1.4);
  // head stone with glowing eyes
  facet([-6,-58+b,-2,-68+b,10,-70+b,14,-60+b,8,-54+b],shade(p.body,.05));facet([-2,-68+b,10,-70+b,6,-63+b],lt);
  g.fillStyle=`rgba(${p.eyeGlow},${gl})`;ell(g,2,-62+b,2.2,1.4);g.fill();ell(g,9,-62+b,2.2,1.4);g.fill();glow(g,5.5,-62+b,8,p.eyeGlow,.5*gl);
  if(o.crystals){const cr=p.crystal||lt;
    const cluster=(x,y,s)=>{[[-4,2,.8],[0,0,1.1],[4,2,.7]].forEach(([dx,dy,k])=>{const h=14*s*k;g.fillStyle=cr;poly(g,[x+dx-2.6*s,y+dy+b,x+dx,y+dy-h+b,x+dx+2.6*s,y+dy+b]);g.fillStyle='rgba(255,255,255,.45)';poly(g,[x+dx-.6*s,y+dy-1+b,x+dx,y+dy-h+2+b,x+dx+1.2*s,y+dy-1+b]);});glow(g,x,y-6+b,10*s,'255,255,255',.12);};
    cluster(-14,-48,1);cluster(14,-50,.9);cluster(-24,-40,.7);}
  // a few floating pebbles
  for(let i=0;i<3;i++){const a=t*1.2+i*2.1,px=Math.cos(a)*30,py=-36+Math.sin(a*1.3)*8;g.fillStyle=i%2?dk:p.body;poly(g,[px-2,py,px,py-2.4,px+2.4,py-.4,px+.6,py+2]);}
  g.restore();
};

/* =========================================================
   WARRIORS: pirates, bandits, gladiators, soldiers, knights
   ========================================================= */
MONSTER_ART.warrior=function(g,t,p){
  const b=Math.sin(t*2.2)*.8,skin=p.skin||'#b97d52',dk=p.dark||'#2a1c12',body=p.body,trim=p.trim||'#c9a046';
  // back leg, front leg with boots
  const leg=(x,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(x-3.4,-22);g.lineTo(x-3,-6);g.lineTo(x+3,-6);g.lineTo(x+3.6,-22);g.closePath();g.fill();
    g.fillStyle=shade(dk,-.3);g.beginPath();g.moveTo(x-3.4,-8);g.lineTo(x-3.6,0);g.lineTo(x+6,0);g.quadraticCurveTo(x+6,-3,x+3.4,-4);g.lineTo(x+3.2,-8);g.closePath();g.fill();};
  leg(-4,shade(dk,-.15));leg(4,dk);
  // shield arm (behind) holding a round shield
  g.fillStyle=shade(body,-.25);rr(g,-14,-44+b,6,16,3);g.fill();
  const sx=-15,sy=-30+b;g.fillStyle=shade(p.shield||trim,-.25);ell(g,sx,sy,9,12.6);g.fill();g.fillStyle=p.shield||trim;ell(g,sx+.6,sy,8,11.4);g.fill();
  g.strokeStyle=trim;g.lineWidth=1.4;ell(g,sx+.6,sy,6,9);g.stroke();g.fillStyle=shade(trim,.25);circ(g,sx+.6,sy,2.4);g.fillStyle='rgba(255,255,255,.3)';ell(g,sx-2,sy-5,2.4,3.6);g.fill();
  // tunic with folds, belt and trim
  g.fillStyle=vgrad(g,-48+b,-18,shade(body,.12),shade(body,-.15));g.beginPath();g.moveTo(-10,-46+b);g.lineTo(10,-46+b);g.lineTo(12,-30+b);g.lineTo(13,-18);g.lineTo(-12,-18);g.lineTo(-11,-30+b);g.closePath();g.fill();
  g.strokeStyle=rgba('#000000',.2);g.lineWidth=.9;g.beginPath();g.moveTo(-5,-26+b);g.lineTo(-6,-18);g.moveTo(2,-26+b);g.lineTo(2,-18);g.moveTo(8,-26+b);g.lineTo(9,-18);g.stroke();
  g.fillStyle=trim;g.fillRect(-11,-29+b,23,3.4);g.fillStyle=shade(trim,.3);g.fillRect(-1,-29.4+b,4,4.2);
  g.fillStyle=trim;poly(g,[-4,-46+b,4,-46+b,0,-38+b]);g.fillStyle=shade(body,-.2);poly(g,[-2.6,-46+b,2.6,-46+b,0,-41+b]);
  // head: neck, face, beard, wrap with a trailing end
  g.fillStyle=shade(skin,-.15);g.fillRect(-2.4,-50+b,5,5);
  g.fillStyle=skin;ell(g,1,-55+b,6.6,7.2);g.fill();
  g.fillStyle=shade(skin,-.12);ell(g,6.6,-54+b,1.6,2.2);g.fill();
  g.fillStyle='#1c120a';ell(g,4,-56+b,1,1.3);g.fill();g.strokeStyle='#1c120a';g.lineWidth=1;g.beginPath();g.moveTo(2.4,-58.6+b);g.lineTo(5.6,-58+b);g.stroke();
  g.fillStyle=p.beard||shade(dk,-.2);g.beginPath();g.moveTo(-3,-52+b);g.quadraticCurveTo(1,-45+b,6.6,-51+b);g.quadraticCurveTo(3,-49+b,-3,-52+b);g.fill();
  g.fillStyle=p.head;g.beginPath();g.moveTo(-6,-56+b);g.quadraticCurveTo(-6,-65+b,1,-65+b);g.quadraticCurveTo(8,-65+b,8,-58+b);g.lineTo(6,-59+b);g.quadraticCurveTo(1,-61+b,-4,-57+b);g.closePath();g.fill();
  g.fillStyle=shade(p.head,-.2);g.beginPath();g.moveTo(-5,-58+b);g.quadraticCurveTo(-12,-54+b+Math.sin(t*3)*1.5,-14,-46+b);g.lineTo(-10,-47+b);g.quadraticCurveTo(-9,-53+b,-4,-55+b);g.closePath();g.fill();
  g.strokeStyle=rgba('#ffffff',.25);g.lineWidth=.9;g.beginPath();g.moveTo(-4,-61+b);g.quadraticCurveTo(1,-63.4+b,6,-61+b);g.stroke();
  // sword arm in front: upper arm, forearm, hand, then the sword
  g.fillStyle=shade(body,.05);rr(g,7,-45+b,6,13,3);g.fill();g.fillStyle=skin;rr(g,9,-34+b,5,8,2.4);g.fill();circ(g,12,-27+b,2.8);
  g.save();g.translate(12,-27+b);g.rotate(-.75+Math.sin(t*2.2)*.04);
  g.fillStyle=shade(p.weapon||'#c9d1d6',-.2);g.beginPath();g.moveTo(-1.6,-4);g.lineTo(-1.2,-30);g.lineTo(0,-34);g.lineTo(1.4,-30);g.lineTo(1.6,-4);g.closePath();g.fill();
  g.fillStyle=p.weapon||'#c9d1d6';g.beginPath();g.moveTo(0,-4);g.lineTo(0,-33);g.lineTo(1.4,-30);g.lineTo(1.6,-4);g.closePath();g.fill();
  g.fillStyle=trim;g.fillRect(-4.4,-5,8.8,2.2);g.fillStyle=shade(dk,-.1);g.fillRect(-1.2,-3,2.4,6);g.fillStyle=trim;circ(g,0,3.6,1.6);
  g.restore();
};

/* =========================================================
   BLOBS AND CRABS
   ========================================================= */
MONSTER_ART.blob=function(g,t,p){
  const sq=Math.sin(t*3)*2,lt=p.light||shade(p.body,.35);
  g.fillStyle=vgrad(g,-38,0,shade(p.body,.15),shade(p.body,-.25));g.beginPath();g.moveTo(-26,0);g.bezierCurveTo(-30,-18,-20,-36-sq,0,-37-sq);g.bezierCurveTo(20,-36-sq,30,-18,26,0);
  for(let i=4;i>=0;i--){const x=-26+i*13;g.quadraticCurveTo(x+6,2+Math.sin(t*4+i)*1.2,x,0);}g.closePath();g.fill();
  g.fillStyle=rgba('#ffffff',.18);for(let i=0;i<5;i++){const k=(t*.4+i/5)%1;circ(g,-12+i*6,-6-k*24,1.4+i%2);}
  g.fillStyle=rgba('#ffffff',.55);ell(g,-10,-28-sq,7,3.4);g.fill();g.fillStyle=rgba('#ffffff',.85);circ(g,-14,-29-sq,1.6);
  eyeDraw(g,4,-20-sq*.5,3.6,'#ffffff',.4);eyeDraw(g,14,-19-sq*.5,3,'#ffffff',.4);
  g.strokeStyle=shade(p.dark||p.body,-.3);g.lineWidth=1.2;g.beginPath();g.arc(9,-12-sq*.4,3,.2,Math.PI-.2);g.stroke();
  g.fillStyle=p.dark||shade(p.body,-.3);for(let i=0;i<3;i++){const k=(t*.6+i/3)%1;ell(g,-16+i*15,1+k*3,2*(1-k),3*(1-k));g.fill();}
};
MONSTER_ART.crab=function(g,t,p){
  const c=Math.sin(t*4),lt=p.light||shade(p.body,.3),dk=p.dark||shade(p.body,-.35);
  g.strokeStyle=dk;g.lineCap='round';
  for(let i=0;i<3;i++)for(const s of [-1,1]){const lx=s*8+i*s*2,k=Math.sin(t*6+i+s)*1.2;g.lineWidth=2.6;g.beginPath();g.moveTo(lx,-12);g.lineTo(s*(18+i*4),-16-i+k);g.lineTo(s*(24+i*4),-1);g.stroke();}
  g.fillStyle=vgrad(g,-26,-4,shade(p.body,.12),shade(p.body,-.2));g.beginPath();g.moveTo(-20,-12);g.bezierCurveTo(-20,-24,-8,-27,0,-27);g.bezierCurveTo(8,-27,20,-24,20,-12);g.bezierCurveTo(14,-6,-14,-6,-20,-12);g.fill();
  g.strokeStyle=rgba(dk,.6);g.lineWidth=1;g.beginPath();g.moveTo(-12,-24);g.quadraticCurveTo(0,-18,12,-24);g.moveTo(-16,-17);g.quadraticCurveTo(0,-12,16,-17);g.stroke();
  g.fillStyle=rgba(lt,.6);ell(g,-5,-22,7,3);g.fill();g.fillStyle=dk;for(let i=0;i<5;i++)circ(g,-10+i*5,-19.5,.9);
  const claw=(x,y,s,open)=>{g.save();g.translate(x,y);g.rotate(-.5+open*.15);g.fillStyle=p.body;ell(g,0,0,9*s,6*s);g.fill();g.fillStyle=lt;ell(g,-2*s,-2*s,4*s,2*s);g.fill();
    g.fillStyle=dk;g.beginPath();g.moveTo(5*s,-3*s);g.quadraticCurveTo(16*s,-10*s-open*3,14*s,-2*s);g.lineTo(7*s,0);g.closePath();g.fill();
    g.beginPath();g.moveTo(5*s,2*s);g.quadraticCurveTo(14*s,6*s+open*2,13*s,1*s);g.lineTo(7*s,0);g.closePath();g.fill();g.restore();};
  claw(-24,-22,.8,-c);claw(25,-26,1,c);
  g.strokeStyle=dk;g.lineWidth=1.4;g.beginPath();g.moveTo(5,-26);g.lineTo(5,-32);g.moveTo(11,-25);g.lineTo(12,-31);g.stroke();
  eyeDraw(g,5,-33,1.9,'#1c120a',.3);eyeDraw(g,12,-32,1.9,'#1c120a',.3);
};

/* ---------- the first creatures of the valley move onto the new body plans ---------- */
Object.assign(ENEMIES.wolf,{art:'beast',pal:{body:'#8e8a86',dark:'#4f4a46',belly:'#d9d4cc',eye:'#ffcc33'},opt:{}});
Object.assign(ENEMIES.bat,{art:'flyer',pal:{body:'#4a2a5a',wing:'#5a3a6e',dark:'#2a1834',belly:'#7a5a8a',eye:'#ff5a3a'},opt:{bat:true,scale:.8}});
Object.assign(ENEMIES.wisp,{art:'spirit',pal:{core:'255,250,215',glow:'210,255,150',eye:'#3a4a1a'},opt:{scale:.8}});
