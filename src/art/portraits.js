// صور الشخصيات في الحوار بأسلوب الرسوم اليابانية: خط حبر داكن، عيون كبيرة بلمعتين، خدود محمرّة بخطوط رفيعة،
// وشيلة أو مصر أو كمة بثنياتها، وخلفها سماء دافئة فيها قرص الشمس (أو القمر في الليل). كل شخصية تُرسم من ألوانها هي
'use strict';

const INK='#2a1810';
function pHex(c){c=String(c||'#888888');if(c[0]!=='#')return [136,136,136];if(c.length===4)c='#'+c[1]+c[1]+c[2]+c[2]+c[3]+c[3];const n=parseInt(c.slice(1,7),16);return [n>>16&255,n>>8&255,n&255];}
const pTone=(c,k)=>{const [r,g,b]=pHex(c),f=v=>Math.round(Math.max(0,Math.min(255,k<0?v*(1+k):v+(255-v)*k)));return `rgb(${f(r)},${f(g)},${f(b)})`;};
const pMix=(a,b,k)=>{const A=pHex(a),B=pHex(b);return `rgb(${A.map((v,i)=>Math.round(v+(B[i]-v)*k)).join(',')})`;};

/* the sky behind: warm by day, rose at sunset, deep blue with a moon at night, lamplight indoors */
function pSky(g){
  const n=typeof nightAmount==='function'?nightAmount():0,du=typeof duskAmount==='function'?duskAmount():0,inside=typeof scene!=='undefined'&&scene&&scene.interior;
  let top='#f6d58f',bot='#e8a64e',disc='rgba(255,246,222,.75)';
  if(inside){top='#e8b878';bot='#9a6234';disc='rgba(255,226,170,.45)';}
  else if(n>.55){top='#22345f';bot='#121a36';disc='rgba(236,240,255,.85)';}
  else if(du>.3){top=pMix('#f6d58f','#f4a070',du);bot=pMix('#e8a64e','#c25a7a',du);}
  const gr=g.createLinearGradient(0,0,0,100);gr.addColorStop(0,top);gr.addColorStop(1,bot);g.fillStyle=gr;g.fillRect(0,0,100,100);
  // soft streaks of cloud, then the disc
  g.globalAlpha=n>.55?.12:.22;g.fillStyle='#fff6e0';for(let i=0;i<4;i++){g.beginPath();g.ellipse(62+i*9,18+i*13,26,2.2,-.05,0,TAU);g.fill();}g.globalAlpha=1;
  g.fillStyle=disc;g.beginPath();g.arc(20,24,17,0,TAU);g.fill();
  if(n>.55){g.fillStyle='#1d2b52';g.beginPath();g.arc(26,20,15,0,TAU);g.fill();g.fillStyle='#fff';for(const [x,y] of [[70,10],[84,22],[60,28],[90,8],[46,14]]){g.globalAlpha=.8;g.fillRect(x,y,.9,.9);}g.globalAlpha=1;}
}
const pInk=(g,w=1.5)=>{g.strokeStyle=INK;g.lineWidth=w;g.lineJoin='round';g.lineCap='round';g.stroke();};
const pPath=(g,f)=>{g.beginPath();f(g);g.closePath();};

