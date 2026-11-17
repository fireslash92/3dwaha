// مشاهد الحرب: جيوش على الأفق وأعلام المدن، أسوار المدينة البيضاء في الحصار، دخان وجمر وسهام في السماء، وشريط يعرض الموجة الحالية
'use strict';

const WAR_WAVES={
  plain:['جنود المدينتين يتقدمون من الجهتين!','كلاب الحرب تنطلق في السهل!','آلات الحصار وصقور الحرب تدخل المعركة!','قائد الكتيبة يتقدم بنفسه!'],
  siege:['جيش الظلال يهاجم البوابة!','آلات الحصار تضرب الأسوار!','الصقور والشرر فوق الأسوار!','القائد وآلات الحصار معًا!','حارس الكسوف يقود الهجوم الأخير!'],
};
const WAR_LOOK={
  plain:{left:{body:'#3a4652',flags:['#4a5a6a','#a8322a']},right:{body:'#d6cbb3',flags:['#efe7d6','#c9a046']},smoke:'70,62,54'},
  siege:{left:{body:'#2a1218',flags:['#140608','#8a2a3a']},right:{body:'#d6cbb3',flags:['#2f5f8f','#c9a046']},smoke:'50,36,40',walls:true},
};
const isWar=()=>!!(B&&B.arena==='war'&&ARENA_RUN&&ARENA_RUN.war);

/* ---------- the next wave is announced with what is coming ---------- */
warBout=function(){
  const W=WARS[ARENA_RUN.id],i=ARENA_RUN.i,line=(WAR_WAVES[ARENA_RUN.id]||[])[i]||'';
  SFX.play(i===W.waves.length-1?'bossIntro':'crowd');
  showToast('note',`${W.name}: الموجة ${AR(i+1)} من ${AR(W.waves.length)}<small>${line}</small>`,2.2);
  setTimeout(()=>startEncounter({types:W.waves[i].slice(),arena:'war'}),900);
};

/* ---------- the battlefield painted behind the fight (baked once with the backdrop) ---------- */
{const prevBg=battleBackdrop;
  battleBackdrop=function(){
    const cv=prevBg();
    if(!isWar()||cv.__war)return cv;
    cv.__war=1;paintWarfield(cv.getContext('2d'),cv.width,cv.height,WAR_LOOK[ARENA_RUN.id]||WAR_LOOK.plain);
    return cv;
  };}
function paintWarfield(g,w,h,L){
  const {sc,oy}=stageDims(),d=view.dpr,u=d*sc,hz=(oy+150*sc)*d,R=mulberry(77);
  // smoke columns rising from far fires
  for(let i=0;i<5;i++){const x=w*(.08+i*.21+R()*.06),top=hz-(110+R()*60)*u,wd=(16+R()*14)*u;
    const gr=g.createLinearGradient(0,top,0,hz);gr.addColorStop(0,`rgba(${L.smoke},0)`);gr.addColorStop(1,`rgba(${L.smoke},.8)`);g.fillStyle=gr;
    g.beginPath();g.moveTo(x-wd*.4,hz-8*u);g.bezierCurveTo(x-wd,hz-50*u,x+wd*.3,top+40*u,x+wd*1.4,top);g.lineTo(x+wd*2.2,top+10*u);g.bezierCurveTo(x+wd,top+50*u,x+wd*.9,hz-50*u,x+wd*.5,hz-8*u);g.closePath();g.fill();
    const fg=g.createRadialGradient(x,hz-6*u,0,x,hz-6*u,14*u);fg.addColorStop(0,'rgba(255,150,60,.75)');fg.addColorStop(1,'rgba(255,120,40,0)');g.fillStyle=fg;g.fillRect(x-14*u,hz-20*u,28*u,28*u);}
  // the white city's walls behind the party during the siege
  if(L.walls){const x0=w*.6,top=hz-58*u;
    g.fillStyle='#d9d0bf';g.fillRect(x0,top,w-x0,58*u);g.fillStyle='#efe7d6';g.fillRect(x0,top,w-x0,6*u);
    g.fillStyle='#bfb4a0';for(let x=x0;x<w;x+=12*u)g.fillRect(x,top-7*u,7*u,7*u);
    for(const tx of [x0+20*u,w*.82,w-14*u]){g.fillStyle='#e6dccb';g.fillRect(tx-12*u,top-30*u,24*u,88*u);g.fillStyle='#c9bfa8';for(let k=0;k<3;k++)g.fillRect(tx-12*u+k*9*u,top-37*u,6*u,7*u);
      g.fillStyle='#3a2a1c';rr(g,tx-3*u,top-16*u,6*u,10*u,3*u);g.fill();
      g.fillStyle='#6b4a2b';g.fillRect(tx-.6*u,top-58*u,1.2*u,22*u);g.fillStyle=L.right.flags[0];poly(g,[tx,top-58*u,tx+14*u,top-54*u,tx,top-49*u]);g.fillStyle=L.right.flags[1];g.fillRect(tx,top-55*u,5*u,2*u);}
    g.fillStyle='rgba(0,0,0,.12)';g.fillRect(x0,hz-14*u,w-x0,14*u);
    // siege towers on the far left
    for(const tx of [w*.06,w*.22]){g.fillStyle='#4a3424';g.fillRect(tx-9*u,hz-64*u,18*u,62*u);g.strokeStyle='#2a1c12';g.lineWidth=1.2*u;g.beginPath();for(let k=0;k<5;k++){g.moveTo(tx-9*u,hz-(12+k*12)*u);g.lineTo(tx+9*u,hz-(6+k*12)*u);}g.stroke();
      g.fillStyle=L.left.flags[1];poly(g,[tx,hz-78*u,tx+12*u,hz-74*u,tx,hz-70*u]);g.fillStyle='#2a1c12';g.fillRect(tx-.6*u,hz-78*u,1.2*u,14*u);}
  }
  // two armies along the horizon, banners raised
  const army=(x0,x1,col,flags,dir)=>{
    for(let row=0;row<2;row++){const base=hz-(row?10:2)*u,step=(row?6.2:7.4)*u;
      for(let x=x0+(row?3*u:0);x<x1;x+=step*(.85+R()*.3)){const s=(row?.8:1)*u,bob=R()*1.5*u;
        g.fillStyle=col;g.fillRect(x-1.5*s,base-9*s-bob,3*s,8*s);circ(g,x,base-10.6*s-bob,1.7*s);
        g.strokeStyle=col;g.lineWidth=.8*s;g.beginPath();g.moveTo(x+2*s*dir,base-4*s-bob);g.lineTo(x+(2+3*dir)*s,base-20*s-bob);g.stroke();}}
    for(let x=x0+12*u;x<x1;x+=(34+R()*16)*u){const top=hz-34*u;g.fillStyle='#2a1c12';g.fillRect(x-.6*u,top,1.2*u,32*u);
      g.fillStyle=flags[0];poly(g,[x,top,x+13*u*dir,top+3*u,x,top+8*u]);g.fillStyle=flags[1];g.fillRect(x,top+3*u,(dir>0?6:-6)*u,1.6*u);}
  };
  army(0,w*(L.walls?.38:.36),L.left.body,L.left.flags,1);
  army(w*(L.walls?.6:.64),w,L.right.body,L.right.flags,-1);
  // churned earth and dust in the middle of the field
  const dg=g.createLinearGradient(0,hz-30*u,0,hz+10*u);dg.addColorStop(0,'rgba(190,160,120,0)');dg.addColorStop(1,'rgba(190,160,120,.35)');g.fillStyle=dg;g.fillRect(0,hz-30*u,w,40*u);
}

