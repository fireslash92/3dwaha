// يصوّر مجسمات وحوش الغبش بمحرك اللعبة نفسه، ويكتب الصور الصغيرة في src/ui/monster-pics.js
// الاستخدام: node tools/monster-pics.mjs [part of]   ثم node tools/build.mjs
import {createServer} from 'node:http';import {readFileSync,writeFileSync,existsSync} from 'node:fs';import {join,extname,dirname} from 'node:path';import {fileURLToPath} from 'node:url';import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright'),root=join(dirname(fileURLToPath(import.meta.url)),'..'),out=join(root,'src/ui/monster-pics.js');
const T={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css'};
const s=createServer((q,r)=>{const p=join(root,decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html'));if(!existsSync(p)){r.statusCode=404;return r.end();}r.setHeader('content-type',T[extname(p)]||'application/octet-stream');r.end(readFileSync(p));}).listen(0);
const b=await chromium.launch({...(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{}),args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}),pg=await b.newPage({viewport:{width:320,height:240}});
pg.setDefaultTimeout(150000);pg.on('pageerror',e=>console.log('خطأ',e.message));
await pg.goto(`http://127.0.0.1:${s.address().port}/`);await pg.waitForFunction(()=>window.__game&&__game.state==='title'&&GL.ok);
const pics=await pg.evaluate(async()=>{
  window.render=()=>{};const S=GL.scene,all=[...FORM_ORDER,...MON_WILD,...MON_SKINS,'frog'],W=208,H=170,o={},wait=ms=>new Promise(r=>setTimeout(r,ms));
  const cam=new BABYLON.FreeCamera('pic',V3(0,0,0),S,false);cam.minZ=5;cam.maxZ=3000;cam.fov=.3;cam.freezeProjectionMatrix(BABYLON.Matrix.PerspectiveFovLH(.3,W/H,5,3000));
  const rt=new BABYLON.RenderTargetTexture('pic',{width:W*2,height:H*2},S,{generateMipMaps:false,type:0});rt.clearColor=new BABYLON.Color4(0,0,0,0);rt.activeCamera=cam;
  S.fogStart=9e5;S.fogEnd=1e6;for(const l of S.lights){if(l.name==='sun'){l.intensity=1;l.direction=V3(-.55,-.8,.6);}else if(l.name==='hemi')l.intensity=.85;}
  monLoad(all);for(let i=0;i<400&&all.some(t=>{const k=monKey({type:t,d:ENEMIES[t]},monsterSpec({type:t,d:ENEMIES[t]}));return k&&RIG.st[k]==='loading';});i++)await wait(100);
  for(const t of all){const m=makeMonster3D({type:t,d:ENEMIES[t]});if(!m)continue;m.root.position.set(0,0,0);m.root.rotation.y=m.faceCam?Math.PI/2:.62;m.root.scaling.setAll(m.scale);if(m.anim)m.anim(m,.6);if(m.halo)m.halo.setEnabled(false);
    await wait(250);S.animate&&S.animate();m.root.computeWorldMatrix(true);
    const ms=m.root.getChildMeshes(false).filter(q=>q.isEnabled()&&q.name!=='halo'&&q.getTotalVertices()>0);let a=V3(1e9,1e9,1e9),z=V3(-1e9,-1e9,-1e9);
    for(const q of ms){q.computeWorldMatrix(true);q.refreshBoundingInfo({applySkeleton:true,applyMorph:true});const x=q.getBoundingInfo().boundingBox;a=BABYLON.Vector3.Minimize(a,x.minimumWorld);z=BABYLON.Vector3.Maximize(z,x.maximumWorld);}
    const c=a.add(z).scale(.5),e=z.subtract(a),h=Math.max(e.y+e.z*.25,(e.x+e.z*.3)*H/W)*1.08,D=h/2/Math.tan(.15);cam.position.set(c.x,c.y+D*.26,c.z-D);cam.setTarget(c);
    rt.renderList=ms;for(let i=0;i<120&&!rt.isReadyForRendering();i++)await wait(50);S.resetCachedMaterial();rt.render();S.resetCachedMaterial();
    const px=await rt.readPixels(),k=document.createElement('canvas');k.width=W*2;k.height=H*2;const g=k.getContext('2d'),im=g.createImageData(W*2,H*2),R=W*8;for(let y=0;y<H*2;y++)im.data.set(px.subarray((H*2-1-y)*R,(H*2-y)*R),y*R);
    for(let i=0;i<im.data.length;i+=4)for(let j=0;j<3;j++)im.data[i+j]=255*(im.data[i+j]/255)**(1/1.5);g.putImageData(im,0,0);
    const f=document.createElement('canvas');f.width=W;f.height=H;const fg=f.getContext('2d');fg.imageSmoothingQuality='high';
    let x0=1e9,x1=0,y0=1e9,y1=0;for(let y=0;y<H*2;y++)for(let x=0;x<W*2;x++)if(im.data[(y*W*2+x)*4+3]>30){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);}
    const w=x1-x0+1,hh=y1-y0+1,q=Math.min(W*.94/w,H*.94/hh);fg.drawImage(k,x0,y0,w,hh,(W-w*q)/2,(H-hh*q)/2,w*q,hh*q);o[t]=f.toDataURL('image/webp',.82);disposeMonster3D(m);}
  return o;});
await b.close();s.close();
writeFileSync(out,'// يُولَّد من tools/monster-pics.mjs: صور صغيرة لمجسمات وحوش الغبش\nconst MON_PICS='+JSON.stringify(pics,null,1)+';\n');
console.log(Object.keys(pics).length,'صورة،',Math.round(JSON.stringify(pics).length/1024),'ك.ب');
