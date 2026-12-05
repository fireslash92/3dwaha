// يضغط نماذج اللعبة قبل حملها في vendor/models.js: الشبكات بـ meshopt (EXT_meshopt_compression مع التكميم)، والخامات WebP بحد 1024.
// المدخل assets/models/*.glb (كما يصدّرها Blender)، والمخرج assets/models-packed/*.glb، ويقرؤها tools/build.mjs إن وُجدت.
//   npm run pack-models     (يحتاج devDependencies: @gltf-transform/*، وmeshoptimizer، وsharp)
import {NodeIO} from '@gltf-transform/core';
import {ALL_EXTENSIONS} from '@gltf-transform/extensions';
import {meshopt,textureCompress,prune,dedup,resample} from '@gltf-transform/functions';
import {MeshoptEncoder,MeshoptDecoder} from 'meshoptimizer';
import sharp from 'sharp';
import {readdirSync,mkdirSync,statSync,existsSync} from 'node:fs';
import {join,dirname} from 'node:path';import {fileURLToPath} from 'node:url';
const root=join(dirname(fileURLToPath(import.meta.url)),'..'),src=join(root,'assets','models'),dst=join(root,'assets','models-packed');
mkdirSync(dst,{recursive:true});await MeshoptEncoder.ready;await MeshoptDecoder.ready;
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.encoder':MeshoptEncoder,'meshopt.decoder':MeshoptDecoder});
let a=0,b=0;
for(const f of readdirSync(src).filter(f=>f.endsWith('.glb')).sort()){
  const i=join(src,f),o=join(dst,f);
  if(existsSync(o)&&statSync(o).mtimeMs>statSync(i).mtimeMs&&!process.argv.includes('--all')){a+=statSync(i).size;b+=statSync(o).size;continue;}
  const doc=await io.read(i);
  await doc.transform(dedup(),prune(),resample(),
    textureCompress({encoder:sharp,targetFormat:'webp',resize:[1024,1024],quality:82}),
    meshopt({encoder:MeshoptEncoder,level:'high'}));
  await io.write(o,doc);a+=statSync(i).size;b+=statSync(o).size;
  console.log(f.padEnd(22),String(statSync(i).size).padStart(8),'→',String(statSync(o).size).padStart(8));
}
console.log('total',a,'→',b);
