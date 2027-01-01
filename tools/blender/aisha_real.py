# عائشة الواقعية: بنت في الثانية عشرة تقريبًا، من بيانات MakeHuman نفسها (CC0)، بثوب أزرق طويل واسع وسروال ولحاف وردي يغطي الشعر والكتفين،
# وحزام سدو ومغزل معلّق فيه. الجسم والعظام والحركات ودالات القماش مأخوذة من nasser_real.py كما هي.
#   blender -b --factory-startup -P tools/blender/aisha_real.py -- --src <ara3d-data/assets> --tex <خامات> --out aisha.glb [--preview DIR]
import os, sys
if '--shape' not in sys.argv: sys.argv += ['--shape', '{"head/head-oval":0.45,"head/head-age-decr":0.75,"head/head-round":0.3,"chin/chin-height-decr":0.25,"eyes/l-eye-scale-incr":0.35,"eyes/r-eye-scale-incr":0.35,"eyebrows/eyebrows-trans-up":0.3,"nose/nose-scale-horiz-decr":0.2,"expression/units/caucasian/mouth-corner-puller":0.45}']
_S = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'nasser_real.py'), encoding='utf8').read()
def _part(a, b): i = _S.index(a); return _S[i:_S.index(b, i) if b else None]
exec(_part('import bpy', 'suit = image(').replace('-male-', '-female-').replace('H = 44.6', 'H = 43.4'))
SHIRT = 'outfit_male_casualsuit01'; BLUE = (.105, .165, .30)
def gold_hem(c, rows):           # linen with lines of gold thread near the foot of the picture
    f0 = linen(c)
    def fn(px):
        px = f0(px); n = px.shape[0]; y = np.arange(n) / n; x = np.arange(n) / n
        for a, b in rows: px[(y > a) & (y < b), :, :3] *= 0; px[(y > a) & (y < b), :, :3] += np.array([.66, .44, .13], 'f4') * (.78 + .22 * np.sin(x * 400))[None, :, None]
        m = (y > rows[0][1] + .008) & (y < rows[1][0] - .008) if len(rows) > 1 else None
        if m is not None:
            yy = (y[m] - rows[0][1]) / (rows[1][0] - rows[0][1]) * 2 - 1; z = np.abs(yy)[:, None] + np.abs((x * 22) % 1 * 2 - 1)[None] < .92; q = px[m]; q[z, :3] = (.60, .11, .22); px[m] = q
        return px
    return fn
def shawl(px):                    # rose cloth with small white sprigs, and a gold edge round the face
    n = px.shape[0]; l = grey(px); l = (l / l.mean()) ** 1.5; y, x = np.mgrid[0:n, 0:n] / n; q = 16; r = np.floor(y * q); a, b = (x * q + .5 * (r % 2)) % 1 - .5, (y * q) % 1 - .5
    d = np.hypot(a, b); dot = (d < .10 + .045 * np.cos(5 * np.arctan2(b, a))); c = np.where(dot[..., None], np.array([.80, .70, .66], 'f4'), np.array([.47, .065, .16], 'f4')); e = np.minimum(x, 1 - x) < .012
    c = np.where(e[..., None], np.array([.66, .46, .15], 'f4'), c); px[..., :3] = np.clip(c * l[..., None] * (.84 + .32 * noise(n, 8, 3))[..., None], 0, 1); return px
def sadu(px):
    n = px.shape[0]; l = grey(px); l = (l / l.mean()) ** 1.3; y, x = np.mgrid[0:n, 0:n] / n; z = np.abs((x * 12) % 1 * 2 - 1); c = np.where((z > np.abs(y * 2 - 1))[..., None], [.50, .055, .05], [.07, .055, .055]); c = np.where(((y < .14) | (y > .86))[..., None], [.74, .64, .46], c); px[..., :3] = np.clip(c * l[..., None], 0, 1); return px
LN, LNN = TEX + 'rough_linen_Diffuse.jpg', TEX + 'rough_linen_nor_gl.jpg'
MS = {'skin': material('skin', image(T + 'skin_young_caucasian_female.jpg', 1024, 'skin', tan)), 'eyes': material('eyes', image(T + 'eyes_darkbrown.png', 256, 'eyes', alpha=True), None, True, .1), 'brows': material('brows', image(T + 'eyebrows_eyebrow002.png', 256, 'brows', thick, alpha=True), None, True),
      'lash': material('lash', image(T + 'eyelashes_eyelashes02.png', 256, 'lash', alpha=True), None, True), 'shoes': material('shoes', image(T + 'outfit_shoes01.jpg', 512, 'shoes'), image(T + 'outfit_shoes01_normal.jpg', 256, 'shoesN'))}
