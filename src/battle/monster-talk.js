// حديث الوحوش: تختار «حديث» بدل الضرب، فتسمع ما يقوله الوحش وتعرف مزاجه، وتختار كيف تجيبه حتى يصالحك
'use strict';

/* =========================================================
   TALKING A MONSTER DOWN
   Its line hints at its mood; the right tone wins a heart, a wrong one loses one. Hearts enough, and the fight is over for it. Talking also halves the blows of that round.
   ========================================================= */
const canTalk=e=>!!(e&&e.alive&&(e.d.boss?e.d.talk&&e.enraged:MON_SAY[e.type]));
const talkOn=()=>isMon()&&!!P.flags.m11_told;
function talkOpen(e){
  if(e.hearts==null){e.hearts=!e.d.boss&&hasNode('t2')?1:0;e.heard=e.hp;e.need=e.d.boss?e.d.talk.length:(e.d.lv<6?2:3)-(e.hp<e.max*.5?1:0);e.need=Math.max(e.need,e.hearts+1);}
  if(!e.ask){
    if(e.d.boss){const q=e.d.talk[e.hearts];e.ask={line:q.line,o:q.o.map((t,i)=>({t,ok:i===0}))};}
    else{const L=MON_SAY[e.type],pool=L.filter(l=>l[1]!==e.last),[m,line]=pool[(Math.random()*pool.length)|0]||L[0],wrong=Object.keys(MON_MOODS).filter(k=>k!==m).sort(()=>Math.random()-.5).slice(0,hasNode('t1')?1:2);e.last=line;
      e.ask={line,m,o:[m,...wrong].map(k=>({t:MON_MOODS[k][1],k,ok:k===m}))};}
    e.ask.o.sort(()=>Math.random()-.5);
  }
  return e.ask;
}
const heartsOf=e=>Array.from({length:e.need},(_,i)=>`<i class="${i<e.hearts?'on':''}">♥</i>`).join('');
// the list of answers stands where the list of skills does
function toneList(){
  const e=retarget(B.pending.target);if(!canTalk(e))return `<div class="cap">${e.name} لا يسمعك الآن</div><button type="button" class="back wide" data-c="back">رجوع</button>`;
  const q=talkOpen(e);
  return `<div class="cap talkcap"><b>${e.name}</b> <span class="hearts" aria-label="${AR(e.hearts)} من ${AR(e.need)}">${heartsOf(e)}</span><br>${q.line}</div>`+q.o.map((o,i)=>`<button type="button" class="tone${e.d.boss?' wide':''}" data-tone="${i}">${o.t}</button>`).join('')+`<button type="button" class="back wide" data-c="back">رجوع</button>`;
}
async function monTalk(cmd){
  const e=B.enemies[cmd.target];if(!canTalk(e)){await say('لم يبقَ من تحدّثه.',700);return;}
  const q=talkOpen(e),o=q.o[cmd.tone];anim('hero','cast');SFX.play('mystic');
  if(e.hp<e.heard){e.hearts=Math.max(0,e.hearts-1);await say(`${e.name} ما زال يتألم من ضربتك.`,900);if(!B)return;}
  e.heard=e.hp;e.ask=null;
  if(!o||!o.ok){e.hearts=Math.max(0,e.hearts-1);SFX.play('error');popup(e.x,eTop(e),'لا!','#ff8a9a');await say(e.d.boss?'يشتدّ الضوء حول عنقها. لم تكن هذه الكلمة التي تنتظرها.':`${e.name}: ${TONE_NO[o.k]}`,1200);return;}
  e.hearts++;SFX.play('heal');popup(e.x,eTop(e),'♥','#ff9ab8');fx('heal',e.x,eMid(e));
  if(e.hearts<e.need){await say(e.d.boss?'تخفض ذراعيها قليلًا، وتنطفئ حبّة ضوء من حول عنقها.':`${e.name}: ${MOOD_OK[o.k]}`,1100);if(o.k)monLearn(e.type,o.k);return;}
  if(o.k)monLearn(e.type,o.k);await monMakePeace(e);
}
const monLearn=(t,k)=>{const M=P.mon.moods||(P.mon.moods={});(M[t]=M[t]||{})[k]=1;};
async function monMakePeace(e){
  const t=e.type;e.alive=false;e.dieT=time;B.xp+=e.d.xp;B.peace=(B.peace||0)+1;monPeace()[t]=(monPeace()[t]||0)+1;
  B.sparks=(B.sparks||0)+Math.ceil(monSparksOf(e)*(hasNode('t3')?1.5:1));SFX.play('itemGet');fx('summon',e.x,eMid(e));
  if(e.d.boss){P.flags.m11_sang=1;await say('تنفتح حبّات الضوء واحدة واحدة، وتطير الأصوات إلى أصحابها. وللمرة الأولى… يخرج منها لحن صغير هو لحنها.',2400);return;}
  if(t==='ghmimic')P.flags.m11_friend=1;
  if(e.d.drop)for(let i=0;i<(hasNode('t3')?2:1);i++)B.drops.push(e.d.drop[0]);
  const join=t!=='ghmimic'&&!/^gh(fang|alpha)$/.test(t)&&!B.arena&&(P.pets||[]).length<packCap()&&Math.random()<.25+.08*Math.max(0,townLv('embassy')-1);
  if(join)packAdd(t,e.d.lv);
  await say(join?`${e.name} يصالحك… ويمشي خلفك. انضم إلى القطيع!`:`${e.name} يصالحك، ويترك لك هدية، ويعود إلى الغبش بسلام.`,1300);
}
// the pack brother follows his lead: once words have begun, he bites only in the rounds his friend bites
const petHolds=()=>{const c=B.cmds.hero;return isMon()&&!!c&&(c.kind==='talk'||!/attack|ability|special/.test(c.kind)&&B.enemies.some(e=>e.alive&&e.hearts!=null));};
/* ---------- what the talk leaves in them: a hand that hesitates; and the silence the singer lays on him ---------- */
async function monHush(e){
  if(e.stun>0){e.stun--;await say(`${e.name} ما زال مذهولًا.`,700);return true;}
  if(e.hearts>0&&!e.d.boss&&Math.random()<Math.min(.85,e.hearts*(hasNode('t4')?.44:.22))){await say(`${e.name} يتذكر كلامك، فيتردد ولا يضرب.`,900);return true;}
  return false;
}
async function monMute(e){
  if(!isMon()||e.turn%4!==2)return false;B.mute=2;SFX.play('mystic');fx('flash',0,0);popup(B.hx,B.hy-80,'صمت','#c9b8ff');await say(e.d.moves.mute,1400);return true;
}
async function monShout(a,g){
  anim('hero','cast');SFX.play('special');fx('flash',0,0);shake(10,.6);await wait(250);if(!B)return;let n=0;
  for(const e of aliveEnemies()){await magicHit(e,(stat('wis')+stat('atk')*.6)*g.shout+10,'voice');if(e.hp>0&&!e.d.boss&&Math.random()<.45){e.stun=1;n++;}}
  await say(`«أنا ناصر!» صوتك يهزّ الأرض${n?'، وبعضهم وقف مذهولًا':''}!`,1000);for(const e of B.enemies)await killCheck(e);
}
