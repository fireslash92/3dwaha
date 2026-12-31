const fs=require('fs'),assert=require('assert')
// Run from source directory: node tests/sim.cjs
const Match=require("node:vm").runInThisContext(fs.readFileSync('players.js','utf8')+'\n'+fs.readFileSync('sim.js','utf8')+'\nMatch;')
let seed=3
Math.random=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296)
let won=0,lost=0,completed=0
for(let n of [0,1,2,3,5])for(let type of ['idle','shoot','drive']){
 let game=new Match({n,target:7,difficulty:0,seconds:55});
 let ticks=0,charge=0
 for(;ticks<120*150&&!game.done;ticks++){
   let q=game.user,keys={}
   if(type==='shoot'){keys.Space=ticks%170<64}
   if(type==='drive'&&q.has){
     if(q.x<8){keys.KeyD=true;keys.ShiftLeft=true;keys.KeyS=q.y<0}
     else if(!q.lock&&charge++<64)keys.Space=true
     else charge=0
   }
   if(type==='drive'&&!q.has){keys.KeyE=ticks%160===0;keys.KeyF=ticks%140===0;keys.Space=ticks%160===0}
   game.step(1/120,keys)
   assert(Number.isFinite(game.ball.x+game.ball.y+game.ball.z))
   assert(game.players.filter(p=>p.has).length===(game.owner?1:0))
   if(game.ball.mode==='shot')assert(game.ball.age<5)
 }
 if(n){
  assert(game.done, "match failed to finish")
  completed++; if(game.score[0]>game.score[1])won++;else lost++;
 }else if(type!=="idle")assert(game.stats[0].made>0);
 console.log(n,type,game.done,ticks/120,game.score,game.stats.map(s=>[s.shots,s.made,s.passes,s.blocks,s.steals,s.rebounds]),game.time)
}
assert(completed===12 && won>0 && lost>0)
const frames=(m,n,k={})=>{for(let i=0;i<n;i++)m.step(1/120,k)}
for(const keys of [['KeyW'],['KeyA'],['KeyS'],['KeyD'],['KeyW','KeyA'],['KeyS','KeyA'],['KeyW','KeyD'],['KeyS','KeyD']]){
 for(const possession of [false,true]){
  let m=new Match({n:1})
  if(!possession)m.start(1)
  const k=Object.fromEntries(keys.map(code=>[code,true]))
  let p=m.user
  frames(m,45,k)
  const a=p.face
  frames(m,25,{...k,ShiftLeft:true})
  assert(p.speed>5 && Math.abs(p.face-a)<.06)
  assert(p.has===possession)
  frames(m,44);assert(p.speed<.04)
  frames(m,18,k);assert(p.speed>4)
 }
}
{
 const m=new Match({n:0});frames(m,1,{KeyQ:true});assert(m.user.hand===-1)
 for(const [x,points] of [[9,2],[5,3],[11,2]]){
  m.user.x=x;const old=m.score[0]
  frames(m,70);frames(m,64,{Space:true});frames(m,360)
  assert.strictEqual(m.score[0]-old,points)
 }
 const old=m.score[0];m.user.x=4;frames(m,3,{Space:true});frames(m,450)
 assert.strictEqual(m.score[0],old);assert(m.user.has)
}
for(let key of ['KeyE','KeyX','KeyZ']){
 const m=new Match({n:3})
 frames(m,1,{[key]:true});assert(m.ball.mode==='pass')
 frames(m,140);assert(m.stats[0].passes===1)
}
console.log({won,lost,completed},'direction, sprint, stop, crossover, release, misses, recovery and passing checks complete.')
