# الوحوش الستة الأكثر ظهورًا، مبنية بالكود في Blender 5.3 بجسم واحد ناعم وهيكل عظمي وحركة وقوف:
#   blender -b --factory-startup --python-exit-code 1 -P tools/blender/monsters.py -- --who wolf --out assets/models/mon_wolf.glb [--preview DIR]
#   --who: wolf, lizard, bat, scorpion, viper, spider, frog, crab, hornet, mushroom, blob, heron, spirit, warrior, golem, bird
# الجسم كتل بيضاوية متداخلة تُدمج بإعادة شبكة الفوكسل (voxel remesh) ثم تُنعَّم وتُخفَّف، فيصير جلدًا واحدًا بلا فواصل.
# كل جزء شبكة لحاله اسمها T_<المجموعة> (body, dark, belly, light, eye, wing, sting)، بظل رمادي فقط، واللعبة تلوّنه من ألوان
# الوحش في منطقته؛ وما لونه ثابت (بياض العين، البؤبؤ، اللمعة، اللسان) اسمه T_fixed.
# الوحدات وحدات اللعبة، والوجه نحو +X (نحو الفريق)، والأرض z=0.
import bpy, bmesh, math, sys, os, json
from mathutils import Vector, Matrix

argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
arg = lambda k, d=None: argv[argv.index(k) + 1] if k in argv else d
WHO, OUT, PREVIEW = arg("--who", "wolf"), arg("--out", "mon.glb"), arg("--preview")
R = math.radians
bpy.ops.wm.read_factory_settings(use_empty=True)
scn = bpy.context.scene

def lin(h):
    h = h.lstrip('#'); c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple((v / 12.92 if v <= .04045 else ((v + .055) / 1.055) ** 2.4) for v in c) + (1.0,)
# grey shading per group (the game multiplies the region's colour in); fixed colours keep their own
SHADE = {'body': 1.0, 'dark': 1.0, 'belly': 1.0, 'light': 1.0, 'eye': 1.0, 'wing': 1.0, 'sting': 1.0}
# sample colours for the previews only
SAMPLE = {'wolf': {'body': '#8a817a', 'dark': '#5e5752', 'belly': '#b8b0a6', 'eye': '#ffd04a'},
          'lizard': {'body': '#b88a50', 'dark': '#7d5a2f', 'belly': '#d9b27a'},
          'bat': {'body': '#4a2f5a', 'wing': '#5d3c6e', 'belly': '#5d3c6e', 'eye': '#ffd04a', 'dark': '#2f1e3a'},
          'scorpion': {'body': '#a8703a', 'dark': '#6b4420', 'light': '#c9955a', 'sting': '#3a2410'},
          'viper': {'body': '#c9a86a', 'dark': '#8a6a3a', 'belly': '#e6d2a4'},
          'spider': {'body': '#3a2e3a', 'dark': '#221a24', 'light': '#5a465c', 'eye': '#e0483a'},
          'frog': {'body': '#4f8a3a', 'light': '#8ac46a', 'dark': '#2f5a26', 'eye': '#e0a830'},
          'crab': {'body': '#c9694a', 'dark': '#8a3f2a', 'light': '#e69a7a'},
          'hornet': {'body': '#e9b33c', 'dark': '#2a2018'},
          'mushroom': {'glow': '#5adca0', 'core': '#c8ffe6', 'eye': '#0a2a1a'},
          'blob': {'body': '#6aa870', 'light': '#b8e0b0', 'dark': '#4a7a50', 'eye': '#e0a830'},
          'spirit': {'glow': '#ffc85a', 'core': '#fff4b4', 'eye': '#5a3a10'},
          'warrior': {'body': '#8a8f96', 'dark': '#4a4f58', 'trim': '#c9a046', 'skin': '#9aa6ae', 'head': '#6f757d', 'weapon': '#d9dfe4', 'shield': '#7a2f2a', 'light': '#b8bcc2'},
          'golem': {'body': '#8a7a66', 'dark': '#5a4a3a', 'light': '#b0a08a', 'crystal': '#7ad0e0', 'eye': '#ffd04a'},
          'bird': {'body': '#7a5a3a', 'wing': '#5a3e26', 'belly': '#d8c0a0', 'dark': '#3a2a1a', 'beak': '#e9b33c', 'eye': '#ffd04a'},
          'heron': {'body': '#c9d1d6', 'wing': '#8a9aa6', 'dark': '#4a5a66', 'beak': '#e9a23a', 'eye': '#ffcc33'}}[WHO]

# ---------------------------------------------------------------- the toolkit
BLOBS = []        # (centre, radii, group, rotation matrix): the soft body
PARTS = []        # extra rigid pieces: (object, group)
def blob(c, r, g='body', rot=None): BLOBS.append((Vector(c), Vector(r), g, rot or Matrix.Identity(3)))
def chain(pts, r0, r1, g='body', squash=(1, 1)):
    """blobs along a path, radius r0 to r1, overlapping so the remesh joins them into one smooth limb"""
    pts = [Vector(p) for p in pts]; L = sum((b - a).length for a, b in zip(pts, pts[1:])); steps = max(2, int(L / (min(r0, r1) * .7)))
    seg = [(a, b, (b - a).length) for a, b in zip(pts, pts[1:])]
    for i in range(steps + 1):
        d = L * i / steps; acc = 0
        for a, b, l in seg:
            if acc + l >= d - 1e-6: p = a.lerp(b, (d - acc) / max(l, 1e-6)); break
            acc += l
        r = r0 + (r1 - r0) * i / steps; blob(p, (r, r * squash[0], r * squash[1]), g)

def ell_point(c, r, d):
    """the point on an ellipsoid (centre c, radii r) in direction d"""
    d = Vector(d).normalized(); k = 1 / math.sqrt((d.x / r[0]) ** 2 + (d.y / r[1]) ** 2 + (d.z / r[2]) ** 2); return Vector(c) + d * k

def mesh_obj(name, bm, smooth=True):
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); ob = bpy.data.objects.new(name, me); scn.collection.objects.link(ob)
    for p in me.polygons: p.use_smooth = smooth
    return ob
def sphere(c, r, s=(1, 1, 1), u=20, v=12):
    bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=u, v_segments=v, radius=r, matrix=Matrix.Translation(c) @ Matrix.Diagonal((*s, 1))); return bm
def cone(a, b, r0, r1, seg=10):
    """a tapered tube from a to b (a horn, a claw, a fang, a spike)"""
    a, b = Vector(a), Vector(b); d = (b - a); bm = bmesh.new()
    m = Matrix.Translation((a + b) / 2) @ d.to_track_quat('Z', 'Y').to_matrix().to_4x4()
    bmesh.ops.create_cone(bm, cap_ends=True, segments=seg, radius1=r0, radius2=max(r1, .02), depth=d.length, matrix=m); return bm
