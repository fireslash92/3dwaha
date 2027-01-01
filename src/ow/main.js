// بداية نسخة العالم المفتوح: التحميل خطوة خطوة، الحفظ بمفتاحه الخاص، القائمة، ودورة اللعب
'use strict';

const SAVE_KEY=OW.real?'ayn-alwadi-openworld-real-v1':'ayn-alwadi-openworld-save-v1',OWT={stop:0,test:/[?&]test\b/.test(location.search),frames:0};
let SAVED=null;try{SAVED=JSON.parse(localStorage.getItem(SAVE_KEY)||'null');}catch(_){}
function saveOW(){if(!OWT.ready)return;try{localStorage.setItem(SAVE_KEY,JSON.stringify({v:1,x:Math.round(H.x),y:Math.round(H.y),yaw:+CAMR.yaw.toFixed(2),xp:P.xp,hp:P.hp,mp:P.mp,gauge:P.gauge,ally:P.ally,flags:P.flags,weapon:P.eq.weapon,kills:P.kills,opt:{quality:OPT.quality,sens:OPT.sens,sound:OPT.sound}}));}catch(_){}}
function loadOW(){const s=SAVED;if(!s||s.v!==1)return;const o=s.opt||{};if(/^(auto|saver)$/.test(o.quality))OPT.quality=o.quality;if(o.sens>=.4&&o.sens<=2)OPT.sens=o.sens;if(/^(on|off)$/.test(o.sound))OPT.sound=o.sound;
  if(Number.isFinite(s.xp))P.xp=clamp(s.xp,0,1e6);if(Number.isFinite(s.hp)&&s.hp>0)P.hp=s.hp;if(s.kills&&typeof s.kills==='object')P.kills=s.kills;if(Number.isFinite(s.mp))P.mp=Math.max(0,s.mp);if(Number.isFinite(s.gauge))P.gauge=clamp(s.gauge,0,100);if(s.ally&&Number.isFinite(s.ally.hp)&&s.ally.hp>0)P.ally.hp=s.ally.hp;if(s.flags&&typeof s.flags==='object')for(const k of ['aisha','boss'])if(s.flags[k])P.flags[k]=1;if(s.weapon==='lightstaff'&&P.flags.boss){P.inv.lightstaff=1;P.eq.weapon='lightstaff';}
  if(Number.isFinite(s.x)&&Number.isFinite(s.y)){H.x=clamp(s.x,OW.play.x0,OW.play.x1);H.y=clamp(s.y,OW.play.y0,OW.play.y1);if(Number.isFinite(s.yaw))CAMR.yaw=s.yaw;H.back=true;}}
const frame=()=>new Promise(r=>{let done=false;const f=()=>{if(!done){done=true;r();}};requestAnimationFrame(()=>setTimeout(f,0));setTimeout(f,120);});
const waitFor=async(f,ms)=>{const t=performance.now();while(!f()&&performance.now()-t<ms)await new Promise(r=>setTimeout(r,40));return f();};
function sizeView(){const r=gameEl.getBoundingClientRect();view.w=Math.max(1,r.width);view.h=Math.max(1,r.height);glResize();}

async function boot(){
  const say=async(t,k)=>{$('loadText').textContent=t;$('loadBar').style.width=k+'%';await frame();};
  try{
    await say('نجهّز المشهد…',6);glInit();if(!GL.ok)throw new Error('no-webgl');GL.ownMats=[];loadOW();if(OW.real)await OW.real.load(say);lightInit();if(OW.real)OW.real.light();sizeView();
    rigReady(heroModel());rigReady(allyModel());for(const k of bossModels())rigReady(k);if(OW.real)foeModels().forEach(rigReady);else monPreload();
    await say('نرفع الجبال ونحفر الوادي…',18);buildHeights();await frame();buildLand();
    await say('نبني عين الوادي…',42);buildVillage();
    await say('نملأ العين والفلج…',52);buildLandmarks();
    await say('نزرع الغابة والنخيل…',62);plantLand();if(OW.real)OW.real.cliffs();
    await say('ناصر يلبس حذاءه…',82);
    const ok=await waitFor(()=>[heroModel(),allyModel(),...bossModels(),...foeModels()].every(k=>rigReady(k)||RIG.st[k]==='failed'),45000);if(!ok||RIG.st[heroModel()]!=='ready'||RIG.st[allyModel()]!=='ready')throw new Error('no-models');
    H.h=heightAt(H.x,H.y);CAMR.yaw=H.back?CAMR.yaw:0;H.yaw=CAMR.yaw+Math.PI;heroInit();fxInit();foeInit();allyInit();bossInit();staffLook();
    await say('نفتح الطريق…',93);sceneryTick(true);step(1/60);draw(1/60);await frame();glDraw();
    OWT.ready=true;$('loadBar').style.width='100%';$('loading').classList.add('ready');$('start').disabled=false;$('start').textContent=H.back?'أكمل':'ابدأ';$('loadText').textContent='';
    let last=performance.now();const loop=now=>{requestAnimationFrame(loop);if(OWT.test||!GL.ok)return;const dt=clamp((now-last)/1000,0,.1);last=now;tick(dt);};requestAnimationFrame(loop);
  }catch(err){console.error(err);$('loading').classList.add('fail');$('loadText').textContent=err.message==='no-webgl'?'هذا المتصفح ما يقدر يعرض الثلاثي الأبعاد. جرّب متصفح ثاني أو حدّث الجوال.':'ما اكتمل التحميل. حدّث الصفحة وجرّب مرة ثانية.';}
}
// the world moves in small equal steps, so a slow phone plays the same game as a fast one
let _acc=0;
function step(dt){time+=dt;if(OWT.stop>0){OWT.stop-=dt;return;}combatStep(dt);heroStep(dt);allyStep(dt);for(const f of FOES)foeStep(f,dt);bossStep(dt);}
function tick(dt){
  if(PAUSED)return;
  if(STARTED){_acc=Math.min(_acc+dt,.1);while(_acc>=1/60){step(1/60);_acc-=1/60;}}else{time+=dt;CAMR.yaw+=dt*.05;CAMR.touch=0;}
  draw(dt);glDraw();OWT.frames++;if(!OWT.test)glAdapt(dt);fpsTick(dt);
}
function draw(dt){
  camStep(dt);heroPose(dt,time);allyPose(dt,time);for(const f of FOES)foePose(f,dt,time);bossPose(dt,time);combatPose(dt,time);for(const m of SCN.spin)m.rotation.y=time*.9;if(OW.fountain&&OW.fountain.tick)OW.fountain.tick(dt,time);
  sceneryTick();GL.scene.updateTransformMatrix(true);marksTick(dt);hudTick(dt);
}
let _ft=0,_fn=0;function fpsTick(dt){_ft+=dt;_fn++;if(_ft>=1){OWT.fps=Math.round(_fn/_ft);_ft=_fn=0;if(!$('fps').hidden)$('fps').textContent=AR(OWT.fps)+' إطار/ث';}}

