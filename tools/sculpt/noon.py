# وحوش هضبة الظهيرة السوداء (الفصل الثاني عشر): ظلّ ناصر، وجُعَل الشمس، وجمل السراب
from kit import *
from bosses import scaled
from regionals import lunge
ALL = {}
def mon(f): ALL[f.__name__] = f; return f

@mon
def shade():
    "Nasser's own shadow, standing up: dishdasha, turban, khanjar and cane, all of night, a thin sunlit edge, two pale slits for eyes, and a hem that runs into smoke"
    s = Sculpt(); s.zone('', tris=11000, h=1.0, size=1024, ao=.7); s.zone('trim', tris=5500, h=.7, size=512, ao=.5); s.zone('glow', tris=2600, h=.7, size=256, ao=.1, light=.3); s.zone('eye', tris=300, h=.35, size=128, ao=0, light=0)
    s.bone('root', (0, 0, 0)); s.bone('skirt', (0, 72, 0), 'root'); s.bone('hem', (0, 32, 0), 'skirt'); s.bone('body', (0, 76, 0), 'root'); s.bone('head', (1, 124, 0), 'body'); s.bone('tail', (-9, 138, 4), 'head')
    for z, n in ((1, 'L'), (-1, 'R')): s.bone('arm' + n, (0, 113, 15 * z), 'body')
    s.bone('foreL', (4, 92, 27), 'armL'); s.bone('foreR', (12, 94, -28), 'armR')
    K0, K1, K2, RIM = '#0d0a18', '#241c3e', '#4a3a78', '#c8a0ff'
    def night(P, u, v, n):
        C = mixc(mixc(K0, K1, sm(-.5, .6, n[:, 1] * .4 + n[:, 0] * .6)), K2, .7 * sm(.35, 1, n[:, 0] * .5 + n[:, 1] * .8)); return mixc(C, '#6a4ab0', .5 * sm(.56, .7, fbm(P, 7)) * sm(80, 10, P[:, 1]))
    s.add(tube([(0, 92, 0), (0, 70, 0), (0, 44, 0), (-1, 24, 0), (-2, 15, 0)], [13, 14.5, 17.5, 20, 13], n=20, flat=((1, 0, 0), .8)), night, [('body', 0), ('skirt', .3), ('skirt', .6), ('hem', 1)], k=4)
    for i in range(7):   # folds
        a = i / 7 * 2 * np.pi + .2; c, q = np.cos(a), np.sin(a); s.add(tube([(c * 11, 66, q * 13), (c * 15, 40, q * 17), (c * 19, 10, q * 21)], [1.4, 3, 4], n=12), night, [('skirt', 0), ('skirt', .5), ('hem', 1)], k=4)
    for i in range(15):   # the hem runs along the ground like spilled ink
        a = i / 15 * 2 * np.pi; c, q = np.cos(a), np.sin(a); L = 1 + .5 * ((i * 7) % 5) / 5; b = 1.35 if c < 0 else .8
        s.add(tube([(c * 12, 16, q * 14), (c * 22, 6, q * 23), (c * 30 * L * b, 2.2, q * 30 * L), (c * 41 * L * b, .8, q * 38 * L + 5 * (i % 2 - .5))], [6.5, 6, 3.6, .4], n=16, flat=((0, 1, 0), .6)), lambda P, u, v, n: mixc(mixc(K0, K1, sm(0, .8, n[:, 1])), '#7a55c8', .65 * sm(.55, 1, u)), 'hem', k=4)
    s.add(ell((0, 100, 0), (11.5, 18, 15)), night, 'body', k=5); s.add(tube([(0, 113, -14), (0, 116, 0), (0, 113, 14)], [6, 7, 6]), night, 'body', k=4); s.add(tube([(0, 112, 0), (1, 124, 0)], [5.4, 4.8]), night, 'body', k=3)
    AR = {'L': [(0, 112, 14), (1, 101, 22), (4, 92, 27), (13, 84, 28), (20, 79, 26)], 'R': [(0, 112, -14), (4, 102, -23), (12, 94, -28), (23, 97, -28), (31, 101, -26)]}
    for n, p in AR.items():
        z = 1 if n == 'L' else -1; s.add(tube(p[:3], [6.2, 6, 6]), night, 'arm' + n, k=3); s.add(tube([p[2], p[3]], [6, 7.4]), night, 'fore' + n, k=2.6); s.add(tube(p[3:], [3.6, 3]), night, 'fore' + n, k=1.6); h = A(*p[4]); d = unit(h - A(*p[3]))
        s.add(tube([A(*p[3]) + A(-2, 1, 0), A(*p[3]) + A(-4, -10, 1 * z), A(*p[3]) + A(-9, -24, 2 * z)], [6.4, 4.6, .4], n=12, flat=((0, 0, 1), .5)), night, 'fore' + n, k=2.6)
        s.add(ell(h + d * 2.4, (3.6, 3.4, 3.4)), night, 'fore' + n, k=1.2)
        if n == 'L':
            for i in range(4): f = i - 1.5; a = h + d * 4 + A(0, 0, f * 1.7); s.add(tube([a, a + d * 7 + A(0, 0, f * 1.2), a + d * 14 + A(2, -2, f * 1.7)], [1.4, 1.2, .2], n=8), night, 'foreL', k=.7)
        else:
            for i in range(4): a = h + d * 2.4 + A(0, 3 - i * 2, 0); s.add(tube([a + A(0, 0, -3), a + A(4, 0, 0), a + A(0, 0, 3)], [1.2, 1.3, 1], n=8), night, 'foreR', k=.6)
    # a head with no face: only the turban, its tail, and the eyes
    s.add(ell((2, 134, 0), (9, 11.6, 9)), night, 'head', k=2); s.add(ell((6, 127, 0), (5.4, 6, 5.8)), night, 'head', k=3); s.add(tube([(10, 137, 0), (12.4, 132, 0), (10.8, 130.6, 0)], [1.2, 1.7, 1]), night, 'head', k=1.6)
    cl = lambda P, u, v, n: mixc(mixc(K1, '#5a4694', sm(-.3, .9, n[:, 1] + .3 * n[:, 0])), RIM, .55 * sm(.86, .97, np.sin(v * 6.283 + u * 9)))
    for i, (y, r, w, tx, tz) in enumerate([(139.4, 9.6, 3.4, -.24, .1), (142.4, 10, 3.5, -.12, -.16), (145.6, 9.2, 3.4, -.3, .14), (148.6, 7, 3.4, -.1, -.1)]): s.add(ring((0, y, 0), r, w, (tx, 1, tz), (1, 1)), cl, 'head', k=1.2, zone='trim')
    s.add(ell((-1, 147, 0), (8, 6, 8)), cl, 'head', k=1.6, zone='trim'); s.add(tube([(-8, 143, 4), (-15, 134, 6), (-18, 118, 8), (-24, 102, 9), (-32, 90, 8)], [3.4, 4.4, 4.4, 3.4, .4], n=18, flat=((1, 0, .3), .45)), cl, [('head', 0), ('tail', .3), ('tail', 1)], k=1.4, zone='trim')
    for z in (1, -1): s.add(tube([(10.6, 134.6, 1.7 * z), (10.9, 135.4, 4 * z), (8.6, 137, 7 * z)], [.5, 1.25, .3], n=10), '#f4ecff', 'head', k=.2, kc=.2, zone='eye')
    # belt, khanjar and cane: the only things the sun still finds on him
    gold = lambda P, u, v, n: mixc('#6a4a8a', '#ffe9b0', sm(-.2, .95, n[:, 1] * .7 + n[:, 0] * .6))
    s.add(ring((0, 84, 0), 14, 2, (0, 1, 0), (1, 1.6)), gold, 'body', k=.6, zone='trim')
    s.add(tube([(15, 96, 0), (16, 88, 0), (17, 80, 1), (17, 73, 5), (15, 69, 11)], [2.2, 1.7, 3, 2.6, .8], n=16), gold, 'body', k=.7, zone='trim'); s.add(ell((15.4, 98, 0), (2.4, 2.2, 4)), gold, 'body', k=.7, zone='trim')
    s.add(tube([(33.5, 142, -26), (33.4, 100, -26), (32, 50, -27), (30, 2, -28)], [1.5, 1.6, 1.5, 1.2], n=20), lambda P, u, v, n: mixc(K1, '#8a6ac8', sm(-.2, .9, n[:, 0])), 'foreR', k=.5, zone='trim')
    s.add(tube([(33.5, 142, -26), (32, 151, -26), (24, 153, -26), (20.6, 146, -26)], [1.5, 1.7, 1.6, .9], n=14), gold, 'foreR', k=.5, zone='trim')
    # shreds of light caught at the edge, and motes falling upward
    for a, y in ((.5, 60), (2.1, 48), (3.6, 66), (5.0, 40), (1.3, 30), (4.3, 26)): c, q = np.cos(a), np.sin(a); R = 15 + (70 - y) * .14; s.add(tube([(c * R, y + 9, q * (R + 2)), (c * (R + 1.6), y, q * (R + 3.4)), (c * (R + 1), y - 10, q * (R + 4))], [.3, 1, .3], n=8), '#ffe2a0', 'skirt' if y > 40 else 'hem', k=.2, zone='glow')
    for i in range(9): a = i / 9 * 2 * np.pi + .3; s.add(ell((np.cos(a) * (28 + i % 3 * 5), 20 + (i * 37 % 90), np.sin(a) * (30 + i % 2 * 6)), (1.7, 2.6, 1.7)), '#d8b8ff', 'hem' if i % 2 else 'body', k=.2, zone='glow')
    s.clips['idle'] = (3.8, {'body': lambda t: (S2(1.4, .2)(t), S2(4)(t), S2(1.8, .1)(t)), 'head': lambda t: (S2(3, .3)(t), S2(6, .15)(t), -3 + S2(3, .4)(t)), 'tail': lambda t: (S2(5, .4)(t), 0, S2(8, .2)(t)), 'skirt': lambda t: (S2(2)(t), 0, S2(1.4, .3)(t)), 'hem': lambda t: (S2(3, -.2)(t), S2(6, .1)(t), 0), 'armL': lambda t: (S2(4, .2)(t), 0, S2(5, .1)(t)), 'foreL': lambda t: (0, 0, S2(7, .35)(t)), 'armR': lambda t: (S2(2, .3)(t), 0, S2(2)(t))})
    up = lambda t: sm(0, .36, t) - sm(.42, .58, t); dn = lambda t: sm(.40, .58, t) - sm(.78, 1, t)
    s.clips['attack'] = (1.0, {'root@': lambda t: (-6 * up(t) + 16 * dn(t), 0, 0), 'body': lambda t: (0, -22 * up(t) + 26 * dn(t), 8 * up(t) - 15 * dn(t)), 'head': lambda t: (0, 12 * up(t), 8 * up(t)), 'armR': lambda t: (0, 0, 92 * up(t) - 26 * dn(t)), 'foreR': lambda t: (0, 0, 40 * up(t) - 20 * dn(t)), 'armL': lambda t: (-14 * up(t), 0, -20 * up(t) + 40 * dn(t)), 'tail': lambda t: (0, 0, 20 * up(t) - 34 * dn(t)), 'hem': lambda t: (0, 0, 10 * up(t) - 16 * dn(t))})
    return s