waist = JT['hips'][0].z + 3.0; knee = JT['shin.L'][0].z; armw = lambda w: sum(w[NI[f'{a}.{s}']] for a in ('upperarm', 'forearm', 'hand') for s in 'LR') > .5
dress = material('tunic', image(LN, 512, 'tunic', linen(BLUE)), image(LNN, 512, 'tunicN'))
shirt, d1, SV, SW = wear('Shirt', SHIRT, dress, keep=lambda c, w: armw(w) or c[2] > waist - 1.2)
for l in shirt.data.uv_layers[0].data: l.uv = l.uv * 5
wear('Trousers', SHIRT, material('trousers', image(LN, 256, 'trousers', linen((.50, .44, .34)))), keep=lambda c, w: not armw(w) and c[2] <= knee + 1.2); _, d2, *_ = wear('Shoes', 'shoes_shoes01', MS['shoes'], keep=lambda c, w: c[2] < 3.1)
for l in bpy.data.objects['Trousers'].data.uv_layers[0].data: l.uv = l.uv * 5
exec(_part('B3 = toB(P)', "wear('Hair'").replace("'eyebrow001'", "'eyebrow002'").replace('eyes_low-poly', 'eyes_low-poly').replace('eyelashes_eyelashes01', 'eyelashes_eyelashes02'))
exec(_part('def W1(**k)', 'core = SV')); BL_ = B3[body]; GB = GW[body]
core = SV[(SW[:, NI['hips']] + SW[:, NI['thigh.L']] + SW[:, NI['thigh.R']] + SW[:, NI['chest']] + SW[:, NI['shin.L']] + SW[:, NI['shin.R']]) > .6]
exec(_part('def cut(z', 'armv = {')); armv = {v.index for v in shirt.data.vertices if sum(g.weight for g in v.groups if shirt.vertex_groups[g.group].name[:5] in ('upper', 'forea', 'hand.')) > .4}
exec(_part('import bmesh\nfrom mathutils.bvhtree', 'yf = -wr[0]'))
wr = wr + .55     # the dress is loose: gathered at the sash, not fitted
# ------------------------------------------------ the skirt of the dress, to the middle of the shin
top, hem, N = waist + .5, knee - 5.2, 20; RS = []; WS = []; rp = None
for i in range(N + 1):
    t = min(1, i / (N - 1)); z = top + (hem - top) * t; k0 = ss(0, .22, t); r = wr * (1 - k0) + (hull(cut(max(z, knee - 1), 1.1)) + .9 + 1.9 * t) * k0
    if rp is not None and i < N: r = np.maximum(r, rp)
    if i < N: rp = r
    fold = (.16 + 1.0 * t) * (np.sin(TH * 8 + .6) * .6 + np.sin(TH * 13 + 2.1 + t) * .35 + np.sin(TH * 5 + 1.2) * .45); q = r + fold - (.5 if i == N else 0); RS.append(np.c_[np.sin(TH) * q, -np.cos(TH) * q, np.zeros(48) + z + (.25 if i == N else 0) + .2 * t * np.sin(TH * 8)])
    hz = JT['thigh.L'][0].z
    for x in RS[-1]: k = ss(hz + 2, hz - 6, x[2]) * .92; l = ss(-3.6, 3.6, x[0]); s = ss(knee + 2, knee - 5, x[2]) * .55; WS.append(W1(hips=1 - k, thigh_L=k * l * (1 - s), thigh_R=k * (1 - l) * (1 - s), shin_L=k * l * s, shin_R=k * (1 - l) * s))
