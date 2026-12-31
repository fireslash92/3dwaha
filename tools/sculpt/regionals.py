# وحوش المناطق: الجذع الحي، عنقاء الصحراء، تنين الظل، السرطان، الضفدع، الدبور، الفطر المضيء، الوحل الحي، مالك الحزين
from kit import *
from bosses import coat, scaled, dragon_head, back_fin, feathers
ALL = {}
def mon(f): ALL[f.__name__] = f; return f
def legs4(s, spec): 
    for n, at in spec: s.bone(n, at, 'body')
def lunge(s, d=.7, body=10, extra=None):
    up = lambda t: sm(0, .35, t) - sm(.4, .55, t); dn = lambda t: sm(.38, .55, t) - sm(.75, 1, t)
    c = {'body': lambda t: (0, 0, body * up(t) - body * 1.2 * dn(t))}; c.update({k: (lambda t, a=a, b=b: tuple(A(*a) * up(t) + A(*b) * dn(t))) for k, (a, b) in (extra or {}).items()}); s.clips['attack'] = (d, c)

@mon
def treant():
    s = Sculpt(); s.zone('', tris=9000, h=1.0, size=1024, ao=.9); s.zone('crystal', tris=6500, h=1.05, size=512, ao=.8); s.zone('eye', tris=300, h=.4, size=64, ao=0, light=0)
    s.bone('root', (0, 0, 0)); s.bone('body', (0, 20, 0), 'root'); s.bone('crown', (-2, 62, 0), 'body')
    for z, n in ((1, 'L'), (-1, 'R')): s.bone('arm' + n, (2, 50, 17 * z), 'body'); s.bone('fore' + n, (12, 36, 32 * z), 'arm' + n)
    B, L, D = '#7a5634', '#a98354', '#3c2614'
    def bark(P, u, v, n):
        a = np.arctan2(P[:, 2], P[:, 0]); w = np.sin(a * 11 + fbm(P * A(1, .25, 1), 9) * 9 + P[:, 1] * .05); C = mixc(B, L, sm(.1, .95, w) * .8); C = mixc(C, D, .75 * sm(-.55, -.9, w)); return mixc(C, '#6f8f3c', .7 * sm(.45, .9, n[:, 1]) * sm(.45, .62, fbm(P, 11)))
    s.add(cut(tube([(0, 6, 0), (0, 30, 0), (-2, 52, 0), (-4, 68, 0)], [17, 14.5, 16, 13], n=18), (0, 0, 0), (0, -1, 0)), bark, [('body', 0), ('body', .6), ('crown', 1)], k=3)
    for i in range(9):
        a = i / 9 * 2 * np.pi + .2; c, q = np.cos(a), np.sin(a); s.add(tube([(c * 9, 20, q * 9), (c * 17, 7, q * 17), (c * 26, 3, q * 25), (c * 33, .6, q * 31 + 3)], [6.5, 6, 4, .5], n=14), bark, 'root', k=4)
        s.add(tube([(c * 14, 14, q * 14), (c * 13, 34, q * 13), (c * 15 - 2, 56, q * 15)], [2.5, 2.2, 2.6]), bark, 'body', k=2.6)
    # the face: hollow glowing eyes under a mossy brow, a jagged mouth
    s.add(tube([(13, 56, -13), (18.6, 52, -6), (18.6, 49.6, 0), (18.6, 52, 6), (13, 56, 13)], [3.4, 4.2, 3.2, 4.2, 3.4]), bark, 'body', k=2.4)
    s.add(tube([(16, 49, 0), (23, 42, 0), (27, 39.6, 1)], [4, 3.4, 1.4]), bark, 'body', k=2.4)
    for z in (1, -1): s.add(ell((16.6, 46, 6.6 * z), (5, 3.6, 4.4), rot(24 * z, 0, 0)), '#1a0e08', 'body', k=1, op='-'); s.add(ell((14.4, 46, 6.6 * z), (3.2, 2.7, 3.4)), lambda P, u, v, n: mixc('#8be04a', '#fbffd0', sm(.5, .95, n[:, 0])), 'body', zone='eye'); s.add(ell((16, 39, 9 * z), (4, 3.4, 4)), bark, 'body', k=2.4)
    s.add(ell((16.4, 30.5, 0), (6, 4.2, 8.6)), '#1a0e08', 'body', k=1.2, op='-')
    for i, (z, y, L_) in enumerate([(-5.6, 34, -4.5), (-2, 35, -5.4), (2.2, 35, -4.2), (5.6, 34, -5), (-4, 26.6, 4.4), (0, 26, 5.4), (4, 26.6, 4)]): s.add(tube([(15.4, y, z), (16, y + L_, z)], [1.8, .3], n=5), L, 'body', k=.4, kc=.3)
    for i in range(6): a = (i - 2.5) / 2.5; tuft(s, (15.4 - abs(a) * 3, 25, a * 8), (.3, -1, a * .2), 15 - abs(a) * 5, 2.7, '#5f7d34', '#9fbf57', 'body', (1, .2, 0), .5, .4, k=1)
    for z, n in ((1, 'L'), (-1, 'R')):
        s.add(tube([(0, 54, 12 * z), (4, 49, 24 * z), (12, 36, 32 * z)], [8, 7, 6]), bark, 'arm' + n, k=3.6); s.add(tube([(12, 37, 32 * z), (22, 26, 34 * z), (30, 20, 32 * z)], [6.4, 7.6, 6.6]), bark, 'fore' + n, k=3)
        for i in range(4): y = i - 1.5; p = A(32, 19, 32 * z + y * 3.6); s.add(tube([p, p + A(7, -1, y * 1.8), p + A(9, -9, y * 1.6), p + A(6, -14, y)], [3, 2.6, 1.8, .3], n=12), bark, 'fore' + n, k=1.6)
        s.add(tube([(2, 54, 22 * z), (-4, 66, 28 * z), (0, 74, 32 * z)], [3.4, 2.2, .5], n=10), bark, 'arm' + n, k=2)
    # crown and shoulder leaves
    g0, g1 = '#4f7a34', '#c3dc6c'; rs = np.random.RandomState(2)
    BL = [((-4, 84, 0), 20, 'crown', 92), ((8, 78, -14), 13, 'crown', 44), ((6, 78, 15), 13, 'crown', 44), ((-17, 76, 9), 13, 'crown', 40), ((-15, 77, -12), 13, 'crown', 40), ((-3, 100, 2), 12, 'crown', 40), ((1, 56, 25), 7.5, 'armL', 26), ((1, 56, -25), 7.5, 'armR', 26)]
    for c, r, b, k in BL: s.add(ell(c, (r, r * .82, r)), g0, b, k=3, zone='crystal')
    for c, r, b, k in BL:
        for d in scatter(k, seed=r):
            p = A(*c) + d * r * A(1, .82, 1); o = [np.linalg.norm((p - A(*c2)) / A(1, .82, 1)) < r2 - .8 for c2, r2, _, _ in BL if c2 != c]
            if any(o): continue
            t = A(0, -1, 0) - d * -d[1]; t = unit(t) if np.linalg.norm(t) > .2 else unit(A(d[2], 0, -d[0]) + A(.3, 0, .1)); h = (p[1] - 60) / 45; g = rs.uniform(-.06, .06)
            tuft(s, p, unit(t * .8 + d * .55 + rs.randn(3) * .15), r * .28 + 6, 3.7, np.clip(rgb(g0) + g, 0, 1), np.clip(mixc('#8fbc4a', g1, np.clip(h, 0, 1)) + g, 0, 1), b, d, .34, .3, zone='crystal', k=.7)
    s.clips['idle'] = (3.4, {'body': lambda t: (S2(1.4)(t), 0, S2(1.6, .2)(t)), 'crown': lambda t: (S2(3, .1)(t), 0, S2(3, .3)(t)), 'armL': lambda t: (S2(5, .1)(t), 0, S2(4)(t)), 'armR': lambda t: (S2(-5, .2)(t), 0, S2(4, .5)(t)), 'foreL': lambda t: (0, 0, S2(7, .3)(t)), 'foreR': lambda t: (0, 0, S2(7, .8)(t))})
    lunge(s, .9, 9, {'armL': ((-10, 0, 110), (0, 0, 40)), 'armR': ((10, 0, 110), (0, 0, 40)), 'foreL': ((0, 0, 30), (0, 0, -20)), 'foreR': ((0, 0, 30), (0, 0, -20)), 'crown': ((0, 0, 8), (0, 0, -10))}); return s

