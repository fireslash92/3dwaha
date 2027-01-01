// node tests/duo30.cjs : two people on one machine, against each other or on the same side
const fs=require('node:fs'),assert=require('node:assert/strict');
const Match=require('node:vm').runInThisContext(['players.js','sim.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n')+'\nMatch;');
let seed=5;Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const dirs=[];for(const a of[-1,0,1])for(const b of[-1,0,1])if(a||b){const x=22*a+24*b,y=40*b-13*a,l=Math.hypot(x,y);dirs.push([a,b,x/l,y/l])}
const steer=(K,x,y)=>{const q=dirs.reduce((m,o)=>o[2]*x+o[3]*y>m[2]*x+m[3]*y?o:m);if(q[0]>0)K.KeyD=1;if(q[0]<0)K.KeyA=1;if(q[1]>0)K.KeyS=1;if(q[1]<0)K.KeyW=1};
// The same simple hands for both sides, so any gap in the score comes from the rules.
const mind=()=>{let hold=0,read=null,go=false;return (m,p)=>{const K={},X=12.4*p.dir,o=m.owner;
 if(m.freeThrow){if(o===p){hold=hold||64;if(hold-->1)K.Space=1}return K}
 if(p.has){const d=Math.hypot(X-p.x,p.y),foe=Math.min(...m.players.filter(q=>q.team!==p.team).map(q=>Match.dist(p,q)));
  if(hold>0){if(--hold)K.Space=1}else if(!p.lock){if(d<2.3||d<7&&foe>1.9&&p.wait>.4||m.clock<2.5)hold=58+Math.floor(Math.random()*14);else{steer(K,X-p.x,-p.y+(foe<1.9?Math.sin(m.t*2)*3:0));K.ShiftLeft=1;if(foe<1.6&&Math.random()<.03)K.KeyQ=1}}}
 else{hold=0;if(o&&o.team!==p.team){const d=Math.hypot(X+o.x,o.y)||1,x=o.x-(o.x+X)/d-p.x,y=o.y-o.y/d-p.y;if(Math.hypot(x,y)>.2)steer(K,x,y);if(Math.hypot(x,y)>1.5)K.ShiftLeft=1;else K.KeyF=1;const u=m.untilRelease(o);if(u<0)read=null;else if(read===null){read=.1+Math.random()*.5;go=Math.random()<.45}if(go&&u>=0&&u<read){K.Space=1;go=false}}else if(!o)steer(K,m.ball.x-p.x,m.ball.y-p.y)}
 return K}};
const game=(n,duo,G)=>{let a=0,b=0,w=0;for(let g=0;g<G;g++){const m=new Match({n,duo,difficulty:1,seconds:60,target:11,line:[0,1,18,4,5],line2:duo==='vs'?[0,1,18,4,5]:undefined}),A=mind(),B=mind();
 if(g%2&&duo==='vs')m.start(1,true);
 for(let i=0;i<120*400&&!m.done;i++){assert(m.user!==m.user2);assert.equal(m.user.team,0);assert.equal(m.user2.team,duo==='vs'?1:0);const P=A(m,m.user),Q=B(m,m.user2);m.step(1/120,P,Q)}
 assert(m.done);a+=m.score[0];b+=m.score[1];w+=m.score[0]>m.score[1]}return [a/G,b/G,w/G]};
for(const n of[1,2,3]){const [a,b,w]=game(n,'vs',n>1?70:90);console.log('versus',n,a.toFixed(1),b.toFixed(1),w.toFixed(2));assert(a>2&&b>2);assert(w>.3&&w<.7,'one side is favoured')}
console.log('together',game(2,'co',12).map(x=>x.toFixed(1)).join(' '));
{// A pass from the second player to a helper hands the control over; the first keeps his man.
 const m=new Match({n:3,duo:'co',line:[0,1,5,4,18]}),[a,b,c]=m.players;m.give(b,false);assert.equal(m.user2,b);m.launch(b,'pass');m.give(c,false);assert.equal(m.user2,c);assert.equal(m.user,a)}
{const m=new Match({n:1,duo:'vs',line:[0],line2:[5]});assert.equal(m.players[1].id,5);assert.equal(m.players[1].number,23);m.start(1);const x=m.user2.x;for(let i=0;i<40;i++)m.step(1/120,{},{KeyA:true});assert(m.user2.x<x-.4);assert(Math.abs(m.user.vx)<.1)}
{const m=new Match({n:3});assert.equal(m.user2,null)}
console.log('duo passed');
