// الفرقة: آلات حقيقية الإحساس تُحسب نغماتها بالفيزياء لا بالتسجيل: العود والقانون بنمذجة الوتر المنقور (Karplus-Strong) مع رنين الصندوق،
// والناي بنفَس وهزّة، والدربوكة والرق والرحماني بأنماط اهتزاز الجلد، ووتريات خلفية، وصدى يتغيّر بحسب المكان، وأصوات كلام بحروف علة
'use strict';

/* ---------- pure rendering: fills arrays, touches no audio device, so it can be checked offline ---------- */
const OrchDSP={
  // a plucked string: a burst of noise runs round a delay line, losing its brightness a little on every trip
  string(out,sr,f,o){
    const n=out.length,s=o.damp,P=sr/f-s-.0001,N=Math.max(2,Math.floor(P-.3)),fr=P-N,ap=(1-fr)/(1+fr),g=Math.pow(10,-3/(f*o.t60)),L=new Float32Array(N),R=o.R,st=o.start|0;
    let lp=0,peak=0;for(let i=0;i<N;i++){lp+=((R()*2-1)-lp)*o.bright;L[i]=lp;}
    const cut=Math.max(1,Math.round(N*o.pos)),E=L.slice();let mean=0;for(let i=0;i<N;i++){L[i]=E[i]-E[(i-cut+N)%N]*.9;mean+=L[i];}mean/=N;for(let i=0;i<N;i++){L[i]-=mean;peak=Math.max(peak,Math.abs(L[i]));}
    let k=0,prev=0,ax=0,ay=0;const a=o.amp/(peak||1);
    for(let i=st;i<n;i++){const x=L[k];out[i]+=x*a;const y=((1-s)*x+s*prev)*g;prev=x;const z=ap*y+ax-ap*ay;ax=y;ay=z;L[k]=z;k=k+1===N?0:k+1;}
  },
  // the wooden body answers at a few pitches of its own
  body(buf,sr,modes,dry){
    const n=buf.length,src=buf.slice();for(let i=0;i<n;i++)buf[i]*=dry;
    for(const [f,q,a] of modes){const w=TAU*f/sr,al=Math.sin(w)/(2*q),a0=1+al,b=al/a0,a1=-2*Math.cos(w)/a0,a2=(1-al)/a0;let x1=0,x2=0,y1=0,y2=0;
      for(let i=0;i<n;i++){const x=src[i],y=b*(x-x2)-a1*y1-a2*y2;x2=x1;x1=x;y2=y1;y1=y;buf[i]+=y*a;}}
  },
  norm(b,lvl,fade=.06,sr=24000){let p=0;for(const v of b)p=Math.max(p,Math.abs(v));const k=lvl/(p||1),F=Math.min(b.length,fade*sr|0);for(let i=0;i<b.length;i++)b[i]*=k*(i>b.length-F?(b.length-i)/F:1);return b;},
  oud(sr,f,R){const b=new Float32Array(sr*Math.min(2.1,1.2+160/f)|0),t60=Math.min(3.2,.9+260/f);
    for(const [c,st,a] of [[1,0,1],[1.0021,.0045*sr,.82]])OrchDSP.string(b,sr,f*c,{damp:.46,t60,bright:.42,pos:.16,amp:a,R,start:st});
    for(let i=0;i<sr*.012;i++)b[i]+=(R()*2-1)*.16*(1-i/(sr*.012));                                  // the tick of the risha
    OrchDSP.body(b,sr,[[98,5,.9],[196,6,.7],[392,7,.35],[780,5,.18]],.75);return OrchDSP.norm(b,.9,.12,sr);},
  qanun(sr,f,R){const b=new Float32Array(sr*2|0);for(const [c,st,a] of [[1,0,1],[1.0012,.002*sr,.9],[.9986,.004*sr,.85]])OrchDSP.string(b,sr,f*c,{damp:.2,t60:Math.min(3.4,1.1+420/f),bright:.85,pos:.09,amp:a,R,start:st});
    OrchDSP.body(b,sr,[[260,4,.4],[1150,3,.22]],.8);return OrchDSP.norm(b,.8,.3,sr);},
  // skins: a handful of drum-head modes that die at different speeds, plus the slap of the finger
  drum(sr,kind,R){
    const D={d:{len:.6,m:[[88,.24,1],[141,.1,.42],[190,.07,.22]],bend:.35,slap:.1,sl:.012,hp:0},t:{len:.26,m:[[410,.07,.7],[655,.05,.6],[905,.045,.5],[1420,.03,.35]],bend:.04,slap:.75,sl:.022,hp:.5},
      k:{len:.16,m:[[520,.035,.5],[830,.03,.45],[1210,.02,.3]],bend:.02,slap:.5,sl:.014,hp:.5},r:{len:.95,m:[[56,.42,1],[87,.22,.5],[121,.12,.28],[172,.07,.16]],bend:.3,slap:.14,sl:.02,hp:0},
      c:{len:.2,m:[],bend:0,slap:1,sl:.05,hp:.4}}[kind];
    const b=new Float32Array(sr*D.len|0);
    if(kind==='h')return b;
    for(const [f,t,a] of D.m){let ph=R()*.3;for(let i=0;i<b.length;i++){const s=i/sr;ph+=TAU*f*(1+D.bend*Math.exp(-s/.018))/sr;b[i]+=Math.sin(ph)*a*Math.exp(-s/t);}}
    let lp=0;for(let i=0;i<b.length;i++){const w=R()*2-1;lp+=(w-lp)*.45;b[i]+=(w-lp*D.hp)*D.slap*Math.exp(-i/sr/D.sl);}
    if(kind==='c'){for(const off of [.011,.023])for(let i=off*sr|0;i<b.length;i++)b[i]+=(R()*2-1)*.7*Math.exp(-(i/sr-off)/.02);}
    return OrchDSP.norm(b,.95,.02,sr);},
  // the riqq: five pairs of small cymbals shaken together
  riqq(sr,R,len=.22){const b=new Float32Array(sr*len|0),F=[4100,5230,6470,7710,9150,10300].map(f=>[f*(1+(R()-.5)*.03),R()*TAU,.03+R()*.05]);
    for(let i=0;i<b.length;i++){const s=i/sr;let v=0;for(const [f,p,t] of F)v+=Math.sin(TAU*f*s+p)*Math.exp(-s/t);b[i]=(v*.16+(R()*2-1)*.35*Math.exp(-s/.03))*Math.min(1,s/.002);}return OrchDSP.norm(b,.7,.02,sr);},
  // the room: early echoes, then a tail that darkens as it fades
  room(sr,secs,R,dark){const n=sr*secs|0,ch=[new Float32Array(n),new Float32Array(n)];ch.forEach((b,c)=>{let lp=0;for(let i=0;i<n;i++){const s=i/sr,e=Math.pow(10,-3*s/secs),k=.9-dark*Math.min(1,s/secs*1.6);lp+=((R()*2-1)-lp)*Math.max(.05,k);b[i]=lp*e*(s<.012?.2:1);}
    for(let q=0;q<7;q++){const at=(.011+q*.0093+R()*.004+c*.0017)*sr|0;if(at<n)b[at]+=(q%2?-1:1)*.7*Math.pow(.78,q);}});let p=0;for(const b of ch)for(const v of b)p+=v*v;const k=1/Math.sqrt(p/2||1);ch.forEach(b=>{for(let i=0;i<n;i++)b[i]*=k;});return ch;},
};

