# ناصر الواقعي: جسم ولد من بيانات MakeHuman (CC0، من حزمة npm ‏ara3d-data)، بثوب السفر الأزرق واللثمة الحمراء والحزام والشنطة،
# على عظام اللعبة بأسمائها نفسها، فتعمل عليه حركات src/gl/hero-rig.js وsrc/ow/hero.js كما هي.
#   blender -b --factory-startup -P tools/blender/nasser_real.py -- --src <ara3d-data/assets> --tex <خامات> --out assets/real/nasser.glb [--preview DIR]
import bpy, sys, os, gzip, struct, json, math, numpy as np
from mathutils import Matrix, Vector
argv = sys.argv[sys.argv.index('--') + 1:]
arg = lambda k, d=None: argv[argv.index(k) + 1] if k in argv else d
A, TEX, OUT, PRE = arg('--src') + '/', arg('--tex') + '/', arg('--out'), arg('--preview')
H = 44.6; R = math.radians; rng = np.random.default_rng(5)
DT = {'f32': '<f4', 'u32': '<u4', 'u16': '<u2', 'i16': '<i2', 'u8': 'u1', 'i8': 'i1', 'Float32Array': '<f4', 'Uint32Array': '<u4', 'Uint16Array': '<u2', 'Int16Array': '<i2', 'Uint8Array': 'u1', 'Int8Array': 'i1', 'Int32Array': '<i4'}
def pack(f):
    b = open(A + f, 'rb').read(); b = gzip.decompress(b) if b[:2] == b'\x1f\x8b' else b
    n = struct.unpack('<I', b[4:8])[0]; j = json.loads(b[8:8 + n].decode()); o = b[8 + n:]
    return j['meta'], {a['name']: np.frombuffer(o, DT[a['type']], a['length'], a['offset']).copy() for a in j['arrays']}
BM, BA = pack('base.pack'); TM, TA = pack('targets.pack'); D16 = [(TA[c + 'lo'].astype(int) | TA[c + 'hi'].astype(int) << 8) for c in 'xyz']
def morph(P, k, v):
    s, n, f = TM['targets'][k][:3]; i = np.cumsum(TA['idx'][s:s + n].astype(int))
    for c in range(3): np.add.at(P[:, c], i, (np.cumsum(D16[c][s:s + n]) & 65535).astype('u2').astype('i2').astype(float) * f * v)

# ------------------------------------------------ the boy: about twelve, lean, an Arab mix of the three families of faces
P = BA['positions'].reshape(-1, 3).astype(float)
for age, q in (('child', .9), ('young', .1)):
    for e, x in (('caucasian', .68), ('african', .22), ('asian', .10)): morph(P, f'macrodetails/{e}-male-{age}', x * q)
    morph(P, f'macrodetails/universal-male-{age}-averagemuscle-averageweight', .7 * q); morph(P, f'macrodetails/universal-male-{age}-averagemuscle-minweight', .3 * q)
for k, v in json.loads(arg('--shape', '{"head/head-oval":0.35,"eyebrows/eyebrows-angle-up":0.3,"eyebrows/eyebrows-trans-up":0.35,"head/head-scale-horiz-incr":0.15,"expression/units/caucasian/mouth-corner-puller":0.4}')).items(): morph(P, k, v)
BL = P.copy()
for s in ('left', 'right'): morph(BL, f'expression/units/caucasian/eye-{s}-closure', 1.0)
BL -= P
J = {k: P[v].mean(0) for k, v in BM['joints'].items()}; BN = BM['bones']; PAR = {b['name']: b['parent'] for b in BN}; NV = len(P)
W = np.zeros((NV, len(BN)))
for v in range(NV):
    a, b = BA['wOff'][v], BA['wOff'][v + 1]; W[v, BA['wBone'][a:b]] = BA['wVal'][a:b]
W /= np.maximum(W.sum(1, keepdims=True), 1e-9); IDX = {b['name']: i for i, b in enumerate(BN)}

PU = P.copy()                                     # the body before it is posed: the clothes are fitted on it, then posed with it
# ------------------------------------------------ from the spread pose to a boy at ease: arms down, fingers curled (the right hand round his staff)
def rot(ax, a):
    ax = ax / np.linalg.norm(ax); c, s = math.cos(a), math.sin(a); x, y, z = ax
    return np.array([[c + x*x*(1-c), x*y*(1-c) - z*s, x*z*(1-c) + y*s], [y*x*(1-c) + z*s, c + y*y*(1-c), y*z*(1-c) - x*s], [z*x*(1-c) - y*s, z*y*(1-c) + x*s, c + z*z*(1-c)]])
LOC = {}
def turn(b, ax, a): LOC[b] = rot(np.array(ax, float), a) @ LOC.get(b, np.eye(3))
for s, n in ((1, 'L'), (-1, 'R')):
    turn(f'upperarm01.{n}', (0, 0, 1), -s * R(33)); turn(f'lowerarm01.{n}', (0, 0, 1), -s * R(2)); turn(f'upperarm01.{n}', (1, 0, 0), -R(2)); turn(f'lowerarm01.{n}', (1, 0, 0), R(float(arg('--elbow', 20))))
    ax = J[f'wrist.{n}____head'] - J[f'lowerarm01.{n}____head']; turn(f'lowerarm02.{n}', ax, s * R(float(arg('--twist', 42)))); turn(f'wrist.{n}', ax, s * R(float(arg('--twist', 42)) * .6))
    turn(f'upperleg01.{n}', (0, 0, 1), -s * R(4.5)); turn(f'foot.{n}', (0, 0, 1), s * R(4.5))
    mid = J[f'finger3-2.{n}____head'] - J[f'finger3-1.{n}____head']; across = J[f'finger2-1.{n}____head'] - J[f'finger5-1.{n}____head']
    for f in range(2, 6):
        for q in (1, 2, 3):
            b = f'finger{f}-{q}.{n}'
            if b in IDX: turn(b, across * s, (R((58, 72, 42)[q - 1]) if n == 'R' else R((26, 32, 20)[q - 1] + f * 1.5)))
    ta = np.cross(J[f'finger1-2.{n}____head'] - J[f'finger1-1.{n}____head'], mid)
    for q in (2, 3): turn(f'finger1-{q}.{n}', ta, R(26 if n == 'R' else 10))