@mon
def griffin():
    s = Sculpt(); s.zone('', tris=16000, h=.95, size=1024, ao=.8); s.zone('eye', tris=350, h=.35, size=128, ao=0, light=0)
    s.bone('root', (0, 0, 0)); s.bone('body', (0, 38, 0), 'root'); s.bone('neck', (20, 46, 0), 'body'); s.bone('head', (30, 66, 0), 'neck'); s.bone('tail', (-32, 40, 0), 'body'); s.bone('tail2', (-52, 34, 0), 'tail')
    for z, n in ((1, 'L'), (-1, 'R')): s.bone('w' + n, (6, 52, 9 * z), 'body'); s.bone('v' + n, (-6, 78, 30 * z), 'w' + n); s.bone('f' + n, (18, 34, 9 * z), 'body'); s.bone('b' + n, (-22, 34, 9 * z), 'body')
    G, H, C, K, W = '#c98a34', '#e8b860', '#f7ead0', '#5f3a1c', '#fffaf0'
    fur = lambda P, u, v, n: mixc(mixc(G, H, sm(.2, 1, n[:, 1]) * .8 + .25 * (fbm(P * A(.5, 1, 1), 4) - .5)), C, sm(-.2, -.85, n[:, 1]) * .8)
    s.add(tube([(-26, 39, 0), (-6, 40, 0), (16, 42, 0)], [13.5, 14, 16.5]), fur, 'body', k=3); s.add(ell((-24, 38, 0), (15, 15, 14)), fur, 'body', k=4)
    s.add(tube([(16, 44, 0), (25, 54, 0), (29, 66, 0)], [15.5, 11.5, 9.5]), C, [('body', 0), ('neck', .3), ('head', 1)], k=4); s.add(ell((32, 71, 0), (11.5, 10.5, 10)), C, 'head', k=3); n0 = len(s.p)
    for z, n in ((1, 'L'), (-1, 'R')):
        s.add(ell((-24, 33, 9 * z), (12, 13, 7.6)), fur, 'b' + n, k=4); s.add(tube([(-22, 28, 11 * z), (-19, 20, 12 * z), (-27, 12, 12 * z), (-24, 3.6, 12 * z)], [9, 6.4, 4.4, 4.2], n=16), fur, 'b' + n, k=3); s.add(ell((-20, 3.4, 12 * z), (7.4, 3.6, 5.4)), fur, 'b' + n, k=2)
        for i in (-1, 0, 1): s.add(ell((-14.6, 2.6, (12 + i * 3) * z), (3, 2.5, 1.9)), H, 'b' + n, k=.9); s.add(tube([(-12.6, 3, (12 + i * 3) * z), (-9.6, .8, (12 + i * 3.1) * z)], [1, .15], n=5), K, 'b' + n, k=.2, kc=.2)
        s.add(tube([(18, 36, 10 * z), (20, 24, 12 * z)], [9, 6.6]), C, 'f' + n, k=4); s.add(tube([(20, 24, 12 * z), (19, 12, 12.4 * z), (21, 4, 12.4 * z)], [4, 2.9, 3]), lambda P, u, v, nn: mixc('#e9b23c', '#a86f1c', .6 * sm(.5, .9, np.sin(P[:, 1] * 2.3))), 'f' + n, k=1.6)
        for a in (-24, 0, 24, 180): d = rot(0, -a, 0) @ A(1, 0, 0); p = A(21, 3, 12.4 * z); s.add(tube([p, p + d * 6 + A(0, .4, 0), p + d * 9 + A(0, -1, 0)], [2.3, 2, 1.5], n=8), '#e9b23c', 'f' + n, k=.8); s.add(tube([p + d * 9 + A(0, -.6, 0), p + d * 12 + A(0, -.8, 0), p + d * 13.6 + A(0, -2.8, 0)], [1.5, 1.1, .15], n=6), '#2c1c10', 'f' + n, k=.3, kc=.2)
        for i in range(7): a = i * .9; p = A(20 + np.cos(a) * 5.4, 27 - i % 2 * 2, 12 * z + np.sin(a) * 5.4); tuft(s, p, (np.cos(a) * .2, -1, np.sin(a) * .2), 9, 2.6, C, W, 'f' + n, (np.cos(a), 0, np.sin(a)), .4, .2, k=.8)
    # ruff of feathers over the chest and neck
    P, N = s.snap(A(25, 58, 0) + scatter(170, 2) * 22 * A(.8, 1.15, .8), it=8, upto=n0)
    for i in np.argsort(P[:, 1]):
        p, n = P[i], N[i]
        if p[0] < 6 or p[1] < 34 or p[1] > 79 or p[0] > 31 and p[1] > 64: continue
        t = A(-.45, -1, 0) - n * (A(-.45, -1, 0) @ n); g = np.clip((58 - p[1]) / 22, 0, 1); tuft(s, p, unit(t) + n * .28, 11.5, 3.6, mixc('#e9d3a6', G, g), mixc(W, H, g), 'neck' if p[1] > 48 else 'body', n, .38, .25, k=.8)
    for i in range(9): a = i / 8; tuft(s, (30 - a * 12, 81 - a * 10, (i % 2 - .5) * 5), (-1, .45 - a * .4, (i % 2 - .5) * .5), 14, 2.8, '#e9d3a6', W, 'head' if a < .6 else 'neck', (0, 1, 0), .5, .35, k=.8)
    # eagle's head
    s.add(tube([(39, 72, 0), (48, 71.4, 0), (53.6, 66, 0), (53, 60.6, 0)], [6, 5, 3, .4], n=14, flat=((0, 0, 1), .82)), lambda P, u, v, n: mixc(mixc('#ffcf52', '#e0922a', u), '#4a3018', sm(.72, 1, u)), 'head', k=1.4, kc=.4)
    s.add(tube([(38, 66, 0), (46, 64, 0), (49.6, 63.4, 0)], [4, 2.7, .6], flat=((0, 0, 1), .85)), '#d98a26', 'head', k=.6, kc=.3)
    for z in (1, -1):
        s.add(ell((47, 73, 3.2 * z), (1.4, .9, 1.2)), '#6b4418', 'head', k=.4, op='-'); eyeball(s, (39, 73.4, 6.9 * z), 3.5, (.72, .02, .7 * z), iris='#3a94f0', pup=.36, iri=.84, white='#f6f0e0', lid=.24, lidc='#c89a50', tilt=26 * z)
        s.add(tube([(42.6, 75.8, 5 * z), (36, 79, 8.4 * z), (28, 81, 9 * z)], [1.4, 2, .5]), W, 'head', k=.8)
        for j in range(3): tuft(s, (27 - j * 2, 78 - j, (6 + j * 1.4) * z), (-.7, 1, (.35 + j * .12) * z), 17 - j * 3.4, 2.7, G, C, 'head', (.6, .3, .4 * z), .5, .2, k=.7)
        arm = [(6, 50, 8 * z), (-3, 66, 19 * z), (-7, 80, 32 * z), (-6, 96, 46 * z)]; NN = unit(np.cross(A(-10, 45, 38 * z), A(-1, -.2, 0)) * z) * A(1, 1, 1)
        feathers(s, arm, [6, 5.4, 4, 2.4], [(8, 1, .66, (-.3, 1, .75 * z), (-1, .1, .5 * z), 36, 40, 4.8, 0, '#8a5526', '#f0d298'), (8, .62, .08, (-1, 0, .4 * z), (-1, -.55, .05 * z), 38, 27, 5, -.7, '#8a5526', '#e8c07a'), (9, .98, .1, (-.6, .6, .6 * z), (-1, -.5, .1 * z), 20, 17, 4.4, 1.4, G, C), (9, .98, .1, (-.6, .6, .6 * z), (-1, -.5, .1 * z), 20, 17, 4.4, -1.9, G, C), (8, .96, .08, (-.6, .6, .6 * z), (-1, -.5, .1 * z), 11, 11, 4, 2.4, C, W)], NN, ('wL', 'vL') if z > 0 else ('wR', 'vR'), H, C, bar=K)
    s.add(tube([(-34, 42, 0), (-46, 34, 0), (-58, 36, 2), (-66, 48, 3)], [4.4, 3, 2.4, 2], n=18), fur, [('body', 0), ('tail', .2), ('tail2', .7), ('tail2', 1)], k=2)
    for i in range(12): a = i * 2.4; tuft(s, (-66, 47, 3), (-.35 + np.cos(a) * .4, 1, np.sin(a) * .45), 15 - i % 3 * 2, 3, K, G, 'tail2', (np.cos(a), 0, np.sin(a)), .55, .3, k=.9)
    s.clips['idle'] = (2.2, {'root@': lambda t: (0, S2(1.6, .55)(t) + 1.6, 0), 'body': lambda t: (0, 0, S2(1.2)(t)), 'neck': lambda t: (0, S2(3, .2)(t), S2(2, .3)(t)), 'head': lambda t: (0, S2(5, .4)(t), S2(-2, .3)(t)), 'wL': lambda t: (S2(15)(t), 0, 0), 'wR': lambda t: (S2(-15)(t), 0, 0), 'vL': lambda t: (S2(15, -.13)(t), 0, 0), 'vR': lambda t: (S2(-15, -.13)(t), 0, 0), 'tail': lambda t: (0, S2(10, .1)(t), 0), 'tail2': lambda t: (S2(8)(t), S2(12, .3)(t), 0)})
    lunge(s, .75, 13, {'neck': ((0, 0, 14), (0, 0, -22)), 'head': ((0, 0, -12), (0, 0, 14)), 'fL': ((0, 0, 50), (0, 0, 24)), 'fR': ((0, 0, 40), (0, 0, 30)), 'wL': ((-32, 0, 0), (30, 0, 0)), 'wR': ((32, 0, 0), (-30, 0, 0))}); return s

