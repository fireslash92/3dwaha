# ناصر بهيكل عظمي، يُبنى كله بالكود في Blender 5.3 (بلا نماذج من الخارج):
#   blender -b --factory-startup --python-exit-code 1 -P tools/blender/nasser.py -- --out assets/models/nasser.glb [--preview DIR]
# الجسم والدشداشة قطعة واحدة ناعمة (Voxel Remesh ثم تخفيف)، والألوان تُنقل إليها من القطع الأصلية. الوجه والكمة والفراخة قطع منفصلة.
# الهيكل: جذع ورقبة ورأس وذراعان وساقان، وثماني عظام لذيل الدشداشة (أمام وخلف ويمين ويسار، بعقدتين) وعظمة للفراخة
# يحرّكها التطبيق بنوابض. وحركتان: وقوف بتنفّس، ومشي متكرر. وللوجه شكلان: رمشة وكلام.
# الوحدات وحدات اللعبة نفسها (ارتفاع ناصر نحو ٤٦)، والوجه نحو -Y.
import bpy, bmesh, math, sys, os, json
from mathutils import Vector, Matrix
from mathutils.bvhtree import BVHTree

argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
OUT = argv[argv.index("--out") + 1] if "--out" in argv else "nasser.glb"
PREVIEW = argv[argv.index("--preview") + 1] if "--preview" in argv else None
SAVE = argv[argv.index("--save") + 1] if "--save" in argv else None

def hexc(h, a=1.0):
    h = h.lstrip('#'); c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    # sRGB to linear, since Blender stores colour attributes in linear space
    return tuple((v / 12.92 if v <= .04045 else ((v + .055) / 1.055) ** 2.4) for v in c) + (a,)

SKIN, HAIR = '#f3cba3', '#5b3a22'
ROBE, ROBE_SH, TASSEL = '#f7f5ef', '#d9d4c8', '#b9a27c'
KUMMA, KUMMA2 = '#f7f3ea', '#a9472a'
SANDAL = '#6b4026'

bpy.ops.wm.read_factory_settings(use_empty=True)
scn = bpy.context.scene

# ---------------------------------------------------------------- building blocks (bmesh, with a colour per face)
class Parts:
    def __init__(self): self.bm = bmesh.new(); self.col = []
    def add(self, geom_fn, color, mat=Matrix()):
        before = len(self.bm.faces)
        geom_fn(self.bm, mat)
        self.col += [color] * (len(self.bm.faces) - before)

def lathe(profile, seg=28, sx=1.0, sy=1.0, cap_top=True, cap_bot=True, x0=0, y0=0):
    """surface of revolution through (z, r) points, optionally squashed in x / y"""
    def f(bm, mat):
        rings = []
        for z, r in profile:
            ring = [bm.verts.new(mat @ Vector((x0 + math.cos(a) * r * sx, y0 + math.sin(a) * r * sy, z))) for a in [i / seg * 2 * math.pi for i in range(seg)]]
            rings.append(ring)
        for a, b in zip(rings, rings[1:]):
            for i in range(seg):
                bm.faces.new((a[i], a[(i + 1) % seg], b[(i + 1) % seg], b[i]))
        if cap_bot: bm.faces.new(list(reversed(rings[0])))
        if cap_top: bm.faces.new(rings[-1])
    return f

def sphere(c, r, s=(1, 1, 1), seg=20):
    def f(bm, mat):
        m = mat @ Matrix.Translation(c) @ Matrix.Diagonal((s[0], s[1], s[2], 1))
        bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=max(6, seg // 2), radius=r, matrix=m)
    return f

def capsule(a, b, r, seg=14):
    """a tube between two points with round ends"""
    a, b = Vector(a), Vector(b); d = b - a; L = d.length
    rot = d.to_track_quat('Z', 'Y').to_matrix().to_4x4()
    def f(bm, mat):
        m = mat @ Matrix.Translation(a) @ rot
        bmesh.ops.create_cone(bm, cap_ends=True, segments=seg, radius1=r, radius2=r * .92, depth=L, matrix=m @ Matrix.Translation((0, 0, L / 2)))
        bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=8, radius=r, matrix=m)
        bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=8, radius=r * .92, matrix=m @ Matrix.Translation((0, 0, L)))
    return f