def tubepath(pts, radii, seg=8):
    bm = bmesh.new(); pts = [Vector(p) for p in pts]; rings = []
    for i, (p, r) in enumerate(zip(pts, radii)):
        d = (pts[min(i + 1, len(pts) - 1)] - pts[max(i - 1, 0)]).normalized(); u = d.orthogonal().normalized(); v = d.cross(u)
        rings.append([bm.verts.new(p + (u * math.cos(t) + v * math.sin(t)) * r) for t in [k / seg * 2 * math.pi for k in range(seg)]])
    for a, b in zip(rings, rings[1:]):
        for k in range(seg): bm.faces.new((a[k], a[(k + 1) % seg], b[(k + 1) % seg], b[k]))
    bm.faces.new(list(reversed(rings[0]))); bm.faces.new(rings[-1]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); return bm
def paint(ob, col):
    a = ob.data.color_attributes.get('Col') or ob.data.color_attributes.new('Col', 'BYTE_COLOR', 'POINT')
    c = lin(col) if col else (1, 1, 1, 1)
    for v in ob.data.vertices: a.data[v.index].color = c
def part(bm, g, color=None): ob = mesh_obj('p', bm); paint(ob, color); PARTS.append((ob, g, color)); return ob
def mouth_on(c, r, a0, a1, z, col, rad=.5, n=9):
    """a mouth line lying on an ellipsoid's surface: from angle a0 to a1 round the front, at height offset z (in the ellipsoid's own units)"""
    pts = [ell_point(c, r, (math.cos(R(a)), math.sin(R(a)), z)) for a in [a0 + (a1 - a0) * i / (n - 1) for i in range(n)]]
    part(tubepath(pts, [rad * .8] + [rad] * (n - 2) + [rad * .8], 8), 'fixed', col)
def eye(c, r, iris_g='eye', white=True, look=(1, 0, 0)):
    """an anime eye: white, coloured iris, dark pupil and a white glint, facing `look`"""
    c, L = Vector(c), Vector(look).normalized()
    if white: part(sphere(c, r, (1, 1, 1), 16, 10), 'fixed', '#fffaf0')
    q = L.to_track_quat('X', 'Z').to_matrix().to_4x4()
    flat = lambda cc, rr, k: (lambda bm: (bmesh.ops.transform(bm, matrix=Matrix.Translation(cc) @ q @ Matrix.Diagonal((k, 1, 1, 1)) @ q.inverted() @ Matrix.Translation(-cc), verts=bm.verts), bm)[1])(sphere(cc, rr, (1, 1, 1), 16, 10))
    part(flat(c + L * r * .62, r * .74, .55), iris_g)                                              # the iris, a lens on the front of the eye
    part(flat(c + L * r * .8, r * .42, .5), 'fixed', '#1c120a')                                    # the pupil
    part(sphere(c + L * r * .95 + Vector((0, 0, r * .3)) + L.cross(Vector((0, 0, 1))) * r * .22, r * .2, (1, 1, 1), 8, 6), 'fixed', '#ffffff')   # the glint

# ---------------------------------------------------------------- the six monsters (x forward, y to the side, z up)
BONES = {}        # name: (head, tail, parent)
def bone(n, h, t, p=None): BONES[n] = (Vector(h), Vector(t), p)
IDLE = None
if WHO == 'wolf':
    blob((0, 0, 27), (29, 11.5, 13.5)); blob((14, 0, 25), (15, 11, 13.5)); blob((-14, 0, 28), (15, 10.5, 12))
    blob((8, 0, 18.5), (22, 8.5, 6.5), 'belly')
    chain([(22, 0, 32), (30, 0, 39)], 8.5, 9.5)                                           # the neck
    blob((31, 0, 40), (12.5, 9.2, 9.8)); blob((42, 0, 36.6), (8.5, 5.6, 5.2)); blob((43.5, 0, 34), (6, 4.6, 3.2), 'belly')   # head, snout, jaw
    for s in (-1, 1): blob((35.5, s * 7.6, 34.5), (5, 3.2, 4.2), 'belly')                    # cheek fluff
    chain([(-27, 0, 31), (-35, 0, 37), (-42, 0, 44), (-46, 0, 49)], 4.2, 6.5)                # tail, thickening into a brush
    blob((-47.5, 0, 51), (6.5, 6, 6.5), 'belly')
    for x, s in ((-19, 1), (-19, -1), (15, 1), (15, -1)):
        chain([(x, s * 6.5, 22), (x + 1, s * 6.5, 10), (x + 1.5, s * 6.5, 4)], 5.2, 4.2)
        blob((x + 3, s * 6.5, 2.4), (5.6, 4.6, 2.6), 'dark')                                 # paws
    for s in (-1, 1):
        part(cone((27, s * 7.4, 47), (25, s * 9.5, 58), 4.2, .2, 12), 'body'); part(cone((27.6, s * 7.9, 47.5), (25.8, s * 9.3, 55.5), 2.4, .1, 10), 'belly')   # ears
        eye(ell_point((31, 0, 40), (12.5, 9.2, 9.8), (.62, s * .5, .45)) - Vector((.6, 0, 0)) * 0, 2.9, look=(1, s * .35, .1))
    part(sphere((50.6, 0, 37.2), 2.0, (1, 1.2, .9), 12, 8), 'dark'); part(sphere((51.6, .5, 38.3), .55, (1, 1, 1), 8, 6), 'fixed', '#ffffff')   # nose and its glint
    bone('root', (0, 0, 0), (0, 0, 4)); bone('body', (-10, 0, 27), (14, 0, 27), 'root'); bone('head', (24, 0, 34), (44, 0, 38), 'body')
    bone('tail1', (-26, 0, 31), (-38, 0, 40), 'body'); bone('tail2', (-38, 0, 40), (-48, 0, 52), 'tail1')
    for i, (x, s) in enumerate(((-19, 1), (-19, -1), (15, 1), (15, -1))): bone(f'leg{i}', (x, s * 6.5, 22), (x + 1.5, s * 6.5, 2), 'body')
    def IDLE(pb, f):
        k = math.sin(f / 48 * 2 * math.pi); pb['body'].location.z = .5 * k; pb['body'].rotation_euler.y = R(1.2) * k
        pb['head'].rotation_euler.y = R(-3) * k; pb['head'].rotation_euler.z = R(4) * math.sin(f / 48 * 2 * math.pi + 1)
        pb['tail1'].rotation_euler.z = R(10) * math.sin(f / 24 * 2 * math.pi); pb['tail2'].rotation_euler.z = R(14) * math.sin(f / 24 * 2 * math.pi - .8)
