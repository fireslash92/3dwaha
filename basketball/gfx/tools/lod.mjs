// Adds two reduced index buffers per part to cast.bin (in place). Run after bake.py.
import fs from 'node:fs'
import {MeshoptSimplifier as S} from 'meshoptimizer'
await S.ready
const d='bk/out/',man=JSON.parse(fs.readFileSync(d+'cast.json')),bin=fs.readFileSync(d+'cast.bin')
const chunks=[bin];let size=bin.length
const TY={'<i2':Int16Array,'<u2':Uint16Array,'<u4':Uint32Array},A=([o,n,t])=>{const T=TY[t];return new T(bin.buffer.slice(bin.byteOffset+o,bin.byteOffset+o+n*T.BYTES_PER_ELEMENT))}
function push(u){while(size%4){chunks.push(Buffer.alloc(1));size++}const q=Uint16Array.from(u),b=Buffer.from(q.buffer);chunks.push(b);const r=[size,q.length,'<u2'];size+=b.length;return r}
const pos=(c,p)=>Float32Array.from(A(man.chars[c].parts[p].pos),v=>v/10000)
const reduce=(idx,P,n,err)=>S.simplify(Uint32Array.from(idx),P,3,Math.floor(n)*3,err,[])[0]
let log=[]
const T1={body:5200,jersey:2200,shorts:1000,tee:1700,pants:1500,robe:2000,skirt:1500,massar:1100,hijab:1500,eyes:500,shoes05:1100,lashm:0,lashf:0,teeth:0},T2={body:700,jersey:170,shorts:120,tee:190,pants:150,robe:220,skirt:140,massar:140,hijab:220,kumma:90,shoes05:140}
for(const [k,s] of Object.entries(man.shared)){
 let who=null,part=null
 for(const [c,C] of Object.entries(man.chars))for(const [p,v] of Object.entries(C.parts))if(p!=='skins'&&!who&&v.s==k){who=c;part=p}
 if(!who||part==='body')continue
 const P=pos(who,part),I=A(s.index),n=I.length/3,hair=/short|afro|brow|lash/.test(k)
 const a=hair||T1[k]===undefined?I:T1[k]?reduce(I,P,Math.min(n,T1[k]),k==='shorts'?.05:.02):I
 const b=/brow|lash/.test(k)?I:reduce(I,P,Math.min(n,T2[k]||(hair?170:60)),hair?.9:.35)
 s.lod=[a===I?s.index:push(a),b===I?s.index:push(b)];log.push([k,n,a.length/3,b.length/3].join(' '))
}
for(const [c,C] of Object.entries(man.chars)){const P=pos(c,'body');C.parts.skinLod={};for(const [k,v] of Object.entries(C.parts.skins)){const I=A(v),r=I.length/3/26756,a=reduce(I,P,5200*Math.max(.55,r),.015),b=reduce(I,P,520,.4);C.parts.skinLod[k]=[push(a),push(b)];if(c==='salem')log.push([k,I.length/3,a.length/3,b.length/3].join(' '))}}
fs.writeFileSync(d+'cast.bin',Buffer.concat(chunks));fs.writeFileSync(d+'cast.json',JSON.stringify(man));console.log(log.join('\n'),size)