/* ---------- moving parts: embers, drifting smoke, volleys of arrows ---------- */
{const prevAura=drawBossAura;
  drawBossAura=function(g){prevAura(g);if(isWar())drawWarAir(g);};}
function drawWarAir(g){
  const W=canvas.width,H=canvas.height,d=view.dpr,t=time,{oy,sc}=stageDims(),hz=(oy+150*sc)*d,fx=fxOn();
  g.save();g.setTransform(1,0,0,1,0,0);
  // arrows: a volley every few seconds from each side, high in the sky
  for(let side=0;side<2;side++){const per=4.2,ph=(t+side*2.1)%per,q=ph/1.6;if(q>1)continue;
    for(let i=0;i<(fx?9:5);i++){const k=Math.min(1,Math.max(0,q-i*.025)),x0=side?W*1.05:-W*.05,x1=side?W*.3:W*.7,x=x0+(x1-x0)*k+i*9*d*(side?1:-1),y=hz*.85-Math.sin(k*Math.PI)*hz*.55+i*4*d;
      if(k<=0||k>=1)continue;const ang=Math.atan2(-Math.cos(k*Math.PI)*hz*.55*Math.PI,(x1-x0));
      g.save();g.translate(x,y);g.rotate(ang);g.strokeStyle='rgba(40,28,18,.85)';g.lineWidth=1.3*d;g.beginPath();g.moveTo(-9*d,0);g.lineTo(9*d,0);g.stroke();
      g.fillStyle='rgba(40,28,18,.85)';poly(g,[9*d,0,5*d,-2*d,5*d,2*d]);g.fillStyle='rgba(230,220,200,.8)';poly(g,[-9*d,0,-6*d,-2.4*d,-5*d,0]);g.restore();}}
  // embers rising from the fires
  if(fx)for(let i=0;i<22;i++){const k=(t*.13+i*.37)%1,x=((i*173.3+Math.sin(t*.8+i)*30*d)%W+W)%W,y=hz-k*hz*.9;
    g.fillStyle=`rgba(255,${150+((i*37)%80)},60,${.8*(1-k)})`;g.fillRect(x,y,1.8*d,1.8*d);}
  // a low drifting haze
  if(fx){g.fillStyle='rgba(120,100,80,.08)';for(let i=0;i<3;i++){const x=((t*14*d+i*W*.4)%(W*1.4))-W*.2;ell(g,x,hz-6*d,W*.25,18*d);g.fill();}}
  g.restore();
}

/* ---------- the wave bar at the top of the screen ---------- */
const warBar=document.createElement('div');warBar.id='warBar';warBar.hidden=true;battleEl.appendChild(warBar);
function warBarSync(){
  const on=isWar();
  if(!on){if(!warBar.hidden)warBar.hidden=true;return;}
  const Wd=WARS[ARENA_RUN.id],n=Wd.waves.length,i=ARENA_RUN.i,key=ARENA_RUN.id+i;
  if(warBar.dataset.k!==key){warBar.dataset.k=key;
    warBar.innerHTML=`<b>${Wd.name}</b><span>الموجة ${AR(i+1)} من ${AR(n)}</span><i>${Array.from({length:n},(_,k)=>`<em class="${k<i?'done':k===i?'now':''}"></em>`).join('')}</i>`;}
  warBar.hidden=false;
}
{const prevRB=renderBattle;renderBattle=function(){prevRB();warBarSync();};}
