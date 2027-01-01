// يبني نسخة العالم المفتوح وحدها في dist/openworld، ولا يلمس مخرجات اللعبة الأولى (tools/build.mjs)
// الاستخدام: node tools/build-ow.mjs         ← dist/openworld
//            node tools/build-ow.mjs real    ← dist/openworld-real، النسخة الواقعية
import {readdirSync,readFileSync,writeFileSync,mkdirSync,copyFileSync,statSync} from 'node:fs';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';

const root=join(dirname(fileURLToPath(import.meta.url)),'..'),REAL=process.argv[2]==='real',out=join(root,'dist',REAL?'openworld-real':'openworld'),read=p=>readFileSync(join(root,p),'utf8');
const order=JSON.parse(read('src/ow/load-order.json')),b64=p=>readFileSync(join(root,p)).toString('base64');
mkdirSync(join(out,'vendor'),{recursive:true});
for(const f of ['babylon.min.js','meshopt_decoder.js'])copyFileSync(join(root,'vendor',f),join(out,'vendor',f));
// only the four models and four sounds this trial uses; the realistic version has its own Nasser and beasts (tools/blender/nasser_real.py, monsters_real.py)
const glb=k=>/^(nasser|aisha)_real$/.test(k)?`assets/real/${k.slice(0,-5)}.glb`:k.startsWith('real_')?`assets/real/mon_${k.slice(5)}.glb`:`assets/models-packed/${k}.glb`;
writeFileSync(join(out,'models.js'),'window.MODEL_DATA={'+[...(REAL?['nasser_real','real_wolf','real_lizard','real_scorpion','aisha_real','real_guardian']:['nasser_tunic','mon_wolf','mon_lizard','mon_scorpion','aisha','mon_guardian'])].map(k=>`${k}:"data:model/gltf-binary;base64,${b64(glb(k))}"`).join(',')+'};\n');
writeFileSync(join(out,'sounds.js'),'window.SOUND_DATA={'+['step_sand1','step_sand2','step_sand3','amb_birds'].map(k=>`${k}:"${b64(`assets/sounds/${k}.mp3`)}"`).join(',')+'};\n');
// the sample's scanned pictures and shapes (assets/real, CC0)
if(REAL){order.splice(order.indexOf('src/ow/camera.js'),0,'src/ow/real.js','src/ow/realfoes.js','src/ow/realboss.js');
  writeFileSync(join(out,'real.js'),'window.REAL_TEX={'+readdirSync(join(root,'assets/real')).filter(f=>f.endsWith('.webp')).sort().map(f=>`${f.slice(0,-5)}:"data:image/webp;base64,${b64('assets/real/'+f)}"`).join(',')+'};\nwindow.REAL_MODELS='+read('assets/real/models.json')+';\n');}
const TITLE='أسرار عين الوادي: '+(REAL?'النسخة الواقعية':'العالم المفتوح');
const code=order.map(p=>`// ---- ${p} ----\n`+read(p).replace(/^'use strict';\n/m,'')).join('\n');
writeFileSync(join(out,'index.html'),`<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<title>${TITLE}</title>
<meta name="claude:search" content="تجربة أولى من لعبة أسرار عين الوادي كعالم مفتوح ثلاثي الأبعاد. قرية عين الوادي ووادي الفلج والغابة أرض واحدة متصلة، وناصر يمشي ويجري ويقفز ويتفادى ويضرب ثلاثة وحوش في مكانها. تعمل على الجوال باللمس وعلى الكمبيوتر.">
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover">
<meta name="claude:viewport-fit-sides" content="cover">
<meta name="theme-color" content="#22301a">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Reem+Kufi:wght@500;700&display=swap">
<style>
${read('styles/openworld.css')}</style>
</head>
<body>
${(m=>REAL?m.replace('العالم المفتوح · تجربة أولى','النسخة الواقعية'):m)(read('src/ow/markup.html').trimEnd())}
<script src="vendor/babylon.min.js"></script>
<script src="models.js"></script>
<script src="sounds.js"></script>${REAL?'\n<script src="real.js"></script>':''}
<script>
(() => {
'use strict';
${code}
})();
</script>
</body>
</html>
`);
console.log(out.slice(root.length+1)+': '+[...(REAL?['real.js']:[]),'index.html','models.js','sounds.js','vendor/babylon.min.js'].map(f=>f+' '+Math.round(statSync(join(out,f)).size/1024)+'KB').join(', '));