G = {}
def glob(b):
    if b in G: return G[b]
    M = np.eye(4); h = J[b + '____head']; L = LOC.get(b, np.eye(3)); M[:3, :3] = L; M[:3, 3] = h - L @ h
    G[b] = (glob(PAR[b]) if PAR.get(b) in IDX else np.eye(4)) @ M; return G[b]
MAT = np.stack([glob(b['name']) for b in BN])
def skin(X, WW): return np.einsum('vb,bij,vj->vi', WW, MAT[:, :3, :], np.c_[X, np.ones(len(X))])
JP = {b['name']: (G[PAR[b['name']]] if PAR.get(b['name']) in IDX else np.eye(4)) @ np.r_[J[b['name'] + '____head'], 1] for b in BN}
BL = np.einsum('vb,bij,vj->vi', W, MAT[:, :3, :3], BL); P = skin(P, W)
body = np.unique(BA['faceVerts']); y0, y1 = P[body, 1].min(), P[body, 1].max(); K = H / (y1 - y0)
toB = lambda X: np.c_[X[:, 0], -X[:, 2], X[:, 1] - y0] * K
jb = lambda n: Vector(toB(JP[n][None, :3])[0])

# ------------------------------------------------ the game's skeleton, its joints where this body has them
bpy.ops.wm.read_factory_settings(use_empty=True); scn = bpy.context.scene
bpy.ops.object.armature_add(enter_editmode=True); arm = bpy.context.object; arm.name = arm.data.name = 'Rig'; eb = arm.data.edit_bones; eb.remove(eb[0]); JT = {}
def bone(n, h, t, p=None, deform=True):
    b = eb.new(n); b.head, b.tail, b.use_deform = h, t, deform; JT[n] = (Vector(h), Vector(t))
    if p: b.parent = eb[p]
hip = (jb('upperleg01.L') + jb('upperleg01.R')) / 2; hip.x = 0; ch = jb('spine04'); ch.x = 0; nk = jb('neck01'); nk.x = 0; hd = jb('head'); hd.x = 0
bone('root', (0, 0, 0), (0, 1.5, 0), None, False); bone('hips', hip, ch, 'root'); bone('chest', ch, nk, 'hips'); bone('neck', nk, hd, 'chest'); bone('head', hd, (0, hd.y, H), 'neck')
for s in 'LR':
    bone(f'upperarm.{s}', jb(f'upperarm01.{s}'), jb(f'lowerarm01.{s}'), 'chest'); bone(f'forearm.{s}', jb(f'lowerarm01.{s}'), jb(f'wrist.{s}'), f'upperarm.{s}')
    w = jb(f'wrist.{s}'); m = jb(f'finger3-1.{s}'); g = sum((jb(f'finger{k}-{q}.{s}') for k in (2, 3, 4) for q in (1, 2, 3)), Vector()) / 9; bone(f'hand.{s}', g, g + (m - w) * .8, f'forearm.{s}')     # the joint is set in the middle of the closed fingers: the staff is held there
    bone(f'thigh.{s}', jb(f'upperleg01.{s}'), jb(f'lowerleg01.{s}'), 'hips'); bone(f'shin.{s}', jb(f'lowerleg01.{s}'), jb(f'foot.{s}'), f'thigh.{s}')
    f = jb(f'foot.{s}'); bone(f'foot.{s}', f, f + Vector((0, -4.5, -f.z * .8)), f'shin.{s}')
bpy.ops.object.mode_set(mode='OBJECT'); NAMES = [n for n in JT if n != 'root']; NI = {n: i for i, n in enumerate(NAMES)}
MIX = {'root': {'hips': 1}, 'pelvis.L': {'hips': 1}, 'pelvis.R': {'hips': 1}, 'spine05': {'hips': .8, 'chest': .2}, 'spine04': {'hips': .42, 'chest': .58}, 'spine03': {'hips': .12, 'chest': .88}, 'spine02': {'chest': 1}, 'spine01': {'chest': 1}, 'neck01': {'neck': .7, 'chest': .3}, 'neck02': {'neck': 1}, 'neck03': {'neck': .5, 'head': .5}, 'head': {'head': 1}}
for s in 'LR': MIX |= {f'clavicle.{s}': {'chest': 1}, f'shoulder01.{s}': {'chest': .75, f'upperarm.{s}': .25}, f'upperarm01.{s}': {f'upperarm.{s}': 1}, f'lowerarm01.{s}': {f'forearm.{s}': 1}, f'wrist.{s}': {f'forearm.{s}': 1}, f'upperleg01.{s}': {f'thigh.{s}': 1}, f'lowerleg01.{s}': {f'shin.{s}': 1}, f'foot.{s}': {f'foot.{s}': 1}}
C = np.zeros((len(BN), len(NAMES)))
for b in BN:
    n = b['name']
    while n not in MIX: n = PAR[n]
    for k, v in MIX[n].items(): C[IDX[b['name']], NI[k]] = v
GW = W @ C

# ------------------------------------------------ meshes
OBJ = []
def image(path, size, name, fn=None, alpha=False):
    im = bpy.data.images.load(path); im.scale(*((size, size) if isinstance(size, int) else size)); px = np.empty(len(im.pixels), 'f4'); im.pixels.foreach_get(px); px = px.reshape(im.size[1], im.size[0], 4)
    if fn is not None: px = fn(px)
    o = bpy.data.images.new(name, im.size[0], im.size[1], alpha=alpha); o.pixels.foreach_set(px.astype('f4').ravel()); o.file_format = 'PNG' if alpha else 'JPEG'; o.update(); o.pack(); bpy.data.images.remove(im); return o
