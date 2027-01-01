# حارس النور الواقعي: بومة عظيمة بيضاء ذهبية، كل ريشها بطاقات مركّبة صفًا فوق صف كما في الطير: صدر، وأغطية، وقوادم وخوافٍ وذيل.
# منحوتة هنا بالكامل، ودالات الخامات والعظام والتصدير من monsters_real.py كما هي. وجهها إلى ‎+X.
#   blender -b --factory-startup -P tools/blender/guardian_real.py -- --who guardian --out OUT.glb [--preview DIR]
import os
_S = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'monsters_real.py'), encoding='utf8').read()
def _part(a, b): i = _S.index(a); return _S[i:_S.index(b, i) if b else None]
exec(_part('import bpy', 'def wolf('))

# ------------------------------------------------ one picture for all feathers: a round breast feather, a barred covert, a long flight feather, and plain down
def feathers(n=1024):
    q = n // 4; rgb = np.zeros((n, n, 3)); al = np.zeros((n, n)); y, x = np.mgrid[0:n, 0:q]; v = y / n; u = (x + .5) / q * 2 - 1
    for k in range(4):
        wd = (lambda t: np.where(t < .62, .30 + .62 * np.sin(np.clip(t / .62, 0, 1) * math.pi / 2), .92 * np.sqrt(np.clip(1 - ((t - .62) / .37) ** 2, 0, 1))))(v) if k in (0, 1, 3) else np.where(v < .8, .34 + .52 * np.clip(v / .35, 0, 1) ** .7, .86 * np.sqrt(np.clip(1 - ((v - .8) / .195) ** 2, 0, 1)))
        sh = .05 * (1 - v) + .012; barb = np.sin((v * (70 if k != 2 else 120) - np.abs(u) * (16 if k != 2 else 26)) * 2 * math.pi) * .5 + .5; edge = wd - np.abs(u); rag = .05 * np.sin(v * 190 + 9 * np.abs(u)) * np.sin(v * 47 + k) + (.10 if k == 3 else .03) * np.sin(v * 73 + (u > 0) * 2)
        notch = np.zeros_like(v)
        for c, s in ((.45, 1), (.63, -1), (.74, 1), (.30, -1)): notch = np.maximum(notch, np.clip(1 - np.abs(v - np.abs(u) * .18 - c) / .010, 0, 1) * ((u * s) > .45 * wd) * (k != 3))
        a = np.clip((edge + rag - .02) * 14, 0, 1) * (1 - notch); a *= np.clip(v * 60, 0, 1)
        g = .80 + .15 * barb * np.clip(np.abs(u) * 8, 0, 1) + .05 * np.sin(v * 31 + u * 3); g *= 1 - .30 * np.clip(1 - v / .35, 0, 1); g *= 1 - .22 * np.clip(1 - edge / .10, 0, 1) * (k != 3); col = np.stack([g, g, g], -1)
        if k == 1: b = np.clip(1 - np.abs(v - .84 + .25 * np.abs(u) ** 2) / .05, 0, 1)[..., None]; col = col * (1 - b) + col * np.array([.50, .34, .20]) * b
        if k == 2:
            b = np.clip((np.sin(v * 2 * math.pi * 5.2 + np.abs(u) * 1.4) - .35) * 3, 0, 1)[..., None] * np.clip(v * 3 - .3, 0, 1)[..., None]; col = col * (1 - b * .8) + col * np.array([.52, .36, .22]) * b * .8
        m = np.clip(1 - np.abs(u) / sh, 0, 1)[..., None]; col = col * (1 - m) + np.array([.97, .90, .76]) * m * (1 - .25 * np.sign(u)[..., None] * 1)
        rgb[:, k * q:(k + 1) * q] = col; al[:, k * q:(k + 1) * q] = a
    # the colour runs on under the cut, so no dark line shows at the edge
    return image('feathers', rgb, al)
