# يجهّز نموذج ناصر الجاهز (assets/source/nasser_tripo.glb، نموذج بخامة مرسومة وبلا هيكل) ليصير شخصية اللاعب بنفس خصائص النموذج السابق:
#   blender -b --factory-startup --python-exit-code 1 -P tools/blender/nasser_import.py -- --in assets/source/nasser_tripo.glb --out assets/models/nasser_tunic.glb [--preview DIR]
# يُدار ليواجه -Y، ويُكبَّر إلى ارتفاع ٤٣٫٥٤ وباطن الحذاء على z=0، ويأخذ هيكل اللعبة بنفس أسماء العظام، وأوزانًا من شكل الجسم
# (أربع عظام على الأكثر لكل رأس)، وحركتي الوقوف والمشي. تبقى خامة اللون (مصغّرة إلى 1024)، وتُحذف خامة النتوءات حفاظًا على الحجم.
# (الملف الأصلي مضغوط بـ meshopt: يُفك أولًا بـ tools/blender/glb_decode.mjs.)
import bpy, bmesh, math, sys, os, json
from mathutils import Vector, Matrix

argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
arg = lambda k, d=None: argv[argv.index(k) + 1] if k in argv else d
INP, OUT, PREVIEW = arg("--in", "assets/source/nasser_tripo.glb"), arg("--out", "nasser_tunic.glb"), arg("--preview")
# --hem: where the skirt ends (7.6 for Nasser's tunic; a long dress like Aisha's comes down to about 3.5); --face +x|-x|+y|-y: where the model looks
R = math.radians; H = float(arg('--height', 43.54)); FLARE = float(arg('--flare', 0))
bpy.ops.wm.read_factory_settings(use_empty=True); scn = bpy.context.scene
bpy.ops.import_scene.gltf(filepath=os.path.abspath(INP))
ob = [o for o in scn.objects if o.type == 'MESH'][0]
# bake the import transform, turn to face -Y (the model looks along +X), scale to the hero's height, feet on the ground
ob.data.transform(ob.matrix_world); ob.matrix_world = Matrix.Identity(4); ob.parent = None
for o in list(scn.objects):
    if o is not ob: bpy.data.objects.remove(o)
FACE = arg('--face', '+x')
ob.data.transform(Matrix.Rotation(R({'+x': -90, '-x': 90, '+y': 180, '-y': 0}[FACE]), 4, 'Z'))
zs = [v.co.z for v in ob.data.vertices]; lo, hi = min(zs), max(zs); k = H / (hi - lo)
ob.data.transform(Matrix.Scale(k, 4) @ Matrix.Translation((0, 0, -lo)))
xs = [v.co.x for v in ob.data.vertices]; cx = (min(xs) + max(xs)) / 2; ob.data.transform(Matrix.Translation((-cx, 0, 0)))
ob.name = ob.data.name = 'Body'
for p in ob.data.polygons: p.use_smooth = True
# the material: keep the base colour, drop the normal map, make the colour texture 1024 square
mat = ob.data.materials[0]; nt = mat.node_tree
for n in list(nt.nodes):
    if n.type == 'NORMAL_MAP' or (n.type == 'TEX_IMAGE' and n.image and 'Normal' in n.image.name):
        if n.type == 'TEX_IMAGE': img = n.image; nt.nodes.remove(n); bpy.data.images.remove(img)
        else: nt.nodes.remove(n)
for n in nt.nodes:
    if n.type == 'TEX_IMAGE' and n.image and max(n.image.size) > 1024: n.image.scale(1024, 1024)
bsdf = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED'); bsdf.inputs['Metallic'].default_value = 0; bsdf.inputs['Roughness'].default_value = .8

# ---------------------------------------------------------------- the skeleton: the game's bone names, placed from this body (measured slice by slice)
HIP_Z, SH_X, SH_Z = 9.6, 7.0, 20.6
bpy.ops.object.armature_add(enter_editmode=True); arm = bpy.context.object; arm.name = arm.data.name = 'Rig'
eb = arm.data.edit_bones; eb.remove(eb[0])
def bone(n, h, t, p=None, deform=True):
    b = eb.new(n); b.head, b.tail, b.use_deform = h, t, deform
    if p: b.parent = eb[p]
