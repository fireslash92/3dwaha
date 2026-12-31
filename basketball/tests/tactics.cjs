// From project root run node tests/tactics.cjs
const fs=require('node:fs'),assert=require('node:assert/strict');
const Match=require('node:vm').runInThisContext(['players.js','sim.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n')+'\nMatch;');
const frames=(m,n,keys={})=>{for(let i=0;i<n;i++)m.step(1/120,keys)};
const tap=(m,key)=>{frames(m,1,{[key]:true});frames(m,1)};
Math.random=()=>.5;
{
 const m=new Match({n:3});tap(m,'KeyC');
 assert.equal(m.user.action,'behind');assert.equal(m.user.hand,-1);
 frames(m,26);assert(m.user.bounce<.26);
 frames(m,50);assert(m.user.has);
 for(let i=0;i<3;i++)tap(m,'Tab');
 assert.equal(m.tactic,3);assert(m.screen);
 frames(m,320);assert(m.screen.set);assert(m.players[1].x>m.screen.x+1);
 tap(m,'Tab');assert.equal(m.tactic,0);assert.equal(m.screen,null);
 m.start(1);tap(m,'KeyV');assert(m.zone);
 const x=m.players[1].tx;
 tap(m,'KeyV');assert(!m.zone);
 assert.notEqual(m.players[1].tx,x);
}
{
 const m=new Match({n:3});
 const [point,left,right,block,wing,post]=m.players;
 Object.assign(point,{x:0,y:0});
 Object.assign(left,{x:6,y:-4});
 Object.assign(right,{x:6,y:4});
 Object.assign(block,{x:3,y:-2});
 wing.x=post.x=12;
 assert.equal(m.lane(point,left),0);
 assert(m.lane(point,right)>2);
 m.pass(point,'lead');assert.equal(m.ball.target,right);
}
for(const scenario of ['player','cpu','idle','held','early']){
 const team=+(scenario==='cpu'),m=new Match({n:3,seconds:30});m.start(team);
 const shooter=m.owner,defender=m.players[(1-team)*3];
 defender.x=shooter.x+.9;defender.y=0;shooter.wait=1;
 const rolls=[.99,.1];
 Math.random=()=>rolls.shift()??.5;
 m.steal(defender,shooter);
 assert.equal(m.stats[1-team].fouls,1);
 assert(m.freeThrow);
 const time=m.time;
 if(scenario==='early'){frames(m,2,{Space:true})}
 if(scenario==='player'){
  frames(m,64,{Space:true});frames(m,58);
  assert(m.perfect>0);assert.equal(m.shotFeedback.perfect,true);
  assert.equal(m.shotFeedback.pressure,0);assert(Math.abs(m.shotFeedback.d-4.2)<.01);
  assert(Math.abs(m.shotFeedback.timing-.72)<.01);
 }
 for(let i=0;i<1200&&m.freeThrow;i++)frames(m,1,{Space:scenario==='held'});
 assert(!m.freeThrow);assert.equal(m.time,time);assert(m.delay>0);
 assert.equal(m.stats[team].shots,1);
 if(scenario==='early')assert.equal(m.score[team],0);
 if(['player','cpu'].includes(scenario))assert.equal(m.score[team],1);
 frames(m,132);assert.equal(m.perfect,0);assert.equal(m.team,1-team);
 console.log(scenario,'score',m.score);
}
console.log('Behind-the-back, screen, zone, passing lane, stripe, feedback, inactivity and possession checks passed.');