def material(n, img, nrm=None, alpha=False, rough=.8):
    M = bpy.data.materials.new(n); M.use_nodes = True; t = M.node_tree; b = t.nodes['Principled BSDF']; b.inputs['Roughness'].default_value = rough
    i = t.nodes.new('ShaderNodeTexImage'); i.image = img; t.links.new(i.outputs[0], b.inputs['Base Color'])
    if alpha: t.links.new(i.outputs[1], b.inputs['Alpha'])
    if nrm:
        j = t.nodes.new('ShaderNodeTexImage'); j.image = nrm; nrm.colorspace_settings.name = 'Non-Color'; q = t.nodes.new('ShaderNodeNormalMap'); t.links.new(j.outputs[0], q.inputs['Color']); t.links.new(q.outputs[0], b.inputs['Normal'])
    return M
def add(name, V, faces, uvs, w, M, blink=None, z=True):
    me = bpy.data.meshes.new(name); me.from_pydata(V.tolist(), [], faces); l = me.uv_layers.new(name='UVMap'); l.data.foreach_set('uv', np.array(uvs, 'f4').ravel()); me.materials.append(M); me.polygons.foreach_set('use_smooth', [True] * len(faces))
    o = bpy.data.objects.new(name, me); scn.collection.objects.link(o)
    top = np.argsort(-w, 1)[:, :4]
    for i, n in enumerate(NAMES):
        g = None
        for v in np.nonzero((top == i).any(1) & (w[:, i] > .004))[0]: g = g or o.vertex_groups.new(name=n); g.add([int(v)], float(w[v, i]), 'REPLACE')
    if blink is not None: o.shape_key_add(name='Basis'); k = o.shape_key_add(name='blink'); k.value = 0; k.data.foreach_set('co', (V + blink).astype('f4').ravel())
    o.parent = arm; m = o.modifiers.new('rig', 'ARMATURE'); m.object = arm; OBJ.append(o); return o
def build(sizes, fv, fu, uv, drop=()):
    drop = set(int(x) for x in drop); F, U, k = [], [], 0
    for s in map(int, sizes):
        q, w = fv[k:k + s].tolist(), fu[k:k + s]; k += s; u = list(dict.fromkeys(q))
        if len(u) < 3 or any(v in drop for v in u): continue
        F.append(u); U += [uv[w[q.index(v)]] for v in u]
    used = sorted({v for f in F for v in f}); mp = {v: i for i, v in enumerate(used)}; return used, [[mp[v] for v in f] for f in F], U
def proxy(f):
    m, a = pack('proxies/' + f + '.pack'); r = a['refs'].reshape(-1, 3); w = a['weights'].reshape(-1, 3); o = a['offsets'].reshape(-1, 3)
    return m, a, r, w, o
# sizes are measured on the unposed body, so that lowering the arms does not pinch the clothes
def wear(name, f, M, blink=False, drop=(), keep=None, swell=0):
    m, a, r, w, o = proxy(f); sc = np.array([abs(PU[int(x[0])][c] - PU[int(x[1])][c]) / x[2] for c, x in enumerate(m['scale'])]) if m.get('scale') else np.ones(3)
    X = (PU[r] * w[..., None]).sum(1) + o * sc; WW = np.clip((W[r] * w[..., None]).sum(1), 0, None); WW /= WW.sum(1, keepdims=True); X = skin(X, WW); V = toB(X); gw = WW @ C
    u, F, U = build(a['faceSizes'], a['faceVerts'], a['faceUVs'], a['uvs'].reshape(-1, 2), drop)
    if keep is not None:
        k = 0; F2, U2 = [], []
        for q in F:
            c = V[[u[i] for i in q]].mean(0)
            if keep(c, gw[[u[i] for i in q]].mean(0)): F2.append(q); U2 += U[k:k + len(q)]
            k += len(q)
        F, U = F2, U2
    b = (BL[r] * w[..., None]).sum(1)[u] if blink else None
    ob = add(name, V[u], F, U, gw[u], M, np.c_[b[:, 0], -b[:, 2], b[:, 1]] * K if blink else None); return ob, a['deleteVerts'], V, gw

T = A + 'textures/'
def grey(px): return px[..., :3] @ np.array([.3, .59, .11], 'f4')
def noise(n, f, seed=1):
    r = np.random.default_rng(seed); g = r.random((f, f)); x = np.arange(n) / n * f; i = x.astype(int); u = x - i; u = u * u * (3 - 2 * u); j = (i + 1) % f
    return (g[np.ix_(i, i)] * (1 - u)[:, None] + g[np.ix_(j, i)] * u[:, None]) * (1 - u) + (g[np.ix_(i, j)] * (1 - u)[:, None] + g[np.ix_(j, j)] * u[:, None]) * u
def tan(px): c = px[..., :3] ** 1.08 * np.array([.84, .79, .72], 'f4'); px[..., :3] = np.clip(c * .86 + c.mean(-1, keepdims=True) * .14, 0, 1); return px
def hairdye(px):
    l = grey(px); k = np.clip(l / max(.001, l[px[..., 3] > .5].mean()), .62, 1.5)[..., None]; px[..., :3] = np.clip(np.array([.15, .10, .075], 'f4') * k ** 1.15, 0, 1); return px
def linen(c, top=9):
    def fn(px): l = grey(px); l = np.minimum(l, l.mean() * top); px[..., :3] = np.clip(np.array(c, 'f4') * ((l / l.mean()) ** 1.3)[..., None], 0, 1); return px
    return fn