def box(c, s, rz=0):
    def f(bm, mat):
        m = mat @ Matrix.Translation(c) @ Matrix.Rotation(rz, 4, 'Z') @ Matrix.Diagonal((s[0], s[1], s[2], 1))
        bmesh.ops.create_cube(bm, size=1, matrix=m)
    return f

def to_object(parts, name):
    me = bpy.data.meshes.new(name); parts.bm.to_mesh(me); parts.bm.free()
    ob = bpy.data.objects.new(name, me); scn.collection.objects.link(ob)
    att = me.color_attributes.new('Col', 'BYTE_COLOR', 'CORNER')
    for poly, c in zip(me.polygons, parts.col):
        for li in poly.loop_indices: att.data[li].color = c
    return ob

# ---------------------------------------------------------------- the body in its dishdasha (later fused into one skin)
SH_X, SH_Z, HIP_X, HIP_Z, NECK_Z, HEAD_Z, HEAD_R = 8.0, 22.4, 3.3, 11.0, 24.5, 31.5, 8.6
body = Parts()
robe_profile = [(3.0, 8.9), (4.0, 8.8), (6.5, 8.3), (9.0, 7.7), (11.0, 7.3), (14.0, 7.1), (17.5, 7.3), (20.5, 7.4), (22.4, 6.6), (23.6, 4.4), (24.4, 3.1)]
body.add(lathe(robe_profile, seg=32, sx=1.08, sy=.9), hexc(ROBE))
body.add(lathe([(23.2, 3.0), (26.4, 2.8)], seg=16), hexc(SKIN))                       # neck
body.add(sphere((0, 0, HEAD_Z), HEAD_R, (1, .97, 1.02), seg=28), hexc(SKIN))           # head
for s in (-1, 1):
    body.add(sphere((s * 8.4, -.1, 31.2), 1.9, (.55, .9, 1.1), seg=10), hexc(SKIN))     # ears
    # arms in a relaxed A pose: white sleeves, hands of skin
    sh, el, wr = (s * SH_X, 0, SH_Z - .4), (s * (SH_X + 3.2), -.3, 17.2), (s * (SH_X + 5.2), -.9, 12.8)
    body.add(capsule(sh, el, 2.75), hexc(ROBE)); body.add(capsule(el, wr, 2.45), hexc(ROBE))
    body.add(sphere((s * (SH_X + 5.8), -1.1, 11.0), 2.2, (1, .9, 1.1), seg=12), hexc(SKIN))
    # shins and sandals showing below the hem
    body.add(capsule((s * HIP_X, 0, 4.0), (s * HIP_X, -.2, 1.3), 1.7), hexc(SKIN))
    body.add(box((s * HIP_X, -1.0, .85), (4.6, 7.8, 1.1)), hexc(SANDAL))
# hair at the back and sides, under the kumma
body.add(sphere((0, .9, HEAD_Z + 1.2), HEAD_R + .35, (1.01, .98, 1), seg=24), hexc(HAIR))
src = to_object(body, 'src')