@mon
def shadowdrake():
    s = Sculpt(); s.zone('', tris=11000, h=.95, size=1024, ao=.8); s.zone('wing', tris=5000, h=.7, size=512, ao=.4); s.zone('eye', tris=300, h=.3, size=64, ao=0, light=0)
    s.bone('root', (0, 0, 0)); s.bone('body', (0, 34, 0), 'root'); s.bone('neck', (20, 42, 0), 'body'); s.bone('head', (36, 66, 0), 'neck'); s.bone('jaw', (38, 60, 0), 'head'); s.bone('tail', (-32, 34, 0), 'body'); s.bone('tail2', (-56, 28, 4), 'tail')
    for z, n in ((1, 'L'), (-1, 'R')): s.bone('w' + n, (4, 48, 8 * z), 'body'); s.bone('v' + n, (-6, 78, 32 * z), 'w' + n); s.bone('f' + n, (18, 32, 10 * z), 'body'); s.bone('b' + n, (-22, 32, 10 * z), 'body')
    bk, sd, be, fn = '#4a2038', '#7a3a58', '#d98a86', '#a8324a'
    f0 = scaled(bk, sd, be, 9, 1, bell=.7, stripe='#331426'); bod = lambda P, u, v, n: f0(P, P[:, 0] / 5 + 20, np.arctan2(P[:, 2], P[:, 1] - 34) / np.pi, n)
    s.add(tube([(-28, 34, 0), (-6, 35, 0), (18, 38, 0)], [12, 14, 15.5]), bod, 'body', k=3)
    s.add(tube([(16, 39, 0), (28, 47, 0), (30, 58, 0), (36, 67, 0)], [14, 10, 8, 7.6], n=22, up=(-1, .4, 0)), scaled(bk, sd, be, 7, 17, bell=.58, stripe='#331426'), [('body', 0), ('neck', .3), ('head', 1)], k=4)
    s.add(tube([(-28, 34, 0), (-46, 29, 2), (-64, 26, 7), (-78, 32, 9), (-88, 44, 6)], [11.5, 7.6, 5, 3, .8], n=28), scaled(bk, sd, be, 7, 30, bell=.62, stripe='#331426'), [('body', 0), ('tail', .3), ('tail2', .7), ('tail2', 1)], k=4)
    sk = lambda P, u, v, n: (lambda e: mixc(bk, sd, sm(-.3, .9, n[:, 1])) * (1 - .3 * sm(.42, .6, e[0]))[:, None])(cells(np.arctan2(P[:, 2], P[:, 0]) * 4, P[:, 1] / 3))
    for z, m in ((1, 'L'), (-1, 'R')):
        for x, nn in ((18, 'f'), (-22, 'b')):
            b = nn + m; s.add(ell((x, 30, 11 * z), (10, 12, 7)), sk, b, k=4); s.add(tube([(x, 26, 13 * z), (x + 4, 17, 15 * z), (x - 3, 9, 15 * z), (x, 3.4, 15 * z)], [7, 5, 3.8, 4]), sk, b, k=3); s.add(ell((x + 4, 3, 15 * z), (6.6, 3.2, 5)), sk, b, k=2)
            for i in (-1, 0, 1): s.add(tube([(x + 8, 3, (15 + i * 3) * z), (x + 12, 3, (15 + i * 3.5) * z), (x + 14.6, .6, (15 + i * 3.6) * z)], [1.8, 1.2, .15], n=6), '#e6cfa8', b, k=.6, kc=.3)
        # leathery wings: an arm, a thumb claw, four fingers and the skin between
        W0 = [A(4, 46, 7 * z), A(-2, 64, 20 * z), A(-4, 80, 34 * z)]; w = W0[2]; tips = [A(4, 116, 66 * z), A(-32, 104, 70 * z), A(-56, 80, 58 * z), A(-62, 56, 36 * z)]; ro = A(-34, 40, 7 * z); wn = 'w' + m, 'v' + m
        s.add(tube(W0, [5.4, 4.2, 3.6]), sk, [(wn[0], 0), (wn[0], .7), (wn[1], 1)], k=2, zone='wing'); s.add(tube([w, w + A(6, 5, 1 * z), w + A(11, 3, 2 * z)], [2.2, 1.6, .2], n=7), '#e6cfa8', wn[1], k=.6, zone='wing')
        fing = [[w + (t - w) * k + A(0, 5 * np.sin(k * 3.1), 0) for k in np.linspace(0, 1, 6)] for t in tips]
        for F in fing: s.add(tube(F, [2.8, 2.4, 2, 1.5, .3], n=14), bk, wn[1], k=.8, zone='wing')
        base = [ro + (w - ro) * k + A(0, 3 * np.sin(k * 3.1), 0) for k in np.linspace(0, 1, 6)]; last = [ro] * 1
        skin = lambda P, u, v, n: mixc(mixc('#8a2f4c', '#5a1c36', sm(0, .9, v)), '#c95a6a', .45 * sm(.62, .75, fbm(P, 5)) + .35 * sm(.95, 1, v))
        for a, c in zip(fing, fing[1:]):
            mid = [w + ((x + y) / 2 - w) * (1 - .17 * (k / 5) ** 2) for k, (x, y) in enumerate(zip(a, c))]; s.add(sheet([a, mid, c], .6), skin, wn[1], k=.8, zone='wing')
        sh = [W0[0] + (p - W0[0]) * 1 for p in (ro, ro + (tips[3] - ro) * .5 + A(5, 5, -3 * z), tips[3])]; s.add(sheet([[W0[0], (W0[0] + ro) / 2, ro], [W0[1], (W0[1] + sh[1]) / 2, sh[1]], [w, fing[3][3], tips[3]]], .6), skin, [(wn[0], 0), (wn[0], .5), (wn[1], 1)], k=.8, zone='wing')
    i0 = len(s.p); dragon_head(s, 'head', 'jaw', bk, sd, be, fn, '#ffc22e', horn='#d8bd92', fz='wing'); place(s, i0, rot(0, 0, -6), (41, 70, 0), .82)
    back_fin(s, [(24, 58, 0), (12, 53, 0), (-8, 49, 0), (-28, 45, 0), (-46, 37, 2), (-62, 31, 6)], [6, 7, 8, 8.5, 8, 7, 5, 4], fn, lambda u: 'neck' if u < .15 else 'body' if u < .6 else 'tail' if u < .85 else 'tail2', (-.6, 1, 0), z='wing')
    for q in (1, -1): s.add(tube([(-86, 42, 6), (-92, 50, (6 + 5 * q)), (-89, 57, (6 + 2 * q))], [1.6, 2.6, .3], n=8, flat=((0, 0, 1), .4)), fn, 'tail2', k=.8, zone='wing')
    s.clips['idle'] = (2.4, {'root@': lambda t: (0, S2(2, .55)(t) + 2, 0), 'body': lambda t: (0, 0, S2(1.2)(t)), 'neck': lambda t: (0, S2(4, .2)(t), S2(3, .3)(t)), 'head': lambda t: (0, S2(5, .4)(t), S2(-3, .4)(t)), 'jaw': lambda t: (0, 0, 7 + S2(6)(t)), 'wL': lambda t: (S2(16)(t), 0, 0), 'wR': lambda t: (S2(-16)(t), 0, 0), 'vL': lambda t: (S2(15, -.13)(t), 0, 0), 'vR': lambda t: (S2(-15, -.13)(t), 0, 0), 'tail': lambda t: (0, S2(9, .1)(t), 0), 'tail2': lambda t: (0, S2(13, .3)(t), S2(5)(t))})
    lunge(s, .8, 10, {'neck': ((0, 0, 20), (0, 0, -26)), 'head': ((0, 0, -16), (0, 0, 20)), 'jaw': ((0, 0, -8), (0, 0, -26)), 'wL': ((-34, 0, 0), (32, 0, 0)), 'wR': ((34, 0, 0), (-32, 0, 0))}); return s

