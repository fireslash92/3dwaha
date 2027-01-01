// الوحوش الثلاثة: تتجول قرب مكانها، تنتبه، تلاحق، تنذر بدائرة على الأرض ثم تهجم، وترجع إذا ابتعد ناصر
'use strict';

/* The models are the first game's (monsters3d.js). They were made to stand in the battle arena and have no walk clip,
   so their legs are moved here by a small shader: each corner of the body swings on its own beat. */
const FOE_KIND={
  lizard:{r:17,size:.86,sight:250,walk:36,run:118,wind:.72,rest:1.25,near:58,kind:'spin',area:72,gait:[.30,46],hy:46},
  wolf:{r:17,size:.92,sight:330,walk:46,run:158,wind:.6,rest:1.05,near:132,kind:'leap',area:36,go:165,gait:[.44,62],hy:62},
  scorpion:{r:21,size:.98,sight:270,walk:32,run:112,wind:.7,rest:1.15,near:76,kind:'sting',area:40,go:46,gait:[.30,34],hy:66}};
const FOES=[];const FOE_HOME=[['lizard',1335,300],['wolf',560,-1080],['scorpion',2380,400],['lizard',1040,-520],['wolf',330,-1480],['lizard',1900,420],['scorpion',2860,330]];   // the first three are the trial's own; the test counts on their order
const LEASH=640;
const foeModels=()=>Object.keys(FOE_KIND).map(k=>(OW.real?'real_':'mon_')+k);