bone('root', (0, 0, 0), (0, 1.5, 0), deform=False)
bone('hips', (0, 0, HIP_Z), (0, 0, 14), 'root'); bone('chest', (0, 0, 14), (0, 0, 22.4), 'hips')
bone('neck', (0, 0, 22.4), (0, 0, 24.8), 'chest'); bone('head', (0, 0, 24.8), (0, 0, 43), 'neck')
for s, side in ((-1, 'R'), (1, 'L')):
    bone(f'upperarm.{side}', (s * SH_X, 0, SH_Z), (s * 9.3, -.2, 16.6), 'chest')
    bone(f'forearm.{side}', (s * 9.3, -.2, 16.6), (s * 10.4, -.6, 13.4), f'upperarm.{side}')
    bone(f'hand.{side}', (s * 10.4, -.6, 13.4), (s * 10.6, -.8, 9.8), f'forearm.{side}')
    bone(f'thigh.{side}', (s * 2.6, 0, HIP_Z - .4), (s * 2.6, 0, 4.8), 'hips')
    bone(f'shin.{side}', (s * 2.6, 0, 4.8), (s * 2.6, 0, 1.4), f'thigh.{side}')
    bone(f'foot.{side}', (s * 2.6, 0, 1.4), (s * 2.6, -3.6, .6), f'shin.{side}')
bpy.ops.object.mode_set(mode='OBJECT')
B = {b.name: (b.head_local.copy(), b.tail_local.copy()) for b in arm.data.bones}

# ---------------------------------------------------------------- weights from the shape: legs below the hem, arms out from the body, a smooth neck
def seg(p, n):
    a, b = B[n]; ab = b - a; t = max(0, min(1, (p - a).dot(ab) / ab.length_squared)); return (p - (a + ab * t)).length, t
sm = lambda e0, e1, x: max(0, min(1, (x - e0) / (e1 - e0)))
def rule(p):
    x, y, z = p; side = 'L' if x > 0 else 'R'; ax = abs(x)
    out = {}
    def add(n, w):
        if w > 1e-3: out[n] = out.get(n, 0) + w
    # arm or body: whichever surface the point is nearer to (the arm a tube of radius 2.6 round its bones, the body a column of radius 5.6)
    d1, t1 = seg(p, f'upperarm.{side}'); d2, t2 = seg(p, f'forearm.{side}'); d3, t3 = seg(p, f'hand.{side}')
    da = min(d1, d2, d3) - 2.6; dt = max(0, math.sqrt(x * x + (y / .8) ** 2) - (5.6 + FLARE * max(0, 17 - z)))   # --flare widens the body toward a long skirt's hem
    a = sm(-.8, .8, dt - da) if 9.6 < z < 22 and not arg('--rigid-arms') else 0   # --rigid-arms: hands that hold something (a cane) move with the body
    if a > 0:
        if d3 < min(d1, d2): add(f'hand.{side}', a)
        elif d2 < d1: add(f'forearm.{side}', a * (1 - .3 * sm(.25, 0, t2))); add(f'upperarm.{side}', a * .3 * sm(.25, 0, t2))
        else: k = sm(.0, .35, t1); add(f'upperarm.{side}', a * (.4 + .6 * k)); add('chest', a * .6 * (1 - k))
    if a >= 1: return out
    b = 1 - a
    HEM = float(arg('--hem', 7.6))
    if z < min(HEM, 7.6):   # below the hem: trousers and boots
        if z < 2.0 or (z < 3.0 and y < -2.2): add(f'foot.{side}', b)
        elif z < 4.2: add(f'shin.{side}', b)
        elif z < 5.6: k = sm(4.2, 5.6, z); add(f'shin.{side}', b * (1 - k)); add(f'thigh.{side}', b * k)
        else: k = sm(5.6, 7.6, z); add(f'thigh.{side}', b * (1 - .3 * k)); add('hips', b * .3 * k)
        return out
    if z < 11:    # the skirt: follows the hips, a little of the thigh on each side, more toward the hem
        k = sm(11, HEM, z) * min(1, ax / 4); add('hips', b * (1 - .45 * k)); add(f'thigh.{side}', b * .45 * k); return out
    if z < 22.4: k = sm(12.5, 16, z); add('hips', b * (1 - k)); add('chest', b * k); return out
    if z < 25.4: k = sm(22.4, 25.4, z); add('neck', b * (1 - k * .5)); add('chest' if z < 23.6 else 'head', b * (.3 + k * .2)); return out
    add('head', b); return out
groups = {n: ob.vertex_groups.new(name=n) for n in B if n != 'root'}
for v in ob.data.vertices:
    w = sorted(((w, n) for n, w in rule(v.co).items()), reverse=True)[:4]; t = sum(a for a, n in w) or 1
    for a, n in w: groups[n].add([v.index], a / t, 'REPLACE')