@mon
def scarab():
    "a sun beetle: a black lacquer shell with a gold sun inlaid, a three-pronged horn, and a coal held between its forelegs"
    s = Sculpt(); s.zone('', tris=9000, h=.75, size=1024, ao=.75); s.zone('trim', tris=5000, h=.65, size=512, ao=.4); s.zone('glow', tris=900, h=.6, size=128, ao=0, light=.3); s.zone('eye', tris=300, h=.3, size=128, ao=0, light=0)
    s.bone('root', (0, 0, 0)); s.bone('body', (0, 24, 0), 'root'); s.bone('head', (20, 24, 0), 'body')
    B, L, D = '#33262a', '#a8663a', '#150f14'
    def shell(P, u, v, n):
        C = mixc(mixc(D, B, sm(-.3, .6, n[:, 1])), L, .75 * sm(.5, 1, n[:, 1] * .8 + n[:, 0] * .45)); C = mixc(C, '#e08a4a', .3 * sm(.7, .95, np.sin(P[:, 2] * 1.1)) * sm(.1, .7, n[:, 1])); return C
    s.add(ell((-8, 27, 0), (25, 19, 21)), shell, 'body', k=3); s.add(ell((13, 25, 0), (10, 14, 16.5)), shell, 'body', k=1.8); s.add(ell((-8, 17, 0), (22, 9, 17)), D, 'body', k=2)
    s.add(tube([(8, 44, 0), (-8, 47.4, 0), (-28, 38, 0), (-33.4, 27, 0)], [.9, 1, 1, .8], n=18), D, 'body', k=.8, op='-')
    s.add(ell((25, 24, 0), (8.6, 7.4, 9.6)), shell, 'head', k=2); gold = lambda P, u, v, n: mixc('#8a5a24', '#ffe49a', sm(-.4, .95, n[:, 1] * .7 + n[:, 0] * .5))
    s.add(tube([(29, 27, 0), (38, 34, 0), (43, 44, 0), (42, 53, 0)], [3.8, 3, 2.3, .4], n=16), gold, 'head', k=1.6, zone='trim')
    for z in (1, -1):
        s.add(tube([(38, 34, 0), (43, 38, 5 * z), (45, 45, 8 * z)], [2, 1.7, .3], n=10), gold, 'head', k=1, zone='trim'); s.add(tube([(30, 22, 4 * z), (36, 20, 6 * z), (38, 18, 2.6 * z)], [2, 1.6, .4], n=8), gold, 'head', k=.7, zone='trim')
        eyeball(s, (28.6, 26.6, 7.2 * z), 3.5, (.8, .15, .58 * z), iris='#ff8a2c', pup=.42, iri=.9, lid=.28, lidc=B, tilt=18 * z)
        for j, (x, fx, r) in enumerate(((16, 27, 5), (-2, 1, 4.6), (-18, -29, 5))):
            b = f'l{j}' + ('L' if z > 0 else 'R'); s.bone(b, (x, 18, 12 * z), 'body')
            s.add(tube([(x, 18, 12 * z), ((x + fx) / 2, 25, 25 * z), (fx, 13, 31 * z), (fx + 3, 1.6, 34 * z)], [r, 4.2, 3, 1.4], n=18), shell, b, k=1.6)
            for t in (.4, .7): q = A((x + fx) / 2, 25, 25 * z) * (1 - t) + A(fx, 13, 31 * z) * t; s.add(tube([q, q + A(-1.5, 3, 4 * z)], [1.4, .2], n=6), gold, b, k=.5, zone='trim')
            for i in (-1, 1): s.add(tube([(fx + 3, 2, 34 * z), (fx + 6, .9, (34 + i * 3) * z)], [1.3, .3], n=6), D, b, k=.5)
    # the sun on its back
    c = A(-9, 0, 0); on = lambda x, z: A(x, 27.4 + 19 * np.sqrt(max(.05, 1 - ((x + 8) / 25) ** 2 - (z / 21) ** 2)), z)
    for z in (1, -1):
        pts = [on(c[0] + np.cos(a) * 9, np.sin(a) * 9 * z + 1.4 * z) for a in np.linspace(.08, np.pi - .08, 9)]; s.add(tube(pts, [1.3] * 9, n=30), gold, 'body', k=.4, zone='trim')
        for a in np.linspace(.3, np.pi - .3, 5): p, q = (on(c[0] + np.cos(a) * r, np.sin(a) * r * z) for r in (11.6, 17)); s.add(tube([p, q], [1.4, .4], n=8), gold, 'body', k=.4, zone='trim')
        s.add(ell(on(c[0], 4.4 * z), (4.4, 1.6, 3.2)), '#ffc65a', 'body', k=.3, zone='glow')
    s.add(ell((36, 9, 0), (8, 8, 8)), lambda P, u, v, n: mixc(mixc('#ff6a20', '#ffe08a', sm(-.2, .9, n[:, 1])), '#7a2410', .8 * sm(.55, .62, fbm(P, 3.4))), 'head', k=.6, zone='glow')
    C = {'body': lambda t: (S2(1.6, .2)(t), 0, S2(1.6)(t)), 'head': lambda t: (0, S2(6, .2)(t), S2(4, .4)(t))}
    for j in range(3):
        for z in 'LR': C[f'l{j}{z}'] = lambda t, j=j, z=z: (0, S2(5, j / 3 + (.5 if z == 'R' else 0))(t), 0)
    s.clips['idle'] = (2.4, C); lunge(s, .75, 12, {'head': ((0, 0, -20), (0, 0, 34)), 'body': ((0, 0, -7), (0, 0, 9))}); return s

