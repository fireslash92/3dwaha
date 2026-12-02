# ناصر، شخصية اللاعب، مبنيًا من الصورة المرجعية (docs/nasser-ref.png) بالكود في Blender 5.3:
#   blender -b --factory-startup --python-exit-code 1 -P tools/blender/nasser_hero.py -- --out assets/models/nasser_tunic.glb [--preview DIR] [--save x.blend]
# الارتفاع الكلي وموضع القدمين مثل النموذج السابق تمامًا: من باطن الحذاء (z=0) إلى أعلى خصلة (43.54)، والنِّسب مأخوذة من المرجع
# داخل هذا الارتفاع. الشعر كتل عريضة عند الجذور، منحنية ومتداخلة، تضيق إلى أطراف رفيعة، فوق كتلة شعر تملأ ما بينها.
# الوجه صورة مرسومة على قطعة أمام الرأس، في لوحة من أربع خانات (مفتوح، رمشة، كلام، كلام مع رمشة) تنقل اللعبة الصورة بينها.
# الهيكل بالأسماء التي تعرفها اللعبة (hips, chest, neck, head, upperarm/forearm/hand, thigh/shin/foot, skirt*, furakha لطرفَي الوشاح)
# وحركتا الوقوف والمشي. الوحدات وحدات اللعبة، والوجه نحو -Y، ويسار الشخصية +X.
import bpy, bmesh, math, sys, os, json, tempfile
from mathutils import Vector, Matrix

argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
arg = lambda k, d=None: argv[argv.index(k) + 1] if k in argv else d
OUT, PREVIEW, SAVE = arg("--out", "nasser_tunic.glb"), arg("--preview"), arg("--save")
R = math.radians

def srgb(c):
    if isinstance(c, str): c = tuple(int(c.lstrip('#')[i:i + 2], 16) / 255 for i in (0, 2, 4))
    return c
def lin(c):
    return tuple((v / 12.92 if v <= .04045 else ((v + .055) / 1.055) ** 2.4) for v in srgb(c)) + (1.0,)
def mixc(a, b, k):
    a, b = srgb(a), srgb(b); return tuple(x + (y - x) * k for x, y in zip(a, b))

# colours picked from the lit areas of the reference
HAIR, HAIR_LIT, HAIR_SH = '#6b4331', '#93604a', '#432719'
SKIN, SKIN_SH, EAR_IN = '#f7c8ad', '#e9ad91', '#e49c80'
TUN, TUN_SH, TUN_CUFF = '#5373b2', '#3b5592', '#6283c2'
SCARF, SCARF_SH = '#b44a40', '#8a3a33'
BELT, BUCKLE, BUCKLE_IN, STRAP = '#6f4332', '#f2c45e', '#c99a3a', '#674030'
PANTS, BOOT, BOOT_CUFF, SOLE = '#2f2421', '#86553f', '#9a6650', '#4a2e22'
PACK, PACK_SH, PACK_FLAP = '#7a4a33', '#55331f', '#8a5539'

bpy.ops.wm.read_factory_settings(use_empty=True)
scn = bpy.context.scene

# ---------------------------------------------------------------- proportions (from the reference at 0.0707 units per pixel)
HC = Vector((0, 0, 32.2)); HR = 7.3; HS = (1.0, .95, 1.0)           # the skull: chin at 24.9, crown at 39.5
EYE_Z, EYE_X = 29.85, 3.6
SH_X, SH_Z = 6.3, 21.2                                              # shoulder joints
HIP_X, HIP_Z = 2.75, 10.2
HEM_Z, BELT_Z, BOOT_TOP = 7.9, 13.4, 4.9
BODY_SY = .84                                                       # the body is a little flatter front to back

# ---------------------------------------------------------------- helpers: each piece its own mesh, coloured per vertex
def to_obj(name, bm, col, smooth=True, subsurf=0):
    """col: one colour, or a function of the vertex position, or a list of colours (one per vertex, in creation order)"""
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    ob = bpy.data.objects.new(name, me); scn.collection.objects.link(ob)
    for p in me.polygons: p.use_smooth = smooth
    att = me.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT')
    for v in me.vertices:
        c = col[v.index] if isinstance(col, list) else col(v.co) if callable(col) else col
        att.data[v.index].color = lin(c)
    if subsurf:
        m = ob.modifiers.new('sub', 'SUBSURF'); m.levels = m.render_levels = subsurf
        bpy.context.view_layer.objects.active = ob; bpy.ops.object.modifier_apply(modifier='sub')
    return ob

def lathe(profile, seg=32, sx=1.0, sy=1.0, close_top=False, close_bot=False, center=(0, 0)):
    bm = bmesh.new(); rings = []
    for z, r in profile:
        rings.append([bm.verts.new((center[0] + math.cos(a) * r * sx, center[1] + math.sin(a) * r * sy, z)) for a in [i / seg * 2 * math.pi for i in range(seg)]])
    for a, b in zip(rings, rings[1:]):
        for i in range(seg): bm.faces.new((a[i], a[(i + 1) % seg], b[(i + 1) % seg], b[i]))
    if close_bot: bm.faces.new(list(reversed(rings[0])))
    if close_top: bm.faces.new(rings[-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); return bm

def tube(points, radii, seg=16, cap_start=True, cap_end=True, flat=1.0, up=None):
    """a tube along a polyline; flat < 1 squashes the section along `up` (a strap, a scarf tail)"""
    bm = bmesh.new(); rings = []; pts = [Vector(p) for p in points]
    for i, (p, r) in enumerate(zip(pts, radii)):
        d = (pts[min(i + 1, len(pts) - 1)] - pts[max(i - 1, 0)]).normalized()
        u = (Vector(up) - d * Vector(up).dot(d)).normalized() if up else d.orthogonal().normalized(); v = d.cross(u)
        rings.append([bm.verts.new(p + (u * math.cos(a) * flat + v * math.sin(a)) * r) for a in [k / seg * 2 * math.pi for k in range(seg)]])
    for a, b in zip(rings, rings[1:]):
        for k in range(seg): bm.faces.new((a[k], a[(k + 1) % seg], b[(k + 1) % seg], b[k]))
    if cap_start: bm.faces.new(list(reversed(rings[0])))
    if cap_end: bm.faces.new(rings[-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); return bm

def sphere_bm(c, r, s=(1, 1, 1), u=32, v=16):
    bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=u, v_segments=v, radius=r, matrix=Matrix.Translation(c) @ Matrix.Diagonal((*s, 1))); return bm

def rbox_bm(c, s, bevel=.35, segs=2):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1, matrix=Matrix.Translation(c) @ Matrix.Diagonal((*s, 1)))
    bmesh.ops.bevel(bm, geom=bm.edges[:] + bm.verts[:], offset=bevel, segments=segs, affect='EDGES'); return bm

