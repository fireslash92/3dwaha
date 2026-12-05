// يفك ضغط meshopt والتكميم من ملف glb حتى يقرأه Blender (حزمة bpy بلا فاكّ meshopt):
//   npm i @gltf-transform/core@4 @gltf-transform/extensions@4 @gltf-transform/functions@4 meshoptimizer@0.21   ثم   node tools/blender/glb_decode.mjs in.glb out.glb
import {NodeIO} from '@gltf-transform/core';import {ALL_EXTENSIONS} from '@gltf-transform/extensions';import {MeshoptDecoder} from 'meshoptimizer';
const [inp,out]=process.argv.slice(2);await MeshoptDecoder.ready;
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.decoder':MeshoptDecoder});
import {dequantize} from '@gltf-transform/functions';
const doc=await io.read(inp);await doc.transform(dequantize());
for(const e of doc.getRoot().listExtensionsUsed())if(/meshopt|quantization/i.test(e.extensionName))e.dispose();
await io.write(out,doc);console.log('ok');
