# الفصل السابع عشر: هيئات ناصر الخامسة (تنين الغبش، عنقاء الفجر، الجبل الماشي)، والعرش، والأسد الحجري
from kit import *
from regionals import *
from regionals import lunge
from fangs import leg, BR
ALL = {}
def mon(f): ALL[f.__name__] = f; return f
GOLD = BR

@mon
def kdrake():
    "Nasser's fifth form, the fang: a dragon of night scales with a hearth burning behind its ribs, crowned in gold horns, a mane of pale starlight, wings like a torn dusk sky"
    s = Sculpt(); s.zone('', tris=12500, h=.95, size=1024, ao=.75); s.zone('wing', tris=7000, h=.7, size=1024, ao=.35); s.zone('mane', tris=5000, h=.75, size=512, ao=.4); s.zone('glow', tris=1400, h=.5, size=128, ao=0, light=.3); s.zone('eye', tris=300, h=.3, size=64, ao=0, light=0)
    s.bone('root', (0, 0, 0)); s.bone('body', (0, 38, 0), 'root'); s.bone('neck', (20, 48, 0), 'body'); s.bone('head', (34, 78, 0), 'neck'); s.bone('jaw', (37, 72, 0), 'head'); s.bone('tail', (-34, 38, 0), 'body'); s.bone('tail2', (-60, 32, 4), 'tail')
    for z, n in ((1, 'L'), (-1, 'R')): s.bone('w' + n, (4, 54, 9 * z), 'body'); s.bone('v' + n, (-6, 90, 34 * z), 'w' + n); s.bone('f' + n, (18, 36, 11 * z), 'body'); s.bone('b' + n, (-24, 36, 11 * z), 'body')
    bk, sd, be, fn = '#1c1a4a', '#4a3a9a', '#ffc98a', '#ff8a4a'
    f0 = scaled(bk, sd, be, 9, 1, bell=.66, stripe='#12102e'); bod = lambda P, u, v, n: f0(P, P[:, 0] / 5 + 20, np.arctan2(P[:, 2], P[:, 1] - 38) / np.pi, n)
    s.add(tube([(-30, 37, 0), (-6, 39, 0), (20, 43, 0)], [13, 15.5, 18.5]), bod, 'body', k=3); s.add(ell((17, 40, 0), (15, 17, 16)), bod, 'body', k=5)
    s.add(tube([(18, 45, 0), (29, 55, 0), (30, 69, 0), (35, 79, 0)], [16, 12, 9.6, 8.4], n=22, up=(-1, .4, 0)), scaled(bk, sd, be, 7, 17, bell=.58, stripe='#12102e'), [('body', 0), ('neck', .3), ('head', 1)], k=4)
    s.add(tube([(-30, 37, 0), (-50, 32, 2), (-70, 27, 9), (-88, 33, 12), (-98, 50, 8)], [12.6, 8.8, 6, 3.8, 1], n=30), scaled(bk, sd, be, 7, 30, bell=.62, stripe='#12102e'), [('body', 0), ('tail', .3), ('tail2', .7), ('tail2', 1)], k=4)
    sk = lambda P, u, v, n: (lambda e: mixc(bk, sd, sm(-.3, .9, n[:, 1])) * (1 - .3 * sm(.42, .6, e[0]))[:, None])(cells(np.arctan2(P[:, 2], P[:, 0]) * 4, P[:, 1] / 3))
    for z, m in ((1, 'L'), (-1, 'R')):
        for x, nn in ((18, 'f'), (-24, 'b')):
            b = nn + m; s.add(ell((x, 34, 12.5 * z), (11.5, 14, 8.4)), sk, b, k=4); s.add(tube([(x, 29, 15 * z), (x + 5, 19, 17 * z), (x - 3, 10, 17 * z), (x, 3.8, 17 * z)], [8.4, 6.2, 4.8, 5]), sk, b, k=3); s.add(ell((x + 4, 3.4, 17 * z), (8, 3.6, 6)), sk, b, k=2)
            s.add(ring((x - 2.2, 10.5, 17 * z), 5, 1.5, (0, 1, 0)), GOLD, b, k=.4, zone='wing')
            for i in (-1, 0, 1): s.add(tube([(x + 9, 3.4, (17 + i * 3.6) * z), (x + 14, 3.4, (17 + i * 4.1) * z), (x + 17, .6, (17 + i * 4.2) * z)], [2.1, 1.5, .15], n=6), '#ffe0a0', b, k=.6, kc=.3)
        W0 = [A(4, 52, 8 * z), A(-2, 74, 22 * z), A(-4, 92, 36 * z)]; w = W0[2]; tips = [A(16, 142, 68 * z), A(-26, 136, 84 * z), A(-62, 110, 78 * z), A(-76, 78, 58 * z), A(-66, 54, 34 * z)]; ro = A(-34, 44, 8 * z); wn = 'w' + m, 'v' + m
        s.add(tube(W0, [6.4, 5, 4.2]), sk, [(wn[0], 0), (wn[0], .7), (wn[1], 1)], k=2, zone='wing'); s.add(tube([w, w + A(8, 7, 1 * z), w + A(14, 4, 2 * z)], [2.8, 2, .2], n=8), GOLD, wn[1], k=.6, zone='wing')
        fing = [[w + (t - w) * k + A(0, 6 * np.sin(k * 3.1), 0) for k in np.linspace(0, 1, 6)] for t in tips]
        for F in fing: s.add(tube(F, [3.2, 2.7, 2.2, 1.6, .3], n=14), lambda P, u, v, n: mixc(bk, '#ffcf7a', sm(.5, 1, u)), wn[1], k=.8, zone='wing')
        skin = lambda P, u, v, n: mixc(mixc(mixc('#ff9a5a', '#a84ab0', sm(.0, .45, v)), '#2a2468', sm(.4, .9, v)), '#fff4d8', .9 * sm(.69, .74, fbm(P, 2.6)) * sm(.3, .6, v))
        for a, c in zip(fing, fing[1:]):
            mid = [w + ((x + y) / 2 - w) * (1 - .2 * (k / 5) ** 2) for k, (x, y) in enumerate(zip(a, c))]; s.add(sheet([a, mid, c], .65), skin, wn[1], k=.8, zone='wing')
        q0 = ro + (tips[4] - ro) * .5 + A(5, 5, -3 * z); s.add(sheet([[W0[0], (W0[0] + ro) / 2, ro], [W0[1], (W0[1] + q0) / 2, q0], [w, fing[4][3], tips[4]]], .65), skin, [(wn[0], 0), (wn[0], .5), (wn[1], 1)], k=.8, zone='wing')
        # embers between the ribs
        for i in range(4): x = 14 - i * 8.5; s.add(tube([(x + 2, 51 - i * .8, 14.8 * z), (x, 43 - i, 18 * z - i * .8 * z), (x + 2, 35 - i, 15.6 * z - i * .4 * z)], [.5, 1.5, .4], n=10), '#ffb04a', 'body', k=.3, zone='glow')
    s.add(ell((33, 44, 0), (3, 6.6, 5.4)), '#ffd27a', 'body', k=.4, zone='glow'); s.add(ring((32.4, 44, 0), 7.4, 1.8, (1, .1, 0)), GOLD, 'body', k=.5, zone='wing')
    i0 = len(s.p); dragon_head(s, 'head', 'jaw', bk, sd, be, fn, '#ffd23a', horn='#ffd88a', fz='wing'); place(s, i0, rot(0, 0, -6), (40, 83, 0), .98)
    star = lambda P, u, v, n: mixc(mixc('#6a5ad8', '#cfe0ff', sm(0, .6, u)), '#ffffff', .8 * sm(.6, 1, u))
    for i, (x, y) in enumerate([(31, 92), (26, 84), (22, 75), (19, 66), (12, 60)]):
        for q in (0, 1, -1): s.add(tube([(x, y - 3, 4 * q), (x - 9, y + 7 - 2 * abs(q), 9 * q), (x - 20, y + 8 - 4 * abs(q), 12 * q), (x - 30, y + 14 - 4 * abs(q), 10 * q)], [4, 4.6, 3, .25], n=15, flat=((0, 0, 1), .55)), star, 'head' if i < 1 else 'neck' if i < 4 else 'body', k=1.3, zone='mane')
    for i in range(6): a = i / 6 * 2 * np.pi; c, q = np.cos(a), np.sin(a); s.add(tube([(-90, 38 + 2 * c, 11 + 2 * q), (-99, 51 + 5 * c, 8 + 6 * q), (-103, 66 + 5 * c, 6 + 5 * q), (-100, 78 + c, 5 + q)], [2.4, 3.2, 2, .2], n=12), star, 'tail2', k=1.2, zone='mane')
    s.clips['idle'] = (2.8, {'root@': lambda t: (0, S2(1.6, .55)(t) + 1.6, 0), 'body': lambda t: (0, 0, S2(1.1)(t)), 'neck': lambda t: (0, S2(4, .2)(t), S2(3, .3)(t)), 'head': lambda t: (0, S2(5, .4)(t), S2(-3, .4)(t)), 'jaw': lambda t: (0, 0, 5 + S2(4)(t)), 'wL': lambda t: (S2(12)(t), 0, 0), 'wR': lambda t: (S2(-12)(t), 0, 0), 'vL': lambda t: (S2(12, -.13)(t), 0, 0), 'vR': lambda t: (S2(-12, -.13)(t), 0, 0), 'tail': lambda t: (0, S2(9, .1)(t), 0), 'tail2': lambda t: (0, S2(13, .3)(t), S2(5)(t))})
    lunge(s, .8, 10, {'neck': ((0, 0, 20), (0, 0, -26)), 'head': ((0, 0, -16), (0, 0, 20)), 'jaw': ((0, 0, -8), (0, 0, -26)), 'wL': ((-30, 0, 0), (28, 0, 0)), 'wR': ((30, 0, 0), (-28, 0, 0))}); return s

