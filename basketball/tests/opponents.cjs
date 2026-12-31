const fs=require('fs'),assert=require('assert/strict')
const Match=require('vm').runInThisContext(fs.readFileSync('sim.js','utf8')+'\nMatch;')
function team(id,attack=false){
 const m=new Match({n:3,rival:[0,12,13,2,14,15][id]})
 m.club=id
 if(attack)m.start(1)
 return m
}
Math.random=()=>.35
const pressure=team(1)
pressure.ai(pressure.players[3],.01)
assert(Math.abs(pressure.players[3].tx-pressure.owner.x-.86)<1e-6)
const screen=team(2,true)
screen.ai(screen.players[4],.01)
assert(screen.screen)
const long=team(3,true)
long.players[0].x=-9;long.owner.rest=2;long.owner.x=-5;long.owner.wait=1
long.ai(long.owner,.01)
assert.equal(long.owner.action,'shoot')
const pass=team(4,true)
pass.owner.wait=.8;pass.players[0].x=pass.owner.x-3
pass.ai(pass.owner,.01)
assert.equal(pass.ball.mode,'pass')
const zone=team(5)
zone.players[0].x=0
zone.ai(zone.players[3],.01)
assert(zone.players[3].tx>7)
zone.ball.shooter=zone.user;zone.ball.value=3;zone.basket()
assert(zone.reaction.big&&zone.reaction.team===0)
console.log('Five club behaviors and three-point reaction verified')
