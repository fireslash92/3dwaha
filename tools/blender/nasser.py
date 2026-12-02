# ناصر (ومعه عائشة بخيار --who aisha) بهيكل عظمي، يُبنى كله بالكود في Blender 5.3 (بلا نماذج من الخارج)، بقطع نظيفة:
#   blender -b --factory-startup --python-exit-code 1 -P tools/blender/nasser.py -- --out assets/models/nasser.glb [--preview DIR] [--save x.blend]
# كل قطعة شكلها الخاص بخطوط نظيفة ثم تنعيم (Subdivision): الرأس والأذنان، والشعر بخط منبته، والدشداشة بياقتها وذيلها،
# والأكمام الواسعة، والكفّان، والكمة بحزامها ونقوشها، والفراخة، والنعلان. والوجه صورة مرسومة (عينان وحاجبان وفم) على قطعة
# أمام الرأس، في لوحة من أربع خانات: مفتوح العينين، مغمض (للرمشة)، يتكلم، ويتكلم مغمضًا.
# الهيكل: جذع ورقبة ورأس وذراعان وساقان، وثماني عظام لذيل الدشداشة، وعظمة للفراخة؛ وحركتان: وقوف بتنفّس، ومشي متكرر.
# الوحدات وحدات اللعبة نفسها (ارتفاع ناصر نحو ٤٦)، والوجه نحو -Y.
import bpy, bmesh, math, sys, os, json, tempfile
from mathutils import Vector, Matrix

argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
arg = lambda k, d=None: argv[argv.index(k) + 1] if k in argv else d
OUT, PREVIEW, SAVE = arg("--out", "nasser.glb"), arg("--preview"), arg("--save")
# --outfit robe (dishdasha and kumma) or tunic (the travelling clothes he arrives in: tunic, scarf, pack, trousers and boots)
TUNIC = arg("--outfit", "robe") == "tunic"
# --who aisha builds his companion instead, on the same skeleton: a long blue dress with orange embroidery, a pink shayla, orange sirwal
# --who man / woman: the grown villagers, one model each. Every part is its own mesh named T_<part> and painted in grey shading only,
# so the game colours each villager from its look (robe, headwear, beard, dress, scarf...); a man has both the kumma and the massar, and a cane
WHO = arg("--who", "nasser")
# --who boy / girl: the children, on the same short body as Nasser and Aisha, tinted the same way (no beard, no cane)
AISHA = WHO in ("aisha", "woman", "girl"); MAN = WHO in ("man", "boy"); TINT = WHO in ("man", "woman", "boy", "girl")
STRETCH = {"man": 1.3, "woman": 1.22}.get(WHO, 1.0)   # grown-ups: a longer body under the same round head
if AISHA or MAN: TUNIC = False
# the villagers are many and further from the camera: their rounds have fewer segments (DETAIL scales every sphere, lathe and tube)
DETAIL = float(arg("--detail", .62 if TINT else 1.0))
dseg = lambda n, lo=6: max(lo, int(round(n * DETAIL)))
R = math.radians

def lin(h):
    h = h.lstrip('#'); c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple((v / 12.92 if v <= .04045 else ((v + .055) / 1.055) ** 2.4) for v in c) + (1.0,)

SKIN, SKIN_SH, HAIR = '#f3cba3', '#e4b088', '#6b4428'
ROBE, ROBE_SH, COLLAR = '#f6f3ec', '#dcd6ca', '#ebe6dc'
TASSEL, KUMMA, BAND, DOT, SANDAL = '#c8a878', '#f8f5ee', '#b85a3a', '#b0503a', '#7a4a2a'
TUN, TUN_SH, BELT, BUCKLE, SCARF, SCARF_SH = '#3d6ea8', '#2b5285', '#8b5a2b', '#e9bc5e', '#d64a38', '#a53426'
PANTS, BOOT, PACK, PACK_SH = '#4b3c33', '#6a4126', '#94663b', '#6e4826'
DRESS, DRESS_SH, EMB, EMB2, SHAYLA, SHAYLA_SH, SDOT, SIRWAL, SLIPPER = '#2f6fa8', '#245886', '#f0a33a', '#ffffff', '#c43c6a', '#992c51', '#ffd1e0', '#f1a33a', '#a8432c'
BEARD, MAS0, MAS1, MAS2, CANE = '#3a2f28', '#2f5f8f', '#e9c86a', '#f3ead8', '#6b4a2b'
# tinted builds: colour -> (part, grey shading); anything not listed keeps its own colour
TINTS = {ROBE: ('robe', 1), ROBE_SH: ('robe', .86), COLLAR: ('robe', .94), KUMMA: ('kumma_hw0', 1), BAND: ('kumma_hw1', 1), DOT: ('kumma_hw1', .82),
         TASSEL: ('tassel', 1), SKIN: ('skin', 1), HAIR: ('hair', 1), BEARD: ('beard', 1), MAS0: ('massar_hw0', 1), MAS1: ('massar_hw1', 1), MAS2: ('massar_hw2', 1),
         DRESS: ('dress', 1), DRESS_SH: ('dress', .8), EMB: ('emb', 1), EMB2: ('emb2', 1), SHAYLA: ('scarf', 1), SHAYLA_SH: ('scarf', .8), SDOT: ('dot', 1), SIRWAL: ('sirwal', 1),
         CANE: ('cane', None), SANDAL: ('fixed', None), SLIPPER: ('fixed', None)}
TGN = []
def tg_of(c):
    g = TINTS.get(c, ('fixed', None))[0]
    if g not in TGN: TGN.append(g)
    return TGN.index(g)
if WHO == "aisha": SKIN, SKIN_SH, HAIR = '#f2c7a0', '#e2ab86', '#3a2418'
# the face: iris colours from the dark rim inward, eyelash flicks, brow weight, lip colours
FACE = dict(iris=((.46, .27, .08), (.7, .45, .13), (.86, .62, .22), (.95, .78, .36)), flicks=1, brow=(.02, .028), arch=(35.2, .03), mouth=.085, lip=(.48, .16, .14), tongue=(.88, .46, .44))
if WHO == "man": FACE = dict(iris=((.2, .12, .06), (.32, .2, .1), (.42, .28, .14), (.52, .36, .18)), flicks=0, brow=(.026, .034), arch=(35.0, .02), mouth=.07, lip=(.42, .16, .14), tongue=(.8, .42, .4), eye=.8)
elif WHO == "woman": FACE = dict(iris=((.2, .11, .06), (.34, .2, .1), (.46, .3, .13), (.6, .4, .18)), flicks=2, brow=(.012, .017), arch=(35.8, .045), mouth=.065, lip=(.6, .22, .26), tongue=(.92, .5, .52), eye=.88)
elif AISHA: FACE = dict(iris=((.22, .12, .06), (.38, .22, .1), (.52, .32, .14), (.66, .44, .2)), flicks=3, brow=(.011, .016), arch=(35.9, .05), mouth=.07, lip=(.62, .2, .26), tongue=(.95, .52, .55))

