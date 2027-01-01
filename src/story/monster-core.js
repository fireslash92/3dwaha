// قوس الوحش: التبديل بين ناصر الإنسان والوحش، والخصائص، والهيئات، والشرر والشجرة، والقرية، والقطيع، وقواعد القتال
'use strict';

/* =========================================================
   TWO LIVES IN ONE SAVE
   P always holds whoever is walking about; the other one waits whole in P.man (Nasser) or P.mon.self (the beast)
   ========================================================= */
const MON_KEEP=['xp','hp','mp','inv','eq','gauge','ally','money','pets','petActive','petActive2','lastTown'];
function monFresh(){return {on:false,form:'dabling',forms:{dabling:1},sparks:0,total:0,nodes:{},town:{},orbs:{},day:null,
  self:{xp:0,hp:null,mp:null,inv:{gberry:3},eq:{weapon:null,head:null,body:null,feet:null,acc1:null,acc2:null},gauge:0,ally:{hp:null,mp:null},money:0,pets:[],petActive:null,petActive2:null,lastTown:'m_woods',aisha:0}};}
function monSwap(on){
  P.mon=P.mon||monFresh();if(isMon()===!!on)return;
  const now={};for(const k of MON_KEEP)now[k]=P[k]===undefined?null:P[k];now.aisha=P.flags.aisha?1:0;
  const next=on?P.mon.self:P.man;if(on){P.man=now;P.mon.self=null;}else{P.mon.self=now;P.man=null;}
  for(const k of MON_KEEP)P[k]=next[k];
  if(next.aisha)P.flags.aisha=1;else delete P.flags.aisha;
  P.mon.on=!!on;monSkin();syncAisha();resetTrail();updateHud(false);
}
// the names, the colours of the menus and the small counter all follow who he is now
const monName=()=>P.flags.c10boss?'ناصر':FORMS[P.mon.form].name;
function monSkin(){const m=isMon();gameEl.classList.toggle('mon',m);NAMES.hero=m?monName():'ناصر';TALKERS.hero.name=NAMES.hero;$('menuBtn').lastChild&&($('menuBtn').childNodes[1].textContent=m?'الغريزة':'القائمة');}

/* ---------- his numbers ---------- */
const MON_BASE={hp:24,mp:12,atk:5,def:3,agi:6,wis:5,luk:4},MON_GROW={hp:9,mp:2.5,atk:1.35,def:1,agi:.5,wis:1,luk:.4};
const hasNode=id=>isMon()&&!!P.mon.nodes[id];
const townLv=id=>P.mon&&P.mon.town[id]||0;
function monStatOf(form,k){
  let v=(MON_BASE[k]+MON_GROW[k]*(levelOf(P.xp)-1))*FORMS[form].k[k];
  for(const n of TREE)if(n.bonus&&n.bonus[k]&&P.mon.nodes[n.id])v+=n.bonus[k];
  if(k==='atk'||k==='def')v+=townLv('craft')*2;
  if(P.mon.treaty)v+=treatyBonus(k);v+=beadBonus(k);if(k==='mp')v+=townLv('cradle')*5;
  if(P.mon.nodes.c5)v*=1.08;if(P.mon.nodes.c7)v*=1.07;if(P.mon.nodes.c10)v*=1.08;if(P.mon.nodes.c11)v*=1.08;if(P.mon.nodes.c12)v*=1.1;if(k==='def')v*=decreeK('guard',.12);if(k==='atk')v*=decreeK('forge',.1);
  return Math.max(1,Math.floor(v));
}
const monStat=k=>monStatOf(P.mon.form,k);

/* ---------- sparks and the tree ---------- */
function monSpark(n){P.mon.sparks+=n;P.mon.total+=n;updateHud(true);}
const nodeState=n=>P.mon.nodes[n.id]?'own':(!n.need||P.flags[n.need])&&(n.req||[]).every(r=>P.mon.nodes[r])?'open':'shut';
function buyNode(id){
  const n=nodeOf(id);if(!n||nodeState(n)!=='open'||P.mon.sparks<n.cost)return false;
  P.mon.sparks-=n.cost;P.mon.nodes[id]=1;updateHud(true);saveGame();return true;
}

