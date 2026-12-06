# يجهّز وحشًا جاهزًا من Tripo (بخامة مرسومة، بلا هيكل) ليصير نموذج وحش في المعركة، مثل نماذج tools/blender/monsters.py:
#   blender -b --factory-startup --python-exit-code 1 -P tools/blender/mon_import.py -- --in assets/source/eagle_tripo.glb --out assets/models/mon_bird.glb --kind bird [--preview DIR]
# يُدار ليواجه +X (نحو الفريق)، ويُكبَّر إلى عرض الجناحين المطلوب، ويُرفع عن الأرض إن كان طائرًا، ويأخذ هيكلًا بسيطًا (جسم وجناحان) وحركة رفرفة.
# الجسم شبكة واحدة باسم T_tex: اللعبة تضرب خامتها في لون الوحش من منطقته، فيبقى الرسم ويتغير اللون.
import bpy, bmesh, math, sys, os, json
from mathutils import Vector, Matrix
argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
arg = lambda k, d=None: argv[argv.index(k) + 1] if k in argv else d
INP, OUT, PREVIEW, KIND = arg('--in'), arg('--out'), arg('--preview'), arg('--kind', 'bird')
R = math.radians
bpy.ops.wm.read_factory_settings(use_empty=True); scn = bpy.context.scene
bpy.ops.import_scene.gltf(filepath=os.path.abspath(INP))
ob = [o for o in scn.objects if o.type == 'MESH'][0]
ob.data.transform(ob.matrix_world); ob.matrix_world = Matrix.Identity(4); ob.parent = None
for o in list(scn.objects):
    if o is not ob: bpy.data.objects.remove(o)
FACE = arg('--face', '-y')   # where the model looks; the game wants +X
ob.data.transform(Matrix.Rotation(R({'-y': 90, '+y': -90, '+x': 0, '-x': 180}[FACE]), 4, 'Z'))
vs = ob.data.vertices; span = max(v.co.y for v in vs) - min(v.co.y for v in vs)
# --fit x:100 / z:58: size by its length or height (a ground animal), instead of the wingspan (--span)
if arg('--fit'):
    ax, size = arg('--fit').split(':'); i = 'xyz'.index(ax); k = float(size) / (max(v.co[i] for v in vs) - min(v.co[i] for v in vs))
else: k = float(arg('--span', 74)) / span
ob.data.transform(Matrix.Scale(k, 4))
lo = min(v.co.z for v in vs); cx = (max(v.co.x for v in vs) + min(v.co.x for v in vs)) / 2
ob.data.transform(Matrix.Translation((-cx, 0, -lo + float(arg('--lift', 22 if KIND in ('bird', 'float') else 0)))))
ob.name = ob.data.name = 'T_tex'
for p in ob.data.polygons: p.use_smooth = True
mat = ob.data.materials[0]; nt = mat.node_tree
for n in nt.nodes:
    if n.type == 'TEX_IMAGE' and n.image and max(n.image.size) > 1024: n.image.scale(1024, 1024)
# --grey: the picture becomes light and shade only (normalised so its average is mid-grey), keeping the yellow of the beak, eyes and talons;
# the game then multiplies in each region's colour, as it does for the monsters made in Blender
if arg('--grey'):
    import colorsys
    for n in nt.nodes:
        if n.type != 'TEX_IMAGE' or not n.image: continue
        im = n.image; px = list(im.pixels); N = len(px) // 4
        lum = [.299 * px[i * 4] + .587 * px[i * 4 + 1] + .114 * px[i * 4 + 2] for i in range(N)]; avg = sum(lum) / N
        for i in range(N):
            r, g_, b = px[i * 4:i * 4 + 3]; h, sat, v = colorsys.rgb_to_hsv(r, g_, b)
            if .09 < h < .17 and sat > .55 and v > .45: continue   # yellow: the beak, the eyes, the feet
            l = min(1, lum[i] * .55 / max(avg, 1e-3)); px[i * 4] = px[i * 4 + 1] = px[i * 4 + 2] = l
        im.pixels = px; im.update()
zs = [v.co.z for v in vs]; Z0, Z1 = min(zs), max(zs); ZC = (Z0 + Z1) / 2
W = max(v.co.y for v in vs)
bpy.ops.object.armature_add(enter_editmode=True); arm = bpy.context.object; arm.name = arm.data.name = 'Rig'
eb = arm.data.edit_bones; eb.remove(eb[0])
def bone(n, h, t, p=None):
    b = eb.new(n); b.head, b.tail = h, t
    if p: b.parent = eb[p]