# the hands were made fused to the sides of the tunic: cut the faces that join a hand or forearm to the body, or a raised arm drags a sheet with it
gi = {g.index: g.name for g in ob.vertex_groups}
def top(v): return max(v.groups, key=lambda e: e.weight, default=None)
dom = {v.index: gi[top(v).group] if top(v) else '' for v in ob.data.vertices}
ARM = lambda n: n.startswith(('hand', 'forearm')); BODY = lambda n: n in ('hips', 'chest') or n.startswith('thigh')
bm = bmesh.new(); bm.from_mesh(ob.data); bm.faces.ensure_lookup_table()
cut = [f for f in bm.faces if any(ARM(dom[v.index]) for v in f.verts) and any(BODY(dom[v.index]) for v in f.verts)] if not arg('--no-cut') else []
bmesh.ops.delete(bm, geom=cut, context='FACES_ONLY'); bm.to_mesh(ob.data); bm.free(); print('CUT', len(cut))
ob.parent = arm; m = ob.modifiers.new('rig', 'ARMATURE'); m.object = arm
# --cane x0,x1,y0,y1,ztop: the stick becomes its own mesh 'Cane' (the game shows it only for those who walk with one), planted with the hips
# --hat ztop: the headwear above that height becomes 'Hat', which the game recolours per character
SPLIT = []
def split(name, test, bone_):
    global ob
    bm = bmesh.new(); bm.from_mesh(ob.data); bm.faces.ensure_lookup_table()
    uvl = bm.loops.layers.uv.active
    sel = [f.index for f in bm.faces if test(f.calc_center_median(), f, uvl)]; bm.free()
    if not sel: return
    part = ob.copy(); part.data = ob.data.copy(); scn.collection.objects.link(part); part.name = part.data.name = name
    for o_, keep in ((part, True), (ob, False)):
        b2 = bmesh.new(); b2.from_mesh(o_.data); b2.faces.ensure_lookup_table(); S = set(sel)
        bmesh.ops.delete(b2, geom=[f for f in b2.faces if (f.index in S) != keep], context='FACES'); b2.to_mesh(o_.data); b2.free()
    if bone_:
        for g_ in list(part.vertex_groups): part.vertex_groups.remove(g_)
        part.vertex_groups.new(name=bone_).add([v.index for v in part.data.vertices], 1.0, 'REPLACE')
    part.parent = arm; SPLIT.append(part); print('SPLIT', name, len(part.data.polygons))
if arg('--cane'):
    cx0, cx1, cy0, cy1, cz = map(float, arg('--cane').split(',')); split('Cane', lambda c, *_: cx0 <= c.x <= cx1 and cy0 <= c.y <= cy1 and c.z <= cz, 'hips')
if arg('--hat'):
    hv = [float(v) for v in arg('--hat').split(',')]; hz, slope = hv[0], (hv[1] if len(hv) > 1 else 0)   # z at the middle, and how much it drops toward the back (a hat sits tilted)
    split('Hat', lambda c, *_: c.z >= hz - slope * c.y, 'head')