bpy.ops.wm.read_factory_settings(use_empty=True)
scn = bpy.context.scene
SH_X, SH_Z, HIP_X, HIP_Z, NECK_Z, HEAD_Z, HEAD_R = 7.6, 22.2, 3.3, 11.0, 24.4, 31.4, 8.6

# ---------------------------------------------------------------- helpers: every piece is its own mesh, coloured per vertex
def new_obj(name, bm, color, smooth=True, subsurf=0, colfn=None):
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    ob = bpy.data.objects.new(name, me); scn.collection.objects.link(ob)
    for p in me.polygons: p.use_smooth = smooth
    if subsurf:
        m = ob.modifiers.new('sub', 'SUBSURF'); m.levels = m.render_levels = subsurf
        bpy.context.view_layer.objects.active = ob; bpy.ops.object.modifier_apply(modifier='sub')
    att = me.color_attributes.new('Col', 'BYTE_COLOR', 'CORNER')
    tg = me.attributes.new('tg', 'INT', 'FACE') if TINT else None
    for poly in me.polygons:
        for k, li in enumerate(poly.loop_indices):
            co = me.vertices[me.loops[li].vertex_index].co; c = colfn(co) if colfn else color
            if TINT:
                if k == 0: tg.data[poly.index].value = tg_of(c)
                sh = TINTS.get(c, ('fixed', None))[1]
                att.data[li].color = (sh ** 2.2, sh ** 2.2, sh ** 2.2, 1.0) if sh is not None else lin(c)
            else: att.data[li].color = lin(c)
    return ob

def lathe(profile, seg=32, sx=1.0, sy=1.0, close_top=False, close_bot=False, center=(0, 0)):
    seg = dseg(seg, 10); bm = bmesh.new(); rings = []
    for z, r in profile:
        rings.append([bm.verts.new((center[0] + math.cos(a) * r * sx, center[1] + math.sin(a) * r * sy, z)) for a in [i / seg * 2 * math.pi for i in range(seg)]])
    for a, b in zip(rings, rings[1:]):
        for i in range(seg): bm.faces.new((a[i], a[(i + 1) % seg], b[(i + 1) % seg], b[i]))
    if close_bot: bm.faces.new(list(reversed(rings[0])))
    if close_top: bm.faces.new(rings[-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); return bm

def tube(points, radii, seg=16, cap_start=True, cap_end=True):
    """a tube along a polyline with a radius per point"""
    seg = dseg(seg, 6)
    bm = bmesh.new(); rings = []; pts = [Vector(p) for p in points]
    for i, (p, r) in enumerate(zip(pts, radii)):
        d = (pts[min(i + 1, len(pts) - 1)] - pts[max(i - 1, 0)]).normalized()
        u = d.orthogonal().normalized(); v = d.cross(u)
        rings.append([bm.verts.new(p + (u * math.cos(a) + v * math.sin(a)) * r) for a in [k / seg * 2 * math.pi for k in range(seg)]])
    for a, b in zip(rings, rings[1:]):
        for k in range(seg): bm.faces.new((a[k], a[(k + 1) % seg], b[(k + 1) % seg], b[k]))
    if cap_start: bm.faces.new(list(reversed(rings[0])))
    if cap_end: bm.faces.new(rings[-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); return bm

def sphere_bm(c, r, s=(1, 1, 1), u=32, v=16):
    u, v = dseg(u, 6), dseg(v, 4); bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=u, v_segments=v, radius=r, matrix=Matrix.Translation(c) @ Matrix.Diagonal((*s, 1))); return bm

def rbox_bm(c, s, bevel=.35):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1, matrix=Matrix.Translation(c) @ Matrix.Diagonal((*s, 1)))
    bmesh.ops.bevel(bm, geom=bm.edges[:] + bm.verts[:], offset=bevel, segments=2, affect='EDGES'); return bm

def join(obs, name):
    bpy.ops.object.select_all(action='DESELECT')
    for o in obs: o.select_set(True)
    bpy.context.view_layer.objects.active = obs[0]; bpy.ops.object.join(); obs[0].name = name; return obs[0]

# ---------------------------------------------------------------- head, ears, hair
head = new_obj('Head', sphere_bm((0, 0, HEAD_Z), HEAD_R, (1.02, .96, .98), 48, 24), SKIN)
ears = [new_obj('ear', sphere_bm((s * 8.55, .4, 31.0), 2.25, (.55, .8, 1.15), 20, 10), SKIN) for s in (-1, 1)]
head = join([head] + ears, 'Head')
# hair: a shell over the back and sides, with a clean hairline, sideburns in front of the ears, below the kumma
bm = sphere_bm((0, 0, HEAD_Z), HEAD_R + .28, (1.01, .97, 1.0), 56, 28)
def keep_hair(f):
    c = f.calc_center_median(); a = math.atan2(c.x, -c.y)   # 0 = straight ahead, ±π = the back
    if AISHA: return abs(a) < R(62) and 35.2 < c.z < 37.2 - .5 * (1 - math.cos(a))   # the fringe under the shayla
    if c.z < 26.8: return False
    if R(68) < abs(a) < R(112) and c.z < 33.4: return False  # leave the ears clear
    if TUNIC and c.z > 35.6 - 1.2 * math.cos(a): return True   # the crown, down to a fringe over the brow
    if TUNIC and abs(a) < R(68): return abs(a) > R(60) and 31.4 < c.z < 34.6   # thin sideburns, clear of the eyes from the side
    if abs(a) > R(66): return True                           # sides and back
    if abs(a) > R(54): return 30.4 < c.z < 35.8              # short sideburns in front of the ears
    return False
bmesh.ops.delete(bm, geom=[f for f in bm.faces if not keep_hair(f)], context='FACES')
hair = new_obj('Hair', bm, HAIR)
sol = hair.modifiers.new('sol', 'SOLIDIFY'); sol.thickness = .25; sol.offset = 1
bpy.context.view_layer.objects.active = hair; bpy.ops.object.modifier_apply(modifier='sol')
if TUNIC:
    # tufts: soft cones over the crown and a few falling forward over the brow
    tufts = []
    for i, (a, el, L, r) in enumerate([(0, 62, 4.4, 1.9), (40, 58, 4.0, 1.8), (-40, 58, 4.0, 1.8), (90, 50, 3.6, 1.7), (-90, 50, 3.6, 1.7), (140, 52, 3.8, 1.8), (-140, 52, 3.8, 1.8), (180, 55, 3.6, 1.8),
                                    (15, 40, 3.4, 1.5), (-15, 40, 3.4, 1.5), (0, 80, 3.6, 2.0)]):
        d = Vector((math.sin(R(a)) * math.cos(R(el)), -math.cos(R(a)) * math.cos(R(el)), math.sin(R(el))))
        base = Vector((0, 0, HEAD_Z)) + Vector((d.x * (HEAD_R + .1), d.y * (HEAD_R + .1) * .97, d.z * (HEAD_R + .1)))
        tip = base + (d + Vector((0, 0, .5 if el < 60 else .2))).normalized() * L - (Vector((0, 1.6, 0)) if el < 45 else Vector())
        tufts.append(new_obj('tuft', tube([base, base.lerp(tip, .55), tip], [r, r * .62, .12], seg=10, cap_end=False), HAIR, subsurf=1))
    hair = join([hair] + tufts, 'Hair')

