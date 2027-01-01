function project(x,y,z=0){return lens?lens(x,y,z):[40*x-24*y,13*x+22*y-40*z]}
const el=id=>document.getElementById(id),canvas=el('view'),ctx=canvas.getContext('2d'),veil=el('veil'),hud=el('hud'),touch=el('touch')
const bound=(x,a,b)=>Math.min(b,Math.max(a,x)),dist=(p,q)=>Math.hypot(p.x-q.x,p.y-q.y)
function read(k){try{return JSON.parse(localStorage.getItem('rim1.'+k))}catch{return null}}
function write(k,v){try{localStorage.setItem('rim1.'+k,JSON.stringify(v));return true}catch{notice('الحفظ غير متاح','Storage unavailable');return false}}
const opt={en:false,difficulty:0,assist:true,quality:2,music:42,effects:65,voice:92,meter:true,still:false,big:false,caller:true,replays:true,touch:matchMedia('(pointer:coarse)').matches,bindings:{},...read('opt')}
const L=(a,b)=>opt.en?b:a,T=s=>s.split('|')[+opt.en]||s.split('|')[0]
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
let quickOnly=false,keys={},game,mode='home',match=null,slot=1,walk=null,t=0,seq=0,storyGame=false,near=null,highlight=[],replay=null,toastUntil=0,btns=[],page='',lastHUD='',finalShot=false
function fresh(){return {version:1,step:0,culture:0,day:1,hour:17,weather:0,area:0,name:'',color:'#13878a',team:[],xp:0,skills:[0,0,0],bond:Array(8).fill(0),log:[],league:[],wins:0,loss:0,season:1,flags:{cameraOff:false,cancelled:false},events:{},hero:{x:4,y:1,id:0,face:0,hand:1,speed:0,bounce:1,action:'idle',phase:0,z:0,has:true}}}
game=fresh()
function save(n=slot){if(quickOnly)return false;let old=read(n);if(old?.version===1)write(n+'b',old);return write(n,game)}
function notice(a,b){el('toast').textContent=L(a,b);toastUntil=t+2.6}
function log(s){game.log.unshift(s);game.log.length=Math.min(game.log.length,35)}
const tracks=['AUDIO0','AUDIO1','AUDIO2'].map((s,i)=>{let a=new Audio('data:audio/mpeg;base64,'+s);a.loop=i<2;a.volume=0;return a})
let ac
function unlock(){if(!ac){if(!window.AudioContext)return;ac=new AudioContext();for(let a of tracks.slice(0,2))a.play().catch(()=>{})}if(ac.state==='suspended')ac.resume()}
function mix(dt){murmur(match);tracks.forEach((a,i)=>{let v=i===2?opt.voice/100:(i===+(mode==='play'&&match?.n>0)?opt.music/100*(mode==='intro'?.25:mode==='explore'&&town().where==='room'?.38:.65)*(calling()?.55:1):0);a.volume=bound(a.volume+(v-a.volume)*Math.min(1,dt*4),0,1)})}
function fx(name){
 if(!ac||!opt.effects||name==='cheer'&&mode==='play'&&match?.n&&!match.entry&&!match.outro&&!match.coach&&!match.duel&&!match.arc)return
 let [f,h,d,v]=({bounce:[135,49,.14,.35],rim:[770,480,.21,.18],swish:[0,0,.23,.18],cheer:[0,0,1,.28],squeak:[1350,650,.11,.06],whistle:[1900,2050,.31,.1],board:[220,74,.12,.27],pass:[0,0,.13,.15],block:[105,53,.18,.45],body:[86,41,.17,.5],bird:[1950,2700,.17,.025]})[name]||[560,760,.065,.09]
 let at=ac.currentTime,g=ac.createGain(),a
 if(f){a=ac.createOscillator();a.frequency.setValueAtTime(f,at);a.frequency.exponentialRampToValueAtTime(h,at+d);a.connect(g)}
 else{a=ac.createBufferSource();let buf=ac.createBuffer(1,Math.ceil(ac.sampleRate*d),ac.sampleRate),b=buf.getChannelData(0);for(let i=0;i<b.length;i++)b[i]=Math.random()*2-1;a.buffer=buf;let filter=ac.createBiquadFilter();filter.frequency.value=name==='cheer'?650:2400;a.connect(filter);filter.connect(g)}
 g.connect(ac.destination);g.gain.setValueAtTime(v*opt.effects/100,at);g.gain.exponentialRampToValueAtTime(.0001,at+d);a.start();a.stop(at+d)
}
function B(label,fn,cls=''){return '<button class="'+cls+'" data-i="'+(btns.push(fn)-1)+'">'+label+'</button>'}
function reset(){el('toast').textContent='';keys={};walk=null;btns=[];veil.className='';veil.innerHTML='';page='';lastHUD='';touch.innerHTML='';hud.innerHTML=''}
function show(title,body,back=resume,kind='sheet'){reset();page=title;veil.innerHTML='<section class="'+kind+'"><div class="row"><h2>'+title+'</h2>'+(back?B('×',back):'')+'</div>'+body()+'</section>';veil.back=back}
function menu(...a){return '<div class="menu">'+a.join('')+'</div>'}
function resume(){reset();if(mode==='home')home();else if(mode==='explore')save()}
veil.onclick=e=>{let b=e.target.closest('button');if(b){unlock();fx('ui');btns[b.dataset.i]?.()}}
function explore(){squad();tourPin=null;near=null;game.hero.has=town().where==='court';mode='explore';match=null;replay=null;tracks[2].pause();game.hero.color=game.color;game.hero.speed=0;game.hero.action='idle';resume()}
function begin(){quickOnly=false;game=fresh();mode='intro';seq=0;reset();save();fx('whistle')}
function play(n,story=false,indoor=false,trial=0,guest=0,clinic=false){
 reset();storyGame=story;mode='play';highlight=[];replay=null;finalShot=false
 let g=game
 const cup=story&&g.step>=8?seasonTable(g):null;const members=squad(g);prepareHall(indoor);match=new Match({n,line:n&&!story&&!trial&&!guest&&!clinic&&activeEvent<0?myLine():null,eligible:quickOnly?[1,5,4]:members,roster:[...new Set([...members,1,5,4,12])],levels:Object.fromEntries(members.map(id=>[id,rank(g.career[id])])),color:quickOnly&&!guest&&!clinic?kitColor():g.color,skill:g.skills[0]+g.skills[1]+Math.floor(g.bond.reduce((a,b)=>a+b)/12),difficulty:opt.difficulty,weather:venue?0:g.weather,assist:opt.assist,seconds:story?55:90,target:story?(g.step===2?4:g.step===10?11:cup?.stage==="semi"?9:7):11,rival:trial||[0,12,13,2,14,15][guest]||(cup?[0,12,13,2,14,15][cup.opponent]:story&&g.step===2?1:2),notify:notice,sfx:fx,...duoNow})
 match.club=guest||cup?.opponent
 if(cup)match.tactic=g.nextPlan??0
 if(trial)match.players[1].number=trial===18?6:21
 if(!clinic&&!quickOnly&&n&&town().boost){match.o.skill+=3;town().boost=0;save()}
 if(guest)for(const p of match.players)if(p.team)p.color=clubColors[guest]
 if(story){
 for(let p of match.players)if(p.team)p.color=clubColors[cup?.opponent]||'#bb3747'
 if(g.tired)for(let p of match.participants())if(!p.team)p.energy=.65
 }
 
}