A, Bd = Bag(), Bag()
def card(p, d, n, L, w, kind, c0, c1, bone_, curl=.12, seg=2, across=1, splay=0):
    d = V3(d).normalized(); n = V3(n); n = (n - d * n.dot(d)).normalized(); s = d.cross(n); V, F, U, C, W, N = [], [], [], [], [], []; W_ = across + 1
    for i in range(seg + 1):
        t = i / seg; o = V3(p) + d * L * t + n * (curl * L * t * (1 - t) * 1.6 - curl * L * .35 * t * t) + s * splay * L * t * t
        for j in range(W_): e = j / across * 2 - 1; V.append(o + s * e * w / 2 - n * abs(e) ** 2 * w * .10); N.append((n + s * e * .45 + d * .18).normalized()); C.append(mix(c0, c1, t)); W.append(bone_ if not callable(bone_) else bone_(V[-1]))
    for i in range(seg):
        for j in range(across): F.append((i * W_ + j, i * W_ + j + 1, (i + 1) * W_ + j + 1, (i + 1) * W_ + j)); U += [(kind / 4 + (.004 + (k % W_) / across * .992) / 4, .005 + (k // W_) / seg * .99) for k in F[-1]]
    A.put(V, F, U, C, W, N)
CRM, WHT, GLD, BRN, DRK = (.86, .78, .62), (.95, .92, .84), (.80, .56, .24), (.50, .33, .17), (.20, .125, .07)
jit = lambda c, k=.10: tuple(x * (1 + (rng.random() - .5) * 2 * k) for x in [*c]) if False else (lambda f: tuple(x * f for x in c))(1 + (rng.random() - .5) * 2 * k)
# ------------------------------------------------ bones
bone('body', (-4, 0, 34), (4, 0, 62), None); bone('head', (5, 0, 70), (9, 0, 92), 'body'); bone('tail', (-13, 0, 30), (-30, 0, 12), 'body')
WG = {}
for s, q in ((1, 'L'), (-1, 'R')):
    J = WG[s] = [V3((3, s * 12, 62)), V3((-5, s * 32, 71)), V3((7, s * 58, 75)), V3((-4, s * 78, 72))]; bone('w1' + q, J[0], J[1], 'body'); bone('w2' + q, J[1], J[2], 'w1' + q); bone('w3' + q, J[2], J[3], 'w2' + q); bone('leg' + q, (2, s * 7, 32), (5, s * 8, 14), 'body')
# ------------------------------------------------ the body under the feathers: a full breast, a broad head without a neck
PF = [(24, 5, 5, -9), (28, 11, 10, -7), (34, 15.5, 14.5, -4), (42, 18.5, 17.5, -1.5), (50, 19, 18.5, 0), (58, 17.5, 17.5, 1.5), (65, 15, 15.5, 3), (71, 13.8, 14.8, 4.5), (77, 14.6, 16.2, 6), (83, 14.9, 16.9, 7), (89, 13.4, 15.2, 6.8), (94, 9.5, 11, 6), (97, 3, 3.5, 5.5)]      # height, depth, breadth, how far ahead
PF = [(z, rx * (1 + .14 * min(1, max(0, (68 - z) / 8))), ry * (1 + .16 * min(1, max(0, (68 - z) / 8))), cx) for z, rx, ry, cx in PF]
def prof(z): return [float(np.interp(z, [p[0] for p in PF], [p[k] for p in PF])) for k in (1, 2, 3)]
def surf(z, a, off=0): rx, ry, cx = prof(z); return V3((cx + math.cos(a) * (rx + off), math.sin(a) * (ry + off), z))
def nor(z, a): e = .4; p = surf(z, a); return (surf(z, a + .05) - p).cross(surf(z + e, a) - p).normalized()
def who(z): k = ss(66, 74, z); return {'head': k, 'body': 1 - k} if 0 < k < 1 else ('head' if k else 'body')
V, F, U, C, W = [], [], [], [], []; Z = np.linspace(24, 97, 26); n = 24
for i, z in enumerate(Z):
    for j in range(n): a = j / n * 2 * math.pi; V.append(surf(z, a, -1.2 - 4.5 * ss(.2, .6, math.cos(a)) * ss(73, 77, z) * ss(95, 90, z) if z < 96.9 else -2.9)); f = ss(-.3, .5, math.cos(a)); C.append([x * .55 for x in mix(BRN, CRM, f)]); W.append(who(z))
    if i:
        for j in range(n): F.append(((i - 1) * n + j, (i - 1) * n + (j + 1) % n, i * n + (j + 1) % n, i * n + j)); U += [(0, 0)] * 4
Bd.put(V, F, U, C, W)
def limb(P, R_, c, b, n=10): V, F, U = tube(P, R_, n); Bd.put(V, F, U, [c] * len(V), [b] * len(V))
# ------------------------------------------------ breast, back and crown, laid like tiles from the tail upward
z = 25.5
while z < 96:
    rx, ry, cx = prof(z); head = z > 72; L = 12.5 if z < 60 else 9.5 if z < 72 else 6.6; w = L * .78; m = max(7, int(2 * math.pi * (rx + ry) / 2 / (w * .56))); ph = rng.random()
    for j in range(m):
        a = (j + ph + (rng.random() - .5) * .3) / m * 2 * math.pi; a = (a + math.pi) % (2 * math.pi) - math.pi; f = math.cos(a)
        if head and abs(a) < 1.12 and 79 < z < 92: continue          # the face has its own
        nn = nor(z, a); p = surf(z, a, -.6); dn = V3((-.35 if f < 0 else -.08, 0, -1)); d = (dn - nn * dn.dot(nn)).normalized() + nn * .16
        fr = ss(-.15, .35, f); spot = rng.random(); c = mix(GLD if spot < .6 else BRN, WHT if spot < .7 else CRM, fr); c = jit(c); tip = mix(BRN if f < .2 else (GLD if spot > .72 else c), c, .3 if f < .2 else .5); tip = mix(tip, WHT, .25 * fr)
        card(p, d, nn, L * (.9 + .25 * rng.random()), w * (.9 + .2 * rng.random()), 1 if (f < .25 or spot > .78) else 0, [x * .74 for x in c], tip, who(z), .10)
    z += L * (.30 if not head else .34)
for r_, m in ((11.5, 20), (8.6, 17), (5.6, 12), (2.6, 7), (.4, 4)):
    for j in range(m):
        a = (j + r_ % 1) / m * 2 * math.pi; d = V3((math.cos(a), math.sin(a), 0)); zz = 98.6 - (r_ / 13) ** 2 * 5; cc = jit(mix(GLD, CRM, rng.random() * .7)); card(V3((5.5, 0, zz)) + d * r_, d + V3((-.25, 0, -.12 - r_ * .05)), V3((0, 0, 1)) + d * r_ * .06, 6.4, 4.8, 1, [x * .78 for x in cc], mix(cc, BRN, .25), 'head', .14)
# ------------------------------------------------ the face: two discs of fine feathers round the eyes, a dark ruff, a hooked beak, tufts like horns
EY = [V3((20.4, s * 6.6, 84.6)) for s in (1, -1)]
for s, e in zip((1, -1), EY):
    ax = V3((1, s * .30, .02)).normalized(); up = V3((0, 0, 1)); sd = ax.cross(up).normalized(); up = sd.cross(ax)
    for ring, (r0, L, m, wd) in enumerate(((7.6, 4.0, 26, 2.7), (4.9, 5.0, 24, 2.7), (2.2, 5.2, 20, 2.5))):
        for j in range(m):
            a = (j + ring * .5) / m * 2 * math.pi; d = sd * math.cos(a) + up * math.sin(a)
            if d.y * s < -.35 and ring == 0: continue
            k = {0: (GLD, BRN), 1: ((1.25, 1.1, .85), (1.3, 1.2, 1.0)), 2: ((.95, .72, .42), (1.35, 1.28, 1.1))}[ring]; back = .16 * (r0 + L) ** 1.25
            card(e + d * r0 * .82 - ax * (.7 + back * .34), d - ax * (.34 + .09 * (2 - ring)), ax + d * .25, L, wd, 3, jit(k[0], .06), jit(k[1], .06), 'head', .08)
    for j in range(7):          # the horns
        t = j / 6; card(V3((11 - t * 3, s * (8.5 + t * 1.5), 92.5 - t * 1.5)), V3((-.30 - .25 * t, s * (.42 + .25 * t), 1)), V3((1, s * .5, .3)), 14 - 5 * t, 3.6, 1, mix(GLD, BRN, t), DRK, 'head', .12)
    for j in range(9): t = j / 8; card(e + V3((1.0 - t * 1.6, s * (-5.2 + t * 10), 1.6 + 2.6 * math.sin(t * 2.2))), V3((-.1, s * (.25 + .5 * t), .9)), V3((1, s * .2, .2)), 4.6, 2.4, 3, (1.1, 1.05, .95), (1.3, 1.25, 1.1), 'head', .1)      # the brow
# ------------------------------------------------ the tail
for r, (m, L, w, c) in enumerate(((11, 35, 9, GLD), (8, 20, 8, BRN), (7, 13, 7, GLD))):
    for j in range(m): e = j / (m - 1) * 2 - 1; card(V3((-13 + r * 1.5, e * 4.5, 31 + r * 2.5)), V3((-1, e * .42, -.98 + .10 * abs(e))), V3((-1, 0, 1)), L * (1 - .10 * abs(e)), w, 2 if r == 0 else 1, jit(c), jit(mix(c, WHT, .45)), 'tail', .07, 4 if r == 0 else 2, 2)
# ------------------------------------------------ the wings
for s, q in ((1, 'L'), (-1, 'R')):
    J = WG[s]; limb([J[0] - V3((0, s * 5, 2)), J[0], J[0].lerp(J[1], .5), J[1]], [(2.6, 2.8), (2.6, 2.6), (2.1, 2.0), (1.8, 1.7)], [x * .6 for x in GLD], 'w1' + q); limb([J[1], J[1].lerp(J[2], .5), J[2]], [(1.8, 1.7), (1.5, 1.4), (1.2, 1.1)], [x * .6 for x in GLD], 'w2' + q); limb([J[2], J[2].lerp(J[3], .5), J[3]], [(1.2, 1.1), (.8, .8), (.3, .3)], [x * .6 for x in GLD], 'w3' + q)
    def at(t):        # along the arm: 0 shoulder, 1 elbow, 2 wrist, 3 the end; the bone it belongs to
        i = min(2, int(t)); return J[i].lerp(J[i + 1], t - i), f'w{i+1}{q}'
    def way(t):       # which way the feathers point: back along the arm, fanning outward beyond the wrist
        if t <= 2: return V3((-1, s * (.02 + .10 * t), -.10 - .03 * t)).normalized()
        k = ((t - 2) / 1) ** .8; a = R_(98 - 88 * k) if False else math.radians(80 - 78 * k); return V3((-math.sin(a), s * math.cos(a), -.10 * k)).normalized()
    for j in range(24):          # the long flight feathers
        t = .15 + 2.85 * j / 23; p, b = at(t); k = max(0, t - 2); L = 27 + 6 * min(1, t / 2) + (20 * math.sin(min(1, k * 1.25) * math.pi / 2) if k else 0) - (7 * max(0, k - .7) / .3 if k > .7 else 0); w = 9.6 - 1.6 * k
        card(p + V3((0, 0, -.5 - .05 * j)), way(t), V3((0, 0, 1)), L, w, 2, jit(mix(CRM, GLD, .35), .07), jit(mix(WHT, CRM, .4), .07), b, .05, 5, 2, splay=-.05 * s * (1 if k else 0))
    for row, (L, w, sp, c, up, off) in enumerate(((21, 8.4, 26, GLD, 1, 1.2), (14, 7.2, 32, BRN, 1, 2.0), (9, 5.6, 40, GLD, 1, 2.8), (18, 8.2, 24, WHT, -1, -1.4), (10.5, 6.4, 30, CRM, -1, -2.4))):
        for j in range(sp): t = .03 + 2.9 * (j + rng.random() * .3) / sp; p, b = at(t); k = max(0, t - 2); spot = rng.random(); cc = jit(c if spot > .3 else mix(c, CRM, .6)); card(p + V3((1.6 - .2 * row, 0, off)), way(t) + V3((0, 0, .10 * up)), V3((.15, 0, up)), L * (1 - .25 * k) * (.9 + .2 * rng.random()), w, 1 if up > 0 else 0, [x * .8 for x in cc], mix(cc, WHT, .35), b, .09)
    for j in range(46):          # the leading edge, small and close
        t = .02 + 2.9 * j / 46; p, b = at(t)
        for h in (2, .7, -.7, -2): cc = jit(mix(GLD, WHT, .35 if h > 0 else .8)); card(p + V3((3.4 - abs(h) * .7, 0, h * .8)), way(t) * .9 + V3((0, 0, .25 * h)), V3((.8, 0, h)), 6.4, 4.6, 0, [x * .85 for x in cc], cc, b, .14)
# ------------------------------------------------ legs in their breeches, and the talons
G = Bag()
for s, q in ((1, 'L'), (-1, 'R')):
    limb([(1, s * 7, 34), (3, s * 7.6, 24), (5, s * 8, 14), (6, s * 8, 8.5)], [(6.5, 6.5), (5.2, 5.4), (3.3, 3.3), (2.2, 2.2)], [x * .6 for x in CRM], 'leg' + q)
    for zz in np.arange(10, 37, 2.7):
        r = float(np.interp(zz, [8, 14, 24, 34], [2.4, 3.3, 5.2, 6.4])); cx = float(np.interp(zz, [8, 14, 24, 34], [6, 5, 3, 1]))
        for j in range(8): a = (j + (zz % 2)) / 8 * 2 * math.pi; nn = V3((math.cos(a), math.sin(a), 0)); cc = jit(mix(CRM, WHT, .6)); card(V3((cx, s * 7.8, zz + 2)) + nn * (r + .3), V3((0, 0, -1)) + nn * .16, nn, 7.5, 5.6, 0, [x * .75 for x in cc], cc, 'leg' + q, .12)
    for i, (ax, ay, L) in enumerate(((1, .05, 7.5), (.84, .62 * s, 6.6), (.84, -.52 * s, 6.6), (-1, 0, 5))):
        d = V3((ax, ay, 0)).normalized(); o = V3((6, s * 8, 8.2)); P = [o, o + d * L * .5 + V3((0, 0, .8)), o + d * L + V3((0, 0, -1.2))]; V, F, U = tube(P, [(1.9, 1.9), (1.6, 1.6), (1.35, 1.35)], 8); Bd.put(V, F, U, [(.62, .46, .26)] * len(V), ['leg' + q] * len(V))
        e = P[2]; V, F, U = tube([e - d * .3, e + d * 2.2 + V3((0, 0, .1)), e + d * 3.8 + V3((0, 0, -1.9)), e + d * 4.0 + V3((0, 0, -4.4))], [(1.15, 1.2), (.95, 1.0), (.6, .6), (.05, .05)], 8); G.put(V, F, U, [(.10, .085, .07)] * len(V), ['leg' + q] * len(V))
V, F, U = tube([(20.5, 0, 81.6), (24.3, 0, 81.2), (26.3, 0, 78.6), (26.0, 0, 75.4)], [(1.9, 2.3), (1.55, 1.9), (1.0, 1.1), (.05, .05)], 10); G.put(V, F, U, [(.16, .12, .08)] * len(V), ['head'] * len(V))
I = Bag()
for s, e in zip((1, -1), EY):
    d = V3((1, s * .24, .02)).normalized(); V, F, U = ball((0, 0, 0), 3.5, 20, 22); q_ = V3((0, 0, 1)).rotation_difference(d); V = [q_ @ v + e - d * .9 for v in V]; cs = []
    for v in V: r = math.degrees(math.acos(max(-1, min(1, (V3(v) - (e - d * .9)).normalized().dot(d))))); cs.append((.02, .015, .01) if r < 24 else mix((1, .78, .22), (.95, .42, .05), ss(26, 50, r)) if r < 52 else (.05, .03, .02))
    I.put(V, F, U, cs, ['head'] * len(V))
Bd.make('Body', material('fur')); A.make('Tufts', material('tufts', feathers(), None, True)); G.make('Gloss', material('gloss', rough=.2)); I.make('Eyes', material('glow', rough=.1))
WHO = 'lizard'          # the shading below treats it as the others made here
exec(_part('# ------------------------------------------------ outward faces', None).replace("('Tufts', 'Gloss', 'Spines')", "('Tufts', 'Gloss', 'Spines', 'Eyes')").replace("o.name != 'Gloss'", "o.name not in ('Gloss', 'Eyes')").replace("WHO == 'lizard' and o.name == 'Body'", "o.name in ('Body', 'Eyes')").replace("'lizard': (29, 0, 11)", "'lizard': (14, 0, 84)").replace('(0, 0, 17), 92', '(0, 0, 54), 130').replace('(0, 0, 15), 88', '(0, 0, 50), 190').replace("hd, 30", "hd, 44").replace("(0, -1, .08)", "(1, 0, .05)"))