/* ---------- forms ---------- */
const monChapter=()=>P.flags.m19_told?19:P.flags.m18_told?18:P.flags.m17_told?17:P.flags.m16_told?16:P.flags.m15_told?15:P.flags.m14_told?14:P.flags.m13_told?13:P.flags.m12_told?12:P.flags.c10boss?11:10;
const formBefore=f=>f.tier===1?null:f.tier===2?FORMS.dabling:Object.values(FORMS).find(q=>q.path===f.path&&q.tier===f.tier-1);
function formState(id){
  const f=FORMS[id],nd=TIER_NEED[f.tier],pv=formBefore(f);
  if(P.mon.form===id)return {s:'now'};if(P.mon.forms[id])return {s:'own'};
  if(monChapter()<nd.ch)return {s:'later',why:`في الفصل ${AR(nd.ch)}`};
  if(pv&&!P.mon.forms[pv.id])return {s:'shut',why:`بعد «${pv.name}»`};
  const lack=[];if(levelOf(P.xp)<nd.lv)lack.push(`المستوى ${AR(nd.lv)}`);if(P.mon.sparks<nd.sp)lack.push(`${AR(nd.sp)} شرارة`);
  return lack.length?{s:'shut',why:'يحتاج '+lack.join(' و')}:{s:'ready',cost:nd.sp};
}
function takeForm(id){
  const st=formState(id);if(st.s!=='ready'&&st.s!=='own')return false;
  if(st.s==='ready'){P.mon.sparks-=st.cost;P.mon.forms[id]=1;}
  P.mon.form=id;P.hp=null;P.mp=null;if(FORMS[id].tier>1)P.flags.m_evo=1;monSkin();updateHud(false);
  if(typeof monLoad==='function')monLoad([id]);return st.s==='ready'?'new':'own';
}
// a change of shape happens in the open: the menu closes, white light, and there he stands
function morph(id){
  const how=takeForm(id);if(!how){SFX.play('error');return;}
  menuEl.hidden=true;gameEl.classList.remove('talking');state='fade';resetInput();
  SFX.play(how==='new'?'special':'mystic');fadeEl.classList.add('white','on');
  setTimeout(()=>{fadeEl.classList.remove('on');setTimeout(()=>fadeEl.classList.remove('white'),400);state='play';talkCooldown=.4;SFX.play('levelUp');
    notify(`${how==='new'?'تطوّرت إلى':'عدت إلى هيئة'} «${FORMS[id].name}»<small>${FORMS[id].desc}</small>`,3.6);saveGame();},700);
}

/* ---------- the village ---------- */
const townCost=id=>{const b=townOf(id),k=[1,2.2,4,7,11][townLv(id)]||1,c={};for(const r in b.c)c[r]=Math.round(b.c[r]*k);return c;};
const hasRes=c=>Object.keys(c).every(r=>(P.inv[r]||0)>=c[r]);
const payRes=c=>{for(const r in c)P.inv[r]-=c[r];};
function townState(id){
  const l=townLv(id);if(l>=TOWN_MAX)return {s:'max',why:'اكتمل البناء'};
  if(id==='fire'){if(l>=fireCap())return {s:'cap',why:'تكبر أكثر في الفصول القادمة'};}
  else{if(!townLv('fire'))return {s:'cap',why:'أشعل النار الكبرى أولًا'};if(l>=townLv('fire')+1)return {s:'cap',why:`يحتاج النار الكبرى إلى الدرجة ${AR(l)}`};}
  return hasRes(townCost(id))?{s:'ok'}:{s:'poor',why:'تنقصك المواد'};
}
function buildTown(id){
  if(townState(id).s!=='ok')return false;payRes(townCost(id));P.mon.town[id]=townLv(id)+1;
  if(id==='fire'&&P.mon.town.fire===1)P.flags.m_fire=1;
  if(P.mon.day==null)P.mon.day=dayNow();saveGame();return true;
}
// mushrooms and sparks gather by themselves, up to three days' worth
function townDaily(){
  const d=dayNow();if(P.mon.day==null){P.mon.day=d;return;}
  const n=Math.min(3,d-P.mon.day);if(n<=0)return;P.mon.day=d;
  const f=townLv('farm')*5*n,s=townLv('shrine')*4*n;if(!f&&!s)return;
  if(f)P.inv.shroom=(P.inv.shroom||0)+f;if(s)monSpark(s);
  notify(`رزق القرية<small>${[f?`${AR(f)} حبّة فطر من الحقل`:'',s?`${AR(s)} شرارة من الحجر`:''].filter(Boolean).join('، و')}</small>`,3);
}
const MON_CRAFT=[['gberry',1,{shroom:3,moss:1}],['dewcup',1,{shroom:3,moss:2}],['mossbalm',1,{moss:4}],['reedtea',1,{reed:2,shroom:4},'m11_jars']],craftNow=()=>MON_CRAFT.filter(r=>!r[3]||P.flags[r[3]]);

