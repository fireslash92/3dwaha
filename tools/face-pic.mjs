// يصوّر وجه ناصر من مجسّمه نفسه، ليكون القناع الذي تلبسه وحوش قاعة المرايا. يكتب src/ui/face-pic.js
// الاستخدام: node tools/face-pic.mjs   ثم node tools/build.mjs
import {createServer} from 'node:http';import {readFileSync,writeFileSync,existsSync} from 'node:fs';import {join,extname,dirname} from 'node:path';import {fileURLToPath} from 'node:url';import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright'),root=join(dirname(fileURLToPath(import.meta.url)),'..');
const T={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css'};
const s=createServer((q,r)=>{const p=join(root,decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html'));if(!existsSync(p)){r.statusCode=404;return r.end();}r.setHeader('content-type',T[extname(p)]||'application/octet-stream');r.end(readFileSync(p));}).listen(0);
const b=await chromium.launch({...(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{}),args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}),pg=await b.newPage({viewport:{width:320,height:240}});
pg.setDefaultTimeout(90000);pg.on('pageerror',e=>console.log('خطأ',e.message));
await pg.goto(`http://127.0.0.1:${s.address().port}/`);await pg.waitForFunction(()=>window.__game&&__game.state==='title'&&GL.ok);
await pg.evaluate(()=>{document.querySelector('#startBtn').click();});await pg.waitForFunction(()=>RIG.inst&&!RIG.inst.root.isDisposed()&&portReady(RIG.inst),null,{polling:300});await pg.waitForTimeout(4000);
const pic=await pg.evaluate(async()=>{
  const shoot=eval('('+portShoot.toString().replace('fy+.3','fy')+')'),wait=ms=>new Promise(r=>setTimeout(r,ms));let r;for(let i=0;i<60&&(r=shoot(RIG.inst,'calm',i>50))==='wait';i++)await wait(300);
  const px=await r,S=PORT.size,d=new Uint8ClampedArray(S*S*4);for(let y=0;y<S;y++)d.set(px.subarray((S-1-y)*S*4,(S-y)*S*4),y*S*4);portTone(d,RIG_SAT[RIG.inst.key]?1.2:1.75);
  const c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d'),im=g.createImageData(S,S);im.data.set(d);g.putImageData(im,0,0);const o=document.createElement('canvas');o.width=192;o.height=192;const og=o.getContext('2d');og.imageSmoothingQuality='high';og.drawImage(c,0,0,192,192);return o.toDataURL('image/webp',.86);});
await b.close();s.close();
writeFileSync(join(root,'src/ui/face-pic.js'),'// يُولَّد من tools/face-pic.mjs: وجه ناصر من مجسّمه، قناعًا لوحوش قاعة المرايا\nconst FACE_PIC='+JSON.stringify(pic)+';\n');console.log(Math.round(pic.length/1024),'ك.ب');
