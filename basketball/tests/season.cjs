const fs=require('fs'),assert=require('assert/strict')
const table=require('vm').runInThisContext(fs.readFileSync('season.js','utf8')+'\nseasonTable')
for(let season=1;season<=50;season++){
 for(let mask=0;mask<32;mask++){
  const g={season,step:8,league:[]}
  let t=table(g)
  const pairs=t.rounds.flat().map(f=>[f.a,f.b].sort().join(':'))
  assert.equal(new Set(pairs).size,15)
  for(let i=0;i<5;i++){
   assert.equal(t.stage,'group')
   g.league.push(mask>>i&1?[7,2]:[2,7]);g.step=9;t=table(g)
   assert.equal(t.rows.reduce((s,r)=>s+r.w,0),3*(i+1))
   assert.equal(t.rows.reduce((s,r)=>s+r.d,0),0)
  }
  if(t.place>4){assert(t.champ>0);assert.equal(t.stage,'done');continue}
  assert.equal(t.stage,'semi');assert(t.opponent)
  g.league.push([1,9]);assert(table(g).champ>0)
  g.league[5]=[9,2];g.step=10
  assert.equal(table(g).stage,'final')
  g.league.push([11,8]);g.step=11;assert.equal(table(g).champ,0)
  g.league[6]=[8,11];assert(table(g).champ>0)
 }
}
console.log('1600 schedules and qualification paths passed')