if WHO == 'lizard':
    blob((0, 0, 11), (22, 11, 8)); blob((12, 0, 12), (12, 9.5, 7.5)); blob((3, 0, 7.5), (17, 9, 4.5), 'belly')
    blob((25, 0, 14), (11.5, 8, 6.5)); blob((34, 0, 12), (6.5, 5.6, 4)); blob((33, 0, 10), (6, 5, 2.4), 'belly')
    chain([(-20, 0, 11), (-33, 0, 10), (-44, 0, 11.5), (-52, 0, 15), (-56, 0, 21)], 6.5, 2.2)
    for x, s in ((-13, 1), (-13, -1), (14, 1), (14, -1)):
        chain([(x, s * 8, 8), (x + .5, s * 12.5, 4.6), (x + 2, s * 13, 2)], 3.6, 2.8)
        blob((x + 3.5, s * 13, 1.4), (4.2, 3.2, 1.4), 'dark')
        for k in (-1, 0, 1): part(cone((x + 6.6, s * 13 + k * 1.8, 1.2), (x + 9.4, s * 13 + k * 2.6, .9), .7, .1, 6), 'fixed', '#f3e6c8')
    for x in range(-18, 17, 5): part(cone((x, 0, 17.4 - abs(x) * .14), (x - 1.4, 0, 23 - abs(x) * .2), 2.4, .2, 8), 'dark')   # spikes along the back
    for s in (-1, 1):
        part(cone((21, s * 6, 18), (16, s * 11.5, 25), 3.2, .2, 10), 'dark')                 # a frill behind the head
        eye((30.5, s * 6.2, 17.8), 3.3, look=(.7, s * .7, .25))
    part(cone((35, -4.6, 9.3), (39, 0, 9.6), .45, .45, 6), 'fixed', '#c4483a'); part(cone((35, 4.6, 9.3), (39, 0, 9.6), .45, .45, 6), 'fixed', '#c4483a')   # mouth line
    bone('root', (0, 0, 0), (0, 0, 4)); bone('body', (-12, 0, 11), (14, 0, 12), 'root'); bone('head', (18, 0, 13), (38, 0, 13), 'body')
    bone('tail1', (-18, 0, 11), (-36, 0, 10), 'body'); bone('tail2', (-36, 0, 10), (-50, 0, 13.5), 'tail1'); bone('tail3', (-50, 0, 13.5), (-57, 0, 22), 'tail2')
    def IDLE(pb, f):
        k = math.sin(f / 48 * 2 * math.pi); pb['body'].location.z = .3 * k; pb['head'].rotation_euler.z = R(6) * math.sin(f / 48 * 2 * math.pi + 1); pb['head'].rotation_euler.y = R(-2) * k
        for i, n in enumerate(('tail1', 'tail2', 'tail3')): pb[n].rotation_euler.z = R(8 + i * 4) * math.sin(f / 24 * 2 * math.pi - i * .7)
if WHO == 'bat':
    blob((0, 0, 46), (10.5, 9.5, 13.5)); blob((2, 0, 42), (8, 7.5, 8), 'belly'); blob((6, 0, 58), (9, 8.6, 8))
    blob((13, 0, 56), (4.5, 5, 3.6))                                                          # the snout
    for s in (-1, 1):
        part(cone((4, s * 5, 64), (2, s * 8.6, 75), 3.6, .3, 12), 'body'); part(cone((4.6, s * 5.4, 65), (2.8, s * 8.2, 72.5), 2, .1, 10), 'belly')   # big ears
        eye((11.4, s * 4.4, 60), 2.5, look=(1, s * .3, .1))
        part(cone((14.4, s * 2, 52.4), (14.6, s * 2, 49), .8, .1, 6), 'fixed', '#ffffff')   # fangs
        chain([(-2, s * 5, 33), (-1, s * 5, 28)], 2.2, 1.6, 'dark')                           # feet
        # the wing: a membrane spread between three finger bones, its trailing edge scalloped
        root_, fingers = Vector((0, s * 8, 50)), [Vector((8, s * 26, 62)), Vector((0, s * 36, 54)), Vector((-12, s * 30, 44))]
        bm = bmesh.new(); vs = [bm.verts.new(root_)]
        outline = [root_ + Vector((4, 0, 6))] + [fingers[0]]
        for a, b in zip(fingers, fingers[1:] + [root_ + Vector((-10, 0, -8))]):
            mid = a.lerp(b, .5); inward = (root_ - mid).normalized() * 4.5; outline += [mid + inward, b]
        ring = [bm.verts.new(p) for p in outline]
        for a, b in zip(ring, ring[1:]): bm.faces.new((vs[0], a, b))
        mem = mesh_obj('mem', bm); sol = mem.modifiers.new('sol', 'SOLIDIFY'); sol.thickness = .7; sol.offset = 0
        bpy.context.view_layer.objects.active = mem; bpy.ops.object.modifier_apply(modifier='sol'); PARTS.append((mem, 'wing', None))
        for fp in fingers: part(tubepath([root_, root_.lerp(fp, .5) + Vector((0, 0, 1.5)), fp], [1.1, .8, .35], 8), 'dark')
    bone('root', (0, 0, 0), (0, 0, 4)); bone('body', (0, 0, 34), (0, 0, 56), 'root'); bone('head', (4, 0, 52), (8, 0, 70), 'body')
    bone('wing.L', (0, 8, 50), (0, 34, 54), 'body'); bone('wing.R', (0, -8, 50), (0, -34, 54), 'body')
    def IDLE(pb, f):
        w = math.sin(f / 12 * 2 * math.pi); pb['wing.L'].rotation_euler.x = R(38) * w; pb['wing.R'].rotation_euler.x = -R(38) * w
        pb['body'].location.z = 2.2 * math.sin(f / 12 * 2 * math.pi + 1.6); pb['head'].rotation_euler.z = R(5) * math.sin(f / 48 * 2 * math.pi)