@mon
def dawnbird():
    "Nasser's fifth form, the wing: a great phoenix standing tall, three rows of fire feathers on lifted wings, a breast of morning gold, long ribbons for a tail, a crest like a sunrise"
    s = Sculpt(); s.zone('', tris=10500, h=.9, size=1024, ao=.7); s.zone('wing', tris=14000, h=.8, size=1024, ao=.35); s.zone('glow', tris=1500, h=.5, size=128, ao=0, light=.3); s.zone('eye', tris=300, h=.3, size=128, ao=0, light=0)
    s.bone('root', (0, 0, 0)); s.bone('body', (0, 42, 0), 'root'); s.bone('neck', (10, 64, 0), 'body'); s.bone('head', (18, 92, 0), 'neck'); s.bone('tail', (-22, 38, 0), 'body'); s.bone('tail2', (-46, 26, 0), 'tail')
    def fe(P, u, v, n):
        C = mixc(mixc('#c8381e', '#ff8a2e', sm(-.5, .7, n[:, 1] * .6 + n[:, 0] * .6)), '#ffe08a', .95 * sm(.2, .8, n[:, 0] + .15 * fbm(P, 3)) * sm(36, 62, P[:, 1])); return C * (1 - .2 * sm(.35, .9, np.sin(P[:, 1] * 1.3 + 2 * np.sin(np.arctan2(P[:, 2], P[:, 0]) * 7))))[:, None]
    s.add(tube([(-16, 36, 0), (-4, 44, 0), (7, 56, 0), (11, 68, 0)], [11, 16, 16, 11], n=20), fe, 'body', k=4); s.add(tube([(10, 64, 0), (15, 76, 0), (14, 87, 0), (19, 95, 0)], [11, 8, 7, 7.4], n=18), fe, [('body', 0), ('neck', .35), ('head', 1)], k=4)
    s.add(ell((20, 97, 0), (9.6, 8.6, 8.4)), fe, 'head', k=3)
    bk = lambda P, u, v, n: mixc('#8a4a1a', '#ffe6a0', sm(-.4, .9, n[:, 1]))
    s.add(tube([(26, 97, 0), (34, 96, 0), (40, 91, 0), (39.6, 86.6, 0)], [4.4, 3.6, 2.2, .2], n=16), bk, 'head', k=1); s.add(tube([(27, 92.6, 0), (33, 91, 0), (35.6, 89.6, 0)], [2.7, 2, .3], n=9), bk, 'head', k=.6)
    fire = lambda a, b, c: (lambda P, u, v, n: mixc(mixc(a, b, sm(.05, .55, u)), c, sm(.6, 1, u)) * (1 - .22 * sm(.2, .9, np.abs(np.sin(v * 9))) ** 2)[:, None])
    F1, F2, F3, F4 = fire('#a82a1e', '#ff6a2a', '#ffc04a'), fire('#e04a1e', '#ff9a3a', '#ffe88a'), fire('#ff8a2e', '#ffc85a', '#fffbe0'), fire('#7a2a6a', '#e0508a', '#ffb07a')
    for z in (1, -1):
        m = 'L' if z > 0 else 'R'; s.bone('w' + m, (4, 62, 11 * z), 'body'); s.bone('v' + m, (-4, 92, 34 * z), 'w' + m); s.bone('l' + m, (-1, 30, 8 * z), 'body')
        eyeball(s, (24, 99.4, 6.4 * z), 2.9, (.66, .05, .75 * z), iris='#8a2a0a', pup=.42, iri=.85, lid=.2, lidc='#c8482a', tilt=8 * z); s.add(tube([(28, 102.6, 4.6 * z), (23, 105, 8 * z), (15, 105, 9 * z)], [1, 1.8, .3], n=10), F3, 'head', k=.5)
        # legs
        s.add(tube([(-2, 36, 8 * z), (1, 26, 10 * z), (-2, 18, 10.6 * z)], [9, 7, 3.4], n=14), fe, 'l' + m, k=3); s.add(tube([(-2, 19, 10.6 * z), (-1, 10, 10.8 * z), (1, 3, 11 * z)], [2.8, 2.1, 2.4], n=12), GOLD, 'l' + m, k=.8)
        for a in (-.5, 0, .5, 3.14): L = 11 if a != 3.14 else 7; d = A(np.cos(a), 0, np.sin(a)); p = A(1, 2.6, 11 * z); s.add(tube([p, p + d * L * .6 + A(0, .8, 0), p + d * L + A(0, -1.8, 0)], [2, 1.7, .2], n=9), GOLD, 'l' + m, k=.5)
        # wings: arm, then three rows of feathers fanned from it
        arm = spline([(4, 60, 10 * z), (0, 78, 22 * z), (-4, 94, 36 * z), (6, 108, 50 * z)], 40); s.add(tube([arm[0], arm[13], arm[26], arm[39]], [7, 5.6, 4.6, 2], n=18), fe, [('w' + m, 0), ('w' + m, .5), ('v' + m, .75), ('v' + m, 1)], k=2, zone='wing')
        for row, (N, L0, L1, w, col, off) in enumerate([(13, 46, 72, 5.6, F4, -2), (12, 34, 50, 5.4, F1, .6), (11, 22, 32, 5, F2, 2.6), (9, 12, 18, 4.4, F3, 4.4)]):
            for i in range(N):
                t = i / (N - 1); p = arm[int(3 + 36 * t)] + A(off * .5, 0, off * .3 * z); a = -2.35 + 3.5 * t ** 1.25; L = L0 + (L1 - L0) * np.sin(.35 + t * 1.9)
                d = unit(A(np.cos(a) * .55 - .35, np.sin(a), (.28 + .5 * t) * z)); q = p + d * L; h = unit(np.cross(d, A(1, 0, .25 * z)))
                s.add(tube([p, p + d * L * .5 + A(1.6, 0, 0), q], [w * .6, w, .5], n=9, flat=((1, 0, .25 * z), .3)), col, 'w' + m if t < .45 else 'v' + m, k=.7, zone='wing')
    # crest, hackles, tail ribbons
    for i in range(7): a = (i - 3) * .26; s.add(tube([(17, 103, 2.4 * a), (9, 114 - abs(a) * 4, 10 * a), (-1, 124 - abs(a) * 11, 22 * a)], [2, 2.8, .3], n=12, flat=((0, 0, 1), .5)), F3 if i % 2 else F2, 'head', k=.6, zone='wing'); s.add(ell((-1.6, 124.6 - abs(a) * 11, 22.4 * a), (2, 2, 2)), '#fff2b0', 'head', k=.2, zone='glow')
    for r in range(3):
        for i in range(9): a = (i - 4) * .5; c, q = np.cos(a), np.sin(a); y = 84 - r * 8; R = 6.6 + r * 1.6; x = 14 - (r == 2) * 1; tuft(s, (x + R * c * .9, y, R * q), (.5 * c, -1, .6 * q), 15 + r * 2, 4, '#ff9a3a' if r else '#ffc85a', '#fff2c0', 'neck', n=(c, .2, q), zone='wing', k=.8)
    for i in range(7):
        b = (i - 3); q = b * .34; s.add(tube([(-18, 38, 2.4 * b), (-40, 30 + 5 * np.cos(q), 9 * b), (-62, 20 + 9 * np.cos(q), 15 * b), (-82 + 3 * abs(b), 24 + 8 * (i % 2), 17 * b)], [3.4, 4.8, 3.8, 1], n=18, flat=((0, 1, 0), .4)), (F1, F4, F2)[i % 3], [('body', 0), ('tail', .3), ('tail2', .7), ('tail2', 1)], k=.8, zone='wing')
        s.add(ell((-82 + 3 * abs(b), 24.6 + 8 * (i % 2), 17 * b), (5.4, 2.4, 4.6)), '#ffe08a', 'tail2', k=.5, zone='glow'); s.add(ell((-82 + 3 * abs(b), 26 + 8 * (i % 2), 17 * b), (2.6, 2.4, 2.2)), '#d83a5a', 'tail2', k=.2, zone='wing')
    s.add(ell((21, 62, 0), (3, 6, 5)), '#fff6c8', 'body', k=.6, zone='glow')
    s.clips['idle'] = (2.4, {'root@': lambda t: (0, S2(1.4, .5)(t) + 1.4, 0), 'neck': lambda t: (0, S2(5, .2)(t), S2(3, .3)(t)), 'head': lambda t: (0, S2(8, .4)(t), S2(-3, .4)(t)), 'wL': lambda t: (S2(11)(t), 0, 0), 'wR': lambda t: (S2(-11)(t), 0, 0), 'vL': lambda t: (S2(13, -.13)(t), 0, 0), 'vR': lambda t: (S2(-13, -.13)(t), 0, 0), 'tail': lambda t: (0, S2(7, .1)(t), S2(3)(t)), 'tail2': lambda t: (0, S2(11, .3)(t), S2(6, .2)(t))})
    lunge(s, .7, 14, {'neck': ((0, 0, 18), (0, 0, -30)), 'wL': ((-36, 0, 0), (34, 0, 0)), 'wR': ((36, 0, 0), (-34, 0, 0))}); return s

