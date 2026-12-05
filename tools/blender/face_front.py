# صورة أمامية لوجه نموذج بخامة جاهزة، بلون الخامة فقط (512×512، x من -7 إلى 7، وz من 23.5 إلى 37.5)، لترسم عليها face_patch.py رقعتي الوجه:
#   blender -b --factory-startup -P tools/blender/face_front.py -- OUTDIR [model.glb]
import bpy, sys, math
out = sys.argv[sys.argv.index('--') + 1]
bpy.ops.wm.read_factory_settings(use_empty=True); argv = sys.argv[sys.argv.index('--') + 1:]; bpy.ops.import_scene.gltf(filepath=argv[1] if len(argv) > 1 else 'assets/models/nasser_tunic.glb')
scn = bpy.context.scene
for o in scn.objects:
    if o.type == 'ARMATURE' and o.animation_data:
        for t in o.animation_data.nla_tracks: t.mute = True
ob = [o for o in scn.objects if o.type == 'MESH'][0]
mat = ob.data.materials[0]; nt = mat.node_tree; tx = [n for n in nt.nodes if n.type == 'TEX_IMAGE'][0]
em = nt.nodes.new('ShaderNodeEmission'); outn = [n for n in nt.nodes if n.type == 'OUTPUT_MATERIAL'][0]
nt.links.new(tx.outputs['Color'], em.inputs['Color']); nt.links.new(em.outputs['Emission'], outn.inputs['Surface'])
scn.render.engine = 'CYCLES'; scn.cycles.samples = 4; scn.cycles.device = 'CPU'; scn.view_settings.view_transform = 'Standard'; scn.render.film_transparent = True
# window: x -7.5..7.5, z 23.5..37.5 in the game's units (glTF import: z up, figure faces -y)
scn.render.resolution_x = scn.render.resolution_y = 512
FW = float(sys.argv[sys.argv.index("--") + 4]) if len(sys.argv) > sys.argv.index("--") + 4 else 14   # the window's width (a chibi's big head needs more): pass the same to nasser_import.py --face-w
cam = bpy.data.objects.new('c', bpy.data.cameras.new('c')); scn.collection.objects.link(cam); scn.camera = cam; cam.data.type = 'ORTHO'; cam.data.ortho_scale = FW
FZ = float(argv[2]) if len(argv) > 2 else 30.5   # the window's centre height (a taller hat pushes the face down)
cam.location = (0, -60, FZ); cam.rotation_euler = (math.radians(90), 0, 0)
scn.render.filepath = out + '/front.png'; bpy.ops.render.render(write_still=True)