if WHO == 'scorpion':
    blob((0, 0, 11), (19, 13, 8)); blob((-4, 0, 14.4), (14, 9, 4), 'light'); blob((15, 0, 11.5), (7.5, 9.5, 6))
    tail = [(-17, 0, 13), (-26, 0, 20), (-30.5, 0, 30), (-28.5, 0, 40), (-21, 0, 47.5), (-12, 0, 48.5)]
    for i, (a, b) in enumerate(zip(tail, tail[1:])):
        r = 5.6 - i * .5; blob(Vector(a).lerp(Vector(b), .5), (r * 1.15, r, r)); blob(Vector(b), (r * .72, r * .72, r * .72), 'dark')   # segments and joints
    blob((-10, 0, 47), (6, 4.6, 4.8), 'light'); part(cone((-6.4, 0, 46), (-3, 0, 41), 2.2, .15, 10), 'sting')   # the bulb and the curved sting
    for s in (-1, 1):
        chain([(16, s * 8, 11), (22, s * 12, 12), (28, s * 14, 12)], 3.2, 3.6)
        blob((33, s * 14.5, 12), (7.4, 4.8, 4.4))
        part(cone((36, s * 16.2, 13.4), (44, s * 15.4, 14.6), 2.6, .15, 10), 'dark'); part(cone((36, s * 13, 11.2), (43, s * 12.6, 10.4), 2.2, .15, 10), 'dark')   # the pincer's two jaws
        eye((18.4, s * 3.6, 16.4), 1.9, white=False, look=(1, s * .2, .5))
        for i in range(4):
            x = -10 + i * 6.5; part(tubepath([(x, s * 10, 9), (x + 1, s * 18, 12), (x + 2.6, s * 24, 1)], [1.5, 1.2, .5], 8), 'dark')
    bone('root', (0, 0, 0), (0, 0, 4)); bone('body', (-12, 0, 11), (18, 0, 11), 'root')
    bone('tail1', (-17, 0, 13), (-30, 0, 28), 'body'); bone('tail2', (-30, 0, 28), (-26, 0, 44), 'tail1'); bone('tail3', (-26, 0, 44), (-6, 0, 46), 'tail2')
    bone('claw.L', (16, 8, 11), (40, 15, 12), 'body'); bone('claw.R', (16, -8, 11), (40, -15, 12), 'body')
    def IDLE(pb, f):
        k = math.sin(f / 48 * 2 * math.pi); pb['body'].location.z = .25 * k
        for i, n in enumerate(('tail1', 'tail2', 'tail3')): pb[n].rotation_euler.y = R(3 + i) * math.sin(f / 24 * 2 * math.pi - i * .8)
        c = math.sin(f / 16 * 2 * math.pi); pb['claw.L'].rotation_euler.z = R(9) * c; pb['claw.R'].rotation_euler.z = -R(9) * c
if WHO == 'viper':
    coil = []
    for i in range(40):
        t = i / 39; a = t * 2 * math.pi * 1.6; r = 13 - t * 4.5; coil.append((math.cos(a) * r - 4, math.sin(a) * r, 4 + t * 5))
    chain(coil + [(4, 0, 12), (6, 0, 24), (5, 0, 34), (9, 0, 41)], 5.2, 3.6)
    blob((14, 0, 43), (8.5, 6.2, 4.6)); blob((18, 0, 41.6), (5, 4.6, 3), 'belly')            # the head and its pale jaw
    for s in (-1, 1): eye((16.4, s * 4.6, 45.2), 1.8, look=(.8, s * .6, .2))
    part(tubepath([(21.5, 0, 42), (26, 0, 42.4), (28, 1.2, 43), ], [.35, .3, .1], 6), 'fixed', '#d3383a'); part(tubepath([(26, 0, 42.4), (28, -1.2, 43)], [.3, .1], 6), 'fixed', '#d3383a')   # forked tongue
    for i in range(10):                                                                        # dark bands round the coil
        p = Vector(coil[i * 4]); part(sphere(p + Vector((0, 0, 3.6)), 2.2, (1.2, 1.2, .5), 12, 6), 'dark')
    bone('root', (0, 0, 0), (0, 0, 4)); bone('coil', (-4, 0, 6), (4, 0, 12), 'root'); bone('neck1', (4, 0, 12), (6, 0, 26), 'coil')
    bone('neck2', (6, 0, 26), (8, 0, 39), 'neck1'); bone('head', (8, 0, 40), (22, 0, 43), 'neck2')
    def IDLE(pb, f):
        k = math.sin(f / 48 * 2 * math.pi); pb['neck1'].rotation_euler.x = R(6) * math.sin(f / 48 * 2 * math.pi + .5); pb['neck2'].rotation_euler.x = R(-8) * k
        pb['neck2'].rotation_euler.y = R(4) * k; pb['head'].rotation_euler.z = R(8) * math.sin(f / 24 * 2 * math.pi)
if WHO == 'frog':
    blob((0, 0, 13), (17, 15, 11)); blob((7, 0, 9), (12, 12, 6.5), 'light'); blob((10, 0, 19), (11, 13, 8))
    for s in (-1, 1):
        blob((11, s * 7, 26), (6.5, 6, 6))                                                   # the eye bumps on top of the head
        eye((14.6, s * 7.4, 27.6), 4.0, white=True, look=(.75, s * .35, .3))
        chain([(-6, s * 10, 9), (-12, s * 15, 6), (-4, s * 15, 2.4)], 5.5, 3.6)              # the big folded back legs
        blob((2, s * 15, 1.3), (6.5, 3.6, 1.3), 'dark')
        chain([(10, s * 8, 8), (14, s * 10, 3)], 2.8, 2.2); blob((16, s * 10.5, 1.2), (4, 3.2, 1.2), 'dark')
    for i in range(6): blob((-8 + i * 4.4, (-1) ** i * 5.5, 22 - (i % 3)), (2.6, 2.6, 1.6), 'dark')   # spots on the back
    mouth_on((10, 0, 19), (11.3, 13.3, 8.3), -55, 55, -.45, '#3a1a14', .55)   # the wide mouth, round the front of the head
    bone('root', (0, 0, 0), (0, 0, 4)); bone('body', (-10, 0, 12), (12, 0, 14), 'root'); bone('head', (6, 0, 18), (20, 0, 22), 'body')
    bone('legL', (-6, 10, 9), (-4, 15, 2), 'body'); bone('legR', (-6, -10, 9), (-4, -15, 2), 'body')
    def IDLE(pb, f):
        k = math.sin(f / 48 * 2 * math.pi); pb['body'].scale = (1, 1 + .04 * k, 1 + .07 * max(0, math.sin(f / 12 * 2 * math.pi)))   # breathing, the throat pulsing
        pb['head'].rotation_euler.y = R(-3) * k
if WHO == 'crab':
    blob((0, 0, 15), (17, 21, 9)); blob((-2, 0, 21), (11, 13, 3.5), 'light')
    for s in (-1, 1):
        chain([(12, s * 4, 22), (14, s * 5, 28)], 1.1, 1.0, 'dark'); eye((14, s * 5, 30.5), 2.4, white=False, look=(1, s * .3, .2))   # eyes on stalks
        chain([(10, s * 14, 15), (16, s * 20, 20), (24, s * 22, 22)], 3.2, 3.4)
        blob((30, s * 22, 22), (8.5, 6, 6.5))                                                 # the big claw
        part(cone((34, s * 22, 25), (42, s * 21, 25.5), 3.0, .2, 10), 'dark'); part(cone((34, s * 22, 19.5), (41, s * 21, 18.5), 2.6, .2, 10), 'dark')
        for i in range(3):
            x = -8 + i * 7; part(tubepath([(x, s * 18, 12), (x - 2, s * 27, 14), (x - 4, s * 31, 1)], [1.8, 1.4, .5], 8), 'dark')
    bone('root', (0, 0, 0), (0, 0, 4)); bone('body', (-12, 0, 15), (12, 0, 15), 'root')
    bone('claw.L', (10, 14, 15), (40, 22, 22), 'body'); bone('claw.R', (10, -14, 15), (40, -22, 22), 'body')
    def IDLE(pb, f):
        c = math.sin(f / 16 * 2 * math.pi); pb['claw.L'].rotation_euler.y = R(10) * c; pb['claw.R'].rotation_euler.y = R(10) * -c
        pb['body'].location.z = .5 * abs(math.sin(f / 24 * 2 * math.pi))
