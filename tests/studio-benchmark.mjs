import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import { writeFile } from 'node:fs/promises';
const port=18765, url='http://127.0.0.1:'+port;
const server=spawn(process.env.PYTHON || 'python3',['-m','http.server',String(port),'--bind','127.0.0.1'],{stdio:'ignore'});
let browser;
try {
  let ready=false;
  for(let i=0;i<50;i++){try{if((await fetch(url)).ok){ready=true;break}}catch{} await new Promise(r=>setTimeout(r,200))}
  if(!ready) throw Error('Server unavailable');
  browser=await chromium.launch();
  const reports=[];
  for(const viewport of [{width:1280,height:720},{width:390,height:844}]){
    const page=await browser.newPage({viewport});
    const errors=[];page.on('pageerror',e=>errors.push(e.message));
    await page.goto(url,{waitUntil:'load'});
    await page.locator('#title').waitFor({state:'visible'});
    await page.locator('#startBtn').click();
    await page.waitForFunction(()=>window.__game&&__game.state==='play');
    await page.waitForTimeout(3000);
    const result=await page.evaluate(async()=>{
      const frames=[];let last=performance.now();
      await new Promise(resolve=>{function tick(now){frames.push(now-last);last=now;if(frames.length<120)requestAnimationFrame(tick);else resolve()}requestAnimationFrame(tick)});
      frames.shift();const sorted=[...frames].sort((a,b)=>a-b);
      return {title:document.title,rtl:document.documentElement.dir==='rtl',overflow:document.documentElement.scrollWidth>innerWidth,meanFrameMs:frames.reduce((a,b)=>a+b,0)/frames.length,p95FrameMs:sorted[Math.ceil(sorted.length*.95)-1]};
    });
    reports.push({viewport,...result,errors});await page.close();
  }
  await writeFile('studio-benchmark.json',JSON.stringify({scope:'headless village gameplay; not physical GPU benchmark',reports},null,2));
  if(reports.some(r=>r.errors.length||!r.rtl||r.overflow))process.exitCode=1;
}finally{await browser?.close();server.kill()}
