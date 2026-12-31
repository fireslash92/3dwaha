// Timed practice. The game behind the drill stays paused in the training menu.
function startDrill(type,finish){
 if(document.getElementById('drill'))return;
 const rhythm=type===1,goal=rhythm?5:3,limit=rhythm?8:6;
 const root=document.createElement('div'),nav=document.getElementById('veil');
 const back=nav?.back,priorFocus=document.activeElement,wasInert=nav?.inert;
 root.id='drill';root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');
 root.style.cssText='position:fixed;inset:0;isolation:isolate;background:#09192c;z-index:10000;display:grid;grid-template-rows:auto minmax(0,1fr) auto;align-items:center;justify-items:center;padding: max(env(safe-area-inset-top),6px) max(env(safe-area-inset-right),8px) max(env(safe-area-inset-bottom),7px) max(env(safe-area-inset-left),8px);gap:clamp(4px,1.5vh,18px);font-size:clamp(14px,min(3.8vw,3.3vh),25px)';
 const title=rhythm?L('إيقاع التنطيط','Bounce rhythm'):L('تمريرة في الحركة','Pass on the move');
 const tip=rhythm?L('اضغط عند وصول كل مُعيّن إلى وسط البوابة','Tap as each diamond reaches the middle of the gate'):L('مرّر لحظة دخول زميلك الشريط الأخضر','Pass as your teammate enters the green lane');
 root.setAttribute('aria-label',title);
 root.innerHTML='<div style="display:flex;align-items:center;gap:.8em;width:min(98%,1150px)"><strong style="font-size:1.18em">'+title+'</strong><b dir="ltr" style="margin-inline-start:auto;font:bold 1.1em Arial"></b><button aria-label="'+L('إلغاء','Cancel')+'" style="font:700 22px Arial;padding:.33em .65em">×</button></div><div style="width:100%;height:100%;max-height:98vw;position:relative"><canvas></canvas></div><div style="text-align:center;max-width:98%;line-height:1.3"><div></div><button class="primary" style="margin-top:.45em;text-align:center;min-width:12em;padding:.53em 1em"></button><div role="status" style="color:#ffdfaf;margin-top:.3em;font-size:.92em;min-height:1.35em"></div></div>';
 document.body.appendChild(root);
 const sheet=root.querySelector('canvas'),c=sheet.getContext('2d'),[close,key]=root.querySelectorAll('button'),score=root.querySelector('b'),feedback=root.querySelector('[role=status]');
 key.previousElementSibling.textContent=tip;
 const label=L('المطلوب ','Goal ')+goal+L(' من ',' of ')+limit;
 feedback.textContent=label;key.textContent=L('ابدأ','Start')+'  ·  Space';
 const mint='#7ef8cd',cream='#fff2d7',orange='#ff863b',navy='#10223a';
 let live=false,closed=false,ended=false,n=0,hits=0,raf,last=0,time=0,at=-5,correct=false,exitAt=0,trial=0,pending=false;
 const beat=.94,first=1.55,windowTime=.18;
 const target=()=>first+n*beat;
 const runY=t=>296+109*Math.sin((t-1.36)*2.25);
 const update=()=>{score.textContent=hits+' / '+goal};
 function exit(ok){
  if(closed)return;
  closed=true;cancelAnimationFrame(raf);
  window.removeEventListener('keydown',keyboard,true);
  if(nav){nav.inert=wasInert;nav.back=back}
  root.remove();priorFocus?.focus({preventScroll:true});finish(ok);
 }
 if(nav){nav.inert=true;nav.back=()=>exit(false)}
 function mark(ok,early=false){
  n++;correct=ok;if(ok)hits++;update();
  feedback.style.color=ok?mint:'#ffb184';
  feedback.textContent=(ok?L('ممتاز','On time'):early?L('بدري شوي','Too early'):L('فاتتك','Missed'))+'  ·  '+n+' / '+limit;
  fx(ok?'swish':'rim');
  if(hits===goal||n===limit||hits+limit-n<goal){
   ended=true;exitAt=time+1.25;
   key.textContent=hits===goal?L('أحسنت!','Well played!'):L('جرّب مجددًا من التدريب','Try again from training');
   key.style.background=hits===goal?mint:'#ffb184';
  }
 }
 function action(){
  if(closed)return;
  if(ended){if(time>exitAt-.92)exit(hits===goal);return}
  if(!live){
   live=true;time=0;at=-5;last=performance.now();fx('whistle');
   key.textContent=(rhythm?L('نطّط','Bounce'):L('مرّر','Pass'))+'  ·  Space';return;
  }
  if(rhythm){
   if(time<target()-.5)return;
   const delta=time-target();at=time;
   mark(Math.abs(delta)<=windowTime,delta<0);
  }else if(time-at>.86){
   at=time;pending=true;trial=runY(time);correct=Math.abs(trial-296)<=36;fx('pass');
  }
 }
 function keyboard(e){
  if(!['Escape','Space','Enter','Tab'].includes(e.code))return;
  e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return;
  if(e.code==='Tab'){(document.activeElement===key?close:key).focus();return}
  if(e.code==='Escape'||e.code==='Enter'&&document.activeElement===close)exit(false);else action();
 }
 window.addEventListener('keydown',keyboard,true);
 close.onclick=()=>exit(false);
 root.onpointerdown=e=>{if(e.target!==close&&e.button===0){e.preventDefault();action()}};
 key.onclick=e=>{if(e.detail===0)action()};
 key.focus({preventScroll:true});update();
 function rect(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
 function path(points,color,width=0){
  c.beginPath();for(const [x,y]of points)c.lineTo(x,y);
  if(width){c.lineWidth=width;c.strokeStyle=color;c.stroke()}else{c.closePath();c.fillStyle=color;c.fill()}
 }
 function oval(x,y,w,h,color,width=0){
  c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);
  if(width){c.strokeStyle=color;c.lineWidth=width;c.stroke()}else{c.fillStyle=color;c.fill()}
 }
 function actor(x,y,p,size){
  c.save();c.translate(x,y);c.scale(size,size);drawPerson(c,p,time);c.restore();
 }
 // Interior training hall with high windows, desert ridges and varnished boards.
 function court(){
  rect(-1400,-1000,3600,2000,'#142e45');
  for(let i=-10;i<15;i++){
   let x=i*137;
   rect(x,-500,123,555,'#f7c283');
   rect(x,-500,123,402,'#2a465c');rect(x,-98,123,9,'#0f263d');
   rect(x,-89,123,50,'#ecaa79');rect(x,-39,123,9,'#2a465c');
   path([[x,35],[x+31,13],[x+64,28],[x+81,21],[x+123,38],[x+123,55],[x,55]],'#c67561');
   rect(x+72,-500,5,556,'#28445b');rect(x,49,123,5,'#4d6270');
   if(i!==1&&i!==2&&i!==3){rect(x+8,68,100,4,'#35536a');rect(x+8,78,100,3,'#35536a')}
  }
  rect(-1400,92,3600,5,orange);rect(-1400,97,3600,8,'#092338');
  rect(-1400,105,3600,1500,'#c8784a');
  for(let i=-50;i<65;i++){
   let x=i*34,slope=(x-360)*1.75;
   path([[x,105],[x+33,105],[x+33+slope+58,900],[x+slope,900]],['#d68c54','#e1975f','#dc8f57','#df945b'][((i%4)+4)%4]);
  }
  for(let j=0;j<11;j++)for(let i=-6;i<10;i++){
   const y=115+55*j,x=360+(i*136+34*(j%4)-360)*(1+(y-105)*1.75/795);
   rect(x,y,34*(1+(y-105)*1.75/795),1.4,'#75492930');
  }
  rect(-1400,130,3600,4,cream);rect(358,132,4,600,cream);
  oval(360,298,123,72,cream,4);
  oval(360,298,10,6,cream);
  for(let i=-4;i<10;i++){
   const x=i*137;path([[x,105],[x+114,105],[x-75,290],[x-216,290]],'#ffeb9e20');
  }
  for(let i=0;i<limit;i++){
   const x=360+(i-(limit-1)/2)*32;
   rect(x-12,70,24,10,i<n?(results[i]?mint:orange):'#71899c');
  }
 }
 const results=[];
 function passing(){
  const age=time-at,travel=Math.min(1,age/.37),caught=age>.37&&age<.75&&correct;
  const y=age<.37?trial:age<.75?trial+(runY(time)-trial)*((age-.37)/.38):runY(time);
  rect(52,260,616,72,'#095863ce');
  rect(52,258,616,4,mint);rect(52,330,616,4,mint);
  for(let i=0;i<7;i++)rect(198+i*44,294,24,4,mint);
  const aim=Math.abs(y-296)<=36;
  oval(554,y,55,20,aim?mint:cream,5);
  for(let i of [260,332])for(let x of [485,620]){
   path([[x-12,i],[x,i-29],[x+12,i]],orange);
   rect(x-6,i-13,12,5,cream);rect(x-14,i,28,4,navy);
  }
  actor(141,296,{id:0,number:7,face:0,color:'#147c7b',has:age>.75,action:age<.37?'pass':'idle',bounce:.25+.82*Math.abs(Math.cos(time*6)),phase:travel},1.92);
  actor(554,y,{id:1,number:11,face:Math.PI,color:'#234577',speed:age<.37?0:Math.abs(Math.cos((time-1.36)*2.25))*4,gait:time*11,has:caught,action:caught?'catch':'defend',phase:Math.max(0,Math.min(1,(age-.37)/.38))},1.73);
  if(age<.37||!correct&&age<.75){
   let u=age/.37,x=171+u*360,by=296+u*(trial-296);
   oval(x,by,14,5,'#26334464');
   drawBall(c,x,by-86+Math.max(0,u-1)*105-Math.sin(Math.PI*u)*25,13,age*14);
  }
 }
 function dribble(){
  const elapsed=(time-first)/beat,ph=elapsed-Math.floor(elapsed),i=Math.round(elapsed);
  const age=elapsed-i+.5;
  actor(360,302,{id:0,number:7,color:'#147c7b',face:1.57,action:'cross',phase:age,hand:i%2?1:-1,has:true,bounce:.18+3.7*ph*(1-ph)},2.56);
  rect(-1300,328,3400,82,navy);
  rect(-1300,368,3400,2,'#7091a4');
  const half=windowTime*224;
  rect(360-half,331,2*half,76,'#1a5a5e');
  for(const x of [360-half,360+half])rect(x-2,331,4,76,mint);
  path([[350,328],[370,328],[360,342]],mint);
  for(let k=0;k<limit;k++){
   const x=360+(first+k*beat-time)*224;
   if(x<-50||x>920)continue;
   const col=k<n?(results[k]?mint:orange):Math.abs(x-360)<=half?mint:cream;
   path([[x,348],[x+21,369],[x,390],[x-21,369]],col);
   oval(x,369,6,6,navy);
  }
 }
 let beatIndex=-100;
 function paint(now){
  if(closed)return;
  const dt=last?Math.max(0,Math.min(.09,(now-last)/1000)):0;last=now;
  time=live?time+dt:(time+dt)%1.85;
  if(ended&&time>=exitAt){exit(hits===goal);return}
  if(live&&!ended){
   if(rhythm){
    const i=Math.floor((time-first)/beat);
    if(i!==beatIndex){beatIndex=i;fx('bounce')}
    if(time>target()+windowTime){at=time;mark(false)}
   }else if(pending&&time-at>=.37){mark(correct);pending=false}
  }
  if(n>results.length)results.push(correct);
  const dpr=Math.min(devicePixelRatio||1,2),w=Math.round(sheet.clientWidth*dpr),h=Math.round(sheet.clientHeight*dpr);
  if(sheet.width!==w||sheet.height!==h){sheet.width=w;sheet.height=h}
  const scale=Math.min(w/(rhythm?545:660),h/430);
  c.setTransform(scale,0,0,scale,w/2-360*scale,h/2-215*scale);
  court();if(rhythm)dribble();else passing();
  raf=requestAnimationFrame(paint);
 }
 raf=requestAnimationFrame(paint);
}