# ---------------------------------------------------------------- the face: a cap in front of the head, its picture painted below
FACE_R = HEAD_R + .14
bm = sphere_bm((0, 0, HEAD_Z), FACE_R, (1, .96, 1.0), 48, 24)
bmesh.ops.delete(bm, geom=[f for f in bm.faces if not (f.calc_center_median().y < -3.2 and 25.6 < f.calc_center_median().z < 37.6 and abs(f.calc_center_median().x) < 6.9)], context='FACES')
face = new_obj('Face', bm, SKIN)
# front projection into the top-left cell of a 2x2 atlas (the game moves the texture to the other cells)
FX, FZ0, FZ1 = 7.0, 25.4, 37.8
uv = face.data.uv_layers.new(name='UVMap')
for poly in face.data.polygons:
    for li in poly.loop_indices:
        co = face.data.vertices[face.data.loops[li].vertex_index].co
        uv.data[li].uv = (((co.x + FX) / (2 * FX)) * .5, .5 + ((co.z - FZ0) / (FZ1 - FZ0)) * .5)

def paint_face(path, S=512):
    """the four faces: open, blink, talk, talk+blink — drawn into Blender's own image buffer"""
    W = S * 2; px = [0.0] * (W * W * 4)
    def put(x, y, c, a):
        if 0 <= x < W and 0 <= y < W:
            i = ((W - 1 - y) * W + x) * 4; k = a + px[i + 3] * (1 - a)
            if k <= 0: return
            for j in range(3): px[i + j] = (c[j] * a + px[i + j] * px[i + 3] * (1 - a)) / k
            px[i + 3] = k
    def ell(cx, cy, rx, ry, c, a=1.0, clip=None):
        r = int(max(rx, ry)) + 2
        for y in range(int(cy) - r, int(cy) + r + 1):
            for x in range(int(cx) - r, int(cx) + r + 1):
                u = (x - cx) / rx; v = (y - cy) / ry; d = math.sqrt(u * u + v * v)
                if d < 1.0 + 1.5 / min(rx, ry) and (clip is None or clip(x, y)):
                    put(x, y, c, a * max(0, min(1, (1 - d) * min(rx, ry) / 1.5 + .5)))
    def stroke(pts, c, a=1.0):
        for (x0, y0, w0), (x1, y1, w1) in zip(pts, pts[1:]):
            n = int(math.hypot(x1 - x0, y1 - y0)) + 1
            for k in range(n + 1):
                t = k / n; w = w0 + (w1 - w0) * t; ell(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, w, w, c, a)
    def curve(p0, p1, p2, wts, steps=24):
        out = []
        for k in range(steps + 1):
            t = k / steps; x = (1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * p1[0] + t * t * p2[0]; y = (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * p1[1] + t * t * p2[1]
            out.append((x, y, wts[0] + (wts[1] - wts[0]) * math.sin(t * math.pi)))
        return out
    hexf = lambda h: tuple(int(h.lstrip('#')[i:i + 2], 16) / 255 for i in (0, 2, 4))
    INK, LASH, BROW = hexf('#3a2416'), hexf('#2a1810'), hexf('#4a2e1c')
    # a cell maps x∈[-7,7] and z∈[25.4,37.8] of the face; pixel y grows downward
    gx = lambda x, ox: ox + (x + FX) / (2 * FX) * S
    gy = lambda z, oy: oy + (1 - (z - FZ0) / (FZ1 - FZ0)) * S
    for cell, (closed, talk) in enumerate(((False, False), (True, False), (False, True), (True, True))):
        ox, oy = (cell % 2) * S, (cell // 2) * S
        for s in (-1, 1):
            ex, ey = gx(s * 3.35, ox), gy(31.7, oy); rx, ry = S * .118 * FACE.get('eye', 1), S * .126 * FACE.get('eye', 1)
            if not closed:
                white = lambda x, y, ey=ey, ry=ry, ex=ex, rx=rx: (y - ey) > -ry * (.78 - .18 * ((x - ex) / rx) ** 2)   # a soft, rounded upper lid
                ell(ex, ey, rx, ry, (1, .99, .97), 1, white)
                for k, col in enumerate(FACE['iris']):   # the iris, dark rim to its light centre
                    f = 1 - k * .16; ell(ex + s * S * .004, ey + S * .01 + k * S * .006, rx * .7 * f, ry * .8 * f, col, 1, white)
                ell(ex + s * S * .004, ey + S * .014, rx * .3, ry * .36, (.18, .08, .03), 1, white)
                ell(ex - s * S * .016, ey - S * .02, rx * .2, ry * .18, (1, 1, 1), .95)
                ell(ex + s * S * .022, ey + S * .04, rx * .09, ry * .08, (1, 1, 1), .85)
                stroke(curve((ex - s * rx * 1.02, ey - ry * .5), (ex - s * rx * .1, ey - ry * 1.0), (ex + s * rx * 1.12, ey - ry * .46), (S * .011, S * .017)), LASH)
                for j in range(FACE['flicks']):   # lash flicks at the outer corner
                    stroke([(ex + s * rx * (1.08 - j * .16), ey - ry * (.48 + j * .12), S * .011), (ex + s * rx * (1.36 - j * .1), ey - ry * (.58 + j * .2), S * .004)], LASH)
                stroke(curve((ex - s * rx * .7, ey + ry * .86), (ex, ey + ry * 1.04), (ex + s * rx * .75, ey + ry * .78), (S * .003, S * .005)), INK, .7)
            else:
                stroke(curve((ex - s * rx * 1.05, ey + ry * .05), (ex, ey + ry * .5), (ex + s * rx * 1.15, ey - ry * .02), (S * .01, S * .014)), LASH)
            bx, by = gx(s * 3.4, ox), gy(FACE['arch'][0], oy)
            stroke(curve((bx - s * S * .115, by + S * .004), (bx + s * S * .0, by - S * FACE['arch'][1]), (bx + s * S * .125, by + S * .014), (S * FACE['brow'][0], S * FACE['brow'][1])), BROW)
        nx, ny = gx(0, ox), gy(29.9, oy)
        ell(nx + S * .012, ny, S * .018, S * .03, hexf(SKIN_SH), .6); stroke([(nx + S * .004, ny + S * .02, S * .004), (nx + S * .02, ny + S * .028, S * .003)], INK, .55)
        mx, my = gx(0, ox), gy(27.7, oy); mw, mh = S * FACE['mouth'], S * (FACE['mouth'] * .7 if not talk else FACE['mouth'])
        inside = lambda x, y, my=my, mh=mh: (y - my) > -mh * .25
        ell(mx, my, mw, mh, FACE['lip'], 1, inside)
        ell(mx, my + mh * .55, mw * .6, mh * .45, FACE['tongue'], 1, inside)
        ell(mx, my - mh * .05, mw * .78, mh * .2, (1, .97, .94), .95, inside)
        stroke(curve((mx - mw * 1.05, my - mh * .32), (mx, my - mh * .12), (mx + mw * 1.05, my - mh * .32), (S * .005, S * .005)), INK, .8)
    img = bpy.data.images.new('face', W, W, alpha=True); img.pixels = px
    img.filepath_raw = path; img.file_format = 'PNG'; img.save(); img.pack(); return img
face_img = paint_face(os.path.join(tempfile.mkdtemp(), 'nasser_face.png'))

# ---------------------------------------------------------------- the dishdasha: body with a raised collar, a smooth flared hem
hood = None
if AISHA:
    # the shayla: a hood round the head that leaves the face open and wraps under the chin, a cowl over the shoulders, one end hanging
    bm = sphere_bm((0, 0, HEAD_Z + .3), HEAD_R + 1.0, (1.05, 1.0, 1.03), 56, 28)
    def keep_hood(f):
        c = f.calc_center_median(); a = math.atan2(c.x, -c.y)
        if c.z < 23.4: return False
        return not (abs(a) < R(70) and 25.2 < c.z < 36.0 + 1.2 * math.cos(a))
    bmesh.ops.delete(bm, geom=[f for f in bm.faces if not keep_hood(f)], context='FACES')
    hood = new_obj('Hood', bm, SHAYLA, colfn=lambda co: SHAYLA_SH if co.z < 25 else SHAYLA)
    sol = hood.modifiers.new('sol', 'SOLIDIFY'); sol.thickness = .45; sol.offset = 1
    bpy.context.view_layer.objects.active = hood; bpy.ops.object.modifier_apply(modifier='sol')
    hdots = []
    for i in range(14):   # a ring of pale dots round the back of the hood
        a = R(80 + i * 200 / 13); rr = HEAD_R + 1.5
        nrm = Vector((math.sin(a), -math.cos(a), 0))
        m = Matrix.Translation((math.sin(a) * (rr - .3) * 1.05, -math.cos(a) * (rr - .3), 33.0)) @ nrm.to_track_quat('Z', 'Y').to_matrix().to_4x4() @ Matrix.Diagonal((.5, .5, .14, 1))
        b = bmesh.new(); bmesh.ops.create_uvsphere(b, u_segments=dseg(10), v_segments=dseg(5, 3), radius=1, matrix=m); hdots.append(new_obj('hdot', b, SDOT))
    hood = join([hood] + hdots, 'Hood')
    cowl_p = [(19.6, 9.15), (20.2, 9.35), (21.6, 9.0), (23.4, 7.7), (25.0, 6.3), (26.2, 5.5)]
    cowl = new_obj('cowl', lathe(cowl_p, seg=36, sx=1.06, sy=.95), SHAYLA, subsurf=1, colfn=lambda co: SHAYLA_SH if co.z < 20.2 else SHAYLA)
    cdots = []
    for row, (z, n, rr, off) in enumerate(((20.9, 12, 9.2, 0), (23.0, 10, 7.95, .5))):   # pale dots printed on the cloth, flat
        for i in range(n):
            a = (i + off) / n * 2 * math.pi; nrm = Vector((math.cos(a), math.sin(a), .5)).normalized()
            m = Matrix.Translation((math.cos(a) * rr * 1.06, math.sin(a) * rr * .95, z)) @ nrm.to_track_quat('Z', 'Y').to_matrix().to_4x4() @ Matrix.Diagonal((.55, .55, .14, 1))
            b = bmesh.new(); bmesh.ops.create_uvsphere(b, u_segments=dseg(10), v_segments=dseg(5, 3), radius=1, matrix=m); cdots.append(new_obj('cdot', b, SDOT))
    end = new_obj('end', tube([(-5.4, -7.6, 21.0), (-5.8, -8.2, 17.0), (-5.6, -8.0, 12.4)], [1.6, 1.5, 1.2], seg=12), SHAYLA_SH, subsurf=1)
    collar = join([cowl, end] + cdots, 'Collar')
    # the dress: long and flaring, an embroidered band at the hem and a stripe down the front
    def dress_col(co):
        if co.z < 5.4: return EMB
        if co.z < 6.0: return EMB2
        if co.y < 0 and abs(co.x) < 1.25 and co.z > 13.0: return EMB
        return DRESS_SH if co.z < 6.5 else DRESS
    dress_p = [(3.6, 9.15), (3.9, 9.4), (6.2, 8.9), (9.0, 8.1), (12.0, 7.55), (15.0, 7.2), (18.0, 7.35), (20.6, 7.3), (21.9, 6.7), (22.9, 5.6), (23.7, 4.3), (24.2, 3.4)]
    robe = new_obj('Robe', lathe(dress_p, seg=40, sx=1.06, sy=.9, close_bot=True), DRESS, subsurf=1, colfn=dress_col)
    neck = new_obj('Neck', lathe([(23.4, 2.75), (26.6, 2.6)], seg=20), SKIN)
    arms = []
    for s in (-1, 1):
        sh, el, wr = Vector((s * (SH_X - .6), 0, SH_Z - .2)), Vector((s * (SH_X + 2.6), -.3, 17.4)), Vector((s * (SH_X + 4.0), -.9, 13.0))
        dn = (wr - el).normalized()
        arms.append(new_obj('sleeve', tube([sh, sh.lerp(el, .5), el, el.lerp(wr, .6), wr], [2.6, 2.5, 2.4, 2.5, 2.75], seg=16, cap_start=True, cap_end=False), DRESS, subsurf=1))
        arms.append(new_obj('cuff', tube([wr - dn * .8, wr + dn * .05], [2.8, 2.8], seg=16, cap_start=False, cap_end=False), EMB))
        arms.append(new_obj('hand', sphere_bm(tuple(wr + dn * 1.55), 1.9, (1, .86, 1.12), 20, 10), SKIN))
    sleeves = join(arms, 'Arms')
    # orange sirwal at the ankles, and slippers
    legs = [new_obj('sirwal', tube([(s * HIP_X, -.1, 5.4), (s * HIP_X, -.2, 1.6)], [2.45, 2.3], seg=14, cap_start=False), SIRWAL, subsurf=1) for s in (-1, 1)]
    legs += [new_obj('slipper', rbox_bm((s * HIP_X, -1.0, .9), (4.0, 7.0, 1.6), .55), SLIPPER) for s in (-1, 1)]
    feet = join(legs, 'Feet')
elif TUNIC:
    tun_profile = [(7.0, 8.2), (7.3, 8.35), (9.5, 7.9), (11.5, 7.5), (14.5, 7.2), (18.0, 7.35), (20.6, 7.3), (21.9, 6.7), (22.9, 5.6), (23.7, 4.3), (24.2, 3.4)]
    robe = new_obj('Robe', lathe(tun_profile, seg=36, sx=1.06, sy=.9, close_bot=True), TUN, subsurf=1, colfn=lambda co: TUN_SH if co.z < 7.9 else TUN)
    belt = new_obj('belt', lathe([(11.7, 7.75), (12.1, 7.85), (13.5, 7.75), (13.9, 7.6)], seg=36, sx=1.06, sy=.9), BELT, subsurf=1)
    buckle = new_obj('buckle', rbox_bm((0, -7.2, 12.8), (2.8, .8, 2.2), .25), BUCKLE)
    # the scarf round the neck, with an end hanging down the chest
    scarf = new_obj('scarf', lathe([(23.0, 4.6), (23.8, 5.0), (25.0, 4.5), (25.6, 3.6)], seg=28, sx=1.05, sy=.95), SCARF, subsurf=1)
    tail = new_obj('tail', rbox_bm((2.6, -4.6, 20.6), (2.6, .9, 6.0), .3), SCARF_SH)
    pack = new_obj('pack', rbox_bm((0, 7.4, 17.2), (10.2, 4.6, 10.4), .9), PACK, colfn=lambda co: PACK_SH if co.z > 20.8 else PACK)
    flap = new_obj('flap', rbox_bm((0, 10.0, 19.4), (8.6, .8, 5.0), .3), PACK_SH)
    straps = [new_obj('strap', tube([(s * 3.8, 5.6, 23.0), (s * 4.6, -2.0, 24.1), (s * 4.8, -6.4, 19.0), (s * 4.6, -6.6, 15.0)], [.55, .55, .55, .5], seg=8), PACK_SH) for s in (-1, 1)]
    collar = join([scarf, tail, belt, buckle, pack, flap] + straps, 'Collar')
    neck = new_obj('Neck', lathe([(23.4, 2.9), (26.6, 2.75)], seg=20), SKIN)
    arms = []
    for s in (-1, 1):
        sh, el, wr = Vector((s * (SH_X - .6), 0, SH_Z - .2)), Vector((s * (SH_X + 2.6), -.3, 17.4)), Vector((s * (SH_X + 4.0), -.9, 13.0))
        dn = (wr - el).normalized()
        arms.append(new_obj('sleeve', tube([sh, sh.lerp(el, .5), el, el.lerp(wr, .6), wr], [2.7, 2.55, 2.4, 2.3, 2.35], seg=16, cap_start=True, cap_end=True), TUN, subsurf=1))
        arms.append(new_obj('cuff', tube([wr - dn * .9, wr + dn * .1], [2.45, 2.45], seg=16, cap_start=False, cap_end=False), TUN_SH))
        arms.append(new_obj('hand', sphere_bm(tuple(wr + dn * 1.7), 2.05, (1, .86, 1.12), 20, 10), SKIN))
    sleeves = join(arms, 'Arms')
    # trousers and boots below the tunic
    legs = [new_obj('leg', tube([(s * HIP_X, 0, 10.0), (s * HIP_X, 0, 6.0), (s * HIP_X, -.2, 3.0)], [2.55, 2.35, 2.25], seg=14), PANTS, subsurf=1) for s in (-1, 1)]
    legs += [new_obj('boot', rbox_bm((s * HIP_X, -1.0, 1.15), (4.4, 7.0, 2.3), .7), BOOT) for s in (-1, 1)]
    legs += [new_obj('shaft', tube([(s * HIP_X, -.2, 1.8), (s * HIP_X, -.2, 4.4)], [2.5, 2.5], seg=14), BOOT) for s in (-1, 1)]
    feet = join(legs, 'Feet')
else:
    robe_profile = [(2.6, 8.7), (2.9, 8.95), (5.5, 8.5), (8.5, 7.9), (11.0, 7.45), (14.5, 7.2), (18.0, 7.35), (20.6, 7.3), (21.9, 6.7), (22.9, 5.6), (23.7, 4.3), (24.2, 3.4)]
    robe = new_obj('Robe', lathe(robe_profile, seg=36, sx=1.06, sy=.9, close_bot=True), ROBE, subsurf=1, colfn=lambda co: ROBE_SH if co.z < 3.6 else ROBE)
    collar = new_obj('Collar', lathe([(23.9, 3.55), (24.6, 3.5), (25.0, 3.3), (24.7, 3.0)], seg=28, sx=1.02, sy=.96), COLLAR, subsurf=1)
    neck = new_obj('Neck', lathe([(23.4, 2.9), (26.6, 2.75)], seg=20), SKIN)
    arms = []
    for s in (-1, 1):
        sh, el, wr = Vector((s * (SH_X - .6), 0, SH_Z - .2)), Vector((s * (SH_X + 2.6), -.3, 17.4)), Vector((s * (SH_X + 4.0), -.9, 13.0))
        arms.append(new_obj('sleeve', tube([sh, sh.lerp(el, .5), el, el.lerp(wr, .6), wr], [2.9, 2.85, 2.7, 2.75, 3.05], seg=18, cap_start=True, cap_end=False), ROBE, subsurf=1))
        dn = (wr - el).normalized()
        arms.append(new_obj('cuff', tube([wr - dn * .6, wr + dn * .05], [2.95, 2.95], seg=18, cap_start=False, cap_end=False), ROBE_SH))
        arms.append(new_obj('hand', sphere_bm(tuple(wr + dn * 1.6), 2.05, (1, .86, 1.12), 20, 10), SKIN))
    sleeves = join(arms, 'Arms')
    feet = [new_obj('sandal', rbox_bm((s * HIP_X, -1.0, .92), (4.2, 7.2, 1.3), .4), SANDAL) for s in (-1, 1)]
    feet += [new_obj('toe', sphere_bm((s * HIP_X, -2.6, 1.85), 1.7, (1.05, 1.3, .55), 16, 8), SKIN) for s in (-1, 1)]
    feet = join(feet, 'Feet')

kumma = furakha = None
if not TUNIC and not AISHA:
    # ---------------------------------------------------------------- kumma: band, white crown, rows of raised dots, a soft top
    kumma = new_obj('Kumma', lathe([(35.0, 8.98), (35.3, 9.08), (37.4, 9.06), (37.6, 8.92), (41.4, 8.62), (41.9, 8.2), (42.2, 6.0), (42.35, 0.05)], seg=40, sx=1.0, sy=.97), KUMMA,
        colfn=lambda co: BAND if co.z < 37.55 else KUMMA)
    dots = []
    for row, (z, n, off) in enumerate(((38.8, 13, 0), (40.5, 13, .5))):
        for i in range(n):
            a = (i + off) / n * 2 * math.pi; rr = 8.95 - row * .25
            dots.append(new_obj('dot', sphere_bm((math.cos(a) * rr, math.sin(a) * rr * .97, z), .6, (1, 1, 1), 10, 5), DOT))
    for i in range(9):
        a = i / 9 * 2 * math.pi; dots.append(new_obj('dot', sphere_bm((math.cos(a) * 4.6, math.sin(a) * 4.5, 42.3), .55, (1, 1, .45), 10, 5), DOT))
    kumma = join([kumma] + dots, 'Kumma')

    # ---------------------------------------------------------------- furakha: a cord and a teardrop tassel
    furakha = join([new_obj('cord', tube([(0, -6.75, 23.0), (0, -7.1, 20.0), (0, -7.25, 17.6)], [.32, .3, .3], seg=10), TASSEL),
                    new_obj('drop', lathe([(17.8, .4), (16.9, .95), (15.9, 1.2), (15.0, .95), (14.6, .35), (14.5, .05)], seg=16, center=(0, -7.35)), TASSEL, subsurf=1)], 'Furakha')

beard = massar = cane = None
if WHO == "man":
    # beard: a smooth band laid over the jaw from ear to ear, below the mouth and thick at the chin, and a moustache above the mouth
    def ztop(d): return 26.55 + 1.9 * min(1, max(0, (d - 14) / 18)) - .9 * max(0, (d - 60) / 40)
    def zbot(d): return 21.4 + 4.0 * (d / 100) ** 1.6
    NU, NV = dseg(32, 12), dseg(8, 4); bm = bmesh.new(); grid = []
    for i in range(NU + 1):
        d = -100 + 200 * i / NU; a = R(d); row = []
        for j in range(NV + 1):
            z = zbot(abs(d)) + (ztop(abs(d)) - zbot(abs(d))) * j / NV
            q = max(-1, min(1, (z - HEAD_Z) / (HEAD_R * .98))); rh = HEAD_R * math.sqrt(max(.06, 1 - q * q)) + .3 + .9 * (1 - j / NV) * math.cos(a) ** 2
            row.append(bm.verts.new((math.sin(a) * rh * 1.02, -math.cos(a) * rh * .96, z)))
        grid.append(row)
    for i in range(NU):
        for j in range(NV): bm.faces.new((grid[i][j], grid[i + 1][j], grid[i + 1][j + 1], grid[i][j + 1]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    beard = new_obj('Beard', bm, BEARD)
    sol = beard.modifiers.new('sol', 'SOLIDIFY'); sol.thickness = .7; sol.offset = -1
    bpy.context.view_layer.objects.active = beard; bpy.ops.object.modifier_apply(modifier='sol')
    sub = beard.modifiers.new('sub', 'SUBSURF'); sub.levels = 1; bpy.ops.object.modifier_apply(modifier='sub')
    tash = new_obj('tash', tube([(-2.3, -7.75, 28.5), (-1.0, -8.4, 29.15), (0, -8.5, 29.25), (1.0, -8.4, 29.15), (2.3, -7.75, 28.5)], [.38, .58, .52, .58, .38], seg=10), BEARD, subsurf=1)
    beard = join([beard, tash], 'Beard')
if MAN:
    # the massar: a wound turban, two bands of its pattern, and the end tucked at the back with a pale fringe
    mp = [(33.6, 9.3), (34.2, 9.75), (36.4, 10.05), (38.6, 9.85), (40.3, 9.1), (41.4, 7.7), (42.1, 5.0), (42.4, .1)]
    def mr(z):
        for (z0, r0), (z1, r1) in zip(mp, mp[1:]):
            if z0 <= z <= z1: return r0 + (r1 - r0) * (z - z0) / (z1 - z0)
        return mp[-1][1]
    massar = [new_obj('massar', lathe(mp, seg=40, sx=1.0, sy=.97), MAS0, subsurf=1)]
    for z in (35.3, 37.9):
        r = mr(z) + .12; massar.append(new_obj('mband', lathe([(z - .5, r), (z - .3, r + .1), (z + .3, r + .1), (z + .5, r)], seg=40, sx=1.0, sy=.97), MAS1))
    massar.append(new_obj('mfold', tube([(-8.6, -4.0, 34.4), (-4.0, -9.2, 37.4), (2.0, -9.4, 40.0), (6.6, -5.6, 41.4)], [.75, .85, .85, .7], seg=10), MAS0, subsurf=1))   # a fold across the front
    massar.append(new_obj('mend', rbox_bm((5.6, 7.4, 33.4), (3.2, 1.1, 4.6), .4), MAS0))
    massar.append(new_obj('mfringe', rbox_bm((5.6, 7.5, 30.8), (3.3, 1.2, 1.0), .3), MAS2))
    massar = join(massar, 'Massar')
if WHO in ("man", "woman"):
    # a stick in the right hand, down to the ground (shown only for those who walk with one)
    hx, hy = -(SH_X + 5.2), -2.6
    cane = new_obj('Cane', tube([(hx, hy, 14.6), (hx, hy - .2, 7.0), (hx, hy - .3, .15)], [.55, .55, .5], seg=10), CANE)

# ---------------------------------------------------------------- the skeleton
bpy.ops.object.armature_add(enter_editmode=True); arm = bpy.context.object; arm.name = 'Rig'; arm.data.name = 'Rig'
eb = arm.data.edit_bones; eb.remove(eb[0])
def bone(name, h, t, parent=None, deform=True):
    b = eb.new(name); b.head = h; b.tail = t; b.use_deform = deform
    if parent: b.parent = eb[parent]
bone('root', (0, 0, 0), (0, 1.5, 0), deform=False)
bone('hips', (0, 0, HIP_Z), (0, 0, 15), 'root'); bone('chest', (0, 0, 15), (0, 0, NECK_Z - .8), 'hips')
bone('neck', (0, 0, NECK_Z - .8), (0, 0, 26.5), 'chest'); bone('head', (0, 0, 26.5), (0, 0, 42.5), 'neck')
bone('furakha', (0, -6.75, 23.0), (0, -7.3, 14.6), 'chest')
for s, side in ((-1, 'R'), (1, 'L')):
    bone(f'upperarm.{side}', (s * (SH_X - .6), 0, SH_Z - .2), (s * (SH_X + 2.6), -.3, 17.4), 'chest')
    bone(f'forearm.{side}', (s * (SH_X + 2.6), -.3, 17.4), (s * (SH_X + 4.0), -.9, 13.0), f'upperarm.{side}')
    bone(f'hand.{side}', (s * (SH_X + 4.0), -.9, 13.0), (s * (SH_X + 4.6), -1.3, 9.8), f'forearm.{side}')
    bone(f'thigh.{side}', (s * HIP_X, 0, HIP_Z - .5), (s * HIP_X, 0, 5.2), 'hips')
    bone(f'shin.{side}', (s * HIP_X, 0, 5.2), (s * HIP_X, -.2, 1.4), f'thigh.{side}')
    bone(f'foot.{side}', (s * HIP_X, -.2, 1.4), (s * HIP_X, -4.4, .6), f'shin.{side}')
for k, (dx, dy) in {'F': (0, -1), 'B': (0, 1), 'L': (1, 0), 'R': (-1, 0)}.items():
    bone(f'skirt{k}1', (dx * 6.8, dy * 6.0, 11.0), (dx * 7.6, dy * 6.8, 7.0), 'hips')
    bone(f'skirt{k}2', (dx * 7.6, dy * 6.8, 7.0), (dx * 8.6, dy * 7.8, 2.8), f'skirt{k}1')
bpy.ops.object.mode_set(mode='OBJECT')
BONES = {b.name: (arm.matrix_world @ b.head_local, arm.matrix_world @ b.tail_local) for b in arm.data.bones}

# ---------------------------------------------------------------- weights from the geometry, at most four bones per vertex
def seg_dist(p, a, b):
    ab = b - a; t = max(0, min(1, (p - a).dot(ab) / max(ab.length_squared, 1e-9))); return (p - (a + ab * t)).length, t
def weigh(ob, rule):
    groups = {n: ob.vertex_groups.new(name=n) for n in BONES if n != 'root'}
    for v in ob.data.vertices:
        top = sorted(((w, n) for n, w in rule(v.co).items() if w > .001), reverse=True)[:4]; tot = sum(w for w, n in top) or 1
        for w, n in top: groups[n].add([v.index], w / tot, 'REPLACE')
def robe_rule(p):
    x, y, z = p; ax = abs(x); side = 'L' if x > 0 else 'R'
    if z > 23.4: return {'chest': .6, 'neck': .4}
    if z > 15: k = min(1, (z - 15) / 5); return {'chest': .4 + .6 * k, 'hips': .6 - .6 * k}
    if z > HIP_Z: return {'hips': 1}
    ang = math.atan2(y, x); h = max(0, min(1, (HIP_Z - z) / (HIP_Z - (7.0 if TUNIC else 3.6 if AISHA else 2.6))))
    dirs = {'L': 0, 'F': -math.pi / 2, 'R': math.pi, 'B': math.pi / 2}
    ws = {k: max(0, math.cos(ang - a)) ** 2 for k, a in dirs.items()}; tot = sum(ws.values()) or 1; out = {}
    for k, w in ws.items():
        w /= tot; out[f'skirt{k}1'] = w * ((1 - h) * .7 + h * .25); out[f'skirt{k}2'] = w * h * .75
    out[f'thigh.{side}'] = .25 * h * min(1, ax / 4); out['hips'] = max(0, 1 - sum(out.values())); return out
def arm_rule(p):
    side = 'L' if p.x > 0 else 'R'; a, b = BONES[f'upperarm.{side}']; c = BONES[f'forearm.{side}'][1]
    d1, t1 = seg_dist(p, a, b); d2, t2 = seg_dist(p, b, c); dh = (p - c).length
    if dh < 2.6 and d2 > 1.0 or (p - c).dot(c - b) > 0: return {f'hand.{side}': 1}
    if d2 < d1: return {f'forearm.{side}': .8, f'upperarm.{side}': .2} if t2 < .15 else {f'forearm.{side}': 1}
    return {f'upperarm.{side}': .65, 'chest': .35} if t1 < .12 else {f'upperarm.{side}': 1}
def leg_rule(p):
    side = 'L' if p.x > 0 else 'R'
    if p.z < 1.6 or (p.z < 2.4 and p.y < -2): return {f'foot.{side}': 1}
    if p.z < 5.2: return {f'shin.{side}': 1}
    if p.z < 6.4: return {f'shin.{side}': .5, f'thigh.{side}': .5}
    return {f'thigh.{side}': 1} if p.z < 9.4 else {f'thigh.{side}': .7, 'hips': .3}
weigh(robe, robe_rule); weigh(sleeves, arm_rule)
weigh(feet, leg_rule if TUNIC or AISHA else (lambda p: {f'foot.{"L" if p.x > 0 else "R"}': 1}))
weigh(collar, (lambda p: {'chest': 1} if p.z < 22.6 or p.y > 4 else {'chest': .7, 'neck': .3}) if TUNIC else (lambda p: {'neck': .6, 'head': .4} if p.z > 25.2 else {'chest': .6, 'neck': .4} if p.z > 23.4 else {'chest': 1}) if AISHA else (lambda p: {'chest': .7, 'neck': .3})); weigh(neck, lambda p: {'neck': 1} if p.z > 24.6 else {'neck': .5, 'chest': .5})
for ob in (head, hair, face) + tuple(o for o in (kumma, hood, beard, massar) if o): weigh(ob, lambda p: {'head': 1})
if cane: weigh(cane, lambda p: {'hand.R': 1})
if furakha: weigh(furakha, lambda p: {'furakha': 1})
PARTS = [o for o in (robe, collar, neck, sleeves, feet, head, hair, face, kumma, furakha, hood, beard, massar, cane) if o]
# grown-ups: lengthen everything below the neck (bones too), keeping the head as it is
if STRETCH != 1:
    sz = lambda z: z * STRETCH if z < NECK_Z else z + NECK_Z * (STRETCH - 1)
    for ob in PARTS:
        for v in ob.data.vertices: v.co.z = sz(v.co.z)
    bpy.context.view_layer.objects.active = arm; bpy.ops.object.mode_set(mode='EDIT')
    for b in arm.data.edit_bones: b.head.z, b.tail.z = sz(b.head.z), sz(b.tail.z)
    bpy.ops.object.mode_set(mode='OBJECT')
# tinted builds: regroup every piece by its part, one mesh per part (the face keeps its own)
if TINT:
    groups = {}
    for ob in PARTS:
        if ob is face: continue
        ids = sorted({a.value for a in ob.data.attributes['tg'].data})
        for gid in ids:
            dup = ob.copy(); dup.data = ob.data.copy(); scn.collection.objects.link(dup)
            bm = bmesh.new(); bm.from_mesh(dup.data); lay = bm.faces.layers.int.get('tg')
            bmesh.ops.delete(bm, geom=[f for f in bm.faces if f[lay] != gid], context='FACES'); bm.to_mesh(dup.data); bm.free()
            groups.setdefault(gid, []).append(dup)
        bpy.data.objects.remove(ob)
    PARTS = [join(v, 'T_' + TGN[g]) for g, v in groups.items()] + [face]
for ob in PARTS:
    ob.parent = arm; mod = ob.modifiers.new('rig', 'ARMATURE'); mod.object = arm

# ---------------------------------------------------------------- materials: vertex colours for everything, the painted picture for the face
mat = bpy.data.materials.new('NasserMat'); nt = mat.node_tree
bsdf = nt.nodes['Principled BSDF']; ca = nt.nodes.new('ShaderNodeVertexColor'); ca.layer_name = 'Col'
nt.links.new(ca.outputs['Color'], bsdf.inputs['Base Color']); bsdf.inputs['Roughness'].default_value = .8
fmat = bpy.data.materials.new('NasserFace'); fn = fmat.node_tree; fb = fn.nodes['Principled BSDF']
tx = fn.nodes.new('ShaderNodeTexImage'); tx.image = face_img; tx.interpolation = 'Linear'
fn.links.new(tx.outputs['Color'], fb.inputs['Base Color']); fn.links.new(tx.outputs['Alpha'], fb.inputs['Alpha']); fb.inputs['Roughness'].default_value = .8
try: fmat.surface_render_method = 'BLENDED'
except Exception: pass
for ob in PARTS:
    ob.data.materials.clear(); ob.data.materials.append(fmat if ob is face else mat)

# ---------------------------------------------------------------- animation: idle (breathing) and a looping walk
arm.animation_data_create(); pb = arm.pose.bones
for b in pb: b.rotation_mode = 'XYZ'
def key(name, frames, fn):
    act = bpy.data.actions.new(name); arm.animation_data.action = act
    for f in frames:
        for b in pb: b.location = (0, 0, 0); b.rotation_euler = (0, 0, 0)
        fn(f)
        for b in pb:
            if b.name.startswith(('skirt', 'furakha')): continue      # left to the game's springs
            b.keyframe_insert('location', frame=f); b.keyframe_insert('rotation_euler', frame=f)
    act.use_fake_user = True; return act
def idle(f):
    k = math.sin(f / 48 * 2 * math.pi)
    pb['chest'].rotation_euler.x = R(1.2) * k; pb['hips'].location.y = .12 * k
    pb['head'].rotation_euler.x = R(-1.5) * k; pb['head'].rotation_euler.z = R(2.5) * math.sin(f / 48 * 2 * math.pi + 1)
    for side, s in (('L', 1), ('R', -1)): pb[f'upperarm.{side}'].rotation_euler.y = R(2) * k * s
def walk(f):
    p = f / 24 * 2 * math.pi; sw = math.sin(p)
    pb['hips'].location.y = abs(math.sin(p)) * .9; pb['hips'].rotation_euler.y = R(5) * sw
    pb['chest'].rotation_euler.y = -R(7) * sw; pb['chest'].rotation_euler.x = R(4); pb['head'].rotation_euler.y = R(4) * sw
    for side, s in (('L', 1), ('R', -1)):
        ph = sw * s
        pb[f'thigh.{side}'].rotation_euler.x = R(26) * ph; pb[f'shin.{side}'].rotation_euler.x = -R(30) * max(0, math.cos(p) * s)
        pb[f'upperarm.{side}'].rotation_euler.x = -R(24) * ph; pb[f'forearm.{side}'].rotation_euler.x = -R(12) - R(10) * max(0, -ph)
acts = [key('idle', range(0, 49, 6), idle), key('walk', range(0, 25, 2), walk)]
for act in acts:
    tr = arm.animation_data.nla_tracks.new(); tr.name = act.name; tr.strips.new(act.name, 0, act)
arm.animation_data.action = None

# ---------------------------------------------------------------- export, stats, previews
os.makedirs(os.path.dirname(os.path.abspath(OUT)), exist_ok=True)
names = {'Rig'} | {o.name for o in PARTS}
for ob in bpy.data.objects: ob.select_set(ob.name in names)
bpy.ops.export_scene.gltf(filepath=os.path.abspath(OUT), export_format='GLB', use_selection=True, export_vertex_color='ACTIVE', export_all_vertex_colors=False,
    export_animations=True, export_animation_mode='NLA_TRACKS', export_skins=True, export_yup=True, export_materials='EXPORT', export_image_format='AUTO')
# smaller file: weights and colours as bytes
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import glb_pack; glb_pack.pack(os.path.abspath(OUT))
tris = sum(len(p.vertices) - 2 for ob in PARTS for p in ob.data.polygons)
stats = {'ok': True, 'out': OUT, 'bytes': os.path.getsize(OUT), 'tris': tris, 'bones': len(arm.data.bones), 'parts': [o.name for o in PARTS], 'clips': [a.name for a in acts]}
if PREVIEW:
    os.makedirs(PREVIEW, exist_ok=True)
    if TINT:   # the previews show a sample villager: Rashid, and Mariam
        SAMPLE = {'robe': '#eef1f3', 'massar_hw0': '#2f5f8f', 'massar_hw1': '#e9c86a', 'massar_hw2': '#f3ead8', 'kumma_hw0': '#ffffff', 'kumma_hw1': '#c0392b', 'tassel': '#9aa6ae',
                  'skin': '#d9a67c', 'hair': '#2d241e', 'beard': '#3a2f28', 'dress': '#2f7d55', 'emb': '#d8443a', 'emb2': '#f6d36b', 'scarf': '#e0582f', 'dot': '#ffd27a', 'sirwal': '#d8443a'}
        for ob in PARTS:
            g = ob.name[2:] if ob.name.startswith('T_') else None
            if (g or '').startswith('massar_' if WHO == 'boy' else 'kumma_') or g == 'cane': ob.hide_render = True
            if g not in SAMPLE: continue
            t = lin(SAMPLE[g]); att = ob.data.color_attributes['Col']
            for d in att.data: c = d.color; d.color = (c[0] * t[0], c[1] * t[1], c[2] * t[2], 1)
    scn.render.engine = 'CYCLES'; scn.cycles.device = 'CPU'; scn.cycles.samples = 32; scn.cycles.use_denoising = False
    scn.render.resolution_x, scn.render.resolution_y = 420, 520; scn.view_settings.view_transform = 'Standard'
    sun = bpy.data.objects.new('sun', bpy.data.lights.new('sun', 'SUN')); sun.data.energy = 3.0; sun.rotation_euler = (R(50), 0, R(-30)); scn.collection.objects.link(sun)
    w = bpy.data.worlds.new('w'); scn.world = w; w.node_tree.nodes['Background'].inputs['Color'].default_value = (.55, .62, .7, 1); w.node_tree.nodes['Background'].inputs['Strength'].default_value = 1.0
    cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); scn.collection.objects.link(cam); scn.camera = cam; cam.data.lens = 60
    shots = []
    for name, ang in (('front', 0), ('three', -35), ('side', -90)):
        a = R(ang); d = 125; cam.location = (math.sin(a) * d, -math.cos(a) * d, 26); cam.rotation_euler = (R(90), 0, a)
        scn.render.filepath = os.path.join(PREVIEW, f'nasser_{name}.png'); bpy.ops.render.render(write_still=True); shots.append(scn.render.filepath)
    stats['previews'] = shots
if SAVE: bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(SAVE))
print('@@JSON@@' + json.dumps(stats))
