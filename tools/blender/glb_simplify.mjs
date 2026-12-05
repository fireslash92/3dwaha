// يخفّف نموذجًا ثقيلًا من Tripo قبل Blender: يفك الضغط، ويدمج الرؤوس المتطابقة، ويبسّط الشبكة إلى عدد مثلثات قريب من الهدف بمبسّط meshoptimizer،
// مع الحفاظ على حدود الخامة (UV). npm i -D @gltf-transform/* meshoptimizer (موجودة في devDependencies)
//   node tools/blender/glb_simplify.mjs in.glb out.glb [targetTris=10000]
import {NodeIO} from '@gltf-transform/core';import {ALL_EXTENSIONS} from '@gltf-transform/extensions';
import {dequantize,weld,simplify,prune} from '@gltf-transform/functions';import {MeshoptDecoder,MeshoptSimplifier} from 'meshoptimizer';
const [inp,out,tgt='10000']=process.argv.slice(2);await MeshoptDecoder.ready;await MeshoptSimplifier.ready;
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.decoder':MeshoptDecoder});
const doc=await io.read(inp);for(const e of doc.getRoot().listExtensionsUsed())if(/meshopt|quantization/i.test(e.extensionName))e.dispose();
const tris=()=>doc.getRoot().listMeshes().flatMap(m=>m.listPrimitives()).reduce((s,p)=>s+(p.getIndices()?p.getIndices().getCount():p.getAttribute('POSITION').getCount())/3,0);
const before=tris();await doc.transform(dequantize(),weld());
await doc.transform(simplify({simplifier:MeshoptSimplifier,ratio:Math.min(1,+tgt/before),error:0.02,lockBorder:false}),prune());
await io.write(out,doc);console.log('tris',before,'→',tris());