def scarfcloth(px):
    n = px.shape[0]; l = grey(px); l = (l / l.mean()) ** 1.5; y, x = np.mgrid[0:n, 0:n] / n; q = 15
    a, b = (x * q + y * q) % 1, (x * q - y * q) % 1; line = (np.minimum(a, 1 - a) < .09) | (np.minimum(b, 1 - b) < .09); u, v = (a - .5), (b - .5); dot = (np.abs(u) + np.abs(v) < .17)
    band = ((y * 2) % 1 < .07); m = ((line | dot) | band)[..., None]
    c = np.where(m, np.array([.52, .22, .16], 'f4'), np.array([.36, .055, .045], 'f4')); px[..., :3] = np.clip(c * l[..., None] * (.82 + .36 * noise(n, 8))[..., None], 0, 1); return px
def blanket(px):
    n = px.shape[0]; l = grey(px); l = (l / l.mean()) ** 1.4; x = np.arange(n) / n; s = (x * 6) % 1; c = np.where((s < .5)[:, None], [.30, .17, .10], np.where((s < .62)[:, None], [.70, .58, .40], [.36, .07, .05])).astype('f4'); px[..., :3] = np.clip(c[None] * l[..., None], 0, 1); return px
# the suit's photograph: its shirt is the blue of his travelling tunic
def faded(px): l = grey(px)[..., None]; px[..., :3] = np.clip((px[..., :3] * .62 + l * .38) * np.array([1.18, 1.16, 1.06], 'f4'), 0, 1); return px
def thick(px): px[..., 3] = px[..., 3] ** .62; px[..., :3] *= .6; return px
suit = image(T + 'outfit_male_casualsuit01.jpg', 1024, 'suit', faded); suitN = image(T + 'outfit_male_casualsuit01_normal.jpg', 768, 'suitN'); SP = np.empty(1024 * 1024 * 4, 'f4'); suit.pixels.foreach_get(SP); SP = SP.reshape(1024, 1024, 4)
MS = {'skin': material('skin', image(T + 'skin_young_caucasian_male.jpg', 1024, 'skin', tan)), 'suit': material('suit', suit, suitN), 'eyes': material('eyes', image(T + 'eyes_darkbrown.png', 256, 'eyes', alpha=True), None, True, .1),
      }
ht = [f for f in os.listdir(T) if f.startswith('hair_' + arg('--hair', 'short01') + '.')][0]
MS['hair'] = material('hair', image(T + ht, 1024, 'hair', hairdye, alpha=True), None, True, .55); MS['brows'] = material('brows', image(T + 'eyebrows_eyebrow001.png', 256, 'brows', thick, alpha=True), None, True); MS['lash'] = material('lash', image(T + 'eyelashes_eyelashes01.png', 256, 'lash', alpha=True), None, True)
MS['shoes'] = material('shoes', image(T + 'outfit_shoes01.jpg', 512, 'shoes'), image(T + 'outfit_shoes01_normal.jpg', 512, 'shoesN'))
waist = JT['hips'][0].z + 3.1; knee = JT['shin.L'][0].z
armw = lambda w: sum(w[NI[f'{a}.{s}']] for a in ('upperarm', 'forearm', 'hand') for s in 'LR') > .5
shirt, d1, SV, SW = wear('Shirt', 'outfit_male_casualsuit01', MS['suit'], keep=lambda c, w: armw(w) or c[2] > waist - 1.2)
uvl = shirt.data.uv_layers[0].data; back = [uvl[i].uv for p in shirt.data.polygons if p.center.y > 1 and p.center.z > waist + 2 for i in p.loop_indices]
blue = np.mean([SP[min(1023, int(v * 1024)), min(1023, int(u * 1024)), :3] for u, v in back], 0); print('## shirt colour', blue.round(3))
wear('Trousers', 'outfit_male_casualsuit01', material('trousers', image(T + 'outfit_male_casualsuit01.jpg', 512, 'trousers', linen((.26, .20, .15), 1.35)), suitN), keep=lambda c, w: not armw(w) and c[2] <= waist + .6); _, d2, *_ = wear('Shoes', 'shoes_shoes01', MS['shoes'], keep=lambda c, w: c[2] < 3.1)   # without the socks, which came through the cloth
B3 = toB(P); drop = set(d1.tolist()) | set(d2.tolist())
u, F, U = build([4] * BM['faceCount'], BA['faceVerts'], BA['faceUVs'], BA['uvs'].reshape(-1, 2), drop); bl = np.c_[BL[u][:, 0], -BL[u][:, 2], BL[u][:, 1]] * K
def part(name, test, blink):
    F2, U2, k = [], [], 0
    for q in F:
        if test([u[i] for i in q]): F2.append(q); U2 += U[k:k + len(q)]
        k += len(q)
    us = sorted({v for q in F2 for v in q}); mp = {v: i for i, v in enumerate(us)}; ix = [u[v] for v in us]; return add(name, B3[ix], [[mp[v] for v in q] for q in F2], U2, GW[ix], MS['skin'], bl[us] if blink else None)
arm_ = lambda q: armw(GW[q].mean(0)); part('Head', lambda q: not arm_(q) and B3[q][:, 2].mean() > JT['neck'][0].z - 5, True); part('Hands', lambda q: arm_(q) and B3[q][:, 2].mean() < JT['forearm.L'][0].z - 2, False)
wear('Eyes', 'eyes_low-poly', MS['eyes']); wear('Brows', 'eyebrows_' + arg('--brows', 'eyebrow001'), MS['brows']); wear('Lashes', 'eyelashes_eyelashes01', MS['lash'], True)
wear('Hair', 'hair_' + arg('--hair', 'short01'), MS['hair'])

# ------------------------------------------------ what MakeHuman has not: his tunic's skirt, belt, scarf and pack
def W1(**k):
    w = np.zeros(len(NAMES))
    for n, v in k.items(): w[NI[n.replace('_', '.')]] = v
    return w