# fuse into one surface, then thin it out for the web
skin = src.copy(); skin.data = src.data.copy(); skin.name = 'Nasser'; scn.collection.objects.link(skin)
r = skin.modifiers.new('remesh', 'REMESH'); r.mode = 'VOXEL'; r.voxel_size = .5; r.use_smooth_shade = True
d = skin.modifiers.new('decimate', 'DECIMATE'); d.ratio = .13
bpy.context.view_layer.objects.active = skin
for m in list(skin.modifiers): bpy.ops.object.modifier_apply(modifier=m.name)
# decimation can leave a few faces turned inward: make every normal point out
_bm = bmesh.new(); _bm.from_mesh(skin.data); bmesh.ops.recalc_face_normals(_bm, faces=_bm.faces[:]); _bm.to_mesh(skin.data); _bm.free()
# colours from the nearest original part
bvh = BVHTree.FromObject(src, bpy.context.evaluated_depsgraph_get())
sat = src.data.color_attributes['Col']; first_loop = [p.loop_start for p in src.data.polygons]
att = skin.data.color_attributes.get('Col') or skin.data.color_attributes.new('Col', 'BYTE_COLOR', 'CORNER')
for poly in skin.data.polygons:
    for li in poly.loop_indices:
        v = skin.data.vertices[skin.data.loops[li].vertex_index].co
        loc, nrm, fi, dist = bvh.find_nearest(v)
        att.data[li].color = sat.data[first_loop[fi]].color if fi is not None else hexc(ROBE)
# the head is painted by rule (hair at the back, the sides and the crown; skin on the face and ears), and the hem gets a shadow tone
HC = Vector((0, 0, HEAD_Z))
for poly in skin.data.polygons:
    for li in poly.loop_indices:
        v = skin.data.vertices[skin.data.loops[li].vertex_index].co; c = list(att.data[li].color)
        if v.z > 25.8 and (v - HC).length < HEAD_R + 1.6:
            ear = abs(v.x) > 7.6 and 28.8 < v.z < 33.6 and abs(v.y) < 1.7
            hair = not ear and (v.y > 1.2 or v.z > 35.2 or (abs(v.x) > 6.6 and v.z > 32.4 and v.y > -3.2))
            c = list(hexc(HAIR if hair else SKIN))
        if v.z < 4.2 and math.hypot(v.x, v.y) > 6: c = [x * .86 for x in c[:3]] + [1]
        att.data[li].color = c
bpy.data.objects.remove(src)

# ---------------------------------------------------------------- face, kumma and furakha: crisp separate pieces
face = Parts()
FZ = -HEAD_R * .93   # the front of the face (y)
for s in (-1, 1):
    face.add(sphere((s * 3.1, FZ + .25, 32.2), 1.55, (1, .32, 1.12), seg=14), hexc('#f6efe4'))
    face.add(sphere((s * 3.0, FZ - .1, 32.0), 1.05, (1, .24, 1.15), seg=12), hexc('#3a2418'))
    face.add(sphere((s * 2.55, FZ - .3, 32.8), .36, (1, .4, 1), seg=8), hexc('#ffffff'))
    face.add(box((s * 3.3, FZ + .1, 35.5), (3.6, .9, .85), rz=s * .08), hexc(HAIR))       # brows
face.add(sphere((0, FZ + .05, 30.4), .55, (1.2, .7, 1.3), seg=8), hexc('#e8b48c'))         # nose
face.add(sphere((0, FZ + .45, 28.2), .6, (2.3, .4, .5), seg=10), hexc('#7a3328'))        # mouth: a small smile line
lids_from = len(face.col)
for s in (-1, 1):                                                                          # lids, open (lifted into the brow)
    face.add(sphere((s * 3.1, FZ + .25, 34.6), 1.7, (1.02, .3, .38), seg=12), hexc('#ecbd93'))
fo = to_object(face, 'Face')

cap = Parts()
cap.add(lathe([(35.6, 8.55), (40.6, 8.25), (41.6, 7.6), (42.0, 4.0), (42.1, 0.01)], seg=28, sx=1.0, sy=.98, cap_top=False), hexc(KUMMA))
cap.add(lathe([(35.5, 8.75), (37.4, 8.7)], seg=36, sx=1.0, sy=.98), hexc(KUMMA2))
for i in range(12):                                                                        # embroidered diamonds and holes
    a = i / 12 * 2 * math.pi
    cap.add(sphere((math.cos(a) * 8.45, math.sin(a) * 8.28, 39.0), .45, (1, 1, .6), seg=6), hexc(KUMMA2))
    cap.add(sphere((math.cos(a + .26) * 8.35, math.sin(a + .26) * 8.18, 40.4), .35, (1, 1, 1), seg=6), hexc(KUMMA2))
