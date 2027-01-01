// node tests/moves26.cjs : finishes, pump fake, ankle breaker, alley-oop, heat, stride
const fs=require('node:fs'),assert=require('node:assert/strict');
const Match=require('node:vm').runInThisContext(['players.js','sim.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n')+'\nMatch;');
const frames=(m,n,keys={})=>{for(let i=0;i<n;i++)m.step(1/120,keys)};
const tap=(m,key)=>{frames(m,1,{[key]:true});frames(m,1)};
const clear=m=>{for(const q of m.players)if(q!==m.user){q.x=-10;q.y=q.slot*2-4;q.vx=q.vy=0}};
Math.random=()=>.5;
{// A running start carries into the dunk, a slower one into a layup. Neither stops dead.
 for(const [speed,want] of [[7,'dunk'],[3.6,'layup']]){
  const m=new Match({n:1});clear(m);const p=m.user;
  Object.assign(p,{x:9.75,y:.2,vx:speed,vy:0,speed});m.shoot(p,.72);assert.equal(p.action,want);
  const from=p.x;let top=0;for(let i=0;i<46;i++){frames(m,1);top=Math.max(top,p.z)}
  assert(p.x-from>1.2,want+' moved '+(p.x-from));assert(Math.hypot(12.4-p.x,p.y)<1.3);assert(top>.6);
  frames(m,120);assert.equal(m.score[0],2);
 }
}
{// Tapping the shot button is a fake: no attempt, and a close defender leaves the floor.
 const m=new Match({n:1,difficulty:0}),p=m.user,q=m.players[1];
 Object.assign(p,{x:6,y:0});Object.assign(q,{x:7.3,y:0,lock:0});
 frames(m,3,{Space:true});frames(m,2);assert.equal(p.action,'fake');assert.equal(q.action,'block');
 assert.equal(m.stats[0].shots,0);assert(p.has);frames(m,60);assert(p.has);
}
{// Crossing over against a leaning defender can drop them, once every few seconds.
 const m=new Match({n:1}),p=m.user,q=m.players[1];Math.random=()=>.2;
 Object.assign(p,{x:4,y:0,hand:1,action:'cross'});Object.assign(q,{x:5.3,y:0,vy:-3,lock:0,z:0});
 assert(m.shake(p));assert.equal(q.action,'stumble');assert(!m.shake(p));
 frames(m,110);assert.notEqual(q.action,'stumble');Math.random=()=>.5;
}
{// A lob to a cutter is caught above the rim line and finished in one motion.
 const m=new Match({n:2,roster:[1]});clear(m);const [p,q]=m.players;
 Object.assign(p,{x:5,y:-3});Object.assign(q,{x:9.2,y:1.2,energy:1});
 tap(m,'KeyX');assert(m.ball.oop);assert.equal(m.ball.target,q);
 let air=0;for(let i=0;i<260&&!m.score[0];i++){frames(m,1);if(q.has)air=Math.max(air,q.z)}
 assert(air>.5,'caught at '+air);assert.equal(m.score[0],2);assert.equal(m.lastMake.kind,'oop');assert.equal(p.assists,1);
}
{// Heat counts straight makes and ends with a miss.
 const m=new Match({n:0}),p=m.user;
 for(let i=1;i<4;i++){p.x=9;p.y=0;frames(m,70);frames(m,64,{Space:true});frames(m,300);assert.equal(p.heat,i)}
 p.x=4;frames(m,30,{Space:true});frames(m,400);assert.equal(p.heat,0);
}
console.log('finishes, fake, ankle breaker, alley-oop and heat passed');