# --hat-white zmin: a white cap fused to the head (a kumma): above zmin, the faces whose picture is white or grey are the cap.
# --robe-white zmax: the same below zmax, for a white dishdasha the game redraws in each man's colour (its own skin weights kept)
if arg('--hat-white') or arg('--robe-white') or arg('--hat-plane') or arg('--colour-parts') or arg('--robe-z'):
    import numpy as np
    img = next(n.image for m_ in ob.data.materials if m_ and m_.use_nodes for n in m_.node_tree.nodes if n.type == 'TEX_IMAGE' and n.image)
    IW, IH = img.size; PX = np.empty(IW * IH * 4, dtype=np.float32); img.pixels.foreach_get(PX); PX = PX.reshape(IH, IW, 4)
    def isw(u, v):
        p = PX[min(IH - 1, max(0, int(v * IH))), min(IW - 1, max(0, int(u * IW)))]
        r, g, b = p[:3]; return max(r, g, b) > .35 and max(r, g, b) - min(r, g, b) < .12   # white or the grey of its embroidery (little colour, by chroma: HLS saturation runs high near white): not the orange skin, not the black hair
    import colorsys
    def pix(u, v): return PX[min(IH - 1, max(0, int(v * IH))), min(IW - 1, max(0, int(u * IW)))][:3]
    def isdark(u, v): return max(pix(u, v)) < .3
    def isgold(u, v):
        r, g, b = pix(u, v); h = colorsys.rgb_to_hsv(r, g, b)[0] * 360; return 30 <= h <= 62 and max(r, g, b) - min(r, g, b) > .38 and max(r, g, b) > .45
    CLS = {'white': isw, 'dark': isdark, 'gold': isgold, 'cloth': lambda u, v: isw(u, v) or isgold(u, v)}   # cloth: a white dress with its gold embroidery, one piece (the game tells the two apart per pixel)
    def votes(f, uvl, pred=None):   # the corners and the middle: how many of them are of the colour
        pred = pred or isw; uv = [l[uvl].uv for l in f.loops]; n = len(uv)
        return sum(pred(*q) for q in uv) + pred(sum(q[0] for q in uv) / n, sum(q[1] for q in uv) / n), n + 1
    def white_split(name, z0, z1, bone_, pred=None, keep=lambda c: True, passes=2, need=None):
        # the triangles on the white part's edge are half skin, half white: cut them small first, so the split follows the picture's edge
        for _ in range(passes):
            bm = bmesh.new(); bm.from_mesh(ob.data); uvl = bm.loops.layers.uv.active
            mixed = [f for f in bm.faces if z0 - 1 <= f.calc_center_median().z <= z1 + 1 and keep(f.calc_center_median()) and 0 < votes(f, uvl, pred)[0] < votes(f, uvl, pred)[1]]
            edges = list({e for f in mixed for e in f.edges})
            if edges: bmesh.ops.subdivide_edges(bm, edges=edges, cuts=1, use_grid_fill=True)
            bmesh.ops.triangulate(bm, faces=bm.faces[:]); bm.to_mesh(ob.data); bm.free(); print('EDGE', name, len(mixed))
        split(name, lambda c, f, uvl: z0 <= c.z <= z1 and keep(c) and (votes(f, uvl, pred)[0] >= need if need else votes(f, uvl, pred)[0] * 2 > votes(f, uvl, pred)[1]), bone_)
    # --hat-plane z,slope: a coloured turban (a massar) the colour of the skin: cut exactly along a tilted plane (z at the middle, rising toward the face),
    # and keep the black hair below it at the back out of the cap
    if arg('--hat-plane'):
        hz_, sl_ = map(float, arg('--hat-plane').split(','))
        bm = bmesh.new(); bm.from_mesh(ob.data)
        geom = [f for f in bm.faces if f.calc_center_median().z > hz_ - 8]; geom = list({x for f in geom for x in list(f.verts) + list(f.edges)}) + geom
        bmesh.ops.bisect_plane(bm, geom=geom, plane_co=(0, 0, hz_), plane_no=(0, sl_, 1)); bmesh.ops.triangulate(bm, faces=bm.faces[:]); bm.to_mesh(ob.data); bm.free()
        def dark(f, uvl):
            uv = [l[uvl].uv for l in f.loops]; n = len(uv); u, v = sum(q[0] for q in uv) / n, sum(q[1] for q in uv) / n
            p = PX[min(IH - 1, max(0, int(v * IH))), min(IW - 1, max(0, int(u * IW)))]; return max(p[:3]) < .28
        split('Hat', lambda c, f, uvl: c.z >= hz_ - sl_ * c.y - 1e-4 and not dark(f, uvl), 'head')
    # --colour-parts "Scarf:dark:8:99": clothes told apart by their colour in the picture, each recoloured in the game.
    # --face-oval "cz,rx,rz": the face, kept out of them (its brows, lashes and amber eyes are dark and gold too)
    if arg('--colour-parts'):
        fo = [float(v) for v in arg('--face-oval', '0,0,0').split(',')]
        keep = lambda c: not (fo[1] and c.y < 0 and (c.x / fo[1]) ** 2 + ((c.z - fo[0]) / fo[2]) ** 2 < 1)
        for spec in arg('--colour-parts').split(';'):
            # optional 5th field: how many times the edge is cut finer; 6th: how many of a face's samples must be of the colour (else most of them);
            # 1 takes every face that touches the colour, for a part the game recolours per pixel (it keeps the skin and gold within)
            nm, cl, a_, b_, *ps = spec.split(':'); white_split(nm, float(a_), float(b_), None, CLS[cl], keep, int(ps[0]) if ps else 2, int(ps[1]) if len(ps) > 1 else None)
    # --robe-z z0,z1: a dress whose picture has its shading baked in (white in shadow reads brown): everything between the feet and the head,
    # hands and all; the game recolours it per pixel and leaves the skin as it is
    if arg('--robe-z'):
        rz0, rz1 = map(float, arg('--robe-z').split(',')); split('Robe', lambda c, *_: rz0 <= c.z <= rz1, None)
    if arg('--hat-white'): white_split('Hat', float(arg('--hat-white')), 1e9, 'head')
    if arg('--robe-white'): white_split('Robe', -1e9, float(arg('--robe-white')), None)

