// node tests/traits28.cjs : who plays how, signature moves, the chosen line-up, the order of the difficulty levels
const fs=require('node:fs'),assert=require('node:assert/strict');
const Match=require('node:vm').runInThisContext(['players.js','sim.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n')+'\nMatch;');
const frames=(m,n,keys={})=>{for(let i=0;i<n;i++)m.step(1/120,keys)},tap=(m,k)=>{frames(m,1,{[k]:true});frames(m,1)};
const solo=(id,at,rest={})=>{const m=new Match({n:1,line:[id,0,1,4,5]}),p=m.user;assert.equal(p.id,id);Object.assign(p,{x:at[0],y:at[1]},rest);Object.assign(m.players[1],{x:-10,y:0,home:1});return m};
const real=Math.random;
{const m=new Match({n:3,line:[5,18,0,1,4],eligible:[1,5,4]});assert.deepEqual(m.players.slice(0,3).map(p=>p.id),[5,18,0]);assert.deepEqual(m.bench.map(p=>p.id).sort(),[1,4]);assert(m.requestSub(0,4));assert(!m.requestSub(5,4),'the controlled player stays on')}
{const m=new Match({n:2,line:[4,5,1,18,19],eligible:[1,5,4]});assert(m.bench.some(p=>p.id===0),'Salem waits on the bench when he does not start')}
{// Nasser scatters less from deep than Yusuf with the same release and the same dice.
 const width=id=>{let s=0;for(let i=0;i<40;i++){const m=solo(id,[5,0]);Math.random=()=>(i%8)/8+.05;m.user.quality=.72;m.user.dir=1;m.act(m.user,'shoot',.67);m.release(m.user);const b=m.ball,T=.57+Math.min(7.4*.071,1.43);s+=Math.hypot(b.x+b.vx*T-12.4,b.y+b.vy*T)}return s};
 assert(width(4)<width(0)&&width(0)<width(5));
}
Math.random=()=>.5;
{const far=id=>{const m=solo(id,[9.3,0],{vx:6.5,speed:6.5});m.shoot(m.user,.72);return m.user.action};assert.equal(far(4),'layup');assert.equal(far(5),'dunk')}
{// Yusuf: a take-off from nearly four metres that arrives at the rim.
 const m=solo(5,[8.7,0],{vx:6,speed:6});tap(m,'KeyG');m.user.vx=m.user.speed=6;m.shoot(m.user,.72);assert.equal(m.user.style,'windmill');frames(m,150);assert.equal(m.score[0],2);assert.equal(m.lastMake.kind,'dunk')}
{// Mazen: crosses at once and floors the close defender.
 const m=solo(1,[5,0]),q=m.players[1];Object.assign(q,{x:6.3,y:0});tap(m,'KeyG');assert.equal(m.user.action,'cross');assert.equal(q.action,'stumble')}
{const m=solo(4,[6,0]),x=m.user.x;tap(m,'KeyG');assert.equal(m.user.action,'stepback');frames(m,50);assert(x-m.user.x>.9)}
{const m=solo(18,[-7,0]),p=m.user,q=m.players[1];Object.assign(q,{x:-8.6,y:0});m.give(q,false);m.user=p;q.wait=1;frames(m,2);tap(m,'KeyG');assert.equal(m.owner,p,'Saif reaches the ball')}
{const m=solo(19,[0,0],{energy:.3});tap(m,'KeyG');assert(m.user.energy>.6)}
Math.random=real;
for(const n of[1,3]){const o=[0,1,2].map(difficulty=>new Match({n,difficulty}).opp);for(const i of[1,2]){assert(o[i].aim<o[i-1].aim);for(const k of['carry','chase','jump','reach','hands'])assert(o[i][k]>o[i-1][k],k)}}
console.log('traits, signature moves, line-up and levels passed');
