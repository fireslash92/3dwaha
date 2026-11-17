// مؤثرات المعركة: قوس النصل وشرر الضربة، لهب النار ودوامة الرمل وشظايا الجليد، خدوش الوحوش على الفريق، وتفتّت الوحوش عند سقوطها
'use strict';

/* a small particle system that lives inside the battle (stage coordinates) */
const PT_MAX=320;
function ptAdd(o){if(!B)return;B.pt=B.pt||[];if(B.pt.length>=PT_MAX)B.pt.shift();B.pt.push(Object.assign({t0:time,life:.6,vx:0,vy:0,g:0,size:2,rot:0,vr:0,add:true},o));}
const ptN=n=>Math.round(n*(fxOn()?1:.45));
const rnd=(a,b)=>a+Math.random()*(b-a);

function sparkBurst(x,y,n,cols,spd,life){for(let i=0;i<ptN(n);i++){const a=Math.random()*TAU,v=rnd(.4,1)*spd;ptAdd({kind:'spark',x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.75-spd*.15,g:spd*1.4,life:rnd(.6,1)*life,size:rnd(1.4,2.8),col:cols[i%cols.length]});}}
function ring(x,y,r0,r1,col,life,w){ptAdd({kind:'ring',x,y,r0,r1,col,life,size:w||3});}

/* ---------- what each kind of hit spawns ---------- */
function fxSpawn(kind,x,y,ex){
  ex=ex||{};
  if(x===0&&y===0){areaSpawn(kind);return;}
  if(kind==='slash'){
    const big=!!ex.big;
    ptAdd({kind:'crescent',x,y,life:big?.34:.26,size:big?46:34,rot:-.9+rnd(-.2,.2),col:big?'255,214,110':'255,248,230',add:true});
    if(big)ptAdd({kind:'crescent',x,y,life:.34,size:40,rot:.75,col:'255,214,110',flip:true});
    ptAdd({kind:'star',x,y,life:big?.28:.18,size:big?30:18,col:'255,250,225'});
    sparkBurst(x,y,big?26:14,big?['#ffe08a','#fff6d6','#ffb347']:['#fff6d6','#ffe9b0'],big?230:160,.45);
    ring(x,y,6,big?54:34,big?'255,214,110':'255,245,220',big?.38:.28,big?4:2.5);
  }else if(kind==='fire'){
    for(let i=0;i<ptN(22);i++){const a=rnd(-Math.PI,0);ptAdd({kind:'flame',x:x+rnd(-14,14),y:y+rnd(-6,10),vx:Math.cos(a)*rnd(10,50),vy:-rnd(40,110),g:-30,life:rnd(.45,.8),size:rnd(6,12),col:'255,140,40'});}
    sparkBurst(x,y,14,['#ffcf5a','#ff8a2a'],180,.6);ring(x,y,8,46,'255,150,60',.4,4);
    ptAdd({kind:'glow',x,y,life:.45,size:52,col:'255,150,60'});
  }else if(kind==='sand'){
    for(let i=0;i<ptN(30);i++)ptAdd({kind:'swirl',x,y,a0:Math.random()*TAU,r:rnd(10,40),life:rnd(.5,.85),size:rnd(1.4,2.6),col:['#e6c98a','#c9a46a','#f3e2b8'][i%3],add:false,spin:rnd(5,9)});
    ring(x,y+8,6,40,'220,190,130',.5,3);
  }else if(kind==='frost'){
    for(let i=0;i<ptN(16);i++){const a=Math.random()*TAU,v=rnd(60,170);ptAdd({kind:'shard',x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.7,g:120,life:rnd(.5,.8),size:rnd(4,8),rot:a,col:'#d8f2ff',add:false});}
    ring(x,y,6,44,'190,230,255',.45,3);ptAdd({kind:'glow',x,y,life:.5,size:44,col:'170,220,255'});
  }else if(kind==='heal'){
    for(let i=0;i<ptN(14);i++)ptAdd({kind:'leaf',x:x+rnd(-18,18),y:y+rnd(-6,14),vx:rnd(-12,12),vy:-rnd(30,70),life:rnd(.7,1.1),size:rnd(3,5),rot:Math.random()*TAU,vr:rnd(-4,4),col:i%2?'#8fe0a0':'#d6f7c8',add:false});
    ring(x,y+12,6,30,'150,255,170',.6,2.5);ptAdd({kind:'glow',x,y,life:.7,size:40,col:'140,255,170'});
  }else if(kind==='guard'){
    ptAdd({kind:'hex',x,y,life:.6,size:26,col:'170,210,255'});
  }else if(kind==='orb'||kind==='feather'||kind==='fireball'){
    const tx=ex.tx??x,ty=ex.ty??y;setTimeout(()=>{if(!B)return;sparkBurst(tx,ty,14,kind==='fireball'?['#ffb347','#ffe08a']:kind==='orb'?['#f0ffaa','#c8ff8c']:['#fff6d6','#e8c46a'],170,.45);ring(tx,ty,6,36,kind==='fireball'?'255,170,70':'240,255,180',.35,3);},kind==='fireball'?400:400);
  }else if(kind==='summon'||kind==='palm'){
    sparkBurst(x,y,12,['#fff1a8','#ffd36b'],120,.6);
  }else if(kind==='wave'){
    for(let i=0;i<ptN(18);i++)ptAdd({kind:'spark',x:rnd(60,380),y:rnd(150,230),vx:rnd(-20,20),vy:-rnd(60,140),g:260,life:rnd(.5,.8),size:rnd(1.6,2.8),col:'#bfe8ff',add:false});
  }
}
function areaSpawn(kind){
  const SW=stageDims().SW;
  if(kind==='frost')for(let i=0;i<ptN(34);i++)ptAdd({kind:'shard',x:rnd(20,SW-20),y:rnd(40,120),vx:rnd(-30,10),vy:rnd(60,140),g:180,life:rnd(.6,1),size:rnd(4,9),rot:rnd(1,2),col:'#d8f2ff',add:false});
  else if(kind==='sand')for(let i=0;i<ptN(46);i++){const y=rnd(120,230);ptAdd({kind:'spark',x:rnd(SW*.2,SW*1.1),y,vx:-rnd(260,420),vy:rnd(-15,15),g:0,life:rnd(.5,.9),size:rnd(1.4,2.6),col:['#e6c98a','#c9a46a','#f3e2b8'][i%3],add:false});}
  else if(kind==='fire')for(let i=0;i<ptN(30);i++)ptAdd({kind:'flame',x:rnd(30,SW-30),y:rnd(170,230),vx:rnd(-10,10),vy:-rnd(40,100),g:-20,life:rnd(.5,.9),size:rnd(8,14),col:'255,140,40'});
}
{const prevFx=fx;fx=function(kind,x,y,extra){prevFx(kind,x,y,extra);try{fxSpawn(kind,x,y,extra);}catch(_){}};}

