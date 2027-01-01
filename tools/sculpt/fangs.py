# وحوش سهول الأنياب (الفصل الرابع عشر): ملكة الأنياب، وذيب النجوم (هيئة ناصر الرابعة)، وخنزير الحرب
from kit import *
from regionals import lunge
ALL = {}
def mon(f): ALL[f.__name__] = f; return f
def leg(s, b, x, z, top, r, col, toes, back=False, zone=''):
    "one walking leg from the body down: upper bone b, lower bone b2, a paw with toes and claws"
    k = -1 if back else 1; s.bone(b, (x, top, z), 'body'); s.bone(b + '2', (x - 2 * k, top * .48, z), b)
    P = [(x, top + 4, z * .9), (x + (4 if back else 1), top * .74, z), (x - (6 if back else 1), top * .44, z), (x - (3 if back else 0), top * .2, z), (x + 1, 4, z)]
    s.add(tube(P, [r * 1.5, r * 1.3, r * .74, r * .62, r * .74], n=24), col, [(b, 0), (b, .42), (b + '2', .58), (b + '2', 1)], k=4, zone=zone)
    s.add(ell((x + 4, 3.6, z), (r * 1.05, 3.6, r * .86)), col, b + '2', k=2, zone=zone)
    for i in range(3): q = (i - 1) * r * .5; s.add(ell((x + 4 + r * .72, 3, z + q), (r * .36, 2.7, r * .27)), col, b + '2', k=.9, zone=zone); s.add(tube([(x + 4 + r, 3, z + q), (x + 5 + r * 1.4, .8, z + q)], [1.1, .2], n=6), toes, b + '2', k=.3, zone=zone)
BR = lambda P, u, v, n: mixc('#6a3a10', '#ffe08a', sm(-.35, .9, n[:, 1] * .7 + n[:, 0] * .5))

