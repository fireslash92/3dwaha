# يحوّل نموذج FBX من Tripo إلى GLB، ويصغّر خامته إلى 1024 (تجي بـ 4096، وما تحتاج اللعبة أكبر من 1024):
#   blender -b -P tools/blender/fbx_to_glb.py -- in.fbx out.glb
import bpy, sys
a = sys.argv[sys.argv.index('--') + 1:]
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.fbx(filepath=a[0])
for i in bpy.data.images:
    if i.size[0] > 1024: i.scale(1024, 1024)
bpy.ops.export_scene.gltf(filepath=a[1], export_format='GLB')