/* ---------- enemies striking the party: three claw marks and red sparks ---------- */
{const prevHurt=hurt;
  hurt=function(id,dmg){
    const r=prevHurt(id,dmg);
    if(B&&(id!=='pet'||B.pet)){const p=mPos(id),y=p.y-26,heavy=dmg>=mStat(id,'hp')*.18;
      ptAdd({kind:'claw',x:p.x,y,life:.45,size:heavy?34:26,rot:-.5,col:heavy?'255,80,60':'255,120,90'});
      sparkBurst(p.x,y,heavy?18:10,['#ff6a4a','#ffb08a'],heavy?200:140,.4);
      if(heavy)ring(p.x,y,6,40,'255,90,60',.35,3);}
    return r;
  };}

/* ---------- a fallen enemy breaks apart into dust in its own colours ---------- */
function deathBurst(e){
  const pal=e.d.pal||{},cols=[pal.body||'#8a7a6a',pal.light||pal.belly||'#c9b89a',pal.dark||'#4a3a2a'],y=eMid(e),n=e.d.boss?60:26;
  for(let i=0;i<ptN(n);i++){const a=Math.random()*TAU,v=rnd(30,e.d.boss?220:140);ptAdd({kind:'chunk',x:e.x+rnd(-10,10),y:y+rnd(-14,14),vx:Math.cos(a)*v,vy:Math.sin(a)*v*.6-60,g:260,life:rnd(.6,1),size:rnd(2,e.d.boss?6:4),rot:Math.random()*TAU,vr:rnd(-8,8),col:cols[i%3],add:false});}
  for(let i=0;i<ptN(10);i++)ptAdd({kind:'puff',x:e.x+rnd(-20,20),y:e.y-rnd(0,30),vx:rnd(-20,20),vy:-rnd(10,30),life:rnd(.6,1),size:rnd(10,18),col:'230,220,200',add:false});
  sparkBurst(e.x,y,e.d.boss?30:12,['#fff6d6','#ffe08a'],e.d.boss?260:160,.6);
}
{const prevDE=drawEnemy;
  drawEnemy=function(g,e,t){if(e.dieT!=null&&!e.__burst){e.__burst=1;deathBurst(e);}prevDE(g,e,t);};}