@mon
def mountking():
    "Nasser's fifth form, the rock: a mountain that learned to walk, a broad kind face under a stone brow, grass and a crooked tree on its back, and a small village with lit windows between its shoulders"
    s = Sculpt(); s.zone('', tris=13000, h=1.0, size=1024, ao=.85); s.zone('top', tris=11000, h=.75, size=1024, ao=.6); s.zone('glow', tris=1600, h=.45, size=128, ao=0, light=.35); s.zone('eye', tris=400, h=.35, size=128, ao=0, light=.1)
    s.bone('root', (0, 0, 0)); s.bone('body', (0, 40, 0), 'root'); s.bone('head', (36, 42, 0), 'body'); s.bone('jaw', (42, 34, 0), 'head'); s.bone('tree', (-20, 82, -4), 'body')
    def rock(P, u, v, n):
        e, f = cells(P[:, 0] / 9 + P[:, 2] / 15, P[:, 1] / 8 + P[:, 2] / 11); C = mixc(mixc('#4a4658', '#a89a98', sm(-.5, .9, n[:, 1] + .3 * (fbm(P, 7) - .5))), '#2c2838', .6 * sm(.4, .56, e)); C = mixc(C, '#d8b888', .35 * sm(.55, .7, fbm(P + 20, 12))); return mixc(C, '#5fae5a', .95 * sm(.45, .75, n[:, 1] + .5 * (fbm(P, 9) - .5)) * sm(40, 56, P[:, 1]))
    def gem(c, r, t): return box(c, r, 1.6, rot(*t))
    s.add(ell((-4, 46, 0), (36, 24, 27)), rock, 'body', k=4); s.add(ell((-16, 58, 0), (24, 22, 21)), rock, 'body', k=6); s.add(ell((14, 56, 0), (19, 17, 20)), rock, 'body', k=6)
    rs = np.random.default_rng(6)
    for i in range(16): a = rs.uniform(0, 6.28); y = rs.uniform(32, 60); r = rs.uniform(5, 9.5); c = A(-4 + 33 * np.cos(a), y, 25 * np.sin(a)); s.add(gem(c, (r, r * .8, r * .8), rs.uniform(-40, 40, 3)), rock, 'body', k=2)
    # the peak behind the village, snow on top, a thread of water falling from it
    def peak(P, u, v, n): return mixc(rock(P, u, v, n), '#ffffff', .96 * sm(92, 99, P[:, 1] + 7 * fbm(P, 5)) * sm(-.3, .2, n[:, 1]))
    s.add(tube([(-22, 66, 2), (-25, 88, 3), (-24, 112, 1)], [19, 11, 1.4], n=14), peak, 'body', k=4); s.add(tube([(-32, 62, 15), (-34, 80, 16), (-33, 93, 15)], [12, 7, 1], n=12), peak, 'body', k=4); s.add(tube([(-13, 68, -14), (-14, 80, -15), (-14, 91, -15)], [9, 5, .8], n=10), peak, 'body', k=3)
    s.add(tube([(-15, 92, 7), (-9, 80, 12), (-7, 68, 17), (-2, 58, 25), (-1, 40, 30), (-1, 24, 31)], [1.2, 1.8, 2.3, 2.6, 2.4, .6], n=26), lambda P, u, v, n: mixc('#8ad8ff', '#f4fdff', sm(.35, .7, fbm(P * A(1, .25, 1), 2))), 'body', k=.6, zone='glow')
    # head
    s.add(ell((42, 44, 0), (17, 15, 17)), rock, 'head', k=5); s.add(gem((54, 40, 0), (9, 7.4, 12), (0, 0, -6)), rock, 'head', k=4); s.add(gem((49, 53.6, 0), (9.6, 4.4, 17), (0, 0, -12)), rock, 'head', k=2.4); s.add(gem((50, 30.4, 0), (11, 4.8, 12.6), (0, 0, 6)), rock, 'jaw', k=2)
    for i in range(6): z = (i - 2.5) * 3.6; s.add(tube([(57 - abs(z) * .25, 30, z), (60 - abs(z) * .25, 21, z * 1.05), (57 - abs(z) * .2, 12 + abs(z) * .6, z * .8)], [3, 2.4, .3], n=10), lambda P, u, v, n: mixc('#3a7a4a', '#a8e07a', u), 'jaw', k=.9, zone='top')
    for z in (1, -1):
        eyeball(s, (55.6, 47, 9.6 * z), 4.4, (.9, .02, .42 * z), iris='#e0ff8a', pup=.3, iri=.9, lid=.26, lidc='#6a6070', tilt=-8 * z, glow=.4)
        s.add(tube([(40, 56, 12 * z), (36, 66, 19 * z), (42, 74, 23 * z), (50, 78, 20 * z)], [5, 4, 2.8, .4], n=16), lambda P, u, v, n: mixc('#6a5a5a', '#ffe0a0', u), 'head', k=1.6, zone='top')
        for x, nn, h in ((20, 'f', 34), (-24, 'b', 32)):
            b = nn + ('L' if z > 0 else 'R'); s.bone(b, (x, h, 20 * z), 'body'); s.add(tube([(x, h + 4, 19 * z), (x + 2, 20, 24 * z), (x + 1, 8, 24 * z)], [15, 12, 11.4], n=14), rock, b, k=4); s.add(gem((x + 3, 6, 24 * z), (13, 6, 11), (0, 8 * z, 0)), rock, b, k=3)
            for i in (-1, 0, 1): s.add(gem((x + 15, 4, (24 + i * 6.6) * z), (4, 3.6, 2.8), (0, 0, 0)), '#d8c8b0', b, k=1)
            s.add(tube([(x + 2, 15, 35.6 * z), (x + 1, 21, 35 * z), (x + 4, 27, 33.4 * z)], [.4, 1.4, .3], n=8), '#ffc04a', b, k=.3, zone='glow')
    # the village
    def wallc(P, u, v, n): return mixc('#b89878', '#fff0d0', sm(-.4, .8, n[:, 1] + .5 * n[:, 0]))
    for (x, y, z, k, c) in ((7, 76, 8, 1.1, '#e0584a'), (18, 73, -4, 1, '#5a8ad8'), (4, 78, -10, 1.2, '#b07ad8'), (21, 71, 12, .8, '#ffb04a')):
        s.add(tube([(x, y - 5 * k, z), (x, y + 6 * k, z)], [6 * k, 5.4 * k], n=4), wallc, 'body', k=.8, zone='top'); s.add(tube([(x, y + 5.4 * k, z), (x, y + 9 * k, z), (x - .6, y + 17 * k, z)], [8.4 * k, 6 * k, .4], n=10), lambda P, u, v, n, c=c: mixc(rgb(c) * .6, c, sm(-.4, .7, n[:, 1] + .4 * n[:, 0])), 'body', k=.5, zone='top')
        for q in (-.45, .45): s.add(ell((x + 5.6 * k * np.cos(q), y + 1.6 * k, z + 5.6 * k * np.sin(q)), (1.2 * k, 1.9 * k, 1.5 * k)), '#ffe08a', 'body', k=.15, zone='glow')
    # the crooked tree
    s.add(tube([(-6, 70, -19), (-5, 82, -23), (-9, 92, -24), (-4, 101, -27)], [3.4, 2.5, 2, 1.2], n=14), lambda P, u, v, n: mixc('#3a2a22', '#9a6a48', sm(-.4, .8, n[:, 1] + n[:, 0] * .5)), [('body', 0), ('tree', .5), ('tree', 1)], k=1.5, zone='top')
    for (x, y, z, r) in ((-3, 106, -27, 9), (-12, 101, -25, 7.4), (4, 100, -30, 6.8), (-6, 101, -34, 6.6)): s.add(ell((x, y, z), (r, r * .8, r)), lambda P, u, v, n: mixc('#2e6a3e', '#a8e06a', sm(-.5, .9, n[:, 1] + .5 * (fbm(P, 2.6) - .5))), 'tree', k=1.6, zone='top')
    for i in range(16): a = rs.uniform(0, 6.28); r = rs.uniform(.3, .9); x = -2 + 27 * r * np.cos(a); z = 20 * r * np.sin(a); y = 46 + 24 * np.sqrt(max(0, 1 - ((x + 4) / 36) ** 2 - (z / 27) ** 2)); s.add(tube([(x, y - 1, z), (x + rs.uniform(-2, 2), y + 5, z + rs.uniform(-2, 2))], [1.6, .2], n=5), '#8ad06a', 'body', k=.4, zone='top')
    s.clips['idle'] = (3.2, {'body': lambda t: (S2(1)(t), 0, S2(1.2, .2)(t)), 'body@': lambda t: (0, S2(1, .1)(t), 0), 'head': lambda t: (S2(2, .3)(t), S2(6, .2)(t), S2(3, .4)(t)), 'jaw': lambda t: (0, 0, S2(3)(t) - 2), 'tree': lambda t: (S2(5, .2)(t), 0, S2(4)(t))})
    lunge(s, .9, 10, {'head': ((0, 0, 20), (0, 0, -24)), 'jaw': ((0, 0, -18), (0, 0, 4)), 'fL': ((0, 0, 24), (0, 0, -10)), 'fR': ((0, 0, 24), (0, 0, -10))}); return s