@mon
def camel():
    "a mirage camel: warm sand above, melting into shimmering blue air at the legs, a woven saddle nobody remembers, and heavy sleepy eyes"
    s = Sculpt(); s.zone('', tris=11000, h=.85, size=1024, ao=.7); s.zone('trim', tris=5000, h=.7, size=512, ao=.5); s.zone('eye', tris=300, h=.32, size=128, ao=0, light=0)
    s.bone('root', (0, 0, 0)); s.bone('body', (0, 58, 0), 'root'); s.bone('neck', (21, 60, 0), 'body'); s.bone('head', (43, 92, 0), 'neck'); s.bone('tail', (-27, 62, 0), 'body')
    S0, S1, S2_, M0, M1 = '#a86a3a', '#e2b070', '#fff0cc', '#5aa8d8', '#dff6ff'
    def fur(P, u, v, n):
        C = mixc(mixc(S0, S1, sm(-.5, .6, n[:, 1])), S2_, .5 * sm(.5, 1, n[:, 1])); C = C * (1 - .14 * sm(.5, .65, fbm(P * A(1, .4, 1), 3)))[:, None]; m = sm(40, 14, P[:, 1] + 4 * np.sin(P[:, 0] * .5)); return mixc(C, mixc(M0, M1, .5 + .5 * np.sin(P[:, 1] * .9 + P[:, 0] * .2)), m)
    s.add(tube([(-24, 60, 0), (-8, 60, 0), (12, 60, 0), (22, 60, 0)], [13, 16, 15.4, 11], n=18), fur, 'body', k=5); s.add(ell((-3, 77, 0), (13, 16, 10)), fur, 'body', k=7); s.add(ell((-24, 60, 0), (9, 12, 12)), fur, 'body', k=4)
    s.add(tube([(20, 58, 0), (32, 57, 0), (40, 68, 0), (42, 84, 0), (43, 93, 0)], [10.5, 9, 7.2, 6, 5.6], n=22), fur, [('body', 0), ('neck', .35), ('neck', .8), ('head', 1)], k=5)
    for i in range(7): t = i / 6; p = A(33 + 7 * t, 50 + 16 * t, 0); s.add(tube([p, p + A(3, -7, (i % 3 - 1) * 3), p + A(5, -13 + 4 * t, (i % 3 - 1) * 4)], [3.4, 2.4, .3], n=9), fur, 'neck', k=1.8)
    s.add(ell((45, 97, 0), (8.6, 7, 6.8)), fur, 'head', k=3); s.add(tube([(48, 96, 0), (58, 93.4, 0), (65, 91.4, 0)], [6, 4.8, 4.8], n=14), fur, 'head', k=3); s.add(ell((63, 88, 0), (5, 3, 4)), lambda P, u, v, n: mixc(S0, S1, .4), 'head', k=1.2); s.add(tube([(56, 89.6, 0), (69, 89.6, 0)], [.7, .7]), '#4a2c20', 'head', k=.4, op='-')
    for z in (1, -1):
        s.add(ell((68.6, 93.2, 2.2 * z), (1, .8, 1.1)), '#4a2c20', 'head', k=.4, op='-'); s.add(tube([(41, 102, 4 * z), (38, 107, 7 * z), (36, 109, 8 * z)], [2.4, 2.5, .5], n=8), fur, 'head', k=1.2)
        eyeball(s, (50, 99, 5.4 * z), 3.3, (.6, .05, .8 * z), iris='#3a86c8', pup=.5, iri=.9, lid=.5, lidc=S0, tilt=-6 * z)
        for i in range(4): s.add(tube([(51 + i * .9 - 1, 100.6, 8 * z), (52 + i * 1.3 - 1, 101.6, 10.4 * z)], [.4, .12], n=5), '#3a2018', 'head', k=.2, kc=.2)
        for x, nn in ((17, 'f'), (-22, 'b')):
            b = nn + ('L' if z > 0 else 'R'); s.bone(b, (x, 54, 8 * z), 'body'); s.bone(b + '2', (x, 30, 9 * z), b)
            s.add(tube([(x, 58, 8 * z), (x + 1, 44, 9 * z), (x - 1, 30, 9 * z), (x, 15, 9 * z), (x + 1, 3, 9 * z)], [8, 6, 4.6, 3.4, 4], n=24), fur, [(b, 0), (b, .45), (b + '2', .6), (b + '2', 1)], k=3); s.add(ell((x + 3, 2.6, 9 * z), (6, 2.8, 5)), fur, b + '2', k=1.4)
            for i in range(3): s.add(tube([(x - 3, 12 + i * 6, 9 * z), (x - 9 - i * 2, 13 + i * 6, 10 * z), (x - 16 - i * 2, 16 + i * 7, 10 * z)], [2.4, 1.6, .2], n=9), lambda P, u, v, n: mixc(M0, M1, u), b + '2', k=1.4)
    s.add(tube([(-32, 64, 0), (-37, 52, 0), (-37, 38, 1)], [2.6, 1.8, 1.6], n=12), fur, 'tail', k=1.4); s.add(tube([(-37, 40, 1), (-38, 32, 1), (-37, 25, 2)], [2.6, 3.2, .4], n=10), lambda P, u, v, n: mixc(S0, M0, u), 'tail', k=1)
    # the saddle cloth, with its bands, tassels and a bridle
    def cloth(P, u, v, n):
        q = np.floor((P[:, 1] - 40) / 4.2).astype(int); C = np.array([rgb(c) for c in ('#a8323f', '#f0dca8', '#2f6f8a', '#a8323f', '#e2a43a')])[q % 5]; z = (np.abs((P[:, 0] * .5) % 2 - 1) > .5) & (q % 5 == 1); C = C.copy(); C[z] = rgb('#5a2440'); return C
    s.add(cut(cut(tube([(-15, 62, 0), (10, 62, 0)], [18.4, 17.6], n=10), (-13, 60, 0), (-1, 0, 0)), (9, 60, 0), (1, 0, 0)), cloth, 'body', k=.8, zone='trim'); s.add(cut(ell((-3, 77.4, 0), (11.4, 17.4, 11.6)), (0, 88, 0), (0, 1, 0)), cloth, 'body', k=1.4, zone='trim')
    for z in (1, -1):
        for i in range(6): x = -12 + i * 4.2; s.add(tube([(x, 50, 14.4 * z), (x, 45, 14.6 * z), (x, 40, 14.2 * z)], [1, 1.7, .4], n=8), '#f0b84a' if i % 2 else '#a8323f', 'body', k=.4, zone='trim')
    red = lambda P, u, v, n: mixc('#7a2230', '#f0b84a', sm(.6, .8, np.sin(u * 60)))
    s.add(ring((57.6, 93.6, 0), 5.4, .8, (1, -.25, 0)), red, 'head', k=.3, zone='trim'); s.add(ring((46, 97, 0), 7.7, .8, (1, -.7, 0)), red, 'head', k=.3, zone='trim'); s.add(ring((40, 73, 0), 7.6, 1.2, (.2, 1, 0)), red, 'neck', k=.3, zone='trim')
    for i in range(5): a = (i - 2) * .5; p = A(40 + np.cos(a) * 8, 72, np.sin(a) * 8); s.add(tube([p, p + A(1, -5, 0), p + A(1.4, -9, 0)], [.8, 1.6, .3], n=7), '#f0b84a' if i % 2 else '#2f6f8a', 'neck', k=.3, zone='trim')
    s.clips['idle'] = (3.4, {'body': lambda t: (S2(1, .2)(t), 0, S2(.8)(t)), 'neck': lambda t: (S2(2, .1)(t), S2(3)(t), S2(4, .2)(t)), 'head': lambda t: (0, S2(6, .3)(t), S2(4, .5)(t)), 'tail': lambda t: (S2(14)(t), 0, 0)})
    lunge(s, .85, 10, {'neck': ((0, 0, 20), (0, 0, -34)), 'head': ((0, 0, 14), (0, 0, 12)), 'tail': ((0, 0, -20), (0, 0, 14))}); return s