V, F = rings(RS); add('Skirt', V, F, ruv(F, len(RS), 48, 4, 1), np.array(WS), material('skirt', image(LN, 1024, 'skirt', gold_hem(BLUE, ((.018, .030), (.105, .117)))), image(LNN, 512, 'skirtN')))
RS = []
for dz, o in ((1.15, .1), (1.1, .62), (-1.0, .68), (-1.05, .15)): RS.append(np.c_[np.sin(TH) * (wr + o), -np.cos(TH) * (wr + o), np.zeros(48) + waist + dz])
V, F = rings(RS); sash = material('sash', image(LN, 256, 'sash', sadu)); add('Belt', V, F, ruv(F, 4, 48, 3, 1), np.tile(W1(hips=.8, chest=.2), (len(V), 1)), sash)
# the two ends of the sash, and her spindle beside them
sx = 2.6; yf = -float(np.interp(math.atan2(sx, 8), TH, wr)) - .55; parts = [boxy((sx, yf - .1, waist - 3.4), (1.5, .22, 5.2), .08), boxy((sx + 1.1, yf + .12, waist - 2.9), (1.4, .22, 4.4), .08)]; V, F, U = merge(parts); add('Ends', V, F, [(v, u) for u, v in U], np.tile(W1(hips=.7, thigh_L=.3), (len(V), 1)), sash)
def rod(x, y, z0, z1, prof, n=8): a = np.linspace(0, 2 * math.pi, n + 1)[:-1]; return [np.c_[x + np.cos(a) * r, y + np.sin(a) * r, np.zeros(n) + z0 + (z1 - z0) * t] for t, r in prof]
side = -float(wr[36]) - 1.0; V, F = rings(rod(side, -1.2, waist - 7.5, waist + 1.6, ((0, .08), (.04, .2), (.2, .3), (.24, 1.05), (.28, 1.05), (.32, .32), (.96, .22), (1, .1)))); add('Spindle', V, F, ruv(F, 8, 8, .3, 1), np.tile(W1(hips=.75, thigh_R=.25), (len(V), 1)), material('leather', image(TEX + 'brown_leather_Diffuse.jpg', 128, 'leather', linen((.42, .27, .14)))))
V, F = rings(rod(side, -1.2, waist - 4.4, waist - .6, ((0, .3), (.1, .72), (.45, .98), (.8, .62), (1, .25)), 10)); add('Wool', V, F, ruv(F, 5, 10, 1, 1), np.tile(W1(hips=.75, thigh_R=.25), (len(V), 1)), material('scarf2', image(LN, 128, 'scarf2', linen((.60, .11, .20)))))
# ------------------------------------------------ the lihaf: one cloth over the head, open at the face, crossed under the chin and falling over the shoulders
eye = np.array([v.co for v in bpy.data.objects['Eyes'].data.vertices]); ez = eye[:, 2].mean(); hw = (GB[:, NI['head']] + GB[:, NI['neck']]) > .5; HP = BL_[hw]; crown = HP[:, 2].max(); cy = float((HP[:, 1].max() + HP[:, 1].min()) / 2); nz = JT['neck'][0].z; chin = HP[(HP[:, 1] < cy - 2.2)][:, 2].min()
print('## eye', ez.round(2), 'chin', round(chin, 2), 'crown', round(crown, 2), 'neck', round(nz, 2), 'cy', round(cy, 2))
SA = SV[np.abs(SV[:, 0]) < abs(JT['upperarm.L'][0].x) + 1.6]; ZG = np.arange(nz - 13, crown + .01, .4); RT = []
for z in ZG:
    if z > chin - .3: p = HP[np.abs(HP[:, 2] - z) < .55]; r = hull(p[:, :2], 0, cy) + .55 if len(p) > 3 else np.zeros(48) + .8
    else:
        p = np.r_[SA[np.abs(SA[:, 2] - z) < .7], BL_[(np.abs(BL_[:, 2] - z) < .7) & (np.abs(BL_[:, 0]) < 5)]]; r = hull(p[:, :2], 0, cy) + .75
    RT.append(r - .15)
RT = np.array(RT); k = 3; RT = np.array([RT[max(0, i - k):i + k + 1].mean(0) for i in range(len(RT))]); ic = int(np.searchsorted(ZG, chin + 1.2))
for i in range(ic, -1, -1): RT[i] = np.maximum(RT[i], RT[i + 1] * .93 if ZG[i] > nz + .6 else RT[i + 1])        # below the chin it hangs, it does not cling
# the back of the head to the shoulders in one fall
for j in range(48):
    b = max(0, -math.cos(TH[j]))
    if b > 0: m = RT[int(np.searchsorted(ZG, ez)), j]; lo = int(np.searchsorted(ZG, nz - 1)); hi = int(np.searchsorted(ZG, ez)); RT[lo:hi, j] = np.maximum(RT[lo:hi, j], m * (.80 + .18 * b))
