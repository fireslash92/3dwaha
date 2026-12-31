// التوقيت في المعركة: حلقة تضيق حول الهدف، ومن يلمس الشاشة لحظة التقائها يضرب أقوى أو يصدّ الضربة. من لا يلمس لا يخسر شيئًا
'use strict';

const TIMING={open:null,mark:null};
const timingOn=()=>OPT.timing!=='off';
const TIMING_WIN={perfect:75,good:170};      // milliseconds either side of the moment of contact
// how close the first tap came to the moment of contact: 2 perfect, 1 good, 0 no tap or too far off
function judgeTap(off){const d=Math.abs(off);return d<=TIMING_WIN.perfect?2:d<=TIMING_WIN.good?1:0;}
// swing() starts the attacker's movement, `plain` milliseconds before it connects
async function timedBlow(kind,x,y,plain,swing){
  if(!timingOn()||!B){swing();await wait(plain);return 0;}
  const T={kind,x,y,ms:kind==='hit'?520:600,t0:performance.now(),off:null};TIMING.open=T;
  // the blow lands at T.ms; a tap a little after it still counts, so the window stays open a moment longer unless it is already decided
  await wait(T.ms-plain);if(!B){TIMING.open=null;return 0;}swing();await wait(plain);if(T.off===null)await wait(110);TIMING.open=null;
  const r=T.off===null?0:judgeTap(T.off);
  if(r){TIMING.mark={t0:time,x,y,r,kind};SFX.play(kind==='hit'?(r>1?'crit':'tap'):'shield');buzz(r>1?30:12);
    if(B){popup(x,y-34,r>1?(kind==='hit'?'ضربة متقنة!':'صدّة متقنة!'):(kind==='hit'?'توقيت جيد':'صدّة'),r>1?'#ffd36b':'#dff0ff');P.gauge=Math.min(100,(P.gauge||0)+(r>1?6:2));}}
  return r;
}
const HIT_K=[1,1.12,1.3],BLOCK_K=[1,.75,.5];
function timingTap(){const T=TIMING.open;if(!T||T.off!==null)return false;T.off=performance.now()-T.t0-T.ms;return true;}
gameEl.addEventListener('pointerdown',()=>{if(state==='battle')timingTap();},true);
window.addEventListener('keydown',e=>{if(state==='battle'&&TIMING.open&&!e.repeat&&(e.code==='Space'||e.code==='Enter'||e.code==='NumpadEnter'||e.code==='KeyE')){e.preventDefault();e.stopPropagation();timingTap();}},true);
// the closing ring, drawn over the arena in stage coordinates
function drawTiming(g){
  const T=TIMING.open,still=OPT.shake==='off';
  if(T){const k=clamp((performance.now()-T.t0)/T.ms,0,1),col=T.kind==='hit'?'255,211,107':'150,205,255',R=15;
    g.lineWidth=3;g.strokeStyle='rgba(20,10,4,.55)';circ2(g,T.x,T.y,R+1.6);g.strokeStyle=`rgba(${col},.95)`;circ2(g,T.x,T.y,R);
    if(T.off===null){g.lineWidth=2.6;g.strokeStyle=`rgba(${col},${.35+.65*k})`;circ2(g,T.x,T.y,R+(1-k)*40);}}
  const M=TIMING.mark;if(M){const k=(time-M.t0)/.45;if(k>=1||k<0)TIMING.mark=null;else{const c=M.kind==='hit'?'255,225,140':'190,225,255';g.lineWidth=(M.r>1?5:3)*(1-k);g.strokeStyle=`rgba(${c},${1-k})`;circ2(g,M.x,M.y,15+k*(M.r>1?52:30));
      if(M.r>1&&!still)for(let i=0;i<10;i++){const a=i/10*TAU+.3,r=18+k*46;g.fillStyle=`rgba(${c},${1-k})`;circ(g,M.x+Math.cos(a)*r,M.y+Math.sin(a)*r,2.4*(1-k)+.4);}}}
}
// the lens leans in as a blow is thrown
function lean(x,y,amt=.1){if(B&&feelOn())B.lean={x,y,amt,t0:time};}
function leanNow(){const L=B&&B.lean;if(!L)return null;const q=(time-L.t0)/1.15;if(q>=1){B.lean=null;return null;}const s=q<.45?q/.45:1-(q-.45)/.55;return {z:1+L.amt*s*s*(3-2*s),x:L.x,y:L.y};}
