// يضغط نموذجًا واحدًا كما يفعل pack-models.mjs، ويبقي شعر ناصر ورموشه بشفافيتها:  node tools/pack-one.mjs in.glb out.glb [حد الخامة]
import {NodeIO} from '@gltf-transform/core';
import {ALL_EXTENSIONS} from '@gltf-transform/extensions';
import {meshopt,textureCompress,prune,dedup,resample} from '@gltf-transform/functions';
import {MeshoptEncoder,MeshoptDecoder} from 'meshoptimizer';
import sharp from 'sharp';
const [i,o,max='1024']=process.argv.slice(2);await MeshoptEncoder.ready;
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.encoder':MeshoptEncoder,'meshopt.decoder':MeshoptDecoder}),doc=await io.read(i);
await doc.transform(dedup(),prune(),resample(),textureCompress({encoder:sharp,targetFormat:'webp',resize:[+max,+max],quality:84}),meshopt({encoder:MeshoptEncoder,level:'high'}));
await io.write(o,doc);
