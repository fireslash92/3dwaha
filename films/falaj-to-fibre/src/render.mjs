// node src/render.mjs                -> full film (parallel segments, then mux with score.m4a)
// SEGS=2,3 node src/render.mjs       -> re-render only those segments
// node src/render.mjs stills 3 12    -> PNG stills at given seconds, into $OUT
import { createRequire } from 'module';import { spawn, execFileSync } from 'child_process';import { mkdirSync, writeFileSync, existsSync } from 'fs';import path from 'path';import { fileURLToPath, pathToFileURL } from 'url';
const { chromium } = createRequire(import.meta.url)('playwright');
const root=path.join(path.dirname(fileURLToPath(import.meta.url)),'..'),out=process.env.OUT||path.join(root,'.render');mkdirSync(out,{recursive:true});
const FPS=30,DUR=70,args=process.argv.slice(2);
const open=async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const p=await b.newPage({viewport:{width:1920,height:1080}});p.on('pageerror',e=>console.error('PAGE',e.message));p.on('console',m=>m.type()==='error'&&console.error(m.text()));
  await p.goto(pathToFileURL(path.join(root,'index.html'))+'?render');await p.waitForFunction('window.ready',null,{timeout:90000});return[b,p]};
if(args[0]==='stills'){const[b,p]=await open();for(const t of args.slice(1)){await p.evaluate(t=>seek(t),+t);writeFileSync(path.join(out,`s_${t}.png`),await p.screenshot())}await b.close()}
else{const J=+(process.env.JOBS||4),T=FPS*DUR,files=[];
  await Promise.all([...Array(J)].map(async(_,j)=>{const a=Math.floor(T*j/J),z=Math.floor(T*(j+1)/J),f=path.join(out,`seg${j}.mp4`);files[j]=f;if(process.env.SEGS&&!process.env.SEGS.split(',').includes(String(j)))return;const[b,p]=await open();
    const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-r',FPS,'-i','-','-c:v','libx264','-preset','medium','-crf','17','-vf','scale=in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',f].map(String),{stdio:['pipe','inherit','inherit']});
    for(let i=a;i<z;i++){await p.evaluate(t=>seek(t),i/FPS);const s=await p.screenshot({type:'jpeg',quality:97});if(!ff.stdin.write(s))await new Promise(r=>ff.stdin.once('drain',r));if((i-a)%60===0)console.log(`seg${j} ${i-a}/${z-a}`)}
    ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close()}));
  writeFileSync(path.join(out,'list.txt'),files.filter(f=>existsSync(f)).map(f=>`file '${f}'`).join('\n'));
  execFileSync('ffmpeg',['-y','-loglevel','error','-f','concat','-safe','0','-i',path.join(out,'list.txt'),'-i',path.join(root,'score.m4a'),'-c:v','libx264','-preset','medium','-crf','21','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:a','copy','-t',String(DUR),'-movflags','+faststart',path.join(root,'falaj-to-fibre.mp4')]);console.log('done')}