@mon
def throne():
    "the throne with no king: a high-backed stone seat that grew claws and a crown, one wide sad eye in its back, a cage of gold ribs where the seat should be with a stolen heart beating inside, and under all the gold, the legs of an old palm-wood chair"
    s = Sculpt(); s.zone('', tris=12000, h=1.1, size=1024, ao=.8); s.zone('gold', tris=11000, h=.8, size=1024, ao=.55); s.zone('glow', tris=2000, h=.6, size=256, ao=0, light=.35); s.zone('eye', tris=700, h=.45, size=256, ao=0, light=.1)
    s.bone('root', (0, 0, 0)); s.bone('body', (0, 30, 0), 'root'); s.bone('head', (-14, 88, 0), 'body'); s.bone('heart', (10, 52, 0), 'body'); s.bone('crown', (-12, 158, 0), 'head')
    def st(P, u, v, n):
        e, f = cells(P[:, 2] / 13, P[:, 1] / 11); C = mixc('#1e1838', '#6a5a98', sm(-.5, .9, n[:, 1] * .6 + n[:, 0] * .6 + .3 * (fbm(P, 6) - .5))); C = mixc(C, '#120e22', .7 * sm(.42, .55, e)); return mixc(C, '#b8a0e0', .3 * sm(.6, .72, fbm(P + 9, 8)))
    wood = lambda P, u, v, n: mixc('#5a3a22', '#d8a468', sm(-.5, .8, n[:, 1] + n[:, 0] * .4 + .4 * np.sin(P[:, 1] * .9 + P[:, 2] * .2)))
    # seat, steps and back
    s.add(box((4, 12, 0), (40, 7, 40), 2), st, 'root', k=2); s.add(box((-2, 24, 0), (32, 8, 34), 2), st, 'body', k=2); s.add(box((-20, 40, 0), (12, 20, 32), 3), st, 'body', k=3)
    s.add(tube([(-22, 40, 0), (-20, 84, 0), (-20, 118, 0), (-21, 140, 0)], [34, 36, 32, 14], n=18, flat=((1, 0, 0), .3)), st, [('body', 0), ('head', .4), ('head', 1)], k=3)
    # gold frame of the back, with points
    for z in (1, -1):
        s.add(tube([(-14, 38, 31 * z), (-12, 78, 36 * z), (-13, 112, 32 * z), (-15, 136, 15 * z), (-15, 145, 0)], [3.6, 3.6, 3.4, 3, 3], n=26), GOLD, [('body', 0), ('head', .4), ('head', 1)], k=.8, zone='gold')
        for (y, zz, L, a) in ((74, 37, 20, .2), (96, 35, 24, .5), (117, 29, 26, .85), (134, 16, 26, 1.25)): s.add(tube([(-15, y, zz * z), (-18, y + L * .5 * np.sin(a), (zz + L * .6 * np.cos(a)) * z), (-15, y + L * np.sin(a) + 3, (zz + L * np.cos(a) * .9) * z)], [4, 3, .3], n=12), GOLD, 'head', k=.8, zone='gold')
        # arms: stone sleeves that end in hands
        b = 'a' + ('L' if z > 0 else 'R'); s.bone(b, (-10, 62, 36 * z), 'body'); s.add(tube([(-16, 66, 36 * z), (4, 62, 42 * z), (24, 54, 42 * z), (34, 48, 39 * z)], [10, 9, 8, 8], n=18), st, b, k=3); s.add(ring((20, 56, 42 * z), 9.4, 2.4, (1, -.35, 0)), GOLD, b, k=.6, zone='gold')
        s.add(tube([(-2, 62, 41 * z), (-1, 44, 42 * z), (0, 26, 40 * z)], [6, 5, 7], n=12), st, b if z == 9 else 'body', k=2.4)
        for j in range(4): q = (j - 1.5) * 4.6; s.add(tube([(36, 50, 39 * z + q), (46, 48, 39 * z + q * 1.15), (50, 38, 39 * z + q * 1.15)], [3.6, 3, 2.5], n=12), st, b, k=1.4); s.add(tube([(50, 39, 39 * z + q * 1.15), (52, 32, 39 * z + q * 1.15), (48, 26, 39 * z + q * 1.15)], [2.6, 2, .2], n=8), GOLD, b, k=.5, zone='gold')
        # the chair underneath
        for x in (34, -26): s.add(tube([(x, 22, 30 * z), (x + (3 if x > 0 else -3), 10, 33 * z), (x + (5 if x > 0 else -5), -0.2, 35 * z)], [4.6, 4.2, 4.6], n=10), wood, 'root', k=1, zone='gold')
        # brows
        s.add(tube([(-7, 116, 4 * z), (-4, 121, 13 * z), (-8, 116, 23 * z)], [3, 4.4, 1.4], n=14), st, 'head', k=1.6)
    # the eye
    eyeball(s, (-14, 103, 0), 15, (1, -.02, 0), iris='#ff5a6a', pup=.26, iri=.66, lid=.24, lidc='#3a2e62', tilt=0, sq=(.7, .82, 1.1), rim='#3a0e1e', white='#ffe9d8'); s.add(ring((-7.4, 102.6, 0), 15.4, 2.6, (1, 0, 0)), GOLD, 'head', k=.6, zone='gold')
    s.add(tube([(-3.4, 88, 5), (-4, 80, 6), (-5, 72, 6)], [1.4, 2.4, .3], n=10), '#8ff0ff', 'head', k=.3, zone='glow')
    # the cage and the heart
    for z in (1, -1):
        for i in range(4): y = 40 + i * 8; s.add(tube([(-8, y, 15 * z), (9, y + 1, 21 * z), (22, y + 1, 11 * z), (24, y, 2.6 * z)], [2.4, 2.4, 2.1, .6], n=18), GOLD, 'body', k=.7, zone='gold')
        s.add(ell((12, 57, 4.4 * z), (7, 7.4, 6.6)), '#ff4a5a', 'heart', k=2.4, zone='glow')
    s.add(tube([(12, 56, 0), (12, 49, 0), (12, 41, 0)], [9.6, 7, 1], n=10), '#ff4a5a', 'heart', k=3, zone='glow'); s.add(tube([(11, 62, 0), (9, 68, 3), (4, 73, 4)], [2.6, 2, 1.4], n=8), '#ff8a7a', 'heart', k=1, zone='glow')
    # cloth of red velvet spilling from the seat
    vel = lambda P, u, v, n: mixc(mixc('#4a0e1e', '#d8304a', sm(-.3, .9, n[:, 1] + n[:, 0] * .6 + .25 * np.sin(P[:, 2] * .7))), '#ffd27a', .95 * sm(6.6, 4.4, P[:, 1]))
    s.add(sheet([[(20, 33, z), (33, 31, z), (36, 20, z * .96), (44, 17, z), (46, 4, z * 1.04)] for z in (-16, -8, 0, 8, 16)], 1.3), vel, 'body', k=1, zone='gold')
    # the floating crown
    s.add(ring((-12, 158, 0), 13, 2.8, (0, 1, 0), (1, 1.5)), GOLD, 'crown', k=.5, zone='gold')
    for i in range(8): a = i / 8 * 2 * np.pi; c, q = 13 * np.cos(a), 13 * np.sin(a); h = 16 if i % 2 == 0 else 10; s.add(tube([(-12 + c, 159, q), (-12 + c * 1.1, 159 + h * .6, q * 1.1), (-12 + c * 1.06, 160 + h, q * 1.06)], [3.4, 2.4, .5], n=9), GOLD, 'crown', k=.7, zone='gold'); s.add(ell((-12 + c * 1.07, 161 + h, q * 1.07), (1.9, 1.9, 1.9)), '#ff8a9a', 'crown', k=.2, zone='glow')
    s.clips['idle'] = (1.9, {'body': lambda t: (0, 0, S2(.8)(t)), 'head': lambda t: (S2(1.6, .2)(t), S2(4, .3)(t), S2(1.5, .4)(t)), 'crown@': lambda t: (0, S2(2.4, .2)(t), 0), 'crown': lambda t: (0, S2(10, .1)(t), 0), 'heart@': lambda t: (1.4 * max(0, np.sin(t * 4 * np.pi)) ** 4, 0, 0), 'aL': lambda t: (0, S2(3, .1)(t), S2(4, .3)(t)), 'aR': lambda t: (0, S2(-3, .1)(t), S2(4, .6)(t))})
    lunge(s, .9, 8, {'aL': ((0, 0, 46), (0, 0, -30)), 'aR': ((0, 0, 46), (0, 0, -30)), 'head': ((0, 0, 12), (0, 0, -14))}); return s