@mon
def mudcrab():
    s = Sculpt(); s.zone('', tris=8500, h=.55, size=1024, ao=.9); s.zone('eye', tris=300, h=.25, size=64, ao=0, light=0)
    s.bone('root', (0, 0, 0)); s.bone('body', (0, 16, 0), 'root'); B, L, D = '#8f6a40', '#dcb98a', '#4a3020'
    def sh(P, u, v, n): q = np.sin(P[:, 0] * .55 + 2 * fbm(P, 6)) ; C = mixc(B, L, sm(.4, 1, n[:, 1]) * .55); C = mixc(C, D, .55 * sm(.55, .68, fbm(P, 5.5))); C = mixc(C, '#b4562e', .7 * sm(16, 28, np.hypot(P[:, 0], P[:, 2])) * sm(.62, .4, fbm(P, 5.5))); return mixc(C, L, sm(-.1, -.7, n[:, 1]))
    s.add(ell((-1, 18, 0), (19, 10.5, 24)), sh, 'body'); s.add(ell((4, 15, 0), (16, 8, 19)), sh, 'body', k=3); s.add(ell((-4, 24, 0), (12, 7, 15)), sh, 'body', k=4)
    for x, y, z, r in ((-3, 30.5, 0, 3), (-7, 28.6, 8, 2.6), (-7, 28.6, -8, 2.6), (4, 28, 6, 2.2), (4, 28, -6, 2.2), (-13, 24.6, 0, 2.6)): s.add(ell((x, y, z), (r * 1.1, r, r)), mixc(B, L, .5), 'body', k=1.8)
    for i in range(13): a = (i - 6) / 6 * 2.2; s.add(tube([(np.cos(a) * 16 - 1, 18.5, np.sin(a) * 21), (np.cos(a) * 20.4 - 1, 20, np.sin(a) * 26)], [2.4, .3], n=5), L, 'body', k=.9)
    for z in (1, -1):
        s.add(tube([(14, 22, 4.4 * z), (17, 28, 5.4 * z), (17.6, 32, 5.8 * z)], [2, 1.7, 1.9]), sh, 'body', k=1); eyeball(s, (18.2, 34.4, 6 * z), 4.1, (1, 0, .25 * z), iris='#f0a62a', bone='body', pup=.38, iri=.76, lid=.26, lidc=B, tilt=20 * z)
        s.add(tube([(19.6, 13.4, 1.4 * z), (22.6, 11.6, 3 * z), (21.4, 8, 3 * z)], [2.2, 1.8, .9], n=8), L, 'body', k=.7)
        n = 'L' if z > 0 else 'R'; s.bone('c' + n, (11, 15, 17 * z), 'body'); s.bone('p' + n, (29, 19, 25 * z), 'c' + n); big = 1.18 if z < 0 else .92; i0 = len(s.p)
        s.add(tube([(10, 15, 18 * z), (15, 12.6, 27 * z), (23, 15, 28 * z)], [4.2, 4.4, 4]), sh, 'c' + n, k=2)
        i1 = len(s.p); s.add(ell((0, 0, 0), (10, 8, 6.6)), sh, 'c' + n, k=1.6); s.add(tube([(7, -2.6, 0), (15, -3.4, 0), (21, 1, 0)], [5, 3.6, .5], n=12, flat=((0, 0, 1), .8)), lambda P, u, v, n: mixc(sh(P, u, v, n), D, sm(.65, 1, u)), 'c' + n, k=1.4)
        s.add(tube([(4, 6, 0), (12, 9.6, 0), (20, 5.4, 0)], [4.4, 3.6, .5], n=12, flat=((0, 0, 1), .8)), lambda P, u, v, n: mixc(sh(P, u, v, n), D, sm(.65, 1, u)), 'p' + n, k=.7)
        for j in range(4): s.add(ell((9 + j * 3, .8 + j * .35, 0), (1.2, 1.5, 1.2)), L, 'c' + n, k=.4, kc=.3)
        place(s, i1, rot(0, 26 * z, 12), (27, 18, 26 * z), big)
        for i in range(4):
            a = 1.35 + i * .38; c, q = np.cos(a), np.sin(a) * z; b = f'l{i}{n}'; s.bone(b, (c * 14, 15, q * 17), 'body'); p = A(c * 14, 15, q * 18)
            s.add(tube([p, p + A(c * 9, 6, q * 11), p + A(c * 16, -3, q * 18), p + A(c * 18, -14.6, q * 20)], [3.2, 2.9, 2.2, .3], n=16), lambda P, u, v, n: mixc(mixc(B, L, .55 * sm(.6, .9, np.sin(u * 19))), D, sm(.78, 1, u)), b, k=1.4)
    C = {'body@': lambda t: (0, S2(1)(t), 0), 'body': lambda t: (S2(1.6)(t), 0, 0), 'cL': lambda t: (0, S2(6)(t), S2(8, .1)(t)), 'cR': lambda t: (0, S2(-6)(t), S2(8, .6)(t)), 'pL': lambda t: (0, 0, 10 + S2(12, .2)(t)), 'pR': lambda t: (0, 0, 10 + S2(12, .7)(t))}
    for i in range(4):
        for n in 'LR': C[f'l{i}{n}'] = lambda t, i=i, n=n: (S2(4, i * .25 + (n == 'R') * .5)(t), S2(4, i * .25)(t), 0)
    s.clips['idle'] = (2.0, C); lunge(s, .7, 9, {'cL': ((0, -16, 16), (0, 8, 0)), 'cR': ((0, 16, 16), (0, -8, 0)), 'pL': ((0, 0, 34), (0, 0, -12)), 'pR': ((0, 0, 34), (0, 0, -12))}); return s