ALL = SV; TH = np.linspace(0, 2 * math.pi, 49)[:-1]; ss = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(min(1, max(0, (x - a) / (b - a))))
def hull(pts, cx=0, cy=0):   # the outline of a cut through the body, as a stretched cloth would follow it
    D = np.c_[np.sin(TH), -np.cos(TH)]; h = ((pts - [cx, cy]) @ D.T).max(0); r = np.full(len(TH), 1e9)
    for i, a in enumerate(TH):
        q = np.cos(TH - a); ok = q > .17; r[i] = (h[ok] / q[ok]).min()
    return r
def rings(RS, closed=True):    # rows of rings -> faces and uvs
    n, m = len(RS), len(RS[0]); V = np.concatenate(RS); F = []; 
    for i in range(n - 1):
        for j in range(m): F.append((i * m + j, i * m + (j + 1) % m, (i + 1) * m + (j + 1) % m, (i + 1) * m + j))
    return V, F
def ruv(F, n, m, ru, rv):
    U = []
    for k, f in enumerate(F): i, j = divmod(k, m); U += [(j / m * ru, 1 - i / (n - 1) * rv), ((j + 1) / m * ru, 1 - i / (n - 1) * rv), ((j + 1) / m * ru, 1 - (i + 1) / (n - 1) * rv), (j / m * ru, 1 - (i + 1) / (n - 1) * rv)]
    return U
core = SV[(SW[:, NI['hips']] + SW[:, NI['thigh.L']] + SW[:, NI['thigh.R']] + SW[:, NI['chest']] + SW[:, NI['shin.L']] + SW[:, NI['shin.R']]) > .6]
def cut(z, d=.8): return core[np.abs(core[:, 2] - z) < d][:, :2]
bodyc = B3[body][(GW[body][:, NI['hips']] + GW[body][:, NI['chest']] + GW[body][:, NI['thigh.L']] + GW[body][:, NI['thigh.R']]) > .6]
wr = hull(bodyc[np.abs(bodyc[:, 2] - waist) < .9][:, :2]) + .3
def cinch(ob, lo, hi):
    for v in ob.data.vertices:
        x, y, z = v.co
        if z > hi or v.index in armv: continue
        q = math.hypot(x, y); m = float(np.interp(math.atan2(x, -y) % (2 * math.pi), TH, wr, period=2 * math.pi)); k = ss(hi, waist + .8, z)
        if q > m: g = (q + (m - q) * k) / q; v.co.x, v.co.y = x * g, y * g
armv = {v.index for v in shirt.data.vertices if sum(g.weight for g in v.groups if shirt.vertex_groups[g.group].name[:5] in ('upper', 'forea', 'hand.')) > .4}; armc = armv
cinch(shirt, 0, waist + 4.5); armv = set(); TR = bpy.data.objects['Trousers']
for v in TR.data.vertices:
    if v.co.z > waist - 3: q = math.hypot(v.co.x, v.co.y); m = float(np.interp(math.atan2(v.co.x, -v.co.y) % (2 * math.pi), TH, wr, period=2 * math.pi)) - .15; g = min(1, m / q); v.co.x *= g; v.co.y *= g
top, hem, N = waist + .5, knee + .4, 15; RS = []; rp = None; WS = []
for i in range(N + 1):
    t = min(1, i / (N - 1)); z = top + (hem - top) * t; r = (wr + .1) * (1 - ss(0, .25, t)) + (hull(cut(z)) + .3 + 1.0 * t) * ss(0, .25, t)
    if rp is not None and i < N: r = np.maximum(r, rp - .02)
    if i < N: rp = r
    fold = (.14 + .95 * t ** 1.1) * (np.sin(TH * 7 + .6) * .6 + np.sin(TH * 12 + 2.1 + t) * .4 + np.sin(TH * 4 + 1.2) * .5)
    q = r + fold - (.5 if i == N else 0); zz = z + (.25 if i == N else 0) + .25 * t * np.sin(TH * 7 + .6); RS.append(np.c_[np.sin(TH) * q, -np.cos(TH) * q, np.zeros(48) + zz])
    hipz = JT['thigh.L'][0].z
    for x in RS[-1]: k = ss(hipz + 2.2, hipz - 5, x[2]) * .93; l = ss(-3.2, 3.2, x[0]); WS.append(W1(hips=1 - k, thigh_L=k * l, thigh_R=k * (1 - l)))
V, F = rings(RS); cloth = material('tunic', image(TEX + 'rough_linen_Diffuse.jpg', 512, 'tunic', linen(blue * .96)), image(TEX + 'rough_linen_nor_gl.jpg', 512, 'tunicN')); add('Tunic', V, F, ruv(F, len(RS), 48, 5, 2.4), np.array(WS), cloth)
hide = material('leather', image(TEX + 'brown_leather_Diffuse.jpg', 512, 'leather', linen((.235, .125, .066))), image(TEX + 'brown_leather_nor_gl.jpg', 512, 'leatherN'))
r = wr; RS = []
for dz, o in ((.85, .25), (.8, .72), (-.8, .8), (-.85, .3)): RS.append(np.c_[np.sin(TH) * (r + o), -np.cos(TH) * (r + o), np.zeros(48) + waist + dz + .25 * np.cos(TH)])
V, F = rings(RS); add('Belt', V, F, ruv(F, 4, 48, 8, .5), np.tile(W1(hips=.8, chest=.2), (len(V), 1)), hide)
import bmesh
from mathutils.bvhtree import BVHTree
def boxy(c, s, bev, seg=2, rotm=None):
    b = bmesh.new(); bmesh.ops.create_cube(b, size=1); bmesh.ops.scale(b, vec=s, verts=b.verts); bmesh.ops.bevel(b, geom=b.edges[:], offset=bev, segments=seg, profile=.6, affect='EDGES')
    if rotm: bmesh.ops.transform(b, matrix=rotm.to_4x4(), verts=b.verts)
    V = np.array([v.co for v in b.verts]) + c; F = [[v.index for v in f.verts] for f in b.faces]; NO = [f.normal.copy() for f in b.faces]; b.free(); U = []
    for f, n in zip(F, NO):
        k = max(range(3), key=lambda i: abs(n[i])); a = [i for i in range(3) if i != k]; U += [(V[v][a[0]] * .13, V[v][a[1]] * .13) for v in f]
    return V, F, U