/* the face: oval with a soft chin; children rounder, men a little longer */
function pFaceShape(g,L){
  const ch=L.child,m=L.g!=='f',chin=ch?73:m?78:76,w=ch?20:m?19:18;
  g.moveTo(50-w,44);g.bezierCurveTo(50-w,29,50+w,29,50+w,44);g.bezierCurveTo(50+w+.5,58,50+w*.66,chin-6,50,chin);g.bezierCurveTo(50-w*.66,chin-6,50-w-.5,58,50-w,44);
}
function pEyes(g,L){
  const f=L.g==='f',old=L.age==='old',ch=L.child,rx=old?4.4:ch?6.2:f?5.8:5.2,ry=old?3.4:ch?7.2:f?6.6:5.8,y=old?53:52;
  for(const s of [-1,1]){const x=50+s*9.4;
    // the white, then the iris in two browns, the pupil and two highlights
    g.save();pPath(g,c=>c.ellipse(x,y,rx,ry,0,0,TAU));g.fillStyle='#fffaf0';g.fill();g.clip();
    const ir=g.createLinearGradient(0,y-ry,0,y+ry);ir.addColorStop(0,'#2a140a');ir.addColorStop(.55,'#6b3a1e');ir.addColorStop(1,'#a8683a');
    g.fillStyle=ir;g.beginPath();g.ellipse(x+s*.3,y+.6,rx*.74,ry*.86,0,0,TAU);g.fill();
    g.fillStyle='#1a0c06';g.beginPath();g.ellipse(x+s*.3,y+.8,rx*.32,ry*.38,0,0,TAU);g.fill();
    g.strokeStyle='rgba(40,20,8,.4)';g.lineWidth=.5;for(let i=0;i<5;i++){const a=-.4+i*.28;g.beginPath();g.moveTo(x+s*.3+Math.cos(a+1.2)*rx*.36,y+.8+Math.sin(a+1.2)*ry*.4);g.lineTo(x+s*.3+Math.cos(a+1.2)*rx*.7,y+.8+Math.sin(a+1.2)*ry*.8);g.stroke();}
    g.fillStyle='#fff';g.beginPath();g.arc(x-1.5,y-ry*.36,rx*.3,0,TAU);g.fill();g.beginPath();g.arc(x+1.3,y+ry*.28,rx*.12,0,TAU);g.fill();
    if(old){g.fillStyle=pTone(L.skin||'#d9a67c',-.08);g.fillRect(x-rx-1,y-ry-1,rx*2+2,ry*.9);}
    g.restore();
    // the lash line: heavy on top with a flick at the outer corner, light below
    g.beginPath();g.moveTo(x-s*(rx+.6),y+(old?-.2:.6));g.quadraticCurveTo(x,y-ry-(old?-.6:1.6),x+s*(rx+1.2),y-(old?.6:1.2));
    if(f&&!old){g.lineTo(x+s*(rx+3),y-2.6);}g.strokeStyle=INK;g.lineWidth=f?2:1.7;g.lineCap='round';g.stroke();
    if(f&&!old)for(let i=0;i<3;i++){g.beginPath();g.moveTo(x+s*(rx*.2+i*1.6),y-ry+.2);g.lineTo(x+s*(rx*.3+i*1.9),y-ry-1.8);g.lineWidth=.8;g.stroke();}
    g.beginPath();g.moveTo(x-s*(rx*.6),y+ry*.95);g.quadraticCurveTo(x,y+ry+1,x+s*(rx*.8),y+ry*.7);g.lineWidth=.6;g.strokeStyle='rgba(42,24,16,.7)';g.stroke();
    if(old){g.beginPath();g.moveTo(x-s*3,y+ry+2.4);g.quadraticCurveTo(x,y+ry+3.4,x+s*3.5,y+ry+2);g.lineWidth=.5;g.stroke();}
    // brows
    g.beginPath();g.moveTo(x-s*5.6,y-ry-3.2+(old?1:0));g.quadraticCurveTo(x-s*.5,y-ry-6.2,x+s*5.4,y-ry-4.4);
    g.strokeStyle=old&&L.beard?pTone(L.beard,-.25):INK;g.lineWidth=L.g==='f'?1.3:2.2;g.stroke();
  }
}
function pNoseMouth(g,L){
  const f=L.g==='f',sk=L.skin||'#d9a67c';
  // a small nose: a shaded side and a short ink line
  g.fillStyle=pTone(sk,-.16);g.beginPath();g.moveTo(51,56);g.quadraticCurveTo(53.4,61,51.6,63.4);g.lineTo(50,63);g.closePath();g.fill();
  g.beginPath();g.moveTo(50.6,57);g.quadraticCurveTo(52.6,61.4,50.8,63.2);g.quadraticCurveTo(49.4,63.8,48.4,62.8);g.strokeStyle=INK;g.lineWidth=.9;g.stroke();
  if(L.beard&&!L.child)return;
  // a warm smile, lips tinted for women and girls
  if(f){g.fillStyle='rgba(214,110,104,.55)';g.beginPath();g.moveTo(45,68.2);g.quadraticCurveTo(50,71.4,55,68.2);g.quadraticCurveTo(50,72.8,45,68.2);g.fill();}
  g.beginPath();g.moveTo(44.4,67.6);g.quadraticCurveTo(50,71.6,55.6,67.6);g.strokeStyle=INK;g.lineWidth=1.2;g.stroke();
  g.beginPath();g.moveTo(43.8,67.8);g.lineTo(44.6,66.6);g.moveTo(56.2,67.8);g.lineTo(55.4,66.6);g.lineWidth=.8;g.stroke();
}
function pBlush(g){
  for(const s of [-1,1]){const x=50+s*11.4,y=61.6;const gr=g.createRadialGradient(x,y,0,x,y,5.4);gr.addColorStop(0,'rgba(232,110,110,.42)');gr.addColorStop(1,'rgba(232,110,110,0)');g.fillStyle=gr;g.beginPath();g.ellipse(x,y,5.6,3.4,0,0,TAU);g.fill();
    g.strokeStyle='rgba(176,70,64,.55)';g.lineWidth=.55;for(let i=0;i<3;i++){g.beginPath();g.moveTo(x-2.6+i*1.8,y+1.2);g.lineTo(x-1.4+i*1.8,y-1.2);g.stroke();}}
}
/* a beard and moustache, inked, with a few strands */
function pBeard(g,L){
  const c=L.beard,dk=pTone(c,-.3);
  pPath(g,p=>{p.moveTo(31.4,52);p.bezierCurveTo(32,70,42,81,50,82.6);p.bezierCurveTo(58,81,68,70,68.6,52);p.bezierCurveTo(66,64,60,69.4,55,68.4);p.quadraticCurveTo(50,66.4,45,68.4);p.bezierCurveTo(40,69.4,34,64,31.4,52);});
  g.fillStyle=c;g.fill();pInk(g,1.3);
  g.strokeStyle=dk;g.lineWidth=.6;for(let i=0;i<7;i++){const x=38+i*4;g.beginPath();g.moveTo(x,72+Math.abs(i-3)*-1.4);g.lineTo(x+(i-3)*.4,77-Math.abs(i-3)*.8);g.stroke();}
  // moustache, then the mouth line in it
  pPath(g,p=>{p.moveTo(43,66.4);p.quadraticCurveTo(47,63.6,50,65.4);p.quadraticCurveTo(53,63.6,57,66.4);p.quadraticCurveTo(53.6,67.6,50,66.6);p.quadraticCurveTo(46.4,67.6,43,66.4);});g.fillStyle=pTone(c,-.08);g.fill();pInk(g,.9);
  g.beginPath();g.moveTo(46.4,69.4);g.quadraticCurveTo(50,71.2,53.6,69.4);g.strokeStyle=INK;g.lineWidth=1;g.stroke();
}
/* headwear */
function pMassar(g,hw){
  const [a,b,c]=[hw[0]||'#6d3b7a',hw[1]||'#e3a23c',hw[2]||'#f3ead8'];
  pPath(g,p=>{p.moveTo(27,41);p.bezierCurveTo(24,22,38,11,50,11);p.bezierCurveTo(62,11,76,22,73,41);p.bezierCurveTo(64,36,36,36,27,41);});
  g.save();g.fillStyle=a;g.fill();g.clip();
  // woven stripes and a lighter top
  g.lineWidth=3.2;for(let i=-4;i<8;i++){g.strokeStyle=i%2?b:c;g.globalAlpha=i%2?.85:.55;g.beginPath();g.moveTo(10+i*9,46);g.lineTo(34+i*9,6);g.stroke();}
  g.globalAlpha=.22;g.fillStyle='#fff';g.beginPath();g.ellipse(44,19,12,5,-.3,0,TAU);g.fill();g.globalAlpha=1;g.restore();
  pPath(g,p=>{p.moveTo(27,41);p.bezierCurveTo(24,22,38,11,50,11);p.bezierCurveTo(62,11,76,22,73,41);p.bezierCurveTo(64,36,36,36,27,41);});pInk(g,1.6);
  // the folds of the wrap: two ink curves and the band across the brow
  g.strokeStyle=INK;g.lineWidth=.9;for(const y of [24,31]){g.beginPath();g.moveTo(30,y+6);g.quadraticCurveTo(50,y-3,70,y+6);g.stroke();}
  pPath(g,p=>{p.moveTo(27,41);p.bezierCurveTo(36,35.6,64,35.6,73,41);p.lineTo(72.4,45);p.bezierCurveTo(64,40,36,40,27.6,45);});g.fillStyle=b;g.fill();pInk(g,1.2);
  pPath(g,p=>p.ellipse(68,22,4.4,5.4,.4,0,TAU));g.fillStyle=b;g.fill();pInk(g,1);
}
function pKumma(g,hw){
  const [a,b]=[hw[0]||'#f7f3ea',hw[1]||'#a9472a'];
  pPath(g,p=>{p.moveTo(30,41);p.lineTo(31.6,24);p.bezierCurveTo(38,19,62,19,68.4,24);p.lineTo(70,41);p.bezierCurveTo(60,37,40,37,30,41);});
  g.save();g.fillStyle=a;g.fill();g.clip();
  // embroidery: a band of diamonds near the brim, rows of little holes above
  g.fillStyle=b;g.fillRect(20,33,60,4.4);g.fillStyle=a;for(let x=26;x<76;x+=5){g.beginPath();g.moveTo(x,33.4);g.lineTo(x+2,35.2);g.lineTo(x,37);g.lineTo(x-2,35.2);g.fill();}
  g.fillStyle=b;for(let r=0;r<2;r++)for(let x=30+r*2.4;x<72;x+=4.8){g.beginPath();g.arc(x,27+r*3,.8,0,TAU);g.fill();}
  g.fillStyle='rgba(0,0,0,.08)';g.fillRect(60,20,20,22);g.restore();
  pPath(g,p=>{p.moveTo(30,41);p.lineTo(31.6,24);p.bezierCurveTo(38,19,62,19,68.4,24);p.lineTo(70,41);p.bezierCurveTo(60,37,40,37,30,41);});pInk(g,1.5);
  pPath(g,p=>p.ellipse(50,23.6,18.4,3.6,0,0,TAU));g.fillStyle=pTone(a,-.05);g.fill();pInk(g,1);g.fillStyle=b;g.beginPath();g.arc(50,23.6,2.2,0,TAU);g.fill();
}
/* a woman's shayla: the hood behind, the band over the brow, and the drapes crossing under the chin */
function pScarfBack(g,L){
  const c=L.scarf||'#2a2230';
  pPath(g,p=>{p.moveTo(14,100);p.bezierCurveTo(10,70,13,40,21,26);p.bezierCurveTo(30,8,70,8,79,26);p.bezierCurveTo(87,40,90,70,86,100);});
  g.fillStyle=c;g.fill();pInk(g,1.6);
  // the dark inner side of the hood, around the face
  pPath(g,p=>{p.moveTo(28,46);p.bezierCurveTo(27,26,73,26,72,46);p.bezierCurveTo(73,66,62,82,50,84);p.bezierCurveTo(38,82,27,66,28,46);});g.fillStyle=pTone(c,-.42);g.fill();
}
function pScarfFront(g,L){
  const c=L.scarf||'#2a2230',hi=pTone(c,.22),sh=L.scarfSh||pTone(c,-.25),band=L.scarfTrim||L.emb||pTone(c,.35);
  // the band across the brow, like a lighter fold of the shayla
  pPath(g,p=>{p.moveTo(29.4,40);p.bezierCurveTo(32,27,68,27,70.6,40);p.lineTo(69,43.6);p.bezierCurveTo(64,33.6,36,33.6,31,43.6);});g.fillStyle=band;g.fill();pInk(g,1.2);
  pPath(g,p=>{p.moveTo(28,36);p.bezierCurveTo(32,20,68,20,72,36);p.bezierCurveTo(66,26,34,26,28,36);});g.fillStyle=c;g.fill();pInk(g,1.1);
  // the drapes down both cheeks, crossing under the chin
  for(const s of [-1,1]){pPath(g,p=>{p.moveTo(50+s*21,42);p.bezierCurveTo(50+s*24,58,50+s*18,76,50+s*2,84);p.lineTo(50+s*6,92);p.bezierCurveTo(50+s*26,86,50+s*31,62,50+s*27,40);});
    g.fillStyle=s<0?c:sh;g.fill();pInk(g,1.2);}
  pPath(g,p=>{p.moveTo(30,80);p.quadraticCurveTo(50,92,72,78);p.lineTo(78,98);p.quadraticCurveTo(50,104,24,98);});g.fillStyle=c;g.fill();pInk(g,1.3);
  // folds: light strokes on the lit side, ink on the folds
  g.strokeStyle=hi;g.lineWidth=1.4;for(const [x0,y0,x1,y1] of [[22,52,26,78],[76,30,80,62],[34,90,62,96]]){g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo((x0+x1)/2+3,(y0+y1)/2,x1,y1);g.stroke();}
  g.strokeStyle=INK;g.lineWidth=.8;for(const [x0,y0,x1,y1] of [[18,60,20,88],[82,58,84,90],[40,88,58,92],[26,30,22,48]]){g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo((x0+x1)/2-2,(y0+y1)/2,x1,y1);g.stroke();}
  if(L.scarfDot){g.fillStyle=L.scarfDot;for(let i=0;i<9;i++){const a=-2.6+i*.65;g.beginPath();g.arc(50+Math.cos(a)*30,52+Math.sin(a)*34,1,0,TAU);g.fill();}}
}