# ---------------------------------------------------------------- the face's moving parts: closed eyes (blink) and a closed mouth (talk)
# two thin copies of the face just in front of it, painted with the patch image (tools/blender/face_patch.py) in a front projection
PATCH = arg('--face-patch'); EXTRA = []
if PATCH:
    pimg = bpy.data.images.load(os.path.abspath(PATCH)); pimg.pack()
    pm = bpy.data.materials.new('FacePatch'); pn = pm.node_tree; pb_ = pn.nodes['Principled BSDF']; pt = pn.nodes.new('ShaderNodeTexImage'); pt.image = pimg
    pn.links.new(pt.outputs['Color'], pb_.inputs['Base Color']); pn.links.new(pt.outputs['Alpha'], pb_.inputs['Alpha']); pb_.inputs['Roughness'].default_value = .8
    try: pm.surface_render_method = 'BLENDED'
    except Exception: pass
    FZ = float(arg('--face-z', 30.5))   # centre of the face window, as given to face_front.py
    FW = float(arg('--face-w', 14)); FH = FW / 2   # the window's width, as given to face_front.py (a chibi's big head needs more)
    toW = lambda px, py: ((px / 512) * FW - FH, FZ + FH - (py / 512) * FW)
    def boxes(spec): return [tuple(map(float, b.split(','))) for b in spec.split(';')]
    for name, spec in (('Blink', arg('--eyes', '40,200,198,345;312,195,472,340')), ('Mouth', arg('--mouth', '205,378,305,435'))):
        wb = [(toW(b[0] - 14, b[3] + 14), toW(b[2] + 14, b[1] - 14)) for b in boxes(spec)]   # (xmin, zmin), (xmax, zmax), with a margin
        bm = bmesh.new(); bm.from_mesh(ob.data); bm.faces.ensure_lookup_table()
        inbox = lambda p, m=0: any(a[0] - m <= p.x <= b[0] + m and a[1] - m <= p.z <= b[1] + m for a, b in wb)
        # rough cut (any corner near the box), then split the faces finely and keep those whose centre is inside: coarse meshes have big faces
        bmesh.ops.delete(bm, geom=[f for f in bm.faces if not (f.calc_center_median().y < -2 and any(inbox(v.co, 1.5) for v in f.verts))], context='FACES')
        avg = sum(e.calc_length() for e in bm.edges) / max(1, len(bm.edges)); cuts = max(0, min(3, int(avg / .35)))   # only as fine as needed (~.35 units)
        if cuts: bmesh.ops.subdivide_edges(bm, edges=bm.edges[:], cuts=cuts, use_grid_fill=True)
        bmesh.ops.delete(bm, geom=[f for f in bm.faces if not inbox(f.calc_center_median())], context='FACES')
        for v in bm.verts: v.co.y -= float(arg('--patch-lift', .06))   # straight toward the viewer: split vertices at texture seams stay together, so no cracks open
        uvl = bm.loops.layers.uv.active
        for f in bm.faces:
            for l in f.loops: l[uvl].uv = (min(1, max(0, (l.vert.co.x + FH) / FW)), min(1, max(0, (l.vert.co.z - (FZ - FH)) / FW)))   # inside 0..1, so the packer quantizes them like the body's
        me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); po = bpy.data.objects.new(name, me); scn.collection.objects.link(po)
        me.materials.clear(); me.materials.append(pm)
        for g in list(po.vertex_groups): po.vertex_groups.remove(g)
        po.vertex_groups.new(name='head').add([v.index for v in me.vertices], 1.0, 'REPLACE')
        po.parent = arm; mm = po.modifiers.new('rig', 'ARMATURE'); mm.object = arm; EXTRA.append(po)
    print('PATCH', [(o.name, len(o.data.polygons)) for o in EXTRA])

# ---------------------------------------------------------------- idle and walk, the same clips as the built hero
arm.animation_data_create(); pb = arm.pose.bones
for b in pb: b.rotation_mode = 'XYZ'
def key(name, frames, fn):
    act = bpy.data.actions.new(name); arm.animation_data.action = act
    for f in frames:
        for b in pb: b.location = (0, 0, 0); b.rotation_euler = (0, 0, 0)
        fn(f)
        for b in pb: b.keyframe_insert('location', frame=f); b.keyframe_insert('rotation_euler', frame=f)
    act.use_fake_user = True; return act