def merge(parts):
    V, F, U, n = [], [], [], 0
    for v, f, u in parts: V.append(v); F += [[i + n for i in q] for q in f]; U += list(u); n += len(v)
    return np.concatenate(V), F, U
yf = -wr[0]; brass = material('brass', image(TEX + 'brown_leather_Diffuse.jpg', 64, 'brass', linen((.55, .38, .15)))); parts = [boxy((0, yf - .95, waist + .25), (2.0, .35, 1.9), .12)]
# the pack: a soft leather body, a flap over it, two straps with their buckles, and a rolled blanket on top
cz = (JT['chest'][0].z + JT['neck'][0].z) / 2 - .3; bk = np.array([v.co for v in shirt.data.vertices]); bk = bk[(np.abs(bk[:, 0]) < 3) & (np.abs(bk[:, 2] - cz) < 3.5)][:, 1].max(); by = bk + 1.5
pk = [boxy((0, by, cz - .2), (6.9, 2.9, 7.6), .9, 3), boxy((0, by + .22, cz + 1.9), (7.2, 3.0, 4.4), .8, 3), boxy((0, by + 1.72, cz - 2.2), (4.2, 1.0, 3.0), .45, 2)]
for sx in (-2.3, 2.3): pk.append(boxy((sx, by + 1.95, cz + .1), (.75, .28, 6.6), .1)); parts.append(boxy((sx, by + 2.16, cz - 1.3), (1.1, .25, 1.0), .1))
V, F, U = merge(pk); add('Pack', V, F, U, np.tile(W1(chest=1), (len(V), 1)), hide)
V, F, U = merge(parts); kw = np.tile(W1(chest=1), (len(V), 1)); nb = len(parts[0][0]); kw[:nb] = W1(hips=.8, chest=.2); add('Brass', V, F, U, kw, brass)
RS = [];
for i in range(12):
    x = -4.4 + 8.8 * i / 11; e = 1.15 * (.35 if i in (0, 11) else 1) + .05 * math.sin(i * 2.3); a = np.linspace(0, 2 * math.pi, 15)[:-1]; RS.append(np.c_[np.zeros(14) + x, by + .1 + np.cos(a) * e, cz + 4.75 + np.sin(a) * e * .92])
V, F = rings(RS); F += [list(range(14))[::-1], list(range(len(V) - 14, len(V)))]; U = [(v, 1 - u) for u, v in ruv(F[:-2], 12, 14, 1, 1)] + [(.1, .1)] * 28; add('Roll', V, F, U, np.tile(W1(chest=1), (len(V), 1)), material('blanket', image(TEX + 'hessian_230_Diffuse.jpg', 256, 'blanket', blanket)))
me = shirt.data; BV = BVHTree.FromPolygons([v.co[:] for v in me.vertices], [p.vertices[:] for p in me.polygons]); bme = bpy.data.objects['Head'].data; BH = BVHTree.FromPolygons([v.co[:] for v in bme.vertices], [p.vertices[:] for p in bme.polygons]); SX = abs(JT['upperarm.L'][0].x) * .62; parts = []
CH = BVHTree.FromPolygons([v.co[:] for v in me.vertices], [p.vertices[:] for p in me.polygons if not any(v in armc for v in p.vertices)])
for s in (-1, 1):    # over the shoulder, down the chest, then round the ribs to the foot of the pack
    L = []; zl = cz - 3.6; c = Vector((s * SX, .4, cz))
    for i in range(15):
        a = R(62 + 150 * i / 14); d = Vector((0, math.cos(a), math.sin(a))); h = BV.ray_cast(c + d * 16, -d)
        if h[0] and h[0].z > zl + .9: L.append((h[0] + d * .25, d))
    for i in range(9):
        b = R(40 + 112 * i / 8); d = Vector((s * math.sin(b), -math.cos(b), 0)); h = CH.ray_cast(Vector((0, .4, zl)) + d * 16, -d)
        if h[0]: L.append((h[0] + d * .25, d))
    V, F, U = [], [], []
    for i, (p, d) in enumerate(L):
        t = (L[min(i + 1, len(L) - 1)][0] - L[max(i - 1, 0)][0]).normalized(); q = d.cross(t).normalized()
        for k, o in ((-.6, 0), (-.52, .24), (.52, .24), (.6, 0)): V.append(p + q * k + d * o)
        if i: b = (i - 1) * 4; F += [(b + j, b + j + 1, b + j + 5, b + j + 4) for j in range(3)]; U += [z for j in range(3) for z in ((j * .1, i * .1), (j * .1 + .1, i * .1), (j * .1 + .1, i * .1 + .1), (j * .1, i * .1 + .1))]
    parts.append((np.array(V), F, U))
V, F, U = merge(parts); add('Straps', V, F, U, np.tile(W1(chest=1), (len(V), 1)), hide)
# the scarf: a loose roll round the neck with folds in it, and its corner falling on the chest
nb_, nt_ = JT['neck'][0], JT['neck'][1]; scarf = material('scarf', image(TEX + 'rough_linen_Diffuse.jpg', 512, 'scarf', scarfcloth), image(TEX + 'rough_linen_nor_gl.jpg', 256, 'scarfN')); zc = nb_.z + .55; nn = B3[body][(np.abs(B3[body][:, 2] - nb_.z - 1.6) < .5)][:, :2]; cy = nn[:, 1].mean(); rn = hull(nn, 0, cy); M = 18; RS = []
for i in range(M):
    a = 2 * math.pi * i / M; q = []
    for j, t in enumerate(TH):
        tw = a * 3 + t * 2; f = 1 + .13 * math.sin(tw) + .09 * math.sin(a * 5 - t * 3 + 1); fr = (1 + math.cos(t)) / 2; rr = rn[j] + .85 + .55 * (1 - abs(math.cos(t))) + .25 * fr; k = .92 + .2 * fr
        x = rr + math.cos(a) * k * f; q.append((math.sin(t) * x, cy - math.cos(t) * x, zc - .9 * fr + .45 * (1 - fr) + math.sin(a) * 1.15 * f))
    RS.append(np.array(q))
