// يضيف لصخور assets/real/models.json وجوهًا مخففة للبعيد (l)، على النقاط نفسها:  node tools/real-lod.mjs   (يحتاج meshoptimizer)
import {readFileSync,writeFileSync} from 'fs';
import {MeshoptSimplifier as S} from 'meshoptimizer';
const f=process.argv[2]||'assets/real/models.json',m=JSON.parse(readFileSync(f,'utf8')),K={cliff:.2,b1:.35,b2:.35,b3:.35};await S.ready;
const raw=(s,T)=>{const b=Buffer.from(s,'base64');return new T(b.buffer.slice(b.byteOffset,b.byteOffset+b.length));};
for(const k in K){const q=m[k],p=Float32Array.from(raw(q.p,Int16Array)),i=Uint32Array.from(raw(q.i,Uint16Array)),[o,e]=S.simplify(i,p,3,Math.round(i.length*K[k]/3)*3,.08,[]);q.l=Buffer.from(Uint16Array.from(o).buffer).toString('base64');console.log(k,i.length/3,'->',o.length/3,'خطأ',e.toFixed(3));}
writeFileSync(f,JSON.stringify(m));