function drawAnimePortrait(g,S,L){
  g.save();g.scale(S/100,S/100);pSky(g);
  // close on the face, as in a portrait: the shoulders run off the bottom edge
  g.translate(50,56);g.scale(1.3,1.3);g.translate(-50,-54);
  const f=L.g==='f',sk=L.skin||'#d9a67c',ch=!!L.child;
  if(ch){g.translate(50,58);g.scale(1.06,1.06);g.translate(-50,-52);}
  // shoulders and garment
  const robe=f?(L.dress||'#5a3a6e'):(L.robe||'#f3ead8');
  pPath(g,p=>{p.moveTo(6,104);p.bezierCurveTo(10,86,22,81,50,80);p.bezierCurveTo(78,81,90,86,94,104);});g.fillStyle=robe;g.fill();pInk(g,1.6);
  if(!f){g.fillStyle=pTone(robe,-.12);g.beginPath();g.moveTo(44,80);g.lineTo(50,90);g.lineTo(56,80);g.fill();g.strokeStyle=L.tassel||pTone(robe,-.3);g.lineWidth=1.4;g.beginPath();g.moveTo(50,88);g.lineTo(50,100);g.stroke();}
  if(f)pScarfBack(g,L);
  // neck, ears, face
  g.fillStyle=pTone(sk,-.14);g.fillRect(44,68,12,14);
  if(!f)for(const s of [-1,1]){pPath(g,p=>p.ellipse(50+s*19.6,51,3,4.6,0,0,TAU));g.fillStyle=sk;g.fill();pInk(g,1);}
  pPath(g,p=>pFaceShape(p,L));g.fillStyle=sk;g.fill();
  // cel shade: the side away from the sun, and under the headwear
  g.save();pPath(g,p=>pFaceShape(p,L));g.clip();g.fillStyle=pTone(sk,-.13);g.beginPath();g.moveTo(68,36);g.bezierCurveTo(60,50,64,66,52,80);g.lineTo(80,80);g.lineTo(80,36);g.fill();
  g.fillStyle=pTone(sk,-.18);g.fillRect(20,30,60,f?13:12.6);g.restore();
  pPath(g,p=>pFaceShape(p,L));pInk(g,1.5);
  // hair: a strand under the shayla, or the hair line under a cap
  if(f&&L.age!=='old'){pPath(g,p=>{p.moveTo(36,41.6);p.quadraticCurveTo(43,39.4,45.6,44.4);p.quadraticCurveTo(41,42.2,36.6,45.2);});g.fillStyle='#22150e';g.fill();pInk(g,.7);g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=.6;g.beginPath();g.moveTo(39,41.6);g.quadraticCurveTo(42,41.4,43.6,43);g.stroke();}
  if(!f&&L.hair&&L.head!=='none'){g.fillStyle=L.hair;for(const s of [-1,1]){g.beginPath();g.moveTo(50+s*19,40);g.quadraticCurveTo(50+s*20.6,46,50+s*18.6,50);g.lineTo(50+s*16.4,42);g.fill();}}
  if(!f&&(!L.head||L.head==='none'||L.head==='x')&&L.hair){pPath(g,p=>{p.moveTo(30,46);p.bezierCurveTo(26,24,74,24,70,46);p.quadraticCurveTo(62,34,50,36);p.quadraticCurveTo(38,34,30,46);});g.fillStyle=L.hair;g.fill();pInk(g,1.3);}
  pEyes(g,L);
  if(!f&&L.beard&&!ch)pBeard(g,L);
  pNoseMouth(g,L);
  if(L.age!=='old'||f)pBlush(g);
  if(L.age==='old'){g.strokeStyle='rgba(42,24,16,.5)';g.lineWidth=.6;for(const s of [-1,1]){g.beginPath();g.moveTo(50+s*7,64);g.quadraticCurveTo(50+s*9,68,50+s*8,71);g.stroke();}}
  if(f)pScarfFront(g,L);
  else if(L.head==='massar')pMassar(g,L.hw||[]);
  else if(L.head==='kumma')pKumma(g,L.hw||[]);
  g.restore();
}
