# يخفف نماذج Poly Haven (CC0) الممسوحة ويكتبها أرقامًا صغيرة لعيّنة الوادي الواقعي
# blender -b -P tools/blender/real_pack.py -- <مجلد النماذج> <الناتج.json>
import bpy,sys,json,base64,numpy as np
src,out=sys.argv[sys.argv.index('--')+1:][:2]
# name in the game: (model, object suffix, triangles to keep or None)
JOBS={'b1':('namaqualand_boulder_02',None,620),'b2':('namaqualand_boulder_03',None,700),'b3':('namaqualand_boulder_05',None,520),'cliff':('namaqualand_cliff_02',None,6000),'shrubA':('wild_rooibos_bush','_d',None),'shrubB':('wild_rooibos_bush','_e',None)}
b64=lambda a:base64.b64encode(a.tobytes()).decode();R={}
for name,(k,suf,tris) in JOBS.items():
    bpy.ops.wm.read_factory_settings(use_empty=True);bpy.ops.import_scene.gltf(filepath=f'{src}/{k}/{k}.gltf')
    obs=[o for o in bpy.data.objects if o.type=='MESH' and (not suf or o.name.endswith(suf))];o=max(obs,key=lambda o:len(o.data.polygons))
    bpy.context.view_layer.objects.active=o
    if tris:
        w=o.modifiers.new('w','WELD');w.merge_threshold=.0005
        m=o.modifiers.new('d','DECIMATE');m.use_collapse_triangulate=True;m.ratio=min(1,tris/sum(len(p.vertices)-2 for p in o.data.polygons))
    e=o.evaluated_get(bpy.context.evaluated_depsgraph_get());me=e.to_mesh();me.transform(o.matrix_world);me.calc_loop_triangles()
    L=np.empty(len(me.loop_triangles)*3,int);me.loop_triangles.foreach_get('loops',L)
    li=np.empty(len(me.loops),int);me.loops.foreach_get('vertex_index',li);co=np.empty(len(me.vertices)*3);me.vertices.foreach_get('co',co);co=co.reshape(-1,3)
    no=np.empty(len(me.loops)*3);me.corner_normals.foreach_get('vector',no);no=no.reshape(-1,3);uv=np.empty(len(me.loops)*2);me.uv_layers.active.data.foreach_get('uv',uv);uv=uv.reshape(-1,2)
    if tris:  # smooth over the seams: the normal map carries the detail
        vn=np.zeros_like(co);P=co[li[L]].reshape(-1,3,3);fn=np.cross(P[:,1]-P[:,0],P[:,2]-P[:,0])
        for c in range(3):np.add.at(vn,li[L].reshape(-1,3)[:,c],fn)
        no=(vn/np.maximum(np.linalg.norm(vn,axis=1,keepdims=True),1e-9))[li]
    p=co[li[L]];p=p-np.array([(p[:,0].min()+p[:,0].max())/2,(p[:,1].min()+p[:,1].max())/2,p[:,2].min()])
    row=np.concatenate([np.round(p,4),np.round(no[L],2),np.round(uv[L],4)],1);u,ix=np.unique(row,axis=0,return_inverse=True);ix=ix.reshape(-1)
    s=float(np.abs(u[:,:3]).max());q=u[:,[0,2,1]]   # Blender z up -> game y up
    assert len(u)<65536
    R[name]={'s':s,'p':b64(np.round(q/s*32767).astype('<i2')),'n':b64(np.round(u[:,[3,5,4]]*127).astype('i1')),'u':b64(np.round(np.clip(u[:,6:8]%1.0001,0,1)*65535).astype('<u2')),'i':b64(ix.astype('<u2'))}
    print('##',name,len(ix)//3,'tris',len(u),'verts dim',np.ptp(p,axis=0).round(2),'uv',u[:,6:8].min(0),u[:,6:8].max(0))
json.dump(R,open(out,'w'))
