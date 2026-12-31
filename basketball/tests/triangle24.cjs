// node tests/triangle24.cjs
const fs=require('node:fs'),assert=require('node:assert/strict');
const Match=require('node:vm').runInThisContext(['players.js','sim.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n')+'\nMatch;');
const frames=(m,n,keys={})=>{for(let i=0;i<n;i++)m.step(1/120,keys)};
const tap=(m,key)=>{frames(m,1,{[key]:true});frames(m,1)};
Math.random=()=>.5;
for(const difficulty of [0,1]){
 const m=new Match({n:3,roster:[1,5],difficulty})
 tap(m,'KeyE');frames(m,73);
 assert.equal(m.cutRun().from,m.players[0]);assert.equal(m.passTarget(m.owner,'lead'),m.players[0]);
 assert(m.players[1].y<-4&&m.players[0].x>7)
 const passer=m.owner
 tap(m,'KeyE');frames(m,88);frames(m,64,{Space:true});frames(m,200)
 assert.equal(m.stats[0].assists,1);assert.equal(passer.assists,1);assert.equal(m.players[0].points,2)
}
const m=new Match({n:3,roster:[1,5]})
tap(m,'KeyL');frames(m,34);tap(m,'KeyQ');assert.equal(m.user.action,'cross');frames(m,13);assert(m.user.speed>6)
m.start(0);tap(m,'KeyE');frames(m,73);assert(m.link);m.t+=3;assert(!m.cutRun());m.release(m.owner);assert(!m.ball.helper)
m.give(m.players[4]);assert(!m.link)
console.log('3v3 OK')