cap.add(sphere((0, 0, 42.05), 1.6, (1, 1, .25), seg=10), hexc(KUMMA2))
ko = to_object(cap, 'Kumma')

tas = Parts()
tas.add(capsule((0, -6.9, 21.4), (0, -7.0, 16.6), .45, seg=8), hexc(TASSEL))
tas.add(sphere((0, -7.2, 15.6), 1.1, (1, 1, 1.5), seg=10), hexc(TASSEL))
to = to_object(tas, 'Furakha')
# tidy the small pieces: merged seams, outward normals, triangles only
def outward(bm):
    # each closed piece by itself: if its volume comes out negative, it was built inside out
    seen = set()
    for f0 in bm.faces:
        if f0.index in seen: continue
        stack, isl = [f0], []
        while stack:
            f = stack.pop()
            if f.index in seen: continue
            seen.add(f.index); isl.append(f)
            for e in f.edges:
                for g in e.link_faces:
                    if g.index not in seen: stack.append(g)
        vol = sum(f.verts[0].co.dot(f.verts[i].co.cross(f.verts[i + 1].co)) for f in isl for i in range(1, len(f.verts) - 1))
        if vol < 0: bmesh.ops.reverse_faces(bm, faces=isl)
for ob in (fo, ko, to):
    _bm = bmesh.new(); _bm.from_mesh(ob.data)
    if ob is ko: bmesh.ops.remove_doubles(_bm, verts=_bm.verts[:], dist=.01)
    _bm.faces.index_update(); outward(_bm); bmesh.ops.triangulate(_bm, faces=[f for f in _bm.faces if len(f.verts) > 4])
    _bm.to_mesh(ob.data); _bm.free()

# ---------------------------------------------------------------- the skeleton
bpy.ops.object.armature_add(enter_editmode=True); arm = bpy.context.object; arm.name = 'Rig'; arm.data.name = 'Rig'
eb = arm.data.edit_bones; eb.remove(eb[0])
def bone(name, h, t, parent=None, deform=True):
    b = eb.new(name); b.head = h; b.tail = t; b.use_deform = deform
    if parent: b.parent = eb[parent]
    return b
bone('root', (0, 0, 0), (0, 1.5, 0), deform=False)
bone('hips', (0, 0, HIP_Z), (0, 0, 15), 'root')
bone('chest', (0, 0, 15), (0, 0, NECK_Z - .8), 'hips')
bone('neck', (0, 0, NECK_Z - .8), (0, 0, 26.5), 'chest')
bone('head', (0, 0, 26.5), (0, 0, 42), 'neck')
bone('furakha', (0, -6.9, 21.4), (0, -7.1, 15.4), 'chest')
for s, side in ((-1, 'R'), (1, 'L')):
    bone(f'upperarm.{side}', (s * (SH_X - .8), 0, SH_Z - .2), (s * (SH_X + 3.2), -.3, 17.2), 'chest')
    bone(f'forearm.{side}', (s * (SH_X + 3.2), -.3, 17.2), (s * (SH_X + 5.2), -.9, 12.8), f'upperarm.{side}')
    bone(f'hand.{side}', (s * (SH_X + 5.2), -.9, 12.8), (s * (SH_X + 6.2), -1.2, 9.4), f'forearm.{side}')
    bone(f'thigh.{side}', (s * HIP_X, 0, HIP_Z - .5), (s * HIP_X, 0, 5.2), 'hips')
    bone(f'shin.{side}', (s * HIP_X, 0, 5.2), (s * HIP_X, -.2, 1.4), f'thigh.{side}')
    bone(f'foot.{side}', (s * HIP_X, -.2, 1.4), (s * HIP_X, -4.4, .6), f'shin.{side}')
