// عناصر الصفحة ومقاس الشاشة
'use strict';

/* =========================================================
   DOM & VIEW
   ========================================================= */
const $=id=>document.getElementById(id);
const gameEl=$('game'),canvas=$('view'),ctx=canvas.getContext('2d');
const zone=$('stickZone'),base=$('stickBase'),knob=$('stickKnob'),actBtn=$('actBtn');
const dlg=$('dialog'),dlgText=$('dlgText'),dlgName=$('dlgName'),dlgNext=$('dlgNext'),dotsEl=$('dlgDots');
const toastEl=$('toast'),titleEl=$('title'),startBtn=$('startBtn'),fadeEl=$('fade');
const hud=$('hud'),hudLabel=$('hudLabel'),hudCount=$('hudCount'),chapterEl=$('chapter'),chapterBtn=$('chapterBtn');
const view={w:0,h:0,dpr:1,zoom:1,S:0,camX:0,camY:0,vig:null,warm:null};
const insets={t:0,r:0,b:0,l:0};
const probe=document.createElement('div');
probe.style.cssText='position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)';
document.body.appendChild(probe);
function readInsets(){const cs=getComputedStyle(probe);insets.t=parseFloat(cs.paddingTop)||0;insets.r=parseFloat(cs.paddingRight)||0;insets.b=parseFloat(cs.paddingBottom)||0;insets.l=parseFloat(cs.paddingLeft)||0;}

let rebuildTimer=0;
/* ---------- adaptive resolution: in «تلقائية» mode the canvas drops to a lower pixel density when frames get slow ---------- */
const AUTOQ={lv:0,caps:[2,1.6,1.3,1],buf:[],cool:2,fails:[0,0,0,0],good:0};
function dprCap(){return OPT.quality==='saver'?1:OPT.quality==='high'?2:AUTOQ.caps[AUTOQ.lv];}
function autoQTick(ms){
  if(OPT.quality!=='auto'||document.hidden)return;
  if((AUTOQ.cool-=ms/1000)>0){AUTOQ.buf.length=0;AUTOQ.sum=0;return;}
  if(!(state==='play'||B))return;
  AUTOQ.buf.push(ms);AUTOQ.sum=(AUTOQ.sum||0)+ms;
  if(AUTOQ.buf.length<90&&!(AUTOQ.sum>1500&&AUTOQ.buf.length>=12))return;  // decide after 90 frames, or 1.5 s when frames are very slow
  const sorted=AUTOQ.buf.slice().sort((a,b)=>a-b),v=sorted[Math.floor(sorted.length*.6)];AUTOQ.buf.length=0;AUTOQ.sum=0;  // 60th percentile: ignores one-off hitches
  if(v>38&&AUTOQ.lv<AUTOQ.caps.length-1){AUTOQ.fails[AUTOQ.lv]++;AUTOQ.lv++;AUTOQ.good=0;AUTOQ.cool=1.2;resize();}
  else if(v<19&&AUTOQ.lv>0&&AUTOQ.fails[AUTOQ.lv-1]<2){if(++AUTOQ.good>=4){AUTOQ.lv--;AUTOQ.good=0;AUTOQ.cool=4;resize();}}
  else AUTOQ.good=0;
}
function resize(){
  if(typeof OPT==="undefined")return; // a viewport event can fire while later scripts are still loading
  readInsets();
  const w=Math.max(1,gameEl.clientWidth),h=Math.max(1,gameEl.clientHeight);
  view.w=w;view.h=h;view.dpr=Math.min(window.devicePixelRatio||1,dprCap());
  view.zoom=clamp(Math.min(w,h)/330,.9,2.6);
  view.zoom=Math.max(view.zoom,w/VW,h/VH);
  canvas.width=Math.round(w*view.dpr);canvas.height=Math.round(h*view.dpr);
  const S=Math.min(view.zoom*view.dpr,2.5,Math.sqrt(12e6/(VW*VH)));
  const build=()=>{view.S=S;SPR=buildSprites(S);ensureScene(scene);};
  if(!SPR)build();
  else if(Math.abs(S-view.S)>.05){clearTimeout(rebuildTimer);rebuildTimer=setTimeout(build,140);}
  // warm light + vignette baked once into a small canvas; one stretched drawImage per frame instead of two full-screen gradient fills
  const ow=Math.max(8,Math.ceil(w/4)),oh=Math.max(8,Math.ceil(h/4)),oc=document.createElement('canvas');oc.width=ow;oc.height=oh;
  const og=oc.getContext('2d');
  const wm=og.createLinearGradient(0,0,ow*.7,oh);wm.addColorStop(0,'rgba(255,196,120,.13)');wm.addColorStop(1,'rgba(255,196,120,0)');og.fillStyle=wm;og.fillRect(0,0,ow,oh);
  const vg=og.createRadialGradient(ow/2,oh/2,Math.min(ow,oh)*.35,ow/2,oh/2,Math.hypot(ow,oh)*.62);
  vg.addColorStop(0,'rgba(40,20,6,0)');vg.addColorStop(1,'rgba(40,20,6,.34)');og.fillStyle=vg;og.fillRect(0,0,ow,oh);
  view.overlay=oc;
  stickHome(true);
  glResize();
  if(B){B.bg=null;layoutEnemies();}
}
