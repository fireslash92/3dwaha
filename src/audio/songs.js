// أغانٍ أصلية مكتوبة لمحرّك ZzFXM: العرضة في العيد (طبل الرحماني والكاسر ونداء الناي)، والصقارة (ناي فوق بُردون الصحراء)،
// والمزرعة (عود على مقام النهاوند ودف)، والألعاب الشعبية (لحن عجم مرح وتصفيق). كل خطوة سُدس عشر نوتة، والنوتة ١٢ هي تردد الآلة الأصلي
'use strict';

/* instruments, in ZzFX parameters: volume, randomness, frequency, attack, sustain, release, shape, shapeCurve, slide, deltaSlide,
   pitchJump, pitchJumpTime, repeatTime, noise, modulation, bitCrush, delay, sustainVolume, decay, tremolo, filter (negative = low-pass) */
const ZZ_INST=[
  [.9,0,220,.002,.03,.5,1,1.6,0,0,0,0,0,0,0,0,0,.55,.06,0,-2600],      // 0 oud: a plucked triangle, soft at the top
  [.42,0,220,.07,.45,.35,0,1,0,0,0,0,.12,0,0,0,0,.85,.05,.08,-3000],   // 1 ney: a breathy sine with a slow tremble
  [1.4,0,60,0,.03,.3,0,1,-3,0,0,0,0,.3,0,0,0,.6,.02,0,-900],           // 2 rahmani: the big low drum
  [.55,0,600,0,.005,.07,4,1,0,0,0,0,0,6,0,0,0,.4,.01,0,1200],          // 3 kasir: the small high drum
  [.5,0,1200,0,.004,.09,4,1,0,0,0,0,0,25,0,0,.012,.3,0,0,800],         // 4 hand claps
  [.2,0,110,.4,1.6,.6,1,1,0,0,0,0,0,0,0,0,0,1,0,0,-700],               // 5 drone
  [.22,0,4000,0,.01,.12,4,1,0,0,0,0,0,40,0,0,0,.4,0,0,3000],           // 6 jingles of a frame drum
];
// one channel of a pattern: '.' holds, '-' stops, a number is a note
const zp=(inst,pan,s)=>[inst,pan,...s.trim().split(/\s+/).map(t=>t==='.'?0:t==='-'?-1:+t)];
const bars=(s,n=2)=>Array(n).fill(s).join(' ');
const HOLD32=n=>`${n} `+Array(31).fill('.').join(' ');
const ZZ_SONGS={
  /* ʿarḍa for Eid morning, hijaz on D: the drums lead, the ney calls and the second row answers */
  arda:{bpm:100,patterns:(()=>{
    const low=zp(2,0,bars('12 . . . . . 12 . 12 . . . . . . .')),tak=zp(3,.2,bars('. . 12 . 12 . . . . . 12 . 12 . 12 .')),dr=zp(5,0,HOLD32(17));
    const call=zp(1,-.2,'17 . . . 18 . 21 . 22 . . . 21 . 18 . 17 . . . . . . . - . . . . . . .');
    const answer=zp(1,.2,'24 . 22 . 21 . 22 . 24 . . . 25 . 24 . 22 . 21 . 18 . 17 . . . . . - . . .');
    const clap=zp(4,0,bars('. . . . 12 . . . . . . . 12 . 12 .')),oud=zp(0,-.3,'5 . 12 . 17 . 12 . 5 . 12 . 18 . 12 . 5 . 12 . 17 . 21 . 22 . 21 . 18 . 17 .');
    return [[low,tak,dr],[low,tak,dr,call],[low,tak,dr,answer],[low,tak,clap,oud,answer]];})(),seq:[0,1,2,1,2,3,3]},
  /* falconry: a wide desert, a held drone and a ney that circles like a bird */
  falcon:{bpm:76,patterns:(()=>{
    const dr=zp(5,0,HOLD32(17)),duff=zp(2,0,bars('12 . . . . . . . . . 12 . . . . .'));
    const a=zp(1,0,'24 . . . . . 25 . 24 . 22 . 21 . . . 22 . . . . . . . 21 . 18 . 17 . . .');
    const b=zp(1,0,'29 . . . 27 . 25 . 24 . . . 25 . 24 . 22 . 21 . 22 . 24 . 21 . . . . . . -');
    const arp=zp(0,.3,'5 . 17 . 21 . 24 . 22 . 21 . 18 . 17 . 5 . 17 . 22 . 25 . 24 . 22 . 21 . 18 .');
    return [[dr,duff],[dr,duff,a],[dr,duff,b],[dr,duff,arp,a]];})(),seq:[0,1,2,3,2]},
  /* the farm: oud on nahawand, a tambourine on the off-beats, unhurried */
  farm:{bpm:96,patterns:(()=>{
    const duff=zp(2,0,bars('12 . . . . . . . 12 . . . . . . .')),jin=zp(6,.25,bars('. . 12 . . . 12 . . . 12 . . . 12 .'));
    const a=zp(0,-.1,'17 . 20 . 22 . 24 . 22 . 20 . 19 . 17 . 20 . 22 . 24 . 25 . 24 . 22 . 20 . . .');
    const b=zp(0,-.1,'24 . 27 . 25 . 24 . 22 . 24 . 22 . 20 . 19 . 20 . 22 . 20 . 19 . 17 . . . . .');
    const bass=zp(0,.2,'5 . . . 12 . . . 10 . . . 12 . . . 5 . . . 12 . . . 8 . . . 10 . . .');
    return [[duff,jin,bass],[duff,jin,bass,a],[duff,jin,bass,b]];})(),seq:[0,1,2,1,2]},
  /* folk games (marbles, anbar, the swing): ajam on F, quick and bright, with hand claps */
  games:{bpm:124,patterns:(()=>{
    const duff=zp(2,0,bars('12 . . . . . 12 . 12 . . . . . . .')),clap=zp(4,0,bars('. . . . 12 . . . . . . . 12 . . .')),jin=zp(6,.3,bars('. . 12 . . . 12 . . . 12 . . . 12 .'));
    const a=zp(0,0,'20 . 19 . 17 . 15 . 17 . . . 15 . 13 . 12 . 13 . 15 . 17 . 15 . . . . . . .');
    const b=zp(0,0,'15 . 17 . 19 . 20 . 22 . 20 . 19 . 17 . 15 . 13 . 12 . 10 . 8 . . . . . - .');
    return [[duff,clap,jin],[duff,clap,jin,a],[duff,clap,jin,b]];})(),seq:[0,1,2,1,2]},
};
