// اختبار نسخة العالم المفتوح في متصفح حقيقي من دون بطاقة رسوم: node tools/build-ow.mjs && node tests/openworld.mjs [مجلد الصور]
// يقيس المنطق بخطوات زمن ثابتة، فلا يدل على سرعة اللعبة في الجوال
import {createRequire} from 'node:module';import http from 'node:http';import {existsSync,readFileSync,mkdirSync} from 'node:fs';import {dirname,join} from 'node:path';import {fileURLToPath} from 'node:url';
const {chromium}=createRequire(import.meta.url)('playwright');
const D=join(dirname(fileURLToPath(import.meta.url)),'..','dist',process.env.REAL?'openworld-real':'openworld'),SAVE=process.env.REAL?'ayn-alwadi-openworld-real-v1':'ayn-alwadi-openworld-save-v1',shots=process.argv[2];if(shots)mkdirSync(shots,{recursive:true});
const sv=http.createServer((q,r)=>{const f=join(D,q.url.split('?')[0].replace(/\/$/,'/index.html'));if(!f.startsWith(D)||!existsSync(f)){r.writeHead(404);r.end();return;}r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':'text/html'});r.end(readFileSync(f));}).listen(0);
const url=`http://localhost:${sv.address().port}/`,b=await chromium.launch();let bad=0;const ok=(n,c,x='')=>{console.log((c?'✓ ':'✗ ')+n+(x!==''?'  ['+x+']':''));if(!c)bad++;};
const open=async(ctx,q='?test')=>{const p=await ctx.newPage(),err=[];p.on('pageerror',e=>err.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/ERR_FAILED|404/.test(m.text())||m.type()==='warning'&&/ off|unavailable|unable/i.test(m.text()))err.push(m.text().slice(0,300));});
  await p.route(/googleapis|gstatic/,r=>r.abort());await p.goto(url+q);await p.waitForSelector('#loading.ready,#loading.fail',{timeout:90000});return [p,err];};