@mon
def fangqueen():
    "the queen of fangs: a towering sabre-toothed hyena, hackles like a wall of blades, red war-cloth and gold on her back, a crown of fangs with one stolen ember burning in it, scars, and tired eyes"
    s = Sculpt(); s.zone('', tris=12000, h=1.0, size=1024, ao=.75); s.zone('mane', tris=6500, h=.85, size=512, ao=.5); s.zone('trim', tris=6500, h=.7, size=512, ao=.5); s.zone('glow', tris=900, h=.5, size=128, ao=0, light=.3); s.zone('eye', tris=300, h=.35, size=128, ao=0, light=0)
    s.bone('root', (0, 0, 0)); s.bone('body', (0, 62, 0), 'root'); s.bone('neck', (26, 76, 0), 'body'); s.bone('head', (44, 98, 0), 'neck'); s.bone('jaw', (48, 92, 0), 'head'); s.bone('tail', (-38, 62, 0), 'body'); s.bone('tail2', (-54, 48, 0), 'tail')
    F0, F1, F2 = '#5a3224', '#c8864a', '#f6dcae'
    def fur(P, u, v, n):
        C = mixc(mixc(F0, F1, sm(-.5, .5, n[:, 1] + .3 * n[:, 0])), F2, .55 * sm(.1, -.8, n[:, 1]) + .25 * sm(.7, 1, n[:, 1])); sp = sm(.60, .68, fbm(P * A(1, 1, 1.4), 7)) * sm(20, 34, P[:, 1]); C = mixc(C, '#2e1712', .85 * sp); return mixc(C, '#2e1712', .9 * sm(20, 10, P[:, 1]))
    s.add(tube([(-34, 56, 0), (-16, 58, 0), (6, 64, 0), (24, 70, 0)], [15, 17, 22, 21], n=20), fur, 'body', k=5); s.add(ell((20, 60, 0), (17, 22, 19)), fur, 'body', k=8); s.add(ell((-32, 56, 0), (14, 16, 16)), fur, 'body', k=6)
    s.add(tube([(20, 72, 0), (34, 84, 0), (44, 97, 0)], [18, 14.5, 12], n=18), fur, [('body', 0), ('neck', .4), ('head', 1)], k=6)
    # head: broad skull, long muzzle, heavy brow
    s.add(ell((46, 102, 0), (13, 11.6, 12.4)), fur, 'head', k=4); s.add(tube([(50, 101, 0), (62, 97, 0), (71, 95, 0)], [9.4, 7.4, 6.4], n=16), fur, 'head', k=4); s.add(ell((75, 97.4, 0), (3.4, 2.8, 4)), '#1c0f10', 'head', k=.8)
    s.add(tube([(48, 91, 0), (60, 86.6, 0), (68, 85.6, 0)], [6.6, 4.8, 3.8], n=14), fur, 'jaw', k=2.4); s.add(tube([(53, 91.2, 0), (62, 89.4, 0), (69, 89, 0)], [4, 4, 3.2], n=12, flat=((0, 1, 0), .5)), '#7a1e2a', 'jaw', k=1)
    iv = lambda P, u, v, n: mixc('#c8a878', '#fffbe8', sm(0, .5, u)); gold = BR
    for z in (1, -1):
        s.add(tube([(67, 94, 5 * z), (68.6, 84, 6 * z), (64, 70, 5.6 * z)], [2.6, 2.2, .3], n=18), iv, 'head', k=.6, zone='trim'); s.add(ring((68.2, 88.6, 5.8 * z), 2.5, .8, (.1, 1, 0)), gold, 'head', k=.2, zone='trim')
        for i in range(4): s.add(tube([(63 - i * 3.2, 92.6, 6.2 * z), (63.4 - i * 3.2, 88.8, 6.5 * z)], [1.3, .2], n=6), iv, 'head', k=.3, zone='trim'); s.add(tube([(66 - i * 3.6, 87.6, 3.8 * z), (66.4 - i * 3.6, 91.4, 4.4 * z)], [1.1, .2], n=6), iv, 'jaw', k=.3, zone='trim')
        s.add(tube([(59.6, 103.6, 3.4 * z), (57.4, 107.4, 7.6 * z), (51, 110.6, 12 * z)], [2.2, 2.8, 1], n=12), fur, 'head', k=1.4); eyeball(s, (55.6, 103.4, 8.2 * z), 3.4, (.72, .02, .68 * z), iris='#ffb02a', pup=.2, iri=.82, slit=.6, lid=.36, lidc='#3a1c16', tilt=16 * z)
        s.add(tube([(54, 99, 10 * z), (60, 94, 8.4 * z)], [.9, .3], n=8), '#8fe0d0', 'head', k=.2, zone='trim')
        s.add(tube([(40, 110, 8 * z), (35, 120, 15 * z), (30, 125, 20 * z)], [6.4, 6, 1], n=14, flat=((1, -.2, -.3 * z), .5)), fur, 'head', k=1.8); s.add(tube([(41.6, 111, 9 * z), (37, 119, 15 * z)], [3.2, 2.2], n=10, flat=((1, -.2, -.3 * z), .5)), '#8a3a3a', 'head', k=.8)
        s.add(ring((33, 121.4, 17.4 * z), 2.9, .8, (.4, .1, 1)), gold, 'head', k=.2, zone='trim')
    # one scar across the nose
    s.add(tube([(60, 104.6, -6), (63.6, 104.2, 0), (62, 102, 6.6)], [.3, 1, .3], n=14), '#f0b0a0', 'head', k=.3, op='-')
    # hackles: three rows of blades from brow to hip
    def hk(P, u, v, n): return mixc(mixc('#22101a', '#7a2a2a', sm(.1, .7, u)), '#ffb06a', sm(.72, 1, u))
    SP_ = [(41, 111), (36, 106), (30, 100), (23, 94), (14, 88), (4, 84), (-7, 80), (-18, 76), (-28, 72)]
    for i, (x, y) in enumerate(SP_):
        L = 25 - 1.6 * abs(i - 3); b = 'head' if i < 1 else 'neck' if i < 3 else 'body'
        for q in (0, 1, -1): s.add(tube([(x, y - 4, 4.6 * q), (x - 5, y + L * .5 - 4 * abs(q), 9 * q), (x - 16, y + L - 8 * abs(q), 13 * q)], [5, 4.4, .3], n=14, flat=((0, 0, 1), .5)), hk, b, k=1.6, zone='mane')
    cd = unit(A(.62, .78, 0)); ce = unit(np.cross(cd, A(0, 0, 1))); s.add(ring((29, 80, 0), 17.2, 1.9, tuple(cd)), gold, 'neck', k=.5, zone='trim')
    for i in range(9): a = (i - 4) * .34; p = A(29, 80, 0) + ce * 18.4 * np.cos(a) + A(0, 0, 18.4 * np.sin(a)); s.add(tube([p, p + A(1.6, -6, 0), p + A(.4, -13 + abs(i - 4), 0)], [2.3, 1.9, .2], n=10), iv, 'neck', k=.3, zone='trim')
    # the crown of fangs
    s.add(ring((45, 113, 0), 9.4, 1.9, (-.25, 1, 0), (1, 1.05)), gold, 'head', k=.5, zone='trim')
    for i in range(7):
        a = (i - 3) * .5; c, q = np.cos(a), np.sin(a); h = 17 - 2.6 * abs(i - 3); p = A(45 + 9.4 * c, 112.6 + 2.4 * c, 9.9 * q); s.add(tube([p, p + A(2.4 * c, h * .5, 2 * q), p + A(.6 * c, h, 1.2 * q)], [2.1, 1.7, .2], n=12), iv, 'head', k=.4, zone='trim')
    s.add(ell((56.6, 117.6, 0), (2.6, 3.6, 2.6)), '#ffb43a', 'head', k=.2, zone='glow')
    # war cloth with a border and hanging fangs
    def cloth(P, u, v, n):
        e = np.abs(P[:, 2]); C = mixc('#6a141c', '#d8403a', sm(-.3, .9, n[:, 1] + .2 * n[:, 0])); C = mixc(C, '#ffcf5a', .95 * sm(.86, .93, np.cos(P[:, 1] * .9)) * sm(48, 44, P[:, 1])); return mixc(C, '#ffcf5a', .9 * sm(.55, .7, np.sin(P[:, 0] * .55) * np.sin(P[:, 1] * .5)) * sm(46, 52, P[:, 1]) * sm(8, 12, e))
    s.add(cut(cut(tube([(-26, 59, 0), (-6, 61, 0), (14, 66, 0)], [20, 22, 24.4], n=14), (-22, 0, 0), (-1, 0, 0)), (9, 0, 0), (1, 0, 0)), cloth, 'body', k=.8, zone='trim')
    for z in (1, -1):
        for i in range(5): x = -18 + i * 6.2; s.add(tube([(x, 42, 17.5 * z), (x + .6, 36, 18 * z), (x - .6, 30, 17 * z)], [1.9, 1.6, .2], n=10), iv if i % 2 else gold, 'body', k=.3, zone='trim')
        s.add(ring((24, 62, 18 * z), 6, 1.6, (.25, .1, 1)), gold, 'body', k=.4, zone='trim'); s.add(ell((24.6, 62, 18.6 * z), (3.6, 3.6, 2)), '#b8262e', 'body', k=.3, zone='trim')
        leg(s, 'f' + ('L' if z > 0 else 'R'), 22, 13 * z, 52, 8, fur, '#f0e0c0'); leg(s, 'b' + ('L' if z > 0 else 'R'), -32, 12 * z, 48, 8, fur, '#f0e0c0', back=True)
        for x, h in ((22, 16), (22, 20)): s.add(ring((x - 1, h, 13 * z), 5.8, 1.3, (0, 1, 0)), gold, ('fL2' if z > 0 else 'fR2'), k=.3, zone='trim')
    s.add(tube([(-42, 62, 0), (-54, 58, 0), (-62, 42, 0), (-66, 28, 0)], [5.4, 4, 3.2, 3], n=20), fur, [('tail', 0), ('tail', .4), ('tail2', .6), ('tail2', 1)], k=2)
    for i in range(6): a = i / 6 * 2 * np.pi; s.add(tube([(-65, 31, 0), (-67 + 4 * np.cos(a), 21, 4.4 * np.sin(a)), (-68, 9, 0)], [2.4, 3.2, .3], n=12), hk, 'tail2', k=1.4, zone='mane')
    s.clips['idle'] = (3.2, {'body': lambda t: (0, 0, S2(1)(t)), 'body@': lambda t: (0, S2(1.2, .1)(t), 0), 'neck': lambda t: (0, S2(2, .2)(t), S2(2.4, .1)(t)), 'head': lambda t: (S2(1.6, .4)(t), S2(6, .25)(t), S2(2.4, .35)(t)), 'jaw': lambda t: (0, 0, -7 + S2(5, .3)(t)), 'tail': lambda t: (S2(12)(t), S2(8, .2)(t), 0), 'tail2': lambda t: (S2(14, .15)(t), 0, 0)})
    lunge(s, .9, 9, {'neck': ((0, 0, 18), (0, 0, -24)), 'head': ((0, 0, 12), (0, 0, -6)), 'jaw': ((0, 0, -26), (0, 0, 8)), 'fL': ((0, 0, 34), (0, 0, -22)), 'fL2': ((0, 0, -30), (0, 0, 8)), 'tail': ((0, 0, -16), (0, 0, 14))}); return s

