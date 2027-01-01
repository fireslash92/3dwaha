# الوحوش الواقعية: ذئب عربي (الشكل والعظام من «Wolf» في OpenGameArt، ‏CC0) بفرو من خصل، وضبّ وعقرب منحوتان هنا بالكامل.
# كل واحد على عظام تحرّكها src/ow/real.js، ووجهه إلى ‎+X كنماذج الوحوش الأخرى.
#   blender -b --factory-startup -P tools/blender/monsters_real.py -- --who wolf|lizard|scorpion --out OUT.glb [--wolf wolf.blend] [--preview DIR]
import bpy, bmesh, sys, os, math, numpy as np
from mathutils import Vector, Matrix, noise
from mathutils.bvhtree import BVHTree
argv = sys.argv[sys.argv.index('--') + 1:]; arg = lambda k, d=None: argv[argv.index(k) + 1] if k in argv else d
WHO, OUT, PRE = arg('--who'), os.path.abspath(arg('--out')), arg('--preview'); V3 = Vector; rng = np.random.default_rng(7)
ss = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(min(1, max(0, (x - a) / (b - a)))); mix = lambda a, b, t: [p + (q - p) * t for p, q in zip(a, b)]; nz = lambda p, f=1: noise.noise(V3(p) * f)
bpy.ops.wm.read_factory_settings(use_empty=True); scn = bpy.context.scene; OBJ = []; BONES = []; TMP = os.path.join(bpy.app.tempdir, '')

# ------------------------------------------------ pictures made here: fur, tufts of hair, scales, armour
def wrapblur(a, k):
    for ax, n in ((0, k[0]), (1, k[1])):
        if n: a = sum(np.roll(a, i, ax) for i in range(-n, n + 1)) / (2 * n + 1)
    return a
def image(name, rgb, alpha=None):
    h, w = rgb.shape[:2]; px = np.ones((h, w, 4), 'f4'); px[..., :3] = np.clip(rgb, 0, 1)
    if alpha is not None: px[..., 3] = np.clip(alpha, 0, 1)
    im = bpy.data.images.new(name, w, h, alpha=alpha is not None); im.pixels.foreach_set(px.ravel()); im.update(); im.file_format = 'PNG'; im.pack(); return im