function gaitPlugin(mat,box){
  class GaitPlugin extends BABYLON.MaterialPluginBase{
    constructor(m){super(m,'Gait',230,{GAIT:false});this._enable(true);this.g=[0,0,0];}
    prepareDefines(d){d.GAIT=true;}
    getClassName(){return 'GaitPlugin';}
    getUniforms(){return {ubo:[{name:'gaitMin',size:3,type:'vec3'},{name:'gaitSize',size:3,type:'vec3'},{name:'gaitNow',size:3,type:'vec3'}],vertex:'#ifdef GAIT\nuniform vec3 gaitMin;uniform vec3 gaitSize;uniform vec3 gaitNow;\n#endif\n'};}
    bindForSubMesh(u){u.updateFloat3('gaitMin',...box.min);u.updateFloat3('gaitSize',...box.size);u.updateFloat3('gaitNow',...this.g);}
    getCustomCode(type){return type!=='vertex'?null:{CUSTOM_VERTEX_UPDATE_POSITION:`
#ifdef GAIT
{vec3 gq=(positionUpdated-gaitMin)/gaitSize;float gl=1.0-smoothstep(gaitNow.z*0.35,gaitNow.z,gq.y);
 float gp=gaitNow.x+(gq.x>0.5?0.0:3.1416)+(gq.z>0.5?0.0:3.1416);
 positionUpdated.x+=sin(gp)*gaitNow.y*gl*gaitSize.y;positionUpdated.y+=max(0.0,cos(gp))*gaitNow.y*0.45*gl*gaitSize.y;}
#endif
`};}
  }
  try{return new GaitPlugin(mat);}catch(err){console.warn('gait off',err);return null;}
}
function foeInit(){
  for(const [type,x,y] of FOE_HOME){
    const d=ENEMIES[type],K=FOE_KIND[type],m=OW.real?OW.real.foe(type):makeMonster3D({type,d}),f={type,d,K,m,r:K.r,x,y,hx:x,hy:y,h:heightAt(x,y),a:Math.random()*TAU,hp:d.hp,st:'wander',t:0,wait:1,vx:0,vy:0,ph:0,hitT:9,dieT:0,goal:null,sp:0};
    m.root.scaling.setAll(K.size);
    for(const me of m.meshes)if(/T_tex/.test(me.name)&&me.material){const v=me.getVerticesData('position'),mn=[1e9,1e9,1e9],mx=[-1e9,-1e9,-1e9];for(let i=0;i<v.length;i++){const k=i%3;if(v[i]<mn[k])mn[k]=v[i];if(v[i]>mx[k])mx[k]=v[i];}   // the packed file keeps its own small units: the bounding box is in the world's
      f.box={min:mn,size:mx.map((q,k)=>q-mn[k])};f.gait=gaitPlugin(me.material,f.box);}
    // the warning on the ground: a ring for the reach, filling up until the blow comes
    const mk=(c,al,ring)=>{const q=new BABYLON.StandardMaterial('warn',GL.scene);q.disableLighting=true;q.emissiveColor=col3(c);q.opacityTexture=warnTex(ring);q.alpha=al;q.disableDepthWrite=true;q.zOffset=-4;q.backFaceCulling=false;q.fogEnabled=false;const g=MB().CreateGround('warn',{width:2,height:2,subdivisions:10,updatable:true},GL.scene);g.material=q;g.setEnabled(false);g.isPickable=false;return g;};
    f.ring=mk('#ff5a3a',.95,true);f.fill=mk('#ff3a20',.5,false);
    f.el=document.createElement('div');f.el.className='foe';f.el.innerHTML='<b></b><i><u></u></i><em>!</em>';f.el.querySelector('b').textContent=d.name;$('marks').appendChild(f.el);f.bar=f.el.querySelector('u');
    FOES.push(f);}
}
function warnTex(ring){const k=ring?'wr':'wf';if(OW[k])return OW[k];const t=new BABYLON.DynamicTexture(k,{width:128,height:128},GL.scene,true),g=t.getContext();g.clearRect(0,0,128,128);
  if(ring){g.strokeStyle='#fff';g.lineWidth=7;g.beginPath();g.arc(64,64,57,0,TAU);g.stroke();}else{const r=g.createRadialGradient(64,64,6,64,64,62);r.addColorStop(0,'rgba(255,255,255,.45)');r.addColorStop(.9,'rgba(255,255,255,.95)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.beginPath();g.arc(64,64,62,0,TAU);g.fill();}
  t.hasAlpha=true;t.update();return OW[k]=t;}
// the mark is laid over the shape of the land, not cut by it
function drape(m,x,y,r){const p=m.getVerticesData('position'),u=m.__uv||(m.__uv=m.getVerticesData('uv').slice());for(let i=0;i<p.length/3;i++){const a=x+(u[i*2]*2-1)*r,b=y+(u[i*2+1]*2-1)*r;p[i*3]=a;p[i*3+1]=heightAt(a,b)+1.6;p[i*3+2]=-b;}m.updateVerticesData('position',p);m.refreshBoundingInfo();m.setEnabled(true);}
function foeSet(f,s){f.st=s;f.t=0;if(s!=='wind'&&s!=='strike'){f.ring.setEnabled(false);f.fill.setEnabled(false);}}
function foeHurt(f,dmg,dx,dy,b,crit){
  if(f.hurt){f.hurt(f,dmg,dx,dy,b,crit);return;}
  f.hp-=dmg;f.hitT=0;f.vx=dx*b.push;f.vy=dy*b.push;f.seen=true;popNum(f.x,f.y,f.h+f.K.hy+8,AR(dmg),crit?'crit':'');puffHit(f.x-dx*8,f.y-dy*8,f.h+22,b.big);
  if(f.hp<=0){f.dead=true;f.dieT=0;foeSet(f,'dead');snd('down',.6);puffDust(f.x,f.y,f.h,12);P.kills[f.type]=(P.kills[f.type]||0)+1;
    if(!gainXP(f.d.xp,f.x,f.y,f.h+f.K.hy+30))toast('غلبت '+f.d.name);saveOW();return;}
  // heavy blows break an attack; light ones only interrupt the walk
  if(b.light){if(f.st==='wander'||f.st==='back')foeSet(f,'notice');return;}
  if(f.st==='stun'&&f.stunT&&f.t<f.stunT)return;
  if(b.big||f.st!=='wind'&&f.st!=='strike'){foeSet(f,'stun');f.stunT=0;}
}
function foeStep(f,dt){
  f.t+=dt;f.hitT+=dt;const K=f.K;if(f.at===A&&(!A.in||A.down>0||f.st==='wander')||H.down>0&&A.in&&A.down<=0&&f.at!==A)f.at=f.at===A?null:A;const V=f.at||H,dx=V.x-f.x,dy=V.y-f.y,dist=Math.hypot(dx,dy),alive=V.down<=0,home=Math.hypot(f.hx-f.x,f.hy-f.y),face=Math.atan2(dy,dx);
  let gx=0,gy=0,turn=6;const go=(x,y,v)=>{const a=x-f.x,b=y-f.y,l=Math.hypot(a,b)||1;gx=a/l*v;gy=b/l*v;return l;};
  if(f.st==='dead'){f.dieT+=dt;f.vx*=1-Math.min(1,dt*5);f.vy*=1-Math.min(1,dt*5);if(f.dieT>24&&Math.hypot(H.x-f.hx,H.y-f.hy)>420){f.dead=false;f.x=f.hx;f.y=f.hy;f.h=heightAt(f.x,f.y);f.hp=f.d.hp;f.seen=false;f.vx=f.vy=0;foeSet(f,'wander');}}
  else if(f.st==='wander'){
    if(!f.goal){if(f.t>f.wait){const a=Math.random()*TAU,r=40+Math.random()*170,x=f.hx+Math.cos(a)*r,y=f.hy+Math.sin(a)*r;if(Math.hypot(...slopeAt(x,y,20))<.6){f.goal=[x,y];f.t=0;}}}
    else if(go(...f.goal,K.walk)<14||f.t>7){f.goal=null;f.t=0;f.wait=.8+Math.random()*2.6;gx=gy=0;}
    // it sees ahead of itself, and hears someone running close behind
    const front=Math.cos(angDiff(face,f.a));if(alive&&dist<K.sight*(front>-.1?1:H.speed>120?.7:.4)&&!BOSS.on&&Math.abs(H.h-f.h)<130&&home<LEASH*.8){foeSet(f,'notice');f.goal=null;f.seen=true;snd('alert',.35);}
  }else if(f.st==='notice'){turn=9;f.want=face;if(f.t>.55){foeSet(f,'chase');if(f.type==='wolf')snd('growl',.5);}}
  else if(f.st==='chase'){
    if(!alive||dist>LEASH||home>LEASH)foeSet(f,'back');
    else if(dist<K.near&&Math.abs(V.h-f.h)<34){foeSet(f,'wind');f.aim=face;}
    else go(V.x,V.y,K.run);
  }else if(f.st==='wind'){
    f.want=face;turn=f.t<K.wind*.7?7:0;if(turn)f.aim=face;const [ax,ay,r]=foeAim(f);drape(f.ring,ax,ay,r);drape(f.fill,ax,ay,r*clamp(f.t/K.wind,.05,1));f.ring.material.alpha=.65+.35*Math.sin(f.t*22);
    if(f.t>=K.wind){f.mark=[ax,ay,r];foeSet(f,'strike');f.did=false;snd('swing',.5);if(f.type!=='scorpion')snd('growl',.4);}
  }else if(f.st==='strike'){
    turn=0;const T=.26;if(K.go&&f.t<T){f.vx=Math.cos(f.aim)*K.go/T;f.vy=Math.sin(f.aim)*K.go/T;}
    if(!f.did&&f.t>T*.62&&f.t<T+.06){const hit=K.kind==='leap'?dist<f.r+20:Math.hypot(V.x-f.mark[0],V.y-f.mark[1])<f.mark[2]+5;
      if(hit&&V.h-heightAt(V.x,V.y)<(K.kind==='spin'?20:32)&&hurtMember(V,rollDmg(Math.max(2,f.d.atk*1.8-stat('def'))),f.x,f.y,f))f.did=true;if(f.st!=='strike')return;}
    if(f.t>T+.1){f.ring.setEnabled(false);f.fill.setEnabled(false);foeSet(f,'rest');}
  }else if(f.st==='rest'){turn=3;f.want=face;if(f.t>.45&&dist<K.near*1.2&&alive){gx=-Math.cos(face)*K.walk;gy=-Math.sin(face)*K.walk;}if(f.t>K.rest){foeSet(f,alive?'chase':'back');if(A.in&&A.down<=0)f.at=Math.random()<.28?A:null;}}
  else if(f.st==='stun'){turn=0;if(f.t>(f.stunT||.5)){f.stunT=0;foeSet(f,'chase');}}
  else if(f.st==='back'){f.hp=Math.min(f.d.hp,f.hp+dt*f.d.hp*.2);if(go(f.hx,f.hy,K.run*.7)<30||f.t>14){if(f.t>14){f.x=f.hx;f.y=f.hy;f.h=heightAt(f.x,f.y);}foeSet(f,'wander');f.seen=false;}
    else if(alive&&f.t>2&&dist<150&&home<LEASH*.55)foeSet(f,'chase');}
  if(f.st!=='strike'||!K.go){const e=1-Math.exp(-dt*(f.st==='stun'?5:9));f.vx+=(gx-f.vx)*e;f.vy+=(gy-f.vy)*e;}
  const ox=f.x,oy=f.y;moveBody(f,f.vx*dt,f.vy*dt,f.r*.7,f.h,false);f.sp=Math.hypot(f.x-ox,f.y-oy)/Math.max(dt,.001);
  if((f.st==='chase'||f.st==='back')&&f.sp<18&&f.t>.4){f.stuck=(f.stuck||0)+dt;const s=Math.floor(f.stuck/1.1)%2?1:-1;moveBody(f,-gy*s*dt*.8,gx*s*dt*.8,f.r*.7,f.h,false);}else f.stuck=0;      // caught on a tree: it goes round
  f.h+=(heightAt(f.x,f.y)-f.h)*Math.min(1,dt*16);
  if(turn){const w=(gx||gy)&&f.st!=='rest'?Math.atan2(gy,gx):f.want;if(w!=null&&(f.st!=='wander'||gx||gy))f.a+=angDiff(w,f.a)*Math.min(1,dt*turn);}
}
function foeAim(f){const K=f.K,q=K.kind==='spin'?0:K.kind==='leap'?K.go*.72:K.go*.5+34;return [f.x+Math.cos(f.aim)*q,f.y+Math.sin(f.aim)*q,K.kind==='leap'?K.area+6:K.area];}
function foePose(f,dt,t){
  const m=f.m,K=f.K,far=Math.hypot(f.x-GL.tgt.x,f.y-GL.tgt.y)>1500;if(far||f.dead&&f.dieT>(m.pose?4:1.6)){m.root.setEnabled(false);return;}m.root.setEnabled(true);if(m.pose)m.pose(f,dt,t);else foePose0(f,m,K,t,dt);
  // the bones follow the body in the same frame; left to themselves they lag behind a quick turn or leap and stretch the skin
  for(const n of f.nodes||(f.nodes=[m.root,...m.root.getDescendants(false).filter(n=>n.computeWorldMatrix)]))n.computeWorldMatrix(true);
  const fl=f.hitT<.1||f.st==='wind'&&f.t>K.wind-.12;if(m.flash!==fl){m.flash=fl;for(const me of m.meshes){me.renderOverlay=fl;me.overlayColor=f.st==='wind'?new BABYLON.Color3(1,.35,.2):BABYLON.Color3.White();me.overlayAlpha=m.flashA||.6;}}
}
function foePose0(f,m,K,t,dt){
  const [sx,sy]=slopeAt(f.x,f.y,16),c=Math.cos(f.a),s=Math.sin(f.a);
  let y=f.h,pit=Math.atan(sx*c+sy*s),yaw=f.a,rol=0,qx=1,qy=1+.02*Math.sin(t*2.2+f.hx),qz=1;const mv=clamp(f.sp/(K.run*.8),0,1.1);
  f.ph+=f.sp*dt/K.gait[1]*TAU;if(f.gait)f.gait.g=[f.ph,K.gait[0]*Math.min(1,f.sp/30)*(.6+.4*mv),f.type==='wolf'?.52:.34];
  y+=Math.abs(Math.sin(f.ph))*(f.type==='wolf'?3.4:1)*mv;pit+=Math.sin(f.ph)*(f.type==='wolf'?.09:.02)*mv;rol+=Math.sin(f.ph)*.04*mv;
  if(f.st==='notice'){y+=Math.sin(clamp(f.t/.35,0,1)*Math.PI)*9;pit+=.12;}
  if(f.st==='wind'){const k=ease(f.t/K.wind);qy*=1-.2*k;qx*=1+.08*k;pit+=f.type==='scorpion'?.1*k:-.14*k;if(f.type==='lizard')yaw-=.7*k;rol+=Math.sin(t*46)*.03*k;}
  if(f.st==='strike'){const k=clamp(f.t/.26,0,1);if(K.kind==='spin')yaw+=-.7+(TAU+.7)*ease(k);if(K.kind==='leap'){y+=Math.sin(k*Math.PI)*24;pit+=.4*(1-2*k);qx*=1.12;}if(K.kind==='sting'){pit-=.34*Math.sin(k*Math.PI);qx*=1+.16*Math.sin(k*Math.PI);}}
  if(f.hitT<.3){const w=1-f.hitT/.3;qy*=1-.18*w;qx*=1+.1*w;rol+=.16*w*Math.sin(f.hitT*50);}
  let k=1;if(f.dead){const q=ease(f.dieT/.45);rol+=1.5*q;y+=5*q-Math.max(0,f.dieT-1)*30;k=1-.4*ease((f.dieT-1)/.6);}
  m.root.position.set(f.x,y,-f.y);m.root.rotation.set(0,yaw,0);m.lift.rotation.set(rol,0,pit);m.root.scaling.set(K.size*qx*k,K.size*qy*k,K.size*qz*k);
}
