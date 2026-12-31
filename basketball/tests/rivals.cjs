const assert=require('node:assert/strict'),fs=require('fs')
const {meetings,game,closingLine}=require('vm').runInNewContext(['season.js','finals.js'].map(x=>fs.readFileSync(x,'utf8')).join('\n')+'\nconst game={season:2,step:9,league:[[7,4]],history:[{season:1,step:11,league:[[7,1],[7,3],[7,5],[7,2],[7,3],[9,4],[11,9]]} ]};({game,meetings,closingLine})')
let total=0
for(let a=0;a<=5;a++)for(let b=a+1;b<=5;b++){
 const f=meetings(a,b),r=meetings(b,a)
 total+=f.length
 assert(f.length>=1&&f.length===r.length)
 f.forEach((m,i)=>{assert.equal(m.left,r[i].right);assert.equal(m.right,r[i].left);assert.equal(m.played,a===0)})
}
assert.equal(total,21)
assert.equal(meetings(0,2)[0].season,2)
const m={score:[7,5],scoring:[{team:0,total:4,time:12},{team:0,total:7,time:3,value:3}]}
assert.match(closingLine(m,false,false),/seconds/)
m.scoring[1].time=15
assert.match(closingLine(m,false,false),/three/)
game.season=1;game.step=11;game.league=game.history[0].league
assert.equal(meetings(0,1).length,1)
console.log('All 15 pairs, 21 games, home and away, archive deduplication, late basket and three passed')