# the hem: four directions, two links each, hanging from the hips
SK = {'F': (0, -1), 'B': (0, 1), 'L': (1, 0), 'R': (-1, 0)}
for k, (dx, dy) in SK.items():
    bone(f'skirt{k}1', (dx * 6.8, dy * 6.0, 11.0), (dx * 7.7, dy * 6.9, 7.0), 'hips')
    bone(f'skirt{k}2', (dx * 7.7, dy * 6.9, 7.0), (dx * 8.8, dy * 7.9, 3.0), f'skirt{k}1')
bpy.ops.object.mode_set(mode='OBJECT')
BONES = {b.name: (arm.matrix_world @ b.head_local, arm.matrix_world @ b.tail_local) for b in arm.data.bones}

# ---------------------------------------------------------------- weights, written from the geometry (no heat maps to fail)
def seg_dist(p, a, b):
    ab = b - a; t = max(0, min(1, (p - a).dot(ab) / max(ab.length_squared, 1e-9))); return (p - (a + ab * t)).length, t
def weigh(ob, rule):
    for g in list(ob.vertex_groups): ob.vertex_groups.remove(g)
    groups = {n: ob.vertex_groups.new(name=n) for n in BONES if n != 'root'}
    for v in ob.data.vertices:
        # at most four bones per vertex (what game engines skin with), renormalised
        top = sorted(((w, n) for n, w in rule(v.co).items() if w > .001), reverse=True)[:4]; tot = sum(w for w, n in top) or 1
        for w, n in top: groups[n].add([v.index], w / tot, 'REPLACE')
def body_rule(p):
    x, y, z = p; ax = abs(x); side = 'L' if x > 0 else 'R'; out = {}
    if z > 25.5: return {'head': 1}
    if z > 23.2 and ax < 4.5: return {'neck': .7, 'head': .3} if z > 24.6 else {'neck': .5, 'chest': .5}
    # arms: anything well outside the shoulder line belongs to the arm chain
    a_sh, a_el = BONES[f'upperarm.{side}']; a_wr = BONES[f'forearm.{side}'][1]
    d1, t1 = seg_dist(p, a_sh, a_el); d2, t2 = seg_dist(p, a_el, a_wr); dh = (p - BONES[f'hand.{side}'][0]).length
    # only what lies close around the arm's own line follows the arm; the robe's sides stay with the body
    if (min(d1, d2) < 3.3 and ax > SH_X - .4) or dh < 3.0:
        if dh < 3.0 or z < 12.2: return {f'hand.{side}': 1}
        if d2 < d1: return {f'forearm.{side}': .85, f'upperarm.{side}': .15} if t2 < .2 else {f'forearm.{side}': 1}
        return {f'upperarm.{side}': .7, 'chest': .3} if t1 < .18 else {f'upperarm.{side}': 1}
    # sandals and shins
    if z < 4.3 and math.hypot(ax - HIP_X, y + .5) < 3.6 and (z < 2.0 or math.hypot(x, y) < 6):
        return {f'foot.{side}': 1} if z < 1.3 else {f'shin.{side}': 1}
    if z > 15: k = min(1, (z - 15) / 5); return {'chest': .4 + .6 * k, 'hips': .6 - .6 * k}
    if z > HIP_Z: return {'hips': 1}
    # the hem: the skirt bones by direction and height, and a little of the leg underneath so the cloth follows the stride
    ang = math.atan2(y, x); h = (HIP_Z - z) / (HIP_Z - 3.0); h = max(0, min(1, h))
    dirs = {'L': 0, 'F': -math.pi / 2, 'R': math.pi, 'B': math.pi / 2}
    ws = {k: max(0, math.cos(ang - a)) ** 2 for k, a in dirs.items()}; tot = sum(ws.values()) or 1
    lower, upper = h, 1 - h
    for k, w in ws.items():
        w /= tot
        out[f'skirt{k}1'] = out.get(f'skirt{k}1', 0) + w * (upper * .7 + lower * .25)
        out[f'skirt{k}2'] = out.get(f'skirt{k}2', 0) + w * lower * .75
    leg = .25 * h * min(1, ax / 4)
    out[f'thigh.{side}'] = leg; out['hips'] = max(0, 1 - sum(out.values()))
    s = sum(out.values()); return {k: v / s for k, v in out.items()}