def normalmap(h, k):
    dx, dy = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * k, (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * k; l = np.sqrt(dx * dx + dy * dy + 1); return np.stack([-dx / l, -dy / l, 1 / l], -1) * .5 + .5
def material(n, im=None, nrm=None, alpha=False, rough=.8):
    M = bpy.data.materials.new(n); M.use_nodes = True; t = M.node_tree; b = t.nodes['Principled BSDF']; b.inputs['Roughness'].default_value = rough; c = t.nodes.new('ShaderNodeVertexColor'); c.layer_name = 'Col'; x = t.nodes.new('ShaderNodeMix'); x.data_type = 'RGBA'; x.blend_type = 'MULTIPLY'; x.inputs[0].default_value = 1
    t.links.new(c.outputs[0], x.inputs[6]); x.inputs[7].default_value = (1, 1, 1, 1); t.links.new(x.outputs[2], b.inputs['Base Color'])
    if im:
        i = t.nodes.new('ShaderNodeTexImage'); i.image = im; t.links.new(i.outputs[0], x.inputs[7])
        if alpha: t.links.new(i.outputs[1], b.inputs['Alpha'])
    if nrm: nrm.colorspace_settings.name = 'Non-Color'; j = t.nodes.new('ShaderNodeTexImage'); j.image = nrm; q = t.nodes.new('ShaderNodeNormalMap'); t.links.new(j.outputs[0], q.inputs['Color']); t.links.new(q.outputs[0], b.inputs['Normal'])
    return M
def cells(n, k, jit=.8, sx=1):       # round scales packed on a torus: height and which one
    g = rng.random((k, k, 2)) * jit + (1 - jit) / 2; y, x = np.mgrid[0:n, 0:n] / n * k; d1 = np.full((n, n), 9.); d2 = d1.copy(); idn = np.zeros((n, n)); v = rng.random((k, k))
    for a in range(-1, 2):
        for b in range(-1, 2):
            cy, cx = np.floor(y).astype(int) + a, np.floor(x).astype(int) + b; p = g[cy % k, cx % k]; off = (cy % 2) * .5 * 0; d = np.hypot((x - cx - p[..., 0] - off) * sx, y - cy - p[..., 1]); m = d < d1; d2 = np.where(m, d1, np.minimum(d2, d)); idn = np.where(m, v[cy % k, cx % k], idn); d1 = np.where(m, d, d1)
    return np.clip((d2 - d1) * 2.2, 0, 1) ** .55, idn

# ------------------------------------------------ meshes with colours and bones
def add(name, V, F, UV, COL, W, M, normals=None, flat=False):
    me = bpy.data.meshes.new(name); me.from_pydata([tuple(v) for v in V], [], F); me.update(); l = me.uv_layers.new(name='UVMap'); l.data.foreach_set('uv', np.array(UV, 'f4').ravel()); me.materials.append(M); me.polygons.foreach_set('use_smooth', [not flat] * len(F))
    c = me.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT'); c.data.foreach_set('color', np.c_[np.array(COL, 'f4').reshape(-1, 3), np.ones(len(V))].astype('f4').ravel()); me.color_attributes.active_color = c
    o = bpy.data.objects.new(name, me); scn.collection.objects.link(o)
    for i, w in enumerate(W):
        for b, x in (w.items() if isinstance(w, dict) else ((w, 1),)):
            if x > .004: (o.vertex_groups.get(b) or o.vertex_groups.new(name=b)).add([i], x, 'REPLACE')
    if normals is not None: me.normals_split_custom_set_from_vertices([tuple(n) for n in normals])
    OBJ.append(o); return o
class Bag:
    def __init__(s): s.V, s.F, s.U, s.C, s.W, s.N = [], [], [], [], [], []
    def put(s, V, F, U, C, W, N=None): n = len(s.V); s.V += list(V); s.F += [[i + n for i in f] for f in F]; s.U += list(U); s.C += list(C); s.W += list(W); s.N += list(N or [])
    def make(s, name, M, **k): return add(name, s.V, s.F, s.U, s.C, s.W, M, normals=s.N or None, **k)
def tube(path, rad, n=10, uvk=.1, cap=True, up=V3((0, 0, 1)), sect=None):      # a round skin along a line; rad: (across, up) at each point
    V, F, U = [], [], []; P = [V3(p) for p in path]; L = 0
    for i, p in enumerate(P):
        t = (P[min(i + 1, len(P) - 1)] - P[max(i - 1, 0)]).normalized(); s = t.cross(up); s = s.normalized() if s.length > .05 else V3((1, 0, 0)); u = s.cross(t); r = rad[i]; r = r if isinstance(r, (tuple, list)) else (r, r)
        for j in range(n): a = j / n * 2 * math.pi; k = sect(a, i) if sect else 1; V.append(p + s * math.cos(a) * r[0] * k + u * math.sin(a) * r[1] * k)
    m = len(P); D = [0]
    for i in range(1, m): D.append(D[-1] + (P[i] - P[i - 1]).length)
    for i in range(m - 1):
        for j in range(n):
            F.append([i * n + j, i * n + (j + 1) % n, (i + 1) * n + (j + 1) % n, (i + 1) * n + j]); rr = rad[i][0] if isinstance(rad[i], (tuple, list)) else rad[i]; q = 6.28 * max(rr, .3) * uvk / n; U += [(D[i] * uvk, j * q), (D[i] * uvk, (j + 1) * q), (D[i + 1] * uvk, (j + 1) * q), (D[i + 1] * uvk, j * q)]
    if cap:
        F.append(list(range(n))[::-1]); F.append(list(range((m - 1) * n, m * n))); U += [(.1, .1)] * (2 * n)
    return V, F, U
def ball(c, r, n=14, m=9, stretch=(1, 1, 1)):
    V, F = [], []
    for i in range(m + 1):
        a = math.pi * i / m
        for j in range(n): b = 2 * math.pi * j / n; V.append(V3(c) + V3((math.sin(a) * math.cos(b) * r * stretch[0], math.sin(a) * math.sin(b) * r * stretch[1], math.cos(a) * r * stretch[2])))
    for i in range(m):
        for j in range(n): F.append([i * n + j, (i + 1) * n + j, (i + 1) * n + (j + 1) % n, i * n + (j + 1) % n])
    return V, F, [(.5, .5)] * (4 * len(F))
def eye(bag, c, look, r, bone, iris, slit=False, lid=(.03, .025, .02), flat=1):
    look = V3(look).normalized(); V, F, U = ball((0, 0, 0), r, 16, 16); q = V3((0, 0, 1)).rotation_difference(look); C = []; up = V3((0, 0, 1)); side = look.cross(up).normalized()
    V = [q @ v for v in V]
    for v in V:
        a = v.normalized().angle(look); s = abs(v.normalized().dot(side)); pup = a < .30 if not slit else a < .55 and s < .14
        C.append((.004, .004, .004) if pup else mix(iris, [x * .35 for x in iris], ss(.45, .85, a)) if a < .85 else lid)
    bag.put([V3((v.x, v.y, v.z * flat)) + V3(c) for v in V], F, U, C, [bone] * len(V))
def bone(n, h, t, p=None): BONES.append((n, V3(h), V3(t), p))

# ================================================= the wolf
def wolf():
    with bpy.data.libraries.load(arg('--wolf'), link=False) as (a, b): b.objects = ['Wolf', 'Armature']
    src = next(o for o in b.objects if o.type == 'MESH'); rig = next(o for o in b.objects if o.type == 'ARMATURE'); scn.collection.objects.link(src); scn.collection.objects.link(rig); K = 10.4
    rig.data.pose_position = 'REST'
    for m in list(src.modifiers):
        if m.type == 'ARMATURE': src.modifiers.remove(m)
    T = lambda p: V3((-p.y * K, p.x * K, p.z * K)); N = lambda p: V3((-p.y, p.x, p.z))
    m = src.modifiers.new('s', 'SUBSURF'); m.levels = m.render_levels = 2; bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get(); me = bpy.data.meshes.new_from_object(src.evaluated_get(dg), preserve_all_data_layers=True, depsgraph=dg); me.transform(src.matrix_world)
    MAP = {'Bone': 'hips', 'Bone.005': 'spine', 'Bone.001': 'chest', 'Bone.012': 'spine', 'Neck1': 'neck', 'Neck2': 'neck', 'Neck3': 'neck2', 'Head': 'head', 'Jaw1': 'jaw', 'Jaw2': 'jaw', 'Tail1': 'tail1', 'Tail2': 'tail2', 'Tail3': 'tail3', 'Tail4': 'tail3'}
    for s in 'LR': MAP |= {f'FrontShoulder_{s}': f'f1{s}', f'FrontLeg1_{s}': f'f2{s}', f'FrontLeg2_{s}': f'f3{s}', f'FrontLeg3_{s}': f'f4{s}', f'FrontToe_{s}': f'f4{s}', f'BackLeg1_{s}': f'b1{s}', f'BackLeg2_{s}': f'b2{s}', f'BackLeg3_{s}': f'b3{s}', f'BackToe_{s}': f'b4{s}'}
    PARENT = {'hips': None, 'spine': 'hips', 'chest': 'spine', 'neck': 'chest', 'neck2': 'neck', 'head': 'neck2', 'jaw': 'head', 'tail1': 'hips', 'tail2': 'tail1', 'tail3': 'tail2'}
    for s in 'LR': PARENT |= {f'f1{s}': 'chest', f'f2{s}': f'f1{s}', f'f3{s}': f'f2{s}', f'f4{s}': f'f3{s}', f'b1{s}': 'hips', f'b2{s}': f'b1{s}', f'b3{s}': f'b2{s}', f'b4{s}': f'b3{s}'}
    done = set(); RB = {}
    for rb in rig.data.bones:
        n = MAP.get(rb.name)
        if n and n not in done and rb.name != 'Bone.012': done.add(n); RB[n] = (T(rig.matrix_world @ rb.head_local), T(rig.matrix_world @ rb.tail_local))
    for n in PARENT: bone(n, *RB[n], PARENT[n])
    gn = [g.name for g in src.vertex_groups]; P = [v.co.copy() for v in me.vertices]; NO = [v.normal.copy() for v in me.vertices]; W = []
    for v in me.vertices:
        w = {}
        for g in v.groups:
            b = MAP.get(gn[g.group])
            if b: w[b] = w.get(b, 0) + g.weight
        t = sum(w.values()); W.append({k: x / t for k, x in w.items()} if t > .01 else {'chest': 1})
    leg = lambda w: sum(x for b, x in w.items() if b[0] in 'fb' and b[1].isdigit()); tail = lambda w: sum(x for b, x in w.items() if b.startswith('tail')); headw = lambda w: w.get('head', 0) + w.get('jaw', 0)
    SAND, DARK, PALE, RUST = (.60, .50, .375), (.19, .16, .135), (.84, .775, .665), (.56, .40, .255)
    def coat(p, n, w):
        k = nz(p, 2.3) * .5 + nz(p, 6) * .35; c = list(SAND); c = mix(c, RUST, .35 * ss(-.2, .5, nz(p, .9)) * (1 - headw(w)))
        back = ss(.25, .85, n.z + k * .5) * ss(2.3, 3.0, p.z) * (1 - headw(w) * .6); c = mix(c, DARK, .6 * back); c = mix(c, PALE, ss(.1, .75, -n.z + k * .3) * (.95 if p.z > 1.2 else .3))
        L = leg(w); c = mix(c, mix(RUST, PALE, .55), .65 * L * ss(2.2, 1.0, p.z)); c = mix(c, DARK, .8 * tail(w) * ss(1.7, 1.15, p.z + k * .3))
        if headw(w) > .4:
            mz = ss(-2.05, -2.45, p.y); c = mix(c, PALE, .75 * ss(3.02, 2.72, p.z + k * .12)); c = mix(c, mix(SAND, RUST, .5), .55 * mz * ss(2.75, 2.95, p.z)); c = mix(c, DARK, .5 * ss(3.45, 3.78, p.z)); c = mix(c, PALE, .6 * ss(.09, .03, (p - V3((math.copysign(.17, p.x), -2.13, 3.17))).length)); c = mix(c, DARK, .4 * ss(.10, 0, abs(p.x)) * ss(2.95, 3.1, p.z))
            c = mix(c, (.02, .017, .015), .9 * ss(.098, .07, (p - V3((math.copysign(.226, p.x), -2.036, 3.065))).length)); c = mix(c, DARK, .22 * ss(.24, .08, (V3((p.x, p.y, p.z)) - V3((math.copysign(.2, p.x), -2.2, 2.97))).length))
        return [x * (1 + k * .28) for x in c]
    # the hair lies back along the body and down the legs
    def flow(p, n, w): d = V3((0, .35, -1)) if leg(w) > .5 or tail(w) > .5 else V3((0, 1, -.15 - .5 * abs(n.x))); d -= n * d.dot(n); return d.normalized()
    st = rng.random((512, 512)); f = wrapblur(st, (0, 9)) ; f = (f - f.mean()) / f.std(); f2 = wrapblur(rng.random((512, 512)), (3, 50)); f2 = (f2 - f2.mean()) / f2.std(); fur = np.clip(.86 + .055 * f + .04 * f2, .3, 1.2); furT = image('fur', np.repeat(fur[..., None], 3, 2))
    U = []; C = [coat(p, n, w) for p, n, w in zip(P, NO, W)]
    for p in me.polygons:
        q = [me.vertices[i] for i in p.vertices]; w = W[p.vertices[0]]; v = leg(w) > .5 or tail(w) > .5; n = p.normal
        for i in p.vertices: c = P[i]; lat = c.z if abs(n.x) > .5 else c.x; a, b = ((c.z, c.y if abs(n.x) > .5 else c.x) if v else (c.y, lat)); q_ = 1.9 if headw(w) > .4 or leg(w) > .5 else 1; U.append((a * .75 * q_, b * .75 * q_))
    # the nose, the lips and the inside of the mouth, by where they stand
    tip = min(P, key=lambda p: p.y); print('## nose', tip[:], 'height', max(p.z for p in P))
    for i, p in enumerate(P):
        d = (p - tip).length
        if d < .17 and p.z > tip.z - .08: C[i] = (.018, .016, .016)
    F = [list(p.vertices) for p in me.polygons]; add('Body', [T(p) for p in P], F, U, C, W, material('fur', furT))
    # tufts: thin cards set along the flow, longest on the ruff, the back and the tail
    n, h = 256, 256; al = np.zeros((h, n)); sh = np.zeros((h, n)); yy = np.arange(h) / h
    for s in range(46):
        x0 = .06 + .88 * rng.random(); ln = (.42 + .56 * math.sin(math.pi * x0) ** .8 * (.35 + .65 * rng.random())); bend = (.5 - x0) * .25 + (rng.random() - .5) * .25; wd = .017 * (.6 + .8 * rng.random()); tone = .6 + .4 * rng.random()
        for r in range(h):
            t = yy[r] / ln
            if t > 1: break
            cx = (x0 + bend * t * t) * n; hw = max(.5, wd * n * (1 - t ** 1.6)); a, b = int(max(0, cx - hw)), int(min(n - 1, cx + hw)) + 1; al[r, a:b] = 1; sh[r, a:b] = tone * (.7 + .3 * t)
    sh = np.where(al > 0, sh, sh[al > 0].mean()); tuft = image('tuft', np.repeat(sh[..., None], 3, 2), al)
    me.calc_loop_triangles(); TR = [(t.vertices[:], t.area) for t in me.loop_triangles]; A = np.array([a for _, a in TR])
    E0 = lambda p: V3((math.copysign(.226, p.x), -2.036, 3.065))
    def length(p, n, w):
        L, t, hw = leg(w), tail(w), headw(w)
        if hw > .35: return .075 + .17 * ss(-2.0, -1.72, p.y) * ss(3.35, 3.1, p.z) if p.y > (-2.0 if p.z < 2.86 else -2.32) and (p - E0(p)).length > .13 and p.z < 3.42 else 0
        if t > .5: return .44
        neck = ss(.5, -.5, p.y); l = .22 + .14 * neck + .10 * ss(.4, .9, n.z) + .07 * ss(.3, .9, -n.z)
        return l * (1 - L * ss(2.5, 1.55, p.z)) + (.085 if L > .5 and p.z > .2 else 0)
    G = Bag(); cent = np.array([((P[t[0]] + P[t[1]] + P[t[2]]) / 3)[:] for t, _ in TR]); LN = np.array([length(V3(c), (NO[t[0]] + NO[t[1]] + NO[t[2]]).normalized(), W[t[0]]) for c, (t, _) in zip(cent, TR)]); pr = A * (LN > .05) * (.25 + 1.0 * LN + 2.2 * (LN < .13)); pr /= pr.sum()
    for k in rng.choice(len(TR), int(arg('--cards', 5200)), p=pr):
        t, _ = TR[k]; a, b = rng.random(2); a, b = (1 - a, 1 - b) if a + b > 1 else (a, b); c = 1 - a - b; p = P[t[0]] * a + P[t[1]] * b + P[t[2]] * c; n_ = (NO[t[0]] * a + NO[t[1]] * b + NO[t[2]] * c).normalized(); w = W[t[int(np.argmax([a, b, c]))]]; l = length(p, n_, w) * (.8 + .5 * rng.random())
        if l < .06: continue
        d = flow(p, n_, w); d = (d + n_.cross(d) * (rng.random() - .5) * .5).normalized(); s = n_.cross(d) * l * .5; lift = .17 + .16 * rng.random(); base = p - n_ * .03 - d * l * .25; mid = base + d * l * .75 + n_ * l * lift * .9; end = base + d * l * 1.45 + n_ * l * lift * 1.15
        col = coat(p, n_, w); tipc = mix(col, DARK, (.15 + .6 * rng.random()) * ss(.1, .9, n_.z)) if headw(w) < .3 else col; vr = .93 + .16 * rng.random(); g = [x * vr for x in col]
        G.put([T(q) for q in (base - s, base + s, mid + s, mid - s, end + s * .8, end - s * .8)], [[3, 2, 1, 0], [5, 4, 2, 3]], [(0, .5), (1, .5), (1, 0), (0, 0), (0, 1), (1, 1), (1, .5), (0, .5)], [[x * .88 for x in g]] * 2 + [g] * 2 + [[x * 1.1 for x in tipc]] * 2, [w] * 6, [N((n_ + d * .15).normalized())] * 6)
    G.make('Tufts', material('tufts', tuft, None, True))
    # eyes, teeth and claws
    B = Bag(); BV = BVHTree.FromPolygons([v[:] for v in P], F)
    for s in (1, -1):
        h = BV.ray_cast(V3((s * 2, -2.55, 3.2)), (V3((s * .10, -2.0, 3.055)) - V3((s * 2, -2.55, 3.2))).normalized())[0]; look = V3((s * .72, -.66, .16)).normalized(); print('## eye', h[:]); eye(B, T(h - look * .052), N(look), .072 * K, 'head', (.80, .50, .12), lid=(.012, .01, .009), flat=.74)
        for y, z, l, bn in ((-2.43, 2.68, .085, 'head'), (-2.37, 2.56, -.075, 'jaw')):
            x = s * .062; V, Fc, Uc = tube([T(V3((x, y, z + .03 * (1 if l > 0 else -1)))), T(V3((x * 1.05, y, z - l * .5))), T(V3((x, y + .03, z - l)))], [.019 * K, .013 * K, .002 * K], 6, up=V3((1, 0, 0))); B.put(V, Fc, Uc, [(.62, .56, .44)] * len(V), [bn] * len(V))
        for bn, side in ((f'f4{"L" if s > 0 else "R"}', 0), (f'b4{"L" if s > 0 else "R"}', 1)):
            pts = [p for p, w in zip(P, W) if w.get(bn, 0) > .6 and p.z < .2 and p.x * s > 0]; fr = min(p.y for p in pts); cx = sum(p.x for p in pts) / len(pts)
            for j in range(4): x = cx + (j - 1.5) * .085; o = abs(j - 1.5) * .045; V, Fc, Uc = tube([T(V3((x, fr + .05 + o, .09))), T(V3((x, fr - .03 + o, .07))), T(V3((x, fr - .08 + o, .02)))], [.026 * K, .02 * K, .003 * K], 5, up=V3((1, 0, 0))); B.put(V, Fc, Uc, [(.03, .026, .022)] * len(V), [bn] * len(V))
    B.make('Gloss', material('gloss', rough=.25)); bpy.data.objects.remove(src); bpy.data.objects.remove(rig)

# ================================================= the dhub: a fat spiny-tailed lizard of the gravel plains
def nearest(p, segs, soft):       # weights from how near each bone's line is
    d = []
    for n, a, b in segs: t = max(0, min(1, (p - a).dot(b - a) / max(1e-6, (b - a).length_squared))); d.append((n, (p - a - (b - a) * t).length))
    m = min(x for _, x in d); w = {n: math.exp(-(x - m) / soft) for n, x in d}; t = sum(w.values()); return {n: x / t for n, x in w.items() if x / t > .03}
def lizard():
    # x, half width, belly, back
    ST = [(36.6, .6, 9.0, 10.2), (36, 2.6, 8.0, 11.6), (34, 4.3, 7.2, 13.4), (31, 5.7, 6.5, 14.9), (27.5, 6.6, 6.1, 15.5), (24.5, 6.5, 6.0, 15.0), (21.5, 6.3, 5.6, 14.2), (18, 7.8, 4.8, 14.4), (13, 10.2, 3.6, 15.4), (6, 12.2, 2.9, 16.2), (-2, 12.3, 2.8, 16.2), (-8, 10.3, 3.3, 15.2), (-12.5, 7.4, 4.0, 13.5), (-16, 6.0, 4.0, 12.2), (-22, 5.9, 3.4, 11.3), (-30, 5.2, 2.7, 9.8), (-37, 4.0, 2.1, 7.9), (-43, 2.5, 1.7, 5.7), (-46, .7, 2.2, 3.9)]
    X = np.array([s[0] for s in ST])[::-1]; fx = lambda x, k: float(np.interp(x, X, np.array([s[k] for s in ST])[::-1])); sm = lambda x, k: (fx(x - 1.3, k) + fx(x, k) * 2 + fx(x + 1.3, k)) / 4
    V, F, n = [], [], 40; xs = list(np.arange(36.6, -46.1, -.75))
    for x in xs:
        w, lo, hi = sm(x, 1), sm(x, 2), sm(x, 3); cz = lo + (hi - lo) * .42
        for j in range(n): a = 2 * math.pi * j / n; c, s = math.cos(a), math.sin(a); y = w * math.copysign(abs(c) ** .85, c); z = cz + (hi - cz if s > 0 else cz - lo) * math.copysign(abs(s) ** .9, s); V.append((x, y, z))
    for i in range(len(xs) - 1):
        for j in range(n): F.append([i * n + j, i * n + (j + 1) % n, (i + 1) * n + (j + 1) % n, (i + 1) * n + j][::-1])
    F += [list(range(n)), list(range((len(xs) - 1) * n, len(xs) * n))[::-1]]; parts = [(V, F)]
    LEG = {}
    for s, q in ((1, 'L'), (-1, 'R')):
        fl = [(15.5, s * 6.5, 9.0), (14.5, s * 15, 9.2), (18.8, s * 18.5, 3.2), (21.0, s * 19.2, 1.0)]; bl = [(-9, s * 6, 8.8), (-5.2, s * 15.5, 9.8), (-12.5, s * 19, 4.2), (-9.3, s * 20.4, 1.1)]; LEG[q] = (fl, bl)
        for L, R in ((fl, (4.3, 3.1, 2.1, 1.9)), (bl, (5.6, 4.1, 2.5, 2.1))):
            path, rad = [], []
            for i in range(3):
                for k in range(4): t = k / 4; path.append(V3(L[i]).lerp(V3(L[i + 1]), t)); rad.append((R[i] + (R[i + 1] - R[i]) * t) * (1 + .14 * math.sin(math.pi * t) * (i < 2)))
            path.append(V3(L[3])); rad.append(R[3]); path.append(V3(L[3]) + V3((1.2, 0, 0))); rad.append(R[3] * .8); parts.append(tube(path, rad, 14)[:2]); hub = V3(L[3])
            for k in range(5): a = math.radians((-46, -20, 2, 24, 52)[k] * s + (10 * s)); d = V3((math.cos(a), math.sin(a), 0)); ln = (3.6, 4.9, 5.4, 4.8, 3.4)[k]; parts.append(tube([hub, hub + d * ln * .5 + V3((0, 0, .75)), hub + d * ln + V3((0, 0, -.15))], [1.05, .85, .62], 8)[:2])
    # the brow over each eye, the jowls
    for s in (1, -1): parts.append(ball((30.6, s * 4.2, 13.5), 2.1, 14, 9, (1.25, .8, .75))[:2]); parts.append(ball((25.2, s * 4.6, 8.6), 3.2, 14, 9, (1.3, .9, .9))[:2])
    vs, fs = [], []
    for a, b in parts: k = len(vs); vs += [tuple(p) for p in a]; fs += [[i + k for i in f] for f in b]
    me = bpy.data.meshes.new('b'); me.from_pydata(vs, [], fs); o = bpy.data.objects.new('b', me); scn.collection.objects.link(o); bpy.context.view_layer.objects.active = o; o.select_set(True)
    bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free()
    m = o.modifiers.new('r', 'REMESH'); m.mode = 'VOXEL'; m.voxel_size = .42; bpy.ops.object.modifier_apply(modifier='r'); m = o.modifiers.new('s', 'SMOOTH'); m.factor = .5; m.iterations = 4; bpy.ops.object.modifier_apply(modifier='s'); me = o.data
    def dent(p, n):        # the line of the mouth, folds of loose skin on the neck and the flanks, the ear
        d = 0; s = abs(p.y); 
        if p.x > 25: line = 9.1 + .05 * max(0, 36 - p.x) ** 1.1 - .25 * ss(28, 25, p.x); d -= .62 * math.exp(-((p.z - line) / .33) ** 2) * ss(25, 27, p.x)
        if s > 2: d -= .9 * math.exp(-((p.x - 24.3) / .7) ** 2 - ((p.z - 11.6) / 1.5) ** 2)
        nk = ss(25, 22.5, p.x) * ss(14.5, 18, p.x); d += nk * .42 * math.sin(p.x * 2.1 + .5 * math.sin(p.z * .7) + s * .25); fl = ss(-9, -5, p.x) * ss(13, 9, p.x) * ss(6, 9, s); d += fl * .30 * math.sin(p.z * 2.0 + .8 * math.sin(p.x * .5))
        d += .14 * nz(p, .35) + .1 * nz(p, .9); return d
    for v, n_ in [(v, v.normal.copy()) for v in me.vertices]: v.co += n_ * dent(v.co, n_)
    m = o.modifiers.new('d', 'DECIMATE'); m.ratio = float(arg('--tris', 11000)) / sum(len(p.vertices) - 2 for p in me.polygons); bpy.ops.object.modifier_apply(modifier='d'); me = o.data
    bone('hips', (-8, 0, 9), (4, 0, 9.5)); bone('chest', (4, 0, 9.5), (18, 0, 9.5), 'hips'); bone('neck', (18, 0, 9.8), (24.5, 0, 10.4), 'chest'); bone('head', (24.5, 0, 10.4), (36, 0, 9.8), 'neck'); pr = 'hips'
    for i, (a, b) in enumerate([(-12, -21), (-21, -30), (-30, -38), (-38, -46)]): bone(f'tail{i+1}', (a, 0, fx(a, 2) * .6 + fx(a, 3) * .4), (b, 0, fx(b, 2) * .6 + fx(b, 3) * .4), pr); pr = f'tail{i+1}'
    for q in 'LR':
        for L, k, p in ((LEG[q][0], 'f', 'chest'), (LEG[q][1], 'b', 'hips')):
            for i in range(3): bone(f'{k}{i+1}{q}', L[i], V3(L[i + 1]) + (V3((4, 0, 0)) if i == 2 else V3()), p if i == 0 else f'{k}{i}{q}')
    SG = [(n, h, t) for n, h, t, _ in BONES]; side = lambda n, y: not (n[-1] in 'LR' and (y > 0) != (n[-1] == 'L'))
    def wt(p):
        mid = [g for g in SG if g[0][-1] not in 'LR']; legs = [g for g in SG if g[0][-1] in 'LR' and side(g[0], p.y)]; w = nearest(p, mid, 1.6); L = nearest(p, legs, .9); body = ss(8.5, 12.5, abs(p.y)); inx = 1 if p.x > -20 else 0; out = {k: x * (1 - body * inx) for k, x in w.items()}
        for k, x in L.items(): out[k] = out.get(k, 0) + x * body * inx
        return out
    TAN, PALE, DK, OR = (.50, .375, .20), (.70, .60, .42), (.115, .088, .06), (.62, .36, .11)
    def skin(p, n):
        k = nz(p, .28); c = mix(TAN, PALE, ss(.1, -.6, n.z)); sp = ss(.12, .34, nz((p.x * .9, p.y * .9, p.z), .36) + .25 * nz(p, .8)); up = ss(-.1, .5, n.z); c = mix(c, DK, .75 * sp * up * ss(28, 20, p.x)); oc = ss(.25, .45, nz((p.x + 40, p.y, p.z), .42)); c = mix(c, OR, .6 * oc * up)
        if p.x < -14: c = mix(c, DK, .5 * ss(.3, -1, math.sin((p.x + 14) * 2 * math.pi / 2.75)) * up)
        if p.x > 24: c = mix(c, mix(DK, TAN, .45), .55 * up); c = mix(c, [.05, .04, .03], .8 * math.exp(-((p.x - 24.3) / .7) ** 2 - ((p.z - 11.6) / 1.4) ** 2) if abs(p.y) > 2 else 0)
        if p.z < 5 and abs(p.y) > 12: c = mix(c, DK, .4)
        return [max(0, x * (1 + .3 * k + .25 * nz(p, 1.7))) for x in c]
    h1, id1 = cells(512, 26, .7); al = .68 + .36 * h1 * (.72 + .45 * id1); scT, scN = image('scales', np.repeat(al[..., None], 3, 2) * np.array([1.02, 1, .96])), image('scalesN', normalmap(wrapblur(h1, (1, 1)), 3.2)); U = []
    for p in me.polygons:
        k = max(range(3), key=lambda i: abs(p.normal[i])); a = [i for i in range(3) if i != k]
        for i in p.vertices: U.append((me.vertices[i].co[a[0]] * .082, me.vertices[i].co[a[1]] * .082))
    P = [v.co.copy() for v in me.vertices]; add('Body', P, [list(p.vertices) for p in me.polygons], U, [skin(p, v.normal) for p, v in zip(P, me.vertices)], [wt(p) for p in P], material('scales', scT, scN, rough=.7)); bpy.data.objects.remove(o)
    # whorls of spines round the tail, and a row along the flanks and the thighs
    S = Bag()
    def spine(p, d, l, r, w, c):
        d = V3(d).normalized(); s = d.cross(V3((0, 0, 1))); s = s.normalized() if s.length > .1 else V3((0, 1, 0)); u = s.cross(d); V = [p + (s * math.cos(a) + u * math.sin(a)) * r - d * .3 for a in (0, 1.257, 2.513, 3.77, 5.027)] + [p + d * l]; F = [[i, (i + 1) % 5, 5] for i in range(5)]; S.put(V, F, [(.1 + .06 * j, .1 + .1 * (j == 2)) for _ in F for j in range(3)], [[x * .75 for x in c]] * 5 + [mix(c, (.75, .68, .52), .55)], [w] * 6)
    x = -14.5; r_ = 0
    while x > -45:
        w, lo, hi = sm(x, 1), sm(x, 2), sm(x, 3); cz = lo + (hi - lo) * .42; m = int(8 + w * 1.9)
        for j in range(m):
            a = math.radians(-28) + (j + .5 * (r_ % 2)) / m * math.radians(236); c, s = math.cos(a), math.sin(a); p = V3((x, w * c * .96, cz + (hi - cz if s > 0 else cz - lo) * s * .96)); o_ = V3((0, c, s)); l = (1.5 + 1.25 * abs(c)) * (.55 + .08 * w) * (1 + .2 * rng.random()); spine(p, o_ * .85 + V3((-1, 0, 0)), l * 1.25, .62 * (.5 + .09 * w), wt(p), mix(TAN, DK, .25 + .3 * rng.random()))
        x -= 2.75 * (.62 + .07 * w); r_ += 1
    S.make('Spines', material('scales2', scT, rough=.7), flat=True); B = Bag()
    for s in (1, -1):
        eye(B, (30.9, s * 5.05, 12.9), (.42, s * .9, .12), 1.18, 'head', (.34, .19, .06), lid=(.10, .075, .05)); V, Fc, Uc = ball((35.5, s * 1.5, 11.0), .34, 8, 5); B.put(V, Fc, Uc, [(.01, .01, .01)] * len(V), ['head'] * len(V)); q = 'L' if s > 0 else 'R'
        for L, k in ((LEG[q][0], 'f'), (LEG[q][1], 'b')):
            hub = V3(L[3])
            for j in range(5): a = math.radians((-46, -20, 2, 24, 52)[j] * s + 10 * s); d = V3((math.cos(a), math.sin(a), 0)); ln = (3.6, 4.9, 5.4, 4.8, 3.4)[j]; e = hub + d * ln; V, Fc, Uc = tube([e + V3((0, 0, .1)), e + d * .9 + V3((0, 0, .25)), e + d * 2.0 + V3((0, 0, -.55))], [.5, .36, .04], 6); B.put(V, Fc, Uc, [(.045, .035, .025)] * len(V), [f'{k}3{q}'] * len(V))
    B.make('Gloss', material('gloss', rough=.25))

# ================================================= the scorpion: the black fat-tailed one of Arabia
def scorpion():
    BLK, BR, LEGC = (.040, .029, .024), (.105, .058, .030), (.20, .105, .045); E = Bag()
    h1, i1 = cells(256, 30, .9); h2 = wrapblur(rng.random((256, 256)), (2, 2)); gr = .78 + .22 * (h1 > .86) * i1 + (h2 - h2.mean()) * 1.3; im, nm = image('chitin', np.repeat(np.clip(gr, .4, 1.1)[..., None], 3, 2)), image('chitinN', normalmap(wrapblur((h1 > .8) * i1, (1, 1)) + h2 * .6, .7))
    def part(path, rad, b, c=BLK, n=14, keel=0, kn=8, tip=None):
        k = (lambda a, i: 1 + keel * max(0, math.cos(a * kn)) ** 4) if keel else None; V, F, U = tube(path, rad, n, .085, True, sect=k); cz = [V3(p) for p in path]; C = []
        for i, v in enumerate(V): t = i // n / (len(path) - 1); x = nz(v, .4) * .35; C.append([max(0, q * (1 + x)) for q in (mix(c, tip, ss(.45, 1, t)) if tip else mix(c, BR, .55 * ss(.25, 0, t) + .45 * ss(.82, 1, t)))])
        E.put(V, F, U, C, [b] * len(V) if isinstance(b, str) else [b(v) for v in V])
    def seg(a, b, r0, r1, rm, m=7):     # one piece of armour: narrow where it meets the next, swollen in the middle
        a, b = V3(a), V3(b); return [a.lerp(b, i / (m - 1)) for i in range(m)], [(lambda t: tuple((p0 + (p1 - p0) * t) + (pm - (p0 + p1) / 2) * math.sin(math.pi * t) ** .75 for p0, p1, pm in zip(r0, r1, rm)))(i / (m - 1)) for i in range(m)]
    # the carapace with its raised middle, seven overlapping plates, the belly
    bone('body', (-10, 0, 9), (10, 0, 9)); bone('head', (10, 0, 9), (22, 0, 9), 'body'); bone('abd', (-4, 0, 9), (-17, 0, 9.5), 'body')
    part([(8, 0, 9.3), (10, 0, 9.5), (14, 0, 9.6), (18, 0, 9.3), (21, 0, 8.9), (22.6, 0, 8.6)], [(7.6, 2.6), (7.9, 3.9), (7.3, 4.0), (6.2, 3.5), (4.9, 2.6), (3.2, 1.3)], 'head', n=22, keel=.03, kn=6)
    for i in range(7):
        x = 9.5 - i * 3.45; w = (7.9, 8.7, 9.2, 9.3, 8.8, 7.8, 6.3)[i]; h = (3.9, 4.2, 4.4, 4.4, 4.2, 3.9, 3.5)[i]; part([(x + .6, 0, 9.3), (x, 0, 9.5), (x - 2, 0, 9.65), (x - 3.5, 0, 9.75), (x - 3.9, 0, 9.5)], [(w * .8, h * .7), (w * .93, h * .92), (w, h), (w * 1.02, h * 1.04), (w * .9, h * .8)], 'body' if i < 3 else 'abd', n=22, keel=.035, kn=10)
    # the tail: five thick ridged joints, curving up over the back, then the sting
    Q = [(-15.5, 9.6), (-22.5, 12.2), (-27.5, 18.6), (-28.3, 27.2), (-24.2, 35.4), (-15.6, 40.8)]; TR = [3.5, 3.9, 4.25, 4.35, 4.0]; pr = 'abd'
    for i in range(5):
        a, b = V3((Q[i][0], 0, Q[i][1])), V3((Q[i + 1][0], 0, Q[i + 1][1])); bone(f'tail{i+1}', a, b, pr); pr = f'tail{i+1}'; r = TR[i]; part(*seg(a, b, (r * .66, r * .62), (r * .74, r * .70), (r * 1.06, r)), f'tail{i+1}', n=16, keel=.10, kn=8)
    a = V3((-15.6, 0, 40.8)); bone('sting', a, (-5, 0, 37), 'tail5'); part([a, a + V3((1.4, 0, .5)), a + V3((4, 0, .5)), a + V3((6.4, 0, -.5)), a + V3((8.2, 0, -2.4))], [(1.6, 1.5), (3.0, 2.8), (3.5, 3.3), (2.5, 2.4), (1.1, 1.1)], 'sting', c=BR, n=14); part([a + V3((7.9, 0, -2.0)), a + V3((9.6, 0, -4.2)), a + V3((10.2, 0, -6.9)), a + V3((9.5, 0, -9.4))], [(1.2, 1.2), (.85, .85), (.5, .5), (.05, .05)], 'sting', c=BR, n=10, tip=(.012, .009, .008))
    # the arms with their pincers
    for s, q in ((1, 'L'), (-1, 'R')):
        J = [(17, s * 5.5, 8.4), (20.5, s * 13.5, 9.6), (30.5, s * 15.5, 10.2)]; bone(f'arm1{q}', J[0], J[1], 'head'); bone(f'arm2{q}', J[1], J[2], f'arm1{q}'); w0 = V3(J[2]); out = V3((1, -s * .18, -.03)).normalized(); bone(f'claw{q}', w0, w0 + out * 15, f'arm2{q}')
        part(*seg(J[0], J[1], (1.9, 1.8), (2.1, 2.0), (2.6, 2.3)), f'arm1{q}', keel=.07, kn=5); part(*seg(J[1], J[2], (2.0, 1.9), (2.2, 2.1), (3.1, 2.7)), f'arm2{q}', keel=.07, kn=5)
        part(*seg(w0 - out * .4, w0 + out * 10.5, (1.9, 1.8), (2.6, 2.2), (4.9, 3.7)), f'claw{q}', n=18, keel=.05, kn=7); side = V3((.18 * s, 1, 0)).normalized() * s; f0 = w0 + out * 9.5
        fing = lambda o_, k: [f0 + side * (o_ * 1.9), f0 + out * 4 + side * o_ * 3.3, f0 + out * 8.6 + side * o_ * 2.9, f0 + out * 13 + side * o_ * .5]
        part(fing(1, 1), [(1.75, 1.7), (1.35, 1.35), (.95, 1.0), (.12, .15)], f'claw{q}', n=12, tip=(.016, .012, .01)); bone(f'thumb{q}', f0 - side * 1.9, f0 + out * 10 - side * .5, f'claw{q}'); part(fing(-1, 1), [(1.65, 1.6), (1.3, 1.3), (.9, .95), (.12, .15)], f'thumb{q}', n=12, tip=(.016, .012, .01))
        # four legs a side: up from the body, a knee, then down to the point
        for i in range(4):
            x = 14.5 - i * 4.2; an = math.radians((38, 12, -14, -40)[i]); d = V3((math.sin(an), math.cos(an) * s, 0)); L = (13, 14, 15.5, 17)[i]; a = V3((x, s * 6.3, 7.4)); k = a + d * L * .46 + V3((0, 0, 7.0)); m = a + d * L * .92 + V3((0, 0, .4)); f = a + d * L * 1.16 + V3((0, 0, -7.2)); bone(f'l{i+1}a{q}', a, k, 'body'); bone(f'l{i+1}b{q}', k, f, f'l{i+1}a{q}')
            part(*seg(a, k, (1.25, 1.35), (1.0, 1.1), (1.35, 1.75), 5), f'l{i+1}a{q}', c=LEGC, n=8); part(*seg(k, m, (1.0, 1.1), (.72, .75), (1.1, 1.3), 5), f'l{i+1}b{q}', c=LEGC, n=8); part([m, m.lerp(f, .55), f], [(.72, .72), (.52, .52), (.1, .1)], f'l{i+1}b{q}', c=LEGC, n=7)
        part([(21, s * 1.7, 8.3), (23.5, s * 2.0, 8.1), (25.6, s * 1.5, 7.4)], [(1.55, 1.5), (1.3, 1.3), (.25, .3)], 'head', c=BR, n=10)
    E.make('Armour', material('chitin', im, nm, rough=.35)); B = Bag()
    for s in (1, -1):
        for p, r in (((15.2, s * 1.05, 13.35), .78), ((20.9, s * 3.5, 10.3), .42), ((20.2, s * 4.1, 10.5), .36)): V, F, U = ball(p, r, 12, 8); B.put(V, F, U, [(.006, .006, .007)] * len(V), ['head'] * len(V))
    B.make('Gloss', material('gloss', rough=.1))

{'wolf': wolf, 'lizard': lizard, 'scorpion': scorpion}[WHO]()
if WHO == 'wolf':      # the fur covers it: half the corners do
    o = OBJ[0]; bpy.context.view_layer.objects.active = o; m = o.modifiers.new('d', 'DECIMATE'); m.ratio = .5; bpy.ops.object.modifier_apply(modifier='d')
# ------------------------------------------------ outward faces, and the shade of what stands close (as on Nasser)
for o in OBJ:
    if o.name in ('Spines', 'Armour', 'Gloss') or (WHO == 'lizard' and o.name == 'Body'): b = bmesh.new(); b.from_mesh(o.data); bmesh.ops.recalc_face_normals(b, faces=b.faces); b.to_mesh(o.data); b.free()
av, af = [], []
for o in OBJ:
    if o.name in ('Tufts', 'Gloss', 'Spines'): continue
    n = len(av); av += [v.co[:] for v in o.data.vertices]; af += [list(i + n for i in p.vertices) for p in o.data.polygons]
AB = BVHTree.FromPolygons(av, af); DR = []
for i in range(36): z = 1 - (i + .5) / 18; a = i * 2.39996; q = math.sqrt(1 - z * z); DR.append(V3((math.cos(a) * q, math.sin(a) * q, z)))
for o in OBJ:
    cn = [n.vector.copy() for n in o.data.corner_normals] if o.name == 'Tufts' else None; first = {}
    if cn:
        for l in o.data.loops: first.setdefault(l.vertex_index, cn[l.index])
    for v, c in zip(o.data.vertices, o.data.color_attributes['Col'].data):
        n = first.get(v.index, v.normal) if cn else v.normal; p = v.co + n * (.5 if cn else .16); w = hit = 0
        if o.name != 'Gloss':
            for d in DR:
                g = d.dot(n)
                if g > .08: w += g; h = AB.ray_cast(p, d, 11); hit += g * (1 - h[3] / 11) ** .6 if h[0] else 0; hit += g * .55 * max(0, -d.z) * max(0, 1 - p.z / 30)
        k = 1 - (.38 if o.name == 'Tufts' else .6) * min(1, hit / max(w, .01)); c.color = tuple(max(0, (x if WHO == 'wolf' else max(0, x) ** .56) * k) for x in c.color[:3]) + (1,)      # the game reads them as painted
# ------------------------------------------------ the skeleton, and out
ad = bpy.data.armatures.new('Rig'); arm = bpy.data.objects.new('Rig', ad); scn.collection.objects.link(arm); bpy.context.view_layer.objects.active = arm; bpy.ops.object.mode_set(mode='EDIT')
for n, h, t, p in BONES:
    b = ad.edit_bones.new(n); b.head, b.tail = h, t
    if p: b.parent = ad.edit_bones[p]
bpy.ops.object.mode_set(mode='OBJECT')
for o in OBJ: o.parent = arm; m = o.modifiers.new('rig', 'ARMATURE'); m.object = arm
for o in bpy.data.objects: o.select_set(o is arm or o in OBJ)
bpy.ops.export_scene.gltf(filepath=OUT, export_format='GLB', use_selection=True, export_animations=False, export_skins=True, export_yup=True, export_image_format='AUTO', export_vertex_color='ACTIVE', export_all_vertex_colors=False)
print('##', WHO, {o.name: sum(len(p.vertices) - 2 for p in o.data.polygons) for o in OBJ}, 'total', sum(len(p.vertices) - 2 for o in OBJ for p in o.data.polygons), os.path.getsize(OUT) // 1024, 'KB', len(BONES), 'bones')
if PRE:
    os.makedirs(PRE, exist_ok=True); S = scn; S.render.engine = 'CYCLES'; S.cycles.samples = 20; S.cycles.use_denoising = False; S.view_settings.view_transform = 'Standard'; w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.72, .8, .95, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .7
    l = bpy.data.objects.new('l', bpy.data.lights.new('l', 'SUN')); l.data.energy = 2.8; l.data.color = (1, .92, .8); l.rotation_euler = (.6, .5, .2); S.collection.objects.link(l); c = bpy.data.objects.new('c', bpy.data.cameras.new('c')); S.collection.objects.link(c); S.camera = c; c.data.type = 'ORTHO'; c.data.clip_end = 900
    hd = {'wolf': (22, 0, 31), 'lizard': (29, 0, 11), 'scorpion': (20, 0, 10)}[WHO]
    for n, d, at, sc in (('side', (0, -1, .08), (0, 0, 17), 92), ('q', (.75, -.6, .35), (0, 0, 15), 88), ('back', (-.7, .6, .6), (0, 0, 15), 88), ('head', (.8, -.75, .25), hd, 30)):
        d = V3(d).normalized(); c.location = V3(at) + d * 300; c.rotation_euler = d.to_track_quat('Z', 'Y').to_euler(); c.data.ortho_scale = sc; S.render.resolution_x, S.render.resolution_y = 620, 480; S.render.filepath = os.path.join(os.path.abspath(PRE), WHO + '_' + n + '.png'); bpy.ops.render.render(write_still=True)
