const fs=require('fs'),assert=require('assert/strict')
const Match=require('vm').runInThisContext(fs.readFileSync('sim.js','utf8')+'\nMatch;')
const make=()=>new Match({n:3,roster:[1,5,4],eligible:[1,5,4]})
function run(m,n){for(let i=0;i<n;i++)m.step(1/120)}
const m=make(),a=m.players[1]
a.energy=.22;a.points=3
m.autoRelief=true
assert.equal(m.requestSub(0,4),false)
assert.equal(m.requestSub(1,5),false)
run(m,120)
assert.equal(m.players[1],a)
m.stop(1,'','');run(m,87)
assert.equal(m.players[1].id,4)
assert.equal(m.bench[0],a)
assert.equal(m.user,m.players[0]);assert.equal(m.owner.team,1)
const before=a.energy,played=a.seconds
run(m,120)
assert(a.energy>before);assert.equal(played,a.seconds)
m.requestSub(4,1);m.stop(0,'','');run(m,87)
assert.equal(m.players[1],a);assert.equal(a.points,3)
assert(Math.abs(m.participants().reduce((s,p)=>s+p.seconds,0)-3*(90-m.time))<1e-7)
const f=make()
f.requestSub(1,4);f.foulShot(f.players[1]);run(f,40)
assert.equal(f.owner.id,1);assert.equal(f.players[1].id,1)
const g=make()
g.requestSub(1,4);g.score=[9,0];g.stop(1,'','');run(g,100)
assert(g.done);assert.equal(g.changes.length,0)
console.log('Auto rotation, return, live seconds, recovery, free throw and buzzer passed')