@mon
def bullfrog():
    s = Sculpt(); s.zone('', tris=6500, h=.6, size=1024, ao=.85); s.zone('eye', tris=700, h=.5, size=128, ao=0, light=0)
    s.bone('root', (0, 0, 0)); s.bone('body', (-4, 10, 0), 'root'); s.bone('throat', (12, 12, 0), 'body'); B, L, D, Y = '#4f8f3c', '#9ccc5a', '#28502a', '#eef0b8'
    def sk(P, u, v, n):
        e, i = cells(P[:, 0] / 7.4 + .25 * fbm(P, 6), P[:, 2] / 7.4 + .25 * fbm(P + 5, 6)); C = mixc(B, L, sm(.3, 1, n[:, 1]) * .5); C = mixc(C, D, .85 * sm(.42, .30, e + .1 * np.sin(i * 9)) * sm(-.05, .4, n[:, 1])); C = mixc(C, L, .5 * sm(.38, .43, e) * sm(.5, .45, e) * sm(-.05, .4, n[:, 1])); return mixc(C, Y, sm(.0, -.5, n[:, 1] - n[:, 0] * .25 + (P[:, 1] - 14) * .03))
    s.add(ell((-3, 14, 0), (20, 13, 17)), sk, 'body'); s.add(ell((9, 18, 0), (14, 10, 15.6)), sk, 'body', k=4); s.add(ell((-15, 11, 0), (12, 9, 13)), sk, 'body', k=4)
    s.add(ell((13, 9.6, 0), (9.5, 7.4, 12)), lambda P, u, v, n: mixc(Y, '#c9d68a', sm(.4, .9, np.sin(P[:, 2] * .9))), 'throat', k=2.4, wk=6)
    s.add(tube([(14, 15.6, -13.6), (21.4, 14.6, -7), (23.4, 14.2, 0), (21.4, 14.6, 7), (14, 15.6, 13.6)], [.9, 1, 1, 1, .9], n=22), '#5a2430', 'body', k=.9, kc=.4, op='-')
    s.add(tube([(8, 24, -9), (-8, 25.4, -9.6), (-20, 17, -7)], [1.8, 1.9, .8]), L, 'body', k=1.8); s.add(tube([(8, 24, 9), (-8, 25.4, 9.6), (-20, 17, 7)], [1.8, 1.9, .8]), L, 'body', k=1.8)
    for z, n in ((1, 'L'), (-1, 'R')):
        s.add(ell((22.6, 20, 2.6 * z), (.9, .8, .9)), D, 'body', k=.4, op='-'); s.add(ell((8.6, 27, 8.6 * z), (7.4, 7, 6.6)), sk, 'body', k=2)
        eyeball(s, (11.6, 29, 9.6 * z), 5.7, (.86, .08, .5 * z), iris='#f5a623', bone='body', pup=.44, iri=.86, white='#f5a623', slit=-.6, lid=.22, lidc=B, tilt=10 * z)
        s.bone('b' + n, (-10, 12, 14 * z), 'body'); s.bone('f' + n, (10, 9, 12 * z), 'body')
        s.add(tube([(-15, 11, 11 * z), (-4, 15.6, 20 * z), (-15, 5, 22 * z)], [8.4, 7, 4.4]), sk, 'b' + n, k=3); s.add(tube([(-15, 4.4, 22 * z), (-6, 2, 25 * z)], [3.6, 2.4]), sk, 'b' + n, k=2)
        s.add(tube([(9, 11, 12 * z), (12, 6.6, 18 * z), (16, 2, 18 * z)], [4.8, 3.8, 2.6]), sk, 'f' + n, k=2.4)
        for b, x, zz, sp in (('b', -6, 25, 24), ('f', 16, 18, 26)):
            for i in (-1, 0, 1): d = rot(0, -(i * sp + 14 * z), 0) @ A(1, 0, 0); p = A(x, 1.8, zz * z); s.add(tube([p, p + d * 5 + A(0, .2, 0), p + d * 9 + A(0, -.4, 0)], [2, 1.5, 1.3], n=8), sk, b + n, k=1); s.add(ell(p + d * 9.6 + A(0, -.3, 0), (2.4, 1.5, 2.4)), L, b + n, k=.6)
    rs = np.random.RandomState(1)
    P, N = s.snap(A(-4, 16, 0) + scatter(46) * 24, it=7)
    for p, n in zip(P, N):
        if n[1] > .25 and p[0] < 6: r = rs.uniform(1, 2); s.add(ell(p, (r, r * .9, r)), mixc(B, L, .6), 'body', k=1)
    s.clips['idle'] = (1.8, {'body': lambda t: (0, 0, S2(1.6)(t)), 'throat@': lambda t: (1.6 * max(0, math.sin(4 * math.pi * t)), -1.4 * max(0, math.sin(4 * math.pi * t)), 0), 'body@': lambda t: (0, S2(.7)(t), 0)})
    lunge(s, .7, 16, {'bL': ((0, 0, -10), (0, 0, 40)), 'bR': ((0, 0, -10), (0, 0, 40)), 'fL': ((0, 0, 30), (0, 0, 20)), 'fR': ((0, 0, 30), (0, 0, 20))}); return s

