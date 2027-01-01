// node tests/defense29.cjs : the tell, the block window, the open dribble, the wall, the box-out and the putback
const fs=require('node:fs'),assert=require('node:assert/strict');
const Match=require('node:vm').runInThisContext(['players.js','sim.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n')+'\nMatch;');
const real=Math.random,tap=(m,k)=>{m.step(1/120,{[k]:true})};
const duel=(d=1)=>{const m=new Match({n:1,difficulty:d}),[p,q]=m.players;Object.assign(q,{x:-7,y:0});Object.assign(p,{x:-7.95,y:0});m.give(q,false);m.user=p;q.wait=0;q.think=9;return m};
// The rival dips longer on the easier settings, and you can always see it coming.
const tell=[0,1,2].map(d=>{const m=duel(d);m.shoot(m.players[1],.72);return m.untilRelease(m.players[1])});
assert(tell[0]>tell[1]&&tell[1]>tell[2]&&tell[2]>.36&&tell[0]<.75);
// Jump at a given time before the release and see what happens.
Math.random=()=>.5;
const jump=at=>{const m=duel(0),[p,q]=m.players;m.shoot(q,.72);let gone=false;for(let i=0;i<150;i++){const l=m.untilRelease(q);if(!gone&&l>=0&&l<=at){tap(m,'Space');gone=true}else m.step(1/120,{})}return [m.stats[0].blocks,m.grabbed!==undefined,m.stats[1].shots]};
assert.deepEqual(jump(.33),[1,true,0],'the best moment takes the ball out of the air');
assert.deepEqual(jump(.48),[1,false,0]);assert.deepEqual(jump(.18),[1,false,0]);
assert.equal(jump(.62)[0],0,'too early');assert.equal(jump(.05)[0],0,'too late');
// Reaching works while the ball is away from the hand and rarely otherwise.
const reach=open=>{let n=0;for(let i=0;i<60;i++){Math.random=()=>(i+.5)/60;const m=duel(),[p,q]=m.players;q.wait=1;q.guard=0;q.bounce=open?.3:1;m.steal(p,q);n+=m.owner===p}return n/60};
assert(reach(true)>.65);assert(reach(false)<.25);
Math.random=()=>.3;
{// Holding the key is a stance. Only a quick tap at the wrong time is a reach.
 const press=n=>{const m=duel(),[p,q]=m.players;q.wait=1;m.ai=()=>{q.bounce=1;q.beat=.5;q.shown=-9};q.open=0;q.beat=.5;q.bounce=1;let tried=false;const s=m.steal;m.steal=(...a)=>{tried=true};for(let i=0;i<40;i++)m.step(1/120,i<n?{KeyF:true}:{});return tried};
 assert.equal(press(30),false);assert.equal(press(8),true);
}
Math.random=()=>.5;
{// Drive into a planted defender: he stops and the ball shows. Without the stance nothing happens.
 const run=K=>{const m=duel(),[p,q]=m.players;q.ai=1;const drive=m.ai;m.ai=(a,dt)=>{m.drive(a,-1,0,6,dt)};for(let i=0;i<100&&!m.walled;i++)m.step(1/120,K);return [m.walled!==undefined,q.open>0]};
 assert.deepEqual(run({KeyF:true}),[true,true]);assert.deepEqual(run({}),[false,false]);
}
{// Boxed out: the man on your back cannot take the board.
 const m=new Match({n:1}),[p,q]=m.players;m.launch(p,'loose');Object.assign(m.ball,{x:10.5,y:0,z:1.6,vx:0,vy:0,vz:0,age:1,last:null});Object.assign(p,{x:9.75,y:0});Object.assign(q,{x:9.0,y:0});
 m.user=p;const x=p.x;m.keys={KeyF:true};q.think=9;
 m.ball.z=3.4;for(let i=0;i<20;i++){m.ai=(a,dt)=>m.drive(a,1,0,5,dt);m.step(1/120,{KeyF:true})}
 assert(q.sealed>m.t-.05,'contact is held');assert(Math.abs(p.x-x)<.4,'the seal keeps its place');
}
const miss=(extra={})=>{const m=new Match({n:1}),[p,q]=m.players;m.launch(p,'loose');Object.assign(m.ball,{x:11.9,y:.2,z:3.5,vx:-1,vy:.4,vz:2.6,hit:true,age:.3,heat:-1,...extra});Object.assign(p,{x:10.2,y:.9,lock:0,z:0,wait:1});Object.assign(q,{x:0,y:6});m.user=p;m.ai=()=>{};return m};
{const m=miss();let seen=0;for(let i=0;i<150&&!m.score[0];i++){const s=m.tipSpot(m.user);m.step(1/120,s?{Space:true}:{});seen+=!!s}
 assert(seen);assert.equal(m.score[0],2);assert.equal(m.lastMake.kind,'putback');assert.equal(m.stats[0].rebounds,1)}
{const m=miss({x:12.4,y:0,z:3.6,vx:0,vy:0,vz:0});assert.equal(m.tipSpot(m.user),null,'a ball dropping in is left alone')}
{const m=miss({x:5});assert.equal(m.tipSpot(m.user),null)}
Math.random=real;
console.log('defense passed');