def join(obs, name):
    obs = [o for o in obs if o]
    bpy.ops.object.select_all(action='DESELECT')
    for o in obs: o.select_set(True)
    bpy.context.view_layer.objects.active = obs[0]; bpy.ops.object.join(); obs[0].name = name; obs[0].data.name = name; return obs[0]

def head_push(p, gap=.35):
    """keep a point outside the skull (and the face on it) by at least `gap`: hair never cuts through the eyes"""
    q = p - HC; k = Vector((q.x / HS[0], q.y / HS[1], q.z / HS[2])).length
    if k < HR + gap and k > 1e-6: return HC + q * ((HR + gap) / k)
    return p

# ---------------------------------------------------------------- head, ears, nose
def fedge(x):
    """z of the fringe's lower edge across the forehead (his right is -x): it dips to a point under each lock tip"""
    tips = ((-5.2, 33.3), (-2.6, 33.9), (-.2, 33.1), (2.4, 34.0), (4.8, 33.6))
    return min(z + .55 * ((x - tx) / 1.25) ** 2 for tx, z in tips)
def head_col(co):
    if co.z < 25.6: return SKIN_SH
    if co.y < -3:   # a short soft shadow just under the fringe, following its points
        d = fedge(co.x) - co.z
        if -.3 < d < 1.6: return mixc(SKIN, mixc(SKIN_SH, '#c98a72', .5), (1 - max(0, d) / 1.6) ** 1.3)
    return SKIN
head = to_obj('head', sphere_bm(HC, HR, HS, 72, 36), head_col)
EAR_X, EAR_Y, EAR_Z = 7.12, .35, 28.7   # the head's side is at 7.3 here: the ear sits on it, close in
def ear_col(co):
    s = 1 if co.x > 0 else -1; d = co - Vector((s * EAR_X, EAR_Y, EAR_Z)); r = math.sqrt(d.y ** 2 / 1.1 + d.z ** 2 / 2.2)
    return mixc(SKIN, EAR_IN, .75 * max(0, 1 - r)) if s * d.x > .2 else SKIN        # a soft hollow, darkest at its centre
ears = []
for s in (-1, 1):
    ears.append(to_obj('ear', sphere_bm((s * EAR_X, EAR_Y, EAR_Z), 1.85, (.36, .72, 1.0), 20, 12), ear_col))
    # the rim: a rolled edge round the back, top and front of the ear, open at the lobe
    rim = [Vector((s * (EAR_X + .3), EAR_Y + 1.25 * math.sin(R(t)), EAR_Z + 1.72 * math.cos(R(t)))) for t in range(-150, 160, 20)]
    ears.append(to_obj('rim', tube(rim, [.18] + [.28] * (len(rim) - 2) + [.18], seg=8), mixc(SKIN, SKIN_SH, .45), subsurf=1))   # a touch darker: the rim catches the light
nose = to_obj('nose', sphere_bm((0, -6.0, 28.05), .42, (1, .62, .78), 12, 8), SKIN)
neck = to_obj('neck', lathe([(21.6, 2.55), (25.6, 2.45)], seg=20), SKIN_SH)

# ---------------------------------------------------------------- the face: a cap just in front of the skull, its picture painted below
FACE_R = HR + .12
bm = sphere_bm(HC, FACE_R, HS, 48, 24)
bmesh.ops.delete(bm, geom=[f for f in bm.faces if not (f.calc_center_median().y < -2.4 and 24.9 < f.calc_center_median().z < 36.2 and abs(f.calc_center_median().x) < 6.75)], context='FACES')
face = to_obj('Face', bm, SKIN)
FX, FZ0, FZ1 = 6.8, 24.8, 36.4
uv = face.data.uv_layers.new(name='UVMap')
for poly in face.data.polygons:
    for li in poly.loop_indices:
        co = face.data.vertices[face.data.loops[li].vertex_index].co
        uv.data[li].uv = (((co.x + FX) / (2 * FX)) * .5, .5 + ((co.z - FZ0) / (FZ1 - FZ0)) * .5)