@mon
def wasp():
    s = Sculpt(); s.zone('', tris=7500, h=.55, size=1024, ao=.85); s.zone('wing', tris=1800, h=.6, size=512, ao=0, light=.2); s.zone('eye', tris=500, h=.3, size=128, ao=0, light=0)
    s.bone('root', (0, 44, 0)); s.bone('body', (0, 44, 0), 'root'); s.bone('head', (12, 47, 0), 'body'); s.bone('ab', (-7, 44, 0), 'body'); s.bone('ab2', (-22, 36, 0), 'ab'); Y, K, O = '#f0b232', '#2a1c16', '#d97a1e'
    s.add(ell((2, 46, 0), (10.6, 9.4, 9.4)), K, 'body'); D = scatter(60); n0 = len(s.p)
    st = lambda P, u, v, n: (lambda q: mixc(mixc(mixc('#ffd05a', O, sm(.4, .95, u)), Y, .3), K, sm(.50, .56, q) * sm(1.0, .95, q)))((u * 5.2 + .10 * np.cos(v * 9.42)) % 1)
    s.add(tube([(-6, 45, 0), (-13, 45, 0), (-23, 39, 0), (-32, 28, 0), (-36, 18, 0)], [2.6, 9.6, 10.6, 6.4, 2], n=24), st, [('body', 0), ('ab', .2), ('ab2', .7), ('ab2', 1)], k=1.2); s.add(tube([(-36, 19, 0), (-37.4, 11, 0), (-34, 4, 0)], [1.7, 1.2, .1], n=10), '#140c0a', 'ab2', k=.6)
    coat(s, n0, (2, 46, 0), D, 6.4, 1.9, '#c98a24', '#ffe39a', 'body', snap_r=11, flow=(-1, -.25, 0), lean=.5, skip=lambda p, n: abs(p[0] - 5) > 7, k=.7)
    # head
    s.add(ell((16, 48, 0), (7.6, 8.4, 9)), Y, 'head', k=.8); s.add(ell((21, 44, 0), (4.4, 5.4, 5)), lambda P, u, v, n: mixc('#ffd05a', K, sm(1.2, .5, np.abs(P[:, 1] - 45.4)) * sm(4, 3, np.abs(P[:, 2]))), 'head', k=1.6); s.add(ell((17, 54.6, 0), (4, 3, 5)), K, 'head', k=1.6)
    for z in (1, -1):
        s.add(tube([(23, 41, 3 * z), (28, 38, 4.6 * z), (29, 35.6, .8 * z)], [2.2, 1.7, .2], n=10), K, 'head', k=.5, kc=.3)
        c = A(18.6, 50, 7 * z); s.add(ell(c, (5, 6.8, 3.9), rot(0, -30 * z, 0)), lambda P, u, v, n, c=c, z=z: (lambda e: mixc(mixc(mixc('#7a1f16', '#d8452a', sm(-5, 5, P[:, 1] - c[1])) * (1 - .3 * sm(.4, .6, e))[:, None], '#fff0dc', sm(1.5, 1, np.hypot(P[:, 1] - c[1] - 2.8, (P[:, 0] - c[0] - 1.6)))), '#2a0c0a', 0))(cells(P[:, 1] / 1.7, (P[:, 0] - P[:, 2] * z) / 1.7)[0]), 'head', zone='eye')
        s.add(tube([(23, 54.6, 1.6 * z), (18, 57.4, 8 * z), (14, 56, 10 * z)], [1.7, 2, .5]), K, 'head', k=1)   # an angry brow
        s.add(tube([(19, 56, 2.6 * z), (23, 65, 5 * z), (32, 67, 8 * z), (37, 62, 9.6 * z)], [1.4, 1.2, 1, .8], n=16), K, 'head', k=.6)
        n = 'L' if z > 0 else 'R'; s.bone('w' + n, (0, 54, 5 * z), 'body')
        for (a, L_, w, x0) in ((.34, 42, 10.5, 1), (.85, 28, 8, -3)):
            d = unit(A(-np.sin(a), .42, np.cos(a) * z)); e = unit(np.cross(d, A(0, 1, -.3 * z))); p = A(x0, 54, 5 * z); vein = lambda P, u, v, n, p=p, d=d, e=e, L_=L_: (lambda x, y: mixc(mixc('#f7e6b8', '#cfe9f2', sm(0, .7, x / L_)), '#8a5a2a', .85 * np.clip(sm(.75, .3, np.abs(y - 1.5 * np.sin(x * .12))) + sm(.7, .3, np.abs(np.abs(y) - x * .16)) + sm(.6, .25, np.abs((x + np.abs(y) * .6) % 11 - 5.5)) * sm(4, 12, x), 0, 1)))((P - p) @ d, (P - p) @ e)
            s.add(tube([p, p + d * L_ * .4, p + d * L_ * .8, p + d * L_], [1.6, w * .75, w, w * .6], n=14, flat=(np.cross(d, e), .07)), vein, 'w' + n, k=.5, zone='wing')
        for i in range(3): p = A(7 - i * 5, 38, 5 * z); b = f'g{i}{n}'; s.bone(b, tuple(p), 'body'); s.add(tube([p, p + A(3 - i * 2, 2, 8 * z), p + A(2 - i * 4, -10, 11 * z), p + A(5 - i * 5, -18, 9 * z)], [2, 1.7, 1.2, .5], n=16), lambda P, u, v, n: mixc(K, Y, sm(.6, .7, u) * sm(.98, .9, u)), b, k=.8)
    s.clips['idle'] = (1.2, {'root@': lambda t: (0, S2(2.4)(t), 0), 'wL': lambda t: (S2(26, 0, 6)(t) - 6, 0, 0), 'wR': lambda t: (S2(-26, 0, 6)(t) + 6, 0, 0), 'ab': lambda t: (0, 0, S2(4, .2)(t)), 'ab2': lambda t: (0, 0, S2(6, .3)(t)), 'head': lambda t: (0, S2(4, .4)(t), 0)})
    lunge(s, .7, 14, {'ab': ((0, 0, 10), (0, 0, 40)), 'ab2': ((0, 0, 0), (0, 0, 46))}); return s