weigh(skin, body_rule)
weigh(fo, lambda p: {'head': 1}); weigh(ko, lambda p: {'head': 1}); weigh(to, lambda p: {'furakha': 1})
for ob in (skin, fo, ko, to):
    ob.parent = arm; mod = ob.modifiers.new('rig', 'ARMATURE'); mod.object = arm

# ---------------------------------------------------------------- facial shapes: a blink and an open mouth
fo.shape_key_add(name='Basis', from_mix=False)
blink = fo.shape_key_add(name='blink', from_mix=False); talk = fo.shape_key_add(name='talk', from_mix=False)
lid_faces = range(lids_from, len(fo.data.polygons))
lid_verts = {vi for fi in lid_faces for vi in fo.data.polygons[fi].vertices}
for vi in lid_verts:
    co = blink.data[vi].co; co.z -= 2.2; co.y -= .3
mouth_center = Vector((0, FZ + .35, 28.1))
for i, v in enumerate(fo.data.vertices):
    if (v.co - mouth_center).length < 1.8 and i not in lid_verts:
        talk.data[i].co.z = mouth_center.z + (v.co.z - mouth_center.z) * 3.2

# ---------------------------------------------------------------- materials: vertex colours in a plain material (the game re-lights it)
mat = bpy.data.materials.new('NasserMat'); mat.use_nodes = True; nt = mat.node_tree
bsdf = nt.nodes['Principled BSDF']; ca = nt.nodes.new('ShaderNodeVertexColor'); ca.layer_name = 'Col'
nt.links.new(ca.outputs['Color'], bsdf.inputs['Base Color']); bsdf.inputs['Roughness'].default_value = .8
for ob in (skin, fo, ko, to):
    ob.data.materials.clear(); ob.data.materials.append(mat)
    for p in ob.data.polygons: p.use_smooth = ob is skin or ob is ko

# ---------------------------------------------------------------- animation: idle (breathing) and a looping walk
arm.animation_data_create(); pb = arm.pose.bones
for b in pb: b.rotation_mode = 'XYZ'
def key(action_name, frames, fn):
    act = bpy.data.actions.new(action_name); arm.animation_data.action = act
    for f in frames:
        for b in pb: b.location = (0, 0, 0); b.rotation_euler = (0, 0, 0)
        fn(f)
        for b in pb:
            # the hem and the furakha are left to the game's springs
            if b.name.startswith(('skirt', 'furakha')): continue
            b.keyframe_insert('location', frame=f); b.keyframe_insert('rotation_euler', frame=f)
    act.use_fake_user = True
    return act
R = math.radians
def idle(f):
    k = math.sin(f / 48 * 2 * math.pi)
    pb['chest'].rotation_euler.x = R(1.2) * k; pb['hips'].location.y = .12 * k
    pb['head'].rotation_euler.x = R(-1.5) * k; pb['head'].rotation_euler.z = R(2.5) * math.sin(f / 48 * 2 * math.pi + 1)
    for side, s in (('L', 1), ('R', -1)):
        pb[f'upperarm.{side}'].rotation_euler.y = R(2) * k * s