def paint_face(path, S=512):
    """four faces in a 2x2 sheet; drawn in face coordinates (x across, z up) into Blender's own image buffer"""
    W = S * 2; px = [0.0] * (W * W * 4)
    def put(x, y, c, a):
        if 0 <= x < W and 0 <= y < W:
            i = ((W - 1 - y) * W + x) * 4; k = a + px[i + 3] * (1 - a)
            if k <= 0: return
            for j in range(3): px[i + j] = (c[j] * a + px[i + j] * px[i + 3] * (1 - a)) / k
            px[i + 3] = k
    def ell(cx, cy, rx, ry, c, a=1.0, clip=None, soft=1.5):
        r = int(max(rx, ry)) + 3
        for y in range(int(cy) - r, int(cy) + r + 1):
            for x in range(int(cx) - r, int(cx) + r + 1):
                u = (x - cx) / rx; v = (y - cy) / ry; d = math.sqrt(u * u + v * v)
                if d < 1.0 + soft / min(rx, ry) and (clip is None or clip(x, y)):
                    put(x, y, c, a * max(0, min(1, (1 - d) * min(rx, ry) / soft + .5)))
    def stroke(pts, c, a=1.0):
        for (x0, y0, w0), (x1, y1, w1) in zip(pts, pts[1:]):
            n = int(math.hypot(x1 - x0, y1 - y0)) + 1
            for k in range(n + 1):
                t = k / n; w = w0 + (w1 - w0) * t; ell(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, max(.6, w), max(.6, w), c, a)
    def curve(p0, p1, p2, w0, w1, steps=28, bulge=True):
        out = []
        for k in range(steps + 1):
            t = k / steps; x = (1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * p1[0] + t * t * p2[0]; y = (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * p1[1] + t * t * p2[1]
            out.append((x, y, w0 + (w1 - w0) * (math.sin(t * math.pi) if bulge else t)))
        return out
    C = lambda h: srgb(h)
    INK, LID, BROW = C('#3a2016'), C('#3f2418'), C('#5a3424')
    for cell, (closed, talk) in enumerate(((False, False), (True, False), (False, True), (True, True))):
        ox, oy = (cell % 2) * S, (cell // 2) * S
        P = lambda x, z: (ox + (x + FX) / (2 * FX) * S, oy + (1 - (z - FZ0) / (FZ1 - FZ0)) * S)
        U = S / (2 * FX)                                   # pixels per unit
        # the soft shadow the fringe casts on the forehead
        # blush
        for s in (-1, 1):
            bx, by = P(s * 4.35, 27.75); ell(bx, by, 1.05 * U, .5 * U, C('#f39a8c'), .1, soft=9)
        for s in (-1, 1):
            ex, ey = P(s * EYE_X, EYE_Z)
            rx, ry = 2.15 * U, 2.38 * U
            inner, outer = P(s * 1.45, 30.05), P(s * 5.75, 30.8)
            top = P(s * 3.35, 32.3)
            if not closed:
                lid_y = lambda x, s=s: (lambda t: (1 - t) ** 2 * inner[1] + 2 * (1 - t) * t * top[1] + t * t * outer[1])(max(0, min(1, (x - inner[0]) / (outer[0] - inner[0]))))
                inside = lambda x, y, s=s, ex=ex, ey=ey: y > lid_y(x) - 1 and ((x - ex) / rx) ** 2 + ((y - ey) / ry) ** 2 < 1
                ell(ex, ey, rx, ry, C('#fffaf6'), 1, inside)                                   # the white
                ix, iy = P(s * 3.47, 29.6)
                for k, col in enumerate(('#4a3410', '#7a5c1a', '#a68424', '#c4a436', '#dcc456')):   # hazel iris, dark rim to a golden centre (a little less red, since the sun in the game is warm)
                    f = 1 - k * .15; ell(ix, iy + k * .1 * U, 1.55 * U * f, 2.0 * U * f, C(col), 1, inside)
                ell(ix, iy + .9 * U, 1.0 * U, .7 * U, C('#f4d070'), .55, inside, soft=8)          # light pooled low in the iris
                ell(ix, iy - .1 * U, .55 * U, .78 * U, C('#2a1409'), 1, inside)                  # pupil
                for k in range(10):                                                              # shadow of the upper lid across the top of the iris
                    yy = lid_y(ix) + k * .09 * U; ell(ix, yy + .25 * U, 1.5 * U, .18 * U, C('#4a2410'), .45 * (1 - k / 10), inside)
                ell(ix - s * .55 * U, iy - .85 * U, .36 * U, .36 * U, (1, 1, 1), 1)              # catch-lights
                ell(ix + s * .5 * U, iy + .8 * U, .13 * U, .13 * U, (1, 1, 1), .8)
                stroke(curve(inner, top, outer, .1 * U, .36 * U), LID)                          # the heavy upper lid
                stroke([(outer[0], outer[1], .3 * U), (outer[0] + s * .42 * U, outer[1] - .42 * U, .08 * U)], LID)
                lo0, lo1 = P(s * 3.0, 27.45), P(s * 5.2, 28.3)
                stroke(curve(lo0, P(s * 4.2, 27.6), lo1, .03 * U, .06 * U), C('#b07a62'), .35)      # a short lower lid at the outer half
            else:
                stroke(curve(P(s * 1.7, 29.6), P(s * 3.5, 28.7), P(s * 5.5, 29.7), .1 * U, .3 * U), LID)
            bx0, bx1 = P(s * 1.9, 32.65), P(s * 5.2, 32.95)
            stroke(curve(bx0, P(s * 3.6, 33.35), bx1, .08 * U, .14 * U), BROW, .9)             # thin brows, mostly under the fringe
        # nose: a small soft shadow and a glint
        nx, ny = P(.12, 28.05); ell(nx, ny, .3 * U, .22 * U, C('#d9967a'), .55, soft=4); ell(nx - .25 * U, ny - .2 * U, .1 * U, .1 * U, (1, 1, 1), .5)
        # the open smile: a wide top line, a round bottom, upper teeth and tongue
        mx, my = P(0, 26.75); mw = 1.25 * U; mh = (1.0 if not talk else 1.3) * U
        inside = lambda x, y, mx=mx, my=my, mw=mw, mh=mh: y >= my - .02 * U and ((x - mx) / mw) ** 2 + ((y - my) / mh) ** 2 < 1
        ell(mx, my, mw, mh, C('#7d2420'), 1, inside)
        ell(mx, my + mh * .72, mw * .68, mh * .42, C('#e2766c'), 1, inside)
        ell(mx, my + .02 * U, mw * .82, .2 * U, C('#ffffff'), 1, inside)
        stroke(curve((mx - mw * 1.05, my - .05 * U), (mx, my + .12 * U), (mx + mw * 1.05, my - .05 * U), .08 * U, .08 * U, bulge=False), INK, .85)
        stroke(curve((mx - mw * .9, my + .25 * U), (mx, my + mh * 1.25), (mx + mw * .9, my + .25 * U), .05 * U, .06 * U), C('#8a3a2e'), .55)
    img = bpy.data.images.new('face', W, W, alpha=True); img.pixels = px
    img.filepath_raw = path; img.file_format = 'PNG'; img.save(); img.pack(); return img

face_img = paint_face(os.path.join(tempfile.mkdtemp(), 'nasser_face.png'))

# ---------------------------------------------------------------- hair: a mass that fills the shape, and sculpted locks laid over it
MC = Vector((0, .55, 33.0))                                          # the mass centre sits a little behind and above the skull's
MR = dict(x=9.0, front=7.3, back=10.4, up=9.0, down=8.6, p=2.2)   # close over the forehead: the fringe must not hide the eyes from the high game camera   # a rounded box (superellipsoid) gives the broad, full top
def mass_r(d):
    ry = MR['front'] if d.y < 0 else MR['back']; rz = MR['up'] if d.z > 0 else MR['down']; p = MR['p']
    return 1 / (abs(d.x / MR['x']) ** p + abs(d.y / ry) ** p + abs(d.z / rz) ** p) ** (1 / p)
def ddir(a, e):
    a, e = R(a), R(e); return Vector((math.sin(a) * math.cos(e), -math.cos(a) * math.cos(e), math.sin(e)))
def hairline(a):
    """the lowest z the mass reaches at angle a (0 = front): high over the face, above the ears, low at the nape; smooth all round"""
    aa = abs(a); sm = lambda x: x * x * (3 - 2 * x)
    if aa < 50: return 35.4
    if aa < 80: return 35.4 - 3.4 * sm((aa - 50) / 30)
    if aa < 100: return 32.0
    if aa < 140: return 32.0 - 5.6 * sm((aa - 100) / 40)    # behind the ear the hair comes down to the nape
    return 26.4

bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=48, v_segments=24, radius=1)
# vertices below the hairline slide up onto it, so the edge is a smooth line rather than a staircase of faces
for v in bm.verts:
    d = v.co.normalized(); p = head_push(MC + d * mass_r(d), .55); a = math.degrees(math.atan2(p.x, -p.y)); hl = hairline(a)
    if p.z < hl:
        q = Vector((p.x, p.y, 0)); r0 = q.length; p = Vector((p.x, p.y, hl)); p = head_push(p, .55); v.tag = True
    v.co = p
bmesh.ops.delete(bm, geom=[f for f in bm.faces if all(v.tag for v in f.verts)], context='FACES')
mass = to_obj('mass', bm, lambda co: mixc(HAIR_SH, HAIR, .55 * max(0, min(1, (co.z - 28) / 9))))
sol = mass.modifiers.new('sol', 'SOLIDIFY'); sol.thickness = .5; sol.offset = -1
bpy.context.view_layer.objects.active = mass; bpy.ops.object.modifier_apply(modifier='sol')

def lock(a0, e0, a1, e1, w, l0, l1, flick=0.0, th=1.0, n=10, seg=8, twist=0.0, droop=0.0, bulge=0.0, taper=2.0):
    """one lock: rooted in the mass at (a0, e0), running over it to (a1, e1); wide and thick at the root, curving, thinning to a point.
    l0/l1 lift it off the mass at root and tip, flick bends the tip outward, droop pulls the tip down"""
    pts = []
    for i in range(n + 1):
        t = i / n; d = ddir(a0 + (a1 - a0) * t, e0 + (e1 - e0) * t)
        p = MC + d * (mass_r(d) + l0 + (l1 - l0) * t + flick * t ** 2.6 + bulge * math.sin(t * math.pi)) - Vector((0, 0, droop * t ** 2))
        pts.append(head_push(p, .95))   # outside the mass (pushed to .55) as well as the face, so the locks lie on top
    return lock_path(pts, w, th, seg, twist, taper)
def lock_path(pts, w, th, seg=8, twist=0.0, taper=2.0):
    """a lock along given points: wide and thick at the root, thinning to a point"""
    n = len(pts) - 1
    verts, cols, rings = [], [], []
    bm = bmesh.new()
    for i, p in enumerate(pts):
        t = i / n; T = (pts[min(i + 1, n)] - pts[max(i - 1, 0)]).normalized()
        N = (p - MC); N = (N - T * N.dot(T)).normalized(); B = T.cross(N).normalized()
        ww = w * (1 - .95 * t ** 2.4) * (1 + .1 * math.sin(t * math.pi)) / 2; tt = th * (1 - .85 * t ** taper) / 2
        tw = R(twist) * t
        ring = []
        for k in range(seg):
            ang = k / seg * 2 * math.pi; cs, sn = math.cos(ang), math.sin(ang)
            off = B * (cs * ww) + N * (sn * tt * (1 + .35 * max(0, sn)))   # a fuller, rounded top and a flatter underside
            off = Matrix.Rotation(tw, 3, T) @ off
            ring.append(bm.verts.new(p + off))
            # colour: a light band across the outer face of the lock, dark underneath and toward the root
            lit = max(0, sn) * math.exp(-((t - .38) / .17) ** 2)
            cols.append(mixc(mixc(HAIR_SH, HAIR, min(1, .35 + t * 1.6 + max(0, sn) * .6)), HAIR_LIT, lit * .9))
        rings.append(ring)
    for a, b in zip(rings, rings[1:]):
        for k in range(seg): bm.faces.new((a[k], a[(k + 1) % seg], b[(k + 1) % seg], b[k]))
    bm.faces.new(list(reversed(rings[0]))); bm.faces.new(rings[-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    return to_obj('lock', bm, cols, subsurf=1)

L = []
# the fringe, as in the reference: one big lock sweeping across the forehead to his right and curving out at its end,
# a second one under it, and a smaller one turning the other way over his left brow
# finer locks laid side by side and overlapping, all sweeping the same way, so the fringe reads as strands of a swept mass
L += [lock(14, 76, -62, 8, 5.4, -.25, .45, .7, 1.8, n=11, twist=-18, bulge=1.1, taper=1.1),
      lock(22, 74, -44, 2, 5.0, -.25, .35, .45, 1.7, n=11, twist=-14, bulge=1.05, taper=1.1),
      lock(30, 72, -26, -2, 4.6, -.25, .3, .3, 1.6, n=11, twist=-10, bulge=1.0, taper=1.1),
      lock(38, 70, -8, -3, 4.4, -.25, .3, .25, 1.55, n=11, twist=-6, bulge=.95, taper=1.1),
      lock(44, 68, 12, -2, 4.2, -.25, .3, .25, 1.5, n=10, bulge=.9, taper=1.1),
      lock(50, 66, 34, 0, 4.2, -.25, .35, .35, 1.5, n=10, twist=6, bulge=.85, taper=1.1),
      lock(54, 64, 62, 4, 4.6, -.25, .4, .55, 1.55, n=10, twist=10, bulge=.8, taper=1.1)]
# the sides: full chunks over the temples that puff out above the ears, tips flicking outward, and a short sideburn
L += [lock(-76, 60, -110, 24, 7.6, -.7, .2, .35, 2.4, n=16, twist=-10, bulge=.7, taper=1.0), lock(78, 60, 110, 26, 7.2, -.7, .2, .3, 2.3, n=16, twist=10, bulge=.7, taper=1.0),
      lock(-63, 16, -65, -20, 1.9, .05, .12, 0, .7, n=8), lock(63, 16, 65, -20, 1.9, .05, .12, 0, .7, n=8)]
# the crown: wide chunks running out from a whorl at the back of the top
for a1, e1, w in ((-40, 52, 8.0), (4, 58, 7.6), (-96, 42, 8.0), (96, 42, 8.0), (-142, 28, 8.2), (142, 28, 8.2)):
    L.append(lock(172, 82, a1, e1, w, .55, .9, .4, 2.6, n=12))
# behind the ears and at the back: big smooth chunks rounding out the back of the head, falling to the nape and pointing back
for a, sp, fl, w in ((134, 6, .9, 9.4), (158, 4, 1.2, 9.6), (-158, -4, 1.2, 9.6), (-134, -6, .9, 9.4), (180, 0, 1.3, 9.0)):
    L.append(lock(a, 46, a + sp, -26, w * .8, .5, .7, fl, 2.6, n=16, bulge=.7))   # hugging the back of the head: no flare to the sides
# pointed tips over the lower back, between the big chunks: the back ends in layers of points, as in the side view of the reference
for a, e0, e1 in ((128, 8, -30), (146, -4, -42), (162, 4, -36), (-162, 4, -36), (-146, -4, -42), (-128, 8, -30), (180, -6, -44)):
    L.append(lock(a, e0, a + (5 if a > 0 else -5), e1, 4.2, .4, 1.3, 1.6, 1.6, n=10, taper=1.0))
# a lower row at the nape, shorter, so the back ends in layered points
for a in (144, 168, -168, -144):
    L.append(lock(a, 10, a + (3 if a > 0 else -3), -40, 6.0, .5, .8, 1.2, 1.9, n=12))
# the top lock: rising from the front of the crown, arching up and back, its tip curling over (the highest point of the figure)
def arc(c, r0, r1, a0, a1, n=16):
    """points on a spiral in the figure's side plane (y, z): from angle a0 to a1 (0 = up, +90 = back), radius r0 to r1"""
    return [Vector((c[0], c[1] + (r0 + (r1 - r0) * i / n) * math.sin(R(a0 + (a1 - a0) * i / n)), c[2] + (r0 + (r1 - r0) * i / n) * math.cos(R(a0 + (a1 - a0) * i / n)))) for i in range(n + 1)]
top = [Vector((-1.6, -2.6, 40.2)), Vector((-1.4, -1.8, 41.4))] + arc((-.5, .6, 41.6), 2.9, 4.0, -45, 72)[1:]
top = [p + Vector((.25 * i, 0, 0)) for i, p in enumerate(top)]   # leaning across as it goes, so from the front it reads as a sweep, not a peg
top = top[:-2] + [top[-2] + Vector((0, .4, .5)), top[-1] + Vector((0, .2, 1.3))]   # the tip turns up
L.append(lock_path(top, 3.8, 1.05, taper=1.2, twist=25))
L.append(lock_path([Vector((2.0, -2.2, 40.6)), Vector((2.8, -1.0, 42.0))] + [p + Vector((3.0, 0, 0)) for p in arc((0, 0.6, 41.6), 1.8, 2.4, -40, 75)[1:]], 3.2, 1.4))
hair = join([mass] + L, 'Hair')
TOP = 43.54
ztop = max(v.co.z for v in hair.data.vertices); print('HAIR_TOP_BEFORE_FIT', round(ztop, 2))
if ztop > TOP:
    k = (TOP - HC.z) / (ztop - HC.z)
    for v in hair.data.vertices:
        if v.co.z > HC.z: v.co.z = HC.z + (v.co.z - HC.z) * k

# ---------------------------------------------------------------- the tunic: loose and blue to mid-thigh, long sleeves with rolled cuffs
def tun_col(co):
    k = 0
    if co.z < HEM_Z + .8: k = .45                                       # the hem turns under
    if BELT_Z - 2.6 < co.z < BELT_Z - .7: k = max(k, .55 * (1 - abs(co.z - (BELT_Z - 1.4)) / 1.3))   # folds bunched under the belt
    if co.z > BELT_Z + .7 and co.z < 19.5 and abs(co.x) > 4.6: k = max(k, .3)                         # under the arms
    a = math.atan2(co.y, co.x); k = max(k, .25 * max(0, math.sin(a * 5 + 1.0)) * (1 if co.z < BELT_Z else 0))   # soft folds in the skirt
    return mixc(TUN, TUN_SH, k)
tun_p = [(HEM_Z, 7.25), (HEM_Z + .35, 7.35), (9.8, 6.95), (11.8, 6.4), (BELT_Z, 6.1), (15.5, 6.2), (18.0, 6.45), (20.2, 6.35), (21.6, 5.7), (22.6, 4.5), (23.2, 3.1)]
body = to_obj('tunic', lathe(tun_p, seg=40, sy=BODY_SY, close_bot=True), tun_col, subsurf=1)
arms = []
for s in (-1, 1):
    sh, el, wr = Vector((s * SH_X, .1, SH_Z)), Vector((s * 8.5, -.2, 17.0)), Vector((s * 9.8, -.8, 13.8))
    dn = (wr - el).normalized()
    arms.append(to_obj('sleeve', tube([sh - Vector((s * .8, 0, -.3)), sh, sh.lerp(el, .5), el, el.lerp(wr, .55), wr], [2.5, 2.6, 2.55, 2.45, 2.45, 2.5], seg=16), lambda co: mixc(TUN, TUN_SH, .25 if co.z < 18 and co.y > 0 else 0), subsurf=1))
    arms.append(to_obj('cuff', tube([wr - dn * 1.5, wr - dn * .7, wr + dn * .05], [2.75, 2.95, 2.85], seg=16, cap_start=False, cap_end=False), lambda co: TUN_CUFF, subsurf=1))
    fist = wr + dn * 1.6
    arms.append(to_obj('fist', sphere_bm(tuple(fist), 1.95, (1.0, .92, 1.08), 20, 12), lambda co: SKIN))
    arms.append(to_obj('thumb', sphere_bm(tuple(fist + Vector((-s * .9, -1.2, .45))), .7, (1, 1, .9), 10, 6), lambda co: SKIN))
sleeves = join(arms, 'Sleeves')

# ---------------------------------------------------------------- scarf, belt, straps, backpack
gear = []
gear.append(to_obj('scarf', lathe([(21.9, 4.3), (22.6, 4.85), (23.9, 4.6), (24.7, 3.6)], seg=28, sy=.95), lambda co: SCARF_SH if co.z < 22.3 else SCARF, subsurf=1))
belt = to_obj('belt', lathe([(BELT_Z - .8, 6.2), (BELT_Z - .65, 6.32), (BELT_Z + .65, 6.3), (BELT_Z + .8, 6.15)], seg=40, sy=BODY_SY), BELT, subsurf=1)
gear.append(belt)
# straps from the belt up the chest, over the shoulders, down to the top of the pack
for s in (-1, 1):
    x = s * 3.9
    path = [(x, -5.25, BELT_Z + .4), (x, -5.45, 16.5), (x * 1.02, -5.55, 19.5), (x * 1.05, -4.9, 21.6), (x * 1.08, -2.4, 23.0), (x * 1.08, 1.2, 23.1), (x * 1.06, 4.1, 22.2), (x * 1.04, 5.9, 21.0)]
    gear.append(to_obj('strap', tube(path, [.75] * len(path), seg=8, flat=.32, up=(0, -1, 0) if True else None), STRAP, subsurf=1))
    gear.append(to_obj('rivet', sphere_bm((x, -5.55, BELT_Z + 1.25), .32, (1, .6, 1), 10, 6), BUCKLE))
PZ0, PZ1, PY0, PD = 13.3, 22.8, 4.7, 4.6
gear.append(to_obj('pack', rbox_bm((0, PY0 + PD / 2, (PZ0 + PZ1) / 2), (9.6, PD, PZ1 - PZ0), 1.1, 3), lambda co: mixc(PACK, PACK_SH, .55 if co.z < PZ0 + 1.2 or co.y > PY0 + PD - .3 and co.z < 16 else 0)))
gear.append(to_obj('flap', rbox_bm((0, PY0 + PD + .25, PZ1 - 2.1), (8.8, .7, 4.6), .3, 2), PACK_FLAP))
gear.append(to_obj('flaptop', rbox_bm((0, PY0 + PD / 2 + .1, PZ1 + .05), (9.2, PD + .9, .7), .3, 2), PACK_FLAP))
gear.append(to_obj('packstrap', rbox_bm((0, PY0 + PD + .62, PZ1 - 3.6), (1.1, .3, 3.0), .12, 1), STRAP))
gear.append(to_obj('packbuckle', rbox_bm((0, PY0 + PD + .8, PZ1 - 4.6), (1.5, .3, 1.0), .15, 1), BUCKLE))
gear.append(to_obj('pocket', rbox_bm((5.2, PY0 + PD / 2 + .2, PZ0 + 3.0), (1.6, 3.2, 4.2), .5, 2), PACK_SH))
gear = join(gear, 'Gear')
# the buckle on its own, so the game can let it shine
buckle = join([to_obj('buckle', rbox_bm((0, -5.25, BELT_Z), (2.9, .7, 2.05), .3, 2), BUCKLE),
               to_obj('buckle_in', rbox_bm((0, -5.55, BELT_Z), (1.7, .3, 1.0), .12, 1), BUCKLE_IN)], 'Buckle')
# the knot of the scarf and its two short ends, on their own bone so they swing a little
knot = join([to_obj('knot', sphere_bm((1.9, -4.35, 22.45), 1.0, (1.1, .85, .9), 14, 8), SCARF, subsurf=1),
             to_obj('tail1', tube([(2.2, -4.7, 22.0), (3.0, -5.1, 20.9), (3.5, -5.2, 20.0)], [.9, .75, .15], seg=8, flat=.35, up=(0, -1, 0)), SCARF, subsurf=1),
             to_obj('tail2', tube([(1.6, -4.8, 21.9), (1.8, -5.2, 20.7), (1.7, -5.3, 19.9)], [.8, .65, .12], seg=8, flat=.35, up=(0, -1, 0)), SCARF_SH, subsurf=1)], 'Knot')

# ---------------------------------------------------------------- trousers and boots
legs = []
for s in (-1, 1):
    x = s * HIP_X
    legs.append(to_obj('leg', tube([(x, 0, 10.2), (x, 0, 7.2), (x, -.1, 4.0)], [2.3, 2.2, 2.1], seg=14), PANTS, subsurf=1))
    legs.append(to_obj('shaft', lathe([(1.0, 2.2), (3.9, 2.3), (4.2, 2.35)], seg=16, center=(x, -.2), close_top=True), BOOT, subsurf=1))
    legs.append(to_obj('bootcuff', lathe([(3.8, 2.4), (4.05, 2.68), (4.85, 2.66), (5.1, 2.42)], seg=16, center=(x, -.2)), BOOT_CUFF, subsurf=1))
    foot = to_obj('boot', sphere_bm((x, -1.5, 1.42), 1.0, (2.25, 3.75, 1.42), 24, 14), lambda co: SOLE if co.z < .42 else BOOT)
    for v in foot.data.vertices: v.co.z = max(0.0, v.co.z)        # a flat sole on the ground
    legs.append(foot)
legs = join(legs, 'Legs')
skin = join([head] + ears + [nose, neck], 'Skin')

# ---------------------------------------------------------------- skeleton
bpy.ops.object.armature_add(enter_editmode=True); arm = bpy.context.object; arm.name = 'Rig'; arm.data.name = 'Rig'
eb = arm.data.edit_bones; eb.remove(eb[0])
def bone(name, h, t, parent=None, deform=True):
    b = eb.new(name); b.head = h; b.tail = t; b.use_deform = deform
    if parent: b.parent = eb[parent]
bone('root', (0, 0, 0), (0, 1.5, 0), deform=False)
bone('hips', (0, 0, HIP_Z), (0, 0, 14.2), 'root'); bone('chest', (0, 0, 14.2), (0, 0, 22.4), 'hips')
bone('neck', (0, 0, 22.4), (0, 0, 25.0), 'chest'); bone('head', (0, 0, 25.0), (0, 0, 43.0), 'neck')
bone('furakha', (1.9, -4.4, 22.4), (2.9, -5.1, 20.0), 'chest')
for s, side in ((-1, 'R'), (1, 'L')):
    bone(f'upperarm.{side}', (s * SH_X, .1, SH_Z), (s * 8.5, -.2, 17.0), 'chest')
    bone(f'forearm.{side}', (s * 8.5, -.2, 17.0), (s * 9.8, -.8, 13.8), f'upperarm.{side}')
    bone(f'hand.{side}', (s * 9.8, -.8, 13.8), (s * 10.3, -1.2, 11.4), f'forearm.{side}')
    bone(f'thigh.{side}', (s * HIP_X, 0, HIP_Z - .4), (s * HIP_X, 0, 5.0), 'hips')
    bone(f'shin.{side}', (s * HIP_X, 0, 5.0), (s * HIP_X, -.1, 1.4), f'thigh.{side}')
    bone(f'foot.{side}', (s * HIP_X, -.1, 1.4), (s * HIP_X, -4.2, .6), f'shin.{side}')
for k, (dx, dy) in {'F': (0, -1), 'B': (0, 1), 'L': (1, 0), 'R': (-1, 0)}.items():
    bone(f'skirt{k}1', (dx * 5.6, dy * 4.8, 11.2), (dx * 6.2, dy * 5.3, 9.5), 'hips')
    bone(f'skirt{k}2', (dx * 6.2, dy * 5.3, 9.5), (dx * 6.8, dy * 5.8, 7.8), f'skirt{k}1')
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
def body_rule(p):
    x, y, z = p; side = 'L' if x > 0 else 'R'
    if z > 21.4: return {'chest': .75, 'neck': .25} if z > 22.4 else {'chest': 1}
    if z > 14.2: k = min(1, (z - 14.2) / 4); return {'chest': .35 + .65 * k, 'hips': .65 - .65 * k}
    if z > HIP_Z + 1: return {'hips': 1}
    ang = math.atan2(y, x); h = max(0, min(1, (HIP_Z + 1 - z) / (HIP_Z + 1 - HEM_Z)))
    dirs = {'L': 0, 'F': -math.pi / 2, 'R': math.pi, 'B': math.pi / 2}
    ws = {k: max(0, math.cos(ang - a)) ** 2 for k, a in dirs.items()}; tot = sum(ws.values()) or 1; out = {}
    for k, w in ws.items():
        w /= tot; out[f'skirt{k}1'] = w * ((1 - h) * .55 + h * .25); out[f'skirt{k}2'] = w * h * .55
    out[f'thigh.{side}'] = .35 * h * min(1, abs(x) / 3.5); out['hips'] = max(0, 1 - sum(out.values())); return out
def arm_rule(p):
    side = 'L' if p.x > 0 else 'R'; a, b = BONES[f'upperarm.{side}']; c = BONES[f'forearm.{side}'][1]
    d1, t1 = seg_dist(p, a, b); d2, t2 = seg_dist(p, b, c)
    if (p - c).dot(c - b) > -.3: return {f'hand.{side}': 1} if (p - c).length < 3.2 else {f'forearm.{side}': 1}
    if d2 < d1: return {f'forearm.{side}': .75, f'upperarm.{side}': .25} if t2 < .15 else {f'forearm.{side}': 1}
    return {f'upperarm.{side}': .55, 'chest': .45} if t1 < .15 else {f'upperarm.{side}': 1}
def leg_rule(p):
    side = 'L' if p.x > 0 else 'R'
    if p.z < 1.7 or (p.z < 2.7 and p.y < -2.4): return {f'foot.{side}': 1}
    if p.z < 4.6: return {f'shin.{side}': 1}
    if p.z < 5.6: return {f'shin.{side}': .5, f'thigh.{side}': .5}
    return {f'thigh.{side}': 1} if p.z < 9.2 else {f'thigh.{side}': .65, 'hips': .35}
def gear_rule(p):
    if p.z > 21.8 and abs(p.x) < 5 and p.y < 3.5 and p.z < 24.4 and (p.x ** 2 + (p.y / .95) ** 2) < 26: return {'neck': .5, 'chest': .5}   # the scarf round the neck
    if p.z < BELT_Z + 1.2 and p.y < 3.5: return {'hips': .7, 'chest': .3}                     # the belt and the ends of the straps
    return {'chest': 1}
weigh(body, body_rule); weigh(sleeves, arm_rule); weigh(legs, leg_rule); weigh(gear, gear_rule)
weigh(buckle, lambda p: {'hips': .7, 'chest': .3}); weigh(knot, lambda p: {'furakha': .8, 'chest': .2} if p.z < 22.2 else {'chest': .6, 'neck': .4})
def skin_rule(p):
    if abs(p.x) > 8.4 or p.z > 25.4: return {'head': 1}
    if p.z > 24.2: return {'head': .5, 'neck': .5}
    return {'neck': 1} if p.z > 22.6 else {'neck': .5, 'chest': .5}
weigh(skin, skin_rule); weigh(face, lambda p: {'head': 1}); weigh(hair, lambda p: {'head': 1})
PARTS = [body, sleeves, legs, gear, buckle, knot, skin, face, hair]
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

# ---------------------------------------------------------------- animation: idle (breathing) and a looping walk (the skirt and the scarf ends are left to the game's springs)
arm.animation_data_create(); pb = arm.pose.bones
for b in pb: b.rotation_mode = 'XYZ'
def key(name, frames, fn):
    act = bpy.data.actions.new(name); arm.animation_data.action = act
    for f in frames:
        for b in pb: b.location = (0, 0, 0); b.rotation_euler = (0, 0, 0)
        fn(f)
        for b in pb:
            if b.name.startswith(('skirt', 'furakha')): continue
            b.keyframe_insert('location', frame=f); b.keyframe_insert('rotation_euler', frame=f)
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
for b in pb: b.location = (0, 0, 0); b.rotation_euler = (0, 0, 0)   # back to the rest pose (keying leaves the last frame's pose on the bones)

# ---------------------------------------------------------------- export, stats, previews
os.makedirs(os.path.dirname(os.path.abspath(OUT)), exist_ok=True)
names = {'Rig'} | {o.name for o in PARTS}
for ob in bpy.data.objects: ob.select_set(ob.name in names)
bpy.ops.export_scene.gltf(filepath=os.path.abspath(OUT), export_format='GLB', use_selection=True, export_vertex_color='ACTIVE', export_all_vertex_colors=False,
    export_animations=True, export_animation_mode='NLA_TRACKS', export_skins=True, export_yup=True, export_materials='EXPORT', export_image_format='AUTO')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import glb_pack; glb_pack.pack(os.path.abspath(OUT))
tris = sum(len(p.vertices) - 2 for ob in PARTS for p in ob.data.polygons)
for tr in arm.animation_data.nla_tracks: tr.mute = True
scn.frame_set(0)
for b in pb: b.location = (0, 0, 0); b.rotation_euler = (0, 0, 0)   # the export played the clips: back to rest for the measure and the previews
bpy.context.view_layer.update()
zs = [(ob.matrix_world @ v.co).z for ob in PARTS for v in ob.data.vertices]
stats = {'ok': True, 'out': OUT, 'bytes': os.path.getsize(OUT), 'tris': tris, 'bones': len(arm.data.bones), 'parts': [o.name for o in PARTS], 'clips': [a.name for a in acts],
         'height': round(max(zs), 2), 'lowest': round(min(zs), 2)}
if PREVIEW:
    # orthographic views like the reference sheet: front, three-quarter (turned to his left) and side, same scale in each
    os.makedirs(PREVIEW, exist_ok=True)
    scn.render.engine = 'CYCLES'; scn.cycles.device = 'CPU'; scn.cycles.samples = 64; scn.cycles.use_denoising = False
    scn.render.resolution_x, scn.render.resolution_y = 400, 500; scn.view_settings.view_transform = 'Standard'; scn.render.film_transparent = True
    sun = bpy.data.objects.new('sun', bpy.data.lights.new('sun', 'SUN')); sun.data.energy = 2.6; sun.rotation_euler = (R(40), 0, R(-25)); scn.collection.objects.link(sun)
    w = bpy.data.worlds.new('w'); scn.world = w; w.node_tree.nodes['Background'].inputs['Color'].default_value = (.62, .64, .7, 1); w.node_tree.nodes['Background'].inputs['Strength'].default_value = 1.1
    cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); scn.collection.objects.link(cam); scn.camera = cam; cam.data.type = 'ORTHO'; cam.data.ortho_scale = 50
    shots = []
    for name, ang in (('front', 0), ('three', -35), ('side', -90)):
        a = R(ang); d = 120; cam.location = (math.sin(a) * d, -math.cos(a) * d, 21.0); cam.rotation_euler = (R(90), 0, a)
        scn.render.filepath = os.path.join(PREVIEW, f'hero_{name}.png'); bpy.ops.render.render(write_still=True); shots.append(scn.render.filepath)
    stats['previews'] = shots
for tr in arm.animation_data.nla_tracks: tr.mute = False
if SAVE: bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(SAVE))
print('@@JSON@@' + json.dumps(stats))