def rad(z, th): zi = np.clip((z - ZG[0]) / .4, 0, len(ZG) - 1.001); i = int(zi); u = zi - i; r = RT[i] * (1 - u) + RT[i + 1] * u; return float(np.interp(th % (2 * math.pi), TH, r, period=2 * math.pi))
zc, hb, ht_, pm = ez - 1.15, ez - 1.15 - chin + .35, 3.55, R(64); M = 56
def sheet(off, grow, rows, zmin, name, M_, edge, tile=1, folds=1):
    RS, WS, OP = [], [], []
    for i in range(rows + 1):
        t = i / rows; q = []
        for j in range(M + 1):
            u = j / M; s0 = abs(u * 2 - 1); a0 = 2 * math.pi * u; zb = zmin(a0); z = crown + off * .8 - (1 - math.cos(t / .26 * math.pi / 2)) * 2.7 if t < .26 else crown + off * .8 - 2.7 - (t - .26) / .74 * (crown - 2.7 - zb)
            h = (z - zc) / (ht_ if z > zc else hb); ph = (pm - grow) * math.sqrt(max(0, 1 - h * h)) if abs(h) < 1 else 0; th = ph + u * (2 * math.pi - 2 * ph); r = rad(min(z, crown - 2.5), th) + off - .55
            if t < .26: r *= math.sin(max(.02, t / .26) * math.pi / 2)
            d = max(0, (chin + 1 - z) / 10); r += folds * ((.05 + .55 * min(1, d * 1.6)) * (math.sin(th * 9 + z * .25) * .5 + math.sin(th * 14 + 1.3 + z * .1) * .3) + .07 * math.sin(z * 2.1 + th * 3)); r += (edge * max(0, 1 - min(u, 1 - u) * 40) - .75 * max(0, 1 - min(u, 1 - u) * 7) * (edge > 0)) * (1 if ph > 0 else 0)
            if ph == 0 and z < chin + .5: r += (.4 if u < .5 else 0) * max(0, 1 - min(u, 1 - u) * 8)
            if ph == 0 and z < chin + .5: th += (.16 if u > .5 else -.16) * max(0, 1 - min(u, 1 - u) * 8)
            OP.append(ph > 0); q.append((math.sin(th) * r, cy - math.cos(th) * r, z)); kh = ss(nz - .6, chin + 1.4, z); ka = ss(3.2, 6.2, abs(math.sin(th) * r)) * ss(nz + 1, nz - 4, z) * .7; nk = (1 - kh) * ss(nz - 3, nz + 1, z) * .6; c = 1 - kh - nk - ka; WS.append(W1(head=kh, neck=nk, chest=max(0, c), **{('upperarm_L' if math.sin(th) > 0 else 'upperarm_R'): ka}))
        RS.append(np.array(q))
    V = np.concatenate(RS); F = []; U = []; W_ = M + 1
    for i in range(rows):
        for j in range(M): f = (i * W_ + j, i * W_ + j + 1, (i + 1) * W_ + j + 1, (i + 1) * W_ + j); F.append(f); U += [(((v % W_) / M if OP[v] else .03 + .94 * (v % W_) / M) * tile, (1 - (v // W_) / rows) * tile) for v in f]
    return add(name, V, F, U, np.array(WS), M_)
sheet(.74, 0, 44, lambda a: nz - 5.6 - 2.6 * max(0, math.cos(a)) ** 3 - 1.6 * max(0, -math.cos(a)) ** 2, 'Scarf', material('scarf', image(LN, 1024, 'scarf', shawl), image(LNN, 256, 'scarfN')), .22)
ht = T + 'hair_long01.png'; hb0 = ht_; ht_ = 3.05; cap = sheet(.5, R(4), 22, lambda a: ez - 2.0, 'Hair', material('hair', image(ht, 256, 'hair', lambda px: (lambda g: np.concatenate([np.clip(np.array([.10, .065, .05], 'f4') * (.6 + .8 * g / max(.01, g.max()))[..., None], 0, 1), np.ones(g.shape + (1,), 'f4')], -1))(grey(px)))), 0, 3, .35)
# only the parting over the forehead is kept: the rest is never seen
bm_ = bmesh.new(); bm_.from_mesh(cap.data); bmesh.ops.delete(bm_, geom=[f for f in bm_.faces if f.calc_center_median().y > cy - .5 or f.calc_center_median().z < ez - .6], context='FACES'); bm_.to_mesh(cap.data); bm_.free()
# whatever the cloth hides is left out, or it would show through when she moves
hd_ = bpy.data.objects['Head']; b = bmesh.new(); b.from_mesh(hd_.data); bmesh.ops.delete(b, geom=[f for f in b.faces if (lambda c: c.y > cy + .8 or c.z < chin - 2.2 or c.z > ez + 4.2)(f.calc_center_median())], context='FACES'); b.to_mesh(hd_.data); b.free()
for n, q in (('Shirt', .42), ('Trousers', .3), ('Shoes', .4), ('Hands', .5)):
    o = bpy.data.objects[n]; m = o.modifiers.new('d', 'DECIMATE'); m.ratio = q; m.use_collapse_triangulate = True; bpy.context.view_layer.objects.active = o; o.modifiers.move(1, 0); bpy.ops.object.modifier_apply(modifier='d')
for n in ('Skirt', 'Belt', 'Ends', 'Spindle', 'Wool', 'Scarf', 'Hair'):
    o = bpy.data.objects[n]; b = bmesh.new(); b.from_mesh(o.data)
    if n in ('Spindle', 'Wool', 'Ends'): bmesh.ops.recalc_face_normals(b, faces=b.faces)
    else:
        m = sum((Vector((f.calc_center_median().x, f.calc_center_median().y - (cy if n in ('Scarf', 'Hair') else 0), 0)).normalized().dot(f.normal) * f.calc_area() for f in b.faces), 0)
        if m < 0: bmesh.ops.reverse_faces(b, faces=b.faces)
    b.to_mesh(o.data); b.free()
exec(_part('av, af = [], []', None))