@mon
def slion():
    "a stone lion of the old city: sitting straight, curls of carved mane, gold mending the cracks, moss on one shoulder, a chipped crown and patient eyes"
    s = Sculpt(); s.zone('', tris=13000, h=.9, size=1024, ao=.85); s.zone('trim', tris=3600, h=.6, size=512, ao=.45); s.zone('eye', tris=300, h=.35, size=128, ao=0, light=.25)
    s.bone('root', (0, 0, 0)); s.bone('body', (0, 24, 0), 'root'); s.bone('head', (12, 62, 0), 'body'); s.bone('jaw', (18, 56, 0), 'head'); s.bone('tail', (-22, 8, 6), 'root')
    rs = np.random.default_rng(3)
    def stn(P, u, v, n):
        C = mixc('#5a5470', '#d8cfc8', sm(-.6, .9, n[:, 1] * .7 + n[:, 0] * .4 + .5 * (fbm(P, 5) - .5))); k = np.abs(fbm(P + 31, 13) - .5); C = mixc(C, '#ffcf5a', .95 * sm(.012, .004, k)); C = mixc(C, '#4a8a5a', .9 * sm(.58, .7, fbm(P + 7, 9)) * sm(0, .5, n[:, 1]) * sm(4, -4, P[:, 2])); return C * (1 - .3 * sm(.64, .7, fbm(P + 3, 2.2)))[:, None]
    s.add(box((-2, 4, 0), (30, 4, 22), 1.6), stn, 'root', k=1); s.add(ring((-2, 7.6, 0), 21, 1.2), BR, 'root', k=.3, zone='trim')
    s.add(tube([(-15, 20, 0), (-8, 32, 0), (4, 46, 0), (10, 58, 0)], [14.5, 15, 13.6, 10.6], n=20), stn, [('root', 0), ('body', .3), ('body', 1)], k=4); s.add(ell((9, 40, 0), (11.6, 14, 12.6)), stn, 'body', k=5)
    s.add(ell((16, 67, 0), (11.6, 11, 11.4)), stn, 'head', k=3); s.add(box((26, 62.6, 0), (6.4, 5, 6.6), 3), stn, 'head', k=3); s.add(ell((32, 66, 0), (2.4, 2, 3.4)), '#3a3448', 'head', k=.7); s.add(box((24, 55.4, 0), (6, 2.2, 5), 1.6), stn, 'jaw', k=1.4)
    for z in (1, -1):
        eyeball(s, (24.4, 70.4, 6.2 * z), 2.9, (.86, .02, .5 * z), iris='#ffd27a', pup=.26, iri=.9, lid=.3, lidc='#8a829a', tilt=9 * z); s.add(tube([(28, 73.4, 2.6 * z), (26, 76, 7 * z), (20, 74.6, 10.6 * z)], [1.6, 2.4, 1], n=10), stn, 'head', k=.9)
        s.add(ell((10, 78, 10 * z), (3.4, 4.6, 4.2)), stn, 'head', k=1); m = 'L' if z > 0 else 'R'; s.bone('f' + m, (11, 36, 9 * z), 'body')
        s.add(tube([(11, 40, 9 * z), (14, 24, 10 * z), (15, 11, 10 * z)], [7.4, 5.6, 5.4], n=14), stn, 'f' + m, k=3); s.add(ell((-12, 18, 13 * z), (14, 12, 8)), stn, 'root', k=4)
        for (x, zz, b) in ((19, 10, 'f' + m), (4, 16, 'root')):
            s.add(ell((x, 10.6, zz * z), (7, 3.4, 5.4)), stn, b, k=2)
            for i in (-1, 0, 1): s.add(ell((x + 6, 10.2, (zz + i * 3.2) * z), (2.6, 2.6, 1.7)), stn, b, k=.6)
    for r in range(3):   # carved curls
        N = 11 - r; R = 12.5 + r * 2.4; x = 12 - r * 6.6
        for i in range(N):
            a = -2.5 + 5 * i / (N - 1); c, q = np.cos(a), np.sin(a); p = A(x, 66 - r * 3.4 + R * c, R * q); s.add(ell(p, (5, 4.6, 4.6)), stn, 'head' if r < 2 else 'body', k=1); s.add(ring(p + A(3, 0, 0), 2.6, .9, (1, 0, 0)), BR if (i + r) % 4 == 0 else stn, 'head' if r < 2 else 'body', k=.4, zone='trim')
    for i in range(7):
        if i == 2: continue
        a = i / 7 * 2 * np.pi; c, q = 7.4 * np.cos(a), 7.4 * np.sin(a); s.add(tube([(13 + c, 80.4, q), (13 + c * 1.1, 86, q * 1.1), (13 + c * 1.05, 90, q * 1.05)], [2.4, 1.8, .3], n=7), BR, 'head', k=.6, zone='trim')
    s.add(ring((13, 80, 0), 7.4, 1.8), BR, 'head', k=.4, zone='trim'); s.add(ring((8, 52, 0), 12.4, 1.8, (.5, 1, 0)), BR, 'body', k=.4, zone='trim'); s.add(ell((20, 45, 0), (2.4, 4, 3.6)), '#d8304a', 'body', k=.4, zone='trim')
    s.add(tube([(-24, 11, 6), (-32, 11, 14), (-26, 12, 24), (-12, 12, 26)], [3.4, 3, 2.8, 3], n=18), stn, [('root', 0), ('tail', .4), ('tail', 1)], k=1.4); s.add(ell((-7, 13, 25.6), (6.4, 4.6, 4.6)), stn, 'tail', k=1.4)
    s.clips['idle'] = (3.6, {'head': lambda t: (S2(1.4, .2)(t), S2(5, .1)(t), S2(1.5, .3)(t)), 'jaw': lambda t: (0, 0, S2(2)(t) - 2), 'body': lambda t: (0, 0, S2(.7)(t)), 'tail': lambda t: (0, S2(4)(t), 0)})
    lunge(s, .8, 12, {'head': ((0, 0, 16), (0, 0, -22)), 'jaw': ((0, 0, -26), (0, 0, 4)), 'fL': ((0, 0, 50), (0, 0, -20)), 'fR': ((0, 0, 20), (0, 0, -10))}); return s