@mon
def starwolf():
    "Nasser's fourth form: a great wolf made of night sky, constellations lit in its coat, a mane that drifts like a pale nebula, a crescent on its brow"
    s = Sculpt(); s.zone('', tris=10500, h=.8, size=1024, ao=.6); s.zone('mane', tris=7000, h=.7, size=512, ao=.35); s.zone('glow', tris=1600, h=.45, size=128, ao=0, light=.3); s.zone('eye', tris=300, h=.3, size=128, ao=0, light=0)
    s.bone('root', (0, 0, 0)); s.bone('body', (0, 44, 0), 'root'); s.bone('neck', (18, 52, 0), 'body'); s.bone('head', (32, 69, 0), 'neck'); s.bone('jaw', (35, 64, 0), 'head'); s.bone('tail', (-26, 48, 0), 'body'); s.bone('tail2', (-42, 50, 0), 'tail')
    rs = np.random.default_rng(4); ST = rs.uniform((-30, 20, -14), (34, 74, 14), (120, 3))
    def sky(P, u, v, n):
        C = mixc(mixc('#151a44', '#3c56a8', sm(-.5, .6, n[:, 1])), '#8fb0f0', .55 * sm(.55, 1, n[:, 1])); C = mixc(C, '#8a5ac8', .5 * sm(.45, .7, fbm(P, 15))); C = mixc(C, '#dfe8ff', .75 * sm(-.3, -.9, n[:, 1]) * sm(20, 34, P[:, 1]))
        d = np.sqrt(((P[:, None, :] - ST[None]) ** 2).sum(-1)).min(1) if len(P) < 60000 else np.concatenate([np.sqrt(((p[:, None, :] - ST[None]) ** 2).sum(-1)).min(1) for p in np.array_split(P, len(P) // 40000 + 1)])
        return mixc(C, '#ffffff', sm(1.5, .7, d))
    s.add(tube([(-22, 45, 0), (-8, 44, 0), (8, 46, 0), (18, 49, 0)], [10.6, 11.4, 14, 13.4], n=18), sky, 'body', k=4); s.add(ell((-21, 44, 0), (10, 11, 10.6)), sky, 'body', k=4); s.add(ell((14, 42, 0), (11, 14, 12)), sky, 'body', k=5)
    s.add(tube([(15, 51, 0), (25, 60, 0), (32, 68, 0)], [11.4, 9.6, 8.4], n=16), sky, [('body', 0), ('neck', .4), ('head', 1)], k=4)
    s.add(ell((33, 72, 0), (9, 8.2, 8.6)), sky, 'head', k=3); s.add(tube([(36, 71, 0), (45, 67.6, 0), (52, 66.4, 0)], [6.4, 4.6, 3.7], n=14), sky, 'head', k=3); s.add(ell((55, 68, 0), (2.1, 1.7, 2.3)), '#0c1028', 'head', k=.5)
    s.add(tube([(35, 64, 0), (44, 61.4, 0), (50, 61.2, 0)], [4.6, 3.2, 2.4], n=12), sky, 'jaw', k=1.6)
    for z in (1, -1):
        s.add(tube([(50.6, 64.4, 2.6 * z), (50.4, 61, 2.9 * z)], [1, .15], n=6), '#ffffff', 'head', k=.2); s.add(tube([(43.4, 73.4, 2.4 * z), (41.6, 76, 5 * z), (37, 78, 8 * z)], [1.2, 1.7, .6], n=10), sky, 'head', k=.9)
        eyeball(s, (40, 73, 5.6 * z), 2.7, (.7, .05, .7 * z), iris='#ffe58a', pup=.3, iri=.88, lid=.24, lidc='#1c2456', tilt=8 * z)
        s.add(tube([(30, 78, 5 * z), (27, 88, 8 * z), (24, 97, 9.4 * z)], [4.6, 4, .4], n=14, flat=((1, 0, -.4 * z), .5)), sky, 'head', k=1.4); s.add(tube([(31.6, 79, 5.8 * z), (28.6, 89, 8.4 * z)], [2.4, 1.2], n=10, flat=((1, 0, -.4 * z), .5)), '#b8c8ff', 'head', k=.6)
        for j in range(3): s.add(tube([(33, 71 - j * 2.6, 7.4 * z), (27, 69 - j * 4, 10 * z), (20 + j, 67 - j * 5.4, 11.4 * z)], [2.2, 2.3, .2], n=11, flat=((0, .2, 1), .5)), lambda P, u, v, n: mixc('#6a7ed0', '#f0f4ff', u), 'head', k=1, zone='mane')
        leg(s, 'f' + ('L' if z > 0 else 'R'), 15, 7.6 * z, 38, 5, sky, '#dfe8ff'); leg(s, 'b' + ('L' if z > 0 else 'R'), -21, 7.4 * z, 37, 5, sky, '#dfe8ff', back=True)
        for x, b in ((15, 'f'), (-22, 'b')): s.add(ring((x, 9, 7.6 * z), 4.1, .7, (0, 1, 0)), '#8fe8ff', b + ('L2' if z > 0 else 'R2'), k=.2, zone='glow')
    neb = lambda P, u, v, n: mixc(mixc('#5a6ad0', '#c8d8ff', sm(0, .6, u)), '#ffffff', .8 * sm(.6, 1, u)); ne2 = lambda P, u, v, n: mixc(mixc('#6a4ab8', '#e0a8f0', sm(0, .6, u)), '#fff0ff', .8 * sm(.6, 1, u))
    for i, (x, y) in enumerate([(33, 80), (28, 75), (22, 69), (15, 63), (7, 60), (-2, 57)]):
        L = 19 - 1.1 * abs(i - 2); b = 'head' if i < 1 else 'neck' if i < 4 else 'body'
        for q in (0, 1, -1): s.add(tube([(x, y - 3, 3.4 * q), (x - 7, y + L * .5 - 3 * abs(q), 7 * q), (x - 17, y + L * .72 - 6 * abs(q), 10 * q), (x - 25, y + L * .95 - 7 * abs(q), 9 * q)], [3.6, 4, 2.8, .25], n=16, flat=((0, 0, 1), .55)), ne2 if (i + q) % 3 == 0 else neb, b, k=1.3, zone='mane')
    for i in range(6): a = (i - 2.5) * .36; p = A(25, 55 - 4 * np.cos(a), 10 * np.sin(a)); s.add(tube([p, p + A(4, -7, 2 * a), p + A(1, -16, 3 * a)], [4, 3.2, .3], n=12), neb, 'neck', k=1.5, zone='mane')
    s.add(tube([(-28, 48, 0), (-38, 52, 0), (-50, 56, 0), (-62, 66, 0)], [4, 5.4, 5.4, .8], n=20), sky, [('tail', 0), ('tail', .4), ('tail2', .6), ('tail2', 1)], k=2)
    for i in range(8): a = i / 8 * 2 * np.pi; c, q = np.cos(a), np.sin(a); s.add(tube([(-40, 52 + 2.4 * c, 2.4 * q), (-52, 57 + 7 * c, 7 * q), (-64, 66 + 6 * c, 5 * q), (-74, 76 + 2 * c, 2 * q)], [3, 3.6, 2.4, .2], n=14), ne2 if i % 3 == 0 else neb, 'tail2', k=1.3, zone='mane')
    # the crescent, and a few stars that shine for themselves
    for i in range(9): a = -1.25 + i * .31; s.add(ell((41.6 - abs(i - 4) * .35, 78.6 + 3 * np.sin(a) + .6, 3.1 * np.cos(a) - 1.2), (.9, .8 + .1 * (4 - abs(i - 4)), .9)), '#fff6c8', 'head', k=.5, zone='glow')
    for p in [(12, 52, 12.6), (4, 46, 14), (-6, 49, 11.2), (-16, 47, 10.6), (-22, 52, 8)]:
        for z in (1, -1): s.add(ell((p[0], p[1], p[2] * z), (1.3, 1.3, .8)), '#fff6c8', 'body', k=.2, zone='glow')
    s.clips['idle'] = (2.8, {'body': lambda t: (0, 0, S2(1)(t)), 'body@': lambda t: (0, S2(.9, .1)(t), 0), 'neck': lambda t: (0, S2(2, .2)(t), S2(2.4, .1)(t)), 'head': lambda t: (S2(2, .4)(t), S2(6, .25)(t), S2(2, .35)(t)), 'jaw': lambda t: (0, 0, -4 + S2(3, .3)(t)), 'tail': lambda t: (S2(14)(t), S2(6, .2)(t), 0), 'tail2': lambda t: (S2(16, .18)(t), 0, S2(5)(t))})
    lunge(s, .7, 11, {'neck': ((0, 0, 14), (0, 0, -20)), 'head': ((0, 0, 10), (0, 0, -4)), 'jaw': ((0, 0, -24), (0, 0, 6)), 'tail': ((0, 0, -18), (0, 0, 14))}); return s

@mon
def tusker():
    "a war boar of the plains: a wall of bristles and beaten bronze plates, tusks capped in gold, and the queen's red banner lashed to its back"
    s = Sculpt(); s.zone('', tris=9500, h=.85, size=1024, ao=.7); s.zone('trim', tris=7500, h=.7, size=512, ao=.5); s.zone('eye', tris=300, h=.3, size=128, ao=0, light=0)
    s.bone('root', (0, 0, 0)); s.bone('body', (0, 36, 0), 'root'); s.bone('head', (22, 40, 0), 'body'); s.bone('tail', (-32, 42, 0), 'body'); s.bone('flag', (-12, 60, 0), 'body')
    def hide(P, u, v, n): C = mixc(mixc('#2c1c22', '#7a5a4e', sm(-.5, .7, n[:, 1] + .2 * n[:, 0])), '#c8a088', .4 * sm(.1, -.8, n[:, 1])); return mixc(C, '#2c1c22', .6 * sm(.56, .68, fbm(P * A(1, 1, 1), 5)))
    s.add(tube([(-24, 36, 0), (-6, 38, 0), (12, 42, 0), (22, 41, 0)], [16, 20, 22.6, 18], n=18), hide, 'body', k=5); s.add(tube([(22, 41, 0), (36, 34, 0), (48, 28, 0)], [16.4, 11.6, 7], n=18), hide, 'head', k=5); s.add(cut(tube([(46, 28.6, 0), (53, 26.4, 0)], [7.6, 7.4]), (52.4, 26, 0), (1, -.3, 0)), '#b87a70', 'head', k=1)
    s.add(tube([(34, 24, 0), (46, 21.4, 0)], [6, 4], n=10), hide, 'head', k=2.4)
    iv = lambda P, u, v, n: mixc('#b89868', '#fffbe8', sm(0, .6, u))
    for z in (1, -1):
        s.add(ell((53, 26.6, 2.8 * z), (1.2, 2, 1.5)), '#2a1014', 'head', k=.3, op='-'); s.add(tube([(42, 23, 6 * z), (49, 21, 12 * z), (54, 28, 14.6 * z), (52, 38, 13 * z)], [3.2, 3, 2.3, .3], n=20), iv, 'head', k=.7, zone='trim'); s.add(tube([(53.4, 30, 14.4 * z), (52, 38.6, 13 * z)], [2.4, .5], n=8), BR, 'head', k=.3, zone='trim'); s.add(tube([(39, 26, 8 * z), (43, 28, 12 * z), (44, 34, 12 * z)], [2, 1.7, .2], n=12), iv, 'head', k=.4, zone='trim')
        eyeball(s, (37, 42, 8.6 * z), 2.5, (.6, .05, .8 * z), iris='#ff5a3a', pup=.3, iri=.85, lid=.38, lidc='#2c1c22', tilt=18 * z); s.add(tube([(37, 47, 4 * z), (41, 45, 8 * z), (36, 43, 12 * z)], [2, 3, 1], n=10), hide, 'head', k=1.2)
        s.add(tube([(27, 52, 9 * z), (23, 60, 16 * z), (17, 62, 21 * z)], [4.6, 4.8, .5], n=12, flat=((1, .2, -.3 * z), .5)), hide, 'head', k=1.4); s.add(ring((21.6, 60, 17 * z), 2.2, .7, (.3, 0, 1)), BR, 'head', k=.2, zone='trim')
        leg(s, 'f' + ('L' if z > 0 else 'R'), 14, 11 * z, 30, 6, hide, '#1c1014'); leg(s, 'b' + ('L' if z > 0 else 'R'), -22, 10.6 * z, 30, 6, hide, '#1c1014', back=True)
    br = lambda P, u, v, n: mixc(mixc('#1c1014', '#5a2a2a', u), '#f0905a', .8 * sm(.7, 1, u))
    for i in range(10):
        x = 30 - i * 6; y = 55 + 7 * np.sin((i + 1) / 10 * np.pi)
        if 3 < i < 7: continue
        for q in (0, 1, -1): s.add(tube([(x, y - 4, 4 * q), (x - 5, y + 6 - 2 * abs(q), 6 * q), (x - 11, y + 13 - 5 * abs(q), 8 * q)], [3.2, 2.8, .2], n=10, flat=((0, 0, 1), .5)), br, 'head' if i < 1 else 'body', k=1.2)
    # bronze plates: brow, shoulders, back
    def pl(P, u, v, n): return mixc('#5a3a1c', '#f0c070', sm(-.3, .9, n[:, 1] * .7 + n[:, 0] * .5)) * (1 - .25 * sm(.62, .7, fbm(P, 3)))[:, None]
    s.add(cut(ell((33, 41, 0), (12, 13.4, 10)), (0, 44, 0), (-.3, -1, 0)), pl, 'head', k=.8, zone='trim'); s.add(tube([(41, 50, 0), (47, 57, 0), (45, 66, 0)], [3, 2.4, .2], n=12), iv, 'head', k=.5, zone='trim')
    for x, r in ((9, 24.6), (-2, 23.4), (-13, 21.6)): s.add(cut(cut(cut(tube([(x - 5, 39, 0), (x + 5, 41, 0)], [r, r], n=6), (x - 4.4, 0, 0), (-1, 0, 0)), (x + 4.4, 0, 0), (1, 0, 0)), (0, 41, 0), (0, -1, 0)), pl, 'body', k=.7, zone='trim')
    for z in (1, -1):
        for x in (9, -2, -13): s.add(ell((x, 46, 22.4 * z - (.6 * z if x < 0 else 0)), (1.8, 1.8, 1.4)), '#ffe08a', 'body', k=.3, zone='trim')
    wd = '#5a3a26'; s.add(tube([(-10, 56, 0), (-16, 100, 0)], [1.6, 1.3], n=8), wd, 'flag', k=.4, zone='trim'); s.add(ell((-16.4, 102, 0), (2, 4, 2)), '#ffe08a', 'flag', k=.3, zone='trim')
    fl = lambda P, u, v, n: mixc(mixc('#7a1620', '#e04a3a', sm(-.4, .8, n[:, 2] + .4 * n[:, 1])), '#ffe0a0', .95 * sm(3.4, 2.8, np.abs(np.hypot(P[:, 0] + 31, P[:, 1] - 84) - 5)))
    for i in range(7):  # a square war flag, cut in flat strips that ride one wave
        x = -18 - i * 4.4; an = .5 * np.cos(i * 1.1); R = np.array([[np.cos(an), 0, np.sin(an)], [0, 1, 0], [-np.sin(an), 0, np.cos(an)]]); s.add(box((x, 84 - i * .35, 2.2 * np.sin(i * 1.1)), (2.9, 12.5, .9), .5, R), fl, 'flag', k=.5, zone='trim')
    s.add(tube([(-38, 42, 0), (-44, 46, 1), (-45, 40, 3), (-42, 36, 2)], [2.2, 1.8, 1.6, 2.4], n=14), hide, 'tail', k=1)
    s.clips['idle'] = (2.4, {'body': lambda t: (0, 0, S2(1.2)(t)), 'body@': lambda t: (0, S2(1, .1)(t), 0), 'head': lambda t: (S2(2, .3)(t), S2(5, .2)(t), S2(4, .35)(t)), 'tail': lambda t: (S2(22, 0, 2)(t), 0, 0), 'flag': lambda t: (S2(3, .2)(t), S2(7, .1)(t), 0)})
    lunge(s, .75, 8, {'head': ((0, 0, -22), (0, 0, 30)), 'flag': ((0, 0, 10), (0, 0, -12))}); return s
