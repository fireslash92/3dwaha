// التحكم: عصا لمس تظهر تحت الإبهام وأزرار، ولوحة المفاتيح والفأرة على الكمبيوتر
'use strict';

const KEY={},MOUSE={lock:false,drag:false,x:0,y:0},STICK={id:null,x:0,y:0,ox:0,oy:0},LOOKT={id:null,x:0,y:0};
const buzz=ms=>{try{if(navigator.vibrate&&GL.coarse)navigator.vibrate(ms);}catch(_){}};
// the wish to move, on the map: x east, y south, already turned by the camera
function moveInput(){
  let a=0,b=0,run=false;if(PAUSED)return {x:0,y:0,run};
  if(STICK.id!=null){a=STICK.x;b=-STICK.y;}
  else{a=(KEY.KeyD||KEY.ArrowRight?1:0)-(KEY.KeyA||KEY.ArrowLeft?1:0);b=(KEY.KeyW||KEY.ArrowUp?1:0)-(KEY.KeyS||KEY.ArrowDown?1:0);const l=Math.hypot(a,b);if(l>1){a/=l;b/=l;}
    run=!!(KEY.ShiftLeft||KEY.ShiftRight);if(!run){a*=.7;b*=.7;}}
  const [fx,fy]=camF(),[rx,ry]=camR();return {x:rx*a+fx*b,y:ry*a+fy*b,run};
}
function inputInit(){
  const pad=$('pad'),knob=$('knob'),R=52,cv=$('view3d');
  addEventListener('keydown',e=>{
    if(/^(Arrow|Space|Tab)/.test(e.code))e.preventDefault();if(KEY[e.code])return;KEY[e.code]=true;if(e.code==='Escape'){if(PAUSED)closeMenu();else if(state==='play'&&STARTED)openMenu();return;}
    if(PAUSED||!STARTED)return;
    if(e.code==='Space')heroJump();else if(e.code==='KeyJ')heroAttack();else if(e.code==='KeyK'||e.code==='KeyC'||e.code==='ControlLeft')heroDodge();else if(e.code==='KeyQ'||e.code==='Tab')toggleLock();else if(e.code==='KeyE')doThing();else if(/^Digit[1-4]$/.test(e.code))useSkill(+e.code[5]-1);});
  addEventListener('keyup',e=>{KEY[e.code]=false;});addEventListener('blur',()=>{for(const k in KEY)KEY[k]=false;H.gBtn=false;stickOff();LOOKT.id=null;MOUSE.drag=false;});
  // touch: the left part of the screen moves him, everything else turns the camera
  const stickOff=()=>{STICK.id=null;STICK.x=STICK.y=0;pad.classList.remove('on');pad.style.left=pad.style.top='';knob.style.transform='';};
  const zone=$('touch');
  zone.addEventListener('pointerdown',e=>{
    if(e.pointerType==='mouse')return;e.preventDefault();try{zone.setPointerCapture(e.pointerId);}catch(_){}
    const r=zone.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
    if(STICK.id==null&&x<r.width*.45&&y>r.height*.32){STICK.id=e.pointerId;STICK.ox=clamp(x,R+18,r.width);STICK.oy=Math.min(y,r.height-R-18);pad.classList.add('on');pad.style.left=STICK.ox+'px';pad.style.top=STICK.oy+'px';stickTo(x,y);}
    else if(LOOKT.id==null){LOOKT.id=e.pointerId;LOOKT.x=e.clientX;LOOKT.y=e.clientY;}});
  const stickTo=(x,y)=>{let dx=(x-STICK.ox)/R,dy=(y-STICK.oy)/R;const l=Math.hypot(dx,dy);if(l>1){dx/=l;dy/=l;}const q=l<.14?0:1;STICK.x=dx*q;STICK.y=dy*q;knob.style.transform=`translate(${dx*R}px,${dy*R}px)`;pad.classList.toggle('run',l>.86);};
  zone.addEventListener('pointermove',e=>{
    if(e.pointerId===STICK.id){const r=zone.getBoundingClientRect();stickTo(e.clientX-r.left,e.clientY-r.top);}
    else if(e.pointerId===LOOKT.id){camTurn((e.clientX-LOOKT.x)*.0062,(e.clientY-LOOKT.y)*.0045);LOOKT.x=e.clientX;LOOKT.y=e.clientY;}});
  const up=e=>{if(e.pointerId===STICK.id)stickOff();if(e.pointerId===LOOKT.id)LOOKT.id=null;};
  zone.addEventListener('pointerup',up);zone.addEventListener('pointercancel',up);zone.addEventListener('lostpointercapture',up);
  // buttons answer on the press, not on the release; a finger that slides off one turns the camera
  const btn=(id,f)=>{const b=$(id);let px=0,py=0,on=null;b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();on=e.pointerId;px=e.clientX;py=e.clientY;try{b.setPointerCapture(on);}catch(_){}b.classList.add('down');if(!PAUSED&&STARTED)f();});
    b.addEventListener('pointermove',e=>{if(e.pointerId===on&&e.pointerType!=='mouse'){camTurn((e.clientX-px)*.0062,(e.clientY-py)*.0045);px=e.clientX;py=e.clientY;}});
    for(const n of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(n,()=>{on=null;b.classList.remove('down');});};
  btn('bAtk',heroAttack);btn('bJump',heroJump);btn('bDodge',heroDodge);btn('bGuard',()=>{H.gBtn=true;});btn('bLock',toggleLock);for(let i=0;i<4;i++)btn('bS'+(i+1),()=>useSkill(i));btn('bDo',doThing);for(const n of ['pointerup','pointercancel','lostpointercapture'])$('bGuard').addEventListener(n,()=>{H.gBtn=false;});
  // mouse: a click holds the pointer (where the browser allows it), otherwise dragging turns the camera
  zone.addEventListener('mousedown',e=>{if(PAUSED||!STARTED||e.sourceCapabilities&&e.sourceCapabilities.firesTouchEvents)return;
    if(MOUSE.lock){if(e.button===0)heroAttack();else if(e.button===2)heroDodge();else if(e.button===1){e.preventDefault();toggleLock();}return;}
    MOUSE.drag=true;MOUSE.x=e.clientX;MOUSE.y=e.clientY;MOUSE.mv=0;if(e.button===2)heroDodge();
    if(e.button===0&&!MOUSE.no)try{const p=cv.requestPointerLock();if(p&&p.catch)p.catch(()=>{MOUSE.no=true;});}catch(_){MOUSE.no=true;}});
  addEventListener('mousemove',e=>{if(PAUSED)return;if(MOUSE.lock)camTurn(clamp(e.movementX,-160,160)*.0026,clamp(e.movementY,-160,160)*.0022);else if(MOUSE.drag){const a=e.clientX-MOUSE.x,b=e.clientY-MOUSE.y;MOUSE.mv+=Math.abs(a)+Math.abs(b);camTurn(a*.005,b*.004);MOUSE.x=e.clientX;MOUSE.y=e.clientY;}});
  addEventListener('mouseup',e=>{if(MOUSE.drag&&!MOUSE.lock&&MOUSE.no&&e.button===0&&MOUSE.mv<6&&STARTED&&!PAUSED)heroAttack();MOUSE.drag=false;});
  document.addEventListener('pointerlockchange',()=>{const l=!!document.pointerLockElement;if(MOUSE.lock&&!l&&STARTED&&!PAUSED&&document.hasFocus())openMenu();MOUSE.lock=l;MOUSE.drag=false;});
  document.addEventListener('pointerlockerror',()=>{MOUSE.no=true;});
  zone.addEventListener('wheel',e=>{e.preventDefault();CAMR.zoom=clamp(CAMR.zoom*(1+Math.sign(e.deltaY)*.08),.7,1.7);},{passive:false});
  addEventListener('contextmenu',e=>e.preventDefault());for(const n of ['gesturestart','dblclick'])document.addEventListener(n,e=>e.preventDefault());
}