def idle(f):
    k = math.sin(f / 48 * 2 * math.pi)
    pb['chest'].rotation_euler.x = R(1.2) * k; pb['hips'].location.y = .12 * k
    pb['head'].rotation_euler.x = R(-1.5) * k; pb['head'].rotation_euler.z = R(2.5) * math.sin(f / 48 * 2 * math.pi + 1)
    for side, s in (('L', 1), ('R', -1)): pb[f'upperarm.{side}'].rotation_euler.y = R(2) * k * s
def walk(f):
    p = f / 24 * 2 * math.pi; sw = math.sin(p)
    pb['hips'].location.y = abs(math.sin(p)) * .8; pb['hips'].rotation_euler.y = R(5) * sw
    pb['chest'].rotation_euler.y = -R(7) * sw; pb['chest'].rotation_euler.x = R(4); pb['head'].rotation_euler.y = R(4) * sw
    for side, s in (('L', 1), ('R', -1)):
        ph = sw * s
        pb[f'thigh.{side}'].rotation_euler.x = R(28) * ph; pb[f'shin.{side}'].rotation_euler.x = -R(32) * max(0, math.cos(p) * s)
        pb[f'upperarm.{side}'].rotation_euler.x = -R(24) * ph; pb[f'forearm.{side}'].rotation_euler.x = -R(12) - R(10) * max(0, -ph)
acts = [key('idle', range(0, 49, 6), idle), key('walk', range(0, 25, 2), walk)]
for act in acts:
    tr = arm.animation_data.nla_tracks.new(); tr.name = act.name; tr.strips.new(act.name, 0, act)
arm.animation_data.action = None
for b in pb: b.location = (0, 0, 0); b.rotation_euler = (0, 0, 0)

# ---------------------------------------------------------------- export
for o in bpy.data.objects: o.select_set(o in (arm, ob) or o in EXTRA or o in SPLIT)
bpy.ops.export_scene.gltf(filepath=os.path.abspath(OUT), export_format='GLB', use_selection=True, export_animations=True, export_animation_mode='NLA_TRACKS',
    export_skins=True, export_yup=True, export_materials='EXPORT', export_image_format='JPEG', export_image_quality=85)
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import glb_pack
if not arg("--no-pack"): glb_pack.pack(os.path.abspath(OUT))
stats = {'ok': True, 'out': OUT, 'bytes': os.path.getsize(OUT), 'tris': sum(len(p.vertices) - 2 for p in ob.data.polygons), 'height': round(max(v.co.z for v in ob.data.vertices), 2), 'lowest': round(min(v.co.z for v in ob.data.vertices), 2)}
if PREVIEW:
    for tr in arm.animation_data.nla_tracks: tr.mute = True
    os.makedirs(PREVIEW, exist_ok=True)
    scn.render.engine = 'CYCLES'; scn.cycles.device = 'CPU'; scn.cycles.samples = 24
    scn.render.resolution_x, scn.render.resolution_y = 360, 460; scn.view_settings.view_transform = 'Standard'
    w = bpy.data.worlds.new('w'); scn.world = w; w.node_tree.nodes['Background'].inputs['Color'].default_value = (.7, .72, .78, 1); w.node_tree.nodes['Background'].inputs['Strength'].default_value = 1.4
    cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); scn.collection.objects.link(cam); scn.camera = cam; cam.data.type = 'ORTHO'; cam.data.ortho_scale = 50
    # a pose test too: an arm raised and a step, to check the weights
    for name, a, pose in (('front', 0, None), ('three', -35, None), ('side', -90, None), ('pose', -25, 1)):
        for b in pb: b.rotation_euler = (0, 0, 0)
        if pose: pb['upperarm.R'].rotation_euler.x = R(-110); pb['thigh.L'].rotation_euler.x = R(-35); pb['shin.L'].rotation_euler.x = R(40); pb['head'].rotation_euler.z = R(25)
        bpy.context.view_layer.update()
        r = R(a); cam.location = (math.sin(r) * 120, -math.cos(r) * 120, 21.5); cam.rotation_euler = (R(90), 0, r)
        scn.render.filepath = os.path.join(PREVIEW, f'imp_{name}.png'); bpy.ops.render.render(write_still=True)
print('@@JSON@@' + json.dumps(stats))