@mon
def glowcap():
    s = Sculpt(); s.zone('', tris=5500, h=.7, size=1024, ao=.8); s.zone('glow', tris=6500, h=.7, size=1024, ao=.35, light=.6); s.zone('eye', tris=700, h=.42, size=128, ao=0, light=0)
    s.bone('root', (0, 0, 0)); s.bone('body', (0, 12, 0), 'root'); s.bone('cap', (0, 32, 0), 'body'); C, L = '#cfe6d2', '#f8fff2'
    st = lambda P, u, v, n: mixc(mixc(C, L, sm(-.2, .8, n[:, 1] + n[:, 0] * .4)), '#8fc0a2', .5 * sm(.55, .95, np.sin(np.arctan2(P[:, 2], P[:, 0]) * 15 + fbm(P, 7) * 4)) * sm(26, 10, P[:, 1]))
    s.add(cut(tube([(0, 7, 0), (0, 18, 0), (-1, 36, 0)], [13.5, 12, 8.6]), (0, 0, 0), (0, -1, 0)), st, [('body', 0), ('body', .7), ('cap', 1)], k=2); s.add(cut(ell((0, 7, 0), (15.5, 8, 15)), (0, 0, 0), (0, -1, 0)), st, 'body', k=4)
    for i in range(16): a = i / 16 * 2 * np.pi; c, q = np.cos(a), np.sin(a); tuft(s, (c * 8.6, 32, q * 8.6), (c * .75, -1, q * .75), 9 + i % 2 * 2, 2.9, C, L, 'body', (c, .4, q), .4, .25, k=1)   # a frilled collar
    for z in (1, -1):
        eyeball(s, (11, 17.6, 5.2 * z), 3.9, (1, .02, .22 * z), iris='#2fae86', bone='body', pup=.52, iri=.9, lid=.2, lidc=C, tilt=16 * z); s.add(ell((12, 12.6, 8 * z), (2, 1.5, 2.4)), '#f2b8a8', 'body', k=1)
        s.add(ell((7, 1.6, 7 * z), (8, 4, 5)), st, 'body', k=2.4); n = 'L' if z > 0 else 'R'; s.bone('a' + n, (3, 16, 12 * z), 'body'); s.add(tube([(2, 17, 11 * z), (7, 12, 18 * z), (14, 13, 18 * z)], [3.6, 3.2, 3]), st, 'a' + n, k=2)
    s.add(tube([(14.4, 11, -3), (15, 9.4, 0), (14.4, 11, 3)], [1, 1.5, 1], n=10), '#5a2a34', 'body', k=.5, op='-')
    # the cap: glowing, spotted, gills shining below
    def cap(P, u, v, n):
        a = np.arctan2(P[:, 2], P[:, 0]); r = np.hypot(P[:, 0], P[:, 2]); T = mixc('#1f9a7a', '#5fe8ba', sm(33, 56, P[:, 1] + 3 * np.sin(a * 7))); G = mixc('#eafff2', '#6fe8bd', sm(-.2, .7, np.sin(a * 38)) * .8); G = mixc(G, '#fffbd0', sm(18, 8, r)); return mixc(G, T, sm(-.35, -.1, n[:, 1]))
    s.add(cut(ell((-1, 36, 0), (29, 23, 29)), (0, 33, 0), (0, -1, 0)), cap, 'cap', k=2, zone='glow'); s.add(ring((-1, 34.4, 0), 27, 2.6, sq=(1, 1.1)), cap, 'cap', k=2.4, zone='glow'); s.add(ell((-1, 31, 0), (12, 9, 12)), cap, 'cap', k=4, zone='glow')
    for p, r in [((9, 53, 9), 4.6), ((14, 47, -10), 5), ((-6, 58, -5), 4.8), ((-17, 49, 10), 5), ((-15, 49, -13), 4.4), ((22, 42, 6), 3.8), ((2, 47, 21), 4.2), ((2, 46, -23), 3.8), ((-25, 41, -2), 4)]: q, n = s.snap([p], 'glow', it=7, upto=None); s.add(ell(q[0], (r, r, r) if False else (r * .95, r * .8, r * .95)), lambda P, u, v, n: mixc('#a8ffd8', '#ffffff', sm(.0, .9, n[:, 1])), 'cap', k=.9, kc=.4, zone='glow')
    for x, z, h, r in ((-23, 17, 13, 8.5), (-17, -23, 10, 7), (14, 27, 7.5, 5.4)):
        s.add(tube([(x * .8, 0, z * .8), (x, h * .6, z), (x, h, z)], [3, 2.4, 1.8]), st, 'root', k=1.6); s.add(cut(ell((x, h, z), (r, r * .8, r)), (x, h - 1, z), (0, -1, 0)), lambda P, u, v, n: mixc(mixc('#1f9a7a', '#7af0c4', u), '#eafff2', sm(-.4, -.8, n[:, 1])), 'root', k=.8, zone='glow')
    s.clips['idle'] = (2.4, {'body': lambda t: (S2(2.4)(t), 0, S2(2, .3)(t)), 'cap': lambda t: (S2(4, .15)(t), 0, S2(4, .45)(t)), 'cap@': lambda t: (0, S2(1.2, .1)(t), 0), 'aL': lambda t: (S2(9)(t), 0, S2(9, .2)(t)), 'aR': lambda t: (S2(-9)(t), 0, S2(9, .5)(t))})
    lunge(s, .7, 12, {'cap': ((0, 0, 12), (0, 0, -22)), 'aL': ((-30, 0, 30), (0, 0, 20)), 'aR': ((30, 0, 30), (0, 0, 20))}); return s

@mon
def mudling():
    s = Sculpt(); s.zone('', tris=7000, h=.7, size=1024, ao=.9); s.zone('eye', tris=400, h=.35, size=128, ao=0, light=0)
    s.bone('root', (0, 0, 0)); s.bone('body', (0, 8, 0), 'root'); s.bone('top', (0, 28, 0), 'body'); B, L, D = '#77703c', '#b9b26a', '#3f3a1c'
    def mud(P, u, v, n): q = fbm(P * A(1, .45, 1), 8); C = mixc(mixc(D, B, sm(.25, .5, q)), L, .6 * sm(.35, 1, n[:, 1]) + .35 * sm(.62, .7, q)); return mixc(C, '#e6e2a8', .7 * sm(.86, .96, unit(n) @ unit(A(.5, .8, .3))))
    s.add(ell((0, 12, 0), (24, 15, 22)), mud, 'body'); s.add(ell((0, 26, 0), (17, 16, 16)), mud, 'top', k=8, wk=10); s.add(tube([(-2, 38, 0), (-6, 46, 0), (-13, 47, 1)], [6, 3.4, .8]), mud, 'top', k=5)
    s.add(cut(ell((0, 1, 0), (35, 5.4, 32)), (0, 0, 0), (0, -1, 0)), mud, 'root', k=4)
    rs = np.random.RandomState(6)
    for i in range(15): a = i / 15 * 2 * np.pi; r = rs.uniform(26, 36); s.add(ell((np.cos(a) * r, 1.4, np.sin(a) * r * .92), (6 + r * .1, 2.8, 5 + rs.uniform(0, 2))), mud, 'root', k=4)
    for i in range(12): a = i * 2.4 + .4; y = rs.uniform(20, 32); c, q = np.cos(a), np.sin(a); r = 17.5; s.add(tube([(c * r * .92, y + 4, q * r * .92), (c * r * 1.1, y - 4, q * r * 1.06), (c * r * 1.22, y - 11 - i % 3 * 3, q * r * 1.18)], [3, 2.6, 3], n=10), mud, 'body', k=3)   # drips
    s.add(ell((16, 15, 0), (8.5, 6, 10.5)), '#241c0c', 'body', k=1.8, kc=.8, op='-'); s.add(ell((14, 11, 0), (6, 2.4, 6)), '#a0523a', 'body', k=.8)
    for z, y, h in ((-6, 20.6, -4.4), (-2, 21.6, -3.4), (3, 21.4, -4), (7, 20.2, -3.6), (-4, 9.6, 4), (4.4, 9.8, 3.4)): s.add(tube([(17.6, y, z), (18.4, y + h, z * .98)], [1.7, .3], n=5), '#e9dfb8', 'body', k=.5, kc=.3)
    for z, r in ((1, 6.4), (-1, 5.2)): s.add(ell((11, 30.5, 7.6 * z), (7, 7, 6.6)), mud, 'top', k=3); eyeball(s, (14.2, 31.4, 7.8 * z), r, (1, 0, .22 * z), iris='#e8b62c', bone='top', pup=.34, iri=.70, lid=.24, lidc=B, tilt=16 * z)
    for p, r in (((-14, 30, 9), 4), ((4, 41, -7), 3), ((-9, 24, -17), 4.4), ((20, 6, 17), 4), ((-20, 8, 14), 5)): s.add(ell(p, (r, r, r)), lambda P, u, v, n: mixc(B, '#ece7b0', sm(.3, 1, n[:, 1])), 'body', k=1.4)
    for x, y, z, r in ((-6, 41, 5, 2.6), (-12, 14, -23, 3)): s.add(ell((x, y, z), (r * 1.3, r, r)), '#8a8478', 'top' if y > 20 else 'body', k=.6)
    for z, n in ((1, 'L'), (-1, 'R')):
        s.bone('a' + n, (3, 20, 18 * z), 'body'); s.add(tube([(2, 21, 15 * z), (9, 17, 27 * z), (19, 20, 28 * z)], [6.4, 5.2, 5.4]), mud, 'a' + n, k=4)
        for i in (-1, 0, 1): s.add(tube([(20, 21, (28 + i * 3.2) * z), (27, 23 - i, (28 + i * 4.6) * z), (29, 18, (28 + i * 4.8) * z)], [3, 2.4, 1.6], n=9), mud, 'a' + n, k=1.8)
    s.clips['idle'] = (2.2, {'body@': lambda t: (0, S2(1.2)(t), 0), 'body': lambda t: (S2(2.6)(t), 0, S2(2, .25)(t)), 'top': lambda t: (S2(6, .15)(t), 0, S2(5, .4)(t)), 'top@': lambda t: (0, S2(1.6, .1)(t), 0), 'aL': lambda t: (S2(9)(t), 0, S2(12, .2)(t)), 'aR': lambda t: (S2(-9)(t), 0, S2(12, .7)(t))})
    lunge(s, .75, 10, {'top': ((0, 0, 18), (0, 0, -24)), 'aL': ((-20, 0, 80), (0, 0, 10)), 'aR': ((20, 0, 80), (0, 0, 10))}); return s

