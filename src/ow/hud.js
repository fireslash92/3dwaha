// الواجهة: الصحة والخبرة، اسم المنطقة، الخريطة الصغيرة، أرقام الضرر، حالة الوحوش، والغبار والشرر
'use strict';

const HUD={hp:-1,reg:null,nums:[],n:0,toastT:0,map:0};
let PAUSED=false,STARTED=false;
/* ---------- numbers and marks that float over the world ---------- */
const _pj=[0,0,0];
function project(x,y,h){const v=BABYLON.Vector3.TransformCoordinates(V3(x,h,-y),GL.scene.getTransformMatrix());_pj[0]=(v.x*.5+.5)*view.w;_pj[1]=(.5-v.y*.5)*view.h;_pj[2]=v.z>0&&v.z<1&&Math.abs(v.x)<1.1&&Math.abs(v.y)<1.2;return _pj;}
function popNum(x,y,h,text,cls=''){let q=HUD.nums[HUD.n=(HUD.n+1)%14];if(!q){q=HUD.nums[HUD.n]={el:document.createElement('div')};$('marks').appendChild(q.el);}
  Object.assign(q,{x:x+(Math.random()-.5)*12,y,h,t:0,on:true});q.el.className='num '+cls;q.el.textContent=text;}
function marksTick(dt){
  for(const q of HUD.nums){if(!q||!q.on)continue;q.t+=dt;if(q.t>1.05){q.on=false;q.el.style.opacity=0;continue;}const p=project(q.x,q.y,q.h+34*(1-Math.pow(1-Math.min(1,q.t/.9),2)));
    q.el.style.opacity=p[2]?Math.min(1,(1.05-q.t)*4):0;q.el.style.transform=`translate(${p[0].toFixed(1)}px,${p[1].toFixed(1)}px) translate(-50%,-50%) scale(${(1+.7*Math.max(0,1-q.t*7)).toFixed(2)})`;}
  let fight=false;
  for(const f of targets()){if(!f.el){fight=true;continue;}const d=Math.hypot(f.x-H.x,f.y-H.y),show=!f.dead&&f.seen&&d<620,p=show&&project(f.x,f.y,f.h+f.K.hy+14);if(!f.dead&&/notice|chase|wind|strike|rest|stun/.test(f.st))fight=true;
    const on=!!(show&&p[2]);if(f.vis!==on){f.vis=on;f.el.style.display=on?'block':'none';}if(on){f.el.style.transform=`translate(${p[0].toFixed(1)}px,${p[1].toFixed(1)}px) translate(-50%,-100%)`;const w=Math.round(f.hp/f.d.hp*100);if(f.w!==w){f.w=w;f.bar.style.width=w+'%';}const al=f.st==='notice';if(f.al!==al){f.al=al;f.el.classList.toggle('alert',al);}}}
  H.fight=fight;const L=H.lock,lp=L&&!L.dead&&project(L.x,L.y,L.h+(L.boss?56+L.lift:L.type==='wisp'?30:L.K.hy*.45)),lo=!!(lp&&lp[2]);if(HUD.lo!==lo){HUD.lo=lo;$('lock').style.display=lo?'block':'none';}if(lo)$('lock').style.transform=`translate(${lp[0].toFixed(1)}px,${lp[1].toFixed(1)}px) translate(-50%,-50%) rotate(${(time*50%360).toFixed(0)}deg)`;
}
function hudTick(dt){
  const mx=stat('hp'),hp=curHP(),key=hp+'/'+mx+'/'+P.xp;
  if(HUD.key!==key){HUD.key=key;$('hpFill').style.width=hp/mx*100+'%';$('hpText').textContent=AR(hp)+' / '+AR(mx);$('stats').classList.toggle('low',hp<=mx*.25);const l=levelOf(P.xp),a=LEVELS[l-1],b=LEVELS[l];$('lvl').textContent=AR(l);$('xpFill').style.width=(b?(P.xp-a)/(b-a)*100:100)+'%';}
  const mm=stat('mp'),mp=curMPf();if(HUD.mk!==mp+'/'+mm){HUD.mk=mp+'/'+mm;$('mpFill').style.width=mp/mm*100+'%';}
  if(A.in){const k=allyHP()+'/'+allyMax();if(HUD.ak!==k){HUD.ak=k;$('allyFill').style.width=allyHP()/allyMax()*100+'%';$('ally').classList.toggle('low',allyHP()<=allyMax()*.3);}}
  SKL.forEach((s,i)=>{const b=$('bS'+(i+1)),off=levelOf(P.xp)<s.lv,cd=s.full?1-P.gauge/100:s.t/s.cd,k=off+'|'+(mp<s.mp)+'|'+cd.toFixed(2);if(s.key!==k){s.key=k;b.style.setProperty('--cd',(cd*360).toFixed(0)+'deg');b.classList.toggle('off',off);b.classList.toggle('dry',mp<s.mp);b.classList.toggle('full',!!s.full&&P.gauge>=100);}});
  HUD.g=(HUD.g||0)-dt;if(HUD.g<=0){HUD.g=.25;const n=nearThing(),e=$('bDo'),t=n?n[0]:'';if(HUD.dt!==t){HUD.dt=t;e.hidden=!n;if(n)e.textContent=t;}const q=goal()[0];if(HUD.gt!==q){HUD.gt=q;$('goal').textContent=q;}$('bLock').classList.toggle('on',!!H.lock);}
  HUD.r=(HUD.r||0)-dt;if(HUD.r<=0){HUD.r=.4;const r=regionOf(H.x,H.y);if(r&&r!==HUD.reg){HUD.reg=r;const e=$('region');e.textContent=r;e.classList.remove('show');void e.offsetWidth;e.classList.add('show');}}
  if(HUD.toastT>0&&(HUD.toastT-=dt)<=0)$('toast').classList.remove('show');
  if(HUD.saveT==null)HUD.saveT=0;HUD.saveT+=dt;if(HUD.saveT>12&&!H.fight&&H.down<=0){HUD.saveT=0;saveOW();}
  HUD.map-=dt;if(HUD.map<=0){HUD.map=.066;drawMap();}
}
function toast(a,b){const e=$('toast');e.innerHTML='<b></b><span></span>';e.firstChild.textContent=a;e.lastChild.textContent=b||'';e.classList.add('show');HUD.toastT=2.6;}
function flashHurt(){const e=$('hurt');e.classList.remove('show');void e.offsetWidth;e.classList.add('show');}
// turned with the camera: what is ahead is up
function drawMap(){
  const cv=$('map'),D=132;if(cv.width!==D*2){cv.width=cv.height=D*2;}const g=cv.getContext('2d'),R=D,span=860,k=R*2/span/1,mk=OW.map.width/OW.w,my=OW.map.height/OW.h;
  g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,R*2,R*2);g.save();g.beginPath();g.arc(R,R,R-5,0,TAU);g.clip();g.fillStyle='#7d8b5a';g.fillRect(0,0,R*2,R*2);g.translate(R,R);g.rotate(-CAMR.yaw);g.scale(k,k);g.translate(-H.x,-H.y);
  g.drawImage(OW.map,OW.x0,OW.y0,OW.w,OW.h);g.fillStyle=OW.real?'#d9cdb4':'#a9643f';for(const h of MAP.houses)g.fillRect(h.x,h.base-112,h.w,112);
  g.fillStyle='#5cb8d6';ell(g,OW.spring.x,OW.spring.y,OW.spring.rx,OW.spring.ry);g.fill();
  if(P.flags.aisha||Math.hypot(A.x-H.x,A.y-H.y)<430){g.fillStyle='#c65ad6';g.strokeStyle='#fff';g.lineWidth=4;g.beginPath();g.arc(A.x,A.y,15,0,TAU);g.fill();g.stroke();}
  for(const f of targets())if(!f.dead){g.fillStyle='#e2382a';g.strokeStyle='#fff';g.lineWidth=4;g.beginPath();g.arc(f.x,f.y,17,0,TAU);g.fill();g.stroke();}
  g.restore();const [fx,fy]=fwdOf(H.yaw),a=Math.atan2(fx,-fy)-CAMR.yaw;g.save();g.translate(R,R);g.rotate(a);g.fillStyle='#fff';g.strokeStyle='#2a1c12';g.lineWidth=4;g.beginPath();g.moveTo(0,-15);g.lineTo(11,12);g.lineTo(0,6);g.lineTo(-11,12);g.closePath();g.stroke();g.fill();g.restore();
  // the places that are off the map wait on its rim, and north is marked
  const rim=(x,y,c,t)=>{const dx=x-H.x,dy=y-H.y,d=Math.hypot(dx,dy)*k;if(d<R-20&&t!=='ش')return;const q=Math.atan2(dx,-dy)-CAMR.yaw;g.fillStyle=c;g.strokeStyle='#2a1c12';g.lineWidth=3;const X=R+Math.sin(q)*(R-16),Y=R-Math.cos(q)*(R-16);g.beginPath();g.arc(X,Y,t?14:8,0,TAU);g.fill();g.stroke();if(t){g.fillStyle='#fff';g.font='700 19px "Reem Kufi",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(t,X,Y+1);}};
  rim(576,436,'#e8a94a');if(!P.flags.aisha)rim(A.hx,A.hy,'#c65ad6');rim(OW.clearing.x,OW.clearing.y,'#ffe27a');rim(OW.spring.x,OW.spring.y,'#5cb8d6');rim(H.x,H.y-4000,'#a9472a','ش');
}
/* ---------- dust and sparks: two particle systems kept for the whole game ---------- */
const FXP={};
function fxInit(){
  const mk=(n,tex,add,c1,c2,size,life,pw,grav)=>{const ps=new BABYLON.ParticleSystem(n,60,GL.scene);ps.particleTexture=glBjsTex(tex);ps.emitter=V3(0,0,0);ps.minEmitBox=V3(-5,0,-5);ps.maxEmitBox=V3(5,3,5);ps.color1=new BABYLON.Color4(...c1);ps.color2=new BABYLON.Color4(...c2);ps.colorDead=new BABYLON.Color4(c1[0],c1[1],c1[2],0);
    ps.minSize=size[0];ps.maxSize=size[1];ps.minLifeTime=life[0];ps.maxLifeTime=life[1];ps.direction1=V3(-1,.4,-1);ps.direction2=V3(1,1.4,1);ps.minEmitPower=pw[0];ps.maxEmitPower=pw[1];ps.gravity=V3(0,grav,0);ps.updateSpeed=1/60;ps.manualEmitCount=0;ps.blendMode=add?BABYLON.ParticleSystem.BLENDMODE_ADD:BABYLON.ParticleSystem.BLENDMODE_STANDARD;ps.start();return ps;};
  FXP.dust=mk('dust','cloud',false,[.86,.76,.58,.42],[.78,.68,.5,.3],[7,15],[.3,.75],[10,34],6);FXP.glow=mk('glow','spark',true,[1,.9,.6,.9],[1,.8,.5,.8],[3,8],[.35,.9],[6,30],14);FXP.spark=mk('spark','spark',true,[1,.86,.5,1],[1,.6,.25,1],[5,12],[.12,.34],[70,210],-160);
}
function emitAt(ps,x,y,h,n){ps.emitter.set(x,h,-y);ps.manualEmitCount=(ps.manualEmitCount>0?ps.manualEmitCount:0)+n;}
const puffDust=(x,y,h,n)=>emitAt(FXP.dust,x,y,h+2,n),puffHit=(x,y,h,big)=>{emitAt(FXP.spark,x,y,h,big?22:11);};