bone('root', (0, 0, 0), (0, 0, 4)); eb['root'].use_deform = False
bone('body', (-8, 0, ZC), (10, 0, ZC), 'root')
sm = lambda a, b, x: max(0, min(1, (x - a) / (b - a)))
X0, X1 = min(v.co.x for v in vs), max(v.co.x for v in vs)
if KIND == 'bird':
    SH = float(arg('--shoulder', 7))   # where the wing leaves the body, from the middle
    bone('wing.L', (0, SH, ZC + 2), (0, W, ZC + 2), 'body'); bone('wing.R', (0, -SH, ZC + 2), (0, -W, ZC + 2), 'body')
    parts = {'wing.L': lambda v: sm(SH - 1.5, SH + 4, v.co.y), 'wing.R': lambda v: sm(SH - 1.5, SH + 4, -v.co.y)}
else:
    # a ground animal: the body breathes; --tail X: what lies behind X sways; --head X: what lies before X looks about;
    # --head-z Z: a snake's raised neck and head, above Z, sways
    parts = {}
    if arg('--tail'):
        TX = float(arg('--tail')); bone('tail', (TX, 0, ZC), (X0, 0, ZC), 'body'); parts['tail'] = lambda v: sm(TX + 3, TX - 4, v.co.x)
    if arg('--head'):
        HX = float(arg('--head')); bone('head', (HX, 0, ZC), (X1, 0, ZC), 'body'); parts['head'] = lambda v: sm(HX - 3, HX + 4, v.co.x)
    if arg('--head-z'):
        HZ = float(arg('--head-z')); bone('head', (0, 0, HZ), (0, 0, Z1), 'body'); parts['head'] = lambda v: sm(HZ - 4, HZ + 6, v.co.z)
bpy.ops.object.mode_set(mode='OBJECT')
g = {n: ob.vertex_groups.new(name=n) for n in ['body'] + list(parts)}
for v in vs:
    rest = 1
    for n, f in parts.items():
        t = min(rest, f(v))
        if t > 0: g[n].add([v.index], t, 'REPLACE'); rest -= t
    if rest > 0: g['body'].add([v.index], rest, 'REPLACE')
ob.parent = arm; m = ob.modifiers.new('rig', 'ARMATURE'); m.object = arm
arm.animation_data_create(); pb = arm.pose.bones
for b in pb: b.rotation_mode = 'XYZ'
act = bpy.data.actions.new('idle'); arm.animation_data.action = act
for f in range(0, 25, 2):
    w = math.sin(f / 12 * 2 * math.pi)
    for b in pb: b.location = (0, 0, 0); b.rotation_euler = (0, 0, 0); b.scale = (1, 1, 1)
    if KIND == 'bird':
        pb['wing.L'].rotation_euler.x = R(28) * w; pb['wing.R'].rotation_euler.x = -R(28) * w   # flapping
        pb['body'].location.z = 2.2 * math.sin(f / 12 * 2 * math.pi + 1.6)
    else:
        pb['body'].scale = (1, 1 + .025 * w, 1)   # along the bone (the body's length): a breath
        pb['body'].location.y = .5 * w
        if KIND == 'float':   # a floating spirit (--kind float, with --lift): it bobs and rocks in the air
            pb['body'].location.z = 3 * math.sin(f / 12 * 2 * math.pi + 1.6); pb['body'].rotation_euler.y = R(4) * w
        if 'tail' in pb: pb['tail'].rotation_euler.z = R(12) * math.sin(f / 12 * 2 * math.pi + .8)
        if 'head' in pb: pb['head'].rotation_euler.z = R(5 if not arg('--head-z') else 9) * math.sin(f / 12 * 2 * math.pi + 2)
    for b in pb:
        b.keyframe_insert('location', frame=f); b.keyframe_insert('rotation_euler', frame=f); b.keyframe_insert('scale', frame=f)
