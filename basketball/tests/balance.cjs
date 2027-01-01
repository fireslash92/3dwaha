// node tests/balance.cjs [games] [1|3] : (the last argument limits it to one match size)
// three simulated players of different skill against every difficulty.
// Reads the keyboard interface only, so it feels what a person feels. Bounds are wide; they catch a mode that became hopeless or trivial.
const fs=require('node:fs'),assert=require('node:assert/strict');
const Match=require('node:vm').runInThisContext(['players.js','sim.js'].map(f=>fs.readFileSync((process.env.SRC||'.')+'/'+f,'utf8')).join('\n')+'\nMatch;');
const G=+process.argv[2]||40,sizes=process.argv[3]?[+process.argv[3]]:[1,3];let seed=11;Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const normal=()=>Math.sqrt(-2*Math.log(Math.random()+1e-9))*Math.cos(6.283*Math.random());
const people={novice:{lag:46,sd:.17,tricks:.15,jump:.35,steal:.25},regular:{lag:30,sd:.10,tricks:.5,jump:.6,steal:.5},expert:{lag:8,sd:.055,tricks:1,jump:.85,steal:.8}};
const dirs=[];for(const a of[-1,0,1])for(const b of[-1,0,1])if(a||b){const x=22*a+24*b,y=40*b-13*a,l=Math.hypot(x,y);dirs.push([a,b,x/l,y/l])}
function steer(K,x,y){const l=Math.hypot(x,y)||1;const q=dirs.reduce((m,o)=>(o[2]*x+o[3]*y)/l>(m[2]*x+m[3]*y)/l?o:m);if(q[0]>0)K.KeyD=1;if(q[0]<0)K.KeyA=1;if(q[1]>0)K.KeyS=1;if(q[1]<0)K.KeyW=1}
function play(n,difficulty,who,opts={}){
 const m=new Match({n,difficulty,seconds:90,target:11,...opts}),past=[];let hold=0,goal=0,jump=-1,near=0,tap=0;
 for(let i=0;i<120*400&&!m.done;i++){
  const p=m.user,K={};past.push(m.players.map(q=>({x:q.x,y:q.y,a:q.action})));if(past.length>who.lag)past.shift();
  const seen=m.players.map((q,j)=>q===p?p:{...past[0][j],team:q.team,dir:q.dir});
  if(m.freeThrow){if(p.has&&m.owner===p){hold=hold||Math.round((.72+normal()*who.sd)*89);if(hold-->1)K.Space=1}}
  else if(p.has){
   jump=-1;const d=Math.hypot(12.4-p.x,p.y),foe=Math.min(...seen.filter(q=>q.team).map(q=>Math.hypot(q.x-p.x,q.y-p.y)));
   if(goal>0){goal--;if(goal)K.Space=1;if(d<2.4)steer(K,12.4-p.x,-p.y)}
   else if(!p.lock){
    if(d<2.3||d<7.4&&foe>1.9&&p.wait>.5||m.clock<2.5)goal=Math.max(18,Math.round((.72+normal()*who.sd)*89));
    else{
     const swing=foe<1.9?Math.sin(i/70)*.9:0;steer(K,12.4-p.x+0,-p.y+swing*4);K.ShiftLeft=p.energy>.3&&(foe>2.4||d<5)?1:0;
     if(foe<1.7&&Math.random()<who.tricks*3/120)K[['KeyQ','KeyR','KeyC','KeyJ'][Math.floor(Math.random()*4)]]=1;
     if(n>1&&foe<1.6&&p.wait>1.3&&Math.random()<1.5/120)K.KeyE=1;
    }
   }
  }else{
   goal=hold=0;const o=m.owner,j=o&&m.players.indexOf(o);
   if(o&&o.team){
    const q=seen[j],d=Math.hypot(q.x+12.4,q.y)||1,tx=q.x-(q.x+12.4)/d*(who.room||1.05),ty=q.y-q.y/d*(who.room||1.05),gap=Math.hypot(tx-p.x,ty-p.y);
    if(gap>.25)steer(K,tx-p.x,ty-p.y);if(gap>1.5)K.ShiftLeft=1;
    // Guard by holding F; let go now and then to reach for the ball.
    if(tap>0)tap--;else if(Math.hypot(q.x-p.x,q.y-p.y)<1.4&&Math.random()<who.steal/110)tap=5;
    if(gap<=1.5&&!tap)K.KeyF=1;
    if(/shoot|layup|dunk/.test(q.a)){if(jump<0)jump=Math.random()<who.jump?1:0;if(jump===1&&Math.hypot(q.x-p.x,q.y-p.y)<1.9){K.Space=1;jump=2}}else jump=-1;
    if(n>1&&gap>4&&i%60===0)K.KeyE=1;
   }else if(!o){const b=m.ball;if(m.tipSpot?.(p)&&Math.random()<who.jump*8/120)K.Space=1;steer(K,b.x+b.vx*.3-p.x,b.y+b.vy*.3-p.y);if(m.ball.mode==='loose')K.ShiftLeft=1}
   else steer(K,10-p.x,(p.slot%2?3:-3)-p.y);
  }
  m.step(1/120,K);
 }
 return m;
}
module.exports={Match,play,people};
if(require.main===module){
 const table={};
 for(const n of sizes)for(const [name,who] of Object.entries(people))for(const d of[0,1,2]){
  let w=0,a=0,b=0;for(let g=0;g<G;g++){const m=play(n,d,who);w+=m.score[0]>m.score[1];a+=m.score[0];b+=m.score[1]}
  table[n+name+d]=w/G;console.log(`${n}v${n} ${name.padEnd(8)} level ${d}  wins ${(100*w/G).toFixed(0).padStart(3)}%  ${(a/G).toFixed(1)} - ${(b/G).toFixed(1)}`);
 }
 if(!process.env.LOOSE)for(const n of sizes){const t=(a,d)=>table[n+a+d];
  assert(t('novice',0)>=.45,'easy is too hard for a beginner');assert(t('expert',2)<=.9,'hard is trivial');assert(t('expert',2)>=.2,'hard is hopeless');
  assert(t('regular',0)>t('regular',2),'levels are out of order');assert(t('expert',1)>=t('novice',1),'skill does not pay');
 }
 console.log('balance ok');
}