/* ---------- the pack ---------- */
const packCap=()=>3+townLv('den')*2,PACK_RANK=['','المخلب الأول','المخلب الثاني','المخلب الثالث','الناب الذهبي'];
const trainCost=p=>({shroom:2+p.lv}),rankCost=p=>{const r=(p.rank||0)+1;return {bone:4*r,bstone:3*r};};
function trainPack(i){const p=P.pets[i];if(!p||!townLv('ring')||p.lv>=townTrainCap(townLv('ring'))||!hasRes(trainCost(p)))return false;payRes(trainCost(p));p.lv++;p.hp=null;saveGame();return true;}
function rankPack(i){const p=P.pets[i],r=(p&&p.rank||0)+1;if(!p||r>4||townLv('ring')<=r||!hasRes(rankCost(p))||P.mon.sparks<5*r)return false;payRes(rankCost(p));P.mon.sparks-=5*r;p.rank=r;p.hp=null;updateHud(true);saveGame();return true;}
function packAdd(type,lv,name){P.pets=P.pets||[];P.pets.push({type,lv,rank:0,name:name||null,hp:null});if(P.petActive==null)P.petActive=P.pets.length-1;else if(duoOn()&&!activePet2())P.petActive2=P.pets.length-1;}
// who walks beside him: a touch takes one along or leaves him home
function packPick(i){
  if(petBusy(P.pets[i]))return false;
  if(P.petActive===i){P.petActive=activePet2()?P.petActive2:null;P.petActive2=null;}
  else if(duoOn()&&P.petActive2===i)P.petActive2=null;
  else if(P.petActive==null||!duoOn())P.petActive=i;else P.petActive2=i;
}
function packFreeAt(i){if(petBusy(P.pets[i]))return;P.pets.splice(i,1);for(const k of ['petActive','petActive2'])P[k]=P[k]===i||P[k]==null?null:P[k]>i?P[k]-1:P[k];if(P.petActive==null&&P.petActive2!=null){P.petActive=P.petActive2;P.petActive2=null;}}

/* =========================================================
   BATTLE RULES OF HIS OWN
   ========================================================= */
async function monAbility(a,cmd){
  const g=a.gen;
  if(g.shout)return monShout(a,g);
  if(g.selfHeal){anim('hero','cast');SFX.play('heal');const b=curHP();setHP('hero',b+stat('hp')*.35+stat('wis')*2);healPop('hero',curHP()-b);renderParty();await say(`${NAMES.hero} يلعق جراحه، فتعود إليه ${AR(curHP()-b)} من الصحة.`,850);return;}
  if(g.shell){anim('hero','cast');SFX.play('buff');B.palm=3;fx('palm',B.hx,B.hy);await say('قشرة صلبة تكسو جلده: ارتفع دفاعه ثلاث جولات.',900);return;}
  if(g.drain){const e=retarget(cmd.target),b=e.hp;await strike('hero',e,g.drain,a.name,.05);const got=Math.max(0,Math.round((b-Math.max(0,e.hp))*.5));if(got&&B&&alive('hero')){setHP('hero',curHP()+got);healPop('hero',got);renderParty();}}
}
// calling a wild one to the pack: a weakened beast that is shown a mushroom and a way home
async function monCall(e){
  anim('hero','cast');
  if(e.d.boss||/^gh(fang|alpha)$/.test(e.type)){await say(`${e.name} لا يسمع نداءك.`,900);return;}
  if((P.pets||[]).length>=packCap()){await say('الجحور ممتلئة. وسّعها في القرية أولًا.',1100);return;}
  const r=e.hp/e.max;if(r>.6){await say(`${e.name} ما زال قويًا. أضعفه أولًا ثم ناده.`,1100);return;}
  const food=(P.inv.shroom||0)>0;if(food)P.inv.shroom--;
  SFX.play('mystic');fx('heal',e.x,eMid(e));await say(`${NAMES.hero} ينادي ${e.name}${food?' ويمدّ إليه حبّة فطر':''}…`,1000);if(!B)return;
  if(Math.random()<clamp((1-r)*.85+(food?.22:0)+stat('luk')*.004,.08,.95)){
    e.alive=false;e.dieT=time;e.hp=0;B.xp+=e.d.xp;P.kills[e.type]=(P.kills[e.type]||0)+1;packAdd(e.type,e.d.lv);B.sparks=(B.sparks||0)+(e.d.sparks||1);
    SFX.play('itemGet');fx('summon',e.x,eMid(e));await say(`سمع النداء! انضم ${e.d.name} إلى القطيع.`,1200);$('menuDot').hidden=false;
  }else{SFX.play('error');await say(`${e.name} يتراجع ولا يثق بك بعد.`,900);}
}
const monSparksOf=e=>Math.ceil((e.d.sparks||1)*(hasNode('p2')?1.3:1));
// what a won battle leaves in his paws
function monSpoils(before,after){
  const s=Math.round((B.sparks||0)*decreeK('sparks',.3))+(after-before)*3;monSpark(s);
  if(after===before&&!B.arena){const h=Math.round(stat('hp')*(.1+.05*townLv('fire')));setHP('hero',curHP()+h);}
  return `حصلت على ${AR(B.xp)} خبرة و${AR(s)} شرارة.`;
}
// the pack brother rises once if the tree says so, and shares his blood
async function monPetHit(dmg){if(hasNode('p3')&&alive('hero')){const h=Math.max(1,Math.round(dmg*.25));setHP('hero',curHP()+h);healPop('hero',h);}}
async function monPetFell(id){if(!hasNode('p4')||B.petRose)return;B.petRose=1;await wait(400);if(!B)return;const at=mPos(id);B[id].hp=Math.round(B[id].s.hp*.5);SFX.play('heal');fx('heal',at.x,at.y-24);await say(`لا أحد يُنسى! ${NAMES[id]} يقوم من جديد.`,1000);}