tr = arm.animation_data.nla_tracks.new(); tr.name = 'idle'; tr.strips.new('idle', 0, act); arm.animation_data.action = None
for b in pb: b.location = (0, 0, 0); b.rotation_euler = (0, 0, 0); b.scale = (1, 1, 1)
# --zone NAME,h0,h1,smin,lmin,x0,x1,z0,z1,ymax[,y0,y1] (repeatable; a negative lmin -L means darker than L; y0,y1: a signed side range instead of |y|<=ymax; the first zone to claim a face keeps it): faces painted in that hue range and lying in that box become their own mesh T_tex_NAME,
# which the game recolours from the monster's own NAME colour (the golem's crystals and glowing eyes)
zparts = []
for zi, a in enumerate(argv):
    if a != '--zone': continue
    f = argv[zi + 1].split(','); nm = f[0]; h0, h1, smin, lmin, x0, x1, z0, z1, ym = map(float, f[1:10]); ys = tuple(map(float, f[10:12])) if len(f) > 10 else (-ym, ym)
    import colorsys
    img = next(n.image for n in nt.nodes if n.type == 'TEX_IMAGE' and n.image); px = img.pixels[:]; IW, IH = img.size; uvd = ob.data.uv_layers[0].data
    def hls(p):
        r = g_ = b = 0
        for l in p.loop_indices:
            u, v = uvd[l].uv; x = min(IW - 1, max(0, int(u * IW))); y = min(IH - 1, max(0, int(v * IH))); i = (y * IW + x) * 4; r += px[i]; g_ += px[i + 1]; b += px[i + 2]
        n = len(p.loop_indices); return colorsys.rgb_to_hls(r / n, g_ / n, b / n)
    sel = set(); acc = [0, 0, 0]
    for p in ob.data.polygons:
        h, l, sa = hls(p); c = p.center
        if h0 <= h <= h1 and sa >= smin and (l >= lmin if lmin >= 0 else l <= -lmin) and x0 <= c.x <= x1 and z0 <= c.z <= z1 and ys[0] <= c.y <= ys[1]:
            sel.add(p.index); acc[0] += h; acc[1] += sa; acc[2] += l
    if not sel: continue
    zo = ob.copy(); zo.data = ob.data.copy(); scn.collection.objects.link(zo); zo.name = zo.data.name = 'T_tex_' + nm
    bm = bmesh.new(); bm.from_mesh(zo.data); bm.faces.ensure_lookup_table(); bmesh.ops.delete(bm, geom=[f for f in bm.faces if f.index not in sel], context='FACES'); bm.to_mesh(zo.data); bm.free()
    bm = bmesh.new(); bm.from_mesh(ob.data); bm.faces.ensure_lookup_table(); bmesh.ops.delete(bm, geom=[f for f in bm.faces if f.index in sel], context='FACES'); bm.to_mesh(ob.data); bm.free()
    zparts.append(zo); print('ZONE', nm, len(sel), [round(v / len(sel), 3) for v in acc])
for o in bpy.data.objects: o.select_set(o in (arm, ob) or o in zparts)
bpy.ops.export_scene.gltf(filepath=os.path.abspath(OUT), export_format='GLB', use_selection=True, export_animations=True, export_animation_mode='NLA_TRACKS',
    export_skins=True, export_yup=True, export_materials='EXPORT', export_image_format='JPEG', export_image_quality=85)
stats = {'ok': True, 'out': OUT, 'bytes': os.path.getsize(OUT), 'tris': sum(len(p.vertices) - 2 for p in ob.data.polygons), 'span': round(2 * W, 1), 'z': [round(Z0, 1), round(Z1, 1)], 'x': [round(X0, 1), round(X1, 1)]}
if PREVIEW:
    tr.mute = True; os.makedirs(PREVIEW, exist_ok=True)
    scn.render.engine = 'CYCLES'; scn.cycles.device = 'CPU'; scn.cycles.samples = 16; scn.render.resolution_x, scn.render.resolution_y = 420, 340; scn.view_settings.view_transform = 'Standard'
    w = bpy.data.worlds.new('w'); scn.world = w; w.node_tree.nodes['Background'].inputs['Strength'].default_value = 1.3
    cam = bpy.data.objects.new('c', bpy.data.cameras.new('c')); scn.collection.objects.link(cam); scn.camera = cam; cam.data.type = 'ORTHO'; cam.data.ortho_scale = 2.4 * max(W, (X1 - X0) / 2, (Z1 - Z0) / 2)
    cam.location = (150, -110, ZC + 60); cam.rotation_euler = (Vector((0, 0, ZC)) - cam.location).to_track_quat('-Z', 'Y').to_euler()
    scn.render.filepath = os.path.join(PREVIEW, 'mon.png'); bpy.ops.render.render(write_still=True)
print('@@JSON@@' + json.dumps(stats))