/* ---------- start and menu ---------- */
function startPlay(){if(!OWT.ready||STARTED)return;STARTED=true;soundStart();$('loading').classList.add('gone');setTimeout(()=>{$('loading').hidden=true;},500);if(!H.back)CAMR.yaw=0;CAMR.snap=true;document.body.classList.add('playing');HUD.reg=null;
  toast(H.back?'حيّاك مرة ثانية':'العالم مفتوح قدّامك',goal()[0]);}
function openMenu(){if(PAUSED||!STARTED)return;PAUSED=true;$('menu').hidden=false;syncMenu();try{if(document.pointerLockElement)document.exitPointerLock();}catch(_){}saveOW();if(SND.ac)SND.ac.suspend().catch(()=>{});$('mBack').focus();}
function closeMenu(){PAUSED=false;$('menu').hidden=true;soundStart();}
function syncMenu(){for(const b of document.querySelectorAll('[data-opt]'))b.setAttribute('aria-pressed',String(String(OPT[b.dataset.opt])===b.dataset.v));$('mFps').setAttribute('aria-pressed',String(!$('fps').hidden));}
function uiInit(){
  $('start').onclick=startPlay;$('bMenu').onclick=openMenu;$('mBack').onclick=closeMenu;$('mHome').onclick=()=>{if(BOSS.on)bossEnd(false);heroHome();for(const f of FOES)if(!f.dead&&f.st!=='wander')foeSet(f,'back');closeMenu();};
  $('mFps').onclick=()=>{$('fps').hidden=!$('fps').hidden;syncMenu();};
  for(const b of document.querySelectorAll('[data-opt]'))b.onclick=()=>{const k=b.dataset.opt,v=b.dataset.v;OPT[k]=k==='sens'?+v:v;if(k==='quality'){if(GL.shadowQ!==glQuality())glShadows();GL.sg.darkness=.2;GL.auto=1;sizeView();sceneryTick(true);}if(k==='sound')soundVolume();syncMenu();saveOW();};
  addEventListener('resize',sizeView);if(window.ResizeObserver)new ResizeObserver(sizeView).observe(gameEl);
  document.addEventListener('visibilitychange',()=>{if(document.hidden){saveOW();openMenu();}});addEventListener('pagehide',saveOW);
}
uiInit();inputInit();boot();
// a handle for the automatic test (tests/openworld.mjs)
window.__ow={A,BOSS,SKL,SHOTS,MARKS,SAY,targets,useSkill,toggleLock,doThing,nearThing,bossWake,bossSet,bossHurt,foeHurt,heroHurt,allyHurt,allyJoin,allyTo,allyHP,allyMax,curMPf,gainXP,gauge,toast,goal,HUD,BOSS_END:bossEnd,H,CAMR,FOES,OW,OPT,OWT,GL,KEY,SCN,step(n=1,dt=1/60,show=true){for(let i=0;i<n;i++)step(dt);if(show){draw(1/60);glDraw();}},draw(){draw(1/60);glDraw();},start:startPlay,go(x,y,yaw){H.x=x;H.y=y;H.h=heightAt(x,y);H.vx=H.vy=0;H.air=false;if(yaw!=null){CAMR.yaw=yaw;H.yaw=yaw+Math.PI;CAMR.pitch=.27;CAMR.touch=0;}CAMR.snap=true;},P:()=>P,heightAt,slopeAt,moveInput,heroJump,heroAttack,heroDodge,stat,curHP,levelOf,regionOf};
