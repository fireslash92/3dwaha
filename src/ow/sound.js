// أصوات النموذج: خطوات وطيور مسجّلة من اللعبة الأولى، وضربات وقفز وتفادٍ يولّدها ZzFX
'use strict';

const SND={ac:null,out:null,buf:{},amb:null};
const SND_Z={swing:[.5,.12,240,.02,.02,.09,4,1,5,0,0,0,0,3,0,0,0,.5,0,0,-1400],heavy:[.8,.08,150,.03,.05,.16,4,1,4,0,0,0,0,3,0,0,0,.6,0,0,-1000],hit:[1.1,.08,170,0,.03,.14,2,1.6,-6,0,0,0,0,1.6,0,.1,0,.6,.03],smash:[1.5,.05,95,0,.06,.28,2,1.8,-3,0,0,0,0,1.4,0,.15,0,.6,.05],
  hurt:[1,.06,210,.01,.05,.2,2,1.4,-5,0,0,0,0,.5,0,0,0,.6,.03],jump:[.45,.05,260,.01,.03,.1,1,1.5,9,0,0,0,0,0,0,0,0,.6],land:[.7,.1,85,0,.02,.1,4,1,0,0,0,0,0,1,0,0,0,.6,0,0,-600],dodge:[.6,.1,190,.03,.05,.16,4,1,5,0,0,0,0,2.6,0,0,0,.5,0,0,-1300],
  guard:[.7,.05,420,0,.02,.07,3,1.8,0,0,0,0,0,1.2,0,0,0,.6],parry:[1.2,.02,980,0,.03,.3,1,1.9,0,0,420,.03,0,.2,0,0,.06,.7,.04],spark:[.8,.1,300,.01,.06,.2,3,1.6,-4,0,0,0,0,1.6,0,.1,0,.6],thread:[.4,.04,720,.01,.04,.12,1,1.6,4],cast:[.5,.03,440,.04,.12,.22,1,1.4,3,0,180,.08],charge:[.7,.03,140,.25,.3,.2,1,1.5,2,0,0,0,0,.1],heal:[.6,0,620,.04,.16,.34,1,1.5,0,0,210,.07,.07],roar:[1.1,.08,62,.1,.45,.5,2,2.2,1,0,0,0,.04,.7,7,0,.04,.7,.1],win:[1,0,392,.04,.3,.6,1,1.5,0,0,196,.12,.14,0,0,0,.08,.8,.1],
  growl:[.9,.1,75,.05,.18,.22,2,2.2,1,0,0,0,.05,.6,9,0,0,.7,.05],alert:[.5,.03,520,.01,.05,.12,1,1.4,0,0,190,.06],down:[1,.05,180,.02,.12,.4,2,1.5,-4,0,0,0,.09,.4],level:[.8,0,523,.02,.16,.36,1,1.4,0,0,262,.1,.12,0,0,0,.05,.8,.05]};
function soundStart(){
  const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
  try{if(navigator.audioSession)navigator.audioSession.type='playback';}catch(_){}
  if(!SND.ac){try{SND.ac=new C();}catch(_){return;}
    SND.out=SND.ac.createGain();SND.out.gain.value=OPT.sound==='off'?0:.55;const co=SND.ac.createDynamicsCompressor();SND.out.connect(co);co.connect(SND.ac.destination);
    if(window.SOUND_DATA)for(const k in SOUND_DATA){const s=atob(SOUND_DATA[k]),b=new Uint8Array(s.length);for(let i=0;i<s.length;i++)b[i]=s.charCodeAt(i);
      SND.ac.decodeAudioData(b.buffer,a=>{SND.buf[k]=a;if(k==='amb_birds')loopBirds();},()=>{});}}
  if(SND.ac.state!=='running')SND.ac.resume().catch(()=>{});
}
function loopBirds(){const s=SND.ac.createBufferSource(),g=SND.ac.createGain();s.buffer=SND.buf.amb_birds;s.loop=true;g.gain.value=.5;s.connect(g);g.connect(SND.out);s.start();SND.amb=g;}
function playBuf(b,v,rate=1){const s=SND.ac.createBufferSource(),g=SND.ac.createGain();s.buffer=b;s.playbackRate.value=rate;g.gain.value=v;s.connect(g);g.connect(SND.out);s.start();}
function snd(k,v=.5){
  if(!SND.ac||SND.ac.state!=='running'||OPT.sound==='off')return;
  if(k==='step'){const b=SND.buf['step_sand'+(1+(Math.random()*3|0))];if(b)playBuf(b,v,.92+Math.random()*.16);return;}
  const z=SND_Z[k];if(!z)return;const s=ZZ.G(...z),b=SND.ac.createBuffer(1,Math.max(1,s.length),ZZ.R);b.getChannelData(0).set(s);playBuf(b,v);
}
function soundVolume(){if(SND.out)SND.out.gain.value=OPT.sound==='off'?0:.55;}