if WHO == 'hornet':
    Z = 42
    blob((-12, 0, Z), (13, 9, 9)); blob((4, 0, Z + 2), (7, 6.2, 6.2), 'dark'); blob((13, 0, Z + 4), (6.5, 6, 6.2))   # abdomen, thorax, head
    for i, x in enumerate((-7, -13, -19)): blob((x, 0, Z), (2.2, 9.3, 9.3), 'dark')                                  # the stripes
    part(cone((-24, 0, Z - 1), (-31, 0, Z - 3), 2.6, .1, 10), 'dark')                                                 # the sting
    for s in (-1, 1):
        eye((16.4, s * 3.6, Z + 6), 2.6, white=False, look=(.8, s * .5, .2))
        part(tubepath([(15, s * 2, Z + 9), (17, s * 4, Z + 14), (20, s * 6, Z + 15)], [.45, .4, .3], 6), 'dark')           # antennae
        for i in range(3): part(tubepath([(2 + i * 3, s * 4, Z - 2), (3 + i * 3, s * 8, Z - 8), (1 + i * 3, s * 9, Z - 14)], [.7, .6, .3], 6), 'dark')
        bm = sphere((-2, s * 13, Z + 7), 1, (11, 12, 1.2), 16, 8); w = mesh_obj('w', bm); paint(w, '#dfeaf2'); PARTS.append((w, 'fixed', '#dfeaf2'))   # wings
    bone('root', (0, 0, 0), (0, 0, 4)); bone('body', (-20, 0, Z), (16, 0, Z + 4), 'root')
    bone('wing.L', (-2, 3, Z + 6), (-2, 24, Z + 8), 'body'); bone('wing.R', (-2, -3, Z + 6), (-2, -24, Z + 8), 'body')
    def IDLE(pb, f):
        w = math.sin(f / 3 * 2 * math.pi); pb['wing.L'].rotation_euler.x = R(30) * w; pb['wing.R'].rotation_euler.x = -R(30) * w
        pb['body'].location.z = 2.5 * math.sin(f / 24 * 2 * math.pi)
if WHO == 'mushroom':
    blob((0, 0, 11), (10, 10, 11.5), 'stalk'); blob((0, 0, 2), (12.5, 12.5, 3), 'stalk')
    blob((0, 0, 28), (23, 23, 10.5), 'glow'); blob((0, 0, 21.5), (19, 19, 3), 'core')       # the cap, and its pale gills
    for (x, y, z, r) in ((-6, 9, 35, 3.6), (8, -7, 36, 3.2), (6, 11, 32.6, 2.8), (-10, -6, 34, 3.0), (2, 0, 38, 3.2), (14, 4, 31, 2.6), (-15, 3, 30.6, 2.6)):
        part(sphere((x, y, z), r, (1, 1, .55), 14, 8), 'core')                                  # glowing spots
    for s in (-1, 1): eye((8.2, s * 3.6, 13.4), 2.6, iris_g='eye', look=(1, s * .2, .1))
    part(tubepath([(9.4, -2.2, 9), (10.3, 0, 8.4), (9.4, 2.2, 9)], [.4, .45, .4], 8), 'fixed', '#2a4a3a')                   # a small smile
    for (x, y, sc) in ((-17, 10, .55), (16, -12, .45)):                                       # two small ones at its feet
        blob((x, y, 5 * sc), (5 * sc, 5 * sc, 6 * sc), 'stalk'); blob((x, y, 12 * sc), (12 * sc, 12 * sc, 6 * sc), 'glow')
    bone('root', (0, 0, 0), (0, 0, 4)); bone('body', (0, 0, 2), (0, 0, 20), 'root'); bone('cap', (0, 0, 20), (0, 0, 38), 'body')
    def IDLE(pb, f):
        k = math.sin(f / 48 * 2 * math.pi); pb['cap'].rotation_euler.x = R(4) * k; pb['cap'].rotation_euler.y = R(3) * math.sin(f / 48 * 2 * math.pi + 1.2)
        pb['body'].scale = (1 + .03 * k, 1 + .03 * k, 1 - .03 * k)
if WHO == 'blob':
    blob((0, 0, 17), (24, 22, 17)); blob((0, 0, 4), (27, 25, 5), 'dark'); blob((-6, -8, 29), (7, 5, 3.5), 'light')   # a soft dome, a wide wet base, a shine
    for (x, y, z) in ((-14, 12, 18), (-4, 16, 9), (6, -14, 12)): blob((x, y, z), (2.4, 2.4, 2.4), 'light')          # bubbles inside
    for s in (-1, 1): eye((19, s * 7.5, 21), 5.0, look=(1, s * .2, .05))
    mouth_on((0, 0, 17), (24.3, 22.3, 17.3), -14, 14, -.3, '#2a3a24', .6)
    bone('root', (0, 0, 0), (0, 0, 4)); bone('body', (0, 0, 2), (0, 0, 22), 'root'); bone('top', (0, 0, 22), (0, 0, 34), 'body')
    def IDLE(pb, f):
        k = math.sin(f / 24 * 2 * math.pi); pb['body'].scale = (1 + .05 * k, 1 + .05 * k, 1 - .06 * k); pb['top'].rotation_euler.x = R(4) * math.sin(f / 24 * 2 * math.pi + 1)