/* ---------- the players: they need an audio context (live or offline) and a bus to play into ---------- */
// lite: fewer bows and shorter echoes, for phones
function Orchestra(ac,lite){
  const SR=24000,R=mulberry(2718),cache={},mf=m=>440*Math.pow(2,(m-69)/12),me={};
  const mk=(key,make,sr=SR)=>{if(cache[key])return cache[key];const d=make(sr),b=ac.createBuffer(1,d.length,sr);b.getChannelData(0).set(d);return cache[key]=b;};
  const shot=(buf,t,v,bus,pan,rate=1,stop=0,rel=.12)=>{const s=ac.createBufferSource(),g=ac.createGain();s.buffer=buf;s.playbackRate.value=rate;g.gain.setValueAtTime(v,t);if(stop){g.gain.setValueAtTime(v,t+stop);g.gain.setTargetAtTime(.0001,t+stop,rel);}
    s.connect(g);let n=g;if(pan&&ac.createStereoPanner){const p=ac.createStereoPanner();p.pan.value=pan;g.connect(p);n=p;}n.connect(bus);s.start(t);if(stop)s.stop(t+stop+rel*6);return g;};
  const strBuf=(kind,m)=>mk(kind+m,sr=>OrchDSP[kind](sr,mf(m),R));
  // strings are computed on first use; warming the notes of a tune beforehand keeps the first bar steady
  me.warm=notes=>{let i=0;const go=()=>{const t0=performance.now();while(i<notes.length&&performance.now()-t0<7){const [k,m]=notes[i++];strBuf(k,m);}if(i<notes.length)setTimeout(go,30);};setTimeout(go,60);};
  me.oud=(t,m,dur,v,bus,pan=0)=>shot(strBuf('oud',m),t,v,bus,pan,1,Math.max(.22,dur*1.5),.14);
  me.qanun=(t,m,dur,v,bus,pan=.25)=>shot(strBuf('qanun',m),t,v,bus,pan,1,Math.max(.5,dur*2),.3);
  me.bass=(t,m,dur,v,bus)=>shot(strBuf('oud',m),t,v,bus,0,1,Math.max(.16,dur),.07);
  me.drum=(t,k,v,bus,pan=0)=>shot(k==='h'?mk('riqq',sr=>OrchDSP.riqq(sr,R),44100):mk('dr'+k,sr=>OrchDSP.drum(sr,k,R)),t,v,bus,pan,.98+R()*.04);
  let air=null;const airBuf=()=>{if(air)return air;air=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=air.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=R()*2-1;return air;};
  // the ney: a reed's few harmonics, breath round the note, a small slide into it and a tremble that arrives late
  me.ney=(t,m,dur,v,bus,pan=-.12,from)=>{
    const f=mf(m),g=ac.createGain(),lp=ac.createBiquadFilter(),vib=ac.createOscillator(),vg=ac.createGain(),len=Math.max(.16,dur),end=t+len+.16,atk=Math.min(.09,len*.3);
    lp.type='lowpass';lp.frequency.setValueAtTime(f*2,t);lp.frequency.linearRampToValueAtTime(f*4.4,t+atk*1.6);lp.frequency.linearRampToValueAtTime(f*2.6,end);
    vib.frequency.value=5.1+R()*.6;vg.gain.setValueAtTime(0,t);vg.gain.setValueAtTime(0,t+Math.min(.28,len*.5));vg.gain.linearRampToValueAtTime(f*.0085,t+Math.min(.7,len));vib.connect(vg);
    for(const [h,a] of lite?[[1,1],[2,.34],[3,.2]]:[[1,1],[2,.34],[3,.2],[4,.05]]){const o=ac.createOscillator(),og=ac.createGain();o.frequency.setValueAtTime((from?mf(from):f*.972)*h,t);o.frequency.exponentialRampToValueAtTime(f*h,t+(from?.07:.05));vg.connect(o.frequency);og.gain.value=a;o.connect(og);og.connect(lp);o.start(t);o.stop(end);}
    const n=ac.createBufferSource(),bp=ac.createBiquadFilter(),ng=ac.createGain();n.buffer=airBuf();n.loop=true;bp.type='bandpass';bp.frequency.value=f*2.02;bp.Q.value=2.2;ng.gain.setValueAtTime(.95,t);ng.gain.exponentialRampToValueAtTime(.2,t+atk+.1);n.connect(bp);bp.connect(ng);ng.connect(g);n.start(t,R()*.6);n.stop(end);
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+atk);g.gain.setValueAtTime(v*.92,t+len*.75);g.gain.exponentialRampToValueAtTime(.0001,end);
    lp.connect(g);let e=g;if(ac.createStereoPanner){const p=ac.createStereoPanner();p.pan.value=pan;g.connect(p);e=p;}e.connect(bus);vib.start(t);vib.stop(end);};
  // a small string section: three slightly different bows, slow to speak
  me.strings=(t,m,dur,v,bus,soft=1)=>{const f=mf(m),g=ac.createGain(),lp=ac.createBiquadFilter(),a=Math.min(soft?1.1:.12,dur*.35),end=t+dur+(soft?.7:.2);lp.type='lowpass';lp.Q.value=.4;lp.frequency.setValueAtTime(soft?500:1500,t);lp.frequency.linearRampToValueAtTime(soft?1150:2300,t+dur*.5);lp.frequency.linearRampToValueAtTime(600,end);
    (lite?[-6,6]:[-7,1,8]).forEach((c,i)=>{const o=ac.createOscillator(),p=ac.createStereoPanner?ac.createStereoPanner():null;o.type='sawtooth';o.frequency.value=f;o.detune.setValueAtTime(c-3,t);o.detune.linearRampToValueAtTime(c+3,t+dur*.6);o.detune.linearRampToValueAtTime(c-2,end);if(p){p.pan.value=lite?i-.5:(i-1)*.55;o.connect(p);p.connect(lp);}else o.connect(lp);o.start(t);o.stop(end+.02);});
    g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v*.5,t+a);g.gain.setValueAtTime(v*.5,t+Math.max(a,dur*.8));g.gain.linearRampToValueAtTime(.0001,end);lp.connect(g);g.connect(bus);};
  me.bell=(t,m,v,bus)=>{[[1,v,2.2],[2.76,v*.22,1.1],[5.4,v*.08,.5]].forEach(([k,a,l])=>{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=mf(m)*k;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(a,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+l);o.connect(g);g.connect(bus);o.start(t);o.stop(t+l+.05);});};
  // murmured speech: a buzzing voice shaped by the resonances of a mouth moving between vowels
  me.murmur=(t,f0,n,v,bus,pan=0,tone=1)=>{
    const V=[[760,1250,2600],[330,2150,2850],[360,820,2450],[520,1750,2550],[480,980,2500]],syl=.098,len=n*syl+.06,o=ac.createOscillator(),src=ac.createGain(),mix=ac.createGain(),fs=[0,1,2].map(()=>ac.createBiquadFilter());
    o.type='sawtooth';src.gain.setValueAtTime(.0001,t);const k=f0>270?1.22:f0>210?1.12:1;
    fs.forEach((b,i)=>{b.type='bandpass';b.Q.value=[7,10,9][i];const g=ac.createGain();g.gain.value=[1,.62,.22][i];src.connect(b);b.connect(g);g.connect(mix);});
    let last=-1;for(let i=0;i<n;i++){let q=(R()*5)|0;if(q===last)q=(q+1)%5;last=q;const s=t+i*syl+(R()-.5)*.012,l=syl*(.62+R()*.3),fall=1-.1*i/n+(R()-.5)*.13+(tone>1&&i===n-1?.16:0);
      o.frequency.setValueAtTime(f0*fall*.98,s);o.frequency.linearRampToValueAtTime(f0*fall*1.04,s+l*.5);o.frequency.linearRampToValueAtTime(f0*fall*.95,s+l);
      fs.forEach((b,j)=>b.frequency.setTargetAtTime(V[q][j]*k,s,.014));src.gain.setTargetAtTime(1,s,.011);src.gain.setTargetAtTime(i%4===3?.02:.12,s+l,.016);}
    src.gain.setTargetAtTime(.0001,t+len-.05,.02);o.connect(src);mix.gain.value=v;let e=mix;if(pan&&ac.createStereoPanner){const p=ac.createStereoPanner();p.pan.value=pan;mix.connect(p);e=p;}e.connect(bus);o.start(t);o.stop(t+len+.1);};
  // rooms: courtyard, wide valley, stone hall, icy cave
  const ROOMS={yard:[.9,.75],valley:[2.1,.8],hall:[2.6,.55],cave:[3.2,.35]};
  me.space=out=>{const send=ac.createGain(),conv=ac.createConvolver(),wet=ac.createGain();send.connect(conv);conv.connect(wet);wet.connect(out);wet.gain.value=0;let cur=null;
    return {send,set(kind,level,at){if(kind&&kind!==cur){cur=kind;const [s0,d]=ROOMS[kind],s=lite?Math.min(1.3,s0*.6):s0,ch=OrchDSP.room(ac.sampleRate,s,R,d),b=ac.createBuffer(2,ch[0].length,ac.sampleRate);b.getChannelData(0).set(ch[0]);b.getChannelData(1).set(ch[1]);conv.normalize=false;conv.buffer=b;}wet.gain.setTargetAtTime(level,at,.6);}};};
  return me;
}
