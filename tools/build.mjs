// يبني ثلاثة مخرجات من ملفات المصدر دون أي حزم خارجية:
//  1) index.html  — نسخة الويب متعددة الملفات (GitHub Pages) مع تطبيق قابل للتثبيت
//  2) sw.js       — عامل الخدمة الذي يحفظ الملفات للعب دون إنترنت
//  3) dist/ayn-alwadi.artifact.html — ملف واحد يُنشر كـ Claude Artifact
// الاستخدام: node tools/build.mjs
import {statSync,readFileSync,writeFileSync,mkdirSync,existsSync,readdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';

const root=join(dirname(fileURLToPath(import.meta.url)),'..');
const read=p=>readFileSync(join(root,p),'utf8');
const order=JSON.parse(read('src/load-order.json'));
const css=read('styles/main.css');
const markup=read('src/markup.html').trimEnd();
const sources=order.map(p=>({p,code:read(p)}));

// the models are part of the version too, so a cached copy is refreshed when only a model changed
const modelDir=join(root,'assets','models'),modelFiles=existsSync(modelDir)?readdirSync(modelDir).filter(f=>f.endsWith('.glb')).sort():[];
const vh=createHash('sha1').update(css+markup+sources.map(s=>s.code).join(''));for(const f of modelFiles)vh.update(readFileSync(join(modelDir,f)));
{const pk=join(root,'assets','models-packed');if(existsSync(pk))for(const f of readdirSync(pk).sort())vh.update(readFileSync(join(pk,f)));}
const soundDir=join(root,'assets','sounds');if(existsSync(soundDir))for(const f of readdirSync(soundDir).filter(f=>f.endsWith('.mp3')).sort())vh.update(readFileSync(join(soundDir,f)));
const version=vh.digest('hex').slice(0,10);
const TITLE='أسرار عين الوادي';
const FONT='<link rel="preconnect" href="https://fonts.googleapis.com">\n<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Reem+Kufi:wght@500;700&display=swap">';

// 1) index.html
// Babylon.js cut down to what the game uses, with the glTF loader inside (tools/babylon-entry.mjs, npm run babylon)
const VENDOR='vendor/babylon.min.js',MODELS='vendor/models.js',SOUNDS='vendor/sounds.js',MESHOPT='vendor/meshopt_decoder.js';
// models made in Blender (tools/blender/*.py → assets/models/*.glb), carried as text: some hosts do not serve .glb files
// the packed copies (tools/pack-models.mjs: meshopt meshes, WebP textures) are used when they are at least as new as the source
// the first children's models stay in the repo but are not carried: kid_boy and kid_girl stand in their place (take a name out of here to bring one back)
const SPARE=['woman.glb','boy.glb','girl.glb','mon_frog.glb','mon_crab.glb','mon_hornet.glb','mon_mushroom.glb','mon_blob.glb','mon_heron.glb'];
const modelPath=f=>{const p=join(root,'assets','models-packed',f),s=join(root,'assets','models',f);if(existsSync(p)&&statSync(p).mtimeMs>=statSync(s).mtimeMs)return p;console.warn('  (not packed: '+f+'; run npm run pack-models)');return s;};
{const dir=join(root,'assets','models'),L=existsSync(dir)?readdirSync(dir).filter(f=>f.endsWith('.glb')&&!SPARE.includes(f)):[];
  writeFileSync(join(root,MODELS),'// يُولَّد من assets/models/*.glb بأداة tools/build.mjs\nwindow.MODEL_DATA={'+L.map(f=>`${JSON.stringify(f.replace(/\.glb$/,''))}:"data:model/gltf-binary;base64,${readFileSync(modelPath(f)).toString('base64')}"`).join(',')+'};\n');}
// recorded sounds (CC0, assets/sounds/*.mp3, see assets/sounds/CREDITS.md), carried as text for the same reason
{const dir=join(root,'assets','sounds'),L=existsSync(dir)?readdirSync(dir).filter(f=>f.endsWith('.mp3')).sort():[];
  writeFileSync(join(root,SOUNDS),'// يُولَّد من assets/sounds/*.mp3 بأداة tools/build.mjs\nwindow.SOUND_DATA={'+L.map(f=>`${JSON.stringify(f.replace(/\.mp3$/,''))}:"${readFileSync(join(dir,f)).toString('base64')}"`).join(',')+'};\n');}
const tags=`<script src="${VENDOR}"></script>\n<script src="${MODELS}?v=${version}"></script>\n<script src="${SOUNDS}?v=${version}"></script>\n`+order.map(p=>`<script src="${p}?v=${version}"></script>`).join('\n');
writeFileSync(join(root,'index.html'),`<!doctype html>
<!-- هذا الملف يُولَّد تلقائيًا من tools/build.mjs، فلا تعدّله يدويًا -->
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<title>${TITLE}</title>
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover">
<meta name="description" content="لعبة مغامرات بأسلوب JRPG الكلاسيكي في قرية عمانية.">
<meta name="theme-color" content="#22301a">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="عين الوادي">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="icons/icon-192.png" type="image/png">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
${FONT}
<style>[hidden]{display:none!important}</style>
<link rel="stylesheet" href="styles/main.css?v=${version}">
</head>
<body>
${markup}
${tags}
<script>
if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost'))addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
</script>
</body>
</html>
`);

// 2) sw.js
const assets=['./','index.html','manifest.webmanifest','styles/main.css?v='+version,'icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png',VENDOR,MESHOPT,MODELS+'?v='+version,SOUNDS+'?v='+version,...order.map(p=>`${p}?v=${version}`)];
writeFileSync(join(root,'sw.js'),`// يُولَّد تلقائيًا من tools/build.mjs
const CACHE='ayn-alwadi-${version}';
const ASSETS=${JSON.stringify(assets,null,1)};
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;
  const url=new URL(req.url);
  if(url.hostname.endsWith('googleapis.com')||url.hostname.endsWith('gstatic.com')){
    e.respondWith(caches.open(CACHE).then(async c=>{const hit=await c.match(req);if(hit)return hit;try{const res=await fetch(req);c.put(req,res.clone());return res;}catch(_){return hit||Response.error();}}));return;
  }
  if(url.origin!==location.origin)return;
  e.respondWith(caches.match(req,{ignoreSearch:req.mode==='navigate'}).then(hit=>hit||fetch(req).catch(()=>caches.match('index.html'))));
});
`);

// 3) single-file artifact
const bundle=sources.map(s=>`// ---- ${s.p} ----\n`+s.code.replace(/^'use strict';\n/m,'')).join('\n');
mkdirSync(join(root,'dist'),{recursive:true});
writeFileSync(join(root,'dist','ayn-alwadi.artifact.html'),`<title>${TITLE}</title>
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover">
<meta name="claude:viewport-fit-sides" content="cover">
${FONT}
<style>
${css}</style>

${markup}

<script src="${VENDOR}"></script>
<script src="${MODELS}"></script>
<script src="${SOUNDS}"></script>
<script>
(() => {
'use strict';
${bundle}
})();
</script>
`);
console.log(`built v${version}: ${order.length} source files`);
