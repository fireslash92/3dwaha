// نسخة العالم المفتوح: الأسماء العامة التي تتوقعها ملفات العرض المشتركة (src/gl/*)، من دون منطق اللعبة الأولى ولا شاشاتها
'use strict';

const $=id=>document.getElementById(id);
const OPT={heroModel:'rig',art:'paint',quality:'auto',camera:'smooth',cine:'on',sound:'on',sens:1,shake:matchMedia('(prefers-reduced-motion: reduce)').matches?'off':'on'};
const AUTOQ={lv:2};                 // the middle look: no ambient occlusion pass, which would draw the whole land twice
const scene={id:'world',W:1152,H:864,interior:false,dark:false};
const hero={x:576,y:640,dir:'up',phase:0,moving:false};
const view={w:1,h:1},gameEl=$('game');
let state='play',time=0;
// screens of the first game that do not exist here; the shared files only ask whether they are open
const B=null,RACE=null,DIVE=null,BULL=null,TILA_G=null,FALC=null,ANBAR=null,IRR=null,BOIL=null,talkNpc=null,TALKERS={hero:{id:'hero'}};
const WX={rain:0,fog:0},W3={own:[],dyn:[],people:new Map()},wxSlow=()=>1,sceneLights=()=>[];
const NPCS=[{id:'saeed'},{id:'rashid'}];
// one fixed bright afternoon for this trial; the day and the weather come back with the whole world
const hourNow=()=>15.2,nightAmount=()=>0,duskAmount=()=>.12;
const mix=(a,b,k)=>a+(b-a)*k;
const smooth=(a,b,v)=>{const k=clamp((v-a)/(b-a),0,1);return k*k*(3-2*k);};
function shade3(h,k){const c=hex3(h);return '#'+c.map(v=>Math.round(clamp(v*(1+k),0,1)*255).toString(16).padStart(2,'0')).join('');}
const rollDmg=base=>Math.max(1,Math.round(base*(.9+Math.random()*.2)));
// the three monsters: names and numbers from the first game (battle.js, elements.js); defence eased for real-time blows
const ENEMIES={
  lizard:{name:'ضبّ شوكي',hp:24,atk:9,def:5,agi:5,xp:28},
  wolf:{name:'ذئب الوادي',hp:38,atk:11,def:7,agi:11,xp:52},
  scorpion:{name:'عقرب الوادي',hp:46,atk:14,def:8,agi:8,xp:68},
};