async function logic(){
  const ctx=await b.newContext({viewport:{width:480,height:270}}),[p,err]=await open(ctx);
  ok('تكتمل خطوات التحميل',await p.$('#loading.ready')!=null);
  await p.evaluate(()=>{localStorage.setItem('ayn-alwadi-save-v1','OLD');localStorage.setItem('ayn-alwadi-options-v1','OLD');__ow.start();const W=__ow;
    W.A.x=W.A.y=-6000;   /* عائشة بعيدة: فحوص المرحلة الأولى لناصر وحده */
    window.T={park(){for(const f of W.FOES){f.st='wander';f.goal=null;f.wait=1e9;f.t=0;f.x=f.hx;f.y=f.hy;f.dead=false;f.hp=f.d.hp;f.vx=f.vy=0;}},
      off(){for(const f of W.FOES){f.dead=true;f.dieT=0;f.st='dead';}},fresh(x,y,yaw=0){for(const k in W.KEY)W.KEY[k]=false;W.go(x,y,yaw);W.H.act=null;W.H.down=0;W.H.inv=0;W.H.vh=0;W.P().hp=W.stat('hp');W.H.dodgeCd=0;W.H.combo=0;W.H.comboT=0;W.H.queue=false;W.H.atkQ=0;W.H.jumpQ=0;W.CAMR.touch=-1e9;},
      walk(pts,max=5000){const seen=[],H=W.H;let n=0,jump=0,px=H.x,py=H.y,air=0;W.KEY.KeyW=W.KEY.ShiftLeft=true;
        for(const [x,y] of pts){while(Math.hypot(x-H.x,y-H.y)>34&&n<max){W.CAMR.yaw=Math.atan2(x-H.x,-(y-H.y));W.step(1,1/60,false);n++;jump=Math.max(jump,Math.hypot(H.x-px,H.y-py));if(H.air)air++;px=H.x;py=H.y;const r=W.regionOf(H.x,H.y);if(r&&seen[seen.length-1]!==r)seen.push(r);}}
        W.KEY.KeyW=W.KEY.ShiftLeft=false;return {left:Math.round(Math.hypot(pts.at(-1)[0]-H.x,pts.at(-1)[1]-H.y)),sec:+(n/60).toFixed(1),seen,jump:+jump.toFixed(1),air};}};});
  const w=await p.evaluate(()=>{const W=__ow,O=W.OW,out={};T.off();
    T.fresh(576,320);out.forest=T.walk([...O.forest.slice(0,-1),[560,-1840]]);
    out.trail=(T.fresh(610,-830),T.walk([...O.trail.slice(1,4),[1800,-890],[1990,-860],...O.trail.slice(5),[2350,400]]));
    out.wadi=T.walk([[2400,430],[2880,340],[3200,400]]);
    out.home=T.walk([[2900,330],[2400,430],[1950,380],[1500,462],[1200,446],[900,440]],8000);
    let lo=1e9,hi=-1e9;for(let x=O.play.x0;x<O.play.x1;x+=50)for(let y=O.play.y0;y<O.play.y1;y+=50){const h=W.heightAt(x,y);lo=Math.min(lo,h);hi=Math.max(hi,h);}out.h=[Math.round(lo),Math.round(hi)];return out;});
  ok('يجري من القرية إلى قلب الغابة',w.forest.left<40&&w.forest.seen.includes('الغابة'),JSON.stringify(w.forest));ok('من الغابة على التلة إلى الوادي',w.trail.left<40&&w.trail.seen.at(-1)==='وادي الفلج',JSON.stringify(w.trail));
  ok('على طول الوادي حتى العين',w.wadi.left<40);ok('ويرجع للقرية ماشيًا',w.home.left<40&&w.home.seen.at(-1)==='عين الوادي',JSON.stringify(w.home));
  ok('بلا قفزة في المكان (أرض واحدة)',Math.max(w.forest.jump,w.trail.jump,w.wadi.jump,w.home.jump)<12);ok('للأرض ارتفاعات',w.h[1]-w.h[0]>300,w.h.join(' إلى '));
  const m=await p.evaluate(()=>{const W=__ow,H=W.H,o={};T.off();
    T.fresh(576,250);W.KEY.KeyW=true;W.step(60,1/60,false);o.walk=H.speed;W.KEY.ShiftLeft=true;W.step(60,1/60,false);o.run=H.speed;T.fresh(576,740);const g=H.h;W.heroJump();let top=0;for(let i=0;i<70;i++){W.step(1,1/60,false);top=Math.max(top,H.h-g);}o.jump=top;o.landed=!H.air&&Math.abs(H.h-W.heightAt(H.x,H.y))<2;
    T.fresh(576,740);const x=H.x,y=H.y;W.heroDodge();o.inv=H.inv>0;W.step(40,1/60,false);o.dodge=Math.hypot(H.x-x,H.y-y);
    // against the mountain at the edge, for a long while
    T.fresh(-500,0,-Math.PI/2);W.KEY.KeyW=W.KEY.ShiftLeft=true;W.step(900,1/60,false);o.edge=Math.round(H.x);T.fresh(576,640);
    T.fresh(576,640);return o;});
  ok('يمشي ويجري',m.walk>50&&m.walk<110&&m.run>170,Math.round(m.walk)+' ثم '+Math.round(m.run));ok('يقفز وينزل على الأرض',m.jump>35&&m.landed,Math.round(m.jump));ok('يتدحرج ويُحمى أول الحركة',m.inv&&m.dodge>90,Math.round(m.dodge));ok('الجبال توقفه عند الحد',m.edge>-935,m.edge);
  const c=await p.evaluate(()=>{const W=__ow,H=W.H,o={};
    for(const f of W.FOES.slice(0,3)){T.park();const r=o[f.type]={};T.fresh(f.hx-40,f.hy,Math.PI/2);H.inv=1e9;const k0=W.P().kills[f.type]||0,xp=W.P().xp;let n=0,seen=new Set();const rnd=Math.random;Math.random=()=>.5;/* no lucky blow: the whole chain must land */while(!f.dead&&n<2400){W.heroAttack();W.CAMR.yaw=Math.atan2(f.x-H.x,-(f.y-H.y));W.KEY.KeyW=Math.hypot(f.x-H.x,f.y-H.y)>60;W.step(1,1/60,false);if(H.act==='atk')seen.add(H.combo);n++;}Math.random=rnd;r.kill=+(n/60).toFixed(1);r.combo=seen.size;r.count=(W.P().kills[f.type]||0)-k0;r.xp=W.P().xp-xp;W.KEY.KeyW=false;
      // it comes back when he is far
      T.fresh(576,640);W.step(60*26,1/60,false);r.back=!f.dead&&f.hp===f.d.hp;
      // left standing, he is seen, chased and hurt, and the warning comes first
      T.park();f.a=Math.PI;T.fresh(f.hx-190,f.hy,0);const st=[];n=0;let warn=0;while(n<1200&&W.curHP()===W.stat('hp')){W.step(1,1/60,false);n++;if(st.at(-1)!==f.st)st.push(f.st);if(f.st==='wind'&&f.ring.isEnabled())warn++;}r.states=st.join('>');r.warn=+(warn/60).toFixed(2);r.dmg=W.stat('hp')-W.curHP();r.t=+(n/60).toFixed(1);
      // rolling at the strike avoids it
      let hit=0;for(let q=0;q<6;q++){T.park();T.fresh(f.hx-45,f.hy,0);f.a=Math.PI;f.st='chase';f.t=1;n=0;while(f.st!=='strike'&&n<600){W.step(1,1/60,false);n++;if(f.st==='wind'&&f.t>f.K.wind-.06){W.KEY.KeyA=true;W.heroDodge();}}W.step(24,1/60,false);W.KEY.KeyA=false;if(W.curHP()<W.stat('hp'))hit++;}r.rollHit=hit;
      T.park();f.st='chase';T.fresh(f.hx-200,f.hy);W.go(576,640);r.leash='';n=0;while(n<1200&&f.st!=='wander'){W.step(1,1/60,false);n++;if(f.st==='back')r.leash='back';}r.near=Math.hypot(f.x-f.hx,f.y-f.hy)<60;}
    T.park();const f=W.FOES[2];T.fresh(f.hx-60,f.hy);W.P().hp=1;f.st='chase';let n=0;while(H.down<=0&&n<900){W.step(1,1/60,false);n++;}o.fell=H.down>0;W.step(240,1/60,false);o.home=H.down<=0&&Math.hypot(H.x-576,H.y-560)<5&&W.curHP()===W.stat('hp');return o;});
  for(const k of ['lizard','wolf','scorpion']){const r=c[k];ok(k+': ينهزم بالضربات المتتابعة',r.count===1&&r.combo===3&&r.xp>0,r.kill+' ث');ok(k+': ينتبه ويلاحق وينذر ويهجم',/^(wander>)?notice>chase>wind>strike/.test(r.states)&&r.dmg>0&&r.warn>=.5,r.states+' · ضرر '+r.dmg+' · إنذار '+r.warn+'ث');ok(k+': التدحرج ينجي منه',r.rollHit<=1,(6-r.rollHit)+'/6');ok(k+': يرجع إذا ابتعد، ويعود بعد هزيمته',r.leash==='back'&&r.near&&r.back,r.leash+' '+r.back);}
  ok('إذا وقع ناصر يصحى عند النافورة',c.fell&&c.home);
  await p.evaluate(()=>{T.off();T.fresh(576,-300,.7);__ow.step(20,1/60,false);window.dispatchEvent(new Event('pagehide'));window.dispatchEvent(new Event('pagehide'));});const s=await p.evaluate(()=>({k:Object.keys(localStorage).sort(),o:localStorage.getItem('ayn-alwadi-save-v1')}));
  ok('الحفظ بمفتاحه، ومفاتيح اللعبة الأولى كما هي',s.k.includes(SAVE)&&s.k.length===3&&s.o==='OLD',s.k.join(' '));
  await p.close();const [p2,e2]=await open(ctx),r=await p2.evaluate(()=>[Math.round(__ow.H.x),Math.round(__ow.H.y),__ow.P().xp,document.querySelector('#start').textContent]);ok('يكمل من حيث وقف',Math.abs(r[0]-576)<4&&Math.abs(r[1]+300)<4&&r[2]>0&&r[3]==='أكمل',r.join(' '));
  ok('بلا أخطاء',!err.length&&!e2.length,[...err,...e2].slice(0,3).join(' | '));await ctx.close();
}
// المرحلة الثانية: الصد والقفل والمهارات وعائشة والحارس
async function fight(){
  const ctx=await b.newContext({viewport:{width:480,height:270}}),[p,err]=await open(ctx);await p.addScriptTag({path:join(dirname(fileURLToPath(import.meta.url)),'ow-bot.js')});
  const a=await p.evaluate(()=>{const W=__ow,{H,A,BOSS:B,KEY:K}=W,P=W.P(),o={};W.start();const far=()=>{for(const f of W.FOES){f.dead=true;f.dieT=0;f.st='dead';}},put=(i,x,y)=>{const f=W.FOES[i];Object.assign(f,{dead:false,hp:f.d.hp,x,y,h:W.heightAt(x,y),st:'chase',t:0,vx:0,vy:0});return f;},
      fresh=(x,y,yaw=0)=>{for(const k in K)K[k]=false;W.go(x,y,yaw);Object.assign(H,{act:null,down:0,inv:0,guard:false,gOff:9,lock:null,combo:0,dodgeCd:0});P.hp=W.stat('hp');P.mp=W.stat('mp');for(const s of W.SKL)s.t=0;};far();A.x=A.y=-6000;
    // the guard: in time it turns the blow and the striker reels; late it takes most of it; from behind it does nothing
    const blow=(pre,back)=>{far();fresh(576,-1000);const f=put(1,576,-1040);f.wait=1e9;f.st='rest';f.t=-1e9;K.KeyF=true;W.step(pre,1/60,false);const h=W.curHP(),r=W.heroHurt(12,576,back?-900:-1040,f);K.KeyF=false;return [r,h-W.curHP(),f.st];};
    o.parry=blow(4);o.block=blow(40);o.back=blow(40,true);
    // the beast's own blow, parried while it lands
    far();fresh(576,-1000);{const f=put(1,576,-1045);let n=0;while(f.st!=='stun'&&n<900){W.step(1,1/60,false);n++;K.KeyF=f.st==='strike'||f.st==='wind'&&f.t>f.K.wind-.08;}o.live=f.st==='stun'&&W.curHP()===W.stat('hp');K.KeyF=false;}
    far();fresh(576,-1000);const f1=put(0,576,-1150);f1.st='wander';f1.wait=1e9;W.toggleLock();o.lock=H.lock===f1;W.CAMR.yaw=1.2;W.CAMR.touch=9;W.step(120,1/60,false);o.turn=Math.abs(W.CAMR.yaw-Math.atan2(f1.x-H.x,-(f1.y-H.y)))<.25;f1.x+=3000;W.step(3,1/60,false);o.unlock=!H.lock;
    o.skills=W.SKL.map((s,i)=>{far();P.xp=0;while(W.levelOf(P.xp)<2)P.xp++;fresh(576,-1000);P.gauge=100;const f=put(2,576,-1090);f.d={...f.d};f.st='rest';f.t=-1e9;P.hp=20;const mp=W.curMPf(),h=f.hp,u=W.useSkill(i);W.step(100,1/60,false);return [s.id,u,Math.round(mp-W.curMPf()),f.hp<h||f.dead,W.curHP()>20];});
    P.xp=0;fresh(576,-1000);P.gauge=0;o.no=[W.useSkill(2),W.useSkill(3)];P.mp=0;o.no.push(W.useSkill(1));
    // Aisha: joins when he comes, fights alone, heals, lifts him up, and is lifted by him
    far();Object.assign(A,{x:A.hx,y:A.hy});A.h=W.heightAt(A.x,A.y);fresh(A.hx+60,A.hy+20);W.step(5,1/60,false);o.join=A.in&&!!P.flags.aisha;
    const f2=put(0,W.FOES[0].hx,W.FOES[0].hy);fresh(f2.hx-150,f2.hy);W.allyTo();let n=0;H.inv=1e9;while(!f2.dead&&n<2400){W.step(1,1/60,false);n++;}o.alone=f2.dead?+(n/60).toFixed(1):0;
    far();fresh(576,-1000);W.allyTo();A.cd.dew=0;P.hp=12;W.step(60,1/60,false);o.heal=W.curHP()>20;
    fresh(576,-1000);W.allyTo();A.cd.life=0;P.hp=1;W.heroHurt(30,576,-1100);o.fell=H.down>0;W.step(120,1/60,false);o.up=H.down<=0&&W.curHP()>10&&Math.hypot(H.x-576,H.y+1000)<80;
    fresh(576,-1000);W.allyTo();A.inv=0;W.allyHurt(999,576,-1100);o.adown=A.down>0;W.go(A.x+20,A.y);W.step(150,1/60,false);o.aup=A.down<=0&&W.allyHP()>10;
    // run a long way: she keeps up
    fresh(576,300);W.allyTo();let mx=0;K.KeyW=K.ShiftLeft=true;for(const [x,y] of W.OW.forest.slice(0,-1)){let n=0;while(Math.hypot(x-H.x,y-H.y)>34&&n++<1500){W.CAMR.yaw=Math.atan2(x-H.x,-(y-H.y));W.step(1,1/60,false);mx=Math.max(mx,Math.hypot(A.x-H.x,A.y-H.y));}}K.KeyW=K.ShiftLeft=false;W.step(90,1/60,false);o.follow=[Math.round(mx),Math.round(Math.hypot(A.x-H.x,A.y-H.y))];return o;});
  ok('الصد في وقته يرد الضربة ويرنّح الوحش',a.parry[0]==='parry'&&a.parry[1]===0&&a.parry[2]==='stun'&&a.live,a.parry.join(' '));ok('الصد المتأخر يخفف، ومن الخلف ما يفيد',a.block[1]>0&&a.block[1]<=4&&a.back[1]>=10,a.block[1]+' ثم '+a.back[1]);ok('القفل يمسك العدو ويدير الكاميرا ويفك إذا ابتعد',a.lock&&a.turn&&a.unlock);
  ok('المهارات الأربع تصيب أو تشفي وتصرف الطاقة',a.skills.every(s=>s[1]&&(s[0]==='breeze'?s[4]:s[3])&&(s[0]==='wadi'||s[2]>0)),JSON.stringify(a.skills));ok('ولا تشتغل قبل مستواها أو بلا طاقة',a.no.every(x=>!x));
  ok('عائشة تنضم وتغلب الضب لوحدها',a.join&&a.alone>0,a.alone+' ث');ok('عائشة تعالج ناصر وتنهضه، وهو ينهضها',a.heal&&a.fell&&a.up&&a.adown&&a.aup);ok('عائشة تلحقه في الجري',a.follow[0]<420&&a.follow[1]<110,a.follow.join(' ثم '));
  const c=await p.evaluate(()=>{const o={lose:[],win:[]};for(let i=0;i<6;i++){o.lose.push(BOT(0,{lv:1,seed:i*31+7}));o.win.push(BOT(.8,{lv:2,seed:i*31+7}));}
    // what a loss leaves behind, then a win kept to its end
    const W=__ow;o.clean=!W.BOSS.on&&!W.MARKS.some(m=>m.on)&&!W.SHOTS.some(s=>s.on)&&!W.H.lock;W.bossWake();W.step(200,1/60,false);W.H.inv=0;W.A.cd.life=99;W.P().hp=1;W.heroHurt(99,W.H.x+9,W.H.y);W.step(420,1/60,false);const C=W.OW.clearing;o.back=!W.BOSS.on&&W.H.down<=0&&Math.hypot(W.H.x-C.x,W.H.y-C.y)<560&&W.curHP()===W.stat('hp');
    let k=0;do o.last=BOT(.8,{lv:2,seed:900+k*13,keep:true});while(!o.last.won&&++k<6);if(o.last.won){W.step(700,1/60,false);}o.prize=W.P().eq.weapon==='lightstaff'&&W.P().flags.boss===1&&!W.BOSS.on;W.go(576,-300,0);W.step(5);window.dispatchEvent(new Event('pagehide'));return o;});
  const all=[...c.lose,...c.win,c.last],S=new Set(all.flatMap(r=>Object.keys(r.st)));ok('الحارس يغلب من يضرب بلا تفادٍ في المستوى الأول',c.lose.filter(r=>r.won).length<=2,c.lose.filter(r=>!r.won).length+'/6');ok('ومن يتفادى مع عائشة يغلبه',c.win.filter(r=>r.won).length>=5,c.win.filter(r=>r.won).length+'/6، '+c.win.map(r=>r.sec).join(' ')+' ث');ok('تظهر كل هجماته ومراحله الثلاث',['sweep','swoop','feather','glare','tired','stun','call'].every(s=>S.has(s))&&c.win.some(r=>r.ph===3),[...S].join(' '));
  ok('الخسارة ترجعه قرب الفسحة بلا بقايا',c.clean&&c.back);ok('الفوز يعطي عصا النور ويُحفظ',c.last.won&&c.prize);
  await p.close();const [p2,e2]=await open(ctx),r=await p2.evaluate(()=>{const P=__ow.P();return [P.eq.weapon,P.flags.boss,__ow.A.in];});ok('بعد إعادة الفتح: العصا وعائشة معه',r[0]==='lightstaff'&&r[1]===1&&r[2],r.join(' '));ok('القتال: بلا أخطاء',!err.length&&!e2.length,[...err,...e2].slice(0,3).join(' | '));await ctx.close();
}
async function phone(name,w,h){
  const ctx=await b.newContext({viewport:{width:w,height:h},hasTouch:true,isMobile:true,deviceScaleFactor:1}),[p,err]=await open(ctx),cdp=await ctx.newCDPSession(p),tap=async(type,pts)=>{await cdp.send('Input.dispatchTouchEvent',{type,touchPoints:pts});await p.waitForTimeout(260);};
  await p.tap('#start');await p.waitForTimeout(700);await p.evaluate(()=>{for(const f of __ow.FOES)f.wait=1e9;__ow.go(576,250,0);});const st=()=>p.evaluate(()=>{const W=__ow;return {x:W.H.x,y:W.H.y,sp:W.H.speed,yaw:W.CAMR.yaw,act:W.H.act,air:W.H.air,combo:W.H.combo};}),step=n=>p.evaluate(n=>__ow.step(n,1/60,false),n);
  const a=await st(),j={x:70,y:h-90,id:1};await tap('touchStart',[j]);await tap('touchMove',[{...j,y:j.y-30}]);await step(30);const walk=await st();await tap('touchMove',[{...j,y:j.y-70}]);await step(30);const run=await st();
  ok(name+': عصا اللمس تمشّي ثم تجرّي',walk.y<a.y&&walk.sp>30&&walk.sp<110&&run.sp>150,Math.round(walk.sp)+' ثم '+Math.round(run.sp));
  const t={x:w*.7,y:h*.42,id:2},jm={...j,y:j.y-70};await tap('touchStart',[jm,t]);await tap('touchMove',[jm,{...t,x:t.x+60}]);const turn=await st();await step(10);ok(name+': إصبع يمشّي وإصبع يدوّر الكاميرا معًا',Math.abs(turn.yaw-run.yaw)>.2&&(await st()).sp>150,(turn.yaw-run.yaw).toFixed(2));await tap('touchEnd',[]);await step(30);
  ok(name+': يوقف لما يرفع إصبعه',(await st()).sp<5);
  await p.tap('#bAtk');await step(3);const at=await st();await step(60);await p.tap('#bJump');await step(3);const ju=await st();await step(70);await p.tap('#bDodge');await step(3);const dg=await st();await step(60);ok(name+': أزرار الضرب والقفز والتفادي',at.act==='atk'&&ju.air&&dg.act==='dodge',[at.act,ju.air,dg.act].join(' '));
  const L=await p.evaluate(()=>{const R={};for(const q of ['stats','map','bMenu','bAtk','bJump','bDodge','bGuard','bLock','bS1','bS2','bS3','bS4','boss','goal','pad']){const r=document.getElementById(q).getBoundingClientRect();R[q]=[r.left,r.top,r.right,r.bottom];}const hit=[],k=Object.keys(R);for(let i=0;i<k.length;i++){const a=R[k[i]];if(a[0]<0||a[1]<0||a[2]>innerWidth||a[3]>innerHeight)hit.push(k[i]+' خارج الشاشة');for(let j=i+1;j<k.length;j++){const b=R[k[j]];const round=q=>/bAtk|bJump|bDodge|bGuard|bLock|bS\d|pad|map/.test(q),A=(a[2]-a[0])/2,B=(b[2]-b[0])/2;if(round(k[i])&&round(k[j])?Math.hypot((a[0]+a[2]-b[0]-b[2])/2,(a[1]+a[3]-b[1]-b[3])/2)<A+B+2:a[0]<b[2]&&b[0]<a[2]&&a[1]<b[3]&&b[1]<a[3])hit.push(k[i]+'×'+k[j]);}}return hit;});ok(name+': الأزرار داخل الشاشة ولا تتراكب',!L.length,L.join('، '));
  // the new buttons: guard held, lock, a skill, and two fingers at once
  await p.evaluate(()=>{const W=__ow,f=W.FOES[0];f.st='wander';f.wait=1e9;f.x=W.H.x;f.y=W.H.y-120;f.h=W.heightAt(f.x,f.y);W.P().mp=W.stat('mp');});const gb=await p.locator('#bGuard').boundingBox(),gp={x:gb.x+gb.width/2,y:gb.y+gb.height/2,id:3};await tap('touchStart',[gp]);await step(6);const g1=await p.evaluate(()=>__ow.H.guard);await tap('touchEnd',[]);await step(6);const g2=await p.evaluate(()=>__ow.H.guard);await p.tap('#bLock');await step(2);const lk=await p.evaluate(()=>!!__ow.H.lock);await p.tap('#bS2');await step(3);const sk=await p.evaluate(()=>__ow.H.act);await step(50);await p.tap('#bLock');ok(name+': أزرار الصد والقفل والمهارة',g1&&!g2&&lk&&sk==='spark',[g1,g2,lk,sk].join(' '));
  await p.tap('#bMenu');const open1=await p.isVisible('#menu');const fits=await p.evaluate(()=>{const m=document.querySelector('#menu'),c=m.querySelector('.card').getBoundingClientRect();return m.scrollHeight<=m.clientHeight+1||getComputedStyle(m).overflowY==='auto'&&c.width<=innerWidth;});await p.tap('[data-v=saver]');await p.evaluate(()=>__ow.draw());await p.tap('#mBack');ok(name+': القائمة تفتح وتغيّر الجودة وتقفل',open1&&fits&&!await p.isVisible('#menu'));
  ok(name+': بلا أخطاء',!err.length,err.slice(0,2).join(' | '));await ctx.close();
}
async function desk(){
  // here the game runs on its own clock, as a player would see it
  const ctx=await b.newContext({viewport:{width:640,height:360}}),[p,err]=await open(ctx,'');await p.click('#start');await p.waitForTimeout(900);const y=()=>p.evaluate(()=>({y:__ow.H.y,yaw:__ow.CAMR.yaw,act:__ow.H.act,n:__ow.OWT.frames,lock:!!document.pointerLockElement,paused:!document.querySelector('#menu').hidden}));
  const a=await y();await p.keyboard.down('ShiftLeft');await p.keyboard.down('KeyW');await p.waitForFunction(n=>__ow.OWT.frames>n+24,a.n,{timeout:25000});await p.keyboard.up('KeyW');await p.keyboard.up('ShiftLeft');const c=await y();ok('الكمبيوتر: الدورة الحيّة ولوحة المفاتيح',c.y<a.y-15&&c.n>a.n,Math.round(a.y-c.y)+' وحدة، '+(c.n-a.n)+' إطار');
  await p.mouse.move(300,200);await p.mouse.down();await p.mouse.move(380,200,{steps:4});await p.waitForTimeout(200);await p.mouse.up();await p.mouse.move(460,210,{steps:4});await p.waitForTimeout(300);const d=await y();ok('الكمبيوتر: الفأرة تدوّر الكاميرا',Math.abs(d.yaw-c.yaw)>.05,(d.yaw-c.yaw).toFixed(2)+(d.lock?' والمؤشر ممسوك':' بالسحب'));
  await p.keyboard.press('Escape');await p.waitForTimeout(300);const q=await y();ok('الكمبيوتر: Esc يوقف اللعب',q.paused);ok('الكمبيوتر: بلا أخطاء',!err.length,err.slice(0,2).join(' | '));await ctx.close();
}
const R=await Promise.allSettled([logic(),fight(),phone('طولي',390,844),phone('عرضي',844,390),desk()]);for(const r of R)if(r.status==='rejected'){bad++;console.log('✗ توقف: '+r.reason.message.slice(0,500));}
await b.close();sv.close();console.log(bad?`\n${bad} لم ينجح`:'\nكل الاختبارات نجحت');process.exit(bad?1:0);