/* ---------- drawing (called with the stage transform still active) ---------- */
function drawParticles(g){
  if(!B||!B.pt||!B.pt.length)return;
  const now=time;B.pt=B.pt.filter(p=>now-p.t0<p.life);
  for(const p of B.pt){
    const k=(now-p.t0)/p.life,dt=now-p.t0,x=p.x+p.vx*dt,y=p.y+p.vy*dt+.5*p.g*dt*dt,a=1-k;
    g.globalCompositeOperation=p.add?'lighter':'source-over';
    switch(p.kind){
      case 'spark':g.globalAlpha=a;g.strokeStyle=p.col;g.lineWidth=p.size;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.lineTo(x-(p.vx)*.035,y-(p.vy+p.g*dt)*.035);g.stroke();break;
      case 'ring':{const r=p.r0+(p.r1-p.r0)*Math.sqrt(k);g.globalAlpha=1;g.strokeStyle=`rgba(${p.col},${.9*a})`;g.lineWidth=p.size*(1-k*.6);g.beginPath();g.ellipse(x,y,r,r*.62,0,0,TAU);g.stroke();break;}
      case 'crescent':{const s=p.size,sw=Math.min(1,k*3.2),st=-1.25+sw*0.1;g.save();g.translate(x,y);g.rotate(p.rot);if(p.flip)g.scale(-1,1);g.globalAlpha=a;
        const gr=g.createLinearGradient(-s,0,s,0);gr.addColorStop(0,`rgba(${p.col},0)`);gr.addColorStop(.6,`rgba(${p.col},.9)`);gr.addColorStop(1,`rgba(255,255,255,1)`);g.fillStyle=gr;
        g.beginPath();g.arc(0,0,s,st,st+2.4*sw);g.arc(s*.18,-s*.1,s*.86,st+2.4*sw,st,true);g.closePath();g.fill();g.restore();break;}
      case 'star':{const s=p.size*(1-k*.4);g.globalAlpha=a;g.fillStyle=`rgba(${p.col},1)`;g.beginPath();for(let i=0;i<8;i++){const ang=i*Math.PI/4,r=i%2?s*.18:s;g.lineTo(x+Math.cos(ang)*r,y+Math.sin(ang)*r*.8);}g.closePath();g.fill();break;}
      case 'flame':{const s=p.size*(1-k*.5);g.globalAlpha=a*.9;const gr=g.createRadialGradient(x,y,0,x,y,s);gr.addColorStop(0,'rgba(255,240,170,1)');gr.addColorStop(.45,`rgba(${p.col},.85)`);gr.addColorStop(1,`rgba(${p.col},0)`);g.fillStyle=gr;g.fillRect(x-s,y-s,s*2,s*2);break;}
      case 'glow':g.globalAlpha=a*.8;glow(g,x,y,p.size*(0.7+k*.5),p.col,1);break;
      case 'swirl':{const ang=p.a0+dt*p.spin,r=p.r*(1+k*.6),sx=p.x+Math.cos(ang)*r,sy=p.y+Math.sin(ang)*r*.5-k*20;g.globalAlpha=a;g.fillStyle=p.col;g.fillRect(sx,sy,p.size*1.8,p.size);break;}
      case 'shard':{g.save();g.translate(x,y);g.rotate(p.rot);g.globalAlpha=a;g.fillStyle=p.col;g.beginPath();g.moveTo(p.size,0);g.lineTo(0,p.size*.3);g.lineTo(-p.size*.6,0);g.lineTo(0,-p.size*.3);g.closePath();g.fill();g.strokeStyle='rgba(120,180,220,.8)';g.lineWidth=.7;g.stroke();g.restore();break;}
      case 'leaf':{g.save();g.translate(x,y);g.rotate(p.rot+p.vr*dt);g.globalAlpha=a;g.fillStyle=p.col;ell(g,0,0,p.size,p.size*.45);g.fill();g.restore();break;}
      case 'hex':{const s=p.size*(1+k*.3);g.globalAlpha=a;g.strokeStyle=`rgba(${p.col},.9)`;g.lineWidth=2;g.beginPath();for(let i=0;i<=6;i++){const ang=i*Math.PI/3+Math.PI/6;g.lineTo(x+Math.cos(ang)*s,y+Math.sin(ang)*s*1.2);}g.stroke();g.fillStyle=`rgba(${p.col},.15)`;g.fill();break;}
      case 'claw':{const s=p.size,sw=Math.min(1,k*4);g.save();g.translate(x,y);g.rotate(p.rot);g.globalAlpha=a;g.strokeStyle=`rgba(${p.col},1)`;g.lineCap='round';
        for(let i=-1;i<=1;i++){g.lineWidth=4.6-Math.abs(i)*1.2;g.beginPath();g.moveTo(-s*.5+i*7,-s*.5);g.lineTo(-s*.5+i*7+s*sw,-s*.5+s*sw);g.stroke();}g.restore();break;}
      case 'chunk':{g.save();g.translate(x,y);g.rotate(p.rot+p.vr*dt);g.globalAlpha=Math.min(1,a*1.6);g.fillStyle=p.col;g.fillRect(-p.size/2,-p.size/2,p.size,p.size);g.restore();break;}
      case 'puff':g.globalAlpha=a*.5;g.fillStyle=`rgba(${p.col},1)`;circ(g,x,y,p.size*(.6+k*.8));break;
    }
  }
  g.globalAlpha=1;g.globalCompositeOperation='source-over';g.lineCap='butt';
}
{const prevAura=drawBossAura;drawBossAura=function(g){drawParticles(g);prevAura(g);};}