RS.append(RS[0].copy()); V, F = rings(RS); U = ruv(F, M + 1, 48, 3, 1); V = V[:-48]; F = [[i % (M * 48) for i in f] for f in F]; ws = np.tile(W1(chest=.55, neck=.45), (len(V), 1)); V2, F2, U2 = [], [], []; n = 12
for i in range(n):
    t = i / (n - 1); z = zc - .2 - 6.3 * t; hw = 3.5 * (1 - t) ** .8 + .12
    for j in range(9):
        k = j / 8 * 2 - 1; x = k * hw; hs = [q.ray_cast(Vector((x, -20, min(z, zc - 1.0))), Vector((0, 1, 0)))[0] for q in (BV, BH)]; y = min([q.y for q in hs if q] or [-2]) - .5 - .28 * math.sin(k * 5 + t * 3) * (1 - .5 * t) - .5 * (1 - t); V2.append((x, y, z + .5 * k * k * (1 - t)))
        if i and j: b = (i - 1) * 9 + j - 1; F2.append((b, b + 9, b + 10, b + 1)); U2 += [((q % 9) / 8, 1 - (q // 9) / (n - 1)) for q in (b, b + 9, b + 10, b + 1)]
VV, FF, UU = merge([(V, F, U), (np.array(V2), F2, U2)]); add('Scarf', VV, FF, UU, np.r_[ws, np.tile(W1(chest=1), (len(V2), 1))], scarf)

for n, q in (('Shirt', .55), ('Trousers', .4), ('Shoes', .4), ('Hands', .5), ('Hair', float(arg('--hairq', .8)))):
    o = bpy.data.objects[n]; m = o.modifiers.new('d', 'DECIMATE'); m.ratio = q; m.use_collapse_triangulate = True; bpy.context.view_layer.objects.active = o; o.modifiers.move(1, 0); bpy.ops.object.modifier_apply(modifier='d')
# the pieces built here must face outward, or they are shaded from the wrong side
import bmesh as _b
for n in ('Scarf', 'Roll', 'Tunic', 'Belt', 'Straps'):
    o = bpy.data.objects[n]; b = _b.new(); b.from_mesh(o.data)
    if n in ('Scarf', 'Roll'): _b.ops.recalc_face_normals(b, faces=b.faces)
    if n == 'Scarf': _b.ops.reverse_faces(b, faces=[f for f in b.faces if all(v.index >= len(VV) - len(V2) for v in f.verts) and f.normal.y > 0])
    for isl in ([b.faces[:]] if n != 'Straps' else [[f for f in b.faces if (f.calc_center_median().x > 0) == k] for k in (True, False)]):
        m = sum((Vector((f.calc_center_median().x, f.calc_center_median().y, 0)).normalized().dot(f.normal) * f.calc_area() for f in isl), 0)
        if n not in ('Scarf', 'Roll') and m < 0: _b.ops.reverse_faces(b, faces=isl)
    b.to_mesh(o.data); b.free()
b = _b.new(); b.from_mesh(bpy.data.objects['Hair'].data); mid = Vector((0, hd.y, hd.z + 1)); _b.ops.reverse_faces(b, faces=[f for f in b.faces if f.normal.dot(f.calc_center_median() - mid) < 0]); ul = b.loops.layers.uv.active
seen = set(); thin = []    # two thin cards over the temples, too sparse for a hard cut-out
for f0 in b.faces:
    if f0 in seen: continue
    isl, st = [], [f0]; seen.add(f0)
    while st:
        f = st.pop(); isl.append(f)
        for l in f.loops:
            for m in l.vert.link_loops:      # the same piece of the picture, not only the same corner
                if m.face not in seen and (m[ul].uv - l[ul].uv).length < 1e-4: seen.add(m.face); st.append(m.face)
    q = [l[ul].uv for f in isl for l in f.loops]
    if sum(p[0] for p in q) / len(q) < .72 and .42 < sum(p[1] for p in q) / len(q) < .58 and max(p[1] for p in q) - min(p[1] for p in q) < .15: thin += isl
print('## thin', len(thin)); _b.ops.delete(b, geom=thin, context='FACES')
b.to_mesh(bpy.data.objects['Hair'].data); b.free()
# one piece per material, each corner darkened by what stands close around it (the scarf's shade on the neck, the pack's on his back)
for group in (('Pack', 'Belt', 'Straps'),):
    bpy.ops.object.select_all(action='DESELECT')
    for n in group: bpy.data.objects[n].select_set(True); OBJ.remove(bpy.data.objects[n])
    bpy.context.view_layer.objects.active = bpy.data.objects[group[0]]; bpy.ops.object.join(); OBJ.append(bpy.data.objects[group[0]])
av, af = [], []
for o in OBJ:
    if o.name in ('Hair', 'Lashes', 'Brows', 'Eyes'): continue
    n = len(av); av += [v.co[:] for v in o.data.vertices]; af += [[i + n for i in p.vertices] for p in o.data.polygons]
AB = BVHTree.FromPolygons(av, af); DR = []
for i in range(40): z = 1 - (i + .5) / 20; a = i * 2.39996; q = math.sqrt(1 - z * z); DR.append(Vector((math.cos(a) * q, math.sin(a) * q, z)))
for o in OBJ:
    c = o.data.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT'); flat = o.name in ('Lashes', 'Brows', 'Eyes', 'Hair')
    for v in o.data.vertices:
        k = 1
        if not flat:
            n = v.normal; p = v.co + n * .12; w = 0; hit = 0
            for d in DR:
                g = d.dot(n)
                if g > .08: w += g; h = AB.ray_cast(p, d, 9); hit += g * (1 - h[3] / 9) ** .6 if h[0] else 0
            k = 1 - .72 * hit / max(w, .01)
        c.data[v.index].color = (k ** 2.2,) * 3 + (1,)
    o.data.color_attributes.active_color = c
# ------------------------------------------------ standing and walking, as a boy does (turns given in the figure's own axes, as the game gives its bends)
arm.animation_data_create(); pb = arm.pose.bones
for b in pb: b.rotation_mode = 'QUATERNION'
def put(n, x=0, y=0, z=0):
    m = arm.data.bones[n].matrix_local.to_3x3(); E = Matrix.Rotation(x, 3, 'X') @ Matrix.Rotation(y, 3, 'Y') @ Matrix.Rotation(z, 3, 'Z'); pb[n].rotation_quaternion = (m.inverted() @ E @ m).to_quaternion()
def key(name, frames, fn):
    act = bpy.data.actions.new(name); arm.animation_data.action = act
    for f in frames:
        for b in pb: b.location = (0, 0, 0); b.rotation_quaternion = (1, 0, 0, 0)
        fn(f)
        for b in pb: b.keyframe_insert('location', frame=f); b.keyframe_insert('rotation_quaternion', frame=f)
    act.use_fake_user = True; return act
def idle(f):
    a = f / 72 * 2 * math.pi; k = math.sin(a); put('hips', 0, R(.8) * k, 0); put('chest', R(1.1) * k, 0, 0); put('head', R(-1.2) * k, 0, R(3) * math.sin(a + 1))
    for s, q in (('L', 1), ('R', -1)): put(f'upperarm.{s}', R(1.2) * k, R(-1.5) * q * (1 + .4 * k)); put(f'forearm.{s}', R(-6 - 1.5 * k))
def walk(f):
    p = f / 24 * 2 * math.pi; sw = math.sin(p); pb['hips'].location = (0, -.35 * math.cos(2 * p) - .25, 0); put('hips', 0, R(2) * math.cos(p), R(-5) * sw); put('chest', R(3), 0, R(9) * sw); put('head', R(-2), 0, R(-4) * sw)
    for s, q in (('L', 1), ('R', -1)):
        th = -25 * sw * q - 4; kn = 6 + 46 * max(0, math.cos(p) * q) ** 1.4; put(f'thigh.{s}', R(th)); put(f'shin.{s}', R(kn)); put(f'foot.{s}', R(-(th + kn) * .55 + 3)); put(f'upperarm.{s}', R(20 * sw * q + 2), R(-2) * q); put(f'forearm.{s}', R(-16 - 9 * max(0, -sw * q)))
for act in (key('idle', range(0, 73, 9), idle), key('walk', range(0, 25, 2), walk)): tr = arm.animation_data.nla_tracks.new(); tr.name = act.name; tr.strips.new(act.name, 0, act)
arm.animation_data.action = None
def rest():
    for b in pb: b.location = (0, 0, 0); b.rotation_quaternion = (1, 0, 0, 0)
rest()
for o in bpy.data.objects: o.select_set(o is arm or o in OBJ)
bpy.ops.export_scene.gltf(filepath=os.path.abspath(OUT), export_format='GLB', use_selection=True, export_animations=True, export_animation_mode='NLA_TRACKS', export_skins=True, export_yup=True, export_morph=True, export_morph_normal=False, export_vertex_color='ACTIVE', export_all_vertex_colors=False, export_image_format='AUTO')
print('##', {o.name: sum(len(p.vertices) - 2 for p in o.data.polygons) for o in OBJ}, 'total', sum(sum(len(p.vertices) - 2 for p in o.data.polygons) for o in OBJ), os.path.getsize(OUT) // 1024, 'KB'); print('##', {k: [round(c, 2) for c in v[0]] for k, v in JT.items()})
if PRE:
    for tr in arm.animation_data.nla_tracks: tr.mute = True
    os.makedirs(PRE, exist_ok=True); S = scn; S.render.engine = 'CYCLES'; S.cycles.samples = 20; S.cycles.use_denoising = False; S.view_settings.view_transform = 'Standard'; w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.72, .8, .95, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .7
    l = bpy.data.objects.new('l', bpy.data.lights.new('l', 'SUN')); l.data.energy = 2.6; l.data.color = (1, .92, .8); l.rotation_euler = (.85, .1, .6); S.collection.objects.link(l)
    c = bpy.data.objects.new('c', bpy.data.cameras.new('c')); S.collection.objects.link(c); S.camera = c; c.data.type = 'ORTHO'
    for n, a, z, sc, pose, W_, H_ in (('front', 0, 22.5, 48, 0, 420, 620), ('back', 180, 22.5, 48, 0, 420, 620), ('side', -90, 22.5, 48, 0, 420, 620), ('run', -55, 22.5, 48, 1, 420, 620), ('runb', 150, 22.5, 48, 1, 420, 620), ('face', -18, 39, 13, 0, 620, 620), ('hand', -30, 23, 20, 0, 620, 620)):
        rest()
        if pose: put('thigh.L', -1.17); put('thigh.R', .73); put('shin.L', .9); put('shin.R', .9); put('upperarm.L', .9); put('upperarm.R', -.8); put('forearm.L', -1.3); put('forearm.R', -1.1); put('chest', .24)
        bpy.context.view_layer.update(); r_ = R(a); c.location = (math.sin(r_) * 120, -math.cos(r_) * 120, z); c.rotation_euler = (R(90), 0, r_); c.data.ortho_scale = sc; S.render.resolution_x, S.render.resolution_y = W_, H_; S.render.filepath = os.path.join(os.path.abspath(PRE), n + '.png'); bpy.ops.render.render(write_still=True)