idle_act = key('idle', range(0, 49, 6), idle)
def walk(f):
    p = f / 24 * 2 * math.pi; sw = math.sin(p); cw = math.cos(p)
    pb['hips'].location.y = abs(math.sin(p)) * .9          # bone y is up for the vertical hips bone
    pb['hips'].rotation_euler.y = R(5) * sw
    pb['chest'].rotation_euler.y = -R(7) * sw; pb['chest'].rotation_euler.x = R(4)
    pb['head'].rotation_euler.y = R(4) * sw
    for side, s in (('L', 1), ('R', -1)):
        ph = sw * s
        pb[f'thigh.{side}'].rotation_euler.x = R(26) * ph
        pb[f'shin.{side}'].rotation_euler.x = -R(30) * max(0, math.cos(p) * s)
        pb[f'upperarm.{side}'].rotation_euler.x = -R(24) * ph
        pb[f'forearm.{side}'].rotation_euler.x = -R(12) - R(10) * max(0, -ph)
walk_act = key('walk', range(0, 25, 2), walk)
# push both actions to NLA tracks so the exporter writes them as separate clips
for act in (idle_act, walk_act):
    tr = arm.animation_data.nla_tracks.new(); tr.name = act.name; tr.strips.new(act.name, 0, act)
arm.animation_data.action = None

# ---------------------------------------------------------------- export, a stats line, and an optional preview sheet
os.makedirs(os.path.dirname(os.path.abspath(OUT)), exist_ok=True)
for ob in bpy.data.objects: ob.select_set(ob.name in ('Rig', 'Nasser', 'Face', 'Kumma', 'Furakha'))
bpy.ops.export_scene.gltf(filepath=os.path.abspath(OUT), export_format='GLB', use_selection=True, export_vertex_color='ACTIVE', export_all_vertex_colors=False,
    export_animations=True, export_animation_mode='NLA_TRACKS', export_morph=True, export_skins=True, export_yup=True, export_apply=False, export_materials='EXPORT')
tris = sum(len(p.vertices) - 2 for ob in (skin, fo, ko, to) for p in ob.data.polygons)
stats = {'ok': True, 'out': OUT, 'bytes': os.path.getsize(OUT), 'tris': tris, 'bones': len(arm.data.bones), 'clips': ['idle', 'walk'], 'shape_keys': ['blink', 'talk']}

if PREVIEW:
    os.makedirs(PREVIEW, exist_ok=True)
    # flat colours from the vertex colours, a soft sun and sky, three angles
    # Cycles on the CPU (no graphics card is needed), a warm sun and a sky-blue world
    scn.render.engine = 'CYCLES'; scn.cycles.device = 'CPU'; scn.cycles.samples = 24; scn.cycles.use_denoising = False
    scn.render.resolution_x, scn.render.resolution_y = 420, 520; scn.view_settings.view_transform = 'Standard'
    sun = bpy.data.objects.new('sun', bpy.data.lights.new('sun', 'SUN')); sun.data.energy = 3.2; sun.rotation_euler = (math.radians(50), 0, math.radians(-30)); scn.collection.objects.link(sun)
    w = bpy.data.worlds.new('w'); scn.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs['Color'].default_value = (.55, .62, .7, 1); w.node_tree.nodes['Background'].inputs['Strength'].default_value = .9
    cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); scn.collection.objects.link(cam); scn.camera = cam; cam.data.lens = 60
    shots = []
    for name, ang, frame, act in (('front', 0, 0, idle_act), ('three', -35, 0, idle_act), ('walk', -70, 6, walk_act)):
        arm.animation_data.action = act; scn.frame_set(frame)
        a = math.radians(ang); d = 120
        cam.location = (math.sin(a) * d, -math.cos(a) * d, 26); cam.rotation_euler = (math.radians(90), 0, a)
        scn.render.filepath = os.path.join(PREVIEW, f'nasser_{name}.png'); bpy.ops.render.render(write_still=True); shots.append(scn.render.filepath)
    arm.animation_data.action = None; stats['previews'] = shots
if SAVE: bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(SAVE))
print('@@JSON@@' + json.dumps(stats))