@mon
def egret():
    s = Sculpt(); s.zone('', tris=8500, h=.7, size=1024, ao=.75); s.zone('eye', tris=250, h=.25, size=64, ao=0, light=0)
    s.bone('root', (0, 0, 0)); s.bone('body', (-2, 46, 0), 'root'); s.bone('n1', (8, 52, 0), 'body'); s.bone('n2', (9, 68, 0), 'n1'); s.bone('head', (13, 82, 0), 'n2'); W, G, D, K = '#eef3f6', '#8fa3b4', '#4d6172', '#243240'
    s.add(tube([(-18, 47, 0), (-4, 49, 0), (7, 52, 0)], [5.5, 10, 8]), W, 'body', k=3); s.add(tube([(6, 52, 0), (15, 58, 0), (10, 68, 0), (6, 76, 0), (13, 83, 0)], [7, 5, 3.9, 3.5, 4], n=26), lambda P, u, v, n: mixc(mixc(W, G, .55 * sm(.3, -.6, n[:, 0])), K, .75 * sm(.55, .8, np.sin(u * 40)) * sm(.35, .7, n[:, 0]) * sm(.15, .3, u)), [('body', 0), ('n1', .2), ('n2', .55), ('head', 1)], k=3)
    s.add(ell((16, 84.6, 0), (7, 5.2, 5)), W, 'head', k=2); s.add(tube([(20, 84.4, 0), (32, 82.4, 0), (45, 79, 0)], [3, 2, .25], n=14), lambda P, u, v, n: mixc('#f2a93a', '#7a4a1c', sm(.6, 1, u)), 'head', k=1, kc=.4); s.add(tube([(20, 82.4, 0), (32, 80.6, 0), (43, 78.4, 0)], [2.1, 1.4, .2], n=12), '#d98a26', 'head', k=.3, kc=.2)
    for z in (1, -1): s.add(tube([(22, 86.4, 2.6 * z), (16, 88.4, 4 * z), (8, 88.4, 3.6 * z)], [1.2, 1.8, 1]), K, 'head', k=.8); eyeball(s, (18.4, 85.4, 4 * z), 2.3, (.6, .05, .8 * z), iris='#ffcc33', pup=.36, iri=.95, white='#ffcc33', lid=.22, lidc=K, tilt=22 * z)
    for i in range(5): s.add(tube([(10, 88, (i - 2) * 1.1), (0, 90 - i % 2 * 2, (i - 2) * 2), (-12 - i % 2 * 4, 85 - i % 3 * 2, (i - 2) * 3)], [1.5, 1.2, .2], n=12), K, 'head', k=.6)
    for i in range(11): a = (i - 5) / 5; tuft(s, (12 - abs(a) * 4, 53, a * 7), (.35, -1, a * .25), 17 - abs(a) * 5, 1.9, '#dfe7ec', '#ffffff', 'body', (1, .3, a), .5, .35, k=.8)   # breast plumes
    for i in range(7): a = (i - 3) / 3; tuft(s, (-16, 47, a * 4), (-1, -.28, a * .22), 20, 3.4, G, D, 'body', (0, 1, 0), .22, 0, k=.6)
    for z, n in ((1, 'L'), (-1, 'R')):
        s.bone('w' + n, (4, 54, 8 * z), 'body'); s.bone('v' + n, (-10, 52, 11 * z), 'w' + n); N = unit(A(0, .35, z))
        s.add(ell((-5, 50, 7.6 * z), (13, 8, 4)), G, 'w' + n, k=2.4)
        for r, (y, L_, w, bc, tc, k) in enumerate([(46, 26, 3.6, D, K, 7), (49.6, 20, 3.4, G, D, 7), (53, 13, 3.2, '#c3d0da', G, 6), (56, 9, 3, W, '#c3d0da', 5)]):
            for i in range(k): t = i / (k - 1); p = A(6 - t * 16, y - t * 1.5, (9.4 + r * .5 - abs(t - .5) * 1.6 - max(0, r - 1) * 1.3) * z); tuft(s, p, (-1, -.42 + t * .2, -.06 * z), L_ * (.8 + .35 * t), w, bc, tc, ('w' if t < .55 else 'v') + n, N, .26, .1, k=.5)
        lg = lambda P, u, v, nn: mixc('#6b7a58', '#3f4a38', .6 * sm(.5, .9, np.sin(P[:, 1] * 1.6))); s.bone('l' + n, (-3, 42, 4.6 * z), 'root'); s.add(tube([(-3, 45, 4.6 * z), (-2, 34, 4.8 * z)], [4.6, 2]), W, 'l' + n, k=2.4); s.add(tube([(-2, 35, 4.8 * z), (1, 22, 5 * z), (-2, 2.6, 5 * z)], [1.7, 1.9, 1.4], n=16), lg, 'l' + n, k=.8); s.add(ell((1, 22, 5 * z), (2.2, 2.6, 2.1)), lg, 'l' + n, k=.8)
        for a in (-30, 0, 30, 180): d = rot(0, -a, 0) @ A(1, 0, 0); p = A(-2, 1.8, 5 * z); s.add(tube([p, p + d * 6 + A(0, .2, 0), p + d * 10 + A(0, -1.2, 0)], [1.5, 1.1, .3], n=8), lg, 'l' + n, k=.7)
    s.clips['idle'] = (3.0, {'body': lambda t: (0, 0, S2(1.8)(t)), 'n1': lambda t: (0, 0, S2(4, .1)(t)), 'n2': lambda t: (0, 0, S2(-6, .1)(t)), 'head': lambda t: (0, S2(8, .3)(t), S2(3, .2)(t)), 'wL': lambda t: (S2(2.4)(t) - 2.4, 0, 0), 'wR': lambda t: (S2(-2.4)(t) + 2.4, 0, 0)})
    lunge(s, .65, 8, {'n1': ((0, 0, 20), (0, 0, -30)), 'n2': ((0, 0, 24), (0, 0, -20)), 'head': ((0, 0, -34), (0, 0, 26)), 'wL': ((-50, 0, 0), (-60, 0, 0)), 'wR': ((50, 0, 0), (60, 0, 0)), 'vL': ((-14, 0, 0), (-10, 0, 0)), 'vR': ((14, 0, 0), (10, 0, 0))}); return s