if WHO == 'heron':
    blob((-4, 0, 50), (16, 8.5, 9.5)); blob((-6, 0, 51), (13, 9.2, 7), 'wing'); blob((-20, 0, 49), (7, 4.5, 3), 'wing')   # body, folded wings, tail
    chain([(8, 0, 56), (11, 0, 64), (10, 0, 72), (13, 0, 79)], 3.4, 2.6)                       # the S of the neck
    blob((15, 0, 81), (6, 4.8, 4.8))
    part(cone((20, 0, 80.5), (34, 0, 79), 2.4, .15, 12), 'beak')
    part(tubepath([(13, 0, 85), (6, 0, 88), (1, 0, 87)], [1.0, .7, .2], 8), 'dark')            # the crest plume
    for s in (-1, 1):
        eye((17.4, s * 3.8, 82.4), 1.8, look=(.6, s * .8, .1))
        part(tubepath([(-2, s * 3.2, 43), (-1, s * 3.6, 24), (-2, s * 3.6, 22), (-1, s * 3.6, 1)], [1.0, .9, 1.1, .8], 8), 'dark')   # long legs, a knee
        for a in (-40, 0, 40): part(cone((-1, s * 3.6, .5), (-1 + 7 * math.cos(R(a)), s * 3.6 + 7 * math.sin(R(a)), .4), .5, .1, 6), 'dark')
    bone('root', (0, 0, 0), (0, 0, 4)); bone('body', (-10, 0, 48), (6, 0, 52), 'root'); bone('neck', (8, 0, 56), (11, 0, 72), 'body'); bone('head', (11, 0, 72), (32, 0, 80), 'neck')
    bone('legs', (0, 0, 44), (0, 0, 1), 'root')
    def IDLE(pb, f):
        k = math.sin(f / 48 * 2 * math.pi); pb['body'].location.z = .5 * k; pb['neck'].rotation_euler.y = R(4) * k
        pb['head'].rotation_euler.z = R(10) * math.sin(f / 24 * 2 * math.pi) * (1 if (f // 24) % 2 else 0)
if WHO == 'spirit':
    Z = 42
    blob((0, 0, Z), (13, 12.5, 13), 'glow'); blob((2, 0, Z + 1), (9, 9.5, 9), 'core')          # a soft flame: an outer glow round a bright core
    chain([(-4, 0, Z - 6), (-12, 0, Z - 14), (-20, 3, Z - 18), (-27, -2, Z - 19)], 7.5, 1.4, 'glow')   # its trailing tail
    for (x, y, z, r) in ((-4, 8, Z + 11, 3.4), (-2, -9, Z + 10, 3.0), (-8, 0, Z + 13, 3.8)): part(cone((x, y, z - 1), (x - 5, y * 1.2, z + 8), r, .2, 10), 'glow')   # flickering points on top
    for s in (-1, 1): eye((10.6, s * 4, Z + 2), 2.8, white=False, look=(1, s * .2, .05))
    mouth_on((2, 0, Z + 1), (9.3, 9.8, 9.3), -25, 25, -.35, '#5a3a10', .45)
    bone('root', (0, 0, 0), (0, 0, 4)); bone('body', (0, 0, Z - 10), (0, 0, Z + 10), 'root'); bone('tail', (-4, 0, Z - 6), (-27, 0, Z - 19), 'body')
    def IDLE(pb, f):
        k = math.sin(f / 24 * 2 * math.pi); pb['body'].location.z = 3 * k; pb['body'].scale = (1 + .05 * k, 1 + .05 * k, 1 - .04 * k)
        pb['tail'].rotation_euler.z = R(14) * math.sin(f / 16 * 2 * math.pi)
if WHO == 'warrior':
    blob((0, 0, 24), (7.5, 9.5, 9.5)); blob((0, 0, 17), (8.2, 10, 4), 'trim'); blob((0, 0, 30), (6.5, 9.5, 4.5), 'light')   # chest armour, belt, a pale breastplate edge
    blob((0, 0, 36), (8, 8, 8), 'skin'); blob((0, 0, 40), (8.8, 8.8, 6), 'head'); blob((0, 0, 34.5), (8.6, 8.6, 1.4), 'trim')   # face, helmet, its rim
    part(cone((0, 0, 45), (0, 0, 52), 1.6, .2, 10), 'trim')                                      # the helmet's spike
    for s in (-1, 1):
        eye((6.8, s * 3.2, 36.6), 2.0, look=(1, s * .2, .05))
        chain([(0, s * 4.2, 15), (0, s * 4.4, 8), (0, s * 4.4, 3)], 3.4, 3.0, 'dark'); blob((2, s * 4.4, 1.6), (5, 3.4, 1.8), 'dark')   # legs and boots
        blob((0, s * 10.5, 28), (4.6, 4.6, 4.6), 'body')                                          # shoulder plates
        chain([(0, s * 11, 26), (2, s * 12, 19), (5, s * 12, 14)], 2.6, 2.3, 'body'); blob((6, s * 12, 13), (2.6, 2.6, 2.6), 'skin')   # arms, hands
    blob((-3, 0, 22), (5, 10, 9), 'body')                                                        # a back plate
    part(tubepath([(6, -12, 13), (6.4, -12, 30), (6.6, -12, 44)], [.9, .9, .8], 8), 'dark'); part(cone((6.6, -12, 44), (6.8, -12, 52), 2.2, .1, 8), 'weapon')   # spear
    bm = sphere((8, 13, 20), 1, (1.6, 7.5, 9.5), 20, 12); sh = mesh_obj('sh', bm); paint(sh, None); PARTS.append((sh, 'shield', None))   # round shield
    part(sphere((9.6, 13, 20), 2.4, (.6, 1, 1), 12, 8), 'trim')
    bone('root', (0, 0, 0), (0, 0, 4)); bone('body', (0, 0, 14), (0, 0, 34), 'root'); bone('head', (0, 0, 34), (0, 0, 52), 'body')
    bone('arm.R', (0, -11, 27), (6, -12, 13), 'body'); bone('arm.L', (0, 11, 27), (8, 13, 18), 'body')
    def IDLE(pb, f):
        k = math.sin(f / 48 * 2 * math.pi); pb['body'].rotation_euler.y = R(1.5) * k; pb['head'].rotation_euler.z = R(4) * math.sin(f / 48 * 2 * math.pi + 1)
        pb['arm.R'].rotation_euler.y = R(3) * k; pb['body'].location.z = .3 * k
if WHO == 'golem':
    blob((0, 0, 34), (13, 17, 15)); blob((0, 0, 20), (10, 13, 8), 'dark')                         # a heavy chest, a narrower waist
    blob((4, 0, 50), (8, 8.5, 7))                                                                # the head sunk between the shoulders
    for s in (-1, 1):
        blob((0, s * 21, 42), (9, 9, 9), 'light')                                                 # boulder shoulders
        chain([(0, s * 23, 36), (3, s * 25, 24), (6, s * 25, 14)], 6.5, 7.5)                       # long arms
        blob((8, s * 25, 10), (8, 7, 7), 'dark')                                                  # fists
        chain([(0, s * 7, 14), (1, s * 8, 5)], 6.5, 7, 'dark'); blob((3, s * 8, 2.5), (8.5, 7, 3), 'dark')
        eye((11, s * 3.6, 51.5), 2.2, iris_g='eye', white=False, look=(1, s * .2, 0))
    for (x, y, z, r, h) in ((-6, 10, 46, 3.4, 11), (-8, -6, 47, 3.0, 9), (-4, 0, 52, 2.8, 9), (-10, 16, 40, 2.6, 8), (-9, -16, 41, 2.8, 8)):
        part(cone((x, y, z), (x - 3, y * 1.15, z + h), r, .2, 6), 'crystal')                        # crystals growing out of its back
    for (x, y, z) in ((10, 6, 30), (11, -8, 36), (9, 2, 22)): part(sphere((x, y, z), 2.2, (.5, 1.4, 1), 6, 4), 'light')   # cracks and pale stones
    bone('root', (0, 0, 0), (0, 0, 4)); bone('body', (0, 0, 14), (0, 0, 46), 'root'); bone('head', (2, 0, 44), (8, 0, 58), 'body')
    bone('arm.L', (0, 23, 38), (8, 25, 8), 'body'); bone('arm.R', (0, -23, 38), (8, -25, 8), 'body')
    def IDLE(pb, f):
        k = math.sin(f / 48 * 2 * math.pi); pb['body'].rotation_euler.x = R(2) * k; pb['body'].location.z = .5 * k
        pb['arm.L'].rotation_euler.y = R(4) * k; pb['arm.R'].rotation_euler.y = R(4) * math.sin(f / 48 * 2 * math.pi + .6); pb['head'].rotation_euler.z = R(5) * math.sin(f / 48 * 2 * math.pi + 1.5)
if WHO == 'bird':
    Z = 46
    blob((0, 0, Z), (13, 9, 9.5)); blob((3, 0, Z - 3), (9, 7.5, 6), 'belly'); blob((11, 0, Z + 5), (7, 6.5, 6.5))   # body, chest, head
    part(cone((16.5, 0, Z + 4.5), (24, 0, Z + 1.5), 2.6, .2, 10), 'beak')
    for (y, a) in ((0, 0), (2.4, 12), (-2.4, -12)): part(cone((-11, y, Z + 1), (-24, y * 2.4, Z - 1), 3.2, .3, 8), 'wing')   # a fanned tail
    for s in (-1, 1):
        eye((14.6, s * 3.6, Z + 7), 2.2, look=(.8, s * .55, .1))
        chain([(2, s * 3, Z - 8), (3, s * 3.4, Z - 15)], 1.1, .9, 'dark')
        for a in (-30, 0, 30): part(cone((3, s * 3.4, Z - 15), (3 + 4 * math.cos(R(a)), s * 3.4 + 4 * math.sin(R(a)), Z - 17), .6, .1, 6), 'dark')   # talons
        # a spread wing: three feathered layers out from the shoulder
        for i, (L, w) in enumerate(((30, 9), (24, 7), (16, 5))):
            bm = sphere((-2 - i * 3, s * (6 + L / 2), Z + 3 - i * .4), 1, (w, L / 2, 1.1), 18, 8); wg = mesh_obj('wg', bm); paint(wg, None); PARTS.append((wg, 'wing' if i else 'dark', None))
    bone('root', (0, 0, 0), (0, 0, 4)); bone('body', (-10, 0, Z), (14, 0, Z + 5), 'root')
    bone('wing.L', (0, 6, Z + 3), (-4, 36, Z + 3), 'body'); bone('wing.R', (0, -6, Z + 3), (-4, -36, Z + 3), 'body')
    def IDLE(pb, f):
        w = math.sin(f / 12 * 2 * math.pi); pb['wing.L'].rotation_euler.x = R(30) * w; pb['wing.R'].rotation_euler.x = -R(30) * w
        pb['body'].location.z = 2.5 * math.sin(f / 12 * 2 * math.pi + 1.6)
if WHO == 'spider':
    blob((-12, 0, 19), (15, 14, 12.5)); blob((-14, 0, 25), (8, 7, 4), 'light'); blob((10, 0, 15.5), (10.5, 9, 7.5)); blob((-26, 0, 17), (4, 4, 4), 'dark')
    for s in (-1, 1):
        for i, (x, z) in enumerate(((15.6, 19), (17.6, 16.4))): eye((x, s * (4 + i * -1.6), z), 2.2 - i * .4, iris_g='eye', white=False, look=(1, s * .3, .15))
        part(cone((18, s * 2.6, 11), (20, s * 1.8, 6), 1.4, .1, 8), 'fixed', '#f0e6d0')            # fangs
        for i in range(4):
            x = 3 + i * 4.5; sp = (i - 1.5) * .5
            part(tubepath([(x, s * 6, 15), (x + 6 * math.sin(sp) + 2, s * 16, 26), (x + 14 * math.sin(sp), s * 26, 1)], [1.8, 1.5, .5], 8), 'dark')
            part(sphere((x + 6 * math.sin(sp) + 2, s * 16, 26), 2.1, (1, 1, 1), 10, 6), 'dark')                   # knees
    bone('root', (0, 0, 0), (0, 0, 4)); bone('body', (0, 0, 15), (18, 0, 15), 'root'); bone('abdomen', (0, 0, 17), (-26, 0, 19), 'body')
    for i in range(8):
        s = 1 if i < 4 else -1; j = i % 4; x = 3 + j * 4.5; sp = (j - 1.5) * .5
        bone(f'leg{i}', (x, s * 6, 15), (x + 14 * math.sin(sp), s * 26, 1), 'body')
    def IDLE(pb, f):
        k = math.sin(f / 48 * 2 * math.pi); pb['abdomen'].rotation_euler.y = R(3) * k; pb['body'].location.z = .4 * math.sin(f / 24 * 2 * math.pi)
        for i in range(8): pb[f'leg{i}'].rotation_euler.z = R(4) * math.sin(f / 12 * 2 * math.pi + i * 1.3)

# ---------------------------------------------------------------- the soft body: blobs joined by a voxel remesh, smoothed, lightened
bm = bmesh.new()
for c, r, g, rot in BLOBS:
    bmesh.ops.create_uvsphere(bm, u_segments=24, v_segments=14, radius=1, matrix=Matrix.Translation(c) @ rot.to_4x4() @ Matrix.Diagonal((*r, 1)))
body = mesh_obj('soft', bm)
size = max((max(r) for c, r, g, rot in BLOBS)) / 14
body.data.remesh_voxel_size = max(.45, min(.85, size)); body.data.remesh_voxel_adaptivity = 0
bpy.context.view_layer.objects.active = body; body.select_set(True); bpy.ops.object.voxel_remesh()
sm = body.modifiers.new('sm', 'CORRECTIVE_SMOOTH'); sm.iterations = 6; sm.smooth_type = 'LENGTH_WEIGHTED'; sm.use_only_smooth = True; bpy.ops.object.modifier_apply(modifier='sm')
TARGET = {'wolf': 3400, 'lizard': 2800, 'bat': 2200, 'scorpion': 2800, 'viper': 2600, 'spider': 2400, 'frog': 2600, 'crab': 2600, 'hornet': 2000, 'mushroom': 2400, 'blob': 2000, 'heron': 2200, 'spirit': 1800, 'warrior': 3000, 'golem': 3400, 'bird': 2400}[WHO]
dec = body.modifiers.new('dec', 'DECIMATE'); dec.ratio = min(1, TARGET / max(1, len(body.data.polygons) * 2)); bpy.ops.object.modifier_apply(modifier='dec')
for p in body.data.polygons: p.use_smooth = True
# each face takes the group of the blob it lies most inside (by the blob's own scaled distance)
def group_at(p):
    best, g0 = 1e9, 'body'
    for c, r, g, rot in BLOBS:
        q = rot.transposed() @ (p - c); d = math.sqrt((q.x / r.x) ** 2 + (q.y / r.y) ** 2 + (q.z / r.z) ** 2)
        if d < best: best, g0 = d, g
    return g0

# ---------------------------------------------------------------- one mesh per group, grey shading in the vertex colours
GROUPS = {}
def add_to(g, ob): GROUPS.setdefault(g, []).append(ob)
bm = bmesh.new(); bm.from_mesh(body.data); bm.faces.ensure_lookup_table()
fgroups = {f.index: group_at(f.calc_center_median()) for f in bm.faces}; bm.free()
for g in sorted(set(fgroups.values())):
    dup = body.copy(); dup.data = body.data.copy(); scn.collection.objects.link(dup)
    b2 = bmesh.new(); b2.from_mesh(dup.data); b2.faces.ensure_lookup_table()
    bmesh.ops.delete(b2, geom=[f for f in b2.faces if fgroups[f.index] != g], context='FACES'); b2.to_mesh(dup.data); b2.free(); add_to(g, dup)
bpy.data.objects.remove(body)
for ob, g, col in PARTS:
    add_to('fixed' if col else g, ob)
MESHES = []
for g, obs in GROUPS.items():
    for o in obs:
        if o.data.color_attributes.get('Col') is None: paint(o, None)   # the soft-body pieces: plain white, tinted in the game
    bpy.ops.object.select_all(action='DESELECT')
    for o in obs: o.select_set(True)
    bpy.context.view_layer.objects.active = obs[0]
    if len(obs) > 1: bpy.ops.object.join()
    ob = obs[0]; ob.name = ob.data.name = 'T_' + g; MESHES.append(ob)

# ---------------------------------------------------------------- skeleton and weights (each vertex to its nearest two bones)
bpy.ops.object.armature_add(enter_editmode=True); arm = bpy.context.object; arm.name = arm.data.name = 'Rig'
eb = arm.data.edit_bones; eb.remove(eb[0])
for n, (h, t, p) in BONES.items():
    b = eb.new(n); b.head, b.tail = h, t; b.use_deform = n != 'root'
for n, (h, t, p) in BONES.items():
    if p: eb[n].parent = eb[p]
bpy.ops.object.mode_set(mode='OBJECT')
def segd(p, a, b):
    ab = b - a; t = max(0, min(1, (p - a).dot(ab) / max(ab.length_squared, 1e-9))); return (p - (a + ab * t)).length
DEF = [n for n in BONES if n != 'root']
for ob in MESHES:
    vg = {n: ob.vertex_groups.new(name=n) for n in DEF}
    for v in ob.data.vertices:
        ds = sorted((segd(v.co, BONES[n][0], BONES[n][1]), n) for n in DEF)[:2]
        w = [1 / (d + .5) ** 3 for d, n in ds]; tot = sum(w)
        for (d, n), wi in zip(ds, w): vg[n].add([v.index], wi / tot, 'REPLACE')
    ob.parent = arm; m = ob.modifiers.new('rig', 'ARMATURE'); m.object = arm

# ---------------------------------------------------------------- material and the idle clip
mat = bpy.data.materials.new('MonMat'); nt = mat.node_tree; bsdf = nt.nodes['Principled BSDF']; ca = nt.nodes.new('ShaderNodeVertexColor'); ca.layer_name = 'Col'
nt.links.new(ca.outputs['Color'], bsdf.inputs['Base Color']); bsdf.inputs['Roughness'].default_value = .75
for ob in MESHES: ob.data.materials.clear(); ob.data.materials.append(mat)
arm.animation_data_create(); pb = arm.pose.bones
for b in pb: b.rotation_mode = 'XYZ'
act = bpy.data.actions.new('idle'); arm.animation_data.action = act
for f in range(0, 49, 3):
    for b in pb: b.location = (0, 0, 0); b.rotation_euler = (0, 0, 0); b.scale = (1, 1, 1)
    IDLE(pb, f)
    for b in pb: b.keyframe_insert('location', frame=f); b.keyframe_insert('rotation_euler', frame=f); b.keyframe_insert('scale', frame=f)
act.use_fake_user = True; tr = arm.animation_data.nla_tracks.new(); tr.name = 'idle'; tr.strips.new('idle', 0, act); arm.animation_data.action = None
for b in pb: b.location = (0, 0, 0); b.rotation_euler = (0, 0, 0); b.scale = (1, 1, 1)

# ---------------------------------------------------------------- export
os.makedirs(os.path.dirname(os.path.abspath(OUT)), exist_ok=True)
for o in bpy.data.objects: o.select_set(o is arm or o in MESHES)
bpy.ops.export_scene.gltf(filepath=os.path.abspath(OUT), export_format='GLB', use_selection=True, export_vertex_color='ACTIVE', export_all_vertex_colors=False,
    export_animations=True, export_animation_mode='NLA_TRACKS', export_skins=True, export_yup=True, export_materials='EXPORT')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import glb_pack; glb_pack.pack(os.path.abspath(OUT))
stats = {'ok': True, 'who': WHO, 'out': OUT, 'bytes': os.path.getsize(OUT), 'tris': sum(len(p.vertices) - 2 for o in MESHES for p in o.data.polygons), 'parts': [o.name for o in MESHES], 'bones': len(BONES)}
if PREVIEW:
    for tr in arm.animation_data.nla_tracks: tr.mute = True
    for ob in MESHES:
        g = ob.name[2:]
        if g in SAMPLE: paint(ob, SAMPLE[g])
    os.makedirs(PREVIEW, exist_ok=True)
    scn.render.engine = 'CYCLES'; scn.cycles.device = 'CPU'; scn.cycles.samples = 24; scn.cycles.use_denoising = False
    scn.render.resolution_x, scn.render.resolution_y = 420, 340; scn.view_settings.view_transform = 'Standard'
    sun = bpy.data.objects.new('sun', bpy.data.lights.new('sun', 'SUN')); sun.data.energy = 3; sun.rotation_euler = (R(45), 0, R(30)); scn.collection.objects.link(sun)
    w = bpy.data.worlds.new('w'); scn.world = w; w.node_tree.nodes['Background'].inputs['Color'].default_value = (.6, .63, .7, 1)
    cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); scn.collection.objects.link(cam); scn.camera = cam; cam.data.type = 'ORTHO'
    zs = [ (o.matrix_world @ v.co) for o in MESHES for v in o.data.vertices]; lo = Vector((min(p.x for p in zs), min(p.y for p in zs), min(p.z for p in zs))); hi = Vector((max(p.x for p in zs), max(p.y for p in zs), max(p.z for p in zs)))
    ctr = (lo + hi) / 2; cam.data.ortho_scale = max(hi.x - lo.x, hi.z - lo.z, hi.y - lo.y) * 1.25
    a = R(35); cam.location = ctr + Vector((math.sin(a) * 200, -math.cos(a) * 200, 80)); cam.rotation_euler = (Vector(ctr) - cam.location).to_track_quat('-Z', 'Y').to_euler()
    scn.render.filepath = os.path.join(PREVIEW, f'mon_{WHO}.png'); bpy.ops.render.render(write_still=True); stats['preview'] = scn.render.filepath
print('@@JSON@@' + json.dumps(stats))
